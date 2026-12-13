/*
 * A conversa de uma publicação no formato do Instagram (pedido do Otávio,
 * 13/12): comentários de topo em ordem, e embaixo de cada um as respostas,
 * também em ordem. Um nível só — quem responde a uma resposta pendura no
 * comentário de cima, com o @ da pessoa no texto (o banco garante, 0059).
 * Neutro e puro: a folha (cliente) usa, e dá para testar sem banco.
 */

type ComRespostaA = { id: string; respostaA: string | null };

export type Fio<C> = { comentario: C; respostas: C[] };

/**
 * Agrupa a lista plana (já em ordem de criação) em fios. Resposta cujo pai não
 * veio na lista — apagado no meio do caminho, ou cortado pelo limite da
 * consulta — sobe como comentário de topo em vez de sumir.
 */
export function organizarConversa<C extends ComRespostaA>(lista: C[]): Fio<C>[] {
  const topo = new Set(lista.filter((c) => c.respostaA === null).map((c) => c.id));
  const fios: Fio<C>[] = [];
  const porId = new Map<string, Fio<C>>();
  for (const c of lista) {
    if (c.respostaA !== null && topo.has(c.respostaA)) continue;
    const fio = { comentario: c, respostas: [] };
    fios.push(fio);
    porId.set(c.id, fio);
  }
  for (const c of lista) {
    if (c.respostaA !== null && topo.has(c.respostaA)) porId.get(c.respostaA)?.respostas.push(c);
  }
  return fios;
}

export type ParteDoTexto = { tipo: "texto"; valor: string } | { tipo: "mencao"; usuario: string };

/**
 * Separa as menções (@usuario) do resto do texto, para virarem link para o
 * perfil. A forma é a regra do @ (lib/domain/usuario.ts); um ponto no fim é
 * pontuação da frase, não parte do @.
 */
export function partesDoComentario(texto: string): ParteDoTexto[] {
  const partes: ParteDoTexto[] = [];
  const padrao = /(^|[^a-z0-9_.@])@([a-z0-9_.]{3,20})/gi;
  let fim = 0;
  for (const m of texto.matchAll(padrao)) {
    let usuario = m[2].toLowerCase().replace(/\.+$/, "");
    if (usuario.length < 3 || usuario.includes("..")) continue;
    usuario = usuario.slice(0, 20);
    const inicio = (m.index ?? 0) + m[1].length;
    if (inicio > fim) partes.push({ tipo: "texto", valor: texto.slice(fim, inicio) });
    partes.push({ tipo: "mencao", usuario });
    fim = inicio + 1 + usuario.length;
  }
  if (fim < texto.length) partes.push({ tipo: "texto", valor: texto.slice(fim) });
  return partes;
}

/** O começo do campo ao responder: "@usuario " — sem o @ quando a resposta é ao próprio comentário. */
export function comecoDaResposta(usuarioDoAlvo: string, meuUsuario: string): string {
  return usuarioDoAlvo && usuarioDoAlvo !== meuUsuario ? `@${usuarioDoAlvo} ` : "";
}
