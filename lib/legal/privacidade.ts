import { OPERADOR, type Documento } from "./documentos";

/**
 * Política de privacidade da rede (pivô de 29/11/2026) — **rascunho para
 * revisão do Otávio**. Contrato com a tela (14/09): cada verbo daqui precisa de
 * uma tela que o faça. Mudou o português, muda `en.ts` e `es.ts` no mesmo
 * commit, com as mesmas âncoras.
 */
export const PRIVACIDADE: Documento = {
  slug: "privacidade",
  titulo: "Política de privacidade",
  resumo: "O que o Reps Club guarda sobre você, quem vê cada coisa e como apagar.",
  secoes: [
    {
      titulo: "Quem cuida dos seus dados",
      paragrafos: [
        `${OPERADOR.nome} é quem decide o que se faz com os dados da rede (controlador, na LGPD). Para qualquer pedido sobre os seus dados: ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "O que guardamos",
      paragrafos: [
        "**Conta:** e-mail e senha (a senha é guardada cifrada; ninguém a lê).",
        "**Perfil:** nome, @usuario, bio e foto de perfil — os três últimos, se você preencher.",
        "**Publicações:** a foto, o título, a legenda, a duração, os exercícios e as séries (repetições e carga) e a data.",
        "**Rede:** quem você segue e quem segue você, suas curtidas e seus comentários.",
        "**Pontos:** o extrato do que você ganhou e do que foi estornado.",
        "**Apps conectados:** se você conectar o Hevy, a chave de acesso dele, guardada cifrada. Os treinos de lá só passam pelo Reps Club quando você abre a lista ou escolhe postar um.",
      ],
    },
    {
      titulo: "Quem vê cada coisa",
      paragrafos: [
        "**Qualquer pessoa com conta no Reps Club vê** o seu perfil (nome, @, bio, foto, quantos treinos, seguidores e seguindo), as suas publicações inteiras, as curtidas e os comentários. Quem não tem conta não vê nada disso.",
        "**Só você vê** o seu e-mail, o seu saldo e o extrato de pontos, e a conexão com o Hevy.",
        "Conta privada e bloqueio de pessoas ainda não existem. Até existirem, poste só o que você aceita que a rede veja.",
        "Não vendemos dado nenhum e não mostramos anúncio.",
      ],
    },
    {
      titulo: "Para que usamos",
      paragrafos: [
        "Para fazer a rede funcionar: mostrar o que você posta, montar o seu feed com quem você segue, contar os pontos e trazer o treino do app que você conectou. A base legal é a execução do contrato que estes termos descrevem.",
        "Não usamos seus dados para treinar inteligência artificial nem para perfil de publicidade.",
      ],
    },
    {
      titulo: "Quem nos ajuda a guardar",
      paragrafos: [
        "O banco de dados e as fotos ficam no Supabase, em servidores em São Paulo. O site roda na Vercel, e os e-mails da conta (confirmação e recuperação de senha) saem pela Hostinger. Eles guardam e transportam os dados por nós, e não os usam para nada próprio.",
        "Quando você conecta o Hevy, o Reps Club fala com o Hevy em seu nome, com a chave que você deu.",
      ],
    },
    {
      titulo: "Por quanto tempo",
      paragrafos: [
        "Enquanto a sua conta existir. Uma publicação apagada sai na hora, com a foto. O extrato de pontos guarda o estorno de uma publicação apagada (o número, não a publicação).",
        "Quando a conta é encerrada, apagamos tudo o que é seu em até 15 dias, salvo o que a lei obrigar a manter.",
      ],
    },
    {
      titulo: "Seus direitos",
      paragrafos: [
        "Você pode ver e corrigir o seu perfil a qualquer momento, em Perfil → Editar perfil, e apagar qualquer publicação ou comentário seu.",
        `Para pedir uma cópia dos seus dados, o encerramento da conta ou qualquer outro direito da LGPD, escreva para ${OPERADOR.contato}. Respondemos em até 15 dias.`,
      ],
    },
    {
      titulo: "Cookies",
      ancora: "cookies",
      paragrafos: [
        "Hoje só usamos cookies **essenciais**: o da sua sessão (para você continuar logado), o do idioma que você escolheu e o que guarda a sua resposta ao aviso de cookies. Nenhum deles identifica você para terceiros.",
        "Se um dia usarmos ferramenta de medição de uso, ela só vai carregar se você tiver aceitado no aviso. Para mudar a resposta, use o link “Cookies” no rodapé da página inicial.",
      ],
    },
    {
      titulo: "Se você entrou na lista pelo site",
      ancora: "contato-pelo-site",
      paragrafos: [
        "Até 29/11/2026 a página inicial tinha o campo “Entrar na lista”, para quem ainda não usava o Reps Club. Ele guardou o seu e-mail e de qual versão da página você veio — mais nada —, e serve só para a gente escrever para você.",
        `Para ver ou apagar, escreva para ${OPERADOR.contato}. Apagamos em até 15 dias.`,
      ],
    },
    {
      titulo: "Se você usou o Reps Club antes de 29/11/2026",
      paragrafos: [
        "Até 29 de novembro de 2026 o Reps Club era uma ferramenta de personal e aluno. Os dados daquele produto (programas, sessões, reavaliações, agenda, anotações) não aparecem mais em tela nenhuma. Eles são exportados, guardados em arquivo para quem pedir uma cópia, e depois apagados do banco.",
        `Se quiser a cópia, ou que apaguemos antes, escreva para ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "Menores de idade",
      paragrafos: ["O Reps Club é para pessoas com 18 anos ou mais."],
    },
    {
      titulo: "Mudanças nesta política",
      paragrafos: [
        "Se mudarmos o que guardamos, para quê, com quem compartilhamos ou por quanto tempo, avisamos no app e pedimos seu aceite de novo. A data da versão está no fim desta página.",
        "**Mudou em 29 de novembro de 2026:** o Reps Club virou uma rede social de treino. O perfil e as publicações passam a ser visíveis para qualquer pessoa com conta, e entram os seguidores, os pontos e a conexão com o Hevy.",
      ],
    },
  ],
};
