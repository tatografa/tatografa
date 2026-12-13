import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_DELAY, FPS, Word } from "./data";

const CHUNK_SIZE = 3;

type Chunk = { words: Word[]; start: number; end: number };

const buildChunks = (words: Word[]): Chunk[] => {
  const chunks: Chunk[] = [];
  for (let i = 0; i < words.length; i += CHUNK_SIZE) {
    const slice = words.slice(i, i + CHUNK_SIZE);
    chunks.push({ words: slice, start: slice[0].start, end: slice[slice.length - 1].end });
  }
  // cada legenda fica na tela até a próxima começar (sem "piscar" entre grupos)
  for (let i = 0; i < chunks.length - 1; i++) chunks[i].end = chunks[i + 1].start;
  return chunks;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Legendas dinâmicas estilo "karaokê": 2–3 palavras por vez, centralizadas,
 * cada palavra pulando em amarelo exatamente no instante em que é falada
 * (timestamps reais extraídos via faster-whisper sobre o áudio gerado).
 */
export const DynamicCaptions: React.FC<{ words: Word[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const chunks = buildChunks(words);
  const t = (frame - AUDIO_DELAY) / FPS;

  if (t < -0.05) return null;
  const last = chunks[chunks.length - 1];
  if (t > last.end + 0.6) return null;

  const chunk = chunks.find((c) => t >= c.start && t < c.end) ?? (t < chunks[0].start ? chunks[0] : last);
  let activeIdx = chunk.words.findIndex((w, i) => {
    const next = chunk.words[i + 1];
    return t >= w.start && (!next || t < next.start);
  });
  if (activeIdx === -1) activeIdx = t < chunk.words[0].start ? 0 : chunk.words.length - 1;

  return (
    <div
      style={{
        position: "absolute", left: 40, right: 40, bottom: 130, display: "flex", justifyContent: "center",
        alignItems: "center", flexWrap: "wrap", gap: "6px 30px", fontFamily: "'Arial Black', Helvetica, sans-serif",
      }}
    >
      {chunk.words.map((w, i) => {
        const wordStartFrame = AUDIO_DELAY + Math.round(w.start * FPS);
        const localFrame = frame - wordStartFrame;
        const pop = interpolate(localFrame, [0, 6], [1.14, 1], clamp);
        const isActive = i === activeIdx;
        const isPast = i < activeIdx;
        const color = isActive ? "#FFE200" : isPast ? "#ffffff" : "rgba(255,255,255,0.78)";
        return (
          <span
            key={`${w.text}-${i}`}
            style={{
              fontSize: 64, fontWeight: 900, color, textTransform: "uppercase", lineHeight: 1.05,
              transform: `scale(${isActive && localFrame >= 0 ? pop : 1})`,
              display: "inline-block",
              WebkitTextStroke: "7px #0a0a0a",
              paintOrder: "stroke fill",
              textShadow: "0 6px 18px rgba(0,0,0,0.65)",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
