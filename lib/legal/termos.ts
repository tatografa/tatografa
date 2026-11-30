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
        "Uma rede social de treino. Você posta o treino que fez — a foto, os exercícios, as séries —, segue quem treina com você, curte e comenta. Cada dia treinado e postado rende pontos.",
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
        "**O que você publica fica visível para qualquer pessoa com conta no Reps Club**: a foto, o título, a legenda, os exercícios e as séries, além do seu perfil (nome, @, bio e foto). Poste só o que você aceita que a rede veja.",
        "O conteúdo continua sendo seu. Você nos dá permissão para guardar, mostrar e reduzir o tamanho das fotos para exibir na rede, e só para isso. Apagou, sai da rede.",
        "Não poste: foto de outra pessoa sem a autorização dela, nudez, conteúdo sexual, violência, ódio, assédio, propaganda enganosa, nem nada ilegal. Removemos o que desrespeitar isto, e podemos suspender a conta de quem insistir.",
      ],
    },
    {
      titulo: "Pontos",
      paragrafos: [
        "Os pontos registram a sua constância. Hoje: **10 pontos por dia treinado e postado com foto, e mais 5 quando a publicação lista os exercícios**. Conta uma publicação por dia. Apagou a publicação, os pontos dela saem do saldo.",
        "**Ponto não é dinheiro.** Não se compra, não se vende, não se transfere para outra pessoa e não se troca por dinheiro. Hoje o saldo não compra nada.",
        "Quando os pontos puderem ser trocados por produtos ou descontos, isso virá com um regulamento próprio, que diz o que se troca, por quanto e até quando — e você será avisado antes.",
        "Podemos mudar a regra de pontuação, sempre avisando no app. **Treino inventado, foto que não é do treino, conta duplicada ou qualquer forma de enganar a pontuação** cancela os pontos ganhos assim, e pode suspender a conta.",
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
        "Tentar acessar dados de outras pessoas, automatizar contas, coletar dados da rede em massa, sobrecarregar o serviço ou contornar as travas de segurança e de pontuação.",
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
