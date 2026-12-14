/**
 * Termos de uso e política de privacidade, como dado.
 *
 * Ficam num módulo neutro — sem `"use client"` e sem `server-only` — porque
 * três lugares precisam deles: as páginas públicas (servidor), o rodapé
 * (servidor) e o formulário de onboarding (cliente, que precisa da **versão**
 * para mandar junto com o aceite). Texto aprovado em duas cópias sai de
 * sincronia na primeira revisão.
 *
 * ---
 *
 * **A versão é a data da última revisão do texto, e é ela que fica gravada no
 * aceite** (`term_acceptances.versao`). Mudou o texto de forma relevante,
 * muda a data — e os aceites antigos passam a valer para uma versão que não é
 * mais a vigente, que é exatamente o que se quer saber depois.
 *
 * Corrigir uma vírgula não é mudar a versão. Mudar o que se coleta, com quem
 * se compartilha ou por quanto tempo se guarda, é.
 */
export const VERSAO_DOS_DOCUMENTOS = "2026-12-14";

/**
 * O que mudou nesta versão, em uma frase, para o portão de re-aceite.
 *
 * Fica junto da versão porque é a mesma decisão: quem sobe a data escreve a
 * frase. Portão que diz "atualizamos os documentos" e mais nada faz o usuário
 * clicar sem ler, o que é o contrário de consentimento. Com o pivô para a rede
 * (29/11) não há mais dois papéis, e a frase é uma só. Versão de 14/12: vídeo
 * na publicação e o feed aberto a quem você não segue (migration 0062).
 */
export const O_QUE_MUDOU =
  "Agora dá para postar o treino com vídeo, além de foto, e o feed mostra também registros de quem você ainda não segue — os de quem você segue vêm primeiro. Os grupos ganharam foto e busca: nome, foto e datas de qualquer grupo aparecem para toda a rede, e grupo fechado recebe pedidos para entrar. Com a conta privada, os seus registros continuam só para amigos.";

/** O que **não** muda — a frase que o portão mostra abaixo de `O_QUE_MUDOU`. */
export const O_QUE_NAO_MUDA =
  "Sua conta, seus registros e seus pontos continuam como estão, e quem pode ver cada registro não mudou. Para seguir, confirme que você leu o texto novo.";

/**
 * Quem responde pelo dado.
 *
 * **Isto é rascunho e precisa da confirmação do Otávio.** Na LGPD, controlador
 * é quem decide o que se faz com o dado — na rede, só quem opera o Reps Club.
 *
 * Se o Reps Club virar empresa, trocar por razão social e CNPJ.
 */
export const OPERADOR = {
  nome: "Reps Club",
  /*
   * Endereço do produto, no domínio próprio (`repsclub.com.br`, na Hostinger).
   * Não é o e-mail pessoal do Otávio de propósito: página aberta com endereço
   * pessoal convida spam, e a política precisa de um canal que sobreviva a
   * quem opera o serviço mudar.
   *
   * **A caixa precisa existir de verdade antes do piloto** — é para cá que vêm
   * pedido de exclusão e de cópia de dados, com prazo de resposta escrito na
   * própria política.
   */
  contato: "contato@repsclub.com.br",
} as const;

export type Documento = {
  slug: "termos" | "privacidade";
  titulo: string;
  resumo: string;
  /** `ancora`: para outra tela apontar direto para a seção (`/privacidade#…`). */
  secoes: { titulo: string; paragrafos: string[]; ancora?: string }[];
};
