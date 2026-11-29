import { Check, Watch } from "lucide-react";
import Link from "next/link";

import { Cabecalho } from "@/components/rede/cabecalho";
import { LinkDeVoltar } from "@/components/rede/link-de-voltar";
import { Badge, Card, classesDeBotao } from "@/components/ui";
import { exigirPerfil } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { plural } from "@/lib/i18n/texto";
import { cifraDisponivel } from "@/lib/integracoes/cifra";
import { chaveDoHevy } from "@/lib/integracoes/conta";
import { ultimosTreinosDoHevy } from "@/lib/integracoes/hevy";
import { createClient } from "@/lib/supabase/server";

import { ConectarHevy, DesconectarHevy } from "./formulario";

/**
 * Relógio e apps. O Hevy funciona hoje; Garmin e os apps nativos (Apple Watch,
 * Android) aparecem como "em breve" — com o motivo escrito, não como botão que
 * não faz nada. Ver docs/plan/rede-social.md.
 */
export default async function Integracoes() {
  const eu = await exigirPerfil();
  const { t, f } = await textosDaRede();
  const i = t.integracoes;

  const chave = await chaveDoHevy(eu.id);
  const treinos = chave ? await ultimosTreinosDoHevy(chave) : null;

  let postados = new Set<string>();
  if (treinos?.ok && treinos.dado.length) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("publicacoes")
      .select("externo_id")
      .eq("perfil_id", eu.id)
      .eq("fonte", "hevy")
      .in("externo_id", treinos.dado.map((w) => w.id));
    postados = new Set((data ?? []).map((p) => p.externo_id).filter((x): x is string => Boolean(x)));
  }

  const emBreve = [
    { nome: "Garmin", apoio: i.garminApoio },
    { nome: "Apple Watch", apoio: i.appleApoio },
    { nome: "Android", apoio: i.androidApoio },
  ];

  return (
    <main className="space-y-4">
      <LinkDeVoltar href={`/app/u/${eu.usuario}`}>← {t.nav.perfil}</LinkDeVoltar>
      <Cabecalho titulo={i.titulo} />
      <p className="-mt-2 text-[14px] leading-relaxed text-ink-3">{i.apoio}</p>

      <Card className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[17px] font-extrabold text-ink">{i.hevyNome}</h2>
            <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-3">{i.hevyApoio}</p>
          </div>
          {chave ? (
            <Badge>
              <Check aria-hidden size={12} /> {i.hevyConectado}
            </Badge>
          ) : null}
        </div>

        {!cifraDisponivel() ? (
          <p className="rounded-[9px] bg-warning-bg px-3 py-2.5 text-[13px] font-semibold text-warning">{i.indisponivel}</p>
        ) : chave ? (
          <>
            <section aria-labelledby="ultimos">
              <h3 id="ultimos" className="eyebrow mb-1 text-ink-4">
                {i.hevyUltimos}
              </h3>
              {!treinos?.ok ? (
                <p role="alert" className="text-[13px] font-semibold text-danger">
                  {i.erros[treinos?.ok === false ? treinos.erro : "rede"]}
                </p>
              ) : treinos.dado.length ? (
                <ul className="divide-y divide-border-soft">
                  {treinos.dado.map((w) => (
                    <li key={w.id} className="flex items-center justify-between gap-3 py-2.5">
                      <span className="min-w-0">
                        <span className="block truncate text-[14px] font-semibold text-ink">{w.title || "Treino"}</span>
                        <span className="block text-[12.5px] text-ink-4">
                          {[w.start_time ? f.quando(w.start_time) : null, plural(w.exercises.length, t.publicacao.exercicios)]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </span>
                      {postados.has(w.id) ? (
                        <span className="shrink-0 text-[12.5px] font-semibold text-ink-4">{i.hevyJaPostado}</span>
                      ) : (
                        <Link
                          href={`/app/publicar?hevy=${encodeURIComponent(w.id)}`}
                          className={classesDeBotao({ size: "sm", className: "shrink-0" })}
                        >
                          {i.hevyPostar}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[13.5px] text-ink-3">{i.hevyNenhum}</p>
              )}
            </section>
            <DesconectarHevy />
          </>
        ) : (
          <ConectarHevy />
        )}
      </Card>

      {emBreve.map((x) => (
        <Card key={x.nome} className="flex items-start gap-3 opacity-80">
          <Watch aria-hidden size={22} className="mt-0.5 shrink-0 text-ink-4" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-extrabold text-ink">{x.nome}</h2>
              <Badge>{i.emBreve}</Badge>
            </div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-ink-3">{x.apoio}</p>
          </div>
        </Card>
      ))}
    </main>
  );
}
