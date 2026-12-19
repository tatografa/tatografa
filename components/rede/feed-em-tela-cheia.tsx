import { ChevronRight, ChevronUp, Search, Users } from "lucide-react";
import Link from "next/link";

import { Avatar } from "@/components/avatar";
import { iniciaisDe } from "@/lib/domain/nome";
import { resumoDasSeries, totalDeSeries } from "@/lib/domain/publicacao";
import type { Formatos } from "@/lib/i18n/formatos";
import type { TextosDaRede } from "@/lib/i18n/rede";
import { plural, preencher } from "@/lib/i18n/texto";
import type { LinhaDoPlacar } from "@/lib/queries/grupos";
import type { CartaoDaPublicacao as Dados } from "@/lib/queries/rede";
import { cn } from "@/lib/utils";

import { AcoesDaPublicacao } from "./acoes-da-publicacao";
import { AvisoDePontos } from "./aviso-de-pontos";
import { BotaoCurtir } from "./botao-curtir";
import { BotaoSeguir } from "./botao-seguir";
import { CarrosselDoTreino, type PaginaDoCarrossel } from "./carrossel-do-treino";
import { BotaoDosComentarios } from "./comentarios";
import { FotoDoFeed } from "./foto-do-feed";
import { PlacarDoDesafio } from "./placar-do-desafio";
import { VideoDoFeed } from "./video-do-feed";

export type AbaDoFeed = "paraVoce" | "seguindo";

/** Quantos exercícios o cartão gerado (sem foto) mostra. Com foto, a ficha é a 2ª página do carrossel. */
const EXERCICIOS_SEM_FOTO = 6;

/**
 * O feed em tela cheia, no estilo do TikTok (pedido do Otávio, 17/12): cada
 * registro ocupa a tela e o próximo vem arrastando para cima. A rolagem é do
 * próprio feed, com encaixe por publicação (`snap-mandatory`), e não da janela:
 * a moldura fica presa entre o topo e a barra de baixo, e no computador vira
 * uma coluna de até 480px no centro.
 *
 * Componente servidor. Cliente só o que reage ao toque: curtir, comentar,
 * seguir, o vídeo (que toca sozinho só quando está na tela) e o carrossel.
 *
 * **Foto ou vídeo com treino vira carrossel** (18/12): a capa é a mídia limpa,
 * com o nome do treino numa linha que leva à ficha, e a segunda página é a
 * ficha série a série. O treino é desenhado pela tela, não gravado na imagem:
 * assim ele se traduz, o leitor de tela lê e uma edição aparece na hora. Quem
 * posta sem foto ganha um cartão gerado com o treino em letra grande.
 *
 * `data-tela-cheia` pinta o fundo da página de escuro enquanto o feed está na
 * tela (`globals.css`): o iOS tinge a faixa atrás do relógio com a cor de
 * fundo da página, e o cinza-claro do app virava uma névoa branca no topo.
 */
export function FeedEmTelaCheia({
  publicacoes,
  aba,
  pontosRecentes,
  placares,
  t,
  f,
}: {
  publicacoes: Dados[];
  /** Os rankings dos desafios em que as publicações entraram (`placaresDosGrupos`). */
  placares: Map<string, LinhaDoPlacar[]>;
  aba: AbaDoFeed;
  /** Quanto a publicação que acabou de sair rendeu (`/app?pontos=N`). */
  pontosRecentes: number | null;
  t: TextosDaRede;
  f: Formatos;
}) {
  return (
    <main data-tela-cheia className="fixed inset-x-0 top-0 bottom-[calc(56px+env(safe-area-inset-bottom)-var(--folga-ios,0px))] mx-auto w-full max-w-[480px] bg-dark-bg text-dark-text">
      <h1 className="sr-only">{t.feed.titulo}</h1>
      {pontosRecentes !== null ? <AvisoDePontos n={pontosRecentes} /> : null}
      <div
        tabIndex={0}
        aria-label={t.feed.lista}
        className="h-full snap-y snap-mandatory overflow-y-auto overscroll-y-contain [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
      >
        {publicacoes.map((p, i) => (
          <TelaDaPublicacao key={p.id} p={p} placares={placares} t={t} f={f} prioridade={i < 2} />
        ))}
        <FimDoFeed aba={aba} vazio={!publicacoes.length} t={t} />
      </div>

      {/* As abas e a lupa ficam paradas por cima: a rolagem passa por baixo delas. */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-linear-to-b from-dark-bg/70 to-transparent pt-[calc(6px+env(safe-area-inset-top))] pb-6">
        <div className="relative flex min-h-11 items-center justify-center">
          <nav aria-label={t.feed.abas} className="pointer-events-auto flex gap-5">
            {(["seguindo", "paraVoce"] as const).map((a) => (
              <Link
                key={a}
                href={a === "paraVoce" ? "/app" : "/app?aba=seguindo"}
                aria-current={a === aba ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center border-b-2 text-[15px] font-bold drop-shadow transition",
                  a === aba ? "border-dark-text text-dark-text" : "border-transparent text-dark-text/65 hover:text-dark-text",
                )}
              >
                {a === "paraVoce" ? t.feed.paraVoce : t.feed.seguindo}
              </Link>
            ))}
          </nav>
          <Link
            href="/app/explorar"
            aria-label={t.nav.explorar}
            className="pointer-events-auto absolute right-2 flex size-11 items-center justify-center rounded-full text-dark-text drop-shadow"
          >
            <Search aria-hidden size={22} strokeWidth={2.4} />
          </Link>
        </div>
      </header>
    </main>
  );
}

function TelaDaPublicacao({
  p,
  placares,
  t,
  f,
  prioridade,
}: {
  p: Dados;
  placares: Map<string, LinhaDoPlacar[]>;
  t: TextosDaRede;
  f: Formatos;
  prioridade: boolean;
}) {
  const series = totalDeSeries(p.exercicios);
  const meta = [
    p.duracaoMin ? f.duracao(p.duracaoMin) : null,
    p.exercicios.length ? plural(p.exercicios.length, t.publicacao.exercicios) : null,
    series ? plural(series, t.publicacao.series) : null,
  ].filter(Boolean);
  const pontos = p.pontos ? (
    <span className="mt-0.5 shrink-0 rounded-pill bg-brand px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.04em]">
      {preencher(t.publicacao.rendeu, { n: p.pontos })}
    </span>
  ) : null;

  // Quem postou, os grupos e a legenda: embaixo, à esquerda do trilho.
  const rodape = (resumo: React.ReactNode) => (
    <div className="absolute inset-x-0 bottom-0 z-10 space-y-2 pr-[76px] pb-4 pl-4">
      <GruposDoRegistro grupos={p.grupos} t={t} />
      <p className="text-[14px] drop-shadow">
        <Link href={`/app/u/${p.autor.usuario}`} className="font-bold">
          {p.autor.nome}
        </Link>
        <span className="text-dark-text/75"> · {f.quando(p.criadaEm)}</span>
      </p>
      {resumo}
      {p.legenda ? <p className="line-clamp-2 text-[14px] leading-snug whitespace-pre-line drop-shadow">{p.legenda}</p> : null}
    </div>
  );

  // Sombra embaixo: o texto branco precisa de contraste sobre qualquer foto.
  const sombra = (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-dark-bg/85 via-dark-bg/35 to-transparent" />
  );

  const midia = p.fotoUrl ? (
    p.video ? (
      <div className="absolute inset-0 bg-dark-bg">
        <VideoDoFeed src={p.fotoUrl} />
      </div>
    ) : (
      // Foto em pé preenche a tela; deitada vai inteira, por cima de uma cópia
      // desfocada que preenche as bordas (`FotoDoFeed`).
      <div className="absolute inset-0 bg-dark-bg">
        <FotoDoFeed src={p.fotoUrl} prioridade={prioridade} />
      </div>
    )
  ) : null;

  const temFicha = Boolean(midia && p.exercicios.length);
  const grupoDoPlacar = p.grupos.find((g) => placares.get(g.id)?.length);

  // A primeira página: a mídia limpa, ou o cartão gerado quando não há foto.
  let capa: React.ReactNode;
  if (midia) {
    // O resumo do treino numa linha. Com ficha, ele é o botão que leva a ela
    // (`data-ir-pagina`, o clique sobe até o carrossel).
    const linha = (
      <>
        {/* Os pontos vão na linha de baixo, em texto: a pílula ao lado do nome
            cortava o nome do treino na largura do celular. */}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-extrabold tracking-[-0.01em]">{p.titulo}</span>
          <span className="block truncate text-[12.5px] text-dark-text/75">
            {meta.join(" · ")}
            {p.pontos ? (
              <span className="font-bold text-brand-on-dark">
                {meta.length ? " · " : ""}
                {preencher(t.publicacao.rendeu, { n: p.pontos })}
              </span>
            ) : null}
          </span>
        </span>
      </>
    );
    capa = (
      <>
        {midia}
        {sombra}
        {rodape(
          temFicha ? (
            <button
              type="button"
              data-ir-pagina="1"
              className="flex w-full items-center gap-3 rounded-[14px] bg-dark-bg/55 px-3 py-2 text-left backdrop-blur-md"
            >
              {linha}
              <span className="flex shrink-0 items-center gap-0.5 text-[13px] font-semibold">
                {t.feed.verFicha}
                <ChevronRight aria-hidden size={16} strokeWidth={2.5} />
              </span>
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-[14px] bg-dark-bg/55 px-3 py-2 backdrop-blur-md">{linha}</div>
          ),
        )}
      </>
    );
  } else {
    // Sem foto: o cartão gerado já é o treino, em letra grande.
    capa = (
      <>
        <div className="absolute inset-0 flex flex-col justify-center bg-radial-[at_20%_10%] from-brand-on-dark via-brand to-dark-bg px-5 pt-[calc(64px+env(safe-area-inset-top))] pr-[84px] pb-[150px]">
          <span className="text-[13px] font-semibold text-dark-text/80">{t.feed.semFoto}</span>
          <span className="mt-1 text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] break-words">{p.titulo}</span>
          {meta.length || p.pontos ? (
            <span className="mt-2 text-[14px] text-dark-text/85">
              {[...meta, p.pontos ? preencher(t.publicacao.rendeu, { n: p.pontos }) : null].filter(Boolean).join(" · ")}
            </span>
          ) : null}
          <ListaDeExercicios p={p} t={t} f={f} max={EXERCICIOS_SEM_FOTO} grande />
        </div>
        {rodape(null)}
      </>
    );
  }

  // As páginas seguintes: a ficha (foto ou vídeo com exercícios) e o placar
  // do desafio (registro feito num grupo de que quem olha é membro).
  const paginas: PaginaDoCarrossel[] = [{ rotulo: t.feed.paginaMidia, conteudo: capa }];
  if (temFicha) {
    paginas.push({ rotulo: t.feed.paginaFicha, conteudo: <FichaDoTreino p={p} t={t} f={f} meta={meta} pontos={pontos} /> });
  }
  if (grupoDoPlacar) {
    paginas.push({
      rotulo: t.feed.paginaPlacar,
      conteudo: (
        <PlacarDoDesafio autorId={p.autor.id} grupo={grupoDoPlacar} linhas={placares.get(grupoDoPlacar.id) ?? []} t={t} f={f} />
      ),
    });
  }
  const conteudo = paginas.length > 1 ? <CarrosselDoTreino paginas={paginas} /> : capa;

  return (
    <article aria-label={`${p.autor.nome}: ${p.titulo}`} className="relative h-full snap-start snap-always overflow-hidden">
      {conteudo}

      {/* O trilho da direita: quem postou (e seguir), curtir e comentar. Fica
          parado por cima das duas páginas do carrossel. */}
      <div className="absolute right-2 bottom-4 z-10 flex flex-col items-center gap-3">
        <div className="relative mb-4">
          <Link href={`/app/u/${p.autor.usuario}`} aria-label={preencher(t.feed.perfilDe, { nome: p.autor.nome })} className="block">
            <Avatar
              foto={p.autor.foto}
              iniciais={iniciaisDe(p.autor.nome)}
              className="size-12 bg-brand-soft text-[14px] font-bold text-brand ring-2 ring-dark-text"
            />
          </Link>
          {!p.minha ? (
            <div className="absolute -bottom-[22px] left-1/2 -translate-x-1/2">
              <BotaoSeguir perfilId={p.autor.id} sigo={p.sigoAutor} mais nome={p.autor.usuario} />
            </div>
          ) : null}
        </div>
        <BotaoCurtir publicacaoId={p.id} curtiEu={p.curtiEu} curtidas={p.curtidas} trilho />
        <BotaoDosComentarios publicacaoId={p.id} total={p.comentarios} trilho />
        {/* Editar e excluir moram aqui desde que a página da publicação saiu (18/12). */}
        {p.minha ? <AcoesDaPublicacao publicacaoId={p.id} escuro /> : null}
      </div>
    </article>
  );
}

/**
 * Os grupos em que o registro entrou, numa pílula só. Com um grupo, a pílula
 * é o link para ele. Com mais, mostra o primeiro e "+N", e o toque abre a
 * lista por cima (`<details>`: sem JavaScript, Esc e o leitor de tela de
 * graça) — duas ou três pílulas empilhadas cobriam a foto (18/12).
 */
function GruposDoRegistro({ grupos, t }: { grupos: Dados["grupos"]; t: TextosDaRede }) {
  if (!grupos.length) return null;
  const pilula =
    "inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-pill bg-dark-bg/55 px-2.5 text-[12.5px] font-semibold text-dark-text backdrop-blur-sm";
  if (grupos.length === 1) {
    const [g] = grupos;
    return (
      <Link href={`/app/grupos/${g.id}`} aria-label={preencher(t.publicacao.noGrupo, { nome: g.nome })} className={pilula}>
        <Users aria-hidden size={14} className="shrink-0" />
        <span className="truncate">{g.nome}</span>
      </Link>
    );
  }
  return (
    <details className="group relative w-fit max-w-full">
      <summary className={cn(pilula, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
        <Users aria-hidden size={14} className="shrink-0" />
        <span className="sr-only">{plural(grupos.length, t.feed.emGrupos)}:</span>
        <span className="max-w-[160px] truncate">{grupos[0].nome}</span>
        <span className="rounded-pill bg-dark-text/15 px-1.5 tabular-nums">+{grupos.length - 1}</span>
        <ChevronUp aria-hidden size={14} className="shrink-0 transition group-open:rotate-180" />
      </summary>
      <ul className="absolute bottom-full left-0 z-20 mb-2 w-max max-w-[260px] rounded-[14px] bg-dark-elev p-1 shadow-menu">
        {grupos.map((g) => (
          <li key={g.id}>
            <Link
              href={`/app/grupos/${g.id}`}
              className="flex min-h-11 items-center gap-2 rounded-[10px] px-3 text-[14px] font-semibold text-dark-text hover:bg-dark-text/10"
            >
              <Users aria-hidden size={15} className="shrink-0 text-dark-muted" />
              <span className="truncate">{g.nome}</span>
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * A segunda página do carrossel: o treino série a série. A foto continua ali
 * atrás, desfocada e escura, para a ficha não parecer outra publicação. Se o
 * treino for longo, a ficha rola por dentro; no fim dela, o arrasto segue
 * para a publicação seguinte.
 */
function FichaDoTreino({
  p,
  t,
  f,
  meta,
  pontos,
}: {
  p: Dados;
  t: TextosDaRede;
  f: Formatos;
  meta: (string | null)[];
  pontos: React.ReactNode;
}) {
  return (
    <div className="absolute inset-0 bg-dark-bg">
      {p.fotoUrl && !p.video ? (
        // eslint-disable-next-line @next/next/no-img-element -- URL assinada de bucket privado
        <img src={p.fotoUrl} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-25 blur-2xl" loading="lazy" />
      ) : null}
      <div className="relative h-full overflow-y-auto pt-[calc(84px+env(safe-area-inset-top))] pr-[76px] pb-6 pl-4 [scrollbar-width:none]">
        <p className="text-[13px] font-semibold text-dark-text/70">{t.feed.ficha}</p>
        <div className="mt-1 flex items-start gap-2">
          <h3 className="min-w-0 text-[24px] leading-tight font-extrabold tracking-[-0.02em] break-words">{p.titulo}</h3>
          {pontos}
        </div>
        {meta.length ? <p className="mt-1 text-[13px] text-dark-text/75">{meta.join(" · ")}</p> : null}

        <ol className="mt-5 space-y-2">
          {p.exercicios.map((e, i) => (
            <li key={i} className="rounded-[14px] bg-dark-text/[0.07] px-3 py-2.5">
              <p className="text-[14.5px] font-semibold">{e.nome}</p>
              {e.series.length ? (
                <ol className="mt-1.5 flex flex-wrap gap-1.5">
                  {e.series.map((s, j) => (
                    <li key={j} className="rounded-[8px] bg-dark-text/10 px-2 py-0.5 text-[13px] tabular-nums">
                      <span className="sr-only">
                        {t.publicacao.serie} {j + 1}:{" "}
                      </span>
                      {[s.cargaKg != null ? f.carga(s.cargaKg) : null, s.repeticoes != null ? `${s.repeticoes} ${t.publicacao.reps}` : null]
                        .filter(Boolean)
                        .join(" × ") || "—"}
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Os exercícios com a série mais pesada de cada um: "Supino reto · 85 kg × 6". */
function ListaDeExercicios({
  p,
  t,
  f,
  max,
  grande = false,
}: {
  p: Dados;
  t: TextosDaRede;
  f: Formatos;
  max: number;
  grande?: boolean;
}) {
  if (!p.exercicios.length) return null;
  const lista = p.exercicios.slice(0, max);
  const resto = p.exercicios.length - lista.length;
  return (
    <span className={cn("block", grande ? "mt-6 text-[15px]" : "mt-1.5 text-[13px]")}>
      {lista.map((e, i) => {
        const r = resumoDasSeries(e.series);
        const carga =
          r.maiorCarga != null ? `${f.carga(r.maiorCarga)}${r.repsDaMaior != null ? ` × ${r.repsDaMaior}` : ""}` : null;
        return (
          <span
            key={i}
            className={cn(
              "flex items-baseline justify-between gap-3 border-t border-dark-text/15",
              grande ? "py-2" : "py-1",
            )}
          >
            <span className="min-w-0 truncate font-semibold">{e.nome}</span>
            <span className="shrink-0 text-dark-text/80 tabular-nums">
              {carga ?? (r.series ? plural(r.series, t.publicacao.series) : "")}
            </span>
          </span>
        );
      })}
      {resto > 0 ? (
        <span className="block border-t border-dark-text/15 pt-1 text-dark-text/75">+{plural(resto, t.publicacao.exercicios)}</span>
      ) : null}
    </span>
  );
}

/** A última tela: acabou o que havia, e para onde ir achar mais. */
function FimDoFeed({ aba, vazio, t }: { aba: AbaDoFeed; vazio: boolean; t: TextosDaRede }) {
  const seguindoVazio = vazio && aba === "seguindo";
  return (
    <section className="flex h-full snap-start snap-always flex-col items-center justify-center px-8 text-center">
      <p className="text-[22px] font-extrabold tracking-[-0.01em]">{seguindoVazio ? t.feed.seguindoVazio : t.feed.fimDoFeed}</p>
      <p className="mt-2 max-w-[32ch] text-[15px] text-dark-text/75">
        {seguindoVazio ? t.feed.seguindoVazioApoio : t.feed.fimApoio}
      </p>
      <div className="mt-6 flex w-full max-w-[280px] flex-col gap-3">
        <Link
          href="/app/explorar"
          className="flex min-h-12 items-center justify-center rounded-pill bg-dark-text px-5 text-[15px] font-bold text-dark-bg"
        >
          {t.feed.encontrarPessoas}
        </Link>
        <Link
          href="/app/grupos"
          className="flex min-h-12 items-center justify-center rounded-pill border border-dark-border-2 px-5 text-[15px] font-bold text-dark-text"
        >
          {t.feed.verGrupos}
        </Link>
      </div>
    </section>
  );
}
