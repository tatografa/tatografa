"use client";

import { useActionState } from "react";

import { Button, Input } from "@/components/ui";
import type { TextosDaRede } from "@/lib/i18n/rede";

import { criarPerfil, type EstadoDoBemVindo } from "./actions";

const INICIAL: EstadoDoBemVindo = {};

export function FormularioDeBemVindo({
  textos,
  nome,
  usuario,
}: {
  textos: TextosDaRede["bemVindo"];
  nome: string;
  usuario: string;
}) {
  const [estado, acao, salvando] = useActionState(criarPerfil, INICIAL);
  return (
    <form action={acao} noValidate className="space-y-4">
      <Input name="nome" label={textos.nome} defaultValue={nome} maxLength={60} autoComplete="name" error={estado.erros?.nome} />
      <Input
        name="usuario"
        label={textos.usuario}
        defaultValue={usuario}
        maxLength={21}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        hint={textos.usuarioAjuda}
        error={estado.erros?.usuario}
      />
      {estado.erro ? (
        <p role="alert" className="text-[13px] font-semibold text-danger">
          {estado.erro}
        </p>
      ) : null}
      <Button type="submit" size="lg" block disabled={salvando}>
        {salvando ? textos.salvando : textos.botao}
      </Button>
    </form>
  );
}
