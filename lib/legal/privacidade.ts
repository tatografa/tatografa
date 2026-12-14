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
        "**Publicações:** a foto ou o vídeo, o título, a legenda, a duração, os exercícios e as séries (repetições e carga) e a data.",
        "**Rede:** quem você segue e quem segue você, suas curtidas e seus comentários, e se a sua conta é privada.",
        "**Grupos:** os grupos de desafio que você criou ou em que entrou (nome, foto, datas, se é aberto ou fechado e membros), os pedidos para entrar que você fez e em que grupos cada registro seu foi feito.",
        "**Pontos:** o extrato do que você ganhou e do que foi estornado.",
      ],
    },
    {
      titulo: "Quem vê cada coisa",
      paragrafos: [
        "**O seu perfil** (nome, @, bio, foto, quantos treinos, seguidores e seguindo) é visto por qualquer pessoa com conta no Reps Club, mesmo com a conta privada. Quem não tem conta não vê nada.",
        "**Os registros do seu perfil**, com as curtidas e os comentários, são vistos por qualquer pessoa com conta — ou, com a **conta privada** ligada, só por amigos: quem você segue e segue você de volta. Eles aparecem também no feed de quem não te segue — a conta privada tira você dali.",
        "**O registro feito num grupo** é visto pelos membros daquele grupo, e só por eles se você não marcar também o perfil. **O grupo:** o nome, a foto, as datas, quantos membros tem, quem criou e se é aberto ou fechado aparecem na busca de grupos para qualquer pessoa com conta. Quem são os membros e o ranking, só os membros veem. Quando você pede para entrar num grupo fechado, quem criou o grupo vê o seu pedido.",
        "**Só você vê** o seu e-mail, o seu saldo e o extrato de pontos. O ranking de um grupo mostra só os pontos dos registros feitos nele, dentro das datas do desafio.",
        "Bloqueio de pessoas ainda não existe.",
        "Não vendemos dado nenhum e não mostramos anúncio.",
      ],
    },
    {
      titulo: "Para que usamos",
      paragrafos: [
        "Para fazer a rede funcionar: mostrar o que você posta para quem pode ver, montar o seu feed com quem você segue e com os seus grupos, contar os pontos e montar o ranking dos desafios. A base legal é a execução do contrato que estes termos descrevem.",
        "Não usamos seus dados para treinar inteligência artificial nem para perfil de publicidade.",
      ],
    },
    {
      titulo: "Quem nos ajuda a guardar",
      paragrafos: [
        "O banco de dados, as fotos e os vídeos ficam no Supabase, em servidores em São Paulo. O site roda na Vercel, e os e-mails da conta (confirmação e recuperação de senha) saem pela Hostinger. Eles guardam e transportam os dados por nós, e não os usam para nada próprio."
      ],
    },
    {
      titulo: "Por quanto tempo",
      paragrafos: [
        "Enquanto a sua conta existir. Uma publicação apagada sai na hora, com a foto ou o vídeo. O extrato de pontos guarda o estorno de uma publicação apagada (o número, não a publicação).",
        "Quem sai de um grupo, ou é removido por quem o criou, deixa de ver o grupo; os registros que já fez nele continuam visíveis para os membros até serem apagados. Um grupo apagado some para todos, e cada registro continua com quem registrou.",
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
        "**Mudou em 14 de dezembro de 2026:** a publicação aceita vídeo; os registros do perfil aparecem também no feed de quem não te segue (a conta privada tira você dali); e os grupos aparecem na busca — nome, foto, datas, quantos membros, quem criou e se é aberto ou fechado.",
        "**Mudou em 13 de dezembro de 2026:** chegaram os grupos de desafio e a conta privada. Cada registro aparece onde você escolher — no perfil e/ou em grupos fechados —, e a conta privada mostra os registros do perfil só para amigos.",
        "**Mudou em 29 de novembro de 2026:** o Reps Club virou uma rede social de treino. O perfil e as publicações passam a ser visíveis para qualquer pessoa com conta, e entram os seguidores e os pontos.",
      ],
    },
  ],
};
