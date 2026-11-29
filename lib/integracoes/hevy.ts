import "server-only";

import { paginaDeTreinos, treinoDoHevy, type TreinoDoHevy } from "@/lib/domain/hevy";

/**
 * Chamadas à API pública do Hevy (v1). A chave é a do Hevy Pro da própria
 * pessoa (Settings → Developer) e vai no cabeçalho `api-key`.
 *
 * Do servidor, nunca do navegador: a chave não sai do servidor depois de salva
 * (o banco guarda cifrada, `lib/integracoes/cifra.ts`).
 */
const BASE = "https://api.hevyapp.com/v1";

export type ResultadoDoHevy<T> =
  | { ok: true; dado: T }
  | { ok: false; erro: "chave" | "rede" | "formato" };

async function pedir(caminho: string, chave: string): Promise<ResultadoDoHevy<unknown>> {
  try {
    const resposta = await fetch(`${BASE}${caminho}`, {
      headers: { "api-key": chave, accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (resposta.status === 401 || resposta.status === 403) return { ok: false, erro: "chave" };
    if (!resposta.ok) return { ok: false, erro: "rede" };
    return { ok: true, dado: await resposta.json() };
  } catch {
    return { ok: false, erro: "rede" };
  }
}

/** Confere a chave antes de guardar: o endpoint mais barato que exige chave. */
export async function chaveDoHevyFunciona(chave: string): Promise<ResultadoDoHevy<true>> {
  const r = await pedir("/workouts/count", chave);
  return r.ok ? { ok: true, dado: true } : r;
}

export async function ultimosTreinosDoHevy(chave: string): Promise<ResultadoDoHevy<TreinoDoHevy[]>> {
  const r = await pedir("/workouts?page=1&pageSize=10", chave);
  if (!r.ok) return r;
  const analise = paginaDeTreinos.safeParse(r.dado);
  return analise.success ? { ok: true, dado: analise.data.workouts } : { ok: false, erro: "formato" };
}

export async function treinoDoHevyPorId(chave: string, id: string): Promise<ResultadoDoHevy<TreinoDoHevy>> {
  const r = await pedir(`/workouts/${encodeURIComponent(id)}`, chave);
  if (!r.ok) return r;
  // A resposta já veio com e sem envelope em versões da API; aceita as duas.
  const bruto = (r.dado as { workout?: unknown })?.workout ?? r.dado;
  const analise = treinoDoHevy.safeParse(bruto);
  return analise.success ? { ok: true, dado: analise.data } : { ok: false, erro: "formato" };
}
