import { NaoEncontrado } from "@/components/nao-encontrado";
import { textosDaRede } from "@/lib/i18n/rede-servidor";

export default async function NaoEncontradoNaRede() {
  const { t } = await textosDaRede();
  return (
    <NaoEncontrado
      titulo={t.naoEncontrado.titulo}
      texto={t.naoEncontrado.apoio}
      destino="/app"
      rotuloDoDestino={t.naoEncontrado.voltar}
    />
  );
}
