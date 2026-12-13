"use client";

import { useActionState } from "react";

import { useRede } from "@/components/rede/provedor";
import { Button, Card, Input } from "@/components/ui";
import { MAXIMO_DO_NOME_DO_GRUPO } from "@/lib/domain/grupo";

import { criarGrupo, type EstadoDoNovoGrupo } from "../actions";

export function FormularioDoGrupo({ inicio, fim }: { inicio: string; fim: string }) {
  const { t } = useRede();
  const [estado, enviar, enviando] = useActionState<EstadoDoNovoGrupo, FormData>(criarGrupo, {});

  return (
    <form action={enviar} noValidate>
      <Card className="space-y-4 p-4">
        <Input
          name="nome"
          label={t.grupos.nome}
          placeholder={t.grupos.nomePlaceholder}
          maxLength={MAXIMO_DO_NOME_DO_GRUPO}
          autoComplete="off"
          error={estado.erros?.nome}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input name="inicio" type="date" label={t.grupos.inicio} defaultValue={inicio} />
          <Input name="fim" type="date" label={t.grupos.fim} defaultValue={fim} />
        </div>
        {estado.erros?.datas ? (
          <p role="alert" className="text-[13px] font-semibold text-danger">
            {estado.erros.datas}
          </p>
        ) : null}
        <p className="text-[13px] leading-relaxed text-ink-3">{t.grupos.rankingApoio}</p>
        {estado.erro ? (
          <p role="alert" className="text-[13px] font-semibold text-danger">
            {estado.erro}
          </p>
        ) : null}
        <Button type="submit" block disabled={enviando}>
          {enviando ? t.grupos.criando : t.grupos.criarBotao}
        </Button>
      </Card>
    </form>
  );
}
