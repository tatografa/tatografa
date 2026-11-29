import type { Idioma } from "@/lib/domain/idioma";

/**
 * Todo o texto da landing da rede (pivô de 29/11), nos três idiomas. Neutro: a
 * página (servidor) e o aviso de cookies (cliente) leem daqui.
 *
 * **O que ela promete é o que existe hoje**, e o que ainda não existe vem dito
 * como "em breve": a loja de pontos, o cartão Reps, o Garmin e os relógios do
 * app nativo. Anunciar como pronto o que não está é a mesma mentira das
 * capturas do protótipo (01/10).
 */
export type TextosDaLanding = {
  descricao: string;
  navegacao: { principal: string; rodape: string; idioma: string };
  entrar: string;
  criarConta: string;
  heroi: { selo: string; titulo: string; apoio: string; demonstracao: string };
  comoFunciona: { selo: string; titulo: string; passos: { titulo: string; texto: string }[] };
  pontos: { selo: string; titulo: string; texto: string; regras: string[] };
  integracoes: { selo: string; titulo: string; texto: string; agora: string; emBreve: string };
  futuro: { selo: string; titulo: string; texto: string };
  fechamento: { titulo: string; texto: string };
  rodape: { termos: string; privacidade: string; cookies: string };
  /** O treino de exemplo do celular do herói. Ilustração, não pessoa real. */
  exemplo: { nome: string; usuario: string; quando: string; titulo: string; meta: string; exercicios: [string, string][]; pontos: string; curtidas: string };
  cookies: {
    regiao: string;
    titulo: string;
    texto: string;
    saibaMais: string;
    recusar: string;
    aceitar: string;
  };
};

const pt: TextosDaLanding = {
  descricao: "A rede social de quem treina musculação: poste o treino, siga quem treina com você e junte pontos.",
  navegacao: { principal: "Navegação principal", rodape: "Rodapé", idioma: "Idioma" },
  entrar: "Entrar",
  criarConta: "Criar conta grátis",
  heroi: {
    selo: "Rede social de treino",
    titulo: "Treinou? Posta. Pontua.",
    apoio: "Poste a foto e os exercícios do treino, siga quem treina com você e junte pontos a cada dia de academia.",
    demonstracao: "Exemplo de publicação no Reps Club: um treino de peito e tríceps com foto, exercícios e pontos.",
  },
  comoFunciona: {
    selo: "Como funciona",
    titulo: "Seu treino merece plateia.",
    passos: [
      { titulo: "Poste o treino", texto: "A foto da academia, o nome do treino e os exercícios — com as séries, se quiser. Ou importe do Hevy." },
      { titulo: "Siga a sua turma", texto: "Quem treina com você aparece no seu feed. Curta, comente, cobre quem sumiu." },
      { titulo: "Junte pontos", texto: "Cada dia treinado e postado com foto vale pontos. A constância vira saldo." },
    ],
  },
  pontos: {
    selo: "Pontos",
    titulo: "Constância vira saldo.",
    texto: "Os pontos registram o que você fez, dia após dia. Regra simples, a mesma para todo mundo:",
    regras: [
      "+10 por dia treinado, postado com foto",
      "+5 quando a publicação lista os exercícios",
      "Conta uma publicação por dia",
    ],
  },
  integracoes: {
    selo: "Relógio e apps",
    titulo: "Traga o treino que você já registra.",
    texto: "Conecte o app onde você anota o treino e poste com exercícios, séries e carga já preenchidos.",
    agora: "Hevy · já funciona",
    emBreve: "Garmin, Apple Watch e Android · em breve",
  },
  futuro: {
    selo: "Em breve",
    titulo: "Pontos que viram produto. E desconto no cartão Reps.",
    texto: "Os pontos que você junta agora vão poder ser trocados por produtos fitness e por desconto no cartão Reps, o cartão da comunidade.",
  },
  fechamento: { titulo: "O próximo treino já conta.", texto: "Crie a conta em menos de um minuto." },
  rodape: { termos: "Termos", privacidade: "Privacidade", cookies: "Cookies" },
  exemplo: {
    nome: "Marina Alves",
    usuario: "@marina.treina",
    quando: "Hoje · 19h40",
    titulo: "Peito e tríceps",
    meta: "1h05 · 5 exercícios · 18 séries",
    exercicios: [
      ["Supino reto", "4 séries · 45 kg × 8"],
      ["Crucifixo inclinado", "3 séries · 14 kg × 12"],
      ["Tríceps na polia", "4 séries · 25 kg × 12"],
    ],
    pontos: "+15 pontos",
    curtidas: "24 curtidas",
  },
  cookies: {
    regiao: "Aviso de cookies",
    titulo: "Cookies",
    texto:
      "Usamos cookies essenciais para o site funcionar e manter você conectado. Cookies de medição de uso só entram se você aceitar — e nunca usamos cookies de publicidade.",
    saibaMais: "Saiba mais",
    recusar: "Recusar",
    aceitar: "Aceitar",
  },
};

const en: TextosDaLanding = {
  descricao: "The social network for people who lift: post your workout, follow the people you train with and earn points.",
  navegacao: { principal: "Main navigation", rodape: "Footer", idioma: "Language" },
  entrar: "Sign in",
  criarConta: "Create a free account",
  heroi: {
    selo: "Social network for training",
    titulo: "Trained? Post it. Score.",
    apoio: "Post your workout photo and exercises, follow the people you train with and earn points for every gym day.",
    demonstracao: "Example of a Reps Club post: a chest and triceps workout with a photo, exercises and points.",
  },
  comoFunciona: {
    selo: "How it works",
    titulo: "Your workout deserves an audience.",
    passos: [
      { titulo: "Post the workout", texto: "Your gym photo, the workout name and the exercises — with sets, if you like. Or import it from Hevy." },
      { titulo: "Follow your crew", texto: "The people you train with show up in your feed. Like, comment, nudge whoever went missing." },
      { titulo: "Earn points", texto: "Every day you train and post with a photo earns points. Consistency becomes a balance." },
    ],
  },
  pontos: {
    selo: "Points",
    titulo: "Consistency becomes a balance.",
    texto: "Points record what you did, day after day. A simple rule, the same for everyone:",
    regras: [
      "+10 for each day you train and post with a photo",
      "+5 when the post lists the exercises",
      "One post counts per day",
    ],
  },
  integracoes: {
    selo: "Watch and apps",
    titulo: "Bring in the workout you already log.",
    texto: "Connect the app where you log your training and post with exercises, sets and weights already filled in.",
    agora: "Hevy · works today",
    emBreve: "Garmin, Apple Watch and Android · coming soon",
  },
  futuro: {
    selo: "Coming soon",
    titulo: "Points that turn into products. And discounts on the Reps card.",
    texto: "The points you earn now will be redeemable for fitness products and for discounts on the Reps card, the community's card.",
  },
  fechamento: { titulo: "Your next workout already counts.", texto: "Create your account in under a minute." },
  rodape: { termos: "Terms", privacidade: "Privacy", cookies: "Cookies" },
  exemplo: {
    nome: "Marina Alves",
    usuario: "@marina.treina",
    quando: "Today · 19:40",
    titulo: "Chest and triceps",
    meta: "1h05 · 5 exercises · 18 sets",
    exercicios: [
      ["Bench press", "4 sets · 45 kg × 8"],
      ["Incline fly", "3 sets · 14 kg × 12"],
      ["Cable triceps", "4 sets · 25 kg × 12"],
    ],
    pontos: "+15 points",
    curtidas: "24 likes",
  },
  cookies: {
    regiao: "Cookie notice",
    titulo: "Cookies",
    texto:
      "We use essential cookies to keep the site working and keep you signed in. Usage-measurement cookies only come in if you accept — and we never use advertising cookies.",
    saibaMais: "Learn more",
    recusar: "Decline",
    aceitar: "Accept",
  },
};

const es: TextosDaLanding = {
  descricao: "La red social de quienes entrenan musculación: publica tu entrenamiento, sigue a quien entrena contigo y junta puntos.",
  navegacao: { principal: "Navegación principal", rodape: "Pie de página", idioma: "Idioma" },
  entrar: "Entrar",
  criarConta: "Crear cuenta gratis",
  heroi: {
    selo: "Red social de entrenamiento",
    titulo: "¿Entrenaste? Publica. Suma.",
    apoio: "Publica la foto y los ejercicios del entrenamiento, sigue a quien entrena contigo y junta puntos cada día de gimnasio.",
    demonstracao: "Ejemplo de publicación en Reps Club: un entrenamiento de pecho y tríceps con foto, ejercicios y puntos.",
  },
  comoFunciona: {
    selo: "Cómo funciona",
    titulo: "Tu entrenamiento merece público.",
    passos: [
      { titulo: "Publica el entrenamiento", texto: "La foto del gimnasio, el nombre del entrenamiento y los ejercicios — con las series, si quieres. O impórtalo de Hevy." },
      { titulo: "Sigue a tu grupo", texto: "Quien entrena contigo aparece en tu feed. Da me gusta, comenta, reclama a quien desapareció." },
      { titulo: "Junta puntos", texto: "Cada día entrenado y publicado con foto suma puntos. La constancia se vuelve saldo." },
    ],
  },
  pontos: {
    selo: "Puntos",
    titulo: "La constancia se vuelve saldo.",
    texto: "Los puntos registran lo que hiciste, día tras día. Una regla simple, la misma para todos:",
    regras: [
      "+10 por cada día entrenado y publicado con foto",
      "+5 cuando la publicación lista los ejercicios",
      "Cuenta una publicación por día",
    ],
  },
  integracoes: {
    selo: "Reloj y apps",
    titulo: "Trae el entrenamiento que ya registras.",
    texto: "Conecta la app donde anotas tu entrenamiento y publica con ejercicios, series y peso ya completos.",
    agora: "Hevy · ya funciona",
    emBreve: "Garmin, Apple Watch y Android · próximamente",
  },
  futuro: {
    selo: "Próximamente",
    titulo: "Puntos que se vuelven productos. Y descuentos en la tarjeta Reps.",
    texto: "Los puntos que juntas ahora podrán canjearse por productos fitness y por descuentos en la tarjeta Reps, la tarjeta de la comunidad.",
  },
  fechamento: { titulo: "Tu próximo entrenamiento ya cuenta.", texto: "Crea tu cuenta en menos de un minuto." },
  rodape: { termos: "Términos", privacidade: "Privacidad", cookies: "Cookies" },
  exemplo: {
    nome: "Marina Alves",
    usuario: "@marina.treina",
    quando: "Hoy · 19:40",
    titulo: "Pecho y tríceps",
    meta: "1h05 · 5 ejercicios · 18 series",
    exercicios: [
      ["Press de banca", "4 series · 45 kg × 8"],
      ["Aperturas inclinadas", "3 series · 14 kg × 12"],
      ["Tríceps en polea", "4 series · 25 kg × 12"],
    ],
    pontos: "+15 puntos",
    curtidas: "24 me gusta",
  },
  cookies: {
    regiao: "Aviso de cookies",
    titulo: "Cookies",
    texto:
      "Usamos cookies esenciales para que el sitio funcione y mantenerte conectado. Las cookies de medición de uso solo entran si aceptas — y nunca usamos cookies de publicidad.",
    saibaMais: "Más información",
    recusar: "Rechazar",
    aceitar: "Aceptar",
  },
};

export const TEXTOS_DA_LANDING: Record<Idioma, TextosDaLanding> = { pt, en, es };
