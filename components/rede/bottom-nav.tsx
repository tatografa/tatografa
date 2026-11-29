"use client";

import { Compass, House, Plus, Trophy, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { useRede } from "./provedor";

type Rotulo = "feed" | "explorar" | "publicar" | "pontos" | "perfil";

const ICONES: Record<Rotulo, typeof House> = {
  feed: House,
  explorar: Compass,
  publicar: Plus,
  pontos: Trophy,
  perfil: User,
};

/** Lado do botão e o espaço entre eles: o passo do círculo que desliza. */
const LADO = 52;
const VAO = 6;

/**
 * O menu de baixo: a pílula escura do protótipo A6, agora com cinco itens e o
 * "Postar treino" no meio — é a ação pela qual a rede existe.
 *
 * **O vermelho é a aba aberta, e só ela** (decisão de 09/10): um círculo que
 * desliza até ela. Os nomes vão no `aria-label`, que é o que o leitor de tela
 * anuncia. A aba ativa é a de prefixo mais longo, porque `/app` (o feed) casa
 * com toda rota do app; o perfil acende também no perfil público da própria
 * pessoa, que é onde "Perfil" leva.
 */
export function BottomNav({ usuario }: { usuario: string }) {
  const caminho = usePathname();
  const { t } = useRede();

  const abas: { rotulo: Rotulo; href: string; tambem?: string[] }[] = [
    { rotulo: "feed", href: "/app" },
    { rotulo: "explorar", href: "/app/explorar" },
    { rotulo: "publicar", href: "/app/publicar" },
    { rotulo: "pontos", href: "/app/pontos" },
    { rotulo: "perfil", href: `/app/u/${usuario}`, tambem: ["/app/perfil"] },
  ];

  let ativa: Rotulo | null = null;
  let tamanho = -1;
  for (const aba of abas) {
    for (const prefixo of [aba.href, ...(aba.tambem ?? [])]) {
      const casa = caminho === prefixo || caminho.startsWith(`${prefixo}/`);
      if (casa && prefixo.length > tamanho) {
        ativa = aba.rotulo;
        tamanho = prefixo.length;
      }
    }
  }
  const indice = abas.findIndex((a) => a.rotulo === ativa);

  return (
    <nav
      aria-label={t.nav.rotulo}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center pb-[calc(24px+env(safe-area-inset-bottom))]"
    >
      <ul className="pointer-events-auto relative flex gap-1.5 rounded-full bg-dark-surface p-1.5 shadow-menu">
        {indice >= 0 ? (
          <li
            aria-hidden
            className="absolute top-1.5 left-1.5 size-[52px] rounded-full bg-brand transition-transform duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            style={{ transform: `translateX(${indice * (LADO + VAO)}px)` }}
          />
        ) : null}
        {abas.map(({ rotulo, href }) => {
          const Icone = ICONES[rotulo];
          const atual = rotulo === ativa;
          return (
            <li key={rotulo}>
              <Link
                href={href}
                aria-label={t.nav[rotulo]}
                aria-current={atual ? "page" : undefined}
                className={cn(
                  "relative z-10 flex size-[52px] items-center justify-center rounded-full transition-colors duration-250 focus-visible:outline-surface",
                  atual ? "text-white" : "text-dark-muted hover:text-dark-text",
                )}
              >
                <Icone size={rotulo === "publicar" ? 26 : 22} strokeWidth={rotulo === "publicar" ? 2.4 : 2} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
