"use server";

import { randomBytes } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { exigirPerfil } from "@/lib/auth/session";
import { diaLocalEmMs } from "@/lib/domain/fuso";
import { MAXIMO_DE_DIAS_DO_DESAFIO, MAXIMO_DO_NOME_DO_GRUPO, pareceConvite } from "@/lib/domain/grupo";
import { pareceUuid } from "@/lib/domain/id";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

/*
 * As ações dos grupos de desafio (0058). Cada uma confere o perfil e deixa o
 * RLS e as funções do banco decidirem o resto: só o dono troca o link, tira
 * gente e apaga; entrar é só pelo convite. Toda escrita invalida o app
 * (staleTimes, docs/plan/fluidez.md).
 */

function invalidarOApp() {
  revalidatePath("/app", "layout");
}

const DIA = /^\d{4}-\d{2}-\d{2}$/;

export type EstadoDoNovoGrupo = { erros?: Partial<Record<"nome" | "datas", string>>; erro?: string };

export async function criarGrupo(_anterior: EstadoDoNovoGrupo, formData: FormData): Promise<EstadoDoNovoGrupo> {
  await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.grupos.erros;

  const nome = String(formData.get("nome") ?? "").trim();
  const inicio = String(formData.get("inicio") ?? "");
  const fim = String(formData.get("fim") ?? "");

  const erros: EstadoDoNovoGrupo["erros"] = {};
  if (!nome || nome.length > MAXIMO_DO_NOME_DO_GRUPO) erros.nome = e.nome;
  if (
    !DIA.test(inicio) ||
    !DIA.test(fim) ||
    diaLocalEmMs(fim) < diaLocalEmMs(inicio) ||
    (diaLocalEmMs(fim) - diaLocalEmMs(inicio)) / 86_400_000 > MAXIMO_DE_DIAS_DO_DESAFIO
  ) {
    erros.datas = e.datas;
  }
  if (Object.keys(erros).length) return { erros };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("criar_grupo", { p_nome: nome, p_inicio: inicio, p_fim: fim });
  if (error || !data) return { erro: e.generico };

  invalidarOApp();
  redirect(`/app/grupos/${data}`);
}

export type EstadoDaEntrada = { erro?: string };

export async function entrarNoGrupo(_anterior: EstadoDaEntrada, formData: FormData): Promise<EstadoDaEntrada> {
  await exigirPerfil();
  const { t } = await textosDaRede();
  const convite = String(formData.get("convite") ?? "").toLowerCase();
  if (!pareceConvite(convite)) return { erro: t.grupos.conviteInvalido };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("entrar_no_grupo", { p_convite: convite });
  if (error || !data) {
    if (error?.message.includes("grupo_cheio")) return { erro: t.grupos.grupoCheio };
    if (error?.message.includes("convite_invalido")) return { erro: t.grupos.conviteInvalido };
    return { erro: t.grupos.erros.generico };
  }

  invalidarOApp();
  redirect(`/app/grupos/${data}`);
}

/** Sair do grupo. O dono não sai (o RLS recusa): para isso, apaga o grupo. */
export async function sairDoGrupo(grupoId: string): Promise<void> {
  const eu = await exigirPerfil();
  if (!pareceUuid(grupoId)) return;
  const supabase = await createClient();
  await supabase.from("grupo_membros").delete().eq("grupo_id", grupoId).eq("perfil_id", eu.id);
  invalidarOApp();
  redirect("/app/grupos");
}

/** O dono tira alguém. Os registros que a pessoa já fez continuam no grupo. */
export async function removerMembro(grupoId: string, perfilId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(grupoId) || !pareceUuid(perfilId)) return;
  const supabase = await createClient();
  await supabase.from("grupo_membros").delete().eq("grupo_id", grupoId).eq("perfil_id", perfilId);
  invalidarOApp();
}

/**
 * Troca o link de convite: o antigo para de funcionar na hora. O segredo novo
 * nasce aqui (16 bytes aleatórios, o mesmo formato do padrão do banco); o RLS
 * só deixa o dono gravar.
 */
export async function trocarLink(grupoId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(grupoId)) return;
  const supabase = await createClient();
  await supabase.from("grupos").update({ convite: randomBytes(16).toString("hex") }).eq("id", grupoId);
  invalidarOApp();
}

/** Apaga o grupo (só o dono). Os registros continuam com quem registrou. */
export async function apagarGrupo(grupoId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(grupoId)) return;
  const supabase = await createClient();
  await supabase.from("grupos").delete().eq("id", grupoId);
  invalidarOApp();
  redirect("/app/grupos");
}
