import { notFound, redirect } from "next/navigation";

import { pareceUuid } from "@/lib/domain/id";
import { usuarioDoAutor } from "@/lib/queries/rede";

/**
 * A página de uma publicação só saiu (18/12, pedido do Otávio): a publicação
 * vive no feed e no perfil, e o ⋮ de Editar/Excluir foi junto com ela. O
 * endereço continua de pé como **redirecionamento para o perfil de quem
 * postou**, porque há link salvo e mensagem de WhatsApp apontando para ele.
 * Quem não pode ver a publicação (RLS) cai no "não encontrado", como antes.
 * `/app/p/<id>/editar` continua existindo: é a edição.
 */
export default async function Publicacao({ params }: PageProps<"/app/p/[id]">) {
  const { id } = await params;
  if (!pareceUuid(id)) notFound();
  const usuario = await usuarioDoAutor(id);
  if (!usuario) notFound();
  redirect(`/app/u/${usuario}`);
}
