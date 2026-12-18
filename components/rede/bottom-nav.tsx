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

/**
 * O menu de baixo: **uma barra escura presa à borda, de ponta a ponta**, no
 * estilo do TikTok (17/12). Até então era a pílula flutuante do protótipo A6,
 * 24px acima da borda — e com o feed em tela cheia ela cobria a legenda e o
 * treino de cada publicação. A barra devolve esse espaço e é a mesma em todo
 * o app, para o menu não mudar de forma ao trocar de aba.
 *
 * Cinco itens, com o nome escrito embaixo do ícone (na pílula ele só ia no
 * `aria-label`). O "Postar treino" no meio é um botão claro sem nome escrito —
 * é a ação pela qual a rede existe, e o leitor de tela o anuncia pelo
 * `aria-label`. Desde os desafios (0058) a segunda aba é **Grupos**.
 *
 * **O vermelho é a aba aberta, e só ela** (decisão de 09/10): um traço que
 * desliza no alto da barra até ela, e o ícone dela fica branco e mais grosso.
 * A aba ativa é a de prefixo mais longo, porque `/app` (o feed) casa com toda
 * rota do app; o perfil acende também no perfil público da própria pessoa.
 *
 * **A aba acende no toque**, não quando a tela nova chega: a URL só muda no fim
 * da navegação, e esperar por ela deixava o toque sem resposta nenhuma por um
 * ou dois segundos — o "travado" do teste no celular (docs/plan/fluidez.md). O
 * toque fica guardado junto do endereço de onde saiu; quando o endereço muda,
 * quem decide volta a ser a URL. Sem efeito nem `setState` em efeito.
 *
 * **Os números de novidade** (0065) ficam no canto do ícone: em Grupos, a soma
 * dos grupos (quem entrou, treino novo, pedido para entrar); em Perfil, os
 * seguidores novos. O nome do link diz o número ao leitor de tela.
 *
 * Altura: 56px mais a área segura de baixo. O layout do app e o feed em tela
 * cheia contam com esse número. O `--folga-ios` desconta o defeito do iPhone
 * que às vezes suspende o que é fixo no pé da tela (`AjusteDaTela`).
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
      className="fixed inset-x-0 bottom-[calc(var(--folga-ios,0px)*-1)] z-30 border-t border-dark-border bg-dark-bg pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="relative mx-auto grid h-14 max-w-[480px] grid-cols-5">
        {indice >= 0 ? (
          <li
            aria-hidden
            className="absolute top-0 left-0 flex h-[3px] w-1/5 justify-center transition-transform duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            style={{ transform: `translateX(${indice * 100}%)` }}
          >
            <span className="h-full w-8 rounded-b-full bg-brand-on-dark" />
          </li>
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
                  "flex h-full flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition-colors duration-250 focus-visible:outline-dark-text",
                  atual ? "text-dark-text" : "text-dark-muted hover:text-dark-text",
                )}
              >
                {rotulo === "publicar" ? (
                  <span className="flex h-8 w-12 items-center justify-center rounded-[10px] bg-dark-text text-dark-bg">
                    <Icone size={22} strokeWidth={2.8} aria-hidden />
                  </span>
                ) : (
                  <>
                    <span className="relative">
                      <Icone size={23} strokeWidth={atual ? 2.5 : 2} aria-hidden />
                      <SeloDeNovidade n={n} className="absolute -top-1.5 -right-2.5 ring-2 ring-dark-bg" />
                    </span>
                    <span aria-hidden>{t.nav[rotulo]}</span>
                  </>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
