import "server-only";

import { createClient } from "@/lib/supabase/server";

/** Quanto tempo a URL assinada vale. Uma hora: a sessão de quem rola o feed. */
const SEGUNDOS_DA_URL = 60 * 60;

/**
 * URLs assinadas de um lote de caminhos num bucket privado, numa ida só.
 *
 * Os dois buckets da rede (`publicacoes` e `avatares`) são privados: URL
 * pública seria "qualquer um com o link", e o caminho começa pelo id da
 * pessoa. Quem decide se o arquivo pode ser lido é a policy do bucket; caminho
 * recusado simplesmente não volta no mapa, e a tela desenha sem a foto.
 */
export async function urlsAssinadas(
  bucket: "publicacoes" | "avatares",
  caminhos: readonly (string | null | undefined)[],
): Promise<Map<string, string>> {
  const unicos = Array.from(new Set(caminhos.filter((c): c is string => Boolean(c))));
  if (!unicos.length) return new Map();
  const supabase = await createClient();
  const { data } = await supabase.storage.from(bucket).createSignedUrls(unicos, SEGUNDOS_DA_URL);
  const mapa = new Map<string, string>();
  for (const u of data ?? []) if (u.path && u.signedUrl) mapa.set(u.path, u.signedUrl);
  return mapa;
}

/** A URL de uma foto só (o próprio avatar, no cabeçalho do perfil). */
export async function urlAssinada(
  bucket: "publicacoes" | "avatares",
  caminho: string | null,
): Promise<string | null> {
  if (!caminho) return null;
  return (await urlsAssinadas(bucket, [caminho])).get(caminho) ?? null;
}
