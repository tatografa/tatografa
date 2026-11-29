"use client";

import { createContext, useContext, useMemo } from "react";

import type { Idioma } from "@/lib/domain/idioma";
import { formatos, type Formatos } from "@/lib/i18n/formatos";
import type { TextosDaRede } from "@/lib/i18n/rede";

type ContextoDaRede = { idioma: Idioma; t: TextosDaRede; f: Formatos };

const Contexto = createContext<ContextoDaRede | null>(null);

/**
 * Leva o idioma aos componentes cliente da rede. O layout manda **só o
 * dicionário do idioma escolhido**: os três aqui iriam para o JavaScript de
 * quem abre o app com a internet da academia.
 */
export function ProvedorDaRede({
  idioma,
  textos,
  children,
}: {
  idioma: Idioma;
  textos: TextosDaRede;
  children: React.ReactNode;
}) {
  const valor = useMemo(() => ({ idioma, t: textos, f: formatos(idioma) }), [idioma, textos]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useRede(): ContextoDaRede {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useRede fora do ProvedorDaRede (layout de /app).");
  return valor;
}
