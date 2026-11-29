import "server-only";

import { cache } from "react";

import { formatos } from "@/lib/i18n/formatos";
import { idiomaAtual } from "@/lib/i18n/idioma-atual";

import { TEXTOS_DA_REDE } from "./rede";

/**
 * O idioma, o texto e os formatos do app para esta requisição — o layout, a
 * página e a Server Action leem o mesmo cookie, e ler uma vez basta.
 */
export const textosDaRede = cache(async () => {
  const idioma = await idiomaAtual();
  return { idioma, t: TEXTOS_DA_REDE[idioma], f: formatos(idioma) };
});
