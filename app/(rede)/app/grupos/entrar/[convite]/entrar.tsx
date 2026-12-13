"use client";

import { useActionState } from "react";

import { useRede } from "@/components/rede/provedor";
import { Button } from "@/components/ui";

import { entrarNoGrupo, type EstadoDaEntrada } from "../../actions";

export function EntrarNoGrupo({ convite }: { convite: string }) {
  const { t } = useRede();
  const [estado, enviar, entrando] = useActionState<EstadoDaEntrada, FormData>(entrarNoGrupo, {});
  return (
    <form action={enviar} noValidate className="space-y-2">
      <input type="hidden" name="convite" value={convite} />
      {estado.erro ? (
        <p role="alert" className="text-[13px] font-semibold text-danger">
          {estado.erro}
        </p>
      ) : null}
      <Button type="submit" block disabled={entrando}>
        {entrando ? t.grupos.entrando : t.grupos.entrar}
      </Button>
    </form>
  );
}
