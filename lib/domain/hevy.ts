import { z } from "zod";

import { MAXIMO_DE_EXERCICIOS, MAXIMO_DE_SERIES } from "./publicacao";

/**
 * O treino do Hevy, como a API dele devolve (v1, `api.hevyapp.com`), e a
 * conversão para o rascunho de uma publicação.
 *
 * **Sem tela desde 29/11** (decisão do Otávio: "não quero que conecte com o
 * Hevy ainda"). Fica pronto, e testado, para quando a integração voltar.
 *
 * Módulo neutro, sem rede: o formato e a conversão se testam sem chave nenhuma,
 * e quem chama a API é `lib/integracoes/hevy.ts`. O esquema é **permissivo de
 * propósito** — campo novo do Hevy não pode derrubar a importação —, e estreito
 * só no que a publicação usa.
 */
const serie = z.object({
  type: z.string().nullish(),
  weight_kg: z.number().nullish(),
  reps: z.number().nullish(),
});

const exercicio = z.object({
  title: z.string(),
  sets: z.array(serie).default([]),
});

export const treinoDoHevy = z.object({
  id: z.string(),
  title: z.string().nullish(),
  start_time: z.string().nullish(),
  end_time: z.string().nullish(),
  exercises: z.array(exercicio).default([]),
});

export type TreinoDoHevy = z.infer<typeof treinoDoHevy>;

export const paginaDeTreinos = z.object({
  workouts: z.array(treinoDoHevy).default([]),
});

/** O que o formulário de publicar recebe pronto. A foto continua sendo da pessoa. */
export type Rascunho = {
  titulo: string;
  duracaoMin: number | null;
  iniciadoEm: string | null;
  fonte: "manual" | "hevy";
  externoId: string | null;
  exercicios: { nome: string; series: { repeticoes: number | null; cargaKg: number | null }[] }[];
};


/**
 * Do Hevy para o rascunho. **O aquecimento sai**: série de aquecimento não é o
 * treino, e contá-la inflaria o que a pessoa mostra para a rede. Série sem
 * repetição nem carga (cardio por tempo, distância) também sai — a publicação
 * só tem lugar para repetição e carga.
 */
export function rascunhoDoHevy(treino: TreinoDoHevy): Rascunho {
  const inicio = treino.start_time ? Date.parse(treino.start_time) : NaN;
  const fim = treino.end_time ? Date.parse(treino.end_time) : NaN;
  const minutos = Number.isFinite(inicio) && Number.isFinite(fim) ? Math.round((fim - inicio) / 60_000) : null;

  return {
    titulo: (treino.title ?? "").trim().slice(0, 60) || "Treino",
    duracaoMin: minutos && minutos >= 1 && minutos <= 600 ? minutos : null,
    iniciadoEm: Number.isFinite(inicio) ? new Date(inicio).toISOString() : null,
    fonte: "hevy",
    externoId: treino.id.slice(0, 100),
    exercicios: treino.exercises.slice(0, MAXIMO_DE_EXERCICIOS).map((ex) => ({
      nome: ex.title.trim().slice(0, 80) || "Exercício",
      series: ex.sets
        .filter((s) => s.type !== "warmup" && (s.reps != null || s.weight_kg != null))
        .slice(0, MAXIMO_DE_SERIES)
        .map((s) => ({
          repeticoes: s.reps != null ? Math.max(0, Math.min(1000, Math.round(s.reps))) : null,
          cargaKg: s.weight_kg != null ? Math.max(0, Math.min(2000, Math.round(s.weight_kg * 100) / 100)) : null,
        })),
    })),
  };
}
