"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { exigirPerfil } from "@/lib/auth/session";
import { pareceUuid } from "@/lib/domain/id";
import { TAMANHO_MAXIMO_DO_VIDEO, TIPOS_DE_VIDEO, caminhoDeVideoValido } from "@/lib/domain/midia";
import { CACHE_DA_FOTO, MAXIMO_DE_EXERCICIOS, MAXIMO_DE_SERIES } from "@/lib/domain/publicacao";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import type { TextosDaRede } from "@/lib/i18n/rede";
import { createClient } from "@/lib/supabase/server";

export type EstadoDaPublicacao = { erro?: string; erroDoTitulo?: string };

type Cliente = Awaited<ReturnType<typeof createClient>>;

const TIPOS = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);
const TAMANHO_MAXIMO = 5 * 1024 * 1024;

const numeroOuNulo = (min: number, max: number) =>
  z
    .union([z.number(), z.null()])
    .transform((v) => (v == null || !Number.isFinite(v) ? null : Math.min(max, Math.max(min, v))));

const exercicios = z
  .array(
    z.object({
      nome: z.string().trim().min(1).max(80),
      series: z
        .array(z.object({ repeticoes: numeroOuNulo(0, 1000), cargaKg: numeroOuNulo(0, 2000) }))
        .max(MAXIMO_DE_SERIES),
    }),
  )
  .max(MAXIMO_DE_EXERCICIOS);

type DadosComuns = {
  titulo: string;
  lista: z.infer<typeof exercicios>;
  duracaoMin: number | null;
  legenda: string | null;
  noPerfil: boolean;
  grupos: string[];
};

/**
 * O que publicar e editar têm em comum: título, exercícios (JSON), duração,
 * legenda e destino (perfil e/ou grupos). Devolve o erro pronto para a tela ou
 * os dados já limpos. A foto é tratada por cada ação, porque publicar sempre
 * sobe um arquivo novo e editar pode manter, trocar ou remover.
 */
function interpretar(
  formData: FormData,
  e: TextosDaRede["publicar"]["erros"],
): { erro: EstadoDaPublicacao } | { dados: DadosComuns } {
  const titulo = String(formData.get("titulo") ?? "").trim();
  if (!titulo || titulo.length > 60) return { erro: { erroDoTitulo: e.titulo } };

  let lista: z.infer<typeof exercicios>;
  try {
    const analise = exercicios.safeParse(JSON.parse(String(formData.get("exercicios") ?? "[]")));
    if (!analise.success) return { erro: { erro: e.generico } };
    lista = analise.data;
  } catch {
    return { erro: { erro: e.generico } };
  }

  const duracao = Number(formData.get("duracao") ?? "");
  const legenda = String(formData.get("legenda") ?? "").trim().slice(0, 500);

  // Destino: o perfil e/ou grupos. Quem confere que o grupo é meu é o banco
  // (grupo_alheio); aqui só se recusa o envio sem destino, antes de subir uma
  // foto à toa.
  const noPerfil = formData.get("no_perfil") === "on";
  const grupos = Array.from(new Set(formData.getAll("grupos").map(String))).filter((g) => /^[0-9a-f-]{36}$/.test(g));
  if (!noPerfil && !grupos.length) return { erro: { erro: e.destino } };

  return {
    dados: {
      titulo,
      lista,
      duracaoMin: Number.isInteger(duracao) && duracao >= 1 && duracao <= 600 ? duracao : null,
      legenda: legenda || null,
      noPerfil,
      grupos,
    },
  };
}

/**
 * O id do exercício do catálogo é achado **aqui**, pelo nome, e não vem da
 * tela: a tela sugere nomes, e um id escolhido por ela seria um id que ela
 * pode inventar.
 */
async function comCatalogo(supabase: Cliente, lista: DadosComuns["lista"]) {
  const nomes = Array.from(new Set(lista.map((x) => x.nome)));
  const catalogo = new Map<string, string>();
  if (nomes.length) {
    const { data } = await supabase.from("exercises_catalog").select("id, name").in("name", nomes);
    for (const c of data ?? []) catalogo.set(c.name, c.id);
  }
  return lista.map((x) => ({
    nome: x.nome,
    catalogo_id: catalogo.get(x.nome) ?? null,
    series: x.series.map((s) => ({ repeticoes: s.repeticoes, carga_kg: s.cargaKg })),
  }));
}

/**
 * O endereço de envio de um vídeo. O vídeo **não passa pela Server Action**
 * (que corta o corpo em 6 MB): o navegador sobe o arquivo direto para o bucket
 * com o token devolvido aqui, e depois manda só o caminho para publicar ou
 * editar. Quem escolhe o caminho é o servidor — a pasta da pessoa e um nome
 * aleatório —, e criar o token já passa pela policy de escrita do bucket. O
 * tamanho e o tipo são conferidos de novo pelo próprio bucket (0062).
 */
export async function prepararEnvioDeVideo(
  tipo: string,
  tamanho: number,
): Promise<{ caminho: string; token: string } | null> {
  const eu = await exigirPerfil();
  const extensao = TIPOS_DE_VIDEO[tipo];
  if (!extensao || !(tamanho > 0) || tamanho > TAMANHO_MAXIMO_DO_VIDEO) return null;
  const supabase = await createClient();
  const caminho = `${eu.id}/${randomUUID()}.${extensao}`;
  const { data, error } = await supabase.storage.from("publicacoes").createSignedUploadUrl(caminho);
  if (error || !data) return null;
  return { caminho, token: data.token };
}

/**
 * A mídia nova que veio do formulário: o vídeo que o navegador já subiu
 * (`video_path`) ou a foto reduzida (`foto`), que sobe aqui. Devolve o caminho
 * e se foi **esta ação** que subiu o arquivo (`subiuAqui`): só esse sai quando a
 * função recusa. O vídeo fica — o formulário guarda o caminho e o reaproveita
 * se a pessoa corrigir e tentar de novo, em vez de subir 50 MB outra vez.
 */
async function midiaNova(
  supabase: Cliente,
  formData: FormData,
  perfilId: string,
  e: TextosDaRede["publicar"]["erros"],
): Promise<{ caminho: string | null; subiuAqui: boolean } | { erro: EstadoDaPublicacao }> {
  if (formData.get("foto_acao") === "video") {
    const caminho = String(formData.get("video_path") ?? "");
    if (!caminhoDeVideoValido(caminho, perfilId)) return { erro: { erro: e.video } };
    return { caminho, subiuAqui: false };
  }
  const foto = formData.get("foto");
  if (!(foto instanceof File) || foto.size === 0) return { caminho: null, subiuAqui: false };
  const extensao = TIPOS.get(foto.type);
  if (!extensao || foto.size > TAMANHO_MAXIMO) return { erro: { erro: e.foto } };
  const caminho = `${perfilId}/${randomUUID()}.${extensao}`;
  const { error } = await supabase.storage
    .from("publicacoes")
    .upload(caminho, foto, { contentType: foto.type, upsert: false, cacheControl: CACHE_DA_FOTO });
  if (error) return { erro: { erro: e.envio } };
  return { caminho, subiuAqui: true };
}

/**
 * Publicar: sobe a foto (se houver; o vídeo já subiu do navegador) para a
 * pasta da pessoa e entrega o resto a
 * `publicar_treino`, que grava tudo numa transação e calcula os pontos. Se a
 * função recusa, a foto que acabou de subir sai — senão ficaria um arquivo que
 * nenhuma publicação aponta e ninguém mais lê.
 */
export async function publicar(_anterior: EstadoDaPublicacao, formData: FormData): Promise<EstadoDaPublicacao> {
  await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.publicar.erros;

  const r = interpretar(formData, e);
  if ("erro" in r) return r.erro;
  const d = r.dados;

  const supabase = await createClient();
  const eu = await exigirPerfil();

  const midia = await midiaNova(supabase, formData, eu.id, e);
  if ("erro" in midia) return midia.erro;
  const fotoPath = midia.caminho;

  const { data, error } = await supabase.rpc("publicar_treino", {
    p: {
      titulo: d.titulo,
      legenda: d.legenda,
      foto_path: fotoPath,
      duracao_min: d.duracaoMin,
      // Toda publicação é manual enquanto nenhuma integração estiver ligada
      // (decisão do Otávio, 29/11): a origem não vem do formulário.
      fonte: "manual",
      no_perfil: d.noPerfil,
      grupos: d.grupos,
      exercicios: await comCatalogo(supabase, d.lista),
    },
  });

  if (error || !data) {
    if (fotoPath && midia.subiuAqui) await supabase.storage.from("publicacoes").remove([fotoPath]);
    return { erro: error?.message.includes("sem_destino") ? e.destino : e.generico };
  }

  const resultado = data as { id: string; pontos: number };
  // O feed, o perfil e os pontos guardados no navegador (staleTimes) não podem
  // voltar sem a publicação nova.
  revalidatePath("/app", "layout");
  // De volta ao feed, onde a publicação nova vem primeiro; `?pontos=` faz o
  // feed dizer quanto ela rendeu (`AvisoDePontos`).
  redirect(`/app?pontos=${resultado.pontos}`);
}

/**
 * Editar: reescreve a publicação e **recalcula os pontos** (decisão do Otávio,
 * 14/12). O banco (`editar_treino`) lança a diferença como um ajuste no extrato.
 *
 * A foto tem três caminhos (`foto_acao`): manter a atual, trocar por uma nova ou
 * remover. O caminho atual é lido do banco, não do cliente — a publicação é da
 * própria pessoa. Trocada ou removida, a foto velha sai **depois** de a função
 * aceitar; se a função recusa, a foto nova recém-subida é desfeita.
 */
export async function editarPublicacao(_anterior: EstadoDaPublicacao, formData: FormData): Promise<EstadoDaPublicacao> {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.publicar.erros;

  const id = String(formData.get("publicacao") ?? "");
  if (!pareceUuid(id)) return { erro: e.generico };

  const r = interpretar(formData, e);
  if ("erro" in r) return r.erro;
  const d = r.dados;

  const supabase = await createClient();

  // A publicação é minha? E qual é a foto atual (para manter ou apagar).
  const { data: atual } = await supabase
    .from("publicacoes")
    .select("foto_path")
    .eq("id", id)
    .eq("perfil_id", eu.id)
    .maybeSingle();
  if (!atual) return { erro: e.generico };

  const fotoAcao = String(formData.get("foto_acao") ?? "manter");
  let fotoPath: string | null = atual.foto_path;
  let subiuNova = false;
  if (fotoAcao === "remover") {
    fotoPath = null;
  } else if (fotoAcao === "trocar" || fotoAcao === "video") {
    const midia = await midiaNova(supabase, formData, eu.id, e);
    if ("erro" in midia) return midia.erro;
    if (midia.caminho) {
      fotoPath = midia.caminho;
      subiuNova = midia.subiuAqui;
    }
  }

  const { data, error } = await supabase.rpc("editar_treino", {
    p_id: id,
    p: {
      titulo: d.titulo,
      legenda: d.legenda,
      foto_path: fotoPath,
      duracao_min: d.duracaoMin,
      no_perfil: d.noPerfil,
      grupos: d.grupos,
      exercicios: await comCatalogo(supabase, d.lista),
    },
  });

  if (error || !data) {
    if (subiuNova && fotoPath) await supabase.storage.from("publicacoes").remove([fotoPath]);
    return { erro: error?.message.includes("sem_destino") ? e.destino : e.generico };
  }

  // Aceitou: a foto antiga que saiu de cena (trocada ou removida) deixa de ser
  // apontada por qualquer linha e ninguém mais a lê — pode sair do bucket.
  if (atual.foto_path && atual.foto_path !== fotoPath) {
    await supabase.storage.from("publicacoes").remove([atual.foto_path]);
  }

  revalidatePath("/app", "layout");
  redirect("/app");
}
