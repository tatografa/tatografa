import type { Idioma } from "@/lib/domain/idioma";

/**
 * Todo o texto da landing da rede (pivô de 29/11), nos três idiomas. Neutro: a
 * página (servidor) e o aviso de cookies (cliente) leem daqui.
 *
 * **O que ela promete é o que existe hoje**, e o que ainda não existe vem dito
 * como "em breve": os outros modos de desafio (ligas por frequência, volume e
 * recordes) e a conexão com relógios e apps de treino. Anunciar como pronto o
 * que não está é a mesma mentira das capturas do protótipo (01/10).
 *
 * **Posicionamento de 13/12 (pedido do Otávio): clube de desafios e diário de
 * treino, não rede social aberta.** O texto só entrou depois de existirem os
 * grupos fechados, o ranking por desafio e a conta privada (migration 0058). O
 * cartão Reps saiu da página: é estratégia, não promessa para quem chega.
 */
export type TextosDaLanding = {
  descricao: string;
  navegacao: { principal: string; rodape: string; idioma: string };
  entrar: string;
  criarConta: string;
  heroi: { selo: string; titulo: string; apoio: string; demonstracao: string };
  comoFunciona: { selo: string; titulo: string; passos: { titulo: string; texto: string }[] };
  pontos: { selo: string; titulo: string; texto: string; regras: string[] };
  integracoes: { selo: string; titulo: string; texto: string; emBreve: string };
  futuro: { selo: string; titulo: string; texto: string };
  fechamento: { titulo: string; texto: string };
  rodape: { termos: string; privacidade: string; cookies: string };
  /** O treino de exemplo do celular do herói. Ilustração, não pessoa real. */
  exemplo: { nome: string; usuario: string; quando: string; titulo: string; meta: string; exercicios: [string, string][]; pontos: string; curtidas: string; grupo: string };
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
  descricao: "Clube de desafios e diário de treino de musculação: registre o treino com foto e cargas, pontue a cada dia e desafie a sua turma.",
  navegacao: { principal: "Navegação principal", rodape: "Rodapé", idioma: "Idioma" },
  entrar: "Entrar",
  criarConta: "Criar conta grátis",
  heroi: {
    selo: "Clube de desafios e diário de treino",
    titulo: "Treinou? Registra. Pontua.",
    apoio: "Registre a foto do treino, anote suas cargas e desafie sua turma a manter a constância na academia.",
    demonstracao: "Exemplo de registro no Reps Club: um treino de peito e tríceps com foto, exercícios, cargas e pontos, feito num desafio.",
  },
  comoFunciona: {
    selo: "Como funciona",
    titulo: "Seu treino vale ponto. Sua constância vence o desafio.",
    passos: [
      { titulo: "Registre o treino", texto: "Tire a foto do treino pago e anote seus exercícios, séries e cargas — rápido, direto no app." },
      { titulo: "Desafie sua turma", texto: "Crie um grupo fechado com seus amigos ou parceiros de treino. Acompanhe o ranking, cobre quem faltou e comemore novos recordes." },
      { titulo: "Junte pontos e evolua", texto: "Cada dia treinado e registrado soma pontos no ranking. A constância vira hábito, e cada carga fica anotada no seu diário." },
    ],
  },
  pontos: {
    selo: "Pontos",
    titulo: "Constância vira pontuação.",
    texto: "Os pontos medem sua disciplina dia após dia e definem sua posição nos desafios. Regra simples, a mesma para todo mundo:",
    regras: [
      "+10 por dia treinado, registrado com foto ou vídeo",
      "+5 quando o registro lista os exercícios e cargas",
      "Conta um registro por dia",
    ],
  },
  integracoes: {
    selo: "Em breve · relógio e apps",
    titulo: "Traga o treino que você já registra.",
    texto: "Em breve você conecta o relógio ou o app onde anota o treino e importa exercícios, séries e carga automaticamente.",
    emBreve: "Hevy, Garmin, Apple Watch e Android",
  },
  futuro: {
    selo: "Em breve · Novidades",
    titulo: "Novos modos de desafio para sua turma.",
    texto: "Em breve você poderá criar ligas personalizadas por frequência semanal, volume total levantado ou recordes pessoais (PRs) com seus amigos.",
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
    curtidas: "24 apoios",
    grupo: "Constância de dezembro",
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
  descricao: "A challenge club and training diary for lifters: log your workout with photo and weights, score every day and challenge your crew.",
  navegacao: { principal: "Main navigation", rodape: "Footer", idioma: "Language" },
  entrar: "Sign in",
  criarConta: "Create a free account",
  heroi: {
    selo: "Challenge club and training diary",
    titulo: "Trained? Log it. Score.",
    apoio: "Log your workout photo, note your weights and challenge your crew to stay consistent at the gym.",
    demonstracao: "Example of a Reps Club log: a chest and triceps workout with a photo, exercises, weights and points, logged in a challenge.",
  },
  comoFunciona: {
    selo: "How it works",
    titulo: "Your workout scores points. Your consistency wins the challenge.",
    passos: [
      { titulo: "Log the workout", texto: "Snap a photo of the workout you just crushed and note your exercises, sets and weights — fast, right in the app." },
      { titulo: "Challenge your crew", texto: "Create a closed group with your friends or training partners. Follow the leaderboard, call out whoever skipped and celebrate new records." },
      { titulo: "Score and progress", texto: "Every day you train and log adds points on the leaderboard. Consistency becomes a habit, and every weight is noted in your diary." },
    ],
  },
  pontos: {
    selo: "Points",
    titulo: "Consistency becomes a score.",
    texto: "Points measure your discipline day after day and set your place in the challenges. A simple rule, the same for everyone:",
    regras: [
      "+10 for each day you train, logged with a photo or video",
      "+5 when the log lists the exercises and weights",
      "One log counts per day",
    ],
  },
  integracoes: {
    selo: "Coming soon · watch and apps",
    titulo: "Bring in the workout you already log.",
    texto: "Soon you'll connect the watch or app where you log your training and import exercises, sets and weights automatically.",
    emBreve: "Hevy, Garmin, Apple Watch and Android",
  },
  futuro: {
    selo: "Coming soon · What's new",
    titulo: "New challenge modes for your crew.",
    texto: "Soon you'll be able to create custom leagues by weekly frequency, total volume lifted or personal records (PRs) with your friends.",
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
    curtidas: "24 cheers",
    grupo: "December consistency",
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
  descricao: "Club de desafíos y diario de entrenamiento de musculación: registra el entrenamiento con foto y pesos, suma puntos cada día y desafía a tu grupo.",
  navegacao: { principal: "Navegación principal", rodape: "Pie de página", idioma: "Idioma" },
  entrar: "Entrar",
  criarConta: "Crear cuenta gratis",
  heroi: {
    selo: "Club de desafíos y diario de entrenamiento",
    titulo: "¿Entrenaste? Registra. Suma.",
    apoio: "Registra la foto del entrenamiento, anota tus pesos y desafía a tu grupo a mantener la constancia en el gimnasio.",
    demonstracao: "Ejemplo de registro en Reps Club: un entrenamiento de pecho y tríceps con foto, ejercicios, pesos y puntos, hecho en un desafío.",
  },
  comoFunciona: {
    selo: "Cómo funciona",
    titulo: "Tu entrenamiento suma puntos. Tu constancia gana el desafío.",
    passos: [
      { titulo: "Registra el entrenamiento", texto: "Saca la foto del entrenamiento cumplido y anota tus ejercicios, series y pesos — rápido, directo en la app." },
      { titulo: "Desafía a tu grupo", texto: "Crea un grupo cerrado con tus amigos o compañeros de entrenamiento. Sigue el ranking, reclama a quien faltó y celebra nuevos récords." },
      { titulo: "Suma puntos y evoluciona", texto: "Cada día entrenado y registrado suma puntos en el ranking. La constancia se vuelve hábito, y cada peso queda anotado en tu diario." },
    ],
  },
  pontos: {
    selo: "Puntos",
    titulo: "La constancia se vuelve puntuación.",
    texto: "Los puntos miden tu disciplina día tras día y definen tu posición en los desafíos. Una regla simple, la misma para todos:",
    regras: [
      "+10 por cada día entrenado, registrado con foto o video",
      "+5 cuando el registro lista los ejercicios y pesos",
      "Cuenta un registro por día",
    ],
  },
  integracoes: {
    selo: "Próximamente · reloj y apps",
    titulo: "Trae el entrenamiento que ya registras.",
    texto: "Pronto conectarás el reloj o la app donde anotas tu entrenamiento e importarás ejercicios, series y peso automáticamente.",
    emBreve: "Hevy, Garmin, Apple Watch y Android",
  },
  futuro: {
    selo: "Próximamente · Novedades",
    titulo: "Nuevos modos de desafío para tu grupo.",
    texto: "Pronto podrás crear ligas personalizadas por frecuencia semanal, volumen total levantado o récords personales (PRs) con tus amigos.",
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
    curtidas: "24 apoyos",
    grupo: "Constancia de diciembre",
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
