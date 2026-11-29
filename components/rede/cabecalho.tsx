import { Logo } from "@/components/logo";

/** O título de cada tela do app, com a marca à esquerda no feed. */
export function Cabecalho({
  titulo,
  marca = false,
  acao,
}: {
  titulo: string;
  marca?: boolean;
  acao?: React.ReactNode;
}) {
  return (
    <header className="mb-4 flex min-h-11 items-center justify-between gap-3">
      {marca ? (
        <span className="flex items-center gap-2 text-ink">
          <Logo size={24} />
          <h1 className="sr-only">{titulo}</h1>
        </span>
      ) : (
        <h1 className="text-[24px] font-extrabold tracking-[-0.02em] text-ink">{titulo}</h1>
      )}
      {acao}
    </header>
  );
}
