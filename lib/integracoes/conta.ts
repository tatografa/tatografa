import "server-only";

import { createClient } from "@/lib/supabase/server";

import { decifrar } from "./cifra";

/**
 * A chave do Hevy de quem está logado, decifrada — ou nula. O RLS de
 * `integracoes` só devolve a linha do próprio dono.
 */
export async function chaveDoHevy(perfilId: string): Promise<string | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("integracoes")
    .select("chave_cifrada")
    .eq("perfil_id", perfilId)
    .eq("provedor", "hevy")
    .maybeSingle();
  return data ? decifrar(data.chave_cifrada) : null;
}
