import { Plus, Search } from "lucide-react";
import Link from "next/link";

import { Cabecalho } from "@/components/rede/cabecalho";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { LinhaDePessoa } from "@/components/rede/linha-de-pessoa";
import { Card, classesDeBotao } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { lerFeed, sugestoesParaSeguir } from "@/lib/queries/rede";

/**
 * O feed: quem eu sigo e eu. Vazio, ele não é um beco — mostra quem está
 * postando, com o botão de seguir ali mesmo, e o caminho para o primeiro post.
 */
export default async function Feed() {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const [publicacoes, sugestoes] = await Promise.all([lerFeed(eu.id), sugestoesParaSeguir(eu.id)]);
  const soMinhas = publicacoes.every((p) => p.autor.id === eu.id);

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

      {soMinhas ? (
        <Card className="mb-4 space-y-3">
          <h2 className="text-[17px] font-extrabold tracking-[-0.01em] text-ink">{t.feed.vazioTitulo}</h2>
          <p className="text-[14px] leading-relaxed text-ink-3">{t.feed.vazioApoio}</p>
          {sugestoes.length ? (
            <div>
              <p className="eyebrow mt-2 text-ink-4">{t.feed.sugestoes}</p>
              <ul className="divide-y divide-border-soft">
                {sugestoes.map((p) => (
                  <LinhaDePessoa key={p.id} pessoa={p} sigo={false} />
                ))}
              </ul>
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <Link href="/app/explorar" className={classesDeBotao({ block: true, variant: publicacoes.length ? "primary" : "secondary" })}>
              <Search aria-hidden size={17} /> {t.feed.encontrarPessoas}
            </Link>
            {!publicacoes.length ? (
              <Link href="/app/publicar" className={classesDeBotao({ block: true })}>
                <Plus aria-hidden size={18} /> {t.feed.publicarPrimeiro}
              </Link>
            ) : null}
          </div>
        </Card>
      ) : null}

      <div className="space-y-4">
        {publicacoes.map((p, i) => (
          <CartaoDaPublicacao key={p.id} p={p} t={t} f={f} prioridade={i === 0} />
        ))}
      </div>
      {publicacoes.length ? <p className="mt-6 text-center text-[13px] text-ink-4">{t.feed.fimDoFeed}</p> : null}
    </main>
  );
}
