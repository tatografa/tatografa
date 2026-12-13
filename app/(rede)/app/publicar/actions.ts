"use server";

import { randomUUID } from "node:crypto";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { exigirPerfil } from "@/lib/auth/session";
import { CACHE_DA_FOTO, MAXIMO_DE_EXERCICIOS, MAXIMO_DE_SERIES } from "@/lib/domain/publicacao";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { createClient } from "@/lib/supabase/server";

export type EstadoDaPublicacao = { erro?: string; erroDoTitulo?: string };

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

/**
 * Publicar: sobe a foto (se houver) para a pasta da pessoa e entrega o resto a
 * `publicar_treino`, que grava tudo numa transação e calcula os pontos. Se a
 * função recusa, a foto que acabou de subir sai — senão ficaria um arquivo que
 * nenhuma publicação aponta e ninguém mais lê.
 *
 * O id do exercício do catálogo é achado **aqui**, pelo nome, e não vem da
 * tela: a tela sugere nomes, e um id escolhido por ela seria um id que ela
 * pode inventar.
 */
export async function publicar(_anterior: EstadoDaPublicacao, formData: FormData): Promise<EstadoDaPublicacao> {
  const eu = await exigirPerfil();
  const { t } = await textosDaRede();
  const e = t.publicar.erros;

  const titulo = String(formData.get("titulo") ?? "").trim();
  if (!titulo || titulo.length > 60) return { erroDoTitulo: e.titulo };

  let lista: z.infer<typeof exercicios>;
  try {
    const analise = exercicios.safeParse(JSON.parse(String(formData.get("exercicios") ?? "[]")));
    if (!analise.success) return { erro: e.generico };
    lista = analise.data;
  } catch {
    return { erro: e.generico };
  }

  const duracao = Number(formData.get("duracao") ?? "");
  const legenda = String(formData.get("legenda") ?? "").trim().slice(0, 500);
  // Toda publicação é manual enquanto nenhuma integração estiver ligada (decisão
  // do Otávio, 29/11): a origem não vem do formulário, senão um POST qualquer
  // se diria importado de um app que nunca conferimos.
  const fonte = "manual";

  // Destino: o perfil e/ou grupos. Quem confere que o grupo é meu é
  // `publicar_treino` (grupo_alheio); aqui só se recusa o envio sem destino,
  // antes de subir uma foto à toa.
  const noPerfil = formData.get("no_perfil") === "on";
  const grupos = Array.from(new Set(formData.getAll("grupos").map(String))).filter((g) =>
    /^[0-9a-f-]{36}$/.test(g),
  );
  if (!noPerfil && !grupos.length) return { erro: e.destino };

  const supabase = await createClient();

  const nomes = Array.from(new Set(lista.map((x) => x.nome)));
  const catalogo = new Map<string, string>();
  if (nomes.length) {
    const { data } = await supabase.from("exercises_catalog").select("id, name").in("name", nomes);
    for (const c of data ?? []) catalogo.set(c.name, c.id);
  }

  let fotoPath: string | null = null;
  const foto = formData.get("foto");
  if (foto instanceof File && foto.size > 0) {
    const extensao = TIPOS.get(foto.type);
    if (!extensao || foto.size > TAMANHO_MAXIMO) return { erro: e.foto };
    fotoPath = `${eu.id}/${randomUUID()}.${extensao}`;
    const { error } = await supabase.storage
      .from("publicacoes")
      .upload(fotoPath, foto, { contentType: foto.type, upsert: false, cacheControl: CACHE_DA_FOTO });
    if (error) return { erro: e.envio };
  }

  const { data, error } = await supabase.rpc("publicar_treino", {
    p: {
      titulo,
      legenda: legenda || null,
      foto_path: fotoPath,
      duracao_min: Number.isInteger(duracao) && duracao >= 1 && duracao <= 600 ? duracao : null,
      fonte,
      no_perfil: noPerfil,
      grupos,
      exercicios: lista.map((x) => ({
        nome: x.nome,
        catalogo_id: catalogo.get(x.nome) ?? null,
        series: x.series.map((s) => ({ repeticoes: s.repeticoes, carga_kg: s.cargaKg })),
      })),
    },
  });

  if (error || !data) {
    if (fotoPath) await supabase.storage.from("publicacoes").remove([fotoPath]);
    return { erro: error?.message.includes("sem_destino") ? e.destino : e.generico };
  }

  const resultado = data as { id: string; pontos: number };
  // O feed, o perfil e os pontos guardados no navegador (staleTimes) não podem
  // voltar sem a publicação nova.
  revalidatePath("/app", "layout");
  redirect(`/app/p/${resultado.id}?pontos=${resultado.pontos}`);
}
