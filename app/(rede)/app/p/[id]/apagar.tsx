"use client";

import { useState, useTransition } from "react";

import { apagarPublicacao } from "@/app/(rede)/app/actions";
import { useRede } from "@/components/rede/provedor";
import { Button, Dialog } from "@/components/ui";

/** Apagar pede confirmação e diz o que some — inclusive os pontos. */
export function ApagarPublicacao({ publicacaoId }: { publicacaoId: string }) {
  const { t } = useRede();
  const [aberto, setAberto] = useState(false);
  const [apagando, iniciar] = useTransition();

  return (
    <>
      <Button type="button" variant="ghost" block onClick={() => setAberto(true)}>
        {t.publicacao.apagar}
      </Button>
      <Dialog
        aberto={aberto}
        aoFechar={() => setAberto(false)}
        titulo={t.publicacao.apagarTitulo}
        descricao={t.publicacao.apagarApoio}
      >
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => setAberto(false)}>
            {t.publicacao.cancelar}
          </Button>
          <Button type="button" variant="danger" disabled={apagando} onClick={() => iniciar(() => apagarPublicacao(publicacaoId))}>
            {t.publicacao.apagarConfirmar}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
