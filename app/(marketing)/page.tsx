import type { Metadata } from "next";
import Link from "next/link";

import { Camera, Heart, MessageCircle, Plug, Swords, Trophy, Users } from "lucide-react";

import { AvisoDeCookies, PreferenciasDeCookies } from "@/components/landing/aviso-de-cookies";
import { Logo } from "@/components/logo";
import { SeletorDeIdioma } from "@/components/seletor-de-idioma";
import { classesDeBotao } from "@/components/ui";
import { langDe } from "@/lib/domain/idioma";
import { idiomaAtual } from "@/lib/i18n/idioma-atual";
import { TEXTOS_DA_LANDING, type TextosDaLanding } from "@/lib/landing/textos";

type Busca = { lang?: string };

/** O nome da aba é o do site todo ("Reps Club"); muda só a descrição, por idioma. */
export async function generateMetadata({ searchParams }: { searchParams: Promise<Busca> }): Promise<Metadata> {
  const { lang } = await searchParams;
  return { description: TEXTOS_DA_LANDING[await idiomaAtual(lang)].descricao };
}

const ICONES_DOS_PASSOS = [Camera, Users, Trophy];

/**
 * A landing da rede (pivô de 29/11). Uma página só — não há mais "para
 * personais" e "para alunos" —, toda servidor; o único pedaço cliente é o
 * aviso de cookies.
 *
 * **O celular do herói é desenhado, não capturado**: a publicação de exemplo é
 * montada com os mesmos tokens do app e diz no `aria-label` que é exemplo. As
 * capturas antigas (`public/landing/`) mostravam o painel do personal, que saiu
 * — e captura de produto que não existe mais é anúncio falso.
 *
 * O que não existe ainda — os outros modos de desafio, relógios e apps —
 * aparece como "em breve", nunca como pronto.
 */
export default async function LandingPage({ searchParams }: { searchParams: Promise<Busca> }) {
  const { lang } = await searchParams;
  const idioma = await idiomaAtual(lang);
  const t = TEXTOS_DA_LANDING[idioma];

  return (
    <div lang={langDe(idioma)} className="bg-surface px-3 pt-[calc(12px+env(safe-area-inset-top))] pb-3 text-ink sm:px-6 sm:pt-[calc(24px+env(safe-area-inset-top))]">
      <main>
        {/* ------------------------------------------------------- herói --- */}
        <section className="relative overflow-hidden rounded-[28px] bg-dark-bg">
          <nav
            aria-label={t.navegacao.principal}
            className="relative z-10 flex items-center justify-between gap-4 px-5 py-5 sm:px-9"
          >
            <span className="text-dark-text">
              <Logo size={28} />
            </span>
            <div className="flex items-center gap-2">
              <SeletorDeIdioma idioma={idioma} rotulo={t.navegacao.idioma} tom="escuro" />
              <Link
                href="/entrar"
                className="inline-flex h-10 items-center rounded-full bg-surface px-4 text-[13.5px] font-bold text-ink transition hover:-translate-y-px hover:bg-dark-text-2"
              >
                {t.entrar}
              </Link>
            </div>
          </nav>

          <div
            aria-hidden
            className="lp-brilho pointer-events-none absolute -bottom-[30%] left-1/2 h-[600px] w-[900px] max-w-[160%] -translate-x-1/2"
          />

          <div className="relative z-[1] grid items-center gap-10 px-5 pt-8 pb-0 sm:px-9 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pt-12">
            <div className="text-center lg:pb-16 lg:text-left">
              <p className="mb-6 inline-flex rounded-full bg-surface px-4 py-[7px] text-[12px] font-semibold text-ink">
                {t.heroi.selo}
              </p>
              <h1 className="mb-5 text-[44px] leading-[1.02] font-black tracking-[-0.03em] text-dark-text sm:text-[60px] lg:text-[72px]">
                {t.heroi.titulo}
              </h1>
              <p className="mx-auto mb-8 max-w-[520px] text-[16px] leading-[1.7] text-dark-muted lg:mx-0">{t.heroi.apoio}</p>
              <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <Link href="/cadastro" className={classesDeBotao({ size: "lg" })}>
                  {t.criarConta}
                </Link>
              </div>
            </div>
            <CelularDeExemplo t={t} />
          </div>
        </section>

        {/* ------------------------------------------------ como funciona --- */}
        <section aria-labelledby="titulo-como" className="mx-auto max-w-[1160px] px-3 pt-20 sm:px-6 sm:pt-24">
          <p className="eyebrow mb-3.5 text-ink-4">{t.comoFunciona.selo}</p>
          <h2 id="titulo-como" className="max-w-[760px] text-[32px] leading-[1.08] font-black tracking-[-0.02em] sm:text-[44px]">
            {t.comoFunciona.titulo}
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {t.comoFunciona.passos.map((passo, i) => {
              const Icone = ICONES_DOS_PASSOS[i] ?? Camera;
              return (
                <li key={passo.titulo} className="lp-surge rounded-[24px] bg-canvas p-6">
                  <span className="mb-5 flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icone aria-hidden size={20} />
                  </span>
                  <h3 className="mb-2 text-[20px] font-black tracking-[-0.01em]">{passo.titulo}</h3>
                  <p className="text-[15px] leading-[1.65] text-ink-3">{passo.texto}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ------------------------------------------------------ pontos --- */}
        <section aria-labelledby="titulo-pontos" className="mx-auto max-w-[1160px] px-0 pt-16 sm:px-6">
          <div className="grid gap-8 rounded-[28px] bg-dark-bg px-6 py-12 text-dark-text sm:px-11 md:grid-cols-2 md:items-center">
            <div>
              <p className="eyebrow mb-3.5 text-brand-on-dark">{t.pontos.selo}</p>
              <h2 id="titulo-pontos" className="mb-3.5 text-[32px] leading-[1.08] font-black tracking-[-0.02em] sm:text-[42px]">
                {t.pontos.titulo}
              </h2>
              <p className="text-[15px] leading-[1.7] text-dark-muted">{t.pontos.texto}</p>
            </div>
            <ul className="space-y-3">
              {t.pontos.regras.map((regra) => (
                <li key={regra} className="flex items-center gap-3 rounded-[16px] bg-dark-surface px-5 py-4 text-[15.5px] font-semibold">
                  <Trophy aria-hidden size={18} className="shrink-0 text-brand-on-dark" />
                  {regra}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------- integrações e futuro --- */}
        <section className="mx-auto grid max-w-[1160px] gap-4 px-3 pt-16 sm:px-6 md:grid-cols-2">
          <article aria-labelledby="titulo-integracoes" className="lp-surge rounded-[24px] bg-canvas p-7">
            <Plug aria-hidden size={22} className="mb-5 text-brand" />
            <p className="eyebrow mb-2.5 text-ink-4">{t.integracoes.selo}</p>
            <h2 id="titulo-integracoes" className="mb-3 text-[26px] leading-[1.15] font-black tracking-[-0.02em]">
              {t.integracoes.titulo}
            </h2>
            <p className="mb-5 text-[15px] leading-[1.7] text-ink-3">{t.integracoes.texto}</p>
            <ul className="space-y-2 text-[14px] font-semibold">
              <li className="rounded-pill bg-surface px-4 py-2 text-ink-3">{t.integracoes.emBreve}</li>
            </ul>
          </article>
          <article aria-labelledby="titulo-futuro" className="lp-surge rounded-[24px] bg-canvas p-7">
            <span aria-hidden className="mb-5 flex gap-2 text-brand">
              <Trophy size={22} />
              <Swords size={22} />
            </span>
            <p className="eyebrow mb-2.5 text-ink-4">{t.futuro.selo}</p>
            <h2 id="titulo-futuro" className="mb-3 text-[26px] leading-[1.15] font-black tracking-[-0.02em]">
              {t.futuro.titulo}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-3">{t.futuro.texto}</p>
          </article>
        </section>

        {/* ------------------------------------------------ fechamento --- */}
        <section aria-labelledby="titulo-fechamento" className="mx-auto mb-3.5 max-w-[1160px] px-0 pt-16 sm:px-6">
          <div className="relative overflow-hidden rounded-[28px] bg-dark-bg px-6 py-16 text-center sm:px-8 sm:py-20">
            <h2
              id="titulo-fechamento"
              className="mx-auto mb-3.5 max-w-[640px] text-[34px] leading-[1.05] font-black tracking-[-0.02em] text-dark-text sm:text-[48px]"
            >
              {t.fechamento.titulo}
            </h2>
            <p className="mb-8 text-[15px] text-dark-muted">{t.fechamento.texto}</p>
            <Link href="/cadastro" className={classesDeBotao({ size: "lg" })}>
              {t.criarConta}
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1160px] px-0 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-dark-bg px-7 py-8 sm:px-11">
          <span className="text-dark-text">
            <Logo size={26} />
          </span>
          <nav aria-label={t.navegacao.rodape} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <LinkDoRodape href="/termos">{t.rodape.termos}</LinkDoRodape>
            <LinkDoRodape href="/privacidade">{t.rodape.privacidade}</LinkDoRodape>
            <PreferenciasDeCookies
              rotulo={t.rodape.cookies}
              className="cursor-pointer text-[13px] font-medium text-dark-text-2 transition hover:text-dark-text"
            />
          </nav>
          <p className="text-[12.5px] text-dark-muted">© 2026 Reps Club</p>
        </div>
      </footer>

      <AvisoDeCookies textos={t.cookies} />
    </div>
  );
}

/**
 * Um celular com uma publicação de exemplo, desenhado com os tokens do app.
 * É uma imagem para quem lê a tela (`role="img"` e a frase em `aria-label`): os
 * textos de dentro são ilustração, não conteúdo da página.
 */
function CelularDeExemplo({ t }: { t: TextosDaLanding }) {
  const e = t.exemplo;
  return (
    <div role="img" aria-label={t.heroi.demonstracao} className="mx-auto w-full max-w-[340px] lg:mr-6">
      <div aria-hidden className="rounded-t-[44px] border-[10px] border-b-0 border-dark-surface-2 bg-canvas px-3.5 pt-5 shadow-celular">
        <div className="overflow-hidden rounded-[20px] border border-border-soft bg-surface">
          <div className="flex items-center gap-2.5 px-3.5 pt-3.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-soft text-[12px] font-bold text-brand">MA</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-ink">{e.nome}</span>
              <span className="block text-[11px] text-ink-3">
                {e.usuario} · {e.quando}
              </span>
            </span>
          </div>
          <p className="px-3.5 pt-2.5">
            <span className="inline-flex items-center gap-1 rounded-pill bg-canvas-sunken px-2 py-0.5 text-[10.5px] font-semibold text-ink-2">
              <Users size={11} /> {e.grupo}
            </span>
          </p>
          <div className="px-3.5 pt-2 pb-2.5">
            <p className="flex items-start justify-between gap-2">
              <span className="text-[15px] font-extrabold text-ink">{e.titulo}</span>
              <span className="mt-0.5 shrink-0 rounded-pill bg-brand-soft px-2 py-0.5 font-mono text-[10px] font-bold text-brand">{e.pontos}</span>
            </p>
            <p className="text-[11.5px] text-ink-3">{e.meta}</p>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-dark-surface-2 via-dark-bg to-dark-surface text-dark-muted">
            <Camera size={34} />
          </div>
          <ul className="divide-y divide-border-soft px-3.5">
            {e.exercicios.map(([nome, resumo]) => (
              <li key={nome} className="flex items-baseline justify-between gap-2 py-2">
                <span className="truncate text-[12.5px] font-semibold text-ink">{nome}</span>
                <span className="shrink-0 text-[11.5px] text-ink-3 tabular-nums">{resumo}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 px-3.5 pt-1 pb-3 text-[12px] font-semibold text-ink-2">
            <span className="flex items-center gap-1">
              <Heart size={15} className="fill-brand text-brand" /> {e.curtidas}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={15} className="text-ink-3" /> 3
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LinkDoRodape({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[13px] font-medium text-dark-text-2 transition hover:text-dark-text">
      {children}
    </Link>
  );
}
