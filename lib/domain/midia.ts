/**
 * Foto ou vídeo na publicação. Neutro: o formulário (cliente), a ação e a
 * consulta (servidor) usam as mesmas regras.
 *
 * A coluna continua `publicacoes.foto_path` — o vídeo ocupa o lugar da foto e
 * pontua como ela —, e o tipo sai da extensão do arquivo, que é escolhida pelo
 * servidor ao gerar o endereço de envio (`prepararEnvioDeVideo`). O bucket
 * recusa o que não for imagem ou vídeo dos tipos abaixo (0062).
 */

/** Tipo do vídeo → extensão do arquivo no bucket. */
export const TIPOS_DE_VIDEO: Readonly<Record<string, string>> = {
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
};

/** 50 MB: o teto de um arquivo no plano do Supabase, e o do bucket (0062). */
export const TAMANHO_MAXIMO_DO_VIDEO = 50 * 1024 * 1024;

/** Um minuto basta para uma série; mais que isso pesa no celular de quem assiste. */
export const DURACAO_MAXIMA_DO_VIDEO = 60;

/** O caminho aponta para um vídeo? */
export function ehVideo(caminho: string | null | undefined): boolean {
  return Boolean(caminho && /\.(mp4|mov|webm)$/i.test(caminho));
}

/**
 * Um caminho de vídeo válido na pasta de quem publica: `<perfil>/<uuid>.<ext>`.
 * O banco confere de novo que o arquivo subiu de verdade para essa pasta.
 */
export function caminhoDeVideoValido(caminho: string, perfilId: string): boolean {
  const [pasta, nome, ...resto] = caminho.split("/");
  return (
    !resto.length &&
    pasta === perfilId &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|mov|webm)$/.test(nome ?? "")
  );
}
