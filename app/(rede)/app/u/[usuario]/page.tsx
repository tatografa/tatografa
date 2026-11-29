import { Plug, Settings } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { BotaoSeguir } from "@/components/rede/botao-seguir";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { classesDeBotao } from "@/components/ui";
import { exigirPerfil } from "@/lib/auth/session";
import { iniciaisDe } from "@/lib/domain/nome";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { forma } from "@/lib/i18n/texto";
import { lerPerfil, lerPublicacoes } from "@/lib/queries/rede";

/**
 * O perfil de alguém — ou o meu, que é para onde "Perfil" leva. O meu troca o
 * "Seguir" por "Editar perfil" e "Relógio e apps"; o resto é a mesma tela,
 * porque é assim que os outros me veem.
 */
export default async function PerfilPublico({ params }: PageProps<"/app/u/[usuario]">) {
  const eu = await exigirPerfil();
  const { t, f } = await textosDaRede();
  const { usuario } = await params;
  const perfil = await lerPerfil(decodeURIComponent(usuario), eu.id);
  if (!perfil) notFound();

  const meu = perfil.id === eu.id;
  const publicacoes = await lerPublicacoes({ autores: [perfil.id] }, eu.id);

  const numeros = [
    { n: perfil.treinos, rotulo: forma(perfil.treinos, t.perfil.treinos) },
    { n: perfil.seguidores, rotulo: forma(perfil.seguidores, t.perfil.seguidores) },
    { n: perfil.seguindo, rotulo: t.perfil.seguindoN },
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
          <dl className="grid flex-1 grid-cols-3 text-center">
            {numeros.map(({ n, rotulo }) => (
              <div key={rotulo}>
                <dt className="sr-only">{rotulo}</dt>
                <dd className="text-[19px] font-extrabold text-ink tabular-nums">{f.numero(n)}</dd>
                <dd aria-hidden className="text-[12.5px] text-ink-3">
                  {rotulo}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <h1 className="mt-3 text-[19px] font-extrabold tracking-[-0.01em] text-ink">{perfil.nome}</h1>
        <p className="text-[14px] text-ink-3">@{perfil.usuario}</p>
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

      {publicacoes.length ? (
        <div className="space-y-4">
          {publicacoes.map((p) => (
            <CartaoDaPublicacao key={p.id} p={p} t={t} f={f} />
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
