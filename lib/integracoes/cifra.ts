import "server-only";

import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/**
 * Cifra das chaves de integração (Hevy), feita **no servidor do app** antes de
 * a chave ir ao banco. Um vazamento do banco — ou uma policy errada — entregaria
 * a conta de alguém no Hevy; com a cifra, entrega texto inútil sem o segredo,
 * que mora só na Vercel (`REPS_CHAVE_INTEGRACOES`, 32 bytes em base64).
 *
 * AES-256-GCM: o GCM autentica, então uma chave cifrada adulterada no banco
 * falha ao decifrar em vez de virar outra chave. Formato guardado:
 * `v1.<iv>.<tag>.<cifrado>`, cada parte em base64url — o `v1` deixa trocar de
 * algoritmo sem adivinhar o formato das linhas antigas.
 */
function segredo(): Buffer | null {
  const bruto = process.env.REPS_CHAVE_INTEGRACOES;
  if (!bruto) return null;
  const chave = Buffer.from(bruto, "base64");
  return chave.length === 32 ? chave : null;
}

/** A integração pode ser ligada neste ambiente? Sem segredo, a tela diz que não. */
export function cifraDisponivel(): boolean {
  return segredo() !== null;
}

export function cifrar(texto: string): string {
  const chave = segredo();
  if (!chave) throw new Error("REPS_CHAVE_INTEGRACOES ausente ou com tamanho errado");
  const iv = randomBytes(12);
  const cifra = createCipheriv("aes-256-gcm", chave, iv);
  const cifrado = Buffer.concat([cifra.update(texto, "utf8"), cifra.final()]);
  const tag = cifra.getAuthTag();
  return ["v1", iv, tag, cifrado].map((p) => (typeof p === "string" ? p : p.toString("base64url"))).join(".");
}

export function decifrar(guardado: string): string | null {
  const chave = segredo();
  const [versao, iv, tag, cifrado] = guardado.split(".");
  if (!chave || versao !== "v1" || !iv || !tag || !cifrado) return null;
  try {
    const decifra = createDecipheriv("aes-256-gcm", chave, Buffer.from(iv, "base64url"));
    decifra.setAuthTag(Buffer.from(tag, "base64url"));
    return Buffer.concat([decifra.update(Buffer.from(cifrado, "base64url")), decifra.final()]).toString("utf8");
  } catch {
    return null;
  }
}
