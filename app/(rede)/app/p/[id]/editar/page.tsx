import { notFound } from "next/navigation";

import { Cabecalho } from "@/components/rede/cabecalho";
import { FormularioDePublicar } from "@/app/(rede)/app/publicar/formulario";
import { editarPublicacao } from "@/app/(rede)/app/publicar/actions";
import { exigirPerfil } from "@/lib/auth/session";
import { aceitaRegistro } from "@/lib/domain/grupo";
import { pareceUuid } from "@/lib/domain/id";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { meusGrupos } from "@/lib/queries/grupos";
import { lerPublicacoes } from "@/lib/queries/rede";
import { createClient } from "@/lib/supabase/server";

/**
 * Editar uma publicação minha. Só o dono chega aqui (a de outra pessoa cai em
 * 404). O formulário é o mesmo de publicar, pré-preenchido; a diferença mora na
 * ação (`editarPublicacao`), que recalcula os pontos.
 *
 * Os grupos oferecidos são os desafios em andamento **mais** os que esta
 * publicação já está (mesmo encerrados), para a edição não tirar o registro de
 * um grupo em silêncio.
 */
export default async function EditarPublicacao({ params }: PageProps<"/app/p/[id]/editar">) {
  const eu = await exigirPerfil();
  const { id } = await params;
  if (!pareceUuid(id)) notFound();

  const supabase = await createClient();
  const [[pub], { t }, { data: catalogo }, grupos] = await Promise.all([
    lerPublicacoes({ id }, eu.id, { limite: 1 }),
    textosDaRede(),
    supabase.from("exercises_catalog").select("name").order("name"),
    meusGrupos(eu.id),
  ]);
  if (!pub || pub.autor.id !== eu.id) notFound();

  const abertos = grupos.filter((g) => aceitaRegistro(g.fim)).map((g) => ({ id: g.id, nome: g.nome }));
  const extras = pub.grupos.filter((g) => !abertos.some((a) => a.id === g.id));

  return (
    <main>
      <Cabecalho titulo={t.publicar.tituloEditar} />
      <FormularioDePublicar
        acao={editarPublicacao}
        publicacaoId={pub.id}
        sugestoes={(catalogo ?? []).map((c) => c.name)}
        grupos={[...abertos, ...extras]}
        grupoMarcado={null}
        contaPrivada={eu.privado}
        inicial={{
          titulo: pub.titulo,
          legenda: pub.legenda ?? "",
          duracao: pub.duracaoMin != null ? String(pub.duracaoMin) : "",
          fotoUrl: pub.fotoUrl,
          video: pub.video,
          exercicios: pub.exercicios.map((ex) => ({
            nome: ex.nome,
            series: ex.series.map((s) => ({
              repeticoes: s.repeticoes != null ? String(s.repeticoes) : "",
              cargaKg: s.cargaKg != null ? String(s.cargaKg) : "",
            })),
          })),
          noPerfil: pub.noPerfil,
          gruposMarcados: pub.grupos.map((g) => g.id),
        }}
      />
    </main>
  );
}
