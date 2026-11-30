import { Watch } from "lucide-react";

import { Cabecalho } from "@/components/rede/cabecalho";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { Badge, Card } from "@/components/ui";
import { exigirPerfil } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";

/**
 * Relógio e apps — **tudo "em breve"** (decisão do Otávio, 29/11: "não quero
 * que conecte com o Hevy ainda"). A tela existe para dizer o que vem e por
 * onde, não como botão que não faz nada. O código do Hevy continua em
 * `lib/integracoes/`, pronto e testado, sem tela; ver docs/plan/rede-social.md.
 */
export default async function Integracoes() {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const i = t.integracoes;

  const emBreve = [
    { nome: "Hevy", apoio: i.hevyApoio },
    { nome: "Garmin", apoio: i.garminApoio },
    { nome: "Apple Watch", apoio: i.appleApoio },
    { nome: "Android", apoio: i.androidApoio },
  ];

  return (
    <main className="space-y-4">
      <LinkDeVoltar href={`/app/u/${eu.usuario}`}>← {t.nav.perfil}</LinkDeVoltar>
      <Cabecalho titulo={i.titulo} />
      <p className="-mt-2 text-[14px] leading-relaxed text-ink-3">{i.apoio}</p>

      {emBreve.map((x) => (
        <Card key={x.nome} className="flex items-start gap-3">
          <Watch aria-hidden size={22} className="mt-0.5 shrink-0 text-ink-4" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-extrabold text-ink">{x.nome}</h2>
              <Badge>{i.emBreve}</Badge>
            </div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-ink-3">{x.apoio}</p>
          </div>
        </Card>
      ))}
    </main>
  );
}
