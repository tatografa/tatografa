import { ChevronRight, Trophy, Users } from "lucide-react";
import Link from "next/link";

import { posicoesDoRanking, situacaoDoDesafio } from "@/lib/domain/grupo";
import type { Formatos } from "@/lib/i18n/formatos";
import type { TextosDaRede } from "@/lib/i18n/rede";
import { plural, preencher } from "@/lib/i18n/texto";
import type { LinhaDoPlacar } from "@/lib/queries/grupos";
import type { GrupoDoRegistro } from "@/lib/queries/rede";
import { cn } from "@/lib/utils";

/** Quantas pessoas o placar mostra antes de pular para quem postou. */
const NO_PLACAR = 5;

/**
 * A página do placar no carrossel do feed (19/12, fase 2): onde quem postou
 * está **agora** no desafio em que o registro entrou — a posição, os pontos,
 * os dias com treino e quanto falta para subir —, e o topo do ranking. É o
 * placar de hoje, não o do dia do registro: o título diz "Ranking de agora".
 *
 * Os números saem de `ranking_do_grupo` (via `placares_dos_grupos`, 0069), a
 * mesma conta da página do grupo, e a posição usa a mesma regra de empate
 * (`posicoesDoRanking`: quem fez os mesmos pontos divide o lugar). Componente
 * servidor; o único caminho de saída é o link para o desafio.
 */
export function PlacarDoDesafio({
  autorId,
  grupo,
  linhas,
  t,
  f,
}: {
  autorId: string;
  grupo: GrupoDoRegistro;
  linhas: LinhaDoPlacar[];
  t: TextosDaRede;
  f: Formatos;
}) {
  const posicoes = posicoesDoRanking(linhas.map((l) => l.pontos));
  const iAutor = linhas.findIndex((l) => l.perfilId === autorId);
  const autor = iAutor >= 0 ? linhas[iAutor] : null;
  const posAutor = iAutor >= 0 ? posicoes[iAutor] : null;
  // Quem está logo acima: o primeiro com mais pontos que quem postou.
  const acima = autor ? [...linhas.slice(0, iAutor)].reverse().find((l) => l.pontos > autor.pontos) : undefined;
  const posAcima = acima ? posicoes[linhas.indexOf(acima)] : null;
  const maximo = Math.max(1, linhas[0]?.pontos ?? 0);

  const topo = linhas.slice(0, NO_PLACAR).map((l, i) => ({ l, pos: posicoes[i] }));
  const autorForaDoTopo = autor && iAutor >= NO_PLACAR;

  const s = situacaoDoDesafio(grupo.inicio, grupo.fim);
  const estado =
    s.estado === "vai_comecar"
      ? plural(s.faltam, t.grupos.faltamParaComecar)
      : s.estado === "em_andamento"
        ? plural(s.restam, t.grupos.restam)
        : t.grupos.encerrado;

  return (
    <div className="absolute inset-0 overflow-y-auto bg-radial-[at_85%_0%] from-brand/45 via-dark-bg to-dark-bg pt-[calc(84px+env(safe-area-inset-top))] pr-[76px] pb-6 pl-4 [scrollbar-width:none]">
      <p className="flex items-center gap-1.5 text-[13px] font-semibold text-dark-text/70">
        <Users aria-hidden size={14} className="shrink-0" />
        <span className="truncate">{grupo.nome}</span>
      </p>
      <p className="mt-0.5 text-[12.5px] text-dark-text/60">
        {preencher(t.grupos.periodo, { inicio: f.diaDoCalendario(grupo.inicio), fim: f.diaDoCalendario(grupo.fim) })} ·{" "}
        <span className={cn("font-semibold", s.estado === "em_andamento" ? "text-brand-on-dark" : "text-dark-text/80")}>
          {estado}
        </span>
      </p>

      {autor && posAutor ? (
        <>
          <p className="mt-4 text-[52px] leading-none font-extrabold tracking-[-0.03em] tabular-nums">
            {preencher(t.feed.posicao, { n: posAutor })}
          </p>
          <p className="mt-1 text-[14px] text-dark-text/80">
            <span className="font-bold text-dark-text">{autor.nome}</span> · {plural(linhas.length, t.feed.placarDe)}
          </p>

          <dl className="mt-4 grid grid-cols-3 gap-2">
            <div className="flex flex-col-reverse justify-end rounded-[12px] bg-dark-text/[0.08] px-2.5 py-2">
              <dt className="text-[11.5px] leading-tight text-dark-text/70">{t.feed.statPontos}</dt>
              <dd className="text-[20px] font-extrabold tabular-nums">{autor.pontos}</dd>
            </div>
            <div className="flex flex-col-reverse justify-end rounded-[12px] bg-dark-text/[0.08] px-2.5 py-2">
              <dt className="text-[11.5px] leading-tight text-dark-text/70">{t.feed.statDias}</dt>
              <dd className="text-[20px] font-extrabold tabular-nums">{autor.dias}</dd>
            </div>
            <div className="flex flex-col-reverse justify-end rounded-[12px] bg-dark-text/[0.08] px-2.5 py-2">
              {acima && posAcima ? (
                <>
                  <dt className="text-[11.5px] leading-tight text-dark-text/70">
                    {preencher(t.feed.statFalta, { n: posAcima })}
                  </dt>
                  <dd className="text-[20px] font-extrabold tabular-nums">{acima.pontos - autor.pontos}</dd>
                </>
              ) : (
                <>
                  <dt className="text-[11.5px] leading-tight text-dark-text/70">{t.feed.statLider}</dt>
                  <dd className="flex h-[30px] items-center text-brand-on-dark">
                    <Trophy aria-hidden size={20} />
                  </dd>
                </>
              )}
            </div>
          </dl>
        </>
      ) : null}

      <h3 className="mt-5 mb-2 text-[13px] font-semibold text-dark-text/70">{t.feed.rankingAgora}</h3>
      <ol className="space-y-1.5">
        {topo.map(({ l, pos }) => (
          <LinhaDoTopo key={l.perfilId} l={l} pos={pos} maximo={maximo} destaque={l.perfilId === autorId} t={t} />
        ))}
        {autorForaDoTopo && autor && posAutor ? (
          <>
            <li aria-hidden className="pl-1 text-dark-text/50">
              …
            </li>
            <LinhaDoTopo l={autor} pos={posAutor} maximo={maximo} destaque t={t} />
          </>
        ) : null}
      </ol>

      <Link
        href={`/app/grupos/${grupo.id}`}
        className="mt-4 inline-flex min-h-11 items-center gap-1 text-[14px] font-semibold text-dark-text/85 hover:text-dark-text"
      >
        {t.feed.verDesafio}
        <ChevronRight aria-hidden size={16} />
      </Link>
    </div>
  );
}

function LinhaDoTopo({
  l,
  pos,
  maximo,
  destaque,
  t,
}: {
  l: LinhaDoPlacar;
  pos: number;
  maximo: number;
  destaque: boolean;
  t: TextosDaRede;
}) {
  return (
    <li className={cn("rounded-[10px] px-2 py-1.5", destaque && "bg-dark-text/[0.08]")}>
      <div className="flex items-baseline gap-2 text-[13.5px]">
        <span className="w-5 shrink-0 text-dark-text/60 tabular-nums">{pos}</span>
        <span className={cn("min-w-0 flex-1 truncate", destaque ? "font-bold" : "font-semibold")}>{l.nome}</span>
        <span className="shrink-0 font-bold tabular-nums">{plural(l.pontos, t.grupos.pts)}</span>
      </div>
      <div aria-hidden className="mt-1 ml-7 h-1.5 overflow-hidden rounded-full bg-dark-text/10">
        <div
          className={cn("h-full rounded-full", destaque ? "bg-brand-on-dark" : "bg-dark-text/40")}
          style={{ width: `${Math.round((l.pontos / maximo) * 100)}%` }}
        />
      </div>
    </li>
  );
}
