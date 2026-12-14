"use client";

import { House, Plus, Trophy, User, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { plural } from "@/lib/i18n/texto";
import { cn } from "@/lib/utils";

import { useRede } from "./provedor";
import { SeloDeNovidade } from "./selo-de-novidade";

type Rotulo = "feed" | "grupos" | "publicar" | "pontos" | "perfil";

const ICONES: Record<Rotulo, typeof House> = {
  feed: House,
  grupos: Users,
  publicar: Plus,
  pontos: Trophy,
  perfil: User,
};

/** Lado do botão e o espaço entre eles: o passo do círculo que desliza. */
const LADO = 52;
const VAO = 6;

/**
 * O menu de baixo: a pílula escura do protótipo A6, agora com cinco itens e o
 * "Postar treino" no meio — é a ação pela qual a rede existe. Desde os desafios
 * (0058) a segunda aba é **Grupos**; buscar pessoas virou a lupa do feed.
 *
 * **O vermelho é a aba aberta, e só ela** (decisão de 09/10): um círculo que
 * desliza até ela. Os nomes vão no `aria-label`, que é o que o leitor de tela
 * anuncia. A aba ativa é a de prefixo mais longo, porque `/app` (o feed) casa
 * com toda rota do app; o perfil acende também no perfil público da própria
 * pessoa, que é onde "Perfil" leva.
 *
 * **A aba acende no toque**, não quando a tela nova chega: a URL só muda no fim
 * da navegação, e esperar por ela deixava o toque sem resposta nenhuma por um
 * ou dois segundos — o "travado" do teste no celular (docs/plan/fluidez.md). O
 * toque fica guardado junto do endereço de onde saiu; quando o endereço muda,
 * quem decide volta a ser a URL. Sem efeito nem `setState` em efeito.
 *
 * **Os números de novidade** (0065) ficam no canto do ícone: em Grupos, a soma
 * dos grupos (quem entrou, treino novo, pedido para entrar); em Perfil, os
 * seguidores novos. O contorno escuro separa o selo do círculo vermelho da aba
 * aberta, que é da mesma cor. O nome do link diz o número ao leitor de tela.
 */
export function BottomNav({
  usuario,
  novidades,
}: {
  usuario: string;
  novidades: Partial<Record<Rotulo, number>>;
}) {
  const caminho = usePathname();
  const { t } = useRede();
  const [toque, setToque] = useState<{ de: string; para: Rotulo } | null>(null);

  const abas: { rotulo: Rotulo; href: string; tambem?: string[] }[] = [
    { rotulo: "feed", href: "/app" },
    { rotulo: "grupos", href: "/app/grupos" },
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
  // Enquanto a navegação não termina (a URL ainda é a de onde se saiu), vale o toque.
  if (toque && toque.de === caminho) ativa = toque.para;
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
          const n = novidades[rotulo] ?? 0;
          return (
            <li key={rotulo}>
              <Link
                href={href}
                aria-label={n > 0 ? `${t.nav[rotulo]}, ${plural(n, t.nav.novidades)}` : t.nav[rotulo]}
                aria-current={atual ? "page" : undefined}
                onClick={(e) => {
                  // Abrir em outra aba (ctrl, cmd, shift, botão do meio) não muda esta tela.
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  setToque({ de: caminho, para: rotulo });
                }}
                className={cn(
                  "relative z-10 flex size-[52px] items-center justify-center rounded-full transition-colors duration-250 focus-visible:outline-surface",
                  atual ? "text-white" : "text-dark-muted hover:text-dark-text",
                )}
              >
                <Icone size={rotulo === "publicar" ? 26 : 22} strokeWidth={rotulo === "publicar" ? 2.4 : 2} aria-hidden />
                <SeloDeNovidade n={n} className="absolute top-1 right-0.5 ring-2 ring-dark-surface" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
