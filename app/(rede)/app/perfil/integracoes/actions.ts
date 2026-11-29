"use server";

import { revalidatePath } from "next/cache";

import { exigirPerfil } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { cifrar, cifraDisponivel } from "@/lib/integracoes/cifra";
import { chaveDoHevyFunciona } from "@/lib/integracoes/hevy";
import { createClient } from "@/lib/supabase/server";

export type EstadoDoHevy = { erro?: string };

/**
 * Conecta o Hevy: confere a chave **no Hevy** antes de guardar (chave errada
 * guardada é integração que falha calada depois) e grava cifrada. A chave
 * nunca volta para a tela.
 */
export async function conectarHevy(_anterior: EstadoDoHevy, formData: FormData): Promise<EstadoDoHevy> {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.integracoes.erros;

  const chave = String(formData.get("chave") ?? "").trim();
  if (!chave || chave.length > 200) return { erro: e.vazia };
  if (!cifraDisponivel()) return { erro: t.integracoes.indisponivel };

  const teste = await chaveDoHevyFunciona(chave);
  if (!teste.ok) return { erro: e[teste.erro] };

  const supabase = await createClient();
  const { error } = await supabase
    .from("integracoes")
    .upsert({ perfil_id: eu.id, provedor: "hevy", chave_cifrada: cifrar(chave), conectado_em: new Date().toISOString() });
  if (error) return { erro: e.rede };

  revalidatePath("/app/perfil/integracoes");
  return {};
}

export async function desconectarHevy(): Promise<void> {
  const eu = await exigirPerfil();
  const supabase = await createClient();
  await supabase.from("integracoes").delete().eq("perfil_id", eu.id).eq("provedor", "hevy");
  revalidatePath("/app/perfil/integracoes");
}
