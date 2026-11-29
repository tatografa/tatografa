import type { Idioma } from "@/lib/domain/idioma";
import type { Plural } from "@/lib/i18n/texto";

/**
 * Todo o texto do app da rede (pivô de 29/11), nos três idiomas.
 *
 * Neutro: a página (servidor) lê `TEXTOS_DA_REDE[idioma]`; o componente cliente
 * recebe **só o dicionário do idioma escolhido** pelo provedor do layout —
 * importar os três num componente cliente poria as três línguas no JavaScript
 * de quem abre o app na academia.
 *
 * O que não se traduz: o que a pessoa escreveu (título, legenda, comentário) e
 * o nome dos exercícios, que vem do catálogo ou do Hevy como veio.
 */
export type TextosDaRede = {
  nav: {
    rotulo: string;
    feed: string;
    explorar: string;
    publicar: string;
    pontos: string;
    perfil: string;
  };
  offline: string;
  erro: { titulo: string; apoio: string; tentar: string; codigo: string };
  naoEncontrado: { titulo: string; apoio: string; voltar: string };
  portao: {
    titulo: string;
    lerPolitica: string;
    lerTermos: string;
    aceitar: string;
    registrando: string;
    versao: string;
    erro: string;
  };
  bemVindo: {
    titulo: string;
    apoio: string;
    nome: string;
    usuario: string;
    usuarioAjuda: string;
    botao: string;
    salvando: string;
  };
  feed: {
    titulo: string;
    vazioTitulo: string;
    vazioApoio: string;
    sugestoes: string;
    publicarPrimeiro: string;
    fimDoFeed: string;
  };
  publicacao: {
    curtir: string;
    descurtir: string;
    curtidas: Plural;
    comentarios: Plural;
    comentar: string;
    comentarioPlaceholder: string;
    enviar: string;
    apagarComentario: string;
    semComentarios: string;
    apagar: string;
    apagarTitulo: string;
    apagarApoio: string;
    apagarConfirmar: string;
    cancelar: string;
    exercicios: Plural;
    series: Plural;
    viaHevy: string;
    rendeu: string;
    semFoto: string;
    voltar: string;
    serie: string;
    reps: string;
    pontosGanhos: string;
    pontosNaoNesse: string;
  };
  publicar: {
    titulo: string;
    foto: string;
    fotoAjuda: string;
    trocarFoto: string;
    tirarFoto: string;
    nomeDoTreino: string;
    nomePlaceholder: string;
    duracao: string;
    duracaoAjuda: string;
    exercicios: string;
    exerciciosAjuda: string;
    exercicioPlaceholder: string;
    adicionarExercicio: string;
    removerExercicio: string;
    adicionarSerie: string;
    removerSerie: string;
    repeticoes: string;
    carga: string;
    legenda: string;
    legendaPlaceholder: string;
    botao: string;
    publicando: string;
    previsao: string;
    previsaoSemFoto: string;
    importarDoHevy: string;
    importadoDoHevy: string;
    erros: {
      titulo: string;
      foto: string;
      envio: string;
      jaImportado: string;
      generico: string;
    };
  };
  explorar: {
    titulo: string;
    busca: string;
    buscar: string;
    semResultado: string;
    pessoas: string;
    recentes: string;
    nadaAinda: string;
  };
  perfil: {
    seguir: string;
    seguindo: string;
    deixarDeSeguir: string;
    seguidores: Plural;
    seguindoN: string;
    treinos: Plural;
    editar: string;
    integracoes: string;
    vazioMeu: string;
    vazioOutro: string;
    voce: string;
  };
  editar: {
    titulo: string;
    foto: string;
    trocarFoto: string;
    removerFoto: string;
    nome: string;
    usuario: string;
    usuarioAjuda: string;
    bio: string;
    bioPlaceholder: string;
    salvar: string;
    salvando: string;
    salvo: string;
    idioma: string;
    conta: string;
    sair: string;
    saindo: string;
    excluir: string;
    erros: {
      nome: string;
      usuario: string;
      usuarioOcupado: string;
      bio: string;
      foto: string;
      generico: string;
    };
  };
  integracoes: {
    titulo: string;
    apoio: string;
    hevyNome: string;
    hevyApoio: string;
    hevyComoObter: string;
    hevyChave: string;
    hevyConectar: string;
    hevyConectando: string;
    hevyConectado: string;
    hevyDesconectar: string;
    hevyUltimos: string;
    hevyPostar: string;
    hevyJaPostado: string;
    hevyNenhum: string;
    indisponivel: string;
    emBreve: string;
    garminApoio: string;
    appleApoio: string;
    androidApoio: string;
    erros: { chave: string; rede: string; formato: string; vazia: string };
  };
  pontos: {
    titulo: string;
    saldo: string;
    pontos: Plural;
    unidade: Plural;
    comoGanhar: string;
    regraFoto: string;
    regraExercicios: string;
    regraUmPorDia: string;
    regraEstorno: string;
    extrato: string;
    extratoVazio: string;
    motivoTreino: string;
    motivoEstorno: string;
    publicacaoApagada: string;
    emBreveTitulo: string;
    emBreveApoio: string;
  };
};

const pt: TextosDaRede = {
  nav: {
    rotulo: "Navegação",
    feed: "Feed",
    explorar: "Explorar",
    publicar: "Postar treino",
    pontos: "Pontos",
    perfil: "Perfil",
  },
  offline: "Sem conexão. O que você já abriu continua aqui; postar espera o sinal voltar.",
  erro: {
    titulo: "Não conseguimos carregar isto",
    apoio: "Pode ser a conexão. Tente de novo em instantes.",
    tentar: "Tentar de novo",
    codigo: "Código do erro",
  },
  naoEncontrado: {
    titulo: "Não encontramos essa página",
    apoio: "O endereço pode ter mudado, ou a publicação foi apagada.",
    voltar: "Voltar ao feed",
  },
  portao: {
    titulo: "Atualizamos os termos e a política de privacidade",
    lerPolitica: "Ler a política de privacidade",
    lerTermos: "Ler os termos de uso",
    aceitar: "Li e aceito",
    registrando: "Registrando…",
    versao: "Versão",
    erro: "Não conseguimos registrar seu aceite agora. Tente de novo.",
  },
  bemVindo: {
    titulo: "Escolha seu @",
    apoio: "É o seu endereço na rede: quem quiser te seguir procura por ele.",
    nome: "Nome",
    usuario: "Usuário",
    usuarioAjuda: "De 3 a 20 caracteres: letras minúsculas, números, ponto e _.",
    botao: "Entrar na rede",
    salvando: "Salvando…",
  },
  feed: {
    titulo: "Feed",
    vazioTitulo: "Seu feed começa quando você segue alguém",
    vazioApoio: "Siga quem treina com você — os treinos dessas pessoas aparecem aqui.",
    sugestoes: "Quem está postando",
    publicarPrimeiro: "Postar meu primeiro treino",
    fimDoFeed: "Isso é tudo por enquanto.",
  },
  publicacao: {
    curtir: "Curtir",
    descurtir: "Descurtir",
    curtidas: { um: "1 curtida", outros: "{n} curtidas" },
    comentarios: { um: "1 comentário", outros: "{n} comentários" },
    comentar: "Comentar",
    comentarioPlaceholder: "Escreva um comentário…",
    enviar: "Enviar",
    apagarComentario: "Apagar comentário",
    semComentarios: "Ninguém comentou ainda.",
    apagar: "Apagar publicação",
    apagarTitulo: "Apagar esta publicação?",
    apagarApoio: "A foto, os exercícios, as curtidas e os comentários somem. Os pontos que ela rendeu voltam no extrato.",
    apagarConfirmar: "Apagar",
    cancelar: "Cancelar",
    exercicios: { um: "1 exercício", outros: "{n} exercícios" },
    series: { um: "1 série", outros: "{n} séries" },
    viaHevy: "via Hevy",
    rendeu: "+{n} pontos",
    semFoto: "Treino sem foto",
    voltar: "Feed",
    serie: "Série",
    reps: "reps",
    pontosGanhos: "Publicado! +{n} pontos.",
    pontosNaoNesse: "Publicado! Hoje você já pontuou — amanhã tem mais.",
  },
  publicar: {
    titulo: "Postar treino",
    foto: "Foto do treino",
    fotoAjuda: "É a foto que vale pontos.",
    trocarFoto: "Trocar foto",
    tirarFoto: "Tirar ou escolher foto",
    nomeDoTreino: "Nome do treino",
    nomePlaceholder: "Peito e tríceps",
    duracao: "Duração (minutos)",
    duracaoAjuda: "Opcional.",
    exercicios: "Exercícios",
    exerciciosAjuda: "Listar o que você fez rende +5 pontos. Séries são opcionais.",
    exercicioPlaceholder: "Supino reto",
    adicionarExercicio: "Adicionar exercício",
    removerExercicio: "Remover exercício",
    adicionarSerie: "Série",
    removerSerie: "Remover série",
    repeticoes: "Reps",
    carga: "kg",
    legenda: "Legenda",
    legendaPlaceholder: "Como foi o treino?",
    botao: "Publicar",
    publicando: "Publicando…",
    previsao: "Se for sua primeira publicação com foto hoje, rende {n} pontos.",
    previsaoSemFoto: "Sem foto, a publicação não rende pontos.",
    importarDoHevy: "Importar do Hevy",
    importadoDoHevy: "Treino importado do Hevy. Falta a foto.",
    erros: {
      titulo: "Dê um nome ao treino.",
      foto: "Não conseguimos ler essa foto. Tente outra.",
      envio: "Não conseguimos enviar a foto. Tente de novo.",
      jaImportado: "Esse treino do Hevy já foi postado.",
      generico: "Não conseguimos publicar agora. Tente de novo.",
    },
  },
  explorar: {
    titulo: "Explorar",
    busca: "Buscar pessoas por nome ou @",
    buscar: "Buscar",
    semResultado: "Ninguém com esse nome ou @.",
    pessoas: "Pessoas",
    recentes: "Treinos recentes na rede",
    nadaAinda: "Ninguém postou ainda. Seja a primeira pessoa.",
  },
  perfil: {
    seguir: "Seguir",
    seguindo: "Seguindo",
    deixarDeSeguir: "Deixar de seguir",
    seguidores: { um: "seguidor", outros: "seguidores" },
    seguindoN: "seguindo",
    treinos: { um: "treino", outros: "treinos" },
    editar: "Editar perfil",
    integracoes: "Relógio e apps",
    vazioMeu: "Você ainda não postou nenhum treino.",
    vazioOutro: "Nenhum treino postado ainda.",
    voce: "Você",
  },
  editar: {
    titulo: "Editar perfil",
    foto: "Foto de perfil",
    trocarFoto: "Trocar foto",
    removerFoto: "Remover foto",
    nome: "Nome",
    usuario: "Usuário",
    usuarioAjuda: "De 3 a 20 caracteres: letras minúsculas, números, ponto e _.",
    bio: "Bio",
    bioPlaceholder: "Treino, objetivo, academia…",
    salvar: "Salvar",
    salvando: "Salvando…",
    salvo: "Perfil salvo.",
    idioma: "Idioma do app",
    conta: "Conta",
    sair: "Sair",
    saindo: "Saindo…",
    excluir: "Para excluir sua conta e tudo o que você postou, escreva para contato@repsclub.com.br.",
    erros: {
      nome: "Informe seu nome (até 60 caracteres).",
      usuario: "Use de 3 a 20 caracteres: letras minúsculas, números, ponto e _.",
      usuarioOcupado: "Esse @ já é de outra pessoa.",
      bio: "A bio pode ter até 160 caracteres.",
      foto: "Não conseguimos trocar a foto. Tente outra.",
      generico: "Não conseguimos salvar agora. Tente de novo.",
    },
  },
  integracoes: {
    titulo: "Relógio e apps",
    apoio: "Traga o treino que você já registra em outro lugar, com exercícios e séries.",
    hevyNome: "Hevy",
    hevyApoio: "Importa os treinos do Hevy com exercícios, séries, repetições e carga.",
    hevyComoObter: "A chave fica no Hevy, em Settings → Developer (precisa do Hevy Pro).",
    hevyChave: "Chave da API do Hevy",
    hevyConectar: "Conectar",
    hevyConectando: "Conferindo…",
    hevyConectado: "Conectado",
    hevyDesconectar: "Desconectar",
    hevyUltimos: "Seus últimos treinos no Hevy",
    hevyPostar: "Postar este",
    hevyJaPostado: "Já postado",
    hevyNenhum: "Nenhum treino no Hevy ainda.",
    indisponivel: "A integração ainda não está ligada neste ambiente.",
    emBreve: "Em breve",
    garminApoio: "Treinos de força do seu relógio Garmin.",
    appleApoio: "Apple Watch e Apple Saúde, pelo app para iPhone.",
    androidApoio: "Galaxy Watch, Pixel Watch e Health Connect, pelo app para Android.",
    erros: {
      chave: "O Hevy recusou essa chave. Confira e cole de novo.",
      rede: "Não conseguimos falar com o Hevy agora. Tente de novo.",
      formato: "O Hevy respondeu num formato que não reconhecemos.",
      vazia: "Cole a chave da API.",
    },
  },
  pontos: {
    titulo: "Pontos",
    saldo: "Seu saldo",
    pontos: { um: "1 ponto", outros: "{n} pontos" },
    unidade: { um: "ponto", outros: "pontos" },
    comoGanhar: "Como ganhar",
    regraFoto: "+10 por dia treinado, postado com foto.",
    regraExercicios: "+5 quando a publicação lista os exercícios.",
    regraUmPorDia: "Conta uma publicação por dia: a primeira com foto.",
    regraEstorno: "Apagou a publicação, os pontos dela saem do saldo.",
    extrato: "Extrato",
    extratoVazio: "Seu primeiro treino postado com foto aparece aqui.",
    motivoTreino: "Treino",
    motivoEstorno: "Estorno",
    publicacaoApagada: "Publicação apagada",
    emBreveTitulo: "Em breve: trocar pontos",
    emBreveApoio: "Seus pontos vão virar produtos fitness e desconto no cartão Reps. Tudo o que você junta agora conta.",
  },
};

const en: TextosDaRede = {
  nav: {
    rotulo: "Navigation",
    feed: "Feed",
    explorar: "Explore",
    publicar: "Post a workout",
    pontos: "Points",
    perfil: "Profile",
  },
  offline: "You're offline. What you've opened stays here; posting waits for the signal.",
  erro: {
    titulo: "We couldn't load this",
    apoio: "It may be the connection. Try again in a moment.",
    tentar: "Try again",
    codigo: "Error code",
  },
  naoEncontrado: {
    titulo: "We couldn't find this page",
    apoio: "The address may have changed, or the post was deleted.",
    voltar: "Back to the feed",
  },
  portao: {
    titulo: "We updated the terms and the privacy policy",
    lerPolitica: "Read the privacy policy",
    lerTermos: "Read the terms of use",
    aceitar: "I've read it and accept",
    registrando: "Saving…",
    versao: "Version",
    erro: "We couldn't record your acceptance right now. Try again.",
  },
  bemVindo: {
    titulo: "Pick your @",
    apoio: "It's your address on the network: people find you by it.",
    nome: "Name",
    usuario: "Username",
    usuarioAjuda: "3 to 20 characters: lowercase letters, numbers, dot and _.",
    botao: "Join the network",
    salvando: "Saving…",
  },
  feed: {
    titulo: "Feed",
    vazioTitulo: "Your feed starts when you follow someone",
    vazioApoio: "Follow the people you train with — their workouts show up here.",
    sugestoes: "Who's posting",
    publicarPrimeiro: "Post my first workout",
    fimDoFeed: "That's all for now.",
  },
  publicacao: {
    curtir: "Like",
    descurtir: "Unlike",
    curtidas: { um: "1 like", outros: "{n} likes" },
    comentarios: { um: "1 comment", outros: "{n} comments" },
    comentar: "Comment",
    comentarioPlaceholder: "Write a comment…",
    enviar: "Send",
    apagarComentario: "Delete comment",
    semComentarios: "No comments yet.",
    apagar: "Delete post",
    apagarTitulo: "Delete this post?",
    apagarApoio: "The photo, exercises, likes and comments go away. The points it earned are reversed in your history.",
    apagarConfirmar: "Delete",
    cancelar: "Cancel",
    exercicios: { um: "1 exercise", outros: "{n} exercises" },
    series: { um: "1 set", outros: "{n} sets" },
    viaHevy: "via Hevy",
    rendeu: "+{n} points",
    semFoto: "Workout without a photo",
    voltar: "Feed",
    serie: "Set",
    reps: "reps",
    pontosGanhos: "Posted! +{n} points.",
    pontosNaoNesse: "Posted! You've already scored today — more tomorrow.",
  },
  publicar: {
    titulo: "Post a workout",
    foto: "Workout photo",
    fotoAjuda: "The photo is what earns points.",
    trocarFoto: "Change photo",
    tirarFoto: "Take or choose a photo",
    nomeDoTreino: "Workout name",
    nomePlaceholder: "Chest and triceps",
    duracao: "Duration (minutes)",
    duracaoAjuda: "Optional.",
    exercicios: "Exercises",
    exerciciosAjuda: "Listing what you did earns +5 points. Sets are optional.",
    exercicioPlaceholder: "Bench press",
    adicionarExercicio: "Add exercise",
    removerExercicio: "Remove exercise",
    adicionarSerie: "Set",
    removerSerie: "Remove set",
    repeticoes: "Reps",
    carga: "kg",
    legenda: "Caption",
    legendaPlaceholder: "How did it go?",
    botao: "Post",
    publicando: "Posting…",
    previsao: "If it's your first post with a photo today, it earns {n} points.",
    previsaoSemFoto: "Without a photo, the post earns no points.",
    importarDoHevy: "Import from Hevy",
    importadoDoHevy: "Workout imported from Hevy. Add your photo.",
    erros: {
      titulo: "Give the workout a name.",
      foto: "We couldn't read this photo. Try another one.",
      envio: "We couldn't upload the photo. Try again.",
      jaImportado: "This Hevy workout has already been posted.",
      generico: "We couldn't post right now. Try again.",
    },
  },
  explorar: {
    titulo: "Explore",
    busca: "Search people by name or @",
    buscar: "Search",
    semResultado: "No one with that name or @.",
    pessoas: "People",
    recentes: "Recent workouts on the network",
    nadaAinda: "No one has posted yet. Be the first.",
  },
  perfil: {
    seguir: "Follow",
    seguindo: "Following",
    deixarDeSeguir: "Unfollow",
    seguidores: { um: "follower", outros: "followers" },
    seguindoN: "following",
    treinos: { um: "workout", outros: "workouts" },
    editar: "Edit profile",
    integracoes: "Watch and apps",
    vazioMeu: "You haven't posted a workout yet.",
    vazioOutro: "No workouts posted yet.",
    voce: "You",
  },
  editar: {
    titulo: "Edit profile",
    foto: "Profile photo",
    trocarFoto: "Change photo",
    removerFoto: "Remove photo",
    nome: "Name",
    usuario: "Username",
    usuarioAjuda: "3 to 20 characters: lowercase letters, numbers, dot and _.",
    bio: "Bio",
    bioPlaceholder: "Training, goal, gym…",
    salvar: "Save",
    salvando: "Saving…",
    salvo: "Profile saved.",
    idioma: "App language",
    conta: "Account",
    sair: "Sign out",
    saindo: "Signing out…",
    excluir: "To delete your account and everything you posted, write to contato@repsclub.com.br.",
    erros: {
      nome: "Enter your name (up to 60 characters).",
      usuario: "Use 3 to 20 characters: lowercase letters, numbers, dot and _.",
      usuarioOcupado: "That @ already belongs to someone else.",
      bio: "Your bio can have up to 160 characters.",
      foto: "We couldn't change the photo. Try another one.",
      generico: "We couldn't save right now. Try again.",
    },
  },
  integracoes: {
    titulo: "Watch and apps",
    apoio: "Bring in the workout you already log somewhere else, with exercises and sets.",
    hevyNome: "Hevy",
    hevyApoio: "Imports your Hevy workouts with exercises, sets, reps and weight.",
    hevyComoObter: "The key is in Hevy, under Settings → Developer (requires Hevy Pro).",
    hevyChave: "Hevy API key",
    hevyConectar: "Connect",
    hevyConectando: "Checking…",
    hevyConectado: "Connected",
    hevyDesconectar: "Disconnect",
    hevyUltimos: "Your latest Hevy workouts",
    hevyPostar: "Post this one",
    hevyJaPostado: "Already posted",
    hevyNenhum: "No Hevy workouts yet.",
    indisponivel: "This integration isn't turned on in this environment yet.",
    emBreve: "Coming soon",
    garminApoio: "Strength workouts from your Garmin watch.",
    appleApoio: "Apple Watch and Apple Health, through the iPhone app.",
    androidApoio: "Galaxy Watch, Pixel Watch and Health Connect, through the Android app.",
    erros: {
      chave: "Hevy rejected this key. Check it and paste it again.",
      rede: "We couldn't reach Hevy right now. Try again.",
      formato: "Hevy answered in a format we don't recognize.",
      vazia: "Paste the API key.",
    },
  },
  pontos: {
    titulo: "Points",
    saldo: "Your balance",
    pontos: { um: "1 point", outros: "{n} points" },
    unidade: { um: "point", outros: "points" },
    comoGanhar: "How to earn",
    regraFoto: "+10 for each day you train and post with a photo.",
    regraExercicios: "+5 when the post lists the exercises.",
    regraUmPorDia: "One post counts per day: the first one with a photo.",
    regraEstorno: "Delete a post and its points come off your balance.",
    extrato: "History",
    extratoVazio: "Your first workout posted with a photo shows up here.",
    motivoTreino: "Workout",
    motivoEstorno: "Reversal",
    publicacaoApagada: "Deleted post",
    emBreveTitulo: "Coming soon: redeem points",
    emBreveApoio: "Your points will turn into fitness products and discounts on the Reps card. Everything you earn now counts.",
  },
};

const es: TextosDaRede = {
  nav: {
    rotulo: "Navegación",
    feed: "Feed",
    explorar: "Explorar",
    publicar: "Publicar entrenamiento",
    pontos: "Puntos",
    perfil: "Perfil",
  },
  offline: "Sin conexión. Lo que ya abriste sigue aquí; publicar espera a que vuelva la señal.",
  erro: {
    titulo: "No pudimos cargar esto",
    apoio: "Puede ser la conexión. Inténtalo de nuevo en un momento.",
    tentar: "Intentar de nuevo",
    codigo: "Código del error",
  },
  naoEncontrado: {
    titulo: "No encontramos esta página",
    apoio: "La dirección pudo haber cambiado, o la publicación se borró.",
    voltar: "Volver al feed",
  },
  portao: {
    titulo: "Actualizamos los términos y la política de privacidad",
    lerPolitica: "Leer la política de privacidad",
    lerTermos: "Leer los términos de uso",
    aceitar: "Lo leí y acepto",
    registrando: "Registrando…",
    versao: "Versión",
    erro: "No pudimos registrar tu aceptación ahora. Inténtalo de nuevo.",
  },
  bemVindo: {
    titulo: "Elige tu @",
    apoio: "Es tu dirección en la red: quien quiera seguirte te busca por ella.",
    nome: "Nombre",
    usuario: "Usuario",
    usuarioAjuda: "De 3 a 20 caracteres: minúsculas, números, punto y _.",
    botao: "Entrar a la red",
    salvando: "Guardando…",
  },
  feed: {
    titulo: "Feed",
    vazioTitulo: "Tu feed empieza cuando sigues a alguien",
    vazioApoio: "Sigue a quien entrena contigo: sus entrenamientos aparecen aquí.",
    sugestoes: "Quién está publicando",
    publicarPrimeiro: "Publicar mi primer entrenamiento",
    fimDoFeed: "Eso es todo por ahora.",
  },
  publicacao: {
    curtir: "Me gusta",
    descurtir: "Quitar me gusta",
    curtidas: { um: "1 me gusta", outros: "{n} me gusta" },
    comentarios: { um: "1 comentario", outros: "{n} comentarios" },
    comentar: "Comentar",
    comentarioPlaceholder: "Escribe un comentario…",
    enviar: "Enviar",
    apagarComentario: "Borrar comentario",
    semComentarios: "Nadie comentó todavía.",
    apagar: "Borrar publicación",
    apagarTitulo: "¿Borrar esta publicación?",
    apagarApoio: "La foto, los ejercicios, los me gusta y los comentarios desaparecen. Los puntos que sumó se revierten en tu historial.",
    apagarConfirmar: "Borrar",
    cancelar: "Cancelar",
    exercicios: { um: "1 ejercicio", outros: "{n} ejercicios" },
    series: { um: "1 serie", outros: "{n} series" },
    viaHevy: "vía Hevy",
    rendeu: "+{n} puntos",
    semFoto: "Entrenamiento sin foto",
    voltar: "Feed",
    serie: "Serie",
    reps: "reps",
    pontosGanhos: "¡Publicado! +{n} puntos.",
    pontosNaoNesse: "¡Publicado! Hoy ya sumaste — mañana hay más.",
  },
  publicar: {
    titulo: "Publicar entrenamiento",
    foto: "Foto del entrenamiento",
    fotoAjuda: "La foto es lo que suma puntos.",
    trocarFoto: "Cambiar foto",
    tirarFoto: "Tomar o elegir foto",
    nomeDoTreino: "Nombre del entrenamiento",
    nomePlaceholder: "Pecho y tríceps",
    duracao: "Duración (minutos)",
    duracaoAjuda: "Opcional.",
    exercicios: "Ejercicios",
    exerciciosAjuda: "Listar lo que hiciste suma +5 puntos. Las series son opcionales.",
    exercicioPlaceholder: "Press de banca",
    adicionarExercicio: "Agregar ejercicio",
    removerExercicio: "Quitar ejercicio",
    adicionarSerie: "Serie",
    removerSerie: "Quitar serie",
    repeticoes: "Reps",
    carga: "kg",
    legenda: "Descripción",
    legendaPlaceholder: "¿Cómo te fue?",
    botao: "Publicar",
    publicando: "Publicando…",
    previsao: "Si es tu primera publicación con foto de hoy, suma {n} puntos.",
    previsaoSemFoto: "Sin foto, la publicación no suma puntos.",
    importarDoHevy: "Importar de Hevy",
    importadoDoHevy: "Entrenamiento importado de Hevy. Falta la foto.",
    erros: {
      titulo: "Ponle un nombre al entrenamiento.",
      foto: "No pudimos leer esta foto. Prueba con otra.",
      envio: "No pudimos subir la foto. Inténtalo de nuevo.",
      jaImportado: "Ese entrenamiento de Hevy ya se publicó.",
      generico: "No pudimos publicar ahora. Inténtalo de nuevo.",
    },
  },
  explorar: {
    titulo: "Explorar",
    busca: "Buscar personas por nombre o @",
    buscar: "Buscar",
    semResultado: "Nadie con ese nombre o @.",
    pessoas: "Personas",
    recentes: "Entrenamientos recientes en la red",
    nadaAinda: "Nadie publicó todavía. Sé la primera persona.",
  },
  perfil: {
    seguir: "Seguir",
    seguindo: "Siguiendo",
    deixarDeSeguir: "Dejar de seguir",
    seguidores: { um: "seguidor", outros: "seguidores" },
    seguindoN: "siguiendo",
    treinos: { um: "entrenamiento", outros: "entrenamientos" },
    editar: "Editar perfil",
    integracoes: "Reloj y apps",
    vazioMeu: "Todavía no publicaste ningún entrenamiento.",
    vazioOutro: "Todavía no hay entrenamientos publicados.",
    voce: "Tú",
  },
  editar: {
    titulo: "Editar perfil",
    foto: "Foto de perfil",
    trocarFoto: "Cambiar foto",
    removerFoto: "Quitar foto",
    nome: "Nombre",
    usuario: "Usuario",
    usuarioAjuda: "De 3 a 20 caracteres: minúsculas, números, punto y _.",
    bio: "Bio",
    bioPlaceholder: "Entrenamiento, objetivo, gimnasio…",
    salvar: "Guardar",
    salvando: "Guardando…",
    salvo: "Perfil guardado.",
    idioma: "Idioma de la app",
    conta: "Cuenta",
    sair: "Salir",
    saindo: "Saliendo…",
    excluir: "Para borrar tu cuenta y todo lo que publicaste, escribe a contato@repsclub.com.br.",
    erros: {
      nome: "Escribe tu nombre (hasta 60 caracteres).",
      usuario: "Usa de 3 a 20 caracteres: minúsculas, números, punto y _.",
      usuarioOcupado: "Ese @ ya es de otra persona.",
      bio: "La bio puede tener hasta 160 caracteres.",
      foto: "No pudimos cambiar la foto. Prueba con otra.",
      generico: "No pudimos guardar ahora. Inténtalo de nuevo.",
    },
  },
  integracoes: {
    titulo: "Reloj y apps",
    apoio: "Trae el entrenamiento que ya registras en otro lado, con ejercicios y series.",
    hevyNome: "Hevy",
    hevyApoio: "Importa tus entrenamientos de Hevy con ejercicios, series, repeticiones y peso.",
    hevyComoObter: "La clave está en Hevy, en Settings → Developer (requiere Hevy Pro).",
    hevyChave: "Clave de la API de Hevy",
    hevyConectar: "Conectar",
    hevyConectando: "Verificando…",
    hevyConectado: "Conectado",
    hevyDesconectar: "Desconectar",
    hevyUltimos: "Tus últimos entrenamientos en Hevy",
    hevyPostar: "Publicar este",
    hevyJaPostado: "Ya publicado",
    hevyNenhum: "Todavía no hay entrenamientos en Hevy.",
    indisponivel: "La integración todavía no está activada en este entorno.",
    emBreve: "Próximamente",
    garminApoio: "Entrenamientos de fuerza de tu reloj Garmin.",
    appleApoio: "Apple Watch y Apple Salud, con la app para iPhone.",
    androidApoio: "Galaxy Watch, Pixel Watch y Health Connect, con la app para Android.",
    erros: {
      chave: "Hevy rechazó esta clave. Revísala y pégala de nuevo.",
      rede: "No pudimos hablar con Hevy ahora. Inténtalo de nuevo.",
      formato: "Hevy respondió en un formato que no reconocemos.",
      vazia: "Pega la clave de la API.",
    },
  },
  pontos: {
    titulo: "Puntos",
    saldo: "Tu saldo",
    pontos: { um: "1 punto", outros: "{n} puntos" },
    unidade: { um: "punto", outros: "puntos" },
    comoGanhar: "Cómo sumar",
    regraFoto: "+10 por cada día que entrenas y publicas con foto.",
    regraExercicios: "+5 cuando la publicación lista los ejercicios.",
    regraUmPorDia: "Cuenta una publicación por día: la primera con foto.",
    regraEstorno: "Si borras la publicación, sus puntos salen del saldo.",
    extrato: "Historial",
    extratoVazio: "Tu primer entrenamiento publicado con foto aparece aquí.",
    motivoTreino: "Entrenamiento",
    motivoEstorno: "Reversión",
    publicacaoApagada: "Publicación borrada",
    emBreveTitulo: "Próximamente: canjear puntos",
    emBreveApoio: "Tus puntos se convertirán en productos fitness y descuentos en la tarjeta Reps. Todo lo que sumas ahora cuenta.",
  },
};

export const TEXTOS_DA_REDE: Record<Idioma, TextosDaRede> = { pt, en, es };
