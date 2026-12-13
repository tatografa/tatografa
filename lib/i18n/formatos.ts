import { FUSO, diaLocal } from "@/lib/domain/fuso";
import { langDe, type Idioma } from "@/lib/domain/idioma";

/**
 * Data, hora e número no idioma da pessoa, sempre no fuso do produto: o idioma
 * muda a forma de escrever a data, não o dia em que o treino aconteceu.
 *
 * Com o pivô para a rede (29/11) o `Intl` passou a fazer o português também —
 * as funções à mão existiam para o painel do personal, que saiu.
 */
export type Formatos = ReturnType<typeof formatos>;

const HOJE_ONTEM: Record<Idioma, { hoje: string; ontem: string }> = {
  pt: { hoje: "Hoje", ontem: "Ontem" },
  en: { hoje: "Today", ontem: "Yesterday" },
  es: { hoje: "Hoy", ontem: "Ayer" },
};

export function formatos(idioma: Idioma) {
  const locale = langDe(idioma);

  const numero = (valor: number) =>
    valor.toLocaleString(locale, { maximumFractionDigits: 1 });

  /** "Hoje", "Ontem" ou "seg, 2 de set". */
  const dia = (iso: string, agora: Date = new Date()) => {
    const d = diaLocal(iso);
    if (d === diaLocal(agora)) return HOJE_ONTEM[idioma].hoje;
    if (d === diaLocal(new Date(agora.getTime() - 86_400_000))) return HOJE_ONTEM[idioma].ontem;
    return semPontoFinal(
      new Intl.DateTimeFormat(locale, {
        timeZone: FUSO,
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(new Date(iso)),
    );
  };

  /** "18h20" em português; "18:20" nos outros. */
  const hora = (iso: string) => {
    const texto = new Intl.DateTimeFormat(locale, {
      timeZone: FUSO,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
    return idioma === "pt" ? texto.replace(":", "h") : texto;
  };

  return {
    idioma,
    numero,
    /** "62,5 kg" / "62.5 kg". */
    carga: (kg: number) => `${numero(kg)} kg`,
    dia,
    hora,
    /** "Hoje · 18h20". */
    quando: (iso: string, agora?: Date) => `${dia(iso, agora)} · ${hora(iso)}`,
    /** "45min", "1h", "1h05" — igual nos três idiomas. */
    duracao: (minutos: number) => {
      if (minutos < 60) return `${minutos}min`;
      const h = Math.floor(minutos / 60);
      const m = minutos % 60;
      return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
    },
    /**
     * Um dia de calendário (coluna `date`, "2026-12-13") curto: "13 de dez".
     * Formatado em UTC de propósito: o texto já **é** o dia, e passá-lo pelo
     * fuso de São Paulo o empurraria para o dia anterior.
     */
    diaDoCalendario: (data: string) =>
      semPontoFinal(
        new Intl.DateTimeFormat(locale, { timeZone: "UTC", day: "numeric", month: "short" }).format(
          new Date(`${data.slice(0, 10)}T00:00:00Z`),
        ),
      ),
    /** "29 de novembro de 2026". */
    dataPorExtenso: (iso: string) =>
      new Intl.DateTimeFormat(locale, {
        timeZone: FUSO,
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(iso)),
  };
}

/** "sept." e "lun." viram "sept" e "lun": abreviatura com ponto pesa no rótulo. */
function semPontoFinal(texto: string): string {
  return texto.replace(/\.(?=,|\s|$)/g, "");
}
