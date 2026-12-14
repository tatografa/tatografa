import "server-only";

import { createClient } from "@/lib/supabase/server";

/** Quanto tempo a URL assinada vale. */
const SEGUNDOS_DA_URL = 4 * 60 * 60;

/** Abaixo disto de validade, a URL guardada é trocada por uma nova. */
const MARGEM_MS = 30 * 60 * 1000;

/** Teto do que fica guardado na memória de uma instância do servidor. */
const MAXIMO_GUARDADO = 5000;

/**
 * URLs já assinadas, por bucket e caminho, na memória desta instância.
 *
 * O motivo é o cache do navegador: cada assinatura nova tem um token novo, e
 * para o navegador é outro endereço — o feed inteiro de fotos era baixado de
 * novo a cada visita (docs/plan/fluidez.md). Reaproveitando a URL enquanto ela
 * vale, a mesma foto tem o mesmo endereço, e o navegador usa a que já tem.
 *
 * **Segurança:** só se devolve URL para caminho que a consulta de quem pediu
 * acabou de devolver — linha que já passou pelo RLS dessa pessoa. Nos dois
 * buckets da rede, poder ver a linha é poder ver a foto (0055). Uma foto apagada
 * sai do bucket, e a URL guardada para de funcionar junto.
 */
const guardadas = new Map<string, { url: string; vence: number }>();

/**
 * URLs assinadas de um lote de caminhos num bucket privado, numa ida só.
 *
 * Os dois buckets da rede (`publicacoes` e `avatares`) são privados: URL
 * pública seria "qualquer um com o link", e o caminho começa pelo id da
 * pessoa. Quem decide se o arquivo pode ser lido é a policy do bucket; caminho
 * recusado simplesmente não volta no mapa, e a tela desenha sem a foto.
 */
export async function urlsAssinadas(
  bucket: "publicacoes" | "avatares" | "grupos",
  caminhos: readonly (string | null | undefined)[],
): Promise<Map<string, string>> {
  const unicos = Array.from(new Set(caminhos.filter((c): c is string => Boolean(c))));
  const mapa = new Map<string, string>();
  if (!unicos.length) return mapa;

  const agora = Date.now();
  const faltam: string[] = [];
  for (const caminho of unicos) {
    const guardada = guardadas.get(`${bucket}/${caminho}`);
    if (guardada && guardada.vence - agora > MARGEM_MS) mapa.set(caminho, guardada.url);
    else faltam.push(caminho);
  }
  if (!faltam.length) return mapa;

  const supabase = await createClient();
  const { data } = await supabase.storage.from(bucket).createSignedUrls(faltam, SEGUNDOS_DA_URL);
  if (guardadas.size > MAXIMO_GUARDADO) guardadas.clear();
  const vence = agora + SEGUNDOS_DA_URL * 1000;
  for (const u of data ?? []) {
    if (!u.path || !u.signedUrl) continue;
    mapa.set(u.path, u.signedUrl);
    guardadas.set(`${bucket}/${u.path}`, { url: u.signedUrl, vence });
  }
  return mapa;
}

/** A URL de uma foto só (o próprio avatar, no cabeçalho do perfil). */
export async function urlAssinada(
  bucket: "publicacoes" | "avatares" | "grupos",
  caminho: string | null,
): Promise<string | null> {
  if (!caminho) return null;
  return (await urlsAssinadas(bucket, [caminho])).get(caminho) ?? null;
}
