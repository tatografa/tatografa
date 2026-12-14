"use client";

import { Check, Clock, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Avatar } from "@/components/avatar";
import { useRede } from "@/components/rede/provedor";
import { Button, Card, classesDeBotao } from "@/components/ui";
import { iniciaisDe } from "@/lib/domain/nome";
import type { Pessoa } from "@/lib/queries/rede";

import { cancelarPedido, entrarOuPedir, responderPedido } from "./actions";

/**
 * O botão de quem acha um grupo na busca. Membro: abre o grupo. Aberto:
 * "Entrar", e vai direto para ele. Fechado: "Pedir para entrar", que vira
 * "Pedido enviado" — e tocar de novo desiste do pedido.
 */
export function BotaoDeEntrar({
  grupoId,
  privado,
  souMembro,
  pedi,
  block = false,
}: {
  grupoId: string;
  privado: boolean;
  souMembro: boolean;
  pedi: boolean;
  block?: boolean;
}) {
  const { t } = useRede();
  const g = t.grupos;
  const router = useRouter();
  const [pedido, setPedido] = useState(pedi);
  const [erro, setErro] = useState<string | null>(null);
  const [fazendo, iniciar] = useTransition();

  if (souMembro) {
    return (
      <Link href={`/app/grupos/${grupoId}`} className={classesDeBotao({ variant: "secondary", size: block ? "md" : "sm", block })}>
        {g.verGrupo}
      </Link>
    );
  }

  function tocar() {
    setErro(null);
    iniciar(async () => {
      if (pedido) {
        if (await cancelarPedido(grupoId)) setPedido(false);
        return;
      }
      const r = await entrarOuPedir(grupoId);
      if (r === "entrou" || r === "membro") router.push(`/app/grupos/${grupoId}`);
      else if (r === "pedido") setPedido(true);
      else setErro(r === "cheio" ? g.grupoCheio : g.erros.generico);
    });
  }

  return (
    <span className={block ? "block space-y-2" : "inline-flex flex-col items-start gap-1"}>
      <Button
        type="button"
        size={block ? "md" : "sm"}
        block={block}
        variant={pedido ? "secondary" : "primary"}
        aria-label={pedido ? g.cancelarPedido : undefined}
        disabled={fazendo}
        onClick={tocar}
      >
        {pedido ? <Clock aria-hidden size={15} /> : <Plus aria-hidden size={15} />}
        {pedido ? g.pedidoEnviado : privado ? g.pedirParaEntrar : g.entrar}
      </Button>
      {erro ? (
        <span role="alert" className="text-[12.5px] font-semibold text-danger">
          {erro}
        </span>
      ) : null}
    </span>
  );
}

/** Os pedidos para entrar, para o dono do grupo: aceitar ou recusar. */
export function PedidosParaEntrar({ grupoId, pedidos }: { grupoId: string; pedidos: Pessoa[] }) {
  const { t } = useRede();
  const g = t.grupos;
  const [respondidos, setRespondidos] = useState<Set<string>>(new Set());
  const [fazendo, iniciar] = useTransition();
  const pendentes = pedidos.filter((p) => !respondidos.has(p.id));
  if (!pendentes.length) return null;

  function responder(perfilId: string, aceitar: boolean) {
    iniciar(async () => {
      if (await responderPedido(grupoId, perfilId, aceitar)) setRespondidos((s) => new Set(s).add(perfilId));
    });
  }

  return (
    <section aria-labelledby="pedidos">
      <h2 id="pedidos" className="eyebrow mb-2 text-ink-4">
        {g.pedidos} · {pendentes.length}
      </h2>
      <Card className="p-0">
        <ul className="divide-y divide-border-soft">
          {pendentes.map((p) => (
            <li key={p.id} className="flex items-center gap-3 px-4 py-3">
              <Link href={`/app/u/${p.usuario}`} className="flex min-w-0 flex-1 items-center gap-3">
                <Avatar foto={p.foto} iniciais={iniciaisDe(p.nome)} className="size-10 bg-brand-soft text-[13px] font-bold text-brand" />
                <span className="min-w-0">
                  <span className="block truncate text-[14.5px] font-bold text-ink">{p.nome}</span>
                  <span className="block truncate text-[12.5px] text-ink-3">@{p.usuario}</span>
                </span>
              </Link>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={fazendo}
                aria-label={`${g.recusar} @${p.usuario}`}
                onClick={() => responder(p.id, false)}
              >
                {g.recusar}
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={fazendo}
                aria-label={`${g.aceitar} @${p.usuario}`}
                onClick={() => responder(p.id, true)}
              >
                <Check aria-hidden size={15} /> {g.aceitar}
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
