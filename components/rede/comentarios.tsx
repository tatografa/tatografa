"use client";

import { Heart, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";

import { apagarComentario, comentar, curtirComentario, lerConversa } from "@/app/(rede)/app/actions";
import { Avatar } from "@/components/avatar";
import { comecoDaResposta, organizarConversa, partesDoComentario } from "@/lib/domain/comentarios";
import { iniciaisDe } from "@/lib/domain/nome";
import { plural, preencher } from "@/lib/i18n/texto";
import type { Comentario, Conversa } from "@/lib/queries/rede";

import { useRede } from "./provedor";

type ComentarioNaTela = Comentario & { quando: string };

/**
 * O "N comentários" ao lado das curtidas, em todo cartão. Tocar abre a folha de
 * comentários por cima da tela, como no Instagram (pedido do Otávio, 13/12):
 * a conversa e o campo ficam no mesmo lugar, e a pessoa não sai do feed para
 * comentar. A folha só é montada quando abre, e busca a conversa nessa hora.
 */
export function BotaoDosComentarios({
  publicacaoId,
  total,
  trilho = false,
}: {
  publicacaoId: string;
  total: number;
  /** O feed em tela cheia: ícone grande sobre a foto e o número embaixo (ver `BotaoCurtir`). */
  trilho?: boolean;
}) {
  const { t } = useRede();
  const [aberto, setAberto] = useState(false);
  // A conversa mora aqui, e não na folha: reabrir mostra na hora a última que
  // veio enquanto a nova chega, e a busca começa no próprio toque.
  const [conversa, setConversa] = useState<Conversa | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [carregando, iniciar] = useTransition();

  function carregar() {
    setFalhou(false);
    iniciar(async () => {
      const lida = await lerConversa(publicacaoId).catch(() => null);
      if (lida) setConversa(lida);
      else setFalhou(true);
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setAberto(true);
          carregar();
        }}
        aria-haspopup="dialog"
        aria-label={trilho ? plural(total, t.publicacao.comentarios) : undefined}
        className={
          trilho
            ? "flex min-w-11 flex-col items-center gap-0.5 text-[12.5px] font-semibold text-dark-text"
            : "inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[13.5px] font-semibold text-ink-2 transition hover:bg-canvas-sunken"
        }
      >
        {trilho ? (
          <>
            <MessageCircle aria-hidden size={32} className="fill-dark-bg/20 drop-shadow" />
            <span className="tabular-nums drop-shadow">{total}</span>
          </>
        ) : (
          <>
            <MessageCircle aria-hidden size={20} className="text-ink-3" />
            <span className="tabular-nums">{plural(total, t.publicacao.comentarios)}</span>
          </>
        )}
      </button>
      {aberto ? (
        <FolhaDeComentarios
          publicacaoId={publicacaoId}
          conversa={conversa}
          falhou={falhou && !conversa}
          carregando={carregando}
          aoRecarregar={carregar}
          aoAtualizar={setConversa}
          aoFechar={() => setAberto(false)}
        />
      ) : null}
    </>
  );
}

function FolhaDeComentarios({
  publicacaoId,
  conversa,
  falhou,
  carregando,
  aoRecarregar,
  aoAtualizar,
  aoFechar,
}: {
  publicacaoId: string;
  conversa: Conversa | null;
  falhou: boolean;
  carregando: boolean;
  aoRecarregar: () => void;
  aoAtualizar: (c: Conversa) => void;
  aoFechar: () => void;
}) {
  const { t } = useRede();
  const p = t.publicacao;
  const folha = useRef<HTMLDialogElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const [texto, setTexto] = useState("");
  const [respondendo, setRespondendo] = useState<{ paiId: string; usuario: string; comeco: string } | null>(null);
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set());
  const [erroAoEnviar, setErroAoEnviar] = useState(false);
  const [enviando, iniciarEnvio] = useTransition();

  // Abre como modal na montagem: foco preso, Esc fecha e o resto da página fica
  // inerte. O `<dialog>` só existe enquanto está aberto.
  useEffect(() => {
    folha.current?.showModal();
  }, []);

  function responder(c: ComentarioNaTela) {
    if (!conversa) return;
    const paiId = c.respostaA ?? c.id;
    const comeco = comecoDaResposta(c.autor.usuario, conversa.eu.usuario);
    setRespondendo({ paiId, usuario: c.autor.usuario, comeco });
    setTexto(comeco);
    setAbertos((s) => new Set(s).add(paiId));
    campo.current?.focus();
  }

  function cancelarResposta() {
    // Só tira o "@usuario " que a resposta pôs; o que a pessoa escreveu fica.
    if (respondendo && texto === respondendo.comeco) setTexto("");
    setRespondendo(null);
  }

  function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    const limpo = texto.trim();
    if (!limpo || enviando || !conversa) return;
    setErroAoEnviar(false);
    const paiId = respondendo?.paiId ?? null;
    iniciarEnvio(async () => {
      const nova = await comentar(publicacaoId, limpo, paiId).catch(() => null);
      if (!nova) {
        setErroAoEnviar(true);
        return;
      }
      aoAtualizar(nova);
      setTexto("");
      setRespondendo(null);
    });
  }

  // O coração troca na hora (a conversa local é reescrita) e volta se o
  // servidor não gravar — o mesmo jeito do coração da publicação.
  function curtir(c: ComentarioNaTela) {
    if (!conversa) return;
    const curtida = !c.curtiEu;
    const trocar = (base: Conversa, valor: boolean): Conversa => ({
      ...base,
      comentarios: base.comentarios.map((x) =>
        x.id === c.id ? { ...x, curtiEu: valor, curtidas: Math.max(0, x.curtidas + (valor ? 1 : -1)) } : x,
      ),
    });
    const depois = trocar(conversa, curtida);
    aoAtualizar(depois);
    void curtirComentario(c.id, curtida)
      .catch(() => false)
      .then((ok) => {
        if (!ok) aoAtualizar(trocar(depois, !curtida));
      });
  }

  function apagar(c: ComentarioNaTela) {
    iniciarEnvio(async () => {
      const nova = await apagarComentario(c.id, publicacaoId).catch(() => null);
      if (nova) aoAtualizar(nova);
    });
  }

  const fios = conversa ? organizarConversa(conversa.comentarios) : [];

  return (
    <dialog
      ref={folha}
      onClose={aoFechar}
      onClick={(e) => {
        // O fundo escuro é o próprio <dialog>: clique no painel tem outro alvo.
        if (e.target === folha.current) folha.current?.close();
      }}
      aria-labelledby="titulo-dos-comentarios"
      className="m-0 mt-auto h-[85dvh] max-h-[85dvh] w-full max-w-full rounded-t-[22px] bg-surface p-0 text-ink backdrop:bg-ink/50"
    >
      <div className="mx-auto flex h-full max-w-[480px] flex-col">
        <header className="relative shrink-0 border-b border-border-soft px-4 pt-2.5 pb-3 text-center">
          <div aria-hidden className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-border-strong" />
          <h2 id="titulo-dos-comentarios" className="text-[15px] font-bold">
            {p.comentariosTitulo}
          </h2>
          <button
            type="button"
            onClick={() => folha.current?.close()}
            aria-label={p.fechar}
            className="absolute top-3 right-2 flex size-11 items-center justify-center rounded-full text-ink-3 hover:bg-canvas-sunken hover:text-ink"
          >
            <X aria-hidden size={20} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3" aria-busy={carregando}>
          {!conversa && !falhou ? (
            <ul aria-hidden className="space-y-5 pt-1">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="size-8 shrink-0 animate-pulse rounded-full bg-canvas-sunken" />
                  <span className="flex-1 space-y-2">
                    <span className="block h-3 w-24 animate-pulse rounded bg-canvas-sunken" />
                    <span className="block h-3 w-4/5 animate-pulse rounded bg-canvas-sunken" />
                  </span>
                </li>
              ))}
            </ul>
          ) : null}

          {falhou ? (
            <div className="py-10 text-center">
              <p className="text-[14px] text-ink-3">{p.erroAoCarregar}</p>
              <button
                type="button"
                onClick={aoRecarregar}
                className="mt-3 min-h-11 rounded-full px-4 text-[14px] font-semibold text-brand hover:bg-brand-soft"
              >
                {p.tentarDeNovo}
              </button>
            </div>
          ) : null}

          {conversa && !fios.length ? (
            <div className="py-12 text-center">
              <p className="text-[18px] font-extrabold tracking-[-0.01em]">{p.semComentarios}</p>
              <p className="mt-1 text-[14px] text-ink-3">{p.semComentariosApoio}</p>
            </div>
          ) : null}

          {conversa && fios.length ? (
            <ul className="space-y-4">
              {fios.map(({ comentario, respostas }) => {
                const aberto = abertos.has(comentario.id);
                return (
                  <li key={comentario.id}>
                    <LinhaDoComentario
                      c={comentario}
                      podeApagar={conversa.souDonoDaPublicacao || comentario.autor.id === conversa.eu.id}
                      aoResponder={() => responder(comentario)}
                      aoApagar={() => apagar(comentario)}
                      aoCurtir={() => curtir(comentario)}
                    />
                    {respostas.length ? (
                      <div className="mt-2 pl-11">
                        <button
                          type="button"
                          aria-expanded={aberto}
                          onClick={() =>
                            setAbertos((s) => {
                              const novo = new Set(s);
                              if (aberto) novo.delete(comentario.id);
                              else novo.add(comentario.id);
                              return novo;
                            })
                          }
                          className="flex min-h-8 items-center gap-3 text-[12.5px] font-semibold text-ink-3 hover:text-ink"
                        >
                          <span aria-hidden className="h-px w-6 bg-border-strong" />
                          {aberto ? p.ocultarRespostas : plural(respostas.length, p.verRespostas)}
                        </button>
                        {aberto ? (
                          <ul className="mt-2 space-y-3">
                            {respostas.map((r) => (
                              <li key={r.id}>
                                <LinhaDoComentario
                                  c={r}
                                  pequeno
                                  podeApagar={conversa.souDonoDaPublicacao || r.autor.id === conversa.eu.id}
                                  aoResponder={() => responder(r)}
                                  aoApagar={() => apagar(r)}
                                  aoCurtir={() => curtir(r)}
                                />
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <form
          onSubmit={enviar}
          noValidate
          className="shrink-0 border-t border-border-soft bg-surface px-4 pb-[calc(10px+env(safe-area-inset-bottom))]"
        >
          {respondendo ? (
            <div className="-mx-4 flex items-center justify-between gap-2 bg-canvas-sunken px-4 py-1.5 text-[12.5px] text-ink-3">
              <span className="truncate">{preencher(p.respondendoA, { usuario: respondendo.usuario })}</span>
              <button
                type="button"
                onClick={cancelarResposta}
                aria-label={p.cancelarResposta}
                className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-surface hover:text-ink"
              >
                <X aria-hidden size={15} />
              </button>
            </div>
          ) : null}
          {erroAoEnviar ? (
            <p role="alert" className="pt-2 text-[12.5px] font-semibold text-danger">
              {p.erroAoComentar}
            </p>
          ) : null}
          <div className="flex items-center gap-2.5 pt-2">
            {conversa ? (
              <Avatar
                foto={conversa.eu.foto}
                iniciais={iniciaisDe(conversa.eu.nome)}
                className="size-8 shrink-0 bg-brand-soft text-[11px] font-bold text-brand"
              />
            ) : (
              <span aria-hidden className="size-8 shrink-0 rounded-full bg-canvas-sunken" />
            )}
            <label htmlFor="campo-do-comentario" className="sr-only">
              {p.comentarioPlaceholder}
            </label>
            <input
              ref={campo}
              id="campo-do-comentario"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              maxLength={500}
              autoComplete="off"
              enterKeyHint="send"
              disabled={!conversa}
              placeholder={p.comentarioPlaceholder}
              className="h-11 min-w-0 flex-1 rounded-full border border-border bg-canvas px-4 text-[14.5px] text-ink placeholder:text-ink-4 focus:border-ink focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!texto.trim() || enviando || !conversa}
              aria-busy={enviando}
              className="min-h-11 shrink-0 px-1 text-[14.5px] font-bold text-brand disabled:text-ink-5"
            >
              {p.publicarComentario}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}

/**
 * Um comentário: avatar, @, quando, o texto com as menções em link, Responder /
 * Apagar e, à direita, o coração com o número embaixo — como no Instagram.
 */
function LinhaDoComentario({
  c,
  pequeno = false,
  podeApagar,
  aoResponder,
  aoApagar,
  aoCurtir,
}: {
  c: ComentarioNaTela;
  pequeno?: boolean;
  podeApagar: boolean;
  aoResponder: () => void;
  aoApagar: () => void;
  aoCurtir: () => void;
}) {
  const { t, f } = useRede();
  return (
    <div className="flex gap-3">
      <Link href={`/app/u/${c.autor.usuario}`} className="shrink-0">
        <Avatar
          foto={c.autor.foto}
          iniciais={iniciaisDe(c.autor.nome)}
          className={
            pequeno
              ? "size-6 bg-brand-soft text-[9px] font-bold text-brand"
              : "size-8 bg-brand-soft text-[11px] font-bold text-brand"
          }
        />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] text-ink-3">
          <Link href={`/app/u/${c.autor.usuario}`} className="font-bold text-ink">
            {c.autor.usuario}
          </Link>{" "}
          · {c.quando}
        </p>
        <p className="mt-0.5 text-[14px] leading-relaxed break-words whitespace-pre-line text-ink">
          {partesDoComentario(c.texto).map((parte, i) =>
            parte.tipo === "mencao" ? (
              <Link key={i} href={`/app/u/${parte.usuario}`} className="font-semibold text-brand hover:underline">
                @{parte.usuario}
              </Link>
            ) : (
              <span key={i}>{parte.valor}</span>
            ),
          )}
        </p>
        <div className="mt-0.5 flex gap-4 text-[12.5px] font-semibold text-ink-3">
          <button type="button" onClick={aoResponder} className="min-h-8 hover:text-ink">
            {t.publicacao.responder}
          </button>
          {podeApagar ? (
            <button type="button" onClick={aoApagar} aria-label={t.publicacao.apagarComentario} className="min-h-8 hover:text-ink">
              {t.publicacao.apagarConfirmar}
            </button>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        onClick={aoCurtir}
        aria-pressed={c.curtiEu}
        aria-label={preencher(c.curtiEu ? t.publicacao.descurtirComentario : t.publicacao.curtirComentario, {
          usuario: c.autor.usuario,
        })}
        className="-mr-2 flex w-10 shrink-0 flex-col items-center pt-1 text-ink-4 hover:text-ink"
      >
        <Heart aria-hidden size={pequeno ? 14 : 16} className={c.curtiEu ? "fill-brand text-brand" : undefined} />
        {c.curtidas ? (
          <span className="mt-0.5 text-[11px] font-semibold text-ink-3 tabular-nums">{f.numero(c.curtidas)}</span>
        ) : null}
      </button>
    </div>
  );
}
