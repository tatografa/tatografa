import { notFound } from "next/navigation";

import { Cabecalho } from "@/components/rede/cabecalho";
import { LinhaDePessoa } from "@/components/rede/linha-de-pessoa";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { MarcarComoVisto } from "@/components/rede/marcar-como-visto";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { preencher } from "@/lib/i18n/texto";
import { minhasNovidades } from "@/lib/queries/novidades";
import { idsQueSigo, lerConexoes, lerPerfil } from "@/lib/queries/rede";

/**
 * Quem segue alguém e quem esse alguém segue. Os dois números do perfil
 * levam para cá: número de seguidores que não abre a lista deixa a pergunta
 * "quem?" sem resposta, e é dela que se acha mais gente para seguir.
 * O endereço é `/app/u/<usuario>/seguidores` ou `/seguindo`; outro nome é 404.
 */
export default async function Conexoes({ params }: PageProps<"/app/u/[usuario]/[lista]">) {
  const eu = await exigirUsuario();
  const { t } = await textosDaRede();
  const { usuario, lista } = await params;
  if (lista !== "seguidores" && lista !== "seguindo") notFound();

  const perfil = await lerPerfil(decodeURIComponent(usuario), eu.id);
  if (!perfil) notFound();

  const [gente, sigo, novidades] = await Promise.all([
    lerConexoes(perfil.id, lista),
    idsQueSigo(eu.id),
    minhasNovidades(),
  ]);
  // A minha lista de seguidores aberta: os seguidores novos já foram vistos.
  const zerar = lista === "seguidores" && perfil.id === eu.id && novidades.seguidores > 0;
  const seguidos = new Set(sigo);
  const titulo = lista === "seguidores" ? t.perfil.listaSeguidores : t.perfil.listaSeguindo;
  const vazio = lista === "seguidores" ? t.perfil.semSeguidores : t.perfil.semSeguindo;

  return (
    <main>
      {zerar ? <MarcarComoVisto alvo="seguidores" /> : null}
      <LinkDeVoltar href={`/app/u/${perfil.usuario}`}>
        {preencher(t.perfil.voltarAoPerfil, { usuario: perfil.usuario })}
      </LinkDeVoltar>
      <Cabecalho titulo={titulo} />

      {gente.length ? (
        <ul className="divide-y divide-border-soft">
          {gente.map((p) =>
            p.id === eu.id ? (
              <LinhaDePessoa key={p.id} pessoa={p} rotulo={t.perfil.voce} />
            ) : (
              <LinhaDePessoa key={p.id} pessoa={p} sigo={seguidos.has(p.id)} />
            ),
          )}
        </ul>
      ) : (
        <p className="rounded-card border border-dashed border-border px-4 py-8 text-center text-[14px] text-ink-3">
          {preencher(vazio, { usuario: perfil.usuario })}
        </p>
      )}
    </main>
  );
}
