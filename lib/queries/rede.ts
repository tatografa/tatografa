import "server-only";

import { createClient } from "@/lib/supabase/server";

import { urlsAssinadas } from "./avatar";

/**
 * Leitura da rede. Tudo em lote: uma ida para as publicações (com exercícios,
 * séries e contagens embutidas), uma para os autores, uma para as minhas
 * curtidas e uma por bucket para as URLs — o mesmo número de idas para 1 ou 30
 * publicações. Quem decide o que cada pessoa vê é o RLS (0055).
 */

export type Pessoa = { id: string; usuario: string; nome: string; foto: string | null };

export type CartaoDaPublicacao = {
  id: string;
  autor: Pessoa;
  titulo: string;
  legenda: string | null;
  fotoUrl: string | null;
  duracaoMin: number | null;
  criadaEm: string;
  fonte: string;
  /** Só nas minhas: os pontos de outra pessoa não são assunto da rede. */
  pontos: number | null;
  exercicios: { nome: string; series: { repeticoes: number | null; cargaKg: number | null }[] }[];
  curtidas: number;
  curtiEu: boolean;
  comentarios: number;
};

const COLUNAS = `id, perfil_id, titulo, legenda, foto_path, duracao_min, created_at, fonte, pontos_ganhos,
  publicacao_exercicios(nome, posicao, publicacao_series(posicao, repeticoes, carga_kg)),
  curtidas(count), comentarios(count)` as const;

/** Pessoas por id, com a foto já assinada. */
export async function pessoas(ids: readonly string[]): Promise<Map<string, Pessoa>> {
  const unicos = Array.from(new Set(ids));
  if (!unicos.length) return new Map();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("perfis")
    .select("id, usuario, nome, avatar_path")
    .in("id", unicos);
  if (error) throw error;
  const fotos = await urlsAssinadas("avatares", (data ?? []).map((p) => p.avatar_path));
  return new Map(
    (data ?? []).map((p) => [
      p.id,
      { id: p.id, usuario: p.usuario, nome: p.nome, foto: p.avatar_path ? fotos.get(p.avatar_path) ?? null : null },
    ]),
  );
}

type Filtro = { autores: readonly string[] } | { todas: true } | { id: string };

export async function lerPublicacoes(
  filtro: Filtro,
  meuId: string,
  limite = 30,
): Promise<CartaoDaPublicacao[]> {
  if ("autores" in filtro && !filtro.autores.length) return [];
  const supabase = await createClient();

  let consulta = supabase
    .from("publicacoes")
    .select(COLUNAS)
    .order("created_at", { ascending: false })
    .limit(limite);
  if ("autores" in filtro) consulta = consulta.in("perfil_id", [...filtro.autores]);
  if ("id" in filtro) consulta = consulta.eq("id", filtro.id);

  const { data, error } = await consulta;
  if (error) throw error;
  const linhas = data ?? [];
  if (!linhas.length) return [];

  const ids = linhas.map((l) => l.id);
  const [autores, fotos, minhas] = await Promise.all([
    pessoas(linhas.map((l) => l.perfil_id)),
    urlsAssinadas("publicacoes", linhas.map((l) => l.foto_path)),
    supabase.from("curtidas").select("publicacao_id").eq("perfil_id", meuId).in("publicacao_id", ids),
  ]);
  const curti = new Set((minhas.data ?? []).map((c) => c.publicacao_id));

  return linhas.map((l) => ({
    id: l.id,
    autor: autores.get(l.perfil_id) ?? { id: l.perfil_id, usuario: "", nome: "", foto: null },
    titulo: l.titulo,
    legenda: l.legenda,
    fotoUrl: l.foto_path ? fotos.get(l.foto_path) ?? null : null,
    duracaoMin: l.duracao_min,
    criadaEm: l.created_at,
    fonte: l.fonte,
    pontos: l.perfil_id === meuId ? l.pontos_ganhos : null,
    exercicios: [...l.publicacao_exercicios]
      .sort((a, b) => a.posicao - b.posicao)
      .map((e) => ({
        nome: e.nome,
        series: [...e.publicacao_series]
          .sort((a, b) => a.posicao - b.posicao)
          .map((s) => ({ repeticoes: s.repeticoes, cargaKg: s.carga_kg })),
      })),
    curtidas: l.curtidas[0]?.count ?? 0,
    curtiEu: curti.has(l.id),
    comentarios: l.comentarios[0]?.count ?? 0,
  }));
}

/** Quem eu sigo, por id. */
export async function idsQueSigo(meuId: string): Promise<string[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("seguidores").select("seguido_id").eq("seguidor_id", meuId);
  if (error) throw error;
  return (data ?? []).map((s) => s.seguido_id);
}

/** O feed: quem eu sigo e eu, mais recentes primeiro. */
export async function lerFeed(meuId: string): Promise<CartaoDaPublicacao[]> {
  const sigo = await idsQueSigo(meuId);
  return lerPublicacoes({ autores: [meuId, ...sigo] }, meuId);
}

/**
 * Sugestões de quem seguir: quem postou por último na rede e eu ainda não sigo.
 * Sai das publicações recentes, não da lista de perfis — conta parada não é
 * sugestão que segure ninguém no app.
 */
export async function sugestoesParaSeguir(meuId: string, quantas = 6): Promise<Pessoa[]> {
  const supabase = await createClient();
  const [sigo, { data, error }] = await Promise.all([
    idsQueSigo(meuId),
    supabase.from("publicacoes").select("perfil_id").order("created_at", { ascending: false }).limit(100),
  ]);
  if (error) throw error;
  const fora = new Set([meuId, ...sigo]);
  const ordem: string[] = [];
  for (const { perfil_id } of data ?? []) {
    if (!fora.has(perfil_id) && !ordem.includes(perfil_id)) ordem.push(perfil_id);
    if (ordem.length === quantas) break;
  }
  const mapa = await pessoas(ordem);
  return ordem.map((id) => mapa.get(id)).filter((p): p is Pessoa => Boolean(p));
}

/**
 * Busca de pessoas por nome ou @. O termo vira só letras, números, espaço,
 * ponto e _: ele entra num filtro `or` do PostgREST, onde vírgula e parêntese
 * mudariam a consulta.
 */
export async function buscarPessoas(termo: string): Promise<Pessoa[]> {
  const limpo = termo.replace(/^@/, "").replace(/[^\p{L}\p{N} ._]/gu, "").trim().slice(0, 40);
  if (limpo.length < 2) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("perfis")
    .select("id")
    .or(`usuario.ilike.%${limpo.toLowerCase()}%,nome.ilike.%${limpo}%`)
    .order("usuario")
    .limit(20);
  if (error) throw error;
  const ids = (data ?? []).map((p) => p.id);
  const mapa = await pessoas(ids);
  return ids.map((id) => mapa.get(id)).filter((p): p is Pessoa => Boolean(p));
}

/**
 * Quem segue alguém, ou quem esse alguém segue — mais recentes primeiro. Duas
 * idas: as ligações e as pessoas (com a foto assinada), para 1 ou 200 linhas.
 * O teto existe porque o corte de página do PostgREST é silencioso: melhor uma
 * lista que para em 200 do que uma que para em 1000 sem dizer.
 */
export async function lerConexoes(
  perfilId: string,
  lista: "seguidores" | "seguindo",
): Promise<Pessoa[]> {
  const supabase = await createClient();
  const [minha, outra] =
    lista === "seguidores" ? (["seguido_id", "seguidor_id"] as const) : (["seguidor_id", "seguido_id"] as const);
  const { data, error } = await supabase
    .from("seguidores")
    .select("seguidor_id, seguido_id")
    .eq(minha, perfilId)
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw error;
  const ids = (data ?? []).map((l) => l[outra]);
  const mapa = await pessoas(ids);
  return ids.map((id) => mapa.get(id)).filter((p): p is Pessoa => Boolean(p));
}

export type PerfilPublico = Pessoa & {
  bio: string | null;
  treinos: number;
  seguidores: number;
  seguindo: number;
  sigoEle: boolean;
};

export async function lerPerfil(usuario: string, meuId: string): Promise<PerfilPublico | null> {
  const supabase = await createClient();
  const { data: perfil, error } = await supabase
    .from("perfis")
    .select("id, usuario, nome, bio, avatar_path")
    .eq("usuario", usuario.toLowerCase())
    .maybeSingle();
  if (error) throw error;
  if (!perfil) return null;

  const [treinos, seguidores, seguindo, sigo, fotos] = await Promise.all([
    supabase.from("publicacoes").select("id", { count: "exact", head: true }).eq("perfil_id", perfil.id),
    supabase.from("seguidores").select("seguidor_id", { count: "exact", head: true }).eq("seguido_id", perfil.id),
    supabase.from("seguidores").select("seguido_id", { count: "exact", head: true }).eq("seguidor_id", perfil.id),
    supabase
      .from("seguidores")
      .select("seguido_id")
      .eq("seguidor_id", meuId)
      .eq("seguido_id", perfil.id)
      .maybeSingle(),
    urlsAssinadas("avatares", [perfil.avatar_path]),
  ]);

  return {
    id: perfil.id,
    usuario: perfil.usuario,
    nome: perfil.nome,
    bio: perfil.bio,
    foto: perfil.avatar_path ? fotos.get(perfil.avatar_path) ?? null : null,
    treinos: treinos.count ?? 0,
    seguidores: seguidores.count ?? 0,
    seguindo: seguindo.count ?? 0,
    sigoEle: Boolean(sigo.data),
  };
}

export type Comentario = { id: string; autor: Pessoa; texto: string; criadoEm: string };

export async function lerComentarios(publicacaoId: string): Promise<Comentario[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("comentarios")
    .select("id, autor_id, texto, created_at")
    .eq("publicacao_id", publicacaoId)
    .order("created_at")
    .limit(200);
  if (error) throw error;
  const autores = await pessoas((data ?? []).map((c) => c.autor_id));
  return (data ?? []).map((c) => ({
    id: c.id,
    autor: autores.get(c.autor_id) ?? { id: c.autor_id, usuario: "", nome: "", foto: null },
    texto: c.texto,
    criadoEm: c.created_at,
  }));
}

export type LinhaDoExtrato = {
  id: string;
  quantidade: number;
  motivo: "treino" | "estorno";
  criadoEm: string;
  publicacaoId: string | null;
  /** Nulo quando a publicação foi apagada (o estorno aponta para ela). */
  titulo: string | null;
};

export async function lerPontos(meuId: string): Promise<{ saldo: number; extrato: LinhaDoExtrato[] }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pontos")
    .select("id, quantidade, motivo, created_at, publicacao_id")
    .eq("perfil_id", meuId)
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) throw error;
  const linhas = data ?? [];

  const ids = Array.from(new Set(linhas.map((l) => l.publicacao_id).filter((x): x is string => Boolean(x))));
  const titulos = new Map<string, string>();
  if (ids.length) {
    const { data: pubs } = await supabase.from("publicacoes").select("id, titulo").in("id", ids);
    for (const p of pubs ?? []) titulos.set(p.id, p.titulo);
  }

  return {
    saldo: linhas.reduce((soma, l) => soma + l.quantidade, 0),
    extrato: linhas.slice(0, 100).map((l) => ({
      id: l.id,
      quantidade: l.quantidade,
      motivo: l.motivo === "estorno" ? "estorno" : "treino",
      criadoEm: l.created_at,
      publicacaoId: l.publicacao_id,
      titulo: l.publicacao_id ? titulos.get(l.publicacao_id) ?? null : null,
    })),
  };
}
