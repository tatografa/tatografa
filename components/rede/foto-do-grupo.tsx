import { Users } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * A foto do grupo, quadrada de cantos redondos — o círculo é das pessoas, e o
 * quadrado diz "grupo" de relance. Sem foto, o ícone de gente no fundo da marca.
 * Neutro (sem diretiva nem hook): a lista e a página do grupo são servidor, o
 * formulário é cliente. Decorativa: o nome do grupo está sempre escrito ao lado.
 */
export function FotoDoGrupo({ foto, className }: { foto: string | null; className?: string }) {
  if (foto) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado
      <img src={foto} alt="" aria-hidden decoding="async" className={cn("shrink-0 rounded-[14px] object-cover", className)} />
    );
  }
  return (
    <span aria-hidden className={cn("flex shrink-0 items-center justify-center rounded-[14px] bg-brand-soft text-brand", className)}>
      <Users className="size-1/2" />
    </span>
  );
}
