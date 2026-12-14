import { Gift, Trophy } from "lucide-react";
import Link from "next/link";

import { Cabecalho } from "@/components/rede/cabecalho";
import { Card } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { forma } from "@/lib/i18n/texto";
import { lerPontos } from "@/lib/queries/rede";
import { cn } from "@/lib/utils";

/**
 * Saldo, regra e extrato. O extrato só cresce (o estorno é uma linha a mais,
 * não uma linha apagada), e é assim que ele aparece: cada ganho e cada volta.
 */
export default async function Pontos() {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const { saldo, extrato } = await lerPontos(eu.id);

  return (
    <main className="space-y-4">
      <Cabecalho titulo={t.pontos.titulo} />

      <section className="rounded-card-lg bg-dark-bg p-5 text-dark-text shadow-cartao">
        <p className="eyebrow text-dark-muted">{t.pontos.saldo}</p>
        <p className="mt-2 flex items-baseline gap-2">
          <Trophy aria-hidden size={26} className="self-center text-brand-on-dark" />
          <span className="text-[44px] leading-none font-extrabold tracking-[-0.03em] tabular-nums">
            {f.numero(saldo)}
          </span>
          <span className="text-[15px] font-semibold text-dark-muted">
            {forma(saldo, t.pontos.unidade)}
          </span>
        </p>
      </section>

      <Card className="space-y-2">
        <h2 className="text-[16px] font-extrabold text-ink">{t.pontos.comoGanhar}</h2>
        <ul className="space-y-1.5 text-[14px] leading-relaxed text-ink-2">
          <li>{t.pontos.regraFoto}</li>
          <li>{t.pontos.regraExercicios}</li>
          <li>{t.pontos.regraUmPorDia}</li>
          <li>{t.pontos.regraEstorno}</li>
        </ul>
      </Card>

      <Card className="flex gap-3">
        <Gift aria-hidden size={22} className="mt-0.5 shrink-0 text-brand" />
        <div>
          <h2 className="text-[15px] font-extrabold text-ink">{t.pontos.emBreveTitulo}</h2>
          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-3">{t.pontos.emBreveApoio}</p>
        </div>
      </Card>

      <section aria-labelledby="extrato">
        <h2 id="extrato" className="eyebrow mt-2 mb-2 text-ink-4">
          {t.pontos.extrato}
        </h2>
        {extrato.length ? (
          <ul className="divide-y divide-border-soft rounded-card border border-border-soft bg-surface">
            {extrato.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold text-ink">
                    {l.titulo && l.publicacaoId && l.motivo !== "estorno" ? (
                      <Link href={`/app/p/${l.publicacaoId}`} className="hover:underline">
                        {l.titulo}
                      </Link>
                    ) : (
                      (l.titulo ?? t.pontos.publicacaoApagada)
                    )}
                  </span>
                  <span className="block text-[12.5px] text-ink-4">
                    {l.motivo === "estorno" ? t.pontos.motivoEstorno : l.motivo === "ajuste" ? t.pontos.motivoAjuste : t.pontos.motivoTreino} · {f.quando(l.criadoEm)}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 text-[15px] font-extrabold tabular-nums",
                    l.quantidade > 0 ? "text-success" : "text-ink-3",
                  )}
                >
                  {l.quantidade > 0 ? "+" : "−"}
                  {f.numero(Math.abs(l.quantidade))}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-card border border-dashed border-border px-4 py-6 text-center text-[14px] text-ink-3">
            {t.pontos.extratoVazio}
          </p>
        )}
      </section>
    </main>
  );
}
