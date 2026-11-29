import { redirect } from "next/navigation";
import { cache } from "react";

import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export type Perfil = Tables<"perfis">;

/**
 * Exige uma sessão. Use onde basta estar logado — `/bem-vindo`, a tela de
 * escolher o @ de quem chegou sem perfil.
 */
export const exigirUsuario = cache(async function exigirUsuario() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/entrar");
  return user;
});

/**
 * Exige uma sessão **com perfil na rede**. Use no layout de `/app`.
 *
 * É a autorização de verdade — o proxy só evita render à toa. A checagem é a
 * linha em `perfis`, não metadado: metadado é editável pelo próprio usuário.
 * Conta sem perfil (cadastro com @ que já estava ocupado, ou conta antiga que
 * o backfill da 0055 não alcançou) vai escolher o @ em `/bem-vindo`.
 *
 * `cache()` por requisição: o layout autoriza e as páginas de dentro precisam
 * do mesmo perfil para o cabeçalho.
 */
export const exigirPerfil = cache(async function exigirPerfil(): Promise<Perfil> {
  const user = await exigirUsuario();
  const supabase = await createClient();
  const { data: perfil } = await supabase
    .from("perfis")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();
  if (!perfil) redirect("/bem-vindo");
  return perfil;
});
