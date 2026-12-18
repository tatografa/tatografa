"use client";

import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";

import { apagarPublicacao } from "@/app/(rede)/app/actions";
import { Button, Dialog, classesDeBotao } from "@/components/ui";
import { cn } from "@/lib/utils";

import { useRede } from "./provedor";

/**
 * O ⋮ da publicação (só do dono), no padrão do Instagram: abre um menu com
 * Editar e Excluir. Excluir pede confirmação e diz o que some — inclusive os
 * pontos, que o banco estorna.
 *
 * Desde 18/12 não existe mais a página de uma publicação só (pedido do
 * Otávio: a publicação vive no feed e no perfil), então o ⋮ mora onde ela
 * aparece: no trilho do feed em tela cheia (`escuro`) e no cabeçalho do
 * cartão do perfil e do grupo.
 */
export function AcoesDaPublicacao({ publicacaoId, escuro = false }: { publicacaoId: string; escuro?: boolean }) {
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
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full transition",
          escuro ? "text-dark-text drop-shadow" : "text-ink-2 hover:bg-canvas-sunken hover:text-ink",
        )}
      >
        <MoreVertical aria-hidden size={escuro ? 28 : 22} />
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
