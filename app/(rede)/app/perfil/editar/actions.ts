"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { exigirPerfil } from "@/lib/auth/session";
import { CACHE_DA_FOTO } from "@/lib/domain/publicacao";
import { normalizarUsuario, usuarioValido } from "@/lib/domain/usuario";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

export type EstadoDoPerfil = {
  erros?: Partial<Record<"nome" | "usuario" | "bio", string>>;
  erro?: string;
  salvo?: number;
};

export async function salvarPerfil(_anterior: EstadoDoPerfil, formData: FormData): Promise<EstadoDoPerfil> {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.editar.erros;

  const nome = String(formData.get("nome") ?? "").trim();
  const usuario = normalizarUsuario(String(formData.get("usuario") ?? ""));
  const bio = String(formData.get("bio") ?? "").trim();

  const erros: EstadoDoPerfil["erros"] = {};
  if (!nome || nome.length > 60) erros.nome = e.nome;
  if (!usuarioValido(usuario)) erros.usuario = e.usuario;
  if (bio.length > 160) erros.bio = e.bio;
  if (Object.keys(erros).length) return { erros };

  const supabase = await createClient();
  const { error } = await supabase
    .from("perfis")
    .update({ nome, usuario, bio: bio || null })
    .eq("id", eu.id);
  if (error) {
    // 23505: o @ é `unique`. Perguntar antes não basta — dois podem pedir juntos.
    return error.code === "23505" ? { erros: { usuario: e.usuarioOcupado } } : { erro: e.generico };
  }

  revalidatePath("/app", "layout");
  if (usuario !== eu.usuario) redirect(`/app/u/${usuario}`);
  return { salvo: Date.now() };
}

export type EstadoDaFoto = { erro?: string };

/**
 * Troca a foto de perfil. A ordem importa (07/10): sobe a nova, aponta o
 * perfil para ela e **só então** apaga a antiga — se o update falha, a nova
 * sai; se o remove falha, sobra um arquivo órfão, que é menos ruim que ficar
 * sem foto. O nome é aleatório por versão: a URL assinada vive uma hora, e com
 * nome fixo o navegador mostraria a foto velha do cache.
 */
export async function trocarFoto(formData: FormData): Promise<EstadoDaFoto> {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const foto = formData.get("foto");
  if (!(foto instanceof File) || foto.size === 0 || foto.size > 2 * 1024 * 1024 || foto.type !== "image/jpeg") {
    return { erro: t.editar.erros.foto };
  }

  const supabase = await createClient();
  const caminho = `${eu.id}/${randomUUID()}.jpg`;
  const { error: erroDoEnvio } = await supabase.storage
    .from("avatares")
    .upload(caminho, foto, { contentType: "image/jpeg", upsert: false, cacheControl: CACHE_DA_FOTO });
  if (erroDoEnvio) return { erro: t.editar.erros.foto };

  const { error } = await supabase.from("perfis").update({ avatar_path: caminho }).eq("id", eu.id);
  if (error) {
    await supabase.storage.from("avatares").remove([caminho]);
    return { erro: t.editar.erros.foto };
  }
  if (eu.avatar_path) await supabase.storage.from("avatares").remove([eu.avatar_path]);

  revalidatePath("/app", "layout");
  return {};
}

export async function removerFoto(): Promise<void> {
  const eu = await exigirPerfil();
  if (!eu.avatar_path) return;
  const supabase = await createClient();
  const { error } = await supabase.from("perfis").update({ avatar_path: null }).eq("id", eu.id);
  if (!error) await supabase.storage.from("avatares").remove([eu.avatar_path]);
  revalidatePath("/app", "layout");
}

/**
 * Conta privada: os registros do perfil passam a aparecer só para amigos
 * (seguir de volta). Quem decide quem vê é o RLS de `publicacoes` (0058); esta
 * ação só vira a chave. Devolve se gravou, para o interruptor desfazer a troca
 * otimista quando não gravou.
 */
export async function mudarPrivacidade(privado: boolean): Promise<boolean> {
  const eu = await exigirPerfil();
  const supabase = await createClient();
  const { error } = await supabase.from("perfis").update({ privado: privado === true }).eq("id", eu.id);
  revalidatePath("/app", "layout");
  return !error;
}
