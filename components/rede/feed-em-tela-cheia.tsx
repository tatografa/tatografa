import { Search, Users } from "lucide-react";
import Link from "next/link";

import { Avatar } from "@/components/avatar";
import { iniciaisDe } from "@/lib/domain/nome";
import { resumoDasSeries, totalDeSeries } from "@/lib/domain/publicacao";
import type { Formatos } from "@/lib/i18n/formatos";
import type { TextosDaRede } from "@/lib/i18n/rede";
import { plural, preencher } from "@/lib/i18n/texto";
import type { CartaoDaPublicacao as Dados } from "@/lib/queries/rede";
import { cn } from "@/lib/utils";

import { BotaoCurtir } from "./botao-curtir";
import { BotaoSeguir } from "./botao-seguir";
import { BotaoDosComentarios } from "./comentarios";
import { VideoDoFeed } from "./video-do-feed";

export type AbaDoFeed = "paraVoce" | "seguindo";

/** Quantos exercícios vão por cima da foto. O cartão gerado (sem foto) tem a tela inteira e mostra mais. */
const EXERCICIOS_NA_FOTO = 3;
const EXERCICIOS_SEM_FOTO = 6;

/**
 * O feed em tela cheia, no estilo do TikTok (pedido do Otávio, 17/12): cada
 * registro ocupa a tela e o próximo vem arrastando para cima. A rolagem é do
 * próprio feed, com encaixe por publicação (`snap-mandatory`), e não da janela:
 * a moldura fica presa entre o topo e a barra de baixo, e no computador vira
 * uma coluna de até 480px no centro.
 *
 * Componente servidor. Cliente só o que reage ao toque: curtir, comentar,
 * seguir e o vídeo (que toca sozinho só quando está na tela).
 *
 * **O treino vai por cima da mídia, desenhado pela tela** — nome, duração,
 * pontos e os exercícios mais pesados —, não gravado na imagem: assim ele se
 * traduz, o leitor de tela lê e uma edição aparece na hora. Quem posta sem foto
 * ganha um cartão gerado com o treino em letra grande, em vez de uma tabela.
 */
export function FeedEmTelaCheia({
  publicacoes,
  aba,
  t,
  f,
}: {
  publicacoes: Dados[];
  aba: AbaDoFeed;
  t: TextosDaRede;
  f: Formatos;
}) {
  return (
    <main className="fixed inset-x-0 top-0 bottom-[calc(56px+env(safe-area-inset-bottom))] mx-auto w-full max-w-[480px] bg-dark-bg text-dark-text">
      <h1 className="sr-only">{t.feed.titulo}</h1>
      <div
        tabIndex={0}
        aria-label={t.feed.lista}
        className="h-full snap-y snap-mandatory overflow-y-auto overscroll-y-contain [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
      >
        {publicacoes.map((p, i) => (
          <TelaDaPublicacao key={p.id} p={p} t={t} f={f} prioridade={i < 2} />
        ))}
        <FimDoFeed aba={aba} vazio={!publicacoes.length} t={t} />
      </div>

      {/* As abas e a lupa ficam paradas por cima: a rolagem passa por baixo delas. */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-linear-to-b from-dark-bg/70 to-transparent pt-[calc(6px+env(safe-area-inset-top))] pb-6">
        <div className="relative flex min-h-11 items-center justify-center">
          <nav aria-label={t.feed.abas} className="pointer-events-auto flex gap-5">
            {(["seguindo", "paraVoce"] as const).map((a) => (
              <Link
                key={a}
                href={a === "paraVoce" ? "/app" : "/app?aba=seguindo"}
                aria-current={a === aba ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center border-b-2 text-[15px] font-bold drop-shadow transition",
                  a === aba ? "border-dark-text text-dark-text" : "border-transparent text-dark-text/65 hover:text-dark-text",
                )}
              >
                {a === "paraVoce" ? t.feed.paraVoce : t.feed.seguindo}
              </Link>
            ))}
          </nav>
          <Link
            href="/app/explorar"
            aria-label={t.nav.explorar}
            className="pointer-events-auto absolute right-2 flex size-11 items-center justify-center rounded-full text-dark-text drop-shadow"
          >
            <Search aria-hidden size={22} strokeWidth={2.4} />
          </Link>
        </div>
      </header>
    </main>
  );
}

function TelaDaPublicacao({
  p,
  t,
  f,
  prioridade,
}: {
  p: Dados;
  t: TextosDaRede;
  f: Formatos;
  prioridade: boolean;
}) {
  const series = totalDeSeries(p.exercicios);
  const meta = [
    p.duracaoMin ? f.duracao(p.duracaoMin) : null,
    p.exercicios.length ? plural(p.exercicios.length, t.publicacao.exercicios) : null,
    series ? plural(series, t.publicacao.series) : null,
  ].filter(Boolean);
  const temMidia = Boolean(p.fotoUrl);
  const detalhe = `/app/p/${p.id}`;

  return (
    <article aria-label={`${p.autor.nome}: ${p.titulo}`} className="relative h-full snap-start snap-always overflow-hidden">
      {/* A mídia, ou o cartão gerado quando não há foto. */}
      {p.fotoUrl && p.video ? (
        <div className="absolute inset-0 bg-dark-bg">
          <VideoDoFeed src={p.fotoUrl} />
        </div>
      ) : p.fotoUrl ? (
        // A foto inteira, sem corte (foto deitada cortada em 9:16 perde a cabeça
        // de quem posa), por cima de uma cópia dela ampliada e desfocada que
        // preenche as bordas. As duas são o mesmo endereço: baixa uma vez só.
        // O toque abre a publicação; o link de verdade, com nome, é o do treino.
        <Link href={detalhe} tabIndex={-1} aria-hidden className="absolute inset-0 bg-dark-bg">
          {/* eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado */}
          <img
            src={p.fotoUrl}
            alt=""
            className="absolute inset-0 size-full scale-110 object-cover opacity-50 blur-2xl"
            loading={prioridade ? "eager" : "lazy"}
            decoding="async"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado */}
          <img
            src={p.fotoUrl}
            alt=""
            className="absolute inset-0 size-full object-contain"
            loading={prioridade ? "eager" : "lazy"}
            fetchPriority={prioridade ? "high" : "auto"}
            decoding="async"
          />
        </Link>
      ) : (
        <Link
          href={detalhe}
          aria-label={`${p.titulo}. ${t.feed.verTreino}`}
          className="absolute inset-0 flex flex-col justify-center bg-radial-[at_20%_10%] from-brand-on-dark via-brand to-dark-bg px-5 pt-[calc(64px+env(safe-area-inset-top))] pr-[84px] pb-[150px]"
        >
          <span className="text-[13px] font-semibold text-dark-text/80">{t.feed.semFoto}</span>
          <span className="mt-1 text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] break-words">{p.titulo}</span>
          {meta.length || p.pontos ? (
            <span className="mt-2 text-[14px] text-dark-text/85">
              {[...meta, p.pontos ? preencher(t.publicacao.rendeu, { n: p.pontos }) : null].filter(Boolean).join(" · ")}
            </span>
          ) : null}
          <ListaDeExercicios p={p} t={t} f={f} max={EXERCICIOS_SEM_FOTO} grande />
        </Link>
      )}

      {/* Sombra embaixo: o texto branco precisa de contraste sobre qualquer foto.
          O cartão gerado já escurece embaixo, e a sombra apagaria a lista dele. */}
      {temMidia ? (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-dark-bg/90 via-dark-bg/45 to-transparent" />
      ) : null}

      <div className="absolute inset-x-0 bottom-0 z-10 space-y-2 pr-[76px] pb-4 pl-4">
        {p.grupos.length ? (
          <ul className="flex flex-wrap gap-1.5">
            {p.grupos.map((g) => (
              <li key={g.id}>
                <Link
                  href={`/app/grupos/${g.id}`}
                  aria-label={preencher(t.publicacao.noGrupo, { nome: g.nome })}
                  className="inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-pill bg-dark-bg/55 px-2.5 text-[12.5px] font-semibold text-dark-text backdrop-blur-sm"
                >
                  <Users aria-hidden size={14} className="shrink-0" />
                  <span className="truncate">{g.nome}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="text-[14px] drop-shadow">
          <Link href={`/app/u/${p.autor.usuario}`} className="font-bold">
            {p.autor.nome}
          </Link>
          <span className="text-dark-text/75"> · {f.quando(p.criadaEm)}</span>
        </p>

        {temMidia ? (
          <Link href={detalhe} className="block rounded-[16px] bg-dark-bg/60 px-3 py-2.5 backdrop-blur-md">
            <span className="flex items-start justify-between gap-3">
              <span className="min-w-0 text-[16px] font-extrabold tracking-[-0.01em]">{p.titulo}</span>
              {p.pontos ? (
                <span className="mt-0.5 shrink-0 rounded-pill bg-brand px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.04em]">
                  {preencher(t.publicacao.rendeu, { n: p.pontos })}
                </span>
              ) : null}
            </span>
            {meta.length ? <span className="block text-[12.5px] text-dark-text/75">{meta.join(" · ")}</span> : null}
            <ListaDeExercicios p={p} t={t} f={f} max={EXERCICIOS_NA_FOTO} />
            <span className="sr-only">{t.feed.verTreino}</span>
          </Link>
        ) : null}

        {p.legenda ? <p className="line-clamp-2 text-[14px] leading-snug whitespace-pre-line drop-shadow">{p.legenda}</p> : null}
      </div>

      {/* O trilho da direita: quem postou (e seguir), curtir e comentar. */}
      <div className="absolute right-2 bottom-4 z-10 flex flex-col items-center gap-3">
        <div className="relative mb-4">
          <Link href={`/app/u/${p.autor.usuario}`} aria-label={preencher(t.feed.perfilDe, { nome: p.autor.nome })} className="block">
            <Avatar
              foto={p.autor.foto}
              iniciais={iniciaisDe(p.autor.nome)}
              className="size-12 bg-brand-soft text-[14px] font-bold text-brand ring-2 ring-dark-text"
            />
          </Link>
          {!p.minha ? (
            <div className="absolute -bottom-[22px] left-1/2 -translate-x-1/2">
              <BotaoSeguir perfilId={p.autor.id} sigo={p.sigoAutor} mais nome={p.autor.usuario} />
            </div>
          ) : null}
        </div>
        <BotaoCurtir publicacaoId={p.id} curtiEu={p.curtiEu} curtidas={p.curtidas} trilho />
        <BotaoDosComentarios publicacaoId={p.id} total={p.comentarios} trilho />
      </div>
    </article>
  );
}

/** Os exercícios com a série mais pesada de cada um: "Supino reto · 85 kg × 6". */
function ListaDeExercicios({
  p,
  t,
  f,
  max,
  grande = false,
}: {
  p: Dados;
  t: TextosDaRede;
  f: Formatos;
  max: number;
  grande?: boolean;
}) {
  if (!p.exercicios.length) return null;
  const lista = p.exercicios.slice(0, max);
  const resto = p.exercicios.length - lista.length;
  return (
    <span className={cn("block", grande ? "mt-6 text-[15px]" : "mt-1.5 text-[13px]")}>
      {lista.map((e, i) => {
        const r = resumoDasSeries(e.series);
        const carga =
          r.maiorCarga != null ? `${f.carga(r.maiorCarga)}${r.repsDaMaior != null ? ` × ${r.repsDaMaior}` : ""}` : null;
        return (
          <span
            key={i}
            className={cn(
              "flex items-baseline justify-between gap-3 border-t border-dark-text/15",
              grande ? "py-2" : "py-1",
            )}
          >
            <span className="min-w-0 truncate font-semibold">{e.nome}</span>
            <span className="shrink-0 text-dark-text/80 tabular-nums">
              {carga ?? (r.series ? plural(r.series, t.publicacao.series) : "")}
            </span>
          </span>
        );
      })}
      {resto > 0 ? (
        <span className="block border-t border-dark-text/15 pt-1 text-dark-text/75">+{plural(resto, t.publicacao.exercicios)}</span>
      ) : null}
    </span>
  );
}

/** A última tela: acabou o que havia, e para onde ir achar mais. */
function FimDoFeed({ aba, vazio, t }: { aba: AbaDoFeed; vazio: boolean; t: TextosDaRede }) {
  const seguindoVazio = vazio && aba === "seguindo";
  return (
    <section className="flex h-full snap-start snap-always flex-col items-center justify-center px-8 text-center">
      <p className="text-[22px] font-extrabold tracking-[-0.01em]">{seguindoVazio ? t.feed.seguindoVazio : t.feed.fimDoFeed}</p>
      <p className="mt-2 max-w-[32ch] text-[15px] text-dark-text/75">
        {seguindoVazio ? t.feed.seguindoVazioApoio : t.feed.fimApoio}
      </p>
      <div className="mt-6 flex w-full max-w-[280px] flex-col gap-3">
        <Link
          href="/app/explorar"
          className="flex min-h-12 items-center justify-center rounded-pill bg-dark-text px-5 text-[15px] font-bold text-dark-bg"
        >
          {t.feed.encontrarPessoas}
        </Link>
        <Link
          href="/app/grupos"
          className="flex min-h-12 items-center justify-center rounded-pill border border-dark-border-2 px-5 text-[15px] font-bold text-dark-text"
        >
          {t.feed.verGrupos}
        </Link>
      </div>
    </section>
  );
}
