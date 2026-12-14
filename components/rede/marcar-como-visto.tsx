"use client";

import { useEffect, useRef } from "react";

import { marcarGrupoVisto, marcarSeguidoresVistos } from "@/app/(rede)/app/actions";

/**
 * Avisa o servidor que a pessoa viu as novidades desta tela — uma vez, ao
 * abrir. Fica num componente cliente, e não na página, porque marcar é uma
 * escrita, e só uma Server Action pode invalidar o app depois dela: é isso que
 * faz o número sumir do menu de baixo, que mora no layout e não redesenha
 * sozinho numa navegação. A página só o desenha quando há o que zerar.
 */
export function MarcarComoVisto({ alvo }: { alvo: { grupo: string } | "seguidores" }) {
  const feito = useRef(false);
  useEffect(() => {
    if (feito.current) return;
    feito.current = true;
    void (alvo === "seguidores" ? marcarSeguidoresVistos() : marcarGrupoVisto(alvo.grupo));
  }, [alvo]);
  return null;
}
