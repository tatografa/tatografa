"use client";

/**
 * Marca a mídia como `em-pe` ou `deitada` assim que se sabe o tamanho dela —
 * sem estado do React: o atributo vai direto no elemento, e o CSS decide o
 * enquadramento (`data-[forma=deitada]:object-contain`). Neutro de propósito:
 * a foto e o vídeo do feed usam o mesmo.
 */
export function marcarForma(midia: HTMLImageElement | HTMLVideoElement) {
  const largura = midia instanceof HTMLVideoElement ? midia.videoWidth : midia.naturalWidth;
  const altura = midia instanceof HTMLVideoElement ? midia.videoHeight : midia.naturalHeight;
  if (!largura || !altura) return;
  midia.dataset.forma = largura > altura ? "deitada" : "em-pe";
}

/**
 * A foto no feed em tela cheia (18/12, da captura do Otávio no iPhone).
 * **Foto em pé preenche a tela** (`object-cover`), como no TikTok: a foto do
 * celular é 3:4 e a tela é quase 9:20, e mostrá-la inteira deixava uma faixa
 * desfocada em cima e embaixo que parecia defeito. Corta um pouco dos lados,
 * nunca a cabeça. **Foto deitada vai inteira** (`object-contain`), por cima da
 * cópia desfocada que preenche as bordas — cortada em pé, sobraria um pedaço
 * do meio.
 *
 * Até carregar vale o `object-cover` (o caso comum). A foto que já estava em
 * cache quando a tela hidrata não dispara `onLoad` de novo; a `ref` a confere
 * na montagem.
 */
export function FotoDoFeed({ src, prioridade }: { src: string; prioridade: boolean }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado */}
      <img
        src={src}
        alt=""
        className="absolute inset-0 size-full scale-110 object-cover opacity-50 blur-2xl"
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado */}
      <img
        ref={(img) => {
          if (img?.complete) marcarForma(img);
        }}
        onLoad={(e) => marcarForma(e.currentTarget)}
        src={src}
        alt=""
        className="absolute inset-0 size-full object-cover data-[forma=deitada]:object-contain"
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        decoding="async"
      />
    </>
  );
}
