import { situacaoDoDesafio } from "@/lib/domain/grupo";
import type { Formatos } from "@/lib/i18n/formatos";
import type { TextosDaRede } from "@/lib/i18n/rede";
import { plural, preencher } from "@/lib/i18n/texto";
import { cn } from "@/lib/utils";

/**
 * "13 de dez a 12 de jan · Faltam 30 dias". Neutro (sem diretiva): a lista e a
 * página do grupo são servidor. O estado vem do fuso do produto, não do
 * aparelho — o mesmo dia que o ranking usa para contar.
 */
export function SituacaoDoDesafio({
  inicio,
  fim,
  t,
  f,
  className,
}: {
  inicio: string;
  fim: string;
  t: TextosDaRede;
  f: Formatos;
  className?: string;
}) {
  const s = situacaoDoDesafio(inicio, fim);
  const estado =
    s.estado === "vai_comecar"
      ? plural(s.faltam, t.grupos.faltamParaComecar)
      : s.estado === "em_andamento"
        ? plural(s.restam, t.grupos.restam)
        : t.grupos.encerrado;
  return (
    <p className={cn("text-[13px] text-ink-3", className)}>
      {preencher(t.grupos.periodo, { inicio: f.diaDoCalendario(inicio), fim: f.diaDoCalendario(fim) })} ·{" "}
      <span className={cn("font-semibold", s.estado === "em_andamento" ? "text-brand" : "text-ink-2")}>{estado}</span>
    </p>
  );
}
