/**
 * A regra dos pontos, **para a tela explicar**. Quem decide é o banco
 * (`private.pontos_da_publicacao`, migration 0055): ponto calculado aqui seria
 * ponto que a tela inventa. Mudou lá, muda aqui no mesmo commit.
 *
 * - 10 pela primeira publicação **com foto** de cada dia (fuso de São Paulo);
 * - +5 se ela lista pelo menos um exercício;
 * - apagar a publicação estorna o que ela rendeu.
 */
export const PONTOS_POR_DIA_COM_FOTO = 10;
export const BONUS_POR_EXERCICIOS = 5;

/** O que uma publicação **renderia**, se for a primeira com foto do dia. */
export function pontosPrevistos(temFoto: boolean, exercicios: number): number {
  if (!temFoto) return 0;
  return PONTOS_POR_DIA_COM_FOTO + (exercicios > 0 ? BONUS_POR_EXERCICIOS : 0);
}
