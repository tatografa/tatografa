import { Plus, Users } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { SituacaoDoDesafio } from "@/components/rede/situacao-do-desafio";
import { Card, classesDeBotao } from "@/components/ui";
import { getSiteOrigin } from "@/lib/auth/site-url";
import { exigirUsuario } from "@/lib/auth/session";
import { aceitaRegistro, linkDoConvite, posicoesDoRanking } from "@/lib/domain/grupo";
import { pareceUuid } from "@/lib/domain/id";
import { iniciaisDe } from "@/lib/domain/nome";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { plural } from "@/lib/i18n/texto";
import { lerGrupo } from "@/lib/queries/grupos";
import { lerPublicacoes } from "@/lib/queries/rede";
import { cn } from "@/lib/utils";

import { ConvidarParaOGrupo, MembrosDoGrupo, SairOuApagar } from "./controles";

/**
 * Um desafio: o ranking (o motivo de abrir a tela), o convite, os registros
 * feitos no grupo e os membros. Quem não é membro recebe 404 — o RLS não
 * devolve o grupo, e a tela não confirma nem que ele existe.
 */
export default async function GrupoPagina({ params }: PageProps<"/app/grupos/[id]">) {
  const eu = await exigirUsuario();
  const { id } = await params;
  if (!pareceUuid(id)) notFound();
  const [{ t, f }, grupo, registros, origem] = await Promise.all([
    textosDaRede(),
    lerGrupo(id, eu.id),
    lerPublicacoes({ grupo: id }, eu.id),
    getSiteOrigin(),
  ]);
  if (!grupo) notFound();
  const posicoes = posicoesDoRanking(grupo.ranking.map((r) => r.pontos));

  const aberto = aceitaRegistro(grupo.fim);

  return (
    <main className="space-y-5">
      <div>
        <LinkDeVoltar href="/app/grupos">← {t.grupos.voltar}</LinkDeVoltar>
        <h1 className="mt-1 text-[24px] font-extrabold tracking-[-0.02em] text-ink">{grupo.nome}</h1>
        <SituacaoDoDesafio inicio={grupo.inicio} fim={grupo.fim} t={t} f={f} className="mt-1" />
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-3">
          <Users aria-hidden size={15} /> {plural(grupo.membros, t.grupos.membros)}
        </p>
        {aberto ? (
          <Link href={`/app/publicar?grupo=${grupo.id}`} className={classesDeBotao({ block: true, className: "mt-4" })}>
            <Plus aria-hidden size={18} /> {t.grupos.registrarAqui}
          </Link>
        ) : null}
      </div>

      <section aria-labelledby="ranking">
        <h2 id="ranking" className="eyebrow mb-2 text-ink-4">
          {t.grupos.ranking}
        </h2>
        <Card className="p-0">
          <ol className="divide-y divide-border-soft">
            {grupo.ranking.map((r, i) => {
              const souEu = r.pessoa.id === eu.id;
              const posicao = posicoes[i];
              return (
                <li key={r.pessoa.id} className={cn("flex items-center gap-3 px-4 py-3", souEu && "bg-brand-tint")}>
                  <span
                    className={cn(
                      "w-6 shrink-0 text-center text-[15px] font-extrabold tabular-nums",
                      posicao === 1 && r.pontos > 0 ? "text-brand" : "text-ink-3",
                    )}
                  >
                    {posicao}
                  </span>
                  <Avatar
                    foto={r.pessoa.foto}
                    iniciais={iniciaisDe(r.pessoa.nome)}
                    className="size-9 bg-brand-soft text-[12px] font-bold text-brand"
                  />
                  <Link href={`/app/u/${r.pessoa.usuario}`} className="min-w-0 flex-1">
                    <span className="block truncate text-[14.5px] font-bold text-ink">
                      {r.pessoa.nome}
                      {souEu ? <span className="font-medium text-ink-3"> · {t.grupos.voce}</span> : null}
                    </span>
                    <span className="block text-[12.5px] text-ink-3">{plural(r.dias, t.grupos.dias)}</span>
                  </Link>
                  <span className="shrink-0 text-[15px] font-extrabold text-ink tabular-nums">
                    {plural(r.pontos, t.grupos.pts)}
                  </span>
                </li>
              );
            })}
          </ol>
        </Card>
        <p className="mt-2 text-[12.5px] leading-relaxed text-ink-3">{t.grupos.rankingApoio}</p>
      </section>

      <ConvidarParaOGrupo
        grupoId={grupo.id}
        nome={grupo.nome}
        link={linkDoConvite(origem, grupo.convite)}
        souDono={grupo.souDono}
      />

      <section aria-labelledby="registros">
        <h2 id="registros" className="eyebrow mb-2 text-ink-4">
          {t.grupos.registros}
        </h2>
        {registros.length ? (
          <div className="space-y-4">
            {registros.map((p, i) => (
              <CartaoDaPublicacao key={p.id} p={p} t={t} f={f} prioridade={i === 0} />
            ))}
          </div>
        ) : (
          <p className="rounded-card border border-dashed border-border px-4 py-8 text-center text-[14px] text-ink-3">
            {t.grupos.registrosVazio}
          </p>
        )}
      </section>

      <MembrosDoGrupo grupoId={grupo.id} membros={grupo.lista} meuId={eu.id} souDono={grupo.souDono} />

      <SairOuApagar grupoId={grupo.id} souDono={grupo.souDono} />
    </main>
  );
}
