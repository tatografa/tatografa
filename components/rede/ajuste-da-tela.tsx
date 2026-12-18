"use client";

import { useEffect } from "react";

/** Folga maior que isto não é o defeito do iPhone (é teclado, barra do navegador…): não se mexe. */
const FOLGA_MAXIMA = 90;

/**
 * Remendo para um defeito do iPhone com o app instalado na tela inicial
 * (18/12, captura do Otávio): **às vezes** o app abre com a tela de layout
 * mais curta que a tela de verdade, pela altura da barra de status (59pt no
 * iPhone com Dynamic Island). Tudo que é `position: fixed; bottom: 0` — a
 * barra do menu e o feed em tela cheia — fica suspenso essa altura acima da
 * borda, com o fundo claro da página aparecendo embaixo. Abrir de novo
 * costuma consertar sozinho, por isso o "às vezes". É defeito conhecido do
 * WebKit com `black-translucent` + `viewport-fit=cover` (bugs 237961 e 236445).
 *
 * Em vez de adivinhar a causa, **mede o sintoma**: uma sonda fixa no pé da
 * tela diz onde o navegador acha que é o fundo, e a diferença para a altura
 * real do aparelho vira `--folga-ios`, que a barra e o feed descontam. Só no
 * app instalado (no navegador comum a diferença é a barra do Safari, que é
 * legítima) e só até `FOLGA_MAXIMA`. Fora do defeito a variável é 0 e nada muda.
 * Mede de novo ao abrir, ao voltar ao app e ao girar — o defeito vem e vai.
 */
export function AjusteDaTela() {
  useEffect(() => {
    const instalado =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    // Só no telefone: num iPad em janela a tela real é maior que a janela de propósito.
    if (!instalado || Math.min(screen.width, screen.height) > 500) return;

    const sonda = document.createElement("div");
    sonda.setAttribute("aria-hidden", "true");
    sonda.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;pointer-events:none;visibility:hidden";
    document.body.appendChild(sonda);
    const raiz = document.documentElement;

    function medir() {
      const deitado = window.innerWidth > window.innerHeight;
      // `screen` fica na orientação de retrato no iPhone; o lado que vale depende de como está.
      const alturaReal = deitado
        ? Math.min(screen.width, screen.height)
        : Math.max(screen.width, screen.height);
      const fundo = sonda.getBoundingClientRect().bottom;
      const folga = Math.round(alturaReal - fundo);
      raiz.style.setProperty("--folga-ios", folga > 0 && folga <= FOLGA_MAXIMA ? `${folga}px` : "0px");
    }

    // O iPhone às vezes só acerta a altura um instante depois de abrir.
    const atrasos = [0, 300, 1000].map((ms) => window.setTimeout(medir, ms));
    const aoVoltar = () => {
      if (document.visibilityState === "visible") medir();
    };
    window.addEventListener("resize", medir);
    window.addEventListener("orientationchange", medir);
    window.addEventListener("pageshow", medir);
    document.addEventListener("visibilitychange", aoVoltar);
    return () => {
      atrasos.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("resize", medir);
      window.removeEventListener("orientationchange", medir);
      window.removeEventListener("pageshow", medir);
      document.removeEventListener("visibilitychange", aoVoltar);
      sonda.remove();
      raiz.style.removeProperty("--folga-ios");
    };
  }, []);

  return null;
}
