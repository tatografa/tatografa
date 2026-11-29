"use client";

import { useOptimistic, useTransition } from "react";

import { seguir } from "@/app/(rede)/app/actions";
import { Button } from "@/components/ui";

import { useRede } from "./provedor";

/**
 * Seguir e deixar de seguir, com resposta imediata. "Seguindo" é o estado, e
 * o rótulo acessível diz o que o próximo toque faz.
 */
export function BotaoSeguir({
  perfilId,
  sigo,
  tamanho = "md",
}: {
  perfilId: string;
  sigo: boolean;
  tamanho?: "sm" | "md";
}) {
  const { t } = useRede();
  const [, iniciar] = useTransition();
  const [seguindo, otimista] = useOptimistic(sigo, (_atual, novo: boolean) => novo);

  return (
    <Button
      type="button"
      size={tamanho}
      variant={seguindo ? "secondary" : "primary"}
      aria-label={seguindo ? t.perfil.deixarDeSeguir : t.perfil.seguir}
      onClick={() =>
        iniciar(async () => {
          otimista(!seguindo);
          await seguir(perfilId, !seguindo);
        })
      }
    >
      {seguindo ? t.perfil.seguindo : t.perfil.seguir}
    </Button>
  );
}
