import { NextResponse, type NextRequest } from "next/server";

import {
  COOKIE_DO_IDIOMA,
  VALIDADE_DO_IDIOMA,
  ehIdioma,
} from "@/lib/domain/idioma";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * Roda antes de cada requisição de página. Faz duas coisas:
 *
 * 1. Renova a sessão do Supabase (obrigatório — ver lib/supabase/proxy.ts).
 * 2. Desvia quem não está logado para o login, antes de renderizar qualquer
 *    coisa. É uma checagem *otimista*: a autorização de verdade acontece no
 *    layout de `/app`, com `exigirPerfil()`, que confere a linha em `perfis`.
 *    Proxy não é lugar de decidir permissão — é lugar de evitar render à toa.
 */
export async function proxy(request: NextRequest) {
  // O idioma pedido na URL entra também na requisição, e não só na resposta: o
  // layout das telas de entrada não vê a URL, só o cookie — sem isto, a página
  // que troca de idioma desenharia a moldura ainda na língua anterior.
  const lang = request.nextUrl.searchParams.get("lang");
  if (ehIdioma(lang)) request.cookies.set(COOKIE_DO_IDIOMA, lang);

  const { response, user } = await updateSession(request);
  const { pathname, search } = request.nextUrl;

  const exigeSessao = ["/app", "/bem-vindo"].some(
    (raiz) => pathname === raiz || pathname.startsWith(`${raiz}/`),
  );
  if (exigeSessao && !user) {
    const login = new URL("/entrar", request.url);
    // Volta para onde a pessoa queria ir depois de entrar.
    if (pathname !== "/app") login.searchParams.set("proximo", pathname + search);
    return NextResponse.redirect(login);
  }

  // Já logado não precisa ver as telas de entrada de novo.
  if (user && (pathname === "/entrar" || pathname === "/cadastro")) {
    return NextResponse.redirect(new URL("/app", request.url));
  }

  // `?lang=` na URL vira o idioma desta pessoa daqui em diante (lib/domain/idioma.ts).
  // Grava a cada `?lang=`, que só aparece quando alguém escolhe pelo seletor.
  if (ehIdioma(lang)) {
    response.cookies.set(COOKIE_DO_IDIOMA, lang, {
      path: "/",
      maxAge: VALIDADE_DO_IDIOMA,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Tudo, menos arquivos estáticos e imagens — o proxy faz uma chamada de
     * rede por requisição, e não faz sentido pagá-la por um .svg.
     */
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
