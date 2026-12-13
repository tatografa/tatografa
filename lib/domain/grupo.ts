import { diaLocal, diaLocalEmMs } from "./fuso";

/*
 * Regras do grupo de desafio (migration 0058), neutras: a página, o formulário
 * e a ação leem daqui. O banco tem as mesmas travas em `check` — esta cópia
 * existe para a tela responder antes de ir ao servidor, e as duas precisam
 * concordar (mudou lá, muda aqui).
 */

export const MAXIMO_DO_NOME_DO_GRUPO = 60;
/** O desafio mais longo: um ano (o `check` do banco). */
export const MAXIMO_DE_DIAS_DO_DESAFIO = 366;
/** O que o formulário sugere: 30 dias a partir de hoje. */
export const DIAS_PADRAO_DO_DESAFIO = 30;
/** Teto de membros por grupo (o mesmo de `entrar_no_grupo`). */
export const MAXIMO_DE_MEMBROS = 100;

export type SituacaoDoDesafio =
  | { estado: "vai_comecar"; faltam: number }
  | { estado: "em_andamento"; restam: number }
  | { estado: "encerrado" };

/**
 * Em que pé está o desafio, contado em dias de calendário no fuso do produto.
 * `restam` conta o dia de hoje: no último dia, resta 1.
 */
export function situacaoDoDesafio(inicio: string, fim: string, agora: Date = new Date()): SituacaoDoDesafio {
  const hoje = diaLocalEmMs(diaLocal(agora));
  const umDia = 86_400_000;
  if (hoje < diaLocalEmMs(inicio)) return { estado: "vai_comecar", faltam: Math.round((diaLocalEmMs(inicio) - hoje) / umDia) };
  if (hoje > diaLocalEmMs(fim)) return { estado: "encerrado" };
  return { estado: "em_andamento", restam: Math.round((diaLocalEmMs(fim) - hoje) / umDia) + 1 };
}

/** Dá para registrar treino neste desafio hoje? (não encerrado) */
export function aceitaRegistro(fim: string, agora: Date = new Date()): boolean {
  return diaLocalEmMs(diaLocal(agora)) <= diaLocalEmMs(fim);
}

/** O endereço que se manda no WhatsApp. */
export function linkDoConvite(origem: string, convite: string): string {
  return `${origem.replace(/\/$/, "")}/app/grupos/entrar/${convite}`;
}

/** O convite tem a forma que o banco gera (32 hex)? Filtra lixo antes da ida ao banco. */
export function pareceConvite(texto: string): boolean {
  return /^[0-9a-f]{32}$/.test(texto);
}

/**
 * Posição de cada linha do ranking, com empate dividindo a posição (1, 1, 3):
 * quem fez os mesmos pontos não ficou atrás de ninguém, e a ordem alfabética
 * que desempata a lista não é mérito. A lista chega ordenada por pontos.
 */
export function posicoesDoRanking(pontos: number[]): number[] {
  return pontos.map((p, i) => (i > 0 && pontos[i - 1] === p ? -1 : i + 1)).reduce<number[]>((acc, pos, i) => {
    acc.push(pos === -1 ? acc[i - 1] : pos);
    return acc;
  }, []);
}
