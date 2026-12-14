import { Users } from "lucide-react";
import Link from "next/link";

import { Avatar } from "@/components/avatar";
import { iniciaisDe } from "@/lib/domain/nome";
import { resumoDasSeries, totalDeSeries } from "@/lib/domain/publicacao";
import type { Formatos } from "@/lib/i18n/formatos";
import type { TextosDaRede } from "@/lib/i18n/rede";
import { plural, preencher } from "@/lib/i18n/texto";
import type { CartaoDaPublicacao as Dados } from "@/lib/queries/rede";

import { BotaoCurtir } from "./botao-curtir";
import { BotaoSeguir } from "./botao-seguir";
import { BotaoDosComentarios } from "./comentarios";

/** Quantos exercícios o cartão do feed mostra antes do "+N". O detalhe mostra todos. */
const EXERCICIOS_NO_CARTAO = 3;

/**
 * Uma publicação no feed, no perfil e no explorar. Componente servidor: só o
 * coração, o seguir e o botão dos comentários (que abre a folha da conversa)
 * são cliente.
 *
 * O que faz este feed ser diferente de qualquer outro está no meio do cartão:
 * **o treino**, exercício por exercício, com a série mais pesada. A foto é o
 * que pontua; o treino é o que se compara.
 */
export function CartaoDaPublicacao({
  p,
  t,
  f,
  completo = false,
  prioridade = false,
  mostrarSeguir = true,
}: {
  p: Dados;
  t: TextosDaRede;
  f: Formatos;
  /** Na página da publicação: todos os exercícios e todas as séries. */
  completo?: boolean;
  /**
   * O primeiro cartão da tela: a foto dele é a maior coisa acima da dobra, e
   * esperar o carregamento preguiçoso atrasa justamente o que se vê primeiro.
   * As outras continuam preguiçosas.
   */
  prioridade?: boolean;
  /**
   * O botão "Seguindo"/"+ Seguir" ao lado do autor. Sai no perfil da própria
   * pessoa, onde o cabeçalho já tem o botão e repetir em cada cartão é ruído.
   */
  mostrarSeguir?: boolean;
}) {
  const exercicios = completo ? p.exercicios : p.exercicios.slice(0, EXERCICIOS_NO_CARTAO);
  const resto = p.exercicios.length - exercicios.length;
  const series = totalDeSeries(p.exercicios);
  const meta = [
    p.duracaoMin ? f.duracao(p.duracaoMin) : null,
    p.exercicios.length ? plural(p.exercicios.length, t.publicacao.exercicios) : null,
    series ? plural(series, t.publicacao.series) : null,
  ].filter(Boolean);

  return (
    <article className="overflow-hidden rounded-card border border-border-soft bg-surface shadow-cartao">
      <header className="flex items-center gap-3 px-4 pt-4">
        <Link href={`/app/u/${p.autor.usuario}`} className="flex min-w-0 flex-1 items-center gap-3">
          <Avatar
            foto={p.autor.foto}
            iniciais={iniciaisDe(p.autor.nome)}
            className="size-10 bg-brand-soft text-[13px] font-bold text-brand"
          />
          <span className="min-w-0">
            <span className="block truncate text-[14.5px] font-bold text-ink">{p.autor.nome}</span>
            <span className="block truncate text-[12.5px] text-ink-3">
              @{p.autor.usuario} · {f.quando(p.criadaEm)}
            </span>
          </span>
        </Link>
        {mostrarSeguir && !p.minha ? (
          <BotaoSeguir perfilId={p.autor.id} sigo={p.sigoAutor} pilula nome={p.autor.usuario} />
        ) : null}
      </header>

      {/*
        Os desafios em que o registro entrou. O RLS de \`publicacao_grupos\` só
        devolve os grupos de que quem olha é membro: um amigo que não está no
        grupo vê o registro do perfil sem saber de que desafio ele também é.
      */}
      {p.grupos.length ? (
        <ul className="flex flex-wrap gap-1.5 px-4 pt-3">
          {p.grupos.map((g) => (
            <li key={g.id}>
              <Link
                href={`/app/grupos/${g.id}`}
                aria-label={preencher(t.publicacao.noGrupo, { nome: g.nome })}
                className="inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-pill bg-canvas-sunken px-2.5 text-[12.5px] font-semibold text-ink-2 hover:text-ink"
              >
                <Users aria-hidden size={14} className="shrink-0" />
                <span className="truncate">{g.nome}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      <Link href={`/app/p/${p.id}`} className="block px-4 pt-3 pb-3">
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 text-[17px] font-extrabold tracking-[-0.01em] text-ink">{p.titulo}</h2>
          {p.pontos ? (
            <span className="mt-0.5 shrink-0 rounded-pill bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.04em] text-brand">
              {preencher(t.publicacao.rendeu, { n: p.pontos })}
            </span>
          ) : null}
        </div>
        {meta.length ? <p className="mt-0.5 text-[13px] text-ink-3">{meta.join(" · ")}</p> : null}
      </Link>

      {p.fotoUrl && p.video ? (
        // O vídeo fica fora do link: os controles dele (tocar, som, tela
        // cheia) não podem virar um toque que abre a publicação. `#t=0.1` faz
        // o Safari do iPhone mostrar o primeiro quadro em vez de um retângulo
        // preto; `preload="metadata"` não baixa o vídeo inteiro só por rolar.
        <div className="bg-ink">
          <video
            src={`${p.fotoUrl}#t=0.1`}
            controls
            playsInline
            preload="metadata"
            className="aspect-[4/5] w-full object-contain"
          />
        </div>
      ) : p.fotoUrl ? (
        <Link href={`/app/p/${p.id}`} className="block bg-canvas-sunken">
          {/* eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado */}
          <img
            src={p.fotoUrl}
            alt=""
            className="aspect-[4/5] w-full object-cover"
            loading={prioridade ? "eager" : "lazy"}
            fetchPriority={prioridade ? "high" : "auto"}
            decoding="async"
          />
        </Link>
      ) : null}

      {exercicios.length ? (
        <ul className="divide-y divide-border-soft px-4 pt-1">
          {exercicios.map((e, i) => {
            const r = resumoDasSeries(e.series);
            return (
              <li key={i} className="py-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate text-[14px] font-semibold text-ink">{e.nome}</span>
                  <span className="shrink-0 text-[13px] text-ink-3 tabular-nums">
                    {[
                      r.series ? plural(r.series, t.publicacao.series) : null,
                      r.maiorCarga != null
                        ? `${f.carga(r.maiorCarga)}${r.repsDaMaior != null ? ` × ${r.repsDaMaior}` : ""}`
                        : null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </div>
                {completo && e.series.length ? (
                  <ol className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13px] text-ink-2 tabular-nums">
                    {e.series.map((s, j) => (
                      <li key={j} className="contents">
                        <span className="text-ink-4">
                          {t.publicacao.serie} {j + 1}
                        </span>
                        <span>
                          {[s.cargaKg != null ? f.carga(s.cargaKg) : null, s.repeticoes != null ? `${s.repeticoes} ${t.publicacao.reps}` : null]
                            .filter(Boolean)
                            .join(" × ") || "—"}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </li>
            );
          })}
          {resto > 0 ? (
            <li className="py-2.5">
              <Link href={`/app/p/${p.id}`} className="text-[13px] font-semibold text-ink-3 hover:text-ink">
                +{plural(resto, t.publicacao.exercicios)}
              </Link>
            </li>
          ) : null}
        </ul>
      ) : null}

      {p.legenda ? (
        <p className="px-4 pt-2 text-[14px] leading-relaxed whitespace-pre-line text-ink-2">{p.legenda}</p>
      ) : null}

      <footer className="flex items-center gap-4 px-4 pt-1 pb-2">
        <BotaoCurtir publicacaoId={p.id} curtiEu={p.curtiEu} curtidas={p.curtidas} />
        <BotaoDosComentarios publicacaoId={p.id} total={p.comentarios} />
      </footer>
    </article>
  );
}
