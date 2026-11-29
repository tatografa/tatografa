"use server";

import { redirect } from "next/navigation";

import { exigirUsuario } from "@/lib/auth/session";
import { normalizarUsuario, usuarioValido } from "@/lib/domain/usuario";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

export type EstadoDoBemVindo = { erros?: Partial<Record<"nome" | "usuario", string>>; erro?: string };

/** Cria o perfil de quem chegou sem um. A policy só deixa criar o próprio (`id = auth.uid()`). */
export async function criarPerfil(_anterior: EstadoDoBemVindo, formData: FormData): Promise<EstadoDoBemVindo> {
  const user = await exigirUsuario();
  const { t } = await textosDaRede();
  const e = t.editar.erros;

  const nome = String(formData.get("nome") ?? "").trim();
  const usuario = normalizarUsuario(String(formData.get("usuario") ?? ""));
  const erros: EstadoDoBemVindo["erros"] = {};
  if (!nome || nome.length > 60) erros.nome = e.nome;
  if (!usuarioValido(usuario)) erros.usuario = e.usuario;
  if (Object.keys(erros).length) return { erros };

  const supabase = await createClient();
  const { error } = await supabase.from("perfis").insert({ id: user.id, usuario, nome });
  if (error) {
    // 23505 pode ser o @ ocupado ou o perfil que já existe; o segundo vai para o app.
    const { data } = await supabase.from("perfis").select("id").eq("id", user.id).maybeSingle();
    if (data) redirect("/app");
    return error.code === "23505" ? { erros: { usuario: e.usuarioOcupado } } : { erro: e.generico };
  }
  redirect("/app");
}
