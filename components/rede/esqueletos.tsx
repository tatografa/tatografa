"use client";

import { cn } from "@/lib/utils";

import { useRede } from "./provedor";

/*
 * Os esqueletos das telas do app — o que aparece **no instante do toque**,
 * enquanto o servidor monta a tela de verdade (os `loading.tsx` de cada rota).
 *
 * Por que existem: no Next 16, rota dinâmica sem `loading.tsx` não é
 * pré-carregada, e o toque fica parado esperando a resposta inteira do
 * servidor — era o "travado" do teste no celular (docs/plan/fluidez.md). Com o
 * esqueleto, a troca de tela é imediata e o conteúdo chega por cima.
 *
 * Cada esqueleto copia a **forma** da tela que substitui (mesmas margens, mesmos
 * cartões, mesmas alturas aproximadas): quando o conteúdo chega, nada pula de
 * lugar. Cliente só por causa do texto para leitor de tela, que vem do
 * dicionário do idioma escolhido (o provedor do layout).
 */

/** Um bloco cinza que pulsa (parado para quem pediu menos movimento). */
function Bloco({ className }: { className?: string }) {
  return <div aria-hidden className={cn("rounded-[8px] bg-canvas-sunken motion-safe:animate-pulse", className)} />;
}

/** A moldura comum: anuncia "Carregando…" uma vez e marca a região como ocupada. */
function Tela({
  children,
  className,
  telaCheia = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** O feed em tela cheia: o fundo da página fica escuro junto (ver `globals.css`). */
  telaCheia?: boolean;
}) {
  const { t } = useRede();
  return (
    <main aria-busy="true" data-tela-cheia={telaCheia || undefined} className={className}>
      <p role="status" className="sr-only">
        {t.carregando}
      </p>
      {children}
    </main>
  );
}

function Titulo({ largura = "w-36" }: { largura?: string }) {
  return (
    <div className="mb-4 flex min-h-11 items-center">
      <Bloco className={cn("h-7", largura)} />
    </div>
  );
}

function Voltar() {
  return <Bloco className="mb-3 h-4 w-20" />;
}

/** O cartão de uma publicação: autor, título, foto 4:5 e duas linhas de exercício. */
export function CartaoEsqueleto() {
  return (
    <div aria-hidden className="overflow-hidden rounded-card border border-border-soft bg-surface shadow-cartao">
      <div className="flex items-center gap-3 px-4 pt-4">
        <Bloco className="size-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Bloco className="h-3.5 w-32" />
          <Bloco className="h-3 w-24" />
        </div>
      </div>
      <div className="space-y-2 px-4 pt-3 pb-3">
        <Bloco className="h-5 w-44" />
        <Bloco className="h-3 w-36" />
      </div>
      <div className="aspect-[4/5] w-full bg-canvas-sunken motion-safe:animate-pulse" />
      <div className="space-y-3 px-4 py-4">
        <Bloco className="h-3.5 w-full" />
        <Bloco className="h-3.5 w-5/6" />
      </div>
    </div>
  );
}

function Pessoa() {
  return (
    <div aria-hidden className="flex items-center gap-3 py-2.5">
      <Bloco className="size-11 rounded-full" />
      <div className="flex-1 space-y-2">
        <Bloco className="h-3.5 w-32" />
        <Bloco className="h-3 w-24" />
      </div>
      <Bloco className="h-9 w-20 rounded-button" />
    </div>
  );
}

/** Feed: a marca e dois cartões. */
export function FeedEsqueleto() {
  // A forma do feed em tela cheia: fundo escuro, as abas no alto, o treino
  // embaixo e o trilho de ações à direita.
  return (
    <Tela telaCheia className="fixed inset-x-0 top-0 bottom-[calc(56px+env(safe-area-inset-bottom)-var(--folga-ios,0px))] mx-auto w-full max-w-[480px] bg-dark-bg">
      <div className="flex justify-center gap-5 pt-[calc(16px+env(safe-area-inset-top))]">
        <span className="h-4 w-16 animate-pulse rounded-full bg-dark-elev" />
        <span className="h-4 w-16 animate-pulse rounded-full bg-dark-elev" />
      </div>
      <div className="absolute right-3 bottom-4 flex flex-col items-center gap-5">
        <span className="size-12 animate-pulse rounded-full bg-dark-elev" />
        <span className="size-8 animate-pulse rounded-full bg-dark-elev" />
        <span className="size-8 animate-pulse rounded-full bg-dark-elev" />
      </div>
      <div className="absolute bottom-4 left-4 right-[76px] space-y-2">
        <span className="block h-4 w-32 animate-pulse rounded-full bg-dark-elev" />
        <span className="block h-28 w-full animate-pulse rounded-[16px] bg-dark-elev" />
      </div>
    </Tela>
  );
}

/** Explorar: título, busca e os treinos recentes. */
export function ExplorarEsqueleto() {
  return (
    <Tela>
      <Titulo largura="w-32" />
      <Bloco className="mb-5 h-12 w-full rounded-input" />
      <Bloco className="mb-3 h-3 w-40" />
      <div className="space-y-4">
        <CartaoEsqueleto />
      </div>
    </Tela>
  );
}

/** Pontos: saldo escuro, regra e extrato. */
export function PontosEsqueleto() {
  return (
    <Tela className="space-y-4">
      <Titulo largura="w-28" />
      <div aria-hidden className="h-[132px] rounded-card-lg bg-dark-bg motion-safe:animate-pulse" />
      <div aria-hidden className="space-y-3 rounded-card border border-border-soft bg-surface p-4">
        <Bloco className="h-5 w-32" />
        <Bloco className="h-3.5 w-full" />
        <Bloco className="h-3.5 w-4/5" />
        <Bloco className="h-3.5 w-3/5" />
      </div>
      <div aria-hidden className="divide-y divide-border-soft rounded-card border border-border-soft bg-surface">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between px-4 py-4">
            <div className="space-y-2">
              <Bloco className="h-4 w-36" />
              <Bloco className="h-3 w-28" />
            </div>
            <Bloco className="h-5 w-10" />
          </div>
        ))}
      </div>
    </Tela>
  );
}

/** Perfil: foto, os três números, nome, bio, botões e as publicações. */
export function PerfilEsqueleto() {
  return (
    <Tela>
      <section aria-hidden className="mb-5 pt-2">
        <div className="flex items-center gap-4">
          <Bloco className="size-20 rounded-full" />
          <div className="grid flex-1 grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <Bloco className="h-5 w-8" />
                <Bloco className="h-3 w-14" />
              </div>
            ))}
          </div>
        </div>
        <Bloco className="mt-4 h-5 w-40" />
        <Bloco className="mt-2 h-3.5 w-24" />
        <Bloco className="mt-3 h-3.5 w-3/4" />
        <div className="mt-4 flex gap-2">
          <Bloco className="h-12 flex-1 rounded-button" />
          <Bloco className="h-12 flex-1 rounded-button" />
        </div>
      </section>
      <CartaoEsqueleto />
    </Tela>
  );
}

/** Lista de pessoas (seguidores, seguindo). */
export function ListaEsqueleto() {
  return (
    <Tela>
      <Voltar />
      <Titulo largura="w-32" />
      <div className="divide-y divide-border-soft">
        {[0, 1, 2, 3].map((i) => (
          <Pessoa key={i} />
        ))}
      </div>
    </Tela>
  );
}

/** Uma publicação: voltar, o cartão e a caixa de comentários. */
export function PublicacaoEsqueleto() {
  return (
    <Tela className="space-y-4">
      <Voltar />
      <CartaoEsqueleto />
      <div aria-hidden className="space-y-3 rounded-card border border-border-soft bg-surface p-4">
        <Bloco className="h-3 w-28" />
        <Bloco className="h-12 w-full rounded-input" />
      </div>
    </Tela>
  );
}

/** Formulário (postar, editar perfil, relógio e apps): título e blocos de campo. */
export function FormularioEsqueleto({ voltar = false }: { voltar?: boolean }) {
  return (
    <Tela>
      {voltar ? <Voltar /> : null}
      <Titulo largura="w-44" />
      <div aria-hidden className="space-y-5">
        <Bloco className="aspect-[4/3] w-full rounded-card" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2">
            <Bloco className="h-3 w-28" />
            <Bloco className="h-12 w-full rounded-input" />
          </div>
        ))}
      </div>
    </Tela>
  );
}

/** Um desafio: voltar, nome, datas, o botão de registrar e as linhas do ranking. */
export function GrupoEsqueleto() {
  return (
    <Tela className="space-y-5">
      <div>
        <Voltar />
        <Bloco className="h-7 w-48" />
        <Bloco className="mt-2 h-3.5 w-56" />
        <Bloco className="mt-4 h-11 w-full rounded-button" />
      </div>
      <div aria-hidden className="divide-y divide-border-soft rounded-card border border-border-soft bg-surface">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3">
            <Bloco className="h-4 w-5" />
            <Bloco className="size-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <Bloco className="h-3.5 w-32" />
              <Bloco className="h-3 w-16" />
            </div>
            <Bloco className="h-4 w-12" />
          </div>
        ))}
      </div>
    </Tela>
  );
}
