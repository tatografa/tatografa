"use client";

import { Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { marcarForma } from "./foto-do-feed";
import { useRede } from "./provedor";

/**
 * O vídeo no feed em tela cheia. **Toca só quando está na tela** (60% dele
 * visível), sem som e em loop; ao sair, pausa. Um vídeo tocando por vez é o
 * que segura o consumo de dados no 4G da academia — com `preload="metadata"`,
 * o que ainda não apareceu baixa só o começo.
 *
 * Tocar na imagem pausa e retoma; o botão do alto-falante liga o som. Quem
 * pediu menos movimento ao sistema não vê nada começar sozinho: o vídeo espera
 * o toque. `#t=0.1` faz o Safari do iPhone mostrar o primeiro quadro em vez de
 * um retângulo preto. Como a foto (`FotoDoFeed`): vídeo em pé preenche a
 * tela, deitado vai inteiro.
 */
export function VideoDoFeed({ src }: { src: string }) {
  const { t } = useRede();
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [mudo, setMudo] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // O vídeo que já tinha os metadados antes de hidratar não dispara o evento de novo.
    if (video.readyState >= 1) marcarForma(video);
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          if (!calmo) void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 },
    );
    observador.observe(video);
    return () => observador.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        src={`${src}#t=0.1`}
        muted={mudo}
        loop
        playsInline
        preload="metadata"
        onLoadedMetadata={(e) => marcarForma(e.currentTarget)}
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        className="absolute inset-0 size-full object-cover data-[forma=deitada]:object-contain"
      />
      <button
        type="button"
        aria-label={tocando ? t.feed.pausar : t.feed.tocar}
        onClick={() => {
          const video = ref.current;
          if (!video) return;
          if (video.paused) void video.play().catch(() => {});
          else video.pause();
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {tocando ? null : (
          <span className="flex size-16 items-center justify-center rounded-full bg-dark-bg/50 text-dark-text">
            <Play aria-hidden size={28} className="ml-1 fill-current" />
          </span>
        )}
      </button>
      <button
        type="button"
        aria-label={mudo ? t.feed.ligarSom : t.feed.desligarSom}
        aria-pressed={!mudo}
        onClick={() => setMudo((m) => !m)}
        className="absolute top-[calc(64px+env(safe-area-inset-top))] right-3 z-10 flex size-11 items-center justify-center rounded-full bg-dark-bg/50 text-dark-text"
      >
        {mudo ? <VolumeX aria-hidden size={20} /> : <Volume2 aria-hidden size={20} />}
      </button>
    </>
  );
}
