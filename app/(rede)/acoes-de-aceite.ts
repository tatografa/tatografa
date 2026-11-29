"use server";

import { revalidatePath } from "next/cache";

import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { registrarAceite } from "@/lib/legal/aceite";

export type EstadoDoAceite = { erro?: string };

/** O aceite de uma versão nova dos documentos, pelo portão do layout. */
export async function aceitarAtualizacao(_anterior: EstadoDoAceite): Promise<EstadoDoAceite> {
  const user = await exigirUsuario();
  if (!(await registrarAceite(user.id))) {
    return { erro: (await textosDaRede()).t.portao.erro };
  }
  // `"layout"`: o portão vive no layout de /app, e é ele que precisa ser refeito.
  revalidatePath("/app", "layout");
  return {};
}
