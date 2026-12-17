"use client";

import { Heart } from "lucide-react";
import { useOptimistic, useTransition } from "react";

import { curtir } from "@/app/(rede)/app/actions";
import { plural } from "@/lib/i18n/texto";
import { cn } from "@/lib/utils";

import { useRede } from "./provedor";

/**
 * Curtir responde **na hora**: o coração enche antes da resposta do servidor
 * (`useOptimistic`) e volta sozinho se a escrita falhar. Com a internet da
 * academia, esperar a ida e a volta para pintar um coração parece app quebrado.
 */
export function BotaoCurtir({
  publicacaoId,
  curtiEu,
  curtidas,
  trilho = false,
}: {
  publicacaoId: string;
  curtiEu: boolean;
  curtidas: number;
  /**
   * O feed em tela cheia: ícone grande e branco sobre a foto, o número embaixo,
   * na coluna da direita. O rótulo acessível leva o número, que embaixo do
   * ícone aparece sem a palavra.
   */
  trilho?: boolean;
}) {
  const { t } = useRede();
  const [, iniciar] = useTransition();
  const [estado, otimista] = useOptimistic(
    { curtiEu, curtidas },
    (atual, curtida: boolean) => ({
      curtiEu: curtida,
      curtidas: Math.max(0, atual.curtidas + (curtida ? 1 : -1)),
    }),
  );

  const alternar = () =>
    iniciar(async () => {
      const nova = !estado.curtiEu;
      otimista(nova);
      await curtir(publicacaoId, nova);
    });

  if (trilho) {
    return (
      <button
        type="button"
        aria-pressed={estado.curtiEu}
        aria-label={`${estado.curtiEu ? t.publicacao.descurtir : t.publicacao.curtir}, ${plural(estado.curtidas, t.publicacao.curtidas)}`}
        onClick={alternar}
        className="flex min-w-11 flex-col items-center gap-0.5 text-[12.5px] font-semibold text-dark-text"
      >
        <Heart
          aria-hidden
          size={32}
          strokeWidth={estado.curtiEu ? 0 : 2}
          className={cn("drop-shadow transition", estado.curtiEu ? "fill-brand-on-dark" : "fill-dark-bg/20")}
        />
        <span className="tabular-nums drop-shadow">{estado.curtidas}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={estado.curtiEu}
      aria-label={estado.curtiEu ? t.publicacao.descurtir : t.publicacao.curtir}
      onClick={alternar}
      className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[13.5px] font-semibold text-ink-2 transition hover:bg-canvas-sunken"
    >
      <Heart
        aria-hidden
        size={20}
        className={cn("transition", estado.curtiEu ? "fill-brand text-brand" : "text-ink-3")}
      />
      <span className="tabular-nums">{plural(estado.curtidas, t.publicacao.curtidas)}</span>
    </button>
  );
}
