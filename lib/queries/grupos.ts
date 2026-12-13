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
};

/** Os meus grupos: os em andamento e os que vão começar primeiro, depois os encerrados. */
export const meusGrupos = cache(async function meusGrupos(meuId: string): Promise<ResumoDoGrupo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("grupos")
    .select("id, nome, inicio, fim, dono_id, grupo_membros(count)")
    .order("fim", { ascending: false })
    .limit(100);
  if (error) throw error;
  const hoje = diaLocal(new Date());
  return (data ?? [])
    .map((g) => ({
      id: g.id,
      nome: g.nome,
      inicio: g.inicio,
      fim: g.fim,
      souDono: g.dono_id === meuId,
      membros: g.grupo_membros[0]?.count ?? 0,
    }))
    .sort((a, b) => Number(a.fim < hoje) - Number(b.fim < hoje));
});

export type MembroDoGrupo = Pessoa & { dono: boolean };
export type LinhaDoRanking = { pessoa: MembroDoGrupo; pontos: number; dias: number };

export type Grupo = ResumoDoGrupo & {
  convite: string;
  donoId: string;
  lista: MembroDoGrupo[];
  ranking: LinhaDoRanking[];
};

/**
 * Um grupo inteiro: dados, membros (com foto) e ranking. Três idas em paralelo
 * — o grupo, os membros com a pessoa embutida e o ranking — e uma para as
 * fotos. Grupo de que não sou membro volta `null` (o RLS não o devolve).
 */
export async function lerGrupo(id: string, meuId: string): Promise<Grupo | null> {
  const supabase = await createClient();
  const [grupo, membros, ranking] = await Promise.all([
    supabase.from("grupos").select("id, nome, inicio, fim, dono_id, convite").eq("id", id).maybeSingle(),
    supabase
      .from("grupo_membros")
      .select("perfil_id, entrou_em, pessoa:perfis(id, usuario, nome, avatar_path)")
      .eq("grupo_id", id)
      .order("entrou_em")
      .limit(100),
    supabase.rpc("ranking_do_grupo", { p_grupo: id }),
  ]);
  if (grupo.error) throw grupo.error;
  if (!grupo.data) return null;
  if (membros.error) throw membros.error;
  if (ranking.error) throw ranking.error;

  const g = grupo.data;
  const linhas = membros.data ?? [];
  const fotos = await urlsAssinadas("avatares", linhas.map((m) => m.pessoa?.avatar_path));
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
    lista,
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
