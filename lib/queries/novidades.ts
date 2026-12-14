import "server-only";

import { cache } from "react";

import { createClient } from "@/lib/supabase/server";

/**
 * Os números de novidade (0065): seguidores novos e, por grupo, quem entrou,
 * os treinos postados por outros e — para o dono — os pedidos pendentes.
 *
 * `cache()` por requisição: o layout (menu de baixo) e a página (a lista de
 * grupos, o grupo, o perfil) perguntam a mesma coisa na mesma tela, e uma ida
 * ao banco basta. Se a conta falhar, tudo vale zero: número de novidade é
 * enfeite útil, e não pode derrubar a tela.
 */
export type Novidades = {
  seguidores: number;
  /** Por id de grupo, só os que têm novidade. */
  grupos: Record<string, number>;
  /** A soma dos grupos — o número em cima de "Grupos" no menu. */
  totalGrupos: number;
};

export const minhasNovidades = cache(async function minhasNovidades(): Promise<Novidades> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("minhas_novidades");
  const vazio: Novidades = { seguidores: 0, grupos: {}, totalGrupos: 0 };
  if (error || !data) return vazio;
  return data.reduce<Novidades>((acc, linha) => {
    if (!linha.n) return acc;
    if (linha.grupo_id === null) acc.seguidores = linha.n;
    else {
      acc.grupos[linha.grupo_id] = linha.n;
      acc.totalGrupos += linha.n;
    }
    return acc;
  }, vazio);
});
