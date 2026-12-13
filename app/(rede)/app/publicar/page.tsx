import { Cabecalho } from "@/components/rede/cabecalho";
import { exigirPerfil } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

import { FormularioDePublicar } from "./formulario";

/** Postar treino: foto, nome, duração, exercícios e séries, legenda. */
export default async function Publicar() {
  // Os nomes do catálogo viram sugestão no campo do exercício (datalist). São
  // ~500 nomes curtos; vão uma vez, com a página — e saem junto com a
  // conferência do perfil, não depois dela.
  const supabase = await createClient();
  const [, { t }, { data: catalogo }] = await Promise.all([
    exigirPerfil(),
    textosDaRede(),
    supabase.from("exercises_catalog").select("name").order("name"),
  ]);

  return (
    <main>
      <Cabecalho titulo={t.publicar.titulo} />
      <FormularioDePublicar sugestoes={(catalogo ?? []).map((c) => c.name)} />
    </main>
  );
}
