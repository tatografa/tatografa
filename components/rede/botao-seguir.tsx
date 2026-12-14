"use client";

import { Check, Plus } from "lucide-react";
import { useOptimistic, useTransition } from "react";

import { seguir } from "@/app/(rede)/app/actions";
import { Button } from "@/components/ui";

import { useRede } from "./provedor";

/**
 * Seguir e deixar de seguir, com resposta imediata. "Seguindo" é o estado, e
 * o rótulo acessível diz o que o próximo toque faz.
 *
 * `pilula`: a versão pequena do cartão da publicação, ao lado do nome do autor
 * ("+ Seguir" / "✓ Seguindo"). Mesmo comportamento; muda só o tamanho.
 */
export function BotaoSeguir({
  perfilId,
  sigo,
  tamanho = "md",
  pilula = false,
  nome,
}: {
  perfilId: string;
  sigo: boolean;
  tamanho?: "sm" | "md";
  pilula?: boolean;
  /** O @ de quem se segue, para o rótulo acessível dizer quem (o cartão tem vários). */
  nome?: string;
}) {
  const { t } = useRede();
  const [, iniciar] = useTransition();
  const [seguindo, otimista] = useOptimistic(sigo, (_atual, novo: boolean) => novo);

  const rotulo = seguindo ? t.perfil.deixarDeSeguir : t.perfil.seguir;
  const alternar = () =>
    iniciar(async () => {
      otimista(!seguindo);
      await seguir(perfilId, !seguindo);
    });

  if (pilula) {
    return (
      <button
        type="button"
        aria-label={nome ? `${rotulo} @${nome}` : rotulo}
        aria-pressed={seguindo}
        onClick={alternar}
        className={
          seguindo
            ? "inline-flex min-h-8 shrink-0 items-center gap-1 rounded-pill border border-border bg-surface px-3 text-[12.5px] font-semibold text-ink-2 transition hover:text-ink"
            : "inline-flex min-h-8 shrink-0 items-center gap-1 rounded-pill bg-brand px-3 text-[12.5px] font-bold text-white transition hover:bg-brand-hover"
        }
      >
        {seguindo ? <Check aria-hidden size={14} /> : <Plus aria-hidden size={14} strokeWidth={2.5} />}
        {seguindo ? t.perfil.seguindo : t.perfil.seguir}
      </button>
    );
  }

  return (
    <Button type="button" size={tamanho} variant={seguindo ? "secondary" : "primary"} aria-label={rotulo} onClick={alternar}>
      {seguindo ? t.perfil.seguindo : t.perfil.seguir}
    </Button>
  );
}
