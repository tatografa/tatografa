import "server-only";

import { cache } from "react";

import { ehVideo } from "@/lib/domain/midia";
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
  /** A mídia da publicação: foto ou vídeo (o vídeo ocupa o lugar da foto). */
  fotoUrl: string | null;
  video: boolean;
  duracaoMin: number | null;
  criadaEm: string;
  fonte: string;
  /** Só nas minhas: os pontos de outra pessoa não são assunto da rede. */
  pontos: number | null;
  exercicios: { nome: string; series: { repeticoes: number | null; cargaKg: number | null }[] }[];
  curtidas: number;
  curtiEu: boolean;
  comentarios: number;
  /** A publicação é de quem olha. */
  minha: boolean;
  /** Quem olha segue o autor? (o botão "Seguindo"/"+ Seguir" do cartão). */
  sigoAutor: boolean;
  /** Está no perfil do autor (além de, ou em vez de, grupos). */
  noPerfil: boolean;
  /**
   * Os grupos onde foi registrado — só os de que quem olha é membro (RLS). As
   * datas do desafio vão junto para o placar do carrossel (0069).
   */
  grupos: GrupoDoRegistro[];
};

/** Um desafio em que a publicação entrou: o nome e as datas. */
export type GrupoDoRegistro = { id: string; nome: string; inicio: string; fim: string };

/** As colunas de uma pessoa, embutidas onde ela aparece (autor, comentário). */
type PerfilEmbutido = { id: string; usuario: string; nome: string; avatar_path: string | null };

const BASE = `id, perfil_id, titulo, legenda, foto_path, duracao_min, created_at, fonte, pontos_ganhos, no_perfil,
  publicacao_exercicios(nome, posicao, publicacao_series(posicao, repeticoes, carga_kg)),
  publicacao_grupos(grupo:grupos(id, nome, inicio, fim)),
  curtidas(count), comentarios(count)` as const;

const COLUNAS = `${BASE}, autor:perfis!publicacoes_perfil_id_fkey(id, usuario, nome, avatar_path)` as const;

/** As mesmas, com o autor obrigatório (`!inner`): é o que deixa filtrar pelo @. */
const COLUNAS_POR_USUARIO = `${BASE}, autor:perfis!publicacoes_perfil_id_fkey!inner(id, usuario, nome, avatar_path)` as const;

/** As mesmas, com o vínculo ao grupo obrigatório: só os registros feitos num grupo. */
const COLUNAS_DO_GRUPO = `${COLUNAS}, no_grupo:publicacao_grupos!inner(grupo_id)` as const;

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
type Filtro =
  | { autores: readonly string[] }
  | { todas: true }
  | { id: string }
  | { usuario: string }
  /** Ids já escolhidos e ordenados (o feed): a ordem deles é a da tela. */
  | { ids: readonly string[] }
  /** Os registros feitos num grupo. */
  | { grupo: string };

/** `soNoPerfil`: só o que está no perfil (Explorar, perfil de outra pessoa). */
type Opcoes = { limite?: number; soNoPerfil?: boolean };

export async function lerPublicacoes(
  filtro: Filtro,
  meuId: string,
  { limite = 30, soNoPerfil = false }: Opcoes = {},
): Promise<CartaoDaPublicacao[]> {
  if ("autores" in filtro && !filtro.autores.length) return [];
  if ("ids" in filtro && !filtro.ids.length) return [];
  const supabase = await createClient();

  // Três formas de consulta, uma por junção; o resto dos filtros é igual.
  let consulta =
    "usuario" in filtro
      ? supabase.from("publicacoes").select(COLUNAS_POR_USUARIO).eq("autor.usuario", filtro.usuario.toLowerCase())
      : "grupo" in filtro
        ? supabase.from("publicacoes").select(COLUNAS_DO_GRUPO).eq("no_grupo.grupo_id", filtro.grupo)
        : supabase.from("publicacoes").select(COLUNAS);
  consulta = consulta.order("created_at", { ascending: false }).limit(limite);
  if ("autores" in filtro) consulta = consulta.in("perfil_id", [...filtro.autores]);
  if ("id" in filtro) consulta = consulta.eq("id", filtro.id);
  if ("ids" in filtro) consulta = consulta.in("id", [...filtro.ids]);
  if (soNoPerfil) consulta = consulta.eq("no_perfil", true);

  const { data, error } = await consulta;
  if (error) throw error;
  const linhas = data ?? [];
  if (!linhas.length) return [];

  const ids = linhas.map((l) => l.id);
  const [avatares, fotos, minhas, sigo] = await Promise.all([
    urlsAssinadas("avatares", linhas.map((l) => l.autor?.avatar_path)),
    urlsAssinadas("publicacoes", linhas.map((l) => l.foto_path)),
    supabase.from("curtidas").select("publicacao_id").eq("perfil_id", meuId).in("publicacao_id", ids),
    idsQueSigo(meuId),
  ]);
  const curti = new Set((minhas.data ?? []).map((c) => c.publicacao_id));
  const sigoQuem = new Set(sigo);

  return linhas.map((l) => ({
    id: l.id,
    autor: pessoaDe(l.autor, l.perfil_id, avatares),
    titulo: l.titulo,
    legenda: l.legenda,
    fotoUrl: l.foto_path ? fotos.get(l.foto_path) ?? null : null,
    video: ehVideo(l.foto_path),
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
    minha: l.perfil_id === meuId,
    sigoAutor: sigoQuem.has(l.perfil_id),
    noPerfil: l.no_perfil,
    grupos: l.publicacao_grupos
      .map((pg) => pg.grupo)
      .filter((g): g is GrupoDoRegistro => Boolean(g)),
  }));
}

/**
 * Quem eu sigo, por id. `cache()` por requisição: os cartões de uma tela
 * perguntam a mesma coisa, e uma pergunta basta.
 */
export const idsQueSigo = cache(async function idsQueSigo(meuId: string): Promise<string[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("seguidores").select("seguido_id").eq("seguidor_id", meuId);
  if (error) throw error;
  return (data ?? []).map((s) => s.seguido_id);
});

/**
 * O feed: o que eu posso ver da rede inteira, com a preferência para o meu, o
 * de quem eu sigo e o dos meus grupos.
 */
export async function lerFeed(
  meuId: string,
  aba: "paraVoce" | "seguindo" = "paraVoce",
): Promise<CartaoDaPublicacao[]> {
  // Quem escolhe é o banco. "Para você" (`feed_ids`, 0062): os registros de
  // perfil que o RLS deixa ver, mais os dos meus grupos; os "conectados"
  // (meus, de quem eu sigo, dos meus grupos) contam como dois dias mais novos
  // na ordenação. "Seguindo" (`feed_seguindo_ids`, 0068): só os conectados,
  // do mais novo para o mais velho.
  const supabase = await createClient();
  const { data, error } = await supabase.rpc(aba === "seguindo" ? "feed_seguindo_ids" : "feed_ids", { p_limite: 30 });
  if (error) throw error;
  return lerPublicacoes({ ids: (data ?? []).map((l) => l.id) }, meuId);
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
  /** Conta privada: os registros do perfil só para amigos (0058). */
  privado: boolean;
  /** Quem olha pode ver os registros do perfil? (dono, conta pública ou amigos) */
  registrosVisiveis: boolean;
};

export async function lerPerfil(usuario: string, meuId: string): Promise<PerfilPublico | null> {
  const supabase = await createClient();
  const { data: perfil, error } = await supabase
    .from("perfis")
    .select("id, usuario, nome, bio, avatar_path, privado")
    .eq("usuario", usuario.toLowerCase())
    .maybeSingle();
  if (error) throw error;
  if (!perfil) return null;

  const meu = perfil.id === meuId;
  // Treinos do perfil: os que estão no perfil (registros só de grupo não
  // contam aqui); para o dono, todos os dele.
  const contaTreinos = supabase.from("publicacoes").select("id", { count: "exact", head: true }).eq("perfil_id", perfil.id);
  const [treinos, seguidores, seguindo, sigo, meSegue, fotos] = await Promise.all([
    meu ? contaTreinos : contaTreinos.eq("no_perfil", true),
    supabase.from("seguidores").select("seguidor_id", { count: "exact", head: true }).eq("seguido_id", perfil.id),
    supabase.from("seguidores").select("seguido_id", { count: "exact", head: true }).eq("seguidor_id", perfil.id),
    supabase
      .from("seguidores")
      .select("seguido_id")
      .eq("seguidor_id", meuId)
      .eq("seguido_id", perfil.id)
      .maybeSingle(),
    supabase
      .from("seguidores")
      .select("seguidor_id")
      .eq("seguidor_id", perfil.id)
      .eq("seguido_id", meuId)
      .maybeSingle(),
    urlsAssinadas("avatares", [perfil.avatar_path]),
  ]);
  // Amigos: um segue o outro. É a mesma regra de `private.sao_amigos`; aqui só
  // decide o que a tela explica — quem filtra os registros é o RLS.
  const amigos = Boolean(sigo.data) && Boolean(meSegue.data);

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
    privado: perfil.privado,
    registrosVisiveis: meu || !perfil.privado || amigos,
  };
}

export type Comentario = {
  id: string;
  autor: Pessoa;
  texto: string;
  criadoEm: string;
  /** O comentário de topo a que este responde (um nível só, 0059). */
  respostaA: string | null;
  curtidas: number;
  curtiEu: boolean;
};

export async function lerComentarios(publicacaoId: string, meuId: string): Promise<Comentario[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("comentarios")
    .select(
      "id, autor_id, texto, created_at, resposta_a, autor:perfis!comentarios_autor_id_fkey(id, usuario, nome, avatar_path), comentario_curtidas(perfil_id)",
    )
    .eq("publicacao_id", publicacaoId)
    .order("created_at")
    .limit(500);
  if (error) throw error;
  const fotos = await urlsAssinadas("avatares", (data ?? []).map((c) => c.autor?.avatar_path));
  return (data ?? []).map((c) => ({
    id: c.id,
    autor: pessoaDe(c.autor, c.autor_id, fotos),
    texto: c.texto,
    criadoEm: c.created_at,
    respostaA: c.resposta_a,
    // As curtidas vêm embutidas (uma linha por pessoa): contar e saber se eu
    // curti saem da mesma lista, numa ida só.
    curtidas: c.comentario_curtidas.length,
    curtiEu: c.comentario_curtidas.some((x) => x.perfil_id === meuId),
  }));
}

/**
 * O que a folha de comentários precisa: a conversa com a data já escrita no
 * idioma de quem lê, quem pode apagar tudo (o dono da publicação) e quem está
 * escrevendo (o avatar ao lado do campo). Nulo quando a publicação não existe
 * ou não é visível para quem pergunta — o RLS decide.
 */
export type Conversa = {
  comentarios: (Comentario & { quando: string })[];
  souDonoDaPublicacao: boolean;
  eu: Pessoa;
};

export type LinhaDoExtrato = {
  id: string;
  quantidade: number;
  motivo: "treino" | "estorno" | "ajuste";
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
      motivo: l.motivo === "estorno" ? "estorno" : l.motivo === "ajuste" ? "ajuste" : "treino",
      criadoEm: l.created_at,
      publicacaoId: l.publicacao_id,
      titulo: l.publicacao_id ? titulos.get(l.publicacao_id) ?? null : null,
    })),
  };
}

/**
 * O @ de quem publicou — para o endereço antigo `/app/p/<id>` levar ao perfil
 * da pessoa. Passa pelo RLS: publicação que a pessoa não pode ver devolve nulo.
 */
export async function usuarioDoAutor(publicacaoId: string): Promise<string | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("publicacoes")
    .select("autor:perfis!publicacoes_perfil_id_fkey(usuario)")
    .eq("id", publicacaoId)
    .maybeSingle();
  return data?.autor?.usuario ?? null;
}
