import "server-only";

import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

import { urlsAssinadas } from "./avatar";

/**
 * Leitura da rede. Tudo em lote: uma ida para as publicações (com autor,
 * exercícios, séries e contagens embutidos) e, **em paralelo**, as minhas
 * curtidas e as URLs das fotos — o mesmo número de idas para 1 ou 30
 * publicações. Cada ida em fila custa uma viagem inteira ao banco, então o que
 * pode ir junto vai junto (docs/plan/fluidez.md). Quem decide o que cada pessoa
 * vê é o RLS (0055).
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

/** As colunas de uma pessoa, embutidas onde ela aparece (autor, comentário). */
type PerfilEmbutido = { id: string; usuario: string; nome: string; avatar_path: string | null };

const COLUNAS = `id, perfil_id, titulo, legenda, foto_path, duracao_min, created_at, fonte, pontos_ganhos,
  autor:perfis!publicacoes_perfil_id_fkey(id, usuario, nome, avatar_path),
  publicacao_exercicios(nome, posicao, publicacao_series(posicao, repeticoes, carga_kg)),
  curtidas(count), comentarios(count)` as const;

/** As mesmas, com o autor obrigatório (`!inner`): é o que deixa filtrar pelo @. */
const COLUNAS_POR_USUARIO = `id, perfil_id, titulo, legenda, foto_path, duracao_min, created_at, fonte, pontos_ganhos,
  autor:perfis!publicacoes_perfil_id_fkey!inner(id, usuario, nome, avatar_path),
  publicacao_exercicios(nome, posicao, publicacao_series(posicao, repeticoes, carga_kg)),
  curtidas(count), comentarios(count)` as const;

/** Monta a pessoa com a foto já assinada (o mapa vem de `urlsAssinadas`). */
function pessoaDe(p: PerfilEmbutido | null, id: string, fotos: Map<string, string>): Pessoa {
  if (!p) return { id, usuario: "", nome: "", foto: null };
  return { id: p.id, usuario: p.usuario, nome: p.nome, foto: p.avatar_path ? fotos.get(p.avatar_path) ?? null : null };
}

/**
 * `usuario` filtra pelo @ do autor dentro da própria consulta (junção com
 * `perfis`): o perfil público busca as publicações **ao mesmo tempo** que o
 * cabeçalho, em vez de esperar o id do dono para começar.
 */
type Filtro = { autores: readonly string[] } | { todas: true } | { id: string } | { usuario: string };

export async function lerPublicacoes(
  filtro: Filtro,
  meuId: string,
  limite = 30,
): Promise<CartaoDaPublicacao[]> {
  if ("autores" in filtro && !filtro.autores.length) return [];
  const supabase = await createClient();

  let consulta = supabase
    .from("publicacoes")
    .select("usuario" in filtro ? COLUNAS_POR_USUARIO : COLUNAS)
    .order("created_at", { ascending: false })
    .limit(limite);
  if ("autores" in filtro) consulta = consulta.in("perfil_id", [...filtro.autores]);
  if ("id" in filtro) consulta = consulta.eq("id", filtro.id);
  if ("usuario" in filtro) consulta = consulta.eq("autor.usuario", filtro.usuario.toLowerCase());

  const { data, error } = await consulta;
  if (error) throw error;
  const linhas = data ?? [];
  if (!linhas.length) return [];

  const ids = linhas.map((l) => l.id);
  const [avatares, fotos, minhas] = await Promise.all([
    urlsAssinadas("avatares", linhas.map((l) => l.autor?.avatar_path)),
    urlsAssinadas("publicacoes", linhas.map((l) => l.foto_path)),
    supabase.from("curtidas").select("publicacao_id").eq("perfil_id", meuId).in("publicacao_id", ids),
  ]);
  const curti = new Set((minhas.data ?? []).map((c) => c.publicacao_id));

  return linhas.map((l) => ({
    id: l.id,
    autor: pessoaDe(l.autor, l.perfil_id, avatares),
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

/**
 * Quem eu sigo, por id. `cache()` por requisição: o feed e as sugestões
 * perguntam a mesma coisa na mesma tela, e uma pergunta basta.
 */
export const idsQueSigo = cache(async function idsQueSigo(meuId: string): Promise<string[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("seguidores").select("seguido_id").eq("seguidor_id", meuId);
  if (error) throw error;
  return (data ?? []).map((s) => s.seguido_id);
});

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
    supabase
      .from("publicacoes")
      .select("perfil_id, autor:perfis!publicacoes_perfil_id_fkey(id, usuario, nome, avatar_path)")
      .order("created_at", { ascending: false })
      .limit(100),
  ]);
  if (error) throw error;
  const fora = new Set([meuId, ...sigo]);
  const escolhidos: PerfilEmbutido[] = [];
  for (const { perfil_id, autor } of data ?? []) {
    if (autor && !fora.has(perfil_id) && !escolhidos.some((p) => p.id === perfil_id)) escolhidos.push(autor);
    if (escolhidos.length === quantas) break;
  }
  const fotos = await urlsAssinadas("avatares", escolhidos.map((p) => p.avatar_path));
  return escolhidos.map((p) => pessoaDe(p, p.id, fotos));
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
    .select("id, usuario, nome, avatar_path")
    .or(`usuario.ilike.%${limpo.toLowerCase()}%,nome.ilike.%${limpo}%`)
    .order("usuario")
    .limit(20);
  if (error) throw error;
  const fotos = await urlsAssinadas("avatares", (data ?? []).map((p) => p.avatar_path));
  return (data ?? []).map((p) => pessoaDe(p, p.id, fotos));
}

/**
 * Quem segue alguém, ou quem esse alguém segue — mais recentes primeiro. Duas
 * idas: as ligações com a pessoa embutida, e as fotos assinadas — para 1 ou 200
 * linhas.
 * O teto existe porque o corte de página do PostgREST é silencioso: melhor uma
 * lista que para em 200 do que uma que para em 1000 sem dizer.
 */
export async function lerConexoes(
  perfilId: string,
  lista: "seguidores" | "seguindo",
): Promise<Pessoa[]> {
  const supabase = await createClient();
  // A tabela tem duas chaves para `perfis`; a dica diz qual ponta embutir.
  const consulta =
    lista === "seguidores"
      ? supabase
          .from("seguidores")
          .select("pessoa:perfis!seguidores_seguidor_id_fkey(id, usuario, nome, avatar_path)")
          .eq("seguido_id", perfilId)
      : supabase
          .from("seguidores")
          .select("pessoa:perfis!seguidores_seguido_id_fkey(id, usuario, nome, avatar_path)")
          .eq("seguidor_id", perfilId);
  const { data, error } = await consulta.order("created_at", { ascending: false }).limit(200);
  if (error) throw error;
  const gente = (data ?? []).map((l) => l.pessoa).filter((p): p is PerfilEmbutido => Boolean(p));
  const fotos = await urlsAssinadas("avatares", gente.map((p) => p.avatar_path));
  return gente.map((p) => pessoaDe(p, p.id, fotos));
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
    .select("id, autor_id, texto, created_at, autor:perfis!comentarios_autor_id_fkey(id, usuario, nome, avatar_path)")
    .eq("publicacao_id", publicacaoId)
    .order("created_at")
    .limit(200);
  if (error) throw error;
  const fotos = await urlsAssinadas("avatares", (data ?? []).map((c) => c.autor?.avatar_path));
  return (data ?? []).map((c) => ({
    id: c.id,
    autor: pessoaDe(c.autor, c.autor_id, fotos),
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
