/**
 * A regra do @usuario, a mesma do `check` de `perfis.usuario` (0055): de 3 a
 * 20 caracteres, minúsculas, números, ponto e _, sem ponto na ponta nem dois
 * seguidos. Neutro: o cadastro, `/bem-vindo` e a edição do perfil validam aqui
 * antes de o banco recusar. Mudou lá, muda aqui.
 */
export function normalizarUsuario(valor: string): string {
  return valor.trim().replace(/^@/, "").toLowerCase();
}

export function usuarioValido(valor: string): boolean {
  return /^[a-z0-9_.]{3,20}$/.test(valor) && !/^\.|\.$|\.\./.test(valor);
}

/** Uma sugestão de @ a partir do nome: "Ana Souza" → "anasouza". O banco confere se está livre. */
export function sugestaoDeUsuario(nome: string): string {
  const base = nome
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 20);
  return base.length >= 3 ? base : "";
}
