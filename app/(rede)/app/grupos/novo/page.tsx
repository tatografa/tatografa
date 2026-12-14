import { Cabecalho } from "@/components/rede/cabecalho";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { exigirUsuario } from "@/lib/auth/session";
import { diaLocal, diaSomandoDias } from "@/lib/domain/fuso";
import { DIAS_PADRAO_DO_DESAFIO } from "@/lib/domain/grupo";
import { textosDaRede } from "@/lib/i18n/rede-servidor";

import { FormularioDoGrupo } from "../formulario";

/** Criar um desafio: nome, foto, quem pode entrar e datas. Sugere 30 dias a partir de hoje (fuso do produto). */
export default async function NovoGrupo() {
  await exigirUsuario();
  const { t } = await textosDaRede();
  const hoje = diaLocal(new Date());

  return (
    <main>
      <LinkDeVoltar href="/app/grupos">← {t.grupos.voltar}</LinkDeVoltar>
      <Cabecalho titulo={t.grupos.novoTitulo} />
      <FormularioDoGrupo inicio={hoje} fim={diaSomandoDias(hoje, DIAS_PADRAO_DO_DESAFIO - 1)} />
    </main>
  );
}
