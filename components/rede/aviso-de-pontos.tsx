"use client";

import { useEffect, useState } from "react";

import { preencher } from "@/lib/i18n/texto";

import { useRede } from "./provedor";

/**
 * Logo depois de publicar, o feed diz quanto o treino rendeu (`/app?pontos=N`).
 * Era a página da publicação que dizia isso, e ela saiu (18/12). O aviso fica
 * alguns segundos e some; o `?pontos=` sai da barra de endereço na hora, para
 * recarregar o feed não anunciar de novo um ponto já contado.
 */
export function AvisoDePontos({ n }: { n: number }) {
  const { t } = useRede();
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    window.history.replaceState(null, "", window.location.pathname);
    const relogio = window.setTimeout(() => setVisivel(false), 4500);
    return () => window.clearTimeout(relogio);
  }, []);

  return (
    <p
      role="status"
      className={
        visivel
          ? "pointer-events-none absolute inset-x-4 top-[calc(64px+env(safe-area-inset-top))] z-30 mx-auto w-fit max-w-full rounded-pill bg-success px-4 py-2 text-center text-[14px] font-semibold text-white shadow-menu"
          : "sr-only"
      }
    >
      {n > 0 ? preencher(t.publicacao.pontosGanhos, { n }) : t.publicacao.pontosNaoNesse}
    </p>
  );
}
