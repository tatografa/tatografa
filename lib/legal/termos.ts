import { OPERADOR, type Documento } from "./documentos";

/**
 * Termos de uso da rede (pivô de 29/11/2026) — **rascunho para revisão do
 * Otávio**. Três pontos delicados, e por isso vêm cedo e sem rodeio: o que a
 * pessoa posta é público para a rede; o Reps Club não orienta treino; e ponto
 * não é dinheiro.
 */
export const TERMOS: Documento = {
  slug: "termos",
  titulo: "Termos de uso",
  resumo: "As regras da rede: o que você posta, quem vê, como funcionam os pontos e o que é responsabilidade de cada um.",
  secoes: [
    {
      titulo: "O que é o Reps Club",
      paragrafos: [
        "Um diário de treino com desafios. Você registra o treino que fez — a foto ou o vídeo, os exercícios, as séries —, segue quem treina com você, curte, comenta e cria grupos de desafio — abertos ou fechados — para desafiar a sua turma. Cada dia treinado e registrado rende pontos.",
        `Quem opera o serviço é ${OPERADOR.nome}. Para falar com a gente: ${OPERADOR.contato}.`,
      ],
    },
    {
      titulo: "O Reps Club não orienta treino",
      paragrafos: [
        "**Não somos serviço de saúde.** Não damos orientação médica, nutricional nem de treinamento. O que aparece aqui é o registro do que cada pessoa diz que fez, não recomendação — o treino de outra pessoa não é o seu.",
        "Antes de começar ou mudar um programa de exercícios, procure um médico e, se puder, um profissional de educação física. Se sentir dor, tontura ou qualquer coisa fora do comum, pare.",
      ],
    },
    {
      titulo: "Sua conta",
      paragrafos: [
        "Qualquer pessoa com 18 anos ou mais cria a própria conta, com e-mail, senha e um @usuario.",
        "A senha é sua e não se empresta. Se desconfiar que alguém acessou sua conta, troque a senha e avise a gente.",
        "O @usuario é o seu endereço na rede. Não use o nome ou a marca de outra pessoa ou empresa para se passar por ela.",
      ],
    },
    {
      titulo: "O que você posta",
      paragrafos: [
        "**Você escolhe onde cada registro aparece.** No seu perfil, ele fica visível para qualquer pessoa com conta no Reps Club — ou só para amigos (quem você segue e segue você de volta), se a sua conta for privada. Num grupo, para os membros do grupo. Pode marcar os dois. O seu perfil (nome, @, bio e foto) é visto por todo mundo com conta. Registre só o que você aceita que essas pessoas vejam.",
        "Quem está num grupo com você vê o que você registra nele, inclusive se sair ou for removido depois — o que já foi registrado fica no grupo até você apagar.",
        "O conteúdo continua sendo seu. Você nos dá permissão para guardar e mostrar as fotos e os vídeos na rede, e reduzir o tamanho das fotos para exibir, e só para isso. Apagou, sai da rede.",
        "Não poste: foto ou vídeo de outra pessoa sem a autorização dela, nudez, conteúdo sexual, violência, ódio, assédio, propaganda enganosa, nem nada ilegal. Removemos o que desrespeitar isto, e podemos suspender a conta de quem insistir.",
      ],
    },
    {
      titulo: "Pontos",
      paragrafos: [
        "Os pontos registram a sua constância. Hoje: **10 pontos por dia treinado e postado com foto ou vídeo, e mais 5 quando a publicação lista os exercícios**. Conta uma publicação por dia. Apagou a publicação, os pontos dela saem do saldo.",
        "**Desafios:** o ranking de um grupo soma os pontos dos registros feitos nele, entre o início e o fim do desafio, com a mesma regra — um dia conta uma vez. Quem cria o grupo escolhe as datas, o nome, a foto e se ele é aberto (qualquer pessoa entra pela busca) ou fechado (quem acha o grupo pede para entrar, e quem criou aceita ou recusa); troca o link de convite, remove membros e pode apagar o grupo. O nome, a foto e o tipo do grupo aparecem na busca para toda a rede: escolha um nome e uma foto que todos possam ver. Desafio não tem prêmio do Reps Club; combinado entre os membros é entre eles.",
        "**Ponto não é dinheiro.** Não se compra, não se vende, não se transfere para outra pessoa e não se troca por dinheiro. Hoje o saldo não compra nada.",
        "Quando os pontos puderem ser trocados por produtos ou descontos, isso virá com um regulamento próprio, que diz o que se troca, por quanto e até quando — e você será avisado antes.",
        "Podemos mudar a regra de pontuação, sempre avisando no app. **Treino inventado, foto ou vídeo que não é do treino, conta duplicada ou qualquer forma de enganar a pontuação** cancela os pontos ganhos assim, e pode suspender a conta.",
      ],
    },
    {
      titulo: "Apps e relógios conectados",
      paragrafos: [
        "A conexão com outros apps de treino e com relógios ainda não está disponível. Quando estiver, ela será escolha sua, vai se desfazer quando você quiser, e o uso daquele app seguirá os termos dele.",
        "E nada será postado sozinho: um treino trazido de outro app só vai aparecer na rede quando você escolher postá-lo.",
      ],
    },
    {
      titulo: "O que não é permitido",
      paragrafos: [
        "Tentar acessar dados de outras pessoas ou registros de grupos de que você não faz parte, automatizar contas, coletar dados da rede em massa, sobrecarregar o serviço ou contornar as travas de segurança e de pontuação.",
      ],
    },
    {
      titulo: "Disponibilidade e responsabilidade",
      paragrafos: [
        "O Reps Club está em construção. Pode ficar fora do ar, mudar ou perder funcionalidades. Fazemos o possível para não perder o que você postou, mas não prometemos que o serviço será ininterrupto.",
        "Não respondemos pelo que outras pessoas postam, nem por lesão decorrente de treino — inclusive treino copiado de outra publicação.",
      ],
    },
    {
      titulo: "Encerrar a conta",
      paragrafos: [
        `Você pode apagar qualquer publicação a qualquer momento. Para encerrar a conta e apagar tudo o que é seu, escreva para ${OPERADOR.contato}: respondemos em até 15 dias. Os pontos de uma conta encerrada deixam de existir.`,
      ],
    },
    {
      titulo: "Mudanças nestes termos",
      paragrafos: [
        "Se mudarmos algo relevante, avisamos no app e pedimos seu aceite de novo. A data da versão está no fim desta página.",
        "**Mudou em 14 de dezembro de 2026:** a publicação aceita vídeo, além de foto; o feed mostra também registros de quem você não segue; e os grupos ganharam foto, busca e o tipo aberto ou fechado, com pedido para entrar.",
        "**Mudou em 13 de dezembro de 2026:** chegaram os grupos de desafio, com ranking por pontos, e a conta privada. Cada registro aparece onde você escolher.",
        "**Mudou em 29 de novembro de 2026:** o Reps Club deixou de ser uma ferramenta de personal e aluno e virou uma rede social de treino, com perfil público, seguidores e pontos.",
      ],
    },
    {
      titulo: "Lei e foro",
      paragrafos: [
        "Estes termos seguem a lei brasileira. Fica eleito o foro do domicílio de quem usa o serviço, como manda o Código de Defesa do Consumidor.",
      ],
    },
  ],
};
