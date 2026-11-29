import type { Idioma } from "@/lib/domain/idioma";

/**
 * O texto das telas de entrada — entrar, cadastro, recuperar e criar nova
 * senha — e da moldura em volta delas, nos três idiomas. Desde o pivô para a
 * rede (29/11) há uma porta só: qualquer pessoa cria a própria conta.
 *
 * Neutro: o layout e as páginas (servidor) escolhem o idioma e passam o pedaço
 * certo aos formulários (cliente); as Server Actions leem daqui as mensagens de
 * validação.
 */
export type TextosDaAutenticacao = {
  moldura: { selo: string; titulo: string; apoio: string };
  idioma: string;
  voltar: string;
  rodapeLegal: { termos: string; privacidade: string; versao: string };
  login: {
    titulo: string;
    apoio: string;
    placeholder: string;
    botao: string;
    email: string;
    senha: string;
    esqueci: string;
    entrando: string;
    semConta: string;
    criarConta: string;
  };
  avisos: {
    linkInvalido: string;
    sessaoEncerrada: string;
  };
  cadastro: {
    titulo: string;
    apoio: string;
    nome: string;
    nomePlaceholder: string;
    usuario: string;
    usuarioAjuda: string;
    email: string;
    emailPlaceholder: string;
    senha: string;
    botao: string;
    criando: string;
    jaTemConta: string;
    entrar: string;
    confirmeTitulo: string;
    confirmeAntes: string;
    confirmeDepois: string;
    voltarAoLogin: string;
  };
  /** `depois` traz o próprio espaço: em inglês o ponto cola no link. */
  aceite: { antes: string; termos: string; e: string; privacidade: string; depois: string };
  recuperar: {
    voltarAoLogin: string;
    titulo: string;
    apoio: string;
    email: string;
    emailPlaceholder: string;
    botao: string;
    enviando: string;
    enviadoTitulo: string;
    enviadoAntes: string;
    enviadoDepois: string;
  };
  novaSenha: {
    titulo: string;
    nova: string;
    repita: string;
    botao: string;
    salvando: string;
  };
  validacao: {
    emailVazio: string;
    emailInvalido: string;
    senhaVazia: string;
    nome: string;
    usuario: string;
    usuarioOcupado: string;
    termos: string;
    senhasDiferentes: string;
    linkExpirado: string;
  };
};

const pt: TextosDaAutenticacao = {
  moldura: {
    selo: "Rede social de treino",
    titulo: "Treinou? Posta. Pontua.",
    apoio: "Poste a foto e os exercícios do treino, siga quem treina com você e junte pontos a cada dia treinado.",
  },
  idioma: "Idioma",
  voltar: "Voltar",
  rodapeLegal: { termos: "Termos de uso", privacidade: "Privacidade", versao: "Versão" },
  login: {
    titulo: "Entrar",
    apoio: "Use o e-mail e a senha da sua conta.",
    placeholder: "voce@email.com",
    botao: "Entrar",
    email: "E-mail",
    senha: "Senha",
    esqueci: "Esqueci minha senha",
    entrando: "Entrando…",
    semConta: "Ainda não tem conta?",
    criarConta: "Criar conta",
  },
  avisos: {
    linkInvalido: "Esse link expirou ou já foi usado. Peça outro.",
    sessaoEncerrada: "Sua sessão expirou. Entre de novo.",
  },
  cadastro: {
    titulo: "Criar conta",
    apoio: "Leva menos de um minuto. Depois é postar o primeiro treino.",
    nome: "Nome",
    nomePlaceholder: "Como você quer aparecer",
    usuario: "Usuário",
    usuarioAjuda: "Seu @ na rede: de 3 a 20 caracteres, letras minúsculas, números, ponto e _.",
    email: "E-mail",
    emailPlaceholder: "voce@email.com",
    senha: "Senha",
    botao: "Criar conta",
    criando: "Criando…",
    jaTemConta: "Já tem conta?",
    entrar: "Entrar",
    confirmeTitulo: "Confirme seu e-mail",
    confirmeAntes: "Enviamos um link para",
    confirmeDepois: ". Abra o link e sua conta estará pronta.",
    voltarAoLogin: "Voltar ao login",
  },
  aceite: {
    antes: "Aceito os",
    termos: "termos de uso",
    e: "e a",
    privacidade: "política de privacidade",
    depois: " do Reps Club.",
  },
  recuperar: {
    voltarAoLogin: "Voltar ao login",
    titulo: "Recuperar acesso",
    apoio: "Informe seu e-mail e enviamos um link para criar uma nova senha.",
    email: "E-mail",
    emailPlaceholder: "voce@email.com",
    botao: "Enviar link",
    enviando: "Enviando…",
    enviadoTitulo: "Link enviado",
    enviadoAntes: "Se existir uma conta com",
    enviadoDepois: ", o link para criar uma nova senha chega em instantes.",
  },
  novaSenha: {
    titulo: "Criar nova senha",
    nova: "Nova senha",
    repita: "Repita a senha",
    botao: "Salvar e entrar",
    salvando: "Salvando…",
  },
  validacao: {
    emailVazio: "Informe seu e-mail.",
    emailInvalido: "E-mail inválido.",
    senhaVazia: "Informe sua senha.",
    nome: "Informe seu nome.",
    usuario: "Use de 3 a 20 caracteres: letras minúsculas, números, ponto e _.",
    usuarioOcupado: "Esse @ já é de outra pessoa.",
    termos: "É preciso aceitar os termos para criar a conta.",
    senhasDiferentes: "As duas senhas precisam ser iguais.",
    linkExpirado: "Esse link expirou ou já foi usado. Peça outro em “Esqueci minha senha”.",
  },
};

const en: TextosDaAutenticacao = {
  moldura: {
    selo: "Social network for training",
    titulo: "Trained? Post it. Score.",
    apoio: "Post your workout photo and exercises, follow the people who train with you and earn points for every day you train.",
  },
  idioma: "Language",
  voltar: "Back",
  rodapeLegal: { termos: "Terms of use", privacidade: "Privacy", versao: "Version" },
  login: {
    titulo: "Sign in",
    apoio: "Use your account email and password.",
    placeholder: "you@email.com",
    botao: "Sign in",
    email: "Email",
    senha: "Password",
    esqueci: "Forgot my password",
    entrando: "Signing in…",
    semConta: "Don't have an account yet?",
    criarConta: "Create an account",
  },
  avisos: {
    linkInvalido: "This link has expired or was already used. Ask for a new one.",
    sessaoEncerrada: "Your session has expired. Please sign in again.",
  },
  cadastro: {
    titulo: "Create an account",
    apoio: "It takes less than a minute. Then post your first workout.",
    nome: "Name",
    nomePlaceholder: "How you want to show up",
    usuario: "Username",
    usuarioAjuda: "Your @ on the network: 3 to 20 characters, lowercase letters, numbers, dot and _.",
    email: "Email",
    emailPlaceholder: "you@email.com",
    senha: "Password",
    botao: "Create account",
    criando: "Creating…",
    jaTemConta: "Already have an account?",
    entrar: "Sign in",
    confirmeTitulo: "Confirm your email",
    confirmeAntes: "We sent a link to",
    confirmeDepois: ". Open the link and your account will be ready.",
    voltarAoLogin: "Back to sign in",
  },
  aceite: {
    antes: "I accept the Reps Club",
    termos: "terms of use",
    e: "and",
    privacidade: "privacy policy",
    depois: ".",
  },
  recuperar: {
    voltarAoLogin: "Back to sign in",
    titulo: "Recover access",
    apoio: "Enter your email and we'll send you a link to create a new password.",
    email: "Email",
    emailPlaceholder: "you@email.com",
    botao: "Send link",
    enviando: "Sending…",
    enviadoTitulo: "Link sent",
    enviadoAntes: "If there's an account with",
    enviadoDepois: ", the link to create a new password will arrive shortly.",
  },
  novaSenha: {
    titulo: "Create a new password",
    nova: "New password",
    repita: "Repeat the password",
    botao: "Save and sign in",
    salvando: "Saving…",
  },
  validacao: {
    emailVazio: "Enter your email.",
    emailInvalido: "Invalid email.",
    senhaVazia: "Enter your password.",
    nome: "Enter your name.",
    usuario: "Use 3 to 20 characters: lowercase letters, numbers, dot and _.",
    usuarioOcupado: "That @ already belongs to someone else.",
    termos: "You need to accept the terms to create an account.",
    senhasDiferentes: "The two passwords must match.",
    linkExpirado: "This link has expired or was already used. Ask for a new one in “Forgot my password”.",
  },
};

const es: TextosDaAutenticacao = {
  moldura: {
    selo: "Red social de entrenamiento",
    titulo: "¿Entrenaste? Publica. Suma.",
    apoio: "Publica la foto y los ejercicios del entrenamiento, sigue a quien entrena contigo y junta puntos cada día que entrenas.",
  },
  idioma: "Idioma",
  voltar: "Volver",
  rodapeLegal: { termos: "Términos de uso", privacidade: "Privacidad", versao: "Versión" },
  login: {
    titulo: "Entrar",
    apoio: "Usa el correo y la contraseña de tu cuenta.",
    placeholder: "tu@correo.com",
    botao: "Entrar",
    email: "Correo",
    senha: "Contraseña",
    esqueci: "Olvidé mi contraseña",
    entrando: "Entrando…",
    semConta: "¿Todavía no tienes cuenta?",
    criarConta: "Crear cuenta",
  },
  avisos: {
    linkInvalido: "Este enlace venció o ya se usó. Pide otro.",
    sessaoEncerrada: "Tu sesión venció. Entra de nuevo.",
  },
  cadastro: {
    titulo: "Crear cuenta",
    apoio: "Toma menos de un minuto. Después publica tu primer entrenamiento.",
    nome: "Nombre",
    nomePlaceholder: "Cómo quieres aparecer",
    usuario: "Usuario",
    usuarioAjuda: "Tu @ en la red: de 3 a 20 caracteres, minúsculas, números, punto y _.",
    email: "Correo",
    emailPlaceholder: "tu@correo.com",
    senha: "Contraseña",
    botao: "Crear cuenta",
    criando: "Creando…",
    jaTemConta: "¿Ya tienes cuenta?",
    entrar: "Entrar",
    confirmeTitulo: "Confirma tu correo",
    confirmeAntes: "Enviamos un enlace a",
    confirmeDepois: ". Abre el enlace y tu cuenta estará lista.",
    voltarAoLogin: "Volver al inicio de sesión",
  },
  aceite: {
    antes: "Acepto los",
    termos: "términos de uso",
    e: "y la",
    privacidade: "política de privacidad",
    depois: " de Reps Club.",
  },
  recuperar: {
    voltarAoLogin: "Volver al inicio de sesión",
    titulo: "Recuperar acceso",
    apoio: "Escribe tu correo y te enviamos un enlace para crear una nueva contraseña.",
    email: "Correo",
    emailPlaceholder: "tu@correo.com",
    botao: "Enviar enlace",
    enviando: "Enviando…",
    enviadoTitulo: "Enlace enviado",
    enviadoAntes: "Si existe una cuenta con",
    enviadoDepois: ", el enlace para crear una nueva contraseña llegará en instantes.",
  },
  novaSenha: {
    titulo: "Crear nueva contraseña",
    nova: "Nueva contraseña",
    repita: "Repite la contraseña",
    botao: "Guardar y entrar",
    salvando: "Guardando…",
  },
  validacao: {
    emailVazio: "Escribe tu correo.",
    emailInvalido: "Correo no válido.",
    senhaVazia: "Escribe tu contraseña.",
    nome: "Escribe tu nombre.",
    usuario: "Usa de 3 a 20 caracteres: minúsculas, números, punto y _.",
    usuarioOcupado: "Ese @ ya es de otra persona.",
    termos: "Tienes que aceptar los términos para crear la cuenta.",
    senhasDiferentes: "Las dos contraseñas tienen que ser iguales.",
    linkExpirado: "Este enlace venció o ya se usó. Pide otro en “Olvidé mi contraseña”.",
  },
};

export const TEXTOS_DA_AUTENTICACAO: Record<Idioma, TextosDaAutenticacao> = { pt, en, es };
