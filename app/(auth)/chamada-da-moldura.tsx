import type { TextosDaAutenticacao } from "@/lib/i18n/autenticacao";

/** O texto do painel escuro das telas de entrada. Uma porta só desde o pivô (29/11). */
export function ChamadaDaMoldura({ textos }: { textos: TextosDaAutenticacao["moldura"] }) {
  return (
    <div className="hidden max-w-[400px] lg:block">
      <p className="eyebrow mb-3.5 text-brand-on-dark">{textos.selo}</p>
      <p className="mb-4 text-[32px] font-extrabold leading-[1.2] tracking-[-0.02em]">{textos.titulo}</p>
      <p className="text-[14.5px] font-medium leading-[1.6] text-dark-muted">{textos.apoio}</p>
    </div>
  );
}
