import { AjusteDaTela } from "@/components/rede/ajuste-da-tela";
import { AvisoDeOffline } from "@/components/rede/aviso-de-offline";
import { BottomNav } from "@/components/rede/bottom-nav";
import { ProvedorDaRede } from "@/components/rede/provedor";
import { PortaoDeAceite } from "@/components/portao-de-aceite";

import { aceitarAtualizacao } from "../acoes-de-aceite";
import { exigirPerfil, exigirUsuario } from "@/lib/auth/session";
import { langDe } from "@/lib/domain/idioma";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { O_QUE_MUDOU, O_QUE_NAO_MUDA, VERSAO_DOS_DOCUMENTOS } from "@/lib/legal/documentos";
import { oQueMudouNoIdioma } from "@/lib/legal/por-idioma";
import { aceiteEstaEmDia } from "@/lib/queries/aceite";
import { minhasNovidades } from "@/lib/queries/novidades";

/**
 * Moldura do app da rede (celular, mobile-first).
 *
 * A autorização de verdade mora aqui: `exigirPerfil()` confere a linha em
 * `perfis`. O portão de re-aceite também — é o único lugar por onde toda tela
 * passa; numa página seria contornável por uma URL digitada. `/termos` e
 * `/privacidade` ficam fora deste grupo: ler o que se aceita não depende de
 * aceitar.
 */
export default async function LayoutDaRede({ children }: Readonly<{ children: React.ReactNode }>) {
  // O perfil e o portão dos termos não dependem um do outro — só do id, que
  // sai do token sem ida ao banco. Juntos, são uma viagem ao banco, não duas.
  const usuario = await exigirUsuario();
  const [perfil, emDia, { idioma, t }, novidades] = await Promise.all([
    exigirPerfil(),
    aceiteEstaEmDia(usuario.id),
    textosDaRede(),
    minhasNovidades(),
  ]);

  if (!emDia) {
    const traducao = oQueMudouNoIdioma(idioma);
    return (
      <div lang={langDe(idioma)} className="min-h-dvh bg-canvas">
        <PortaoDeAceite
          versao={VERSAO_DOS_DOCUMENTOS}
          oQueMudou={traducao?.oQueMudou ?? O_QUE_MUDOU}
          oQueNaoMuda={traducao?.oQueNaoMuda ?? O_QUE_NAO_MUDA}
          aoAceitar={aceitarAtualizacao}
          textos={t.portao}
        />
      </div>
    );
  }

  return (
    <ProvedorDaRede idioma={idioma} textos={t}>
      <div lang={langDe(idioma)} className="min-h-dvh bg-canvas">
        <AjusteDaTela />
        <AvisoDeOffline />
        {/* 80px embaixo: a barra do menu (56) e folga (24); o feed em tela cheia tem a moldura dele.
            Em cima, a altura da barra de status: instalado na tela inicial o app roda
            em tela cheia (`black-translucent` + `viewport-fit=cover`, app/layout.tsx), e
            sem isto o título de cada tela ficava embaixo do relógio do iPhone. */}
        <div className="mx-auto min-h-dvh max-w-[480px] px-4 pt-[calc(16px+env(safe-area-inset-top))] pb-[calc(80px+env(safe-area-inset-bottom))]">
          {children}
        </div>
        <BottomNav usuario={perfil.usuario} novidades={{ grupos: novidades.totalGrupos, perfil: novidades.seguidores }} />
      </div>
    </ProvedorDaRede>
  );
}
