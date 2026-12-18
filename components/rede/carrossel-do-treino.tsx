"use client";

import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { useRede } from "./provedor";

/**
 * O registro com foto ou vídeo **e** exercícios vira um carrossel de duas
 * páginas (18/12, pedido do Otávio): a primeira é a mídia, limpa, só com quem
 * postou, o nome do treino e a legenda; a segunda é a ficha, série a série. A
 * lista de exercícios por cima da foto cobria justamente o que a pessoa postou.
 *
 * Rolagem nativa com encaixe (`snap-x`), dentro do feed que rola na vertical:
 * arrastar para o lado troca de página, para cima troca de publicação. As
 * duas bolinhas no alto dizem em que página se está e levam a ela. Qualquer
 * elemento da capa com `data-ir-ficha` (o "Ver treino" do resumo, que é
 * componente servidor) leva à ficha — o clique sobe até aqui.
 *
 * O vídeo da capa pausa sozinho na ficha: ele toca só enquanto está na tela
 * (`VideoDoFeed`), e a ficha o tira da tela pelo lado.
 */
export function CarrosselDoTreino({ capa, ficha }: { capa: React.ReactNode; ficha: React.ReactNode }) {
  const { t } = useRede();
  const ref = useRef<HTMLDivElement>(null);
  const [pagina, setPagina] = useState(0);
  const rotulos = [t.feed.paginaMidia, t.feed.paginaFicha];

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
          if ((e.target as Element).closest("[data-ir-ficha]")) irPara(1);
        }}
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative h-full w-full shrink-0 snap-start snap-always">
          {capa}
        </div>
        <section
          aria-label={t.feed.paginaFicha}
          className="relative h-full w-full shrink-0 snap-start snap-always"
        >
          {ficha}
        </section>
      </div>

      <div
        role="group"
        aria-label={t.feed.paginas}
        className="absolute inset-x-0 top-[calc(54px+env(safe-area-inset-top))] z-10 flex justify-center gap-1"
      >
        {rotulos.map((rotulo, i) => (
          <button
            key={i}
            type="button"
            aria-label={rotulo}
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
