import Link from "next/link";

import { Avatar } from "@/components/avatar";
import { iniciaisDe } from "@/lib/domain/nome";
import type { Pessoa } from "@/lib/queries/rede";

import { BotaoSeguir } from "./botao-seguir";

/**
 * Uma pessoa numa lista (busca, sugestões, seguidores), com o botão de seguir
 * ao lado — ou, quando a linha é a minha, um rótulo no lugar: seguir a si
 * mesmo não é gesto que se ofereça.
 */
export function LinhaDePessoa({
  pessoa,
  sigo = false,
  rotulo,
}: {
  pessoa: Pessoa;
  sigo?: boolean;
  rotulo?: string;
}) {
  return (
    <li className="flex items-center gap-3 py-2.5">
      <Link href={`/app/u/${pessoa.usuario}`} className="flex min-w-0 flex-1 items-center gap-3">
        <Avatar
          foto={pessoa.foto}
          iniciais={iniciaisDe(pessoa.nome)}
          className="size-11 bg-brand-soft text-[14px] font-bold text-brand"
        />
        <span className="min-w-0">
          <span className="block truncate text-[14.5px] font-bold text-ink">{pessoa.nome}</span>
          <span className="block truncate text-[13px] text-ink-3">@{pessoa.usuario}</span>
        </span>
      </Link>
      {rotulo ? (
        <span className="eyebrow shrink-0 text-ink-4">{rotulo}</span>
      ) : (
        <BotaoSeguir perfilId={pessoa.id} sigo={sigo} tamanho="sm" />
      )}
    </li>
  );
}
