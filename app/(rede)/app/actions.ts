"use server";

import { revalidatePath } from "next/cache";

import { exigirPerfil } from "@/lib/auth/session";
import { pareceUuid } from "@/lib/domain/id";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { urlAssinada } from "@/lib/queries/avatar";
import { lerComentarios, type Conversa } from "@/lib/queries/rede";
import { createClient } from "@/lib/supabase/server";

/*
 * As ações sociais. Cada uma confere o perfil (`exigirPerfil`) e manda o id que
 * ele devolveu; o RLS da 0055 confere de novo — `perfil_id = auth.uid()` em
 * curtir, seguir e comentar. O id que vem da tela é só o alvo.
 *
 * **Toda escrita invalida o app inteiro** (`revalidatePath("/app", "layout")`).
 * O navegador guarda por 30 s as telas já vistas (`staleTimes` em
 * next.config.ts), para trocar de aba ser instantâneo; sem invalidar, voltar ao
 * feed logo depois de curtir mostraria o coração vazio de novo — e o
 * `useOptimistic` desfaria a curtida na tela (docs/plan/fluidez.md).
 */

function invalidarOApp() {
  revalidatePath("/app", "layout");
}

export async function curtir(publicacaoId: string, curtida: boolean): Promise<boolean> {
  const eu = await exigirPerfil();
  if (!pareceUuid(publicacaoId)) return false;
  const supabase = await createClient();
  const { error } = curtida
    ? await supabase
        .from("curtidas")
        .upsert({ publicacao_id: publicacaoId, perfil_id: eu.id }, { ignoreDuplicates: true })
    : await supabase.from("curtidas").delete().eq("publicacao_id", publicacaoId).eq("perfil_id", eu.id);
  invalidarOApp();
  return !error;
}

export async function seguir(perfilId: string, seguindo: boolean): Promise<boolean> {
  const eu = await exigirPerfil();
  if (!pareceUuid(perfilId) || perfilId === eu.id) return false;
  const supabase = await createClient();
  const { error } = seguindo
    ? await supabase
        .from("seguidores")
        .upsert({ seguidor_id: eu.id, seguido_id: perfilId }, { ignoreDuplicates: true })
    : await supabase.from("seguidores").delete().eq("seguidor_id", eu.id).eq("seguido_id", perfilId);
  invalidarOApp();
  return !error;
}

/**
 * A conversa de uma publicação, para a folha de comentários (que abre por cima
 * do feed, como no Instagram, e por isso busca na hora de abrir, não com a
 * página). É uma leitura e não muda nada; mora aqui porque a folha é cliente.
 */
export async function lerConversa(publicacaoId: string): Promise<Conversa | null> {
  const eu = await exigirPerfil();
  if (!pareceUuid(publicacaoId)) return null;
  const supabase = await createClient();
  const [{ data: publicacao }, comentarios, { f }, minhaFoto] = await Promise.all([
    supabase.from("publicacoes").select("perfil_id").eq("id", publicacaoId).maybeSingle(),
    lerComentarios(publicacaoId, eu.id),
    textosDaRede(),
    urlAssinada("avatares", eu.avatar_path),
  ]);
  if (!publicacao) return null;
  return {
    comentarios: comentarios.map((c) => ({ ...c, quando: f.quando(c.criadoEm) })),
    souDonoDaPublicacao: publicacao.perfil_id === eu.id,
    eu: { id: eu.id, usuario: eu.usuario, nome: eu.nome, foto: minhaFoto },
  };
}

/**
 * Curte ou descurte um comentário (0060). A folha troca o coração na hora e
 * desfaz se isto devolver falso. **Não invalida o app**, ao contrário das
 * outras escritas: nenhuma tela do servidor mostra curtida de comentário — a
 * folha busca a conversa a cada abertura —, e recarregar o feed a cada coração
 * seria custo sem nada para atualizar.
 */
export async function curtirComentario(comentarioId: string, curtida: boolean): Promise<boolean> {
  const eu = await exigirPerfil();
  if (!pareceUuid(comentarioId)) return false;
  const supabase = await createClient();
  const { error } = curtida
    ? await supabase
        .from("comentario_curtidas")
        .upsert({ comentario_id: comentarioId, perfil_id: eu.id }, { ignoreDuplicates: true })
    : await supabase.from("comentario_curtidas").delete().eq("comentario_id", comentarioId).eq("perfil_id", eu.id);
  return !error;
}

/**
 * Comenta, ou responde a um comentário (`respostaA`, o comentário de topo — um
 * nível só, como no Instagram). Quem confere que o pai é desta publicação e
 * não é ele próprio uma resposta é o RLS (0059). Devolve a conversa nova, ou
 * nulo se não gravou.
 */
export async function comentar(publicacaoId: string, texto: string, respostaA: string | null): Promise<Conversa | null> {
  const eu = await exigirPerfil();
  const limpo = texto.trim();
  if (!pareceUuid(publicacaoId) || !limpo || limpo.length > 500) return null;
  if (respostaA !== null && !pareceUuid(respostaA)) return null;
  const supabase = await createClient();
  const { error } = await supabase
    .from("comentarios")
    .insert({ publicacao_id: publicacaoId, autor_id: eu.id, texto: limpo, resposta_a: respostaA });
  if (error) return null;
  invalidarOApp();
  return lerConversa(publicacaoId);
}

/** Apaga um comentário (e as respostas dele, por cascata). Quem pode: quem escreveu e o dono da publicação. */
export async function apagarComentario(comentarioId: string, publicacaoId: string): Promise<Conversa | null> {
  await exigirPerfil();
  if (!pareceUuid(comentarioId) || !pareceUuid(publicacaoId)) return null;
  const supabase = await createClient();
  await supabase.from("comentarios").delete().eq("id", comentarioId);
  invalidarOApp();
  return lerConversa(publicacaoId);
}

/**
 * Apaga a publicação e a foto dela. A linha sai primeiro: é ela que libera a
 * leitura da foto (policy do bucket), então foto que fica para trás já não se
 * lê por ninguém além do dono. Os pontos voltam pelo gatilho de estorno.
 */
export async function apagarPublicacao(publicacaoId: string): Promise<void> {
  const eu = await exigirPerfil();
  if (!pareceUuid(publicacaoId)) return;
  const supabase = await createClient();
  const { data } = await supabase
    .from("publicacoes")
    .delete()
    .eq("id", publicacaoId)
    .eq("perfil_id", eu.id)
    .select("foto_path")
    .maybeSingle();
  if (data?.foto_path) await supabase.storage.from("publicacoes").remove([data.foto_path]);
  // Sem redirecionar: apaga-se do feed ou do perfil, e a tela redesenha ali
  // mesmo, sem a publicação.
  invalidarOApp();
}

/**
 * Zera o número de novidade de um grupo (0065): a pessoa abriu o grupo. Os
 * pedidos pendentes continuam contando para o dono — são tarefa, não notícia.
 * Invalida o app para o menu de baixo redesenhar sem o número.
 */
export async function marcarGrupoVisto(grupoId: string): Promise<void> {
  await exigirPerfil();
  if (!pareceUuid(grupoId)) return;
  const supabase = await createClient();
  await supabase.rpc("marcar_grupo_visto", { p_grupo: grupoId });
  invalidarOApp();
}

/** Zera o número de seguidores novos: a pessoa abriu a própria lista de seguidores. */
export async function marcarSeguidoresVistos(): Promise<void> {
  await exigirPerfil();
  const supabase = await createClient();
  await supabase.rpc("marcar_seguidores_vistos");
  invalidarOApp();
}
