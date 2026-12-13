import { BotaoSair } from "@/components/botao-sair";
import { EscolhaDeIdioma } from "@/components/escolha-de-idioma";
import { Cabecalho } from "@/components/rede/cabecalho";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { Card } from "@/components/ui";
import { exigirPerfil } from "@/lib/auth/session";
import { iniciaisDe } from "@/lib/domain/nome";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { urlAssinada } from "@/lib/queries/avatar";

import { ContaPrivada, FormularioDoPerfil, TrocaDeFoto } from "./formulario";

export default async function EditarPerfil() {
  const eu = await exigirPerfil();
  const { idioma, t } = await textosDaRede();
  const foto = await urlAssinada("avatares", eu.avatar_path);

  return (
    <main className="space-y-4">
      <LinkDeVoltar href={`/app/u/${eu.usuario}`}>← {t.nav.perfil}</LinkDeVoltar>
      <Cabecalho titulo={t.editar.titulo} />

      <Card className="space-y-5">
        <TrocaDeFoto foto={foto} iniciais={iniciaisDe(eu.nome)} />
        <FormularioDoPerfil nome={eu.nome} usuario={eu.usuario} bio={eu.bio ?? ""} />
      </Card>

      <Card className="space-y-3">
        <h2 className="eyebrow text-ink-3">{t.editar.privacidade}</h2>
        <ContaPrivada privado={eu.privado} />
      </Card>

      <Card className="space-y-2">
        <h2 className="eyebrow text-ink-3">{t.editar.idioma}</h2>
        <EscolhaDeIdioma idioma={idioma} rotulo={t.editar.idioma} caminho="/app/perfil/editar" />
      </Card>

      <Card className="space-y-3">
        <h2 className="eyebrow text-ink-3">{t.editar.conta}</h2>
        <p className="text-[13px] leading-relaxed text-ink-3">{t.editar.excluir}</p>
        <BotaoSair size="md" block rotulo={t.editar.sair} rotuloSaindo={t.editar.saindo} />
      </Card>
    </main>
  );
}
