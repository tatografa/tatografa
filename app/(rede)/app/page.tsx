import { FeedEmTelaCheia } from "@/components/rede/feed-em-tela-cheia";
import { exigirUsuario } from "@/lib/auth/session";
import { textosDaRede } from "@/lib/i18n/rede-servidor";
import { placaresDosGrupos } from "@/lib/queries/grupos";
import { lerFeed } from "@/lib/queries/rede";

/**
 * O feed, em tela cheia (17/12): cada registro ocupa a tela e o próximo vem
 * arrastando para cima. Duas abas, pela URL — "Para você" (o padrão: o que o
 * RLS deixa ver, com quem eu sigo na frente) e "Seguindo" (`?aba=seguindo`:
 * só o meu, o de quem eu sigo e o dos meus grupos). Na URL e não em estado:
 * o voltar do navegador volta à aba certa e o link se cola numa conversa.
 */
export default async function Feed({ searchParams }: PageProps<"/app">) {
  const eu = await exigirUsuario();
  const busca = await searchParams;
  const aba = busca.aba === "seguindo" ? "seguindo" : "paraVoce";
  // Logo depois de publicar: quanto rendeu (era a página da publicação que dizia).
  const pontos = typeof busca.pontos === "string" ? Number(busca.pontos) : NaN;
  const [{ t, f }, publicacoes] = await Promise.all([textosDaRede(), lerFeed(eu.id, aba)]);
  // O placar do carrossel: os rankings dos desafios em que as publicações
  // entraram, numa ida só (0069). Só existem para quem é membro (RLS).
  const placares = await placaresDosGrupos(publicacoes.flatMap((p) => p.grupos.map((g) => g.id)));
  return (
    <FeedEmTelaCheia
      publicacoes={publicacoes}
      aba={aba}
      placares={placares}
      pontosRecentes={Number.isInteger(pontos) && pontos >= 0 && pontos <= 100 ? pontos : null}
      t={t}
      f={f}
    />
  );
}
