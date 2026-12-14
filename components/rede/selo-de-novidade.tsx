import { cn } from "@/lib/utils";

/**
 * O número vermelho de novidade ("3", "9+"). Neutro (sem diretiva): o menu é
 * cliente, a lista de grupos e o perfil são servidor. Zero não desenha nada.
 * É `aria-hidden`: quem carrega a informação para o leitor de tela é o rótulo
 * do link onde ele está ("Grupos, 3 novidades").
 */
export function SeloDeNovidade({ n, className }: { n: number; className?: string }) {
  if (n <= 0) return null;
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] leading-none font-bold text-white tabular-nums",
        className,
      )}
    >
      {n > 9 ? "9+" : n}
    </span>
  );
}
