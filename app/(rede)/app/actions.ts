"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { exigirPerfil } from "@/lib/auth/session";
import { pareceUuid } from "@/lib/domain/id";
import { createClient } from "@/lib/supabase/server";

/*
 * As ações sociais. Cada uma confere o perfil (`exigirPerfil`) e manda o id que
 * ele devolveu; o RLS da 0055 confere de novo — `perfil_id = auth.uid()` em
 * curtir, seguir e comentar. O id que vem da tela é só o alvo.
 *
 * **Toda escrita invalida o app inteiro** (`revalidatePath("/app", "layout")`).
 * O navegador guarda por 30 s as telas já vistas (`staleTimes` em
 * next.config.ts), para trocar de aba ser instantâneo; sem invalidar, voltar ao
 * feed logo depois de curtir mostraria o coração vazio de novo — e o
 * `useOptimistic` desfaria a curtida na tela (docs/plan/fluidez.md).
 */

function invalidarOApp() {
  revalidatePath("/app", "layout");
}

export async function curtir(publicacaoId: string, curtida: boolean): Promise<boolean> {
  const eu = await exigirPerfil();
  if (!pareceUuid(publicacaoId)) return false;
  const supabase = await createClient();
  const { error } = curtida
    ? await supabase
        .from("curtidas")
        .upsert({ publicacao_id: publicacaoId, perfil_id: eu.id }, { ignoreDuplicates: true })
    : await supabase.from("curtidas").delete().eq("publicacao_id", publicacaoId).eq("perfil_id", eu.id);
  invalidarOApp();
  return !error;
}

export async function seguir(perfilId: string, seguindo: boolean): Promise<boolean> {
  const eu = await exigirPerfil();
  if (!pareceUuid(perfilId) || perfilId === eu.id) return false;
  const supabase = await createClient();
  const { error } = seguindo
    ? await supabase
        .from("seguidores")
        .upsert({ seguidor_id: eu.id, seguido_id: perfilId }, { ignoreDuplicates: true })
    : await supabase.from("seguidores").delete().eq("seguidor_id", eu.id).eq("seguido_id", perfilId);
  invalidarOApp();
  return !error;
}

export type EstadoDoComentario = { erro?: boolean; ok?: number };

export async function comentar(_anterior: EstadoDoComentario, formData: FormData): Promise<EstadoDoComentario> {
  const eu = await exigirPerfil();
  const publicacaoId = String(formData.get("publicacao") ?? "");
  const texto = String(formData.get("texto") ?? "").trim();
  if (!pareceUuid(publicacaoId) || !texto || texto.length > 500) return { erro: true };
  const supabase = await createClient();
  const { error } = await supabase
    .from("comentarios")
    .insert({ publicacao_id: publicacaoId, autor_id: eu.id, texto });
  if (error) return { erro: true };
  invalidarOApp();
  return { ok: Date.now() };
}

export async function apagarComentario(comentarioId: string, publicacaoId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(comentarioId) || !pareceUuid(publicacaoId)) return;
  const supabase = await createClient();
  await supabase.from("comentarios").delete().eq("id", comentarioId);
  invalidarOApp();
}

/**
 * Apaga a publicação e a foto dela. A linha sai primeiro: é ela que libera a
 * leitura da foto (policy do bucket), então foto que fica para trás já não se
 * lê por ninguém além do dono. Os pontos voltam pelo gatilho de estorno.
 */
export async function apagarPublicacao(publicacaoId: string): Promise<void> {
  const eu = await exigirPerfil();
  if (!pareceUuid(publicacaoId)) return;
  const supabase = await createClient();
  const { data } = await supabase
    .from("publicacoes")
    .delete()
    .eq("id", publicacaoId)
    .eq("perfil_id", eu.id)
    .select("foto_path")
    .maybeSingle();
  if (data?.foto_path) await supabase.storage.from("publicacoes").remove([data.foto_path]);
  invalidarOApp();
  redirect(`/app/u/${eu.usuario}`);
}
