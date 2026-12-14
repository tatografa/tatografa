"use client";

import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";

import { apagarPublicacao } from "@/app/(rede)/app/actions";
import { useRede } from "@/components/rede/provedor";
import { Button, Dialog, classesDeBotao } from "@/components/ui";

/**
 * O ⋮ da publicação (só do dono), no padrão do Instagram: abre um menu com
 * Editar e Excluir. Excluir pede confirmação e diz o que some — inclusive os
 * pontos, que o banco estorna.
 */
export function AcoesDaPublicacao({ publicacaoId }: { publicacaoId: string }) {
  const { t } = useRede();
  const [menu, setMenu] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [apagando, iniciar] = useTransition();

  return (
    <>
      <button
        type="button"
        aria-label={t.publicacao.acoes}
        aria-haspopup="dialog"
        onClick={() => setMenu(true)}
        className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink-2 transition hover:bg-canvas-sunken hover:text-ink"
      >
        <MoreVertical aria-hidden size={22} />
      </button>

      <Dialog aberto={menu} aoFechar={() => setMenu(false)} titulo={t.publicacao.acoes}>
        <div className="space-y-2">
          <Link
            href={`/app/p/${publicacaoId}/editar`}
            className={classesDeBotao({ variant: "secondary", block: true })}
          >
            <Pencil aria-hidden size={17} /> {t.publicacao.editar}
          </Link>
          <Button
            type="button"
            variant="secondary"
            block
            onClick={() => {
              setMenu(false);
              setConfirmar(true);
            }}
          >
            <Trash2 aria-hidden size={17} /> {t.publicacao.excluir}
          </Button>
        </div>
      </Dialog>

      <Dialog
        aberto={confirmar}
        aoFechar={() => setConfirmar(false)}
        titulo={t.publicacao.apagarTitulo}
        descricao={t.publicacao.apagarApoio}
      >
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => setConfirmar(false)}>
            {t.publicacao.cancelar}
          </Button>
          <Button
            type="button"
            variant="danger"
            disabled={apagando}
            onClick={() => iniciar(() => apagarPublicacao(publicacaoId))}
          >
            {t.publicacao.apagarConfirmar}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
