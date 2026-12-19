"use client";

import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { useRede } from "./provedor";

export type PaginaDoCarrossel = { rotulo: string; conteudo: React.ReactNode };

/**
 * A publicação em páginas que se arrastam para o lado (18/12, pedido do
 * Otávio): a primeira é a mídia limpa (ou o cartão gerado, sem foto); depois
 * vêm a **ficha** série a série, quando há foto ou vídeo com exercícios, e o
 * **placar do desafio** (19/12), quando o registro entrou num grupo de que
 * quem olha é membro. A lista de exercícios por cima da foto cobria
 * justamente o que a pessoa postou.
 *
 * Rolagem nativa com encaixe (`snap-x`), dentro do feed que rola na vertical:
 * arrastar para o lado troca de página, para cima troca de publicação. As
 * bolinhas no alto dizem em que página se está e levam a ela. Qualquer
 * elemento com `data-ir-pagina="N"` (o "Ver treino" do resumo, que é
 * componente servidor) leva à página N — o clique sobe até aqui.
 *
 * O vídeo da capa pausa sozinho fora dela: ele toca só enquanto está na tela
 * (`VideoDoFeed`), e as outras páginas o tiram da tela pelo lado.
 */
export function CarrosselDoTreino({ paginas }: { paginas: PaginaDoCarrossel[] }) {
  const { t } = useRede();
  const ref = useRef<HTMLDivElement>(null);
  const [pagina, setPagina] = useState(0);

  function irPara(i: number) {
    const trilho = ref.current;
    if (trilho) trilho.scrollTo({ left: i * trilho.clientWidth, behavior: "smooth" });
  }

  return (
    <>
      <div
        ref={ref}
        onScroll={(e) => {
          const trilho = e.currentTarget;
          setPagina(Math.round(trilho.scrollLeft / Math.max(trilho.clientWidth, 1)));
        }}
        onClick={(e) => {
          const alvo = (e.target as Element).closest<HTMLElement>("[data-ir-pagina]");
          const i = Number(alvo?.dataset.irPagina);
          if (alvo && Number.isInteger(i) && i >= 0 && i < paginas.length) irPara(i);
        }}
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {paginas.map((p, i) => (
          <section
            key={i}
            aria-label={i === 0 ? undefined : p.rotulo}
            className="relative h-full w-full shrink-0 snap-start snap-always"
          >
            {p.conteudo}
          </section>
        ))}
      </div>

      <div
        role="group"
        aria-label={t.feed.paginas}
        className="absolute inset-x-0 top-[calc(54px+env(safe-area-inset-top))] z-10 flex justify-center gap-1"
      >
        {paginas.map((p, i) => (
          <button
            key={i}
            type="button"
            aria-label={p.rotulo}
            aria-current={pagina === i ? "true" : undefined}
            onClick={() => irPara(i)}
            className="flex size-6 items-center justify-center"
          >
            <span
              className={cn(
                "h-1.5 rounded-full drop-shadow transition-all",
                pagina === i ? "w-4 bg-dark-text" : "w-1.5 bg-dark-text/50",
              )}
            />
          </button>
        ))}
      </div>
    </>
  );
}
