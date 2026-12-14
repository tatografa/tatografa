import { notFound } from "next/navigation";

import { Cabecalho } from "@/components/rede/cabecalho";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { exigirUsuario } from "@/lib/auth/session";
import { pareceUuid } from "@/lib/domain/id";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { lerGrupo } from "@/lib/queries/grupos";

import { FormularioDoGrupo } from "../../formulario";

/** Editar o grupo: nome, foto e quem pode entrar. Só o dono chega aqui (os outros, 404). */
export default async function EditarGrupo({ params }: PageProps<"/app/grupos/[id]/editar">) {
  const eu = await exigirUsuario();
  const { id } = await params;
  if (!pareceUuid(id)) notFound();
  const [{ t }, grupo] = await Promise.all([textosDaRede(), lerGrupo(id, eu.id)]);
  if (!grupo?.souDono) notFound();

  return (
    <main>
      <LinkDeVoltar href={`/app/grupos/${grupo.id}`}>← {grupo.nome}</LinkDeVoltar>
      <Cabecalho titulo={t.grupos.editar} />
      <FormularioDoGrupo grupoId={grupo.id} inicial={{ nome: grupo.nome, privado: grupo.privado, foto: grupo.foto }} />
    </main>
  );
}
