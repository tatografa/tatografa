import { Plus, Users } from "lucide-react";
import Link from "next/link";

import { Cabecalho } from "@/components/rede/cabecalho";
import { SituacaoDoDesafio } from "@/components/rede/situacao-do-desafio";
import { Card, classesDeBotao } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { plural } from "@/lib/i18n/texto";
import { meusGrupos } from "@/lib/queries/grupos";

/**
 * Os meus grupos de desafio. Os em andamento e os que vão começar vêm antes
 * dos encerrados. Vazio, a tela diz o que é um grupo e leva a criar um.
 */
export default async function Grupos() {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const grupos = await meusGrupos(eu.id);

  return (
    <main>
      <Cabecalho
        titulo={t.grupos.titulo}
        acao={
          grupos.length ? (
            <Link href="/app/grupos/novo" className={classesDeBotao({ size: "md" })}>
              <Plus aria-hidden size={18} /> {t.grupos.criar}
            </Link>
          ) : null
        }
      />

      {grupos.length ? (
        <ul className="space-y-3">
          {grupos.map((g) => (
            <li key={g.id}>
              <Link
                href={`/app/grupos/${g.id}`}
                className="block rounded-card border border-border-soft bg-surface p-4 shadow-cartao transition hover:border-border-strong"
              >
                <p className="text-[16px] font-extrabold tracking-[-0.01em] text-ink">{g.nome}</p>
                <SituacaoDoDesafio inicio={g.inicio} fim={g.fim} t={t} f={f} className="mt-1" />
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-3">
                  <Users aria-hidden size={15} /> {plural(g.membros, t.grupos.membros)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Card className="space-y-3 p-5">
          <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Users size={22} />
          </span>
          <h2 className="text-[17px] font-extrabold tracking-[-0.01em] text-ink">{t.grupos.vazioTitulo}</h2>
          <p className="text-[14px] leading-relaxed text-ink-3">{t.grupos.apoio}</p>
          <p className="text-[14px] leading-relaxed text-ink-3">{t.grupos.vazioApoio}</p>
          <Link href="/app/grupos/novo" className={classesDeBotao({ block: true })}>
            <Plus aria-hidden size={18} /> {t.grupos.criar}
          </Link>
        </Card>
      )}
    </main>
  );
}
