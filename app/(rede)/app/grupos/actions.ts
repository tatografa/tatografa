"use server";

import { randomBytes, randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { exigirPerfil } from "@/lib/auth/session";
import { diaLocalEmMs } from "@/lib/domain/fuso";
import { MAXIMO_DE_DIAS_DO_DESAFIO, MAXIMO_DO_NOME_DO_GRUPO, pareceConvite } from "@/lib/domain/grupo";
import { pareceUuid } from "@/lib/domain/id";
import { CACHE_DA_FOTO } from "@/lib/domain/publicacao";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

/*
 * As ações dos grupos de desafio (0058). Cada uma confere o perfil e deixa o
 * RLS e as funções do banco decidirem o resto: só o dono edita, troca o link,
 * tira gente, aceita pedidos e apaga; entrar é pelo convite, pela busca (grupo
 * aberto) ou por pedido aceito (fechado, 0063). Toda escrita invalida o app
 * (staleTimes, docs/plan/fluidez.md).
 */

type Cliente = Awaited<ReturnType<typeof createClient>>;

const TIPOS_DA_FOTO = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

/**
 * Sobe a foto do grupo para a pasta dele (`<grupo>/<aleatório>.jpg`) e devolve
 * o caminho — nulo se não veio foto, `false` se veio e não subiu. Só o dono
 * escreve na pasta (policy do bucket); o nome muda a cada troca, então o cache
 * de um ano do navegador nunca serve a foto velha.
 */
async function subirFoto(supabase: Cliente, grupoId: string, formData: FormData): Promise<string | null | false> {
  const foto = formData.get("foto");
  if (!(foto instanceof File) || foto.size === 0) return null;
  const extensao = TIPOS_DA_FOTO.get(foto.type);
  if (!extensao || foto.size > 2 * 1024 * 1024) return false;
  const caminho = `${grupoId}/${randomUUID()}.${extensao}`;
  const { error } = await supabase.storage
    .from("grupos")
    .upload(caminho, foto, { contentType: foto.type, upsert: false, cacheControl: CACHE_DA_FOTO });
  return error ? false : caminho;
}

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

  // O grupo nasce fechado (padrão do banco); aberto e foto vêm depois, porque a
  // pasta da foto é o id do grupo. Se a foto falhar o grupo continua criado —
  // e a foto se põe depois em "Editar grupo".
  const foto = await subirFoto(supabase, data, formData);
  const aberto = formData.get("privado") === "nao";
  if (aberto || foto) {
    await supabase
      .from("grupos")
      .update({ ...(aberto ? { privado: false } : {}), ...(foto ? { foto_path: foto } : {}) })
      .eq("id", data);
  }

  invalidarOApp();
  redirect(`/app/grupos/${data}`);
}

export type EstadoDaEdicao = { erros?: Partial<Record<"nome" | "foto", string>>; erro?: string };

/**
 * O dono edita nome, foto e quem pode entrar. A foto tem três caminhos
 * (`foto_acao`): manter, trocar ou remover; a antiga sai do bucket só depois de
 * o grupo apontar para a nova. As datas não mudam aqui: mexer nelas mudaria o
 * ranking de quem já registrou.
 */
export async function editarGrupo(_anterior: EstadoDaEdicao, formData: FormData): Promise<EstadoDaEdicao> {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.grupos.erros;

  const id = String(formData.get("grupo") ?? "");
  if (!pareceUuid(id)) return { erro: e.generico };
  const nome = String(formData.get("nome") ?? "").trim();
  if (!nome || nome.length > MAXIMO_DO_NOME_DO_GRUPO) return { erros: { nome: e.nome } };

  const supabase = await createClient();
  const { data: atual } = await supabase.from("grupos").select("foto_path").eq("id", id).eq("dono_id", eu.id).maybeSingle();
  if (!atual) return { erro: e.generico };

  const acao = String(formData.get("foto_acao") ?? "manter");
  let fotoPath = atual.foto_path;
  if (acao === "remover") fotoPath = null;
  if (acao === "trocar") {
    const nova = await subirFoto(supabase, id, formData);
    if (nova === false) return { erros: { foto: t.grupos.erroFoto } };
    if (nova) fotoPath = nova;
  }

  const { error } = await supabase
    .from("grupos")
    .update({ nome, privado: formData.get("privado") !== "nao", foto_path: fotoPath })
    .eq("id", id);
  if (error) {
    if (fotoPath && fotoPath !== atual.foto_path) await supabase.storage.from("grupos").remove([fotoPath]);
    return { erro: e.generico };
  }
  if (atual.foto_path && atual.foto_path !== fotoPath) await supabase.storage.from("grupos").remove([atual.foto_path]);

  invalidarOApp();
  redirect(`/app/grupos/${id}`);
}

/**
 * Entrar num grupo achado na busca: aberto, entra; fechado, vira pedido que o
 * dono responde. Quem decide é `entrar_ou_pedir` (0063).
 */
export async function entrarOuPedir(grupoId: string): Promise<"entrou" | "pedido" | "membro" | "cheio" | null> {
  await exigirPerfil();
  if (!pareceUuid(grupoId)) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("entrar_ou_pedir", { p_grupo: grupoId });
  if (error) return error.message.includes("grupo_cheio") ? "cheio" : null;
  invalidarOApp();
  return data === "entrou" || data === "pedido" || data === "membro" ? data : null;
}

/** Desistir do pedido para entrar. */
export async function cancelarPedido(grupoId: string): Promise<boolean> {
  const eu = await exigirPerfil();
  if (!pareceUuid(grupoId)) return false;
  const supabase = await createClient();
  const { error } = await supabase.from("grupo_pedidos").delete().eq("grupo_id", grupoId).eq("perfil_id", eu.id);
  invalidarOApp();
  return !error;
}

/** O dono aceita ou recusa um pedido (`responder_pedido`, 0063). */
export async function responderPedido(grupoId: string, perfilId: string, aceitar: boolean): Promise<boolean> {
  await exigirPerfil();
  if (!pareceUuid(grupoId) || !pareceUuid(perfilId)) return false;
  const supabase = await createClient();
  const { error } = await supabase.rpc("responder_pedido", { p_grupo: grupoId, p_perfil: perfilId, p_aceitar: aceitar });
  invalidarOApp();
  return !error;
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

/**
 * Zera o placar (0070): o ranking passa a somar só o que vier depois. O valor
 * mandado aqui não importa — o gatilho grava `now()` —, e o RLS só deixa o dono.
 */
export async function zerarPlacar(grupoId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(grupoId)) return;
  const supabase = await createClient();
  await supabase.from("grupos").update({ placar_zerado_em: new Date().toISOString() }).eq("id", grupoId);
  invalidarOApp();
}

/** Apaga o grupo (só o dono). Os registros continuam com quem registrou. */
export async function apagarGrupo(grupoId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(grupoId)) return;
  const supabase = await createClient();
  // A foto sai antes da linha: depois do delete a pasta não é de ninguém, e a
  // policy do bucket não deixaria mais apagá-la.
  const { data: g } = await supabase.from("grupos").select("foto_path").eq("id", grupoId).maybeSingle();
  if (g?.foto_path) await supabase.storage.from("grupos").remove([g.foto_path]);
  await supabase.from("grupos").delete().eq("id", grupoId);
  invalidarOApp();
  redirect("/app/grupos");
}
