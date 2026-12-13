import type { Idioma } from "@/lib/domain/idioma";

import { VERSAO_DOS_DOCUMENTOS, type Documento } from "./documentos";
import { PRIVACIDADE_EN, TERMOS_EN } from "./en";
import { PRIVACIDADE_ES, TERMOS_ES } from "./es";
import { PRIVACIDADE } from "./privacidade";
import { TERMOS } from "./termos";

/**
 * Os dois documentos em cada idioma, e o texto da moldura em volta deles.
 *
 * **O português é o que vale** (decisão do Otávio, 05/10): inglês e espanhol
 * são tradução de referência, e a página diz isso no topo, antes da primeira
 * seção. É o português que o aceite grava — a versão em `term_acceptances` é a
 * data do texto em português, e uma tradução não tem versão própria.
 */
export const DOCUMENTOS: Record<Idioma, Record<Documento["slug"], Documento>> = {
  pt: { termos: TERMOS, privacidade: PRIVACIDADE },
  en: { termos: TERMOS_EN, privacidade: PRIVACIDADE_EN },
  es: { termos: TERMOS_ES, privacidade: PRIVACIDADE_ES },
};

export type MolduraDoDocumento = {
  idioma: string;
  /** "Versão de {data}". */
  versao: string;
  /** O outro documento, no link do cabeçalho. */
  outro: Record<Documento["slug"], string>;
  /** Só existe na tradução: o aviso de que o português é o que vale. */
  referencia?: { texto: string; link: string };
};

export const MOLDURA_DO_DOCUMENTO: Record<Idioma, MolduraDoDocumento> = {
  pt: {
    idioma: "Idioma",
    versao: "Versão de {data}",
    outro: { termos: "Política de privacidade", privacidade: "Termos de uso" },
  },
  en: {
    idioma: "Language",
    versao: "Version of {data}",
    outro: { termos: "Privacy policy", privacidade: "Terms of use" },
    referencia: {
      texto:
        "This translation is provided for reference only. The legally binding version is the Portuguese one, and it prevails in case of any difference.",
      link: "Read in Portuguese",
    },
  },
  es: {
    idioma: "Idioma",
    versao: "Versión del {data}",
    outro: { termos: "Política de privacidad", privacidade: "Términos de uso" },
    referencia: {
      texto:
        "Esta traducción es solo de referencia. La versión con validez jurídica es la que está en portugués, y prevalece ante cualquier diferencia.",
      link: "Leer en portugués",
    },
  },
};

/**
 * O que o portão de re-aceite diz em inglês e espanhol.
 *
 * Mesma regra dos documentos: é tradução de referência de `O_QUE_MUDOU` e
 * `O_QUE_NAO_MUDA`, e o aceite grava a versão em português. **Quem sobe a
 * versão escreve as três frases** — sem a tradução nova, o portão cai no
 * português, que é melhor que mostrar a frase da versão anterior.
 */
export const O_QUE_MUDOU_TRADUZIDO: Record<
  Idioma,
  { versao: string; oQueMudou: string; oQueNaoMuda: string } | null
> = {
  pt: null,
  en: {
    versao: "2026-12-13",
    oQueMudou:
      "Challenge groups and private accounts are here. You choose where each log shows up: on your profile (for everyone, or only friends if your account is private) and/or in a closed group that only members see, with a points leaderboard. The terms and the policy explain who sees what.",
    oQueNaoMuda:
      "Your account, your logs and your points stay as they are: nothing you've already posted changed who sees it. To continue, confirm that you've read the new text.",
  },
  es: {
    versao: "2026-12-13",
    oQueMudou:
      "Llegaron los grupos de desafío y la cuenta privada. Tú eliges dónde aparece cada registro: en tu perfil (para todos, o solo para amigos si tu cuenta es privada) y/o en un grupo cerrado que solo ven sus miembros, con ranking por puntos. Los términos y la política explican quién ve cada cosa.",
    oQueNaoMuda:
      "Tu cuenta, tus registros y tus puntos siguen como están: nada de lo que ya publicaste cambió de quién lo ve. Para seguir, confirma que leíste el texto nuevo.",
  },
};

/** A tradução do portão, se for da versão vigente; senão, nulo (cai no português). */
export function oQueMudouNoIdioma(idioma: Idioma) {
  const traducao = O_QUE_MUDOU_TRADUZIDO[idioma];
  return traducao && traducao.versao === VERSAO_DOS_DOCUMENTOS ? traducao : null;
}
