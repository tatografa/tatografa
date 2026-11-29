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
}: {
  publicacaoId: string;
  curtiEu: boolean;
  curtidas: number;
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

  return (
    <button
      type="button"
      aria-pressed={estado.curtiEu}
      aria-label={estado.curtiEu ? t.publicacao.descurtir : t.publicacao.curtir}
      onClick={() =>
        iniciar(async () => {
          const nova = !estado.curtiEu;
          otimista(nova);
          await curtir(publicacaoId, nova);
        })
      }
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
