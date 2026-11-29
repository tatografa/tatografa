"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useTransition } from "react";

import { apagarComentario, comentar, type EstadoDoComentario } from "@/app/(rede)/app/actions";
import { Avatar } from "@/components/avatar";
import { useRede } from "@/components/rede/provedor";
import { Button } from "@/components/ui";
import { iniciaisDe } from "@/lib/domain/nome";
import { plural } from "@/lib/i18n/texto";
import type { Comentario } from "@/lib/queries/rede";

const INICIAL: EstadoDoComentario = {};

/** A conversa embaixo da publicação. Apaga quem escreveu e o dono da publicação. */
export function Comentarios({
  publicacaoId,
  meuId,
  donoDaPublicacao,
  comentarios,
}: {
  publicacaoId: string;
  meuId: string;
  donoDaPublicacao: boolean;
  comentarios: (Comentario & { quando: string })[];
}) {
  const { t } = useRede();
  const [estado, acao, enviando] = useActionState(comentar, INICIAL);
  const [, iniciar] = useTransition();
  const formulario = useRef<HTMLFormElement>(null);

  // Comentário enviado: o campo esvazia (o servidor já redesenhou a lista).
  useEffect(() => {
    if (estado.ok) formulario.current?.reset();
  }, [estado.ok]);

  return (
    <section id="comentarios" aria-labelledby="titulo-comentarios" className="rounded-card border border-border-soft bg-surface p-4">
      <h2 id="titulo-comentarios" className="eyebrow mb-2 text-ink-4">
        {plural(comentarios.length, t.publicacao.comentarios)}
      </h2>

      {comentarios.length ? (
        <ul className="mb-3 space-y-3">
          {comentarios.map((c) => (
            <li key={c.id} className="flex gap-2.5">
              <Link href={`/app/u/${c.autor.usuario}`} className="shrink-0">
                <Avatar foto={c.autor.foto} iniciais={iniciaisDe(c.autor.nome)} className="size-8 bg-brand-soft text-[11px] font-bold text-brand" />
              </Link>
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] leading-relaxed text-ink-2">
                  <Link href={`/app/u/${c.autor.usuario}`} className="font-bold text-ink">
                    {c.autor.usuario}
                  </Link>{" "}
                  {c.texto}
                </p>
                <p className="font-mono text-[10.5px] tracking-[0.04em] text-ink-5 uppercase">{c.quando}</p>
              </div>
              {c.autor.id === meuId || donoDaPublicacao ? (
                <button
                  type="button"
                  aria-label={t.publicacao.apagarComentario}
                  onClick={() => iniciar(() => apagarComentario(c.id, publicacaoId))}
                  className="-mt-2 flex size-11 shrink-0 items-center justify-center rounded-full text-ink-4 hover:bg-canvas-sunken hover:text-ink"
                >
                  <Trash2 aria-hidden size={16} />
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-3 text-[13.5px] text-ink-3">{t.publicacao.semComentarios}</p>
      )}

      <form ref={formulario} action={acao} noValidate className="flex gap-2">
        <input type="hidden" name="publicacao" value={publicacaoId} />
        <label htmlFor="novo-comentario" className="sr-only">
          {t.publicacao.comentarioPlaceholder}
        </label>
        <input
          id="novo-comentario"
          name="texto"
          required
          maxLength={500}
          autoComplete="off"
          placeholder={t.publicacao.comentarioPlaceholder}
          aria-invalid={estado.erro ? true : undefined}
          className="h-11 min-w-0 flex-1 rounded-input border-[1.5px] border-border bg-surface px-3 text-[14.5px] text-ink placeholder:text-ink-4 focus:border-ink focus:outline-none"
        />
        <Button type="submit" disabled={enviando}>
          {t.publicacao.enviar}
        </Button>
      </form>
    </section>
  );
}
