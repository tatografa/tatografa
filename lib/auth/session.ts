import { redirect } from "next/navigation";
import { cache } from "react";

import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export type Perfil = Tables<"perfis">;

/** Quem está logado, tirado do token conferido: o id e o metadado do cadastro. */
export type UsuarioDaSessao = { id: string; user_metadata: Record<string, unknown> };

/**
 * Exige uma sessão. Use onde basta estar logado — `/bem-vindo`, a tela de
 * escolher o @ de quem chegou sem perfil.
 *
 * `getClaims()`, e não `getUser()`: o projeto assina o token com chave
 * assimétrica (ES256), então a assinatura se confere **aqui**, com a chave
 * pública guardada em memória, sem perguntar ao servidor de autenticação a cada
 * tela — era uma viagem inteira até São Paulo antes de cada página e de cada
 * curtida (docs/plan/fluidez.md). O RLS confere o mesmo token em cada consulta.
 * O preço conhecido: sessão encerrada em outro aparelho vale até o token vencer
 * (no máximo 1 h), como já valia para o banco.
 */
export const exigirUsuario = cache(async function exigirUsuario(): Promise<UsuarioDaSessao> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) redirect("/entrar");
  return { id: claims.sub, user_metadata: (claims.user_metadata as Record<string, unknown>) ?? {} };
});

/**
 * Exige uma sessão **com perfil na rede**. Use no layout de `/app`.
 *
 * É a autorização de verdade — o proxy só evita render à toa. A checagem é a
 * linha em `perfis`, não metadado: metadado é editável pelo próprio usuário.
 * Conta sem perfil (cadastro com @ que já estava ocupado, ou conta antiga que
 * o backfill da 0055 não alcançou) vai escolher o @ em `/bem-vindo`.
 *
 * `cache()` por requisição: o layout autoriza e as páginas de dentro que
 * precisam do perfil (editar, relógio e apps) reaproveitam a mesma leitura.
 * Página que só precisa do **id** usa `exigirUsuario()`, que sai do token sem
 * ida ao banco: assim a consulta da página começa junto com a do layout, em vez
 * de esperar por ela (docs/plan/fluidez.md). Quem barra conta sem perfil
 * continua sendo o layout.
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
