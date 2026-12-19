"use client";

import { Check, Copy, RefreshCw, RotateCcw, Share2 } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";

import { Avatar } from "@/components/avatar";
import { useRede } from "@/components/rede/provedor";
import { Button, Card, Dialog } from "@/components/ui";
import { iniciaisDe } from "@/lib/domain/nome";
import { preencher } from "@/lib/i18n/texto";
import { useMontado } from "@/lib/usar-montado";
import type { MembroDoGrupo } from "@/lib/queries/grupos";

import { apagarGrupo, removerMembro, sairDoGrupo, trocarLink, zerarPlacar } from "../actions";

/**
 * O convite: copiar o link e, no celular, abrir a folha de compartilhar do
 * aparelho (WhatsApp sai dali). Qualquer membro convida; só o dono troca o
 * link — e trocar invalida o antigo na hora.
 */
export function ConvidarParaOGrupo({
  grupoId,
  nome,
  link,
  souDono,
}: {
  grupoId: string;
  nome: string;
  link: string;
  souDono: boolean;
}) {
  const { t } = useRede();
  const [copiado, setCopiado] = useState(false);
  const [trocando, iniciar] = useTransition();
  const [confirmar, setConfirmar] = useState(false);
  // O botão de compartilhar só existe onde o aparelho sabe compartilhar — e isso
  // só se descobre no navegador, depois da hidratação.
  const montado = useMontado();
  const podeCompartilhar = montado && "share" in navigator;
  const texto = preencher(t.grupos.textoDoConvite, { nome });

  async function copiar() {
    try {
      await navigator.clipboard.writeText(link);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      // Sem permissão de área de transferência: o link continua à vista para copiar à mão.
    }
  }

  async function compartilhar() {
    try {
      await navigator.share({ title: nome, text: texto, url: link });
    } catch {
      // Cancelado pela pessoa, ou sem suporte: nada a fazer.
    }
  }

  return (
    <Card className="space-y-3 p-4">
      <div>
        <h2 className="text-[16px] font-extrabold tracking-[-0.01em] text-ink">{t.grupos.convidar}</h2>
        <p className="text-[13px] text-ink-3">{t.grupos.convidarApoio}</p>
      </div>
      <p className="truncate rounded-input bg-canvas px-3 py-2.5 font-mono text-[12px] text-ink-2" title={link}>
        {link}
      </p>
      <div className="flex gap-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={copiar}>
          {copiado ? <Check aria-hidden size={17} /> : <Copy aria-hidden size={17} />}
          {copiado ? t.grupos.copiado : t.grupos.copiar}
        </Button>
        {podeCompartilhar ? (
          <Button type="button" className="flex-1" onClick={compartilhar}>
            <Share2 aria-hidden size={17} /> {t.grupos.compartilhar}
          </Button>
        ) : null}
      </div>
      <p aria-live="polite" className="sr-only">
        {copiado ? t.grupos.copiado : ""}
      </p>
      {souDono ? (
        <>
          <Button type="button" variant="ghost" size="md" onClick={() => setConfirmar(true)} disabled={trocando}>
            <RefreshCw aria-hidden size={16} /> {t.grupos.trocarLink}
          </Button>
          <Dialog aberto={confirmar} aoFechar={() => setConfirmar(false)} titulo={t.grupos.trocarLink} descricao={t.grupos.trocarLinkApoio}>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setConfirmar(false)}>
                {t.grupos.cancelar}
              </Button>
              <Button
                type="button"
                onClick={() =>
                  iniciar(async () => {
                    await trocarLink(grupoId);
                    setConfirmar(false);
                  })
                }
                disabled={trocando}
              >
                {t.grupos.confirmar}
              </Button>
            </div>
          </Dialog>
        </>
      ) : null}
    </Card>
  );
}

/** A lista de membros. O dono tira gente (com confirmação); ninguém tira o dono. */
export function MembrosDoGrupo({
  grupoId,
  membros,
  meuId,
  souDono,
}: {
  grupoId: string;
  membros: MembroDoGrupo[];
  meuId: string;
  souDono: boolean;
}) {
  const { t } = useRede();
  const [alvo, setAlvo] = useState<MembroDoGrupo | null>(null);
  const [removendo, iniciar] = useTransition();

  return (
    <section aria-labelledby="membros">
      <h2 id="membros" className="eyebrow mb-2 text-ink-4">
        {t.grupos.membrosTitulo}
      </h2>
      <ul className="divide-y divide-border-soft">
        {membros.map((m) => (
          <li key={m.id} className="flex items-center gap-3 py-2.5">
            <Link href={`/app/u/${m.usuario}`} className="flex min-w-0 flex-1 items-center gap-3">
              <Avatar foto={m.foto} iniciais={iniciaisDe(m.nome)} className="size-10 bg-brand-soft text-[13px] font-bold text-brand" />
              <span className="min-w-0">
                <span className="block truncate text-[14.5px] font-bold text-ink">{m.nome}</span>
                <span className="block truncate text-[12.5px] text-ink-3">
                  @{m.usuario}
                  {m.dono ? ` · ${t.grupos.criou}` : ""}
                </span>
              </span>
            </Link>
            {souDono && m.id !== meuId ? (
              <Button type="button" variant="ghost" size="md" onClick={() => setAlvo(m)}>
                {t.grupos.remover}
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
      <Dialog
        aberto={Boolean(alvo)}
        aoFechar={() => setAlvo(null)}
        titulo={preencher(t.grupos.removerTitulo, { nome: alvo?.nome ?? "" })}
        descricao={t.grupos.removerApoio}
      >
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => setAlvo(null)}>
            {t.grupos.cancelar}
          </Button>
          <Button
            type="button"
            variant="danger"
            disabled={removendo}
            onClick={() =>
              iniciar(async () => {
                if (alvo) await removerMembro(grupoId, alvo.id);
                setAlvo(null);
              })
            }
          >
            {t.grupos.remover}
          </Button>
        </div>
      </Dialog>
    </section>
  );
}

/** Membro sai; dono apaga. Os dois pedem confirmação e dizem o que acontece. */
export function SairOuApagar({ grupoId, souDono }: { grupoId: string; souDono: boolean }) {
  const { t } = useRede();
  const [aberto, setAberto] = useState(false);
  const [fazendo, iniciar] = useTransition();
  const rotulo = souDono ? t.grupos.apagar : t.grupos.sair;

  return (
    <>
      <Button type="button" variant="ghost" block onClick={() => setAberto(true)}>
        {rotulo}
      </Button>
      <Dialog
        aberto={aberto}
        aoFechar={() => setAberto(false)}
        titulo={souDono ? t.grupos.apagarTitulo : t.grupos.sairTitulo}
        descricao={souDono ? t.grupos.apagarApoio : t.grupos.sairApoio}
      >
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => setAberto(false)}>
            {t.grupos.cancelar}
          </Button>
          <Button
            type="button"
            variant="danger"
            disabled={fazendo}
            onClick={() => iniciar(() => (souDono ? apagarGrupo(grupoId) : sairDoGrupo(grupoId)))}
          >
            {rotulo}
          </Button>
        </div>
      </Dialog>
    </>
  );
}

/**
 * Zerar o placar (só o dono). Confirmação que diz o que NÃO acontece: nenhum
 * registro some e o extrato de cada pessoa fica igual — só o ranking recomeça.
 */
export function ZerarPlacar({ grupoId }: { grupoId: string }) {
  const { t } = useRede();
  const [aberto, setAberto] = useState(false);
  const [zerando, iniciar] = useTransition();

  return (
    <>
      <Button type="button" variant="ghost" size="md" onClick={() => setAberto(true)}>
        <RotateCcw aria-hidden size={16} /> {t.grupos.zerarPlacar}
      </Button>
      <Dialog aberto={aberto} aoFechar={() => setAberto(false)} titulo={t.grupos.zerarPlacarTitulo} descricao={t.grupos.zerarPlacarApoio}>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => setAberto(false)}>
            {t.grupos.cancelar}
          </Button>
          <Button
            type="button"
            variant="danger"
            disabled={zerando}
            onClick={() =>
              iniciar(async () => {
                await zerarPlacar(grupoId);
                setAberto(false);
              })
            }
          >
            {t.grupos.zerarPlacar}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
