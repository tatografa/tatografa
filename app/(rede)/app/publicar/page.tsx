import { Cabecalho } from "@/components/rede/cabecalho";
import { exigirPerfil } from "@/lib/auth/session";
import { rascunhoDoHevy, type Rascunho } from "@/lib/domain/hevy";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { chaveDoHevy } from "@/lib/integracoes/conta";
import { treinoDoHevyPorId } from "@/lib/integracoes/hevy";
import { createClient } from "@/lib/supabase/server";

import { FormularioDePublicar } from "./formulario";

/**
 * Postar treino. Com `?hevy=<id>`, o treino chega pronto do Hevy — título,
 * duração, exercícios e séries — e falta só a foto, que é da pessoa.
 */
export default async function Publicar({ searchParams }: PageProps<"/app/publicar">) {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const { hevy } = await searchParams;

  let rascunho: Rascunho | null = null;
  let erroDoHevy: string | null = null;
  if (typeof hevy === "string" && hevy) {
    const chave = await chaveDoHevy(eu.id);
    if (chave) {
      const r = await treinoDoHevyPorId(chave, hevy);
      if (r.ok) rascunho = rascunhoDoHevy(r.dado);
      else erroDoHevy = t.integracoes.erros[r.erro];
    }
  }

  // Os nomes do catálogo viram sugestão no campo do exercício (datalist). São
  // ~500 nomes curtos; vão uma vez, com a página.
  const supabase = await createClient();
  const { data: catalogo } = await supabase.from("exercises_catalog").select("name").order("name");

  return (
    <main>
      <Cabecalho titulo={t.publicar.titulo} />
      <FormularioDePublicar
        rascunho={rascunho}
        aviso={rascunho ? t.publicar.importadoDoHevy : erroDoHevy}
        sugestoes={(catalogo ?? []).map((c) => c.name)}
      />
    </main>
  );
}
