import { Search } from "lucide-react";
import Link from "next/link";

import { Cabecalho } from "@/components/rede/cabecalho";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { lerFeed } from "@/lib/queries/rede";

/**
 * O feed: quem eu sigo, eu e os meus grupos. Só os registros — o quadro de
 * boas-vindas (a frase, "Quem está postando" e os botões) saiu a pedido do
 * Otávio (13/12). Achar gente é a lupa do cabeçalho; postar é o + do menu.
 */
export default async function Feed() {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const publicacoes = await lerFeed(eu.id);

  return (
    <main>
      <Cabecalho
        titulo={t.feed.titulo}
        marca
        acao={
          <Link
            href="/app/explorar"
            aria-label={t.nav.explorar}
            className="flex size-11 items-center justify-center rounded-full text-ink-2 transition hover:bg-canvas-sunken hover:text-ink"
          >
            <Search aria-hidden size={22} />
          </Link>
        }
      />

      <div className="space-y-4">
        {publicacoes.map((p, i) => (
          <CartaoDaPublicacao key={p.id} p={p} t={t} f={f} prioridade={i === 0} />
        ))}
      </div>
      {publicacoes.length ? <p className="mt-6 text-center text-[13px] text-ink-4">{t.feed.fimDoFeed}</p> : null}
    </main>
  );
}
