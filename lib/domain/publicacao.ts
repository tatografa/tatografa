/**
 * Contas sobre uma publicação, para a tela. Neutro: o cartão é servidor, o
 * formulário de publicar é cliente, e os dois mostram o mesmo resumo.
 */
export type Serie = { repeticoes: number | null; cargaKg: number | null };

/** Os mesmos tetos do banco (`publicar_treino`): mais que isso a função recusa. */
export const MAXIMO_DE_EXERCICIOS = 30;
export const MAXIMO_DE_SERIES = 20;

/**
 * "4 séries · 80 kg × 8": a série **mais pesada** e as repetições dela — o
 * par precisa ter acontecido, então não é média nem máximo de cada coluna
 * (o critério do recorde desde 02/09).
 */
export function resumoDasSeries(series: readonly Serie[]): {
  series: number;
  maiorCarga: number | null;
  repsDaMaior: number | null;
} {
  let maior: Serie | null = null;
  for (const s of series) {
    if (s.cargaKg != null && (maior?.cargaKg == null || s.cargaKg > maior.cargaKg)) maior = s;
  }
  return { series: series.length, maiorCarga: maior?.cargaKg ?? null, repsDaMaior: maior?.repeticoes ?? null };
}

export function totalDeSeries(exercicios: readonly { series: readonly Serie[] }[]): number {
  return exercicios.reduce((soma, e) => soma + e.series.length, 0);
}

/**
 * Por quanto tempo (segundos) o navegador pode guardar uma foto enviada — a do
 * treino e a de perfil. Um ano: o nome do arquivo é aleatório a cada envio, então
 * o conteúdo de um endereço nunca muda; foto trocada é arquivo novo. Com o
 * padrão do Supabase (1 h), o celular baixava de novo fotos que já tinha
 * (docs/plan/fluidez.md).
 */
export const CACHE_DA_FOTO = "31536000";
