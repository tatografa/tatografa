import { Cabecalho } from "@/components/rede/cabecalho";
import { exigirPerfil } from "@/lib/auth/session";
import { aceitaRegistro } from "@/lib/domain/grupo";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { meusGrupos } from "@/lib/queries/grupos";
import { createClient } from "@/lib/supabase/server";

import { FormularioDePublicar } from "./formulario";

/**
 * Postar treino: foto, nome, duração, exercícios e séries, legenda — e onde
 * registrar (o perfil e/ou os desafios em andamento). `?grupo=<id>` chega do
 * botão "Registrar treino neste desafio" e já vem marcado; id que não é de um
 * grupo meu e aberto é ignorado, não vira erro.
 */
export default async function Publicar({ searchParams }: PageProps<"/app/publicar">) {
  // Os nomes do catálogo viram sugestão no campo do exercício (datalist). São
  // ~500 nomes curtos; vão uma vez, com a página — e saem junto com a
  // conferência do perfil, não depois dela.
  const supabase = await createClient();
  const [perfil, { t }, { data: catalogo }, busca] = await Promise.all([
    exigirPerfil(),
    textosDaRede(),
    supabase.from("exercises_catalog").select("name").order("name"),
    searchParams,
  ]);
  const grupos = (await meusGrupos(perfil.id)).filter((g) => aceitaRegistro(g.fim));
  const pedido = typeof busca.grupo === "string" ? busca.grupo : null;
  const marcado = grupos.some((g) => g.id === pedido) ? pedido : null;

  return (
    <main>
      <Cabecalho titulo={t.publicar.titulo} />
      <FormularioDePublicar
        sugestoes={(catalogo ?? []).map((c) => c.name)}
        grupos={grupos.map((g) => ({ id: g.id, nome: g.nome }))}
        grupoMarcado={marcado}
        contaPrivada={perfil.privado}
      />
    </main>
  );
}
