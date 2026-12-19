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
 * o nome dos exercícios, que vem do catálogo como veio.
 */
export type TextosDaRede = {
  nav: {
    rotulo: string;
    feed: string;
    explorar: string;
    publicar: string;
    pontos: string;
    perfil: string;
    grupos: string;
    novidades: Plural;
  };
  offline: string;
  carregando: string;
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
    fimDoFeed: string;
    abas: string;
    paraVoce: string;
    seguindo: string;
    lista: string;
    fimApoio: string;
    encontrarPessoas: string;
    verGrupos: string;
    seguindoVazio: string;
    seguindoVazioApoio: string;
    semFoto: string;
    ligarSom: string;
    desligarSom: string;
    tocar: string;
    pausar: string;
    perfilDe: string;
    verFicha: string;
    ficha: string;
    paginas: string;
    paginaMidia: string;
    paginaFicha: string;
    emGrupos: Plural;
    paginaPlacar: string;
    posicao: string;
    placarDe: Plural;
    statPontos: string;
    statDias: string;
    statFalta: string;
    statLider: string;
    rankingAgora: string;
    verDesafio: string;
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
    comentariosTitulo: string;
    semComentariosApoio: string;
    responder: string;
    respondendoA: string;
    cancelarResposta: string;
    verRespostas: Plural;
    ocultarRespostas: string;
    publicarComentario: string;
    erroAoComentar: string;
    erroAoCarregar: string;
    tentarDeNovo: string;
    fechar: string;
    curtirComentario: string;
    descurtirComentario: string;
    apagar: string;
    apagarTitulo: string;
    apagarApoio: string;
    apagarConfirmar: string;
    acoes: string;
    editar: string;
    excluir: string;
    noGrupo: string;
    cancelar: string;
    exercicios: Plural;
    series: Plural;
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
    removerFoto: string;
    tituloEditar: string;
    botaoEditar: string;
    salvando: string;
    nomeDoTreino: string;
    nomePlaceholder: string;
    duracao: string;
    duracaoAjuda: string;
    exercicios: string;
    exercicio: string;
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
    enviandoVideo: string;
    previsao: string;
    previsaoSemFoto: string;
    destino: string;
    destinoAjuda: string;
    noPerfil: string;
    noPerfilPublico: string;
    noPerfilPrivado: string;
    noGrupo: string;
    erros: {
      titulo: string;
      foto: string;
      video: string;
      envioVideo: string;
      envio: string;
      generico: string;
      destino: string;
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
    listaSeguidores: string;
    listaSeguindo: string;
    voltarAoPerfil: string;
    semSeguidores: string;
    semSeguindo: string;
    privada: string;
    privadaTitulo: string;
    privadaApoio: string;
    novos: Plural;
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
    privacidade: string;
    contaPrivada: string;
    contaPrivadaAjuda: string;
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
    hevyApoio: string;
    emBreve: string;
    garminApoio: string;
    appleApoio: string;
    androidApoio: string;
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
    motivoAjuste: string;
    publicacaoApagada: string;
    emBreveTitulo: string;
    emBreveApoio: string;
  };
  grupos: {
    titulo: string;
    apoio: string;
    criar: string;
    vazioTitulo: string;
    vazioApoio: string;
    membros: Plural;
    faltamParaComecar: Plural;
    restam: Plural;
    encerrado: string;
    periodo: string;
    novoTitulo: string;
    nome: string;
    nomePlaceholder: string;
    inicio: string;
    fim: string;
    criarBotao: string;
    criando: string;
    erros: { nome: string; datas: string; generico: string };
    ranking: string;
    rankingApoio: string;
    pts: Plural;
    dias: Plural;
    voce: string;
    registros: string;
    registrosVazio: string;
    registrarAqui: string;
    convidar: string;
    convidarApoio: string;
    copiar: string;
    copiado: string;
    compartilhar: string;
    textoDoConvite: string;
    trocarLink: string;
    trocarLinkApoio: string;
    zerarPlacar: string;
    zerarPlacarTitulo: string;
    zerarPlacarApoio: string;
    placarZerado: string;
    membrosTitulo: string;
    criou: string;
    remover: string;
    removerTitulo: string;
    removerApoio: string;
    sair: string;
    sairTitulo: string;
    sairApoio: string;
    apagar: string;
    apagarTitulo: string;
    apagarApoio: string;
    confirmar: string;
    cancelar: string;
    entrarTitulo: string;
    entrarApoio: string;
    entrar: string;
    entrando: string;
    conviteInvalido: string;
    grupoCheio: string;
    jaMembro: string;
    verGrupo: string;
    busca: string;
    buscaVazia: string;
    resultados: string;
    meus: string;
    foto: string;
    escolherFoto: string;
    trocarFoto: string;
    removerFoto: string;
    erroFoto: string;
    tipo: string;
    fechado: string;
    fechadoApoio: string;
    aberto: string;
    abertoApoio: string;
    conviteSempre: string;
    pedirParaEntrar: string;
    pedidoEnviado: string;
    cancelarPedido: string;
    previaFechado: string;
    previaAberto: string;
    pedidos: string;
    aceitar: string;
    recusar: string;
    editar: string;
    salvar: string;
    salvando: string;
    grupoInexistente: string;
    voltar: string;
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
    grupos: "Grupos",
    novidades: { um: "{n} novidade", outros: "{n} novidades" },
  },
  carregando: "Carregando…",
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
    fimDoFeed: "Isso é tudo por enquanto.",
    abas: "O que mostrar no feed",
    paraVoce: "Para você",
    seguindo: "Seguindo",
    lista: "Publicações. Arraste para cima para ver a próxima.",
    fimApoio: "Ache mais gente para seguir ou entre num desafio.",
    encontrarPessoas: "Encontrar pessoas",
    verGrupos: "Ver desafios",
    seguindoVazio: "Ninguém que você segue postou ainda",
    seguindoVazioApoio: "Aqui aparecem os seus treinos, os de quem você segue e os dos seus grupos.",
    semFoto: "Treino sem foto",
    ligarSom: "Ligar o som",
    desligarSom: "Desligar o som",
    tocar: "Tocar o vídeo",
    pausar: "Pausar o vídeo",
    perfilDe: "Perfil de {nome}",
    verFicha: "Ver treino",
    ficha: "Ficha do treino",
    paginas: "Páginas da publicação",
    paginaMidia: "Foto ou vídeo",
    paginaFicha: "Ficha do treino",
    emGrupos: { um: "Registrado em {n} grupo", outros: "Registrado em {n} grupos" },
    paginaPlacar: "Placar do desafio",
    posicao: "{n}º",
    placarDe: { um: "de 1 no desafio", outros: "de {n} no desafio" },
    statPontos: "pontos",
    statDias: "dias com treino",
    statFalta: "para o {n}º",
    statLider: "na liderança",
    rankingAgora: "Ranking de agora",
    verDesafio: "Ver o desafio",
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
    semComentarios: "Ainda não há comentários",
    comentariosTitulo: "Comentários",
    semComentariosApoio: "Comece a conversa.",
    responder: "Responder",
    respondendoA: "Respondendo a @{usuario}",
    cancelarResposta: "Cancelar resposta",
    verRespostas: { um: "Ver 1 resposta", outros: "Ver {n} respostas" },
    ocultarRespostas: "Ocultar respostas",
    publicarComentario: "Publicar",
    erroAoComentar: "Não conseguimos publicar. Tente de novo.",
    erroAoCarregar: "Não conseguimos abrir os comentários.",
    tentarDeNovo: "Tentar de novo",
    fechar: "Fechar",
    curtirComentario: "Curtir o comentário de @{usuario}",
    descurtirComentario: "Descurtir o comentário de @{usuario}",
    apagar: "Apagar publicação",
    apagarTitulo: "Apagar esta publicação?",
    apagarApoio: "A foto ou o vídeo, os exercícios, as curtidas e os comentários somem. Os pontos que ela rendeu voltam no extrato.",
    apagarConfirmar: "Apagar",
    acoes: "Ações",
    editar: "Editar",
    excluir: "Excluir",
    noGrupo: "Registrado no grupo {nome}",
    cancelar: "Cancelar",
    exercicios: { um: "1 exercício", outros: "{n} exercícios" },
    series: { um: "1 série", outros: "{n} séries" },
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
    foto: "Foto ou vídeo do treino",
    fotoAjuda: "É a foto (ou o vídeo) que vale pontos.",
    trocarFoto: "Trocar",
    tirarFoto: "Foto ou vídeo",
    removerFoto: "Remover",
    tituloEditar: "Editar treino",
    botaoEditar: "Salvar",
    salvando: "Salvando…",
    nomeDoTreino: "Nome do treino",
    nomePlaceholder: "Peito e tríceps",
    duracao: "Duração (minutos)",
    duracaoAjuda: "Opcional.",
    exercicios: "Exercícios",
    exercicio: "Exercício",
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
    enviandoVideo: "Enviando o vídeo…",
    previsao: "Se for sua primeira publicação com foto ou vídeo hoje, rende {n} pontos.",
    previsaoSemFoto: "Sem foto nem vídeo, a publicação não rende pontos.",
    destino: "Onde registrar",
    destinoAjuda: "Marque um ou mais. Os pontos contam uma vez por dia, onde quer que você registre.",
    noPerfil: "Meu perfil",
    noPerfilPublico: "Qualquer pessoa com conta vê",
    noPerfilPrivado: "Só amigos veem (conta privada)",
    noGrupo: "Só o grupo vê",
    erros: {
      titulo: "Dê um nome ao treino.",
      foto: "Não conseguimos ler essa foto. Tente outra.",
      video: "O vídeo precisa ter até 1 minuto e 50 MB (MP4, MOV ou WebM).",
      envioVideo: "Não conseguimos enviar o vídeo. Confira a conexão e tente de novo.",
      envio: "Não conseguimos enviar a foto. Tente de novo.",
      generico: "Não conseguimos publicar agora. Tente de novo.",
      destino: "Escolha onde registrar.",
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
    listaSeguidores: "Seguidores",
    listaSeguindo: "Seguindo",
    voltarAoPerfil: "← @{usuario}",
    semSeguidores: "Ninguém segue @{usuario} ainda.",
    semSeguindo: "@{usuario} ainda não segue ninguém.",
    privada: "Conta privada",
    privadaTitulo: "Esta conta é privada",
    privadaApoio: "Os registros aparecem para amigos: quem segue @{usuario} e é seguido de volta.",
    novos: { um: "{n} novo", outros: "{n} novos" },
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
    privacidade: "Privacidade",
    contaPrivada: "Conta privada",
    contaPrivadaAjuda: "Os registros do seu perfil aparecem só para amigos — quem você segue e te segue de volta. Registro feito num grupo aparece para o grupo de qualquer jeito.",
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
    apoio: "Em breve você vai poder trazer o treino que já registra em outro lugar, com exercícios e séries. Por enquanto, poste digitando os exercícios.",
    hevyApoio: "Traga do Hevy o treino com exercícios, séries, repetições e carga.",
    emBreve: "Em breve",
    garminApoio: "Treinos de força do seu relógio Garmin.",
    appleApoio: "Apple Watch e Apple Saúde, pelo app para iPhone.",
    androidApoio: "Galaxy Watch, Pixel Watch e Health Connect, pelo app para Android.",
  },
  pontos: {
    titulo: "Pontos",
    saldo: "Seu saldo",
    pontos: { um: "1 ponto", outros: "{n} pontos" },
    unidade: { um: "ponto", outros: "pontos" },
    comoGanhar: "Como ganhar",
    regraFoto: "+10 por dia treinado, postado com foto ou vídeo.",
    regraExercicios: "+5 quando a publicação lista os exercícios.",
    regraUmPorDia: "Conta uma publicação por dia: a primeira com foto.",
    regraEstorno: "Apagou a publicação, os pontos dela saem do saldo.",
    extrato: "Extrato",
    extratoVazio: "Seu primeiro treino postado com foto aparece aqui.",
    motivoTreino: "Treino",
    motivoEstorno: "Estorno",
    motivoAjuste: "Ajuste",
    publicacaoApagada: "Publicação apagada",
    emBreveTitulo: "Em breve: trocar pontos",
    emBreveApoio: "Seus pontos vão virar produtos fitness e desconto no cartão Reps. Tudo o que você junta agora conta.",
  },
  grupos: {
    titulo: "Grupos",
    apoio: "Desafios fechados com a sua turma: só quem está no grupo vê os registros e o ranking.",
    criar: "Criar desafio",
    vazioTitulo: "Nenhum grupo ainda",
    vazioApoio: "Crie um desafio, mande o link no WhatsApp e veja quem treina mais.",
    membros: { um: "1 membro", outros: "{n} membros" },
    faltamParaComecar: { um: "Começa amanhã", outros: "Começa em {n} dias" },
    restam: { um: "Último dia", outros: "Faltam {n} dias" },
    encerrado: "Encerrado",
    periodo: "{inicio} a {fim}",
    novoTitulo: "Novo desafio",
    nome: "Nome do desafio",
    nomePlaceholder: "Constância de dezembro",
    inicio: "Começa em",
    fim: "Termina em",
    criarBotao: "Criar desafio",
    criando: "Criando…",
    erros: { nome: "Dê um nome ao desafio (até 60 caracteres).", datas: "O fim precisa ser no mesmo dia do início ou depois, em até um ano.", generico: "Não conseguimos agora. Tente de novo." },
    ranking: "Ranking",
    rankingApoio: "Cada dia com registro no grupo, dentro das datas, vale até 15 pontos: 10 com foto ou vídeo e +5 com exercícios. Um dia conta uma vez.",
    pts: { um: "1 pt", outros: "{n} pts" },
    dias: { um: "1 dia", outros: "{n} dias" },
    voce: "você",
    registros: "Registros do grupo",
    registrosVazio: "Ninguém registrou neste desafio ainda. Seja a primeira pessoa.",
    registrarAqui: "Registrar treino neste desafio",
    convidar: "Convidar",
    convidarApoio: "Quem abrir o link entra no grupo.",
    copiar: "Copiar link",
    copiado: "Link copiado",
    compartilhar: "Compartilhar",
    textoDoConvite: "Bora treinar junto? Entra no meu desafio \"{nome}\" no Reps Club:",
    trocarLink: "Trocar link",
    trocarLinkApoio: "O link antigo para de funcionar na hora.",
    zerarPlacar: "Zerar placar",
    zerarPlacarTitulo: "Zerar o placar do desafio?",
    zerarPlacarApoio: "O ranking recomeça do zero para todos e passa a contar só os registros feitos depois de agora. Nenhum registro é apagado, e os pontos de cada pessoa no extrato dela não mudam. Não dá para desfazer.",
    placarZerado: "Placar zerado · {quando}. Só contam os registros feitos depois.",
    membrosTitulo: "Membros",
    criou: "criou o desafio",
    remover: "Remover",
    removerTitulo: "Remover {nome} do grupo?",
    removerApoio: "Os registros que essa pessoa já fez continuam no grupo.",
    sair: "Sair do grupo",
    sairTitulo: "Sair deste grupo?",
    sairApoio: "Você deixa de ver os registros e o ranking. O que você já registrou fica no grupo.",
    apagar: "Apagar grupo",
    apagarTitulo: "Apagar este grupo?",
    apagarApoio: "O grupo e o ranking somem para todos. Cada registro continua com quem registrou.",
    confirmar: "Confirmar",
    cancelar: "Cancelar",
    entrarTitulo: "Convite para um desafio",
    entrarApoio: "{dono} te chamou para treinar junto.",
    entrar: "Entrar no grupo",
    entrando: "Entrando…",
    conviteInvalido: "Este convite não vale mais. Peça um link novo a quem te convidou.",
    grupoCheio: "Este grupo já tem 100 pessoas.",
    jaMembro: "Você já está neste grupo.",
    verGrupo: "Ver o grupo",
    busca: "Buscar grupos",
    buscaVazia: "Nenhum grupo com esse nome.",
    resultados: "Grupos encontrados",
    meus: "Meus grupos",
    foto: "Foto do grupo",
    escolherFoto: "Escolher foto",
    trocarFoto: "Trocar foto",
    removerFoto: "Remover foto",
    erroFoto: "Não conseguimos ler essa foto. Tente outra.",
    tipo: "Quem pode entrar",
    fechado: "Fechado",
    fechadoApoio: "Quem achar o grupo na busca pede para entrar, e você aceita ou recusa.",
    aberto: "Aberto",
    abertoApoio: "Quem achar o grupo na busca entra na hora.",
    conviteSempre: "Quem recebe o seu link de convite entra direto, nos dois casos.",
    pedirParaEntrar: "Pedir para entrar",
    pedidoEnviado: "Pedido enviado",
    cancelarPedido: "Cancelar pedido",
    previaFechado: "Este grupo é fechado: peça para entrar, e {dono} aceita ou recusa. O ranking e os registros aparecem depois que você entrar.",
    previaAberto: "Este grupo é aberto: entre e comece a registrar no desafio. Quem criou: {dono}.",
    pedidos: "Pedidos para entrar",
    aceitar: "Aceitar",
    recusar: "Recusar",
    editar: "Editar grupo",
    salvar: "Salvar",
    salvando: "Salvando…",
    grupoInexistente: "Este grupo não existe mais.",
    voltar: "Grupos",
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
    grupos: "Groups",
    novidades: { um: "{n} new update", outros: "{n} new updates" },
  },
  carregando: "Loading…",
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
    fimDoFeed: "That's all for now.",
    abas: "What to show in the feed",
    paraVoce: "For you",
    seguindo: "Following",
    lista: "Posts. Swipe up to see the next one.",
    fimApoio: "Find more people to follow or join a challenge.",
    encontrarPessoas: "Find people",
    verGrupos: "See challenges",
    seguindoVazio: "Nobody you follow has posted yet",
    seguindoVazioApoio: "Your workouts, those of people you follow and those of your groups show up here.",
    semFoto: "Workout without a photo",
    ligarSom: "Turn sound on",
    desligarSom: "Turn sound off",
    tocar: "Play the video",
    pausar: "Pause the video",
    perfilDe: "{nome}'s profile",
    verFicha: "See workout",
    ficha: "Workout log",
    paginas: "Post pages",
    paginaMidia: "Photo or video",
    paginaFicha: "Workout log",
    emGrupos: { um: "Logged in {n} group", outros: "Logged in {n} groups" },
    paginaPlacar: "Challenge leaderboard",
    posicao: "#{n}",
    placarDe: { um: "of 1 in the challenge", outros: "of {n} in the challenge" },
    statPontos: "points",
    statDias: "days trained",
    statFalta: "to reach #{n}",
    statLider: "in the lead",
    rankingAgora: "Current ranking",
    verDesafio: "See the challenge",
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
    semComentarios: "No comments yet",
    comentariosTitulo: "Comments",
    semComentariosApoio: "Start the conversation.",
    responder: "Reply",
    respondendoA: "Replying to @{usuario}",
    cancelarResposta: "Cancel reply",
    verRespostas: { um: "View 1 reply", outros: "View {n} replies" },
    ocultarRespostas: "Hide replies",
    publicarComentario: "Post",
    erroAoComentar: "We couldn't post that. Try again.",
    erroAoCarregar: "We couldn't open the comments.",
    tentarDeNovo: "Try again",
    fechar: "Close",
    curtirComentario: "Like @{usuario}'s comment",
    descurtirComentario: "Unlike @{usuario}'s comment",
    apagar: "Delete post",
    apagarTitulo: "Delete this post?",
    apagarApoio: "The photo or video, exercises, likes and comments go away. The points it earned are reversed in your history.",
    apagarConfirmar: "Delete",
    acoes: "Actions",
    editar: "Edit",
    excluir: "Delete",
    noGrupo: "Logged in the group {nome}",
    cancelar: "Cancel",
    exercicios: { um: "1 exercise", outros: "{n} exercises" },
    series: { um: "1 set", outros: "{n} sets" },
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
    foto: "Workout photo or video",
    fotoAjuda: "The photo (or video) is what earns points.",
    trocarFoto: "Change",
    tirarFoto: "Photo or video",
    removerFoto: "Remove",
    tituloEditar: "Edit workout",
    botaoEditar: "Save",
    salvando: "Saving…",
    nomeDoTreino: "Workout name",
    nomePlaceholder: "Chest and triceps",
    duracao: "Duration (minutes)",
    duracaoAjuda: "Optional.",
    exercicios: "Exercises",
    exercicio: "Exercise",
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
    enviandoVideo: "Uploading the video…",
    previsao: "If it's your first post with a photo or video today, it earns {n} points.",
    previsaoSemFoto: "Without a photo or video, the post earns no points.",
    destino: "Where to log it",
    destinoAjuda: "Pick one or more. Points count once a day, wherever you log.",
    noPerfil: "My profile",
    noPerfilPublico: "Anyone with an account sees it",
    noPerfilPrivado: "Only friends see it (private account)",
    noGrupo: "Only the group sees it",
    erros: {
      titulo: "Give the workout a name.",
      foto: "We couldn't read this photo. Try another one.",
      video: "The video must be up to 1 minute and 50 MB (MP4, MOV or WebM).",
      envioVideo: "We couldn't upload the video. Check your connection and try again.",
      envio: "We couldn't upload the photo. Try again.",
      generico: "We couldn't post right now. Try again.",
      destino: "Choose where to log it.",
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
    listaSeguidores: "Followers",
    listaSeguindo: "Following",
    voltarAoPerfil: "← @{usuario}",
    semSeguidores: "No one follows @{usuario} yet.",
    semSeguindo: "@{usuario} isn't following anyone yet.",
    privada: "Private account",
    privadaTitulo: "This account is private",
    privadaApoio: "Workouts show up for friends: people who follow @{usuario} and are followed back.",
    novos: { um: "{n} new", outros: "{n} new" },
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
    privacidade: "Privacy",
    contaPrivada: "Private account",
    contaPrivadaAjuda: "Workouts on your profile show up only for friends — people you follow who follow you back. A workout logged in a group shows up for that group either way.",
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
    apoio: "Soon you'll be able to bring in the workout you already log somewhere else, with exercises and sets. For now, post by typing the exercises.",
    hevyApoio: "Bring your Hevy workout in with exercises, sets, reps and weight.",
    emBreve: "Coming soon",
    garminApoio: "Strength workouts from your Garmin watch.",
    appleApoio: "Apple Watch and Apple Health, through the iPhone app.",
    androidApoio: "Galaxy Watch, Pixel Watch and Health Connect, through the Android app.",
  },
  pontos: {
    titulo: "Points",
    saldo: "Your balance",
    pontos: { um: "1 point", outros: "{n} points" },
    unidade: { um: "point", outros: "points" },
    comoGanhar: "How to earn",
    regraFoto: "+10 for each day you train and post with a photo or video.",
    regraExercicios: "+5 when the post lists the exercises.",
    regraUmPorDia: "One post counts per day: the first one with a photo.",
    regraEstorno: "Delete a post and its points come off your balance.",
    extrato: "History",
    extratoVazio: "Your first workout posted with a photo shows up here.",
    motivoTreino: "Workout",
    motivoEstorno: "Reversal",
    motivoAjuste: "Adjustment",
    publicacaoApagada: "Deleted post",
    emBreveTitulo: "Coming soon: redeem points",
    emBreveApoio: "Your points will turn into fitness products and discounts on the Reps card. Everything you earn now counts.",
  },
  grupos: {
    titulo: "Groups",
    apoio: "Closed challenges with your crew: only group members see the workouts and the ranking.",
    criar: "Create a challenge",
    vazioTitulo: "No groups yet",
    vazioApoio: "Create a challenge, send the link on WhatsApp and see who trains the most.",
    membros: { um: "1 member", outros: "{n} members" },
    faltamParaComecar: { um: "Starts tomorrow", outros: "Starts in {n} days" },
    restam: { um: "Last day", outros: "{n} days left" },
    encerrado: "Ended",
    periodo: "{inicio} to {fim}",
    novoTitulo: "New challenge",
    nome: "Challenge name",
    nomePlaceholder: "December consistency",
    inicio: "Starts on",
    fim: "Ends on",
    criarBotao: "Create challenge",
    criando: "Creating…",
    erros: { nome: "Give the challenge a name (up to 60 characters).", datas: "The end must be on or after the start, within one year.", generico: "We couldn't do it right now. Try again." },
    ranking: "Ranking",
    rankingApoio: "Each day with a workout logged in the group, within the dates, is worth up to 15 points: 10 with a photo or video and +5 with exercises. A day counts once.",
    pts: { um: "1 pt", outros: "{n} pts" },
    dias: { um: "1 day", outros: "{n} days" },
    voce: "you",
    registros: "Group workouts",
    registrosVazio: "No one has logged a workout in this challenge yet. Be the first.",
    registrarAqui: "Log a workout in this challenge",
    convidar: "Invite",
    convidarApoio: "Anyone who opens the link joins the group.",
    copiar: "Copy link",
    copiado: "Link copied",
    compartilhar: "Share",
    textoDoConvite: "Want to train together? Join my challenge \"{nome}\" on Reps Club:",
    trocarLink: "Change link",
    trocarLinkApoio: "The old link stops working right away.",
    zerarPlacar: "Reset scores",
    zerarPlacarTitulo: "Reset the challenge scores?",
    zerarPlacarApoio: "The ranking starts over from zero for everyone and only counts workouts logged from now on. No workout is deleted, and each person's points in their own history stay the same. This can't be undone.",
    placarZerado: "Scores reset · {quando}. Only workouts logged after that count.",
    membrosTitulo: "Members",
    criou: "created the challenge",
    remover: "Remove",
    removerTitulo: "Remove {nome} from the group?",
    removerApoio: "The workouts this person already logged stay in the group.",
    sair: "Leave group",
    sairTitulo: "Leave this group?",
    sairApoio: "You'll stop seeing the workouts and the ranking. What you've logged stays in the group.",
    apagar: "Delete group",
    apagarTitulo: "Delete this group?",
    apagarApoio: "The group and the ranking disappear for everyone. Each workout stays with whoever logged it.",
    confirmar: "Confirm",
    cancelar: "Cancel",
    entrarTitulo: "Challenge invite",
    entrarApoio: "{dono} invited you to train together.",
    entrar: "Join group",
    entrando: "Joining…",
    conviteInvalido: "This invite is no longer valid. Ask whoever invited you for a new link.",
    grupoCheio: "This group already has 100 people.",
    jaMembro: "You're already in this group.",
    verGrupo: "See the group",
    busca: "Search groups",
    buscaVazia: "No group with that name.",
    resultados: "Groups found",
    meus: "My groups",
    foto: "Group photo",
    escolherFoto: "Choose photo",
    trocarFoto: "Change photo",
    removerFoto: "Remove photo",
    erroFoto: "We couldn't read this photo. Try another one.",
    tipo: "Who can join",
    fechado: "Closed",
    fechadoApoio: "People who find the group in search ask to join, and you accept or decline.",
    aberto: "Open",
    abertoApoio: "People who find the group in search join right away.",
    conviteSempre: "People who get your invite link join directly, either way.",
    pedirParaEntrar: "Ask to join",
    pedidoEnviado: "Request sent",
    cancelarPedido: "Cancel request",
    previaFechado: "This group is closed: ask to join, and {dono} accepts or declines. The ranking and the workouts show up after you join.",
    previaAberto: "This group is open: join and start logging in the challenge. Created by {dono}.",
    pedidos: "Requests to join",
    aceitar: "Accept",
    recusar: "Decline",
    editar: "Edit group",
    salvar: "Save",
    salvando: "Saving…",
    grupoInexistente: "This group no longer exists.",
    voltar: "Groups",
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
    grupos: "Grupos",
    novidades: { um: "{n} novedad", outros: "{n} novedades" },
  },
  carregando: "Cargando…",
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
    fimDoFeed: "Eso es todo por ahora.",
    abas: "Qué mostrar en el feed",
    paraVoce: "Para ti",
    seguindo: "Siguiendo",
    lista: "Publicaciones. Desliza hacia arriba para ver la siguiente.",
    fimApoio: "Encuentra más gente a quien seguir o únete a un desafío.",
    encontrarPessoas: "Encontrar personas",
    verGrupos: "Ver desafíos",
    seguindoVazio: "Nadie a quien sigues ha publicado todavía",
    seguindoVazioApoio: "Aquí aparecen tus entrenamientos, los de quienes sigues y los de tus grupos.",
    semFoto: "Entrenamiento sin foto",
    ligarSom: "Activar el sonido",
    desligarSom: "Silenciar",
    tocar: "Reproducir el video",
    pausar: "Pausar el video",
    perfilDe: "Perfil de {nome}",
    verFicha: "Ver entrenamiento",
    ficha: "Ficha del entrenamiento",
    paginas: "Páginas de la publicación",
    paginaMidia: "Foto o video",
    paginaFicha: "Ficha del entrenamiento",
    emGrupos: { um: "Registrado en {n} grupo", outros: "Registrado en {n} grupos" },
    paginaPlacar: "Marcador del desafío",
    posicao: "{n}.º",
    placarDe: { um: "de 1 en el desafío", outros: "de {n} en el desafío" },
    statPontos: "puntos",
    statDias: "días con entrenamiento",
    statFalta: "para el {n}.º",
    statLider: "en la delantera",
    rankingAgora: "Ranking actual",
    verDesafio: "Ver el desafío",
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
    semComentarios: "Todavía no hay comentarios",
    comentariosTitulo: "Comentarios",
    semComentariosApoio: "Empieza la conversación.",
    responder: "Responder",
    respondendoA: "Respondiendo a @{usuario}",
    cancelarResposta: "Cancelar respuesta",
    verRespostas: { um: "Ver 1 respuesta", outros: "Ver {n} respuestas" },
    ocultarRespostas: "Ocultar respuestas",
    publicarComentario: "Publicar",
    erroAoComentar: "No pudimos publicarlo. Inténtalo de nuevo.",
    erroAoCarregar: "No pudimos abrir los comentarios.",
    tentarDeNovo: "Intentar de nuevo",
    fechar: "Cerrar",
    curtirComentario: "Dar me gusta al comentario de @{usuario}",
    descurtirComentario: "Quitar me gusta al comentario de @{usuario}",
    apagar: "Borrar publicación",
    apagarTitulo: "¿Borrar esta publicación?",
    apagarApoio: "La foto o el video, los ejercicios, los me gusta y los comentarios desaparecen. Los puntos que sumó se revierten en tu historial.",
    apagarConfirmar: "Borrar",
    acoes: "Acciones",
    editar: "Editar",
    excluir: "Eliminar",
    noGrupo: "Registrado en el grupo {nome}",
    cancelar: "Cancelar",
    exercicios: { um: "1 ejercicio", outros: "{n} ejercicios" },
    series: { um: "1 serie", outros: "{n} series" },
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
    foto: "Foto o video del entrenamiento",
    fotoAjuda: "La foto (o el video) es lo que suma puntos.",
    trocarFoto: "Cambiar",
    tirarFoto: "Foto o video",
    removerFoto: "Quitar",
    tituloEditar: "Editar entrenamiento",
    botaoEditar: "Guardar",
    salvando: "Guardando…",
    nomeDoTreino: "Nombre del entrenamiento",
    nomePlaceholder: "Pecho y tríceps",
    duracao: "Duración (minutos)",
    duracaoAjuda: "Opcional.",
    exercicios: "Ejercicios",
    exercicio: "Ejercicio",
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
    enviandoVideo: "Subiendo el video…",
    previsao: "Si es tu primera publicación con foto o video de hoy, suma {n} puntos.",
    previsaoSemFoto: "Sin foto ni video, la publicación no suma puntos.",
    destino: "Dónde registrar",
    destinoAjuda: "Marca uno o más. Los puntos cuentan una vez por día, registres donde registres.",
    noPerfil: "Mi perfil",
    noPerfilPublico: "Cualquier persona con cuenta lo ve",
    noPerfilPrivado: "Solo amigos lo ven (cuenta privada)",
    noGrupo: "Solo el grupo lo ve",
    erros: {
      titulo: "Ponle un nombre al entrenamiento.",
      foto: "No pudimos leer esta foto. Prueba con otra.",
      video: "El video debe durar hasta 1 minuto y pesar hasta 50 MB (MP4, MOV o WebM).",
      envioVideo: "No pudimos subir el video. Revisa la conexión e inténtalo de nuevo.",
      envio: "No pudimos subir la foto. Inténtalo de nuevo.",
      generico: "No pudimos publicar ahora. Inténtalo de nuevo.",
      destino: "Elige dónde registrar.",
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
    listaSeguidores: "Seguidores",
    listaSeguindo: "Siguiendo",
    voltarAoPerfil: "← @{usuario}",
    semSeguidores: "Nadie sigue a @{usuario} todavía.",
    semSeguindo: "@{usuario} todavía no sigue a nadie.",
    privada: "Cuenta privada",
    privadaTitulo: "Esta cuenta es privada",
    privadaApoio: "Los registros aparecen para amigos: quien sigue a @{usuario} y es seguido de vuelta.",
    novos: { um: "{n} nuevo", outros: "{n} nuevos" },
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
    privacidade: "Privacidad",
    contaPrivada: "Cuenta privada",
    contaPrivadaAjuda: "Los registros de tu perfil aparecen solo para amigos — quien sigues y te sigue de vuelta. Un registro hecho en un grupo aparece para el grupo de todos modos.",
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
    apoio: "Pronto podrás traer el entrenamiento que ya registras en otro lado, con ejercicios y series. Por ahora, publica escribiendo los ejercicios.",
    hevyApoio: "Trae de Hevy el entrenamiento con ejercicios, series, repeticiones y peso.",
    emBreve: "Próximamente",
    garminApoio: "Entrenamientos de fuerza de tu reloj Garmin.",
    appleApoio: "Apple Watch y Apple Salud, con la app para iPhone.",
    androidApoio: "Galaxy Watch, Pixel Watch y Health Connect, con la app para Android.",
  },
  pontos: {
    titulo: "Puntos",
    saldo: "Tu saldo",
    pontos: { um: "1 punto", outros: "{n} puntos" },
    unidade: { um: "punto", outros: "puntos" },
    comoGanhar: "Cómo sumar",
    regraFoto: "+10 por cada día que entrenas y publicas con foto o video.",
    regraExercicios: "+5 cuando la publicación lista los ejercicios.",
    regraUmPorDia: "Cuenta una publicación por día: la primera con foto.",
    regraEstorno: "Si borras la publicación, sus puntos salen del saldo.",
    extrato: "Historial",
    extratoVazio: "Tu primer entrenamiento publicado con foto aparece aquí.",
    motivoTreino: "Entrenamiento",
    motivoEstorno: "Reversión",
    motivoAjuste: "Ajuste",
    publicacaoApagada: "Publicación borrada",
    emBreveTitulo: "Próximamente: canjear puntos",
    emBreveApoio: "Tus puntos se convertirán en productos fitness y descuentos en la tarjeta Reps. Todo lo que sumas ahora cuenta.",
  },
  grupos: {
    titulo: "Grupos",
    apoio: "Desafíos cerrados con tu grupo: solo quien está en el grupo ve los registros y el ranking.",
    criar: "Crear desafío",
    vazioTitulo: "Todavía no hay grupos",
    vazioApoio: "Crea un desafío, manda el enlace por WhatsApp y mira quién entrena más.",
    membros: { um: "1 miembro", outros: "{n} miembros" },
    faltamParaComecar: { um: "Empieza mañana", outros: "Empieza en {n} días" },
    restam: { um: "Último día", outros: "Faltan {n} días" },
    encerrado: "Terminado",
    periodo: "{inicio} al {fim}",
    novoTitulo: "Nuevo desafío",
    nome: "Nombre del desafío",
    nomePlaceholder: "Constancia de diciembre",
    inicio: "Empieza el",
    fim: "Termina el",
    criarBotao: "Crear desafío",
    criando: "Creando…",
    erros: { nome: "Ponle un nombre al desafío (hasta 60 caracteres).", datas: "El fin debe ser el mismo día del inicio o después, en hasta un año.", generico: "No pudimos ahora. Inténtalo de nuevo." },
    ranking: "Ranking",
    rankingApoio: "Cada día con registro en el grupo, dentro de las fechas, vale hasta 15 puntos: 10 con foto o video y +5 con ejercicios. Un día cuenta una vez.",
    pts: { um: "1 pt", outros: "{n} pts" },
    dias: { um: "1 día", outros: "{n} días" },
    voce: "tú",
    registros: "Registros del grupo",
    registrosVazio: "Nadie registró en este desafío todavía. Sé la primera persona.",
    registrarAqui: "Registrar entrenamiento en este desafío",
    convidar: "Invitar",
    convidarApoio: "Quien abra el enlace entra al grupo.",
    copiar: "Copiar enlace",
    copiado: "Enlace copiado",
    compartilhar: "Compartir",
    textoDoConvite: "¿Entrenamos juntos? Entra a mi desafío \"{nome}\" en Reps Club:",
    trocarLink: "Cambiar enlace",
    trocarLinkApoio: "El enlace anterior deja de funcionar al instante.",
    zerarPlacar: "Reiniciar puntuación",
    zerarPlacarTitulo: "¿Reiniciar la puntuación del desafío?",
    zerarPlacarApoio: "El ranking vuelve a cero para todos y solo cuenta los registros hechos a partir de ahora. Ningún registro se borra, y los puntos de cada persona en su historial no cambian. No se puede deshacer.",
    placarZerado: "Puntuación reiniciada · {quando}. Solo cuentan los registros hechos después.",
    membrosTitulo: "Miembros",
    criou: "creó el desafío",
    remover: "Quitar",
    removerTitulo: "¿Quitar a {nome} del grupo?",
    removerApoio: "Los registros que esa persona ya hizo siguen en el grupo.",
    sair: "Salir del grupo",
    sairTitulo: "¿Salir de este grupo?",
    sairApoio: "Dejas de ver los registros y el ranking. Lo que ya registraste queda en el grupo.",
    apagar: "Borrar grupo",
    apagarTitulo: "¿Borrar este grupo?",
    apagarApoio: "El grupo y el ranking desaparecen para todos. Cada registro sigue con quien lo hizo.",
    confirmar: "Confirmar",
    cancelar: "Cancelar",
    entrarTitulo: "Invitación a un desafío",
    entrarApoio: "{dono} te invitó a entrenar juntos.",
    entrar: "Entrar al grupo",
    entrando: "Entrando…",
    conviteInvalido: "Esta invitación ya no vale. Pide un enlace nuevo a quien te invitó.",
    grupoCheio: "Este grupo ya tiene 100 personas.",
    jaMembro: "Ya estás en este grupo.",
    verGrupo: "Ver el grupo",
    busca: "Buscar grupos",
    buscaVazia: "Ningún grupo con ese nombre.",
    resultados: "Grupos encontrados",
    meus: "Mis grupos",
    foto: "Foto del grupo",
    escolherFoto: "Elegir foto",
    trocarFoto: "Cambiar foto",
    removerFoto: "Quitar foto",
    erroFoto: "No pudimos leer esta foto. Prueba con otra.",
    tipo: "Quién puede entrar",
    fechado: "Cerrado",
    fechadoApoio: "Quien encuentre el grupo en la búsqueda pide entrar, y tú aceptas o rechazas.",
    aberto: "Abierto",
    abertoApoio: "Quien encuentre el grupo en la búsqueda entra en el acto.",
    conviteSempre: "Quien recibe tu enlace de invitación entra directo, en los dos casos.",
    pedirParaEntrar: "Pedir entrar",
    pedidoEnviado: "Solicitud enviada",
    cancelarPedido: "Cancelar solicitud",
    previaFechado: "Este grupo es cerrado: pide entrar, y {dono} acepta o rechaza. El ranking y los registros aparecen después de que entres.",
    previaAberto: "Este grupo es abierto: entra y empieza a registrar en el desafío. Lo creó {dono}.",
    pedidos: "Solicitudes para entrar",
    aceitar: "Aceptar",
    recusar: "Rechazar",
    editar: "Editar grupo",
    salvar: "Guardar",
    salvando: "Guardando…",
    grupoInexistente: "Este grupo ya no existe.",
    voltar: "Grupos",
  },
};

export const TEXTOS_DA_REDE: Record<Idioma, TextosDaRede> = { pt, en, es };
