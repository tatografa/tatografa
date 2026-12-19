import { Lock, Pencil, Plus, Users } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { FotoDoGrupo } from "@/components/rede/foto-do-grupo";
import { MarcarComoVisto } from "@/components/rede/marcar-como-visto";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { SituacaoDoDesafio } from "@/components/rede/situacao-do-desafio";
import { Card, classesDeBotao } from "@/components/ui";
import { getSiteOrigin } from "@/lib/auth/site-url";
import { exigirUsuario } from "@/lib/auth/session";
import { aceitaRegistro, linkDoConvite, posicoesDoRanking } from "@/lib/domain/grupo";
import { pareceUuid } from "@/lib/domain/id";
import { iniciaisDe } from "@/lib/domain/nome";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { plural, preencher } from "@/lib/i18n/texto";
import { lerGrupo, resumoDoGrupo } from "@/lib/queries/grupos";
import { minhasNovidades } from "@/lib/queries/novidades";
import { lerPublicacoes } from "@/lib/queries/rede";
import { cn } from "@/lib/utils";

import { BotaoDeEntrar, PedidosParaEntrar } from "../entrada";
import { ConvidarParaOGrupo, MembrosDoGrupo, SairOuApagar, ZerarPlacar } from "./controles";

/**
 * Um desafio: o ranking (o motivo de abrir a tela), o convite, os registros
 * feitos no grupo e os membros; para o dono, os pedidos para entrar e "Editar".
 * Quem não é membro (chegou pela busca) vê só o resumo — foto, nome, datas,
 * quantos membros, quem criou — e o botão de entrar ou pedir (0063): o RLS não
 * devolve ranking, membros nem registros a quem não está no grupo.
 */
export default async function GrupoPagina({ params }: PageProps<"/app/grupos/[id]">) {
  const eu = await exigirUsuario();
  const { id } = await params;
  if (!pareceUuid(id)) notFound();
  const [{ t, f }, grupo, registros, origem, novidades] = await Promise.all([
    textosDaRede(),
    lerGrupo(id, eu.id),
    lerPublicacoes({ grupo: id }, eu.id),
    getSiteOrigin(),
    minhasNovidades(),
  ]);
  if (!grupo) {
    const resumo = await resumoDoGrupo(id);
    if (!resumo) notFound();
    return (
      <main className="space-y-5">
        <LinkDeVoltar href="/app/grupos">← {t.grupos.voltar}</LinkDeVoltar>
        <Card className="space-y-4 p-5">
          <FotoDoGrupo foto={resumo.foto} className="size-20" />
          <div>
            <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">{resumo.nome}</h1>
            <SituacaoDoDesafio inicio={resumo.inicio} fim={resumo.fim} t={t} f={f} className="mt-1" />
            <p className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-3">
              {resumo.privado ? <Lock aria-hidden size={14} /> : <Users aria-hidden size={14} />}
              {resumo.privado ? t.grupos.fechado : t.grupos.aberto} · {plural(resumo.membros, t.grupos.membros)}
            </p>
          </div>
          <p className="text-[14px] leading-relaxed text-ink-2">
            {preencher(resumo.privado ? t.grupos.previaFechado : t.grupos.previaAberto, { dono: resumo.dono })}
          </p>
          <BotaoDeEntrar grupoId={resumo.id} privado={resumo.privado} souMembro={resumo.souMembro} pedi={resumo.pedi} block />
        </Card>
      </main>
    );
  }
  const posicoes = posicoesDoRanking(grupo.ranking.map((r) => r.pontos));

  const aberto = aceitaRegistro(grupo.fim);

  return (
    <main className="space-y-5">
      {/* Abriu o grupo: o que era novo deixa de ser (os pedidos continuam até a resposta). */}
      {novidades.grupos[grupo.id] ? <MarcarComoVisto alvo={{ grupo: grupo.id }} /> : null}
      <div>
        <LinkDeVoltar href="/app/grupos">← {t.grupos.voltar}</LinkDeVoltar>
        <div className="mt-2 flex items-start gap-4">
          <FotoDoGrupo foto={grupo.foto} className="size-[72px]" />
          <div className="min-w-0 flex-1">
            <h1 className="text-[24px] leading-tight font-extrabold tracking-[-0.02em] text-ink">{grupo.nome}</h1>
            <SituacaoDoDesafio inicio={grupo.inicio} fim={grupo.fim} t={t} f={f} className="mt-1" />
            <p className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-3">
              {grupo.privado ? <Lock aria-hidden size={14} /> : <Users aria-hidden size={15} />}
              {grupo.privado ? t.grupos.fechado : t.grupos.aberto} · {plural(grupo.membros, t.grupos.membros)}
            </p>
          </div>
        </div>
        {grupo.souDono ? (
          <Link
            href={`/app/grupos/${grupo.id}/editar`}
            className={classesDeBotao({ variant: "secondary", block: true, className: "mt-4" })}
          >
            <Pencil aria-hidden size={16} /> {t.grupos.editar}
          </Link>
        ) : null}
        {aberto ? (
          <Link href={`/app/publicar?grupo=${grupo.id}`} className={classesDeBotao({ block: true, className: "mt-4" })}>
            <Plus aria-hidden size={18} /> {t.grupos.registrarAqui}
          </Link>
        ) : null}
      </div>

      {grupo.souDono ? <PedidosParaEntrar grupoId={grupo.id} pedidos={grupo.pedidos} /> : null}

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
        {grupo.placarZeradoEm ? (
          <p className="mt-2 text-[12.5px] leading-relaxed font-semibold text-ink-2">
            {preencher(t.grupos.placarZerado, { quando: f.quando(grupo.placarZeradoEm) })}
          </p>
        ) : null}
        <p className="mt-2 text-[12.5px] leading-relaxed text-ink-3">{t.grupos.rankingApoio}</p>
        {grupo.souDono ? (
          <div className="mt-1">
            <ZerarPlacar grupoId={grupo.id} />
          </div>
        ) : null}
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
