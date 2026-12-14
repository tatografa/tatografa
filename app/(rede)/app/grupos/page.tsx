import { Lock, Plus, Search, Users } from "lucide-react";
import Link from "next/link";

import { Cabecalho } from "@/components/rede/cabecalho";
import { FotoDoGrupo } from "@/components/rede/foto-do-grupo";
import { SeloDeNovidade } from "@/components/rede/selo-de-novidade";
import { SituacaoDoDesafio } from "@/components/rede/situacao-do-desafio";
import { Card, classesDeBotao } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { plural } from "@/lib/i18n/texto";
import { buscarGrupos, meusGrupos } from "@/lib/queries/grupos";
import { minhasNovidades } from "@/lib/queries/novidades";

import { BotaoDeEntrar } from "./entrada";

/**
 * Os grupos de desafio. Em cima, a busca (`?q=` na URL: funciona sem
 * JavaScript e o voltar do navegador volta a ela), que acha qualquer grupo da
 * rede — aberto, entra-se com um toque; fechado, pede-se para entrar (0063).
 * Sem busca, os meus grupos: os em andamento e os que vão começar antes dos
 * encerrados. Vazio, a tela diz o que é um grupo e leva a criar um.
 */
export default async function Grupos({ searchParams }: PageProps<"/app/grupos">) {
  const eu = await exigirUsuario();
  const bruto = (await searchParams).q;
  const q = (Array.isArray(bruto) ? bruto[0] : bruto ?? "").trim().slice(0, 60);
  const [{ t, f }, grupos, encontrados, novidades] = await Promise.all([
    textosDaRede(),
    q ? Promise.resolve([]) : meusGrupos(eu.id),
    q ? buscarGrupos(q) : Promise.resolve([]),
    minhasNovidades(),
  ]);
  const g = t.grupos;

  return (
    <main>
      <Cabecalho
        titulo={g.titulo}
        acao={
          <Link href="/app/grupos/novo" className={classesDeBotao({ size: "md" })}>
            <Plus aria-hidden size={18} /> {g.criar}
          </Link>
        }
      />

      <form role="search" action="/app/grupos" className="relative mb-5">
        <label htmlFor="busca-grupos" className="sr-only">
          {g.busca}
        </label>
        <Search aria-hidden size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-4" />
        <input
          id="busca-grupos"
          name="q"
          type="search"
          defaultValue={q}
          placeholder={g.busca}
          autoComplete="off"
          maxLength={60}
          className="h-12 w-full rounded-input border-[1.5px] border-border bg-surface pr-4 pl-10 text-[15px] text-ink placeholder:text-ink-4 focus:border-ink focus:outline-none"
        />
      </form>

      {q ? (
        <section aria-labelledby="encontrados">
          <h2 id="encontrados" className="eyebrow mb-2 text-ink-4">
            {g.resultados}
          </h2>
          {encontrados.length ? (
            <ul className="space-y-3">
              {encontrados.map((r) => (
                <li key={r.id} className="flex gap-3 rounded-card border border-border-soft bg-surface p-3 shadow-cartao">
                  <Link href={`/app/grupos/${r.id}`} tabIndex={-1} aria-hidden className="shrink-0">
                    <FotoDoGrupo foto={r.foto} className="size-14" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/app/grupos/${r.id}`} className="block">
                      <span className="block text-[15.5px] leading-snug font-extrabold tracking-[-0.01em] text-ink">{r.nome}</span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-ink-3">
                        {r.privado ? <Lock aria-hidden size={13} /> : <Users aria-hidden size={13} />}
                        {r.privado ? g.fechado : g.aberto} · {plural(r.membros, g.membros)}
                      </span>
                      <SituacaoDoDesafio inicio={r.inicio} fim={r.fim} t={t} f={f} className="mt-0.5 text-[12.5px]" />
                    </Link>
                    <div className="mt-2.5">
                      <BotaoDeEntrar grupoId={r.id} privado={r.privado} souMembro={r.souMembro} pedi={r.pedi} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-card border border-dashed border-border px-4 py-8 text-center text-[14px] text-ink-3">
              {g.buscaVazia}
            </p>
          )}
        </section>
      ) : grupos.length ? (
        <section aria-labelledby="meus-grupos">
          <h2 id="meus-grupos" className="eyebrow mb-2 text-ink-4">
            {g.meus}
          </h2>
          <ul className="space-y-3">
            {grupos.map((m) => {
              const n = novidades.grupos[m.id] ?? 0;
              return (
              <li key={m.id}>
                <Link
                  href={`/app/grupos/${m.id}`}
                  className="flex items-center gap-3 rounded-card border border-border-soft bg-surface p-3 shadow-cartao transition hover:border-border-strong"
                >
                  <FotoDoGrupo foto={m.foto} className="size-14" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[16px] font-extrabold tracking-[-0.01em] text-ink">{m.nome}</span>
                    <SituacaoDoDesafio inicio={m.inicio} fim={m.fim} t={t} f={f} className="mt-0.5" />
                    <span className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-3">
                      {m.privado ? <Lock aria-hidden size={14} /> : <Users aria-hidden size={14} />}
                      {m.privado ? g.fechado : g.aberto} · {plural(m.membros, g.membros)}
                    </span>
                    {n > 0 ? <span className="sr-only">, {plural(n, t.nav.novidades)}</span> : null}
                  </span>
                  <SeloDeNovidade n={n} className="shrink-0 self-start" />
                </Link>
              </li>
              );
            })}
          </ul>
        </section>
      ) : (
        <Card className="space-y-3 p-5">
          <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Users size={22} />
          </span>
          <h2 className="text-[17px] font-extrabold tracking-[-0.01em] text-ink">{g.vazioTitulo}</h2>
          <p className="text-[14px] leading-relaxed text-ink-3">{g.apoio}</p>
          <p className="text-[14px] leading-relaxed text-ink-3">{g.vazioApoio}</p>
          <Link href="/app/grupos/novo" className={classesDeBotao({ block: true })}>
            <Plus aria-hidden size={18} /> {g.criar}
          </Link>
        </Card>
      )}
    </main>
  );
}
