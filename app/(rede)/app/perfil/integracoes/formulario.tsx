"use client";

import { useActionState, useTransition } from "react";

import { useRede } from "@/components/rede/provedor";
import { Button, Input } from "@/components/ui";

import { conectarHevy, desconectarHevy, type EstadoDoHevy } from "./actions";

const INICIAL: EstadoDoHevy = {};

export function ConectarHevy() {
  const { t } = useRede();
  const i = t.integracoes;
  const [estado, acao, conectando] = useActionState(conectarHevy, INICIAL);
  return (
    <form action={acao} noValidate className="space-y-3">
      <Input
        name="chave"
        label={i.hevyChave}
        hint={i.hevyComoObter}
        type="password"
        autoComplete="off"
        spellCheck={false}
        error={estado.erro}
      />
      <Button type="submit" block disabled={conectando}>
        {conectando ? i.hevyConectando : i.hevyConectar}
      </Button>
    </form>
  );
}

export function DesconectarHevy() {
  const { t } = useRede();
  const [desconectando, iniciar] = useTransition();
  return (
    <Button type="button" variant="ghost" size="sm" disabled={desconectando} onClick={() => iniciar(() => desconectarHevy())}>
      {t.integracoes.hevyDesconectar}
    </Button>
  );
}
