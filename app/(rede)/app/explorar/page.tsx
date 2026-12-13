import { Search } from "lucide-react";

import { Cabecalho } from "@/components/rede/cabecalho";
import { CartaoDaPublicacao } from "@/components/rede/cartao-da-publicacao";
import { LinhaDePessoa } from "@/components/rede/linha-de-pessoa";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { buscarPessoas, idsQueSigo, lerPublicacoes } from "@/lib/queries/rede";

/**
 * Achar gente: busca por nome ou @, e sem busca, os treinos mais recentes da
 * rede inteira — é por eles que se descobre quem seguir. A busca vai na URL
 * (`?q=`): funciona sem JavaScript e o voltar do navegador volta para ela.
 */
export default async function Explorar({ searchParams }: PageProps<"/app/explorar">) {
  const eu = await exigirUsuario();
  const { t, f } = await textosDaRede();
  const bruto = (await searchParams).q;
  const q = (Array.isArray(bruto) ? bruto[0] : bruto ?? "").trim();

  const [sigo, encontradas, recentes] = await Promise.all([
    idsQueSigo(eu.id),
    q ? buscarPessoas(q) : Promise.resolve([]),
    q ? Promise.resolve([]) : lerPublicacoes({ todas: true }, eu.id, { limite: 20, soNoPerfil: true }),
  ]);
  const seguidos = new Set(sigo);

  return (
    <main>
      <Cabecalho titulo={t.explorar.titulo} />

      <form role="search" action="/app/explorar" className="relative mb-5">
        <label htmlFor="busca" className="sr-only">
          {t.explorar.busca}
        </label>
        <Search aria-hidden size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-4" />
        <input
          id="busca"
          name="q"
          type="search"
          defaultValue={q}
          placeholder={t.explorar.busca}
          autoComplete="off"
          className="h-12 w-full rounded-input border-[1.5px] border-border bg-surface pr-4 pl-10 text-[15px] text-ink placeholder:text-ink-4 focus:border-ink focus:outline-none"
        />
      </form>

      {q ? (
        <section aria-labelledby="pessoas">
          <h2 id="pessoas" className="eyebrow mb-1 text-ink-4">
            {t.explorar.pessoas}
          </h2>
          {encontradas.length ? (
            <ul className="divide-y divide-border-soft">
              {encontradas
                .filter((p) => p.id !== eu.id)
                .map((p) => (
                  <LinhaDePessoa key={p.id} pessoa={p} sigo={seguidos.has(p.id)} />
                ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-[14px] text-ink-3">{t.explorar.semResultado}</p>
          )}
        </section>
      ) : (
        <section aria-labelledby="recentes">
          <h2 id="recentes" className="eyebrow mb-3 text-ink-4">
            {t.explorar.recentes}
          </h2>
          {recentes.length ? (
            <div className="space-y-4">
              {recentes.map((p, i) => (
                <CartaoDaPublicacao key={p.id} p={p} t={t} f={f} prioridade={i === 0} />
              ))}
            </div>
          ) : (
            <p className="py-6 text-center text-[14px] text-ink-3">{t.explorar.nadaAinda}</p>
          )}
        </section>
      )}
    </main>
  );
}
