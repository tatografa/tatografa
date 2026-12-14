import { Lock, Plug, Settings } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { BotaoSeguir } from "@/components/rede/botao-seguir";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { SeloDeNovidade } from "@/components/rede/selo-de-novidade";
import { classesDeBotao } from "@/components/ui";
import { exigirUsuario } from "@/lib/auth/session";
import { iniciaisDe } from "@/lib/domain/nome";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { forma, plural, preencher } from "@/lib/i18n/texto";
import { minhasNovidades } from "@/lib/queries/novidades";
import { lerPerfil, lerPublicacoes } from "@/lib/queries/rede";

/**
 * O perfil de alguém — ou o meu, que é para onde "Perfil" leva. O meu troca o
 * "Seguir" por "Editar perfil" e "Relógio e apps"; o resto é a mesma tela,
 * porque é assim que os outros me veem.
 */
export default async function PerfilPublico({ params }: PageProps<"/app/u/[usuario]">) {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const { usuario } = await params;
  const alvo = decodeURIComponent(usuario);
  // Cabeçalho e publicações ao mesmo tempo: as publicações filtram pelo @ na
  // própria consulta e não esperam o id do dono.
  const [perfil, publicacoes, novidades] = await Promise.all([
    lerPerfil(alvo, eu.id),
    lerPublicacoes({ usuario: alvo }, eu.id),
    minhasNovidades(),
  ]);
  if (!perfil) notFound();

  const meu = perfil.id === eu.id;
  // No perfil dos outros, só o que foi registrado no perfil: o registro feito
  // só num grupo é do grupo, mesmo quando quem olha está nele. No meu, tudo —
  // é o meu diário, e o selo diz onde cada registro entrou.
  const registros = meu ? publicacoes : publicacoes.filter((p) => p.noPerfil);

  // Seguidores e seguindo abrem a lista de quem é; treinos já estão logo abaixo.
  const numeros = [
    { n: perfil.treinos, rotulo: forma(perfil.treinos, t.perfil.treinos), href: null, novos: 0 },
    {
      n: perfil.seguidores,
      rotulo: forma(perfil.seguidores, t.perfil.seguidores),
      href: `/app/u/${perfil.usuario}/seguidores`,
      // Só no meu perfil: os seguidores novos (0065), zerados ao abrir a lista.
      novos: meu ? novidades.seguidores : 0,
    },
    { n: perfil.seguindo, rotulo: t.perfil.seguindoN, href: `/app/u/${perfil.usuario}/seguindo`, novos: 0 },
  ];

  return (
    <main>
      <section className="mb-5 pt-2">
        <div className="flex items-center gap-4">
          <Avatar
            foto={perfil.foto}
            iniciais={iniciaisDe(perfil.nome)}
            className="size-20 bg-brand-soft text-[24px] font-extrabold text-brand"
          />
          {/* Lista e não <dl>: o número e o rótulo são lidos juntos ("1 seguidor"),
              e é esse o nome do link — com o rótulo escondido, o link se chamaria "1". */}
          <ul className="grid flex-1 grid-cols-3 text-center">
            {numeros.map(({ n, rotulo, href, novos }) => {
              const conteudo = (
                <>
                  <span className="relative inline-block text-[19px] font-extrabold text-ink tabular-nums">
                    {f.numero(n)}
                    <SeloDeNovidade n={novos} className="absolute -top-1.5 left-full ml-1" />
                  </span>{" "}
                  <span className="block text-[12.5px] text-ink-3">{rotulo}</span>
                  {novos > 0 ? <span className="sr-only">, {plural(novos, t.perfil.novos)}</span> : null}
                </>
              );
              return (
                <li key={rotulo}>
                  {href ? (
                    <Link href={href} className="-my-1 block rounded-input py-1 transition hover:bg-canvas-sunken">
                      {conteudo}
                    </Link>
                  ) : (
                    conteudo
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <h1 className="mt-3 text-[19px] font-extrabold tracking-[-0.01em] text-ink">{perfil.nome}</h1>
        <p className="flex flex-wrap items-center gap-x-2 text-[14px] text-ink-3">
          <span>@{perfil.usuario}</span>
          {perfil.privado ? (
            <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-ink-3">
              <Lock aria-hidden size={13} /> {t.perfil.privada}
            </span>
          ) : null}
        </p>
        {perfil.bio ? <p className="mt-2 text-[14px] leading-relaxed whitespace-pre-line text-ink-2">{perfil.bio}</p> : null}

        <div className="mt-4 flex gap-2">
          {meu ? (
            <>
              <Link href="/app/perfil/editar" className={classesDeBotao({ variant: "secondary", className: "flex-1" })}>
                <Settings aria-hidden size={17} /> {t.perfil.editar}
              </Link>
              <Link href="/app/perfil/integracoes" className={classesDeBotao({ variant: "secondary", className: "flex-1" })}>
                <Plug aria-hidden size={17} /> {t.perfil.integracoes}
              </Link>
            </>
          ) : (
            <BotaoSeguir perfilId={perfil.id} sigo={perfil.sigoEle} />
          )}
        </div>
      </section>

      {!perfil.registrosVisiveis ? (
        <div className="rounded-card border border-dashed border-border px-4 py-8 text-center">
          <Lock aria-hidden size={22} className="mx-auto text-ink-3" />
          <p className="mt-2 text-[15px] font-bold text-ink">{t.perfil.privadaTitulo}</p>
          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-3">
            {preencher(t.perfil.privadaApoio, { usuario: perfil.usuario })}
          </p>
        </div>
      ) : registros.length ? (
        <div className="space-y-4">
          {registros.map((p, i) => (
            <CartaoDaPublicacao key={p.id} p={p} t={t} f={f} prioridade={i === 0} mostrarSeguir={false} />
          ))}
        </div>
      ) : (
        <p className="rounded-card border border-dashed border-border px-4 py-8 text-center text-[14px] text-ink-3">
          {meu ? t.perfil.vazioMeu : t.perfil.vazioOutro}
        </p>
      )}
    </main>
  );
}
