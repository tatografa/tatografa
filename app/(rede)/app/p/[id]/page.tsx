import { notFound } from "next/navigation";

import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { exigirUsuario } from "@/lib/auth/session";
import { pareceUuid } from "@/lib/domain/id";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { preencher } from "@/lib/i18n/texto";
import { lerComentarios, lerPublicacoes } from "@/lib/queries/rede";

import { ApagarPublicacao } from "./apagar";
import { Comentarios } from "./comentarios";

/**
 * Uma publicação inteira: todos os exercícios e séries, e a conversa. Logo
 * depois de publicar, `?pontos=` diz quanto ela rendeu — é o momento em que a
 * pessoa olha para isso.
 */
export default async function Publicacao({ params, searchParams }: PageProps<"/app/p/[id]">) {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const { id } = await params;
  if (!pareceUuid(id)) notFound();

  const [[p], comentarios] = await Promise.all([lerPublicacoes({ id }, eu.id, { limite: 1 }), lerComentarios(id)]);
  if (!p) notFound();

  const recemPublicada = (await searchParams).pontos;
  const pontos = typeof recemPublicada === "string" ? Number(recemPublicada) : null;
  const meu = p.autor.id === eu.id;

  return (
    <main className="space-y-4">
      <LinkDeVoltar href="/app">← {t.publicacao.voltar}</LinkDeVoltar>

      {meu && pontos !== null && Number.isFinite(pontos) ? (
        <p role="status" className="rounded-card bg-success-soft px-4 py-3 text-[14px] font-semibold text-success-dark">
          {pontos > 0 ? preencher(t.publicacao.pontosGanhos, { n: pontos }) : t.publicacao.pontosNaoNesse}
        </p>
      ) : null}

      <CartaoDaPublicacao p={p} t={t} f={f} completo prioridade />

      <Comentarios
        publicacaoId={p.id}
        meuId={eu.id}
        donoDaPublicacao={meu}
        comentarios={comentarios.map((c) => ({ ...c, quando: f.quando(c.criadoEm) }))}
      />

      {meu ? <ApagarPublicacao publicacaoId={p.id} /> : null}
    </main>
  );
}
