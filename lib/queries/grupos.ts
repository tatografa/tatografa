import "server-only";

import { cache } from "react";

import { diaLocal } from "@/lib/domain/fuso";
import { createClient } from "@/lib/supabase/server";

import { urlsAssinadas } from "./avatar";
import type { Pessoa } from "./rede";

/*
 * Leitura dos grupos de desafio (0058). O RLS só devolve grupo de que quem
 * pergunta é membro — "meus grupos" é simplesmente "os grupos que eu leio".
 */

export type ResumoDoGrupo = {
  id: string;
  nome: string;
  inicio: string;
  fim: string;
  souDono: boolean;
  membros: number;
  /** URL assinada da foto do grupo (bucket `grupos`, 0063). */
  foto: string | null;
  /** Fechado: quem acha o grupo na busca pede para entrar (0063). */
  privado: boolean;
};

/** Os meus grupos: os em andamento e os que vão começar primeiro, depois os encerrados. */
export const meusGrupos = cache(async function meusGrupos(meuId: string): Promise<ResumoDoGrupo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("grupos")
    .select("id, nome, inicio, fim, dono_id, foto_path, privado, grupo_membros(count)")
    .order("fim", { ascending: false })
    .limit(100);
  if (error) throw error;
  const hoje = diaLocal(new Date());
  const fotos = await urlsAssinadas("grupos", (data ?? []).map((g) => g.foto_path));
  return (data ?? [])
    .map((g) => ({
      id: g.id,
      nome: g.nome,
      inicio: g.inicio,
      fim: g.fim,
      souDono: g.dono_id === meuId,
      membros: g.grupo_membros[0]?.count ?? 0,
      foto: g.foto_path ? fotos.get(g.foto_path) ?? null : null,
      privado: g.privado,
    }))
    .sort((a, b) => Number(a.fim < hoje) - Number(b.fim < hoje));
});

export type MembroDoGrupo = Pessoa & { dono: boolean };
export type LinhaDoRanking = { pessoa: MembroDoGrupo; pontos: number; dias: number };

export type Grupo = ResumoDoGrupo & {
  convite: string;
  donoId: string;
  /** O caminho da foto no bucket (a edição troca ou apaga o arquivo). */
  fotoPath: string | null;
  /** Quando o dono zerou o placar (0070): o ranking só soma o que veio depois. */
  placarZeradoEm: string | null;
  lista: MembroDoGrupo[];
  ranking: LinhaDoRanking[];
  /** Quem pediu para entrar — só o dono recebe linhas (RLS de `grupo_pedidos`). */
  pedidos: Pessoa[];
};

/**
 * Um grupo inteiro: dados, membros (com foto) e ranking. Três idas em paralelo
 * — o grupo, os membros com a pessoa embutida e o ranking — e uma para as
 * fotos. Grupo de que não sou membro volta `null` (o RLS não o devolve).
 */
export async function lerGrupo(id: string, meuId: string): Promise<Grupo | null> {
  const supabase = await createClient();
  const [grupo, membros, ranking, pedidos] = await Promise.all([
    supabase.from("grupos").select("id, nome, inicio, fim, dono_id, convite, foto_path, privado, placar_zerado_em").eq("id", id).maybeSingle(),
    supabase
      .from("grupo_membros")
      .select("perfil_id, entrou_em, pessoa:perfis!grupo_membros_perfil_id_fkey(id, usuario, nome, avatar_path)")
      .eq("grupo_id", id)
      .order("entrou_em")
      .limit(100),
    supabase.rpc("ranking_do_grupo", { p_grupo: id }),
    supabase
      .from("grupo_pedidos")
      .select("perfil_id, criado_em, pessoa:perfis(id, usuario, nome, avatar_path)")
      .eq("grupo_id", id)
      .order("criado_em")
      .limit(100),
  ]);
  if (grupo.error) throw grupo.error;
  if (!grupo.data) return null;
  if (membros.error) throw membros.error;
  if (ranking.error) throw ranking.error;

  const g = grupo.data;
  const linhas = membros.data ?? [];
  const pedintes = (pedidos.data ?? []).map((p) => p.pessoa).filter((p) => p !== null);
  const [fotos, fotoDoGrupo] = await Promise.all([
    urlsAssinadas("avatares", [...linhas.map((m) => m.pessoa?.avatar_path), ...pedintes.map((p) => p.avatar_path)]),
    urlsAssinadas("grupos", [g.foto_path]),
  ]);
  const lista: MembroDoGrupo[] = linhas.map((m) => ({
    id: m.perfil_id,
    usuario: m.pessoa?.usuario ?? "",
    nome: m.pessoa?.nome ?? "",
    foto: m.pessoa?.avatar_path ? fotos.get(m.pessoa.avatar_path) ?? null : null,
    dono: m.perfil_id === g.dono_id,
  }));
  const porId = new Map(lista.map((p) => [p.id, p]));

  return {
    id: g.id,
    nome: g.nome,
    inicio: g.inicio,
    fim: g.fim,
    souDono: g.dono_id === meuId,
    membros: lista.length,
    convite: g.convite,
    donoId: g.dono_id,
    foto: g.foto_path ? fotoDoGrupo.get(g.foto_path) ?? null : null,
    fotoPath: g.foto_path,
    placarZeradoEm: g.placar_zerado_em,
    privado: g.privado,
    lista,
    pedidos: pedintes.map((p) => ({
      id: p.id,
      usuario: p.usuario,
      nome: p.nome,
      foto: p.avatar_path ? fotos.get(p.avatar_path) ?? null : null,
    })),
    ranking: (ranking.data ?? [])
      .map((r) => ({ pessoa: porId.get(r.perfil_id), pontos: r.pontos, dias: r.dias }))
      .filter((r): r is LinhaDoRanking => Boolean(r.pessoa)),
  };
}

export type ConviteDoGrupo = {
  id: string;
  nome: string;
  inicio: string;
  fim: string;
  membros: number;
  dono: string;
  jaSouMembro: boolean;
};

/** O que a tela de convite mostra antes de entrar (`grupo_por_convite`). */
export async function lerConvite(convite: string): Promise<ConviteDoGrupo | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("grupo_por_convite", { p_convite: convite });
  if (error) throw error;
  const g = data?.[0];
  if (!g) return null;
  return {
    id: g.id,
    nome: g.nome,
    inicio: g.inicio,
    fim: g.fim,
    membros: g.membros,
    dono: g.dono,
    jaSouMembro: g.ja_sou_membro,
  };
}

/**
 * Um grupo como a busca o mostra a quem pode não ser membro: nome, foto,
 * datas, quantos membros, quem criou e se é aberto ou fechado. Sai de funções
 * estreitas (0063) e nunca traz o convite, os membros nem o ranking.
 */
export type GrupoEncontrado = {
  id: string;
  nome: string;
  foto: string | null;
  inicio: string;
  fim: string;
  privado: boolean;
  membros: number;
  dono: string;
  souMembro: boolean;
  pedi: boolean;
};

type LinhaEncontrada = {
  id: string;
  nome: string;
  foto_path: string | null;
  inicio: string;
  fim: string;
  privado: boolean;
  membros: number;
  dono: string;
  sou_membro: boolean;
  pedi: boolean;
};

async function comFotos(linhas: readonly LinhaEncontrada[]): Promise<GrupoEncontrado[]> {
  const fotos = await urlsAssinadas("grupos", linhas.map((g) => g.foto_path));
  return linhas.map((g) => ({
    id: g.id,
    nome: g.nome,
    foto: g.foto_path ? fotos.get(g.foto_path) ?? null : null,
    inicio: g.inicio,
    fim: g.fim,
    privado: g.privado,
    membros: g.membros,
    dono: g.dono,
    souMembro: g.sou_membro,
    pedi: g.pedi,
  }));
}

/** Busca por nome (até 30; em andamento e mais cheios primeiro). */
export async function buscarGrupos(termo: string): Promise<GrupoEncontrado[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("buscar_grupos", { p_termo: termo.trim().slice(0, 60) });
  if (error) throw error;
  return comFotos(data ?? []);
}

/** O resumo de um grupo, para a página dele quando quem olha não é membro. */
export async function resumoDoGrupo(id: string): Promise<GrupoEncontrado | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("resumo_do_grupo", { p_grupo: id });
  if (error) throw error;
  const [g] = await comFotos(data ?? []);
  return g ?? null;
}

/** Uma linha do placar de um desafio: quem, quantos pontos e quantos dias com treino. */
export type LinhaDoPlacar = { perfilId: string; nome: string; usuario: string; pontos: number; dias: number };

/**
 * Os rankings de vários desafios numa ida só (`placares_dos_grupos`, 0069) —
 * para o placar do carrossel do feed, que tem poucos grupos para muitas
 * publicações. Cada lista chega ordenada por pontos e dias. Passa pelo RLS:
 * grupo de que quem pergunta não é membro não volta.
 */
export async function placaresDosGrupos(ids: string[]): Promise<Map<string, LinhaDoPlacar[]>> {
  const placares = new Map<string, LinhaDoPlacar[]>();
  const unicos = [...new Set(ids)].slice(0, 20);
  if (!unicos.length) return placares;
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("placares_dos_grupos", { p_grupos: unicos });
  if (error) throw error;
  for (const l of data ?? []) {
    const lista = placares.get(l.grupo_id) ?? [];
    lista.push({ perfilId: l.perfil_id, nome: l.nome, usuario: l.usuario, pontos: l.pontos, dias: l.dias });
    placares.set(l.grupo_id, lista);
  }
  // A ordem do banco é por grupo; dentro dele, a do ranking — refeita aqui
  // para não depender de como o Postgres junta as linhas.
  for (const lista of placares.values()) lista.sort((a, b) => b.pontos - a.pontos || b.dias - a.dias);
  return placares;
}
