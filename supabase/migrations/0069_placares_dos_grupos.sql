-- 0069 · O placar do desafio no carrossel do feed (fase 2 do feed em tela cheia).
--
-- A publicação feita num desafio ganha uma página com o placar dele. O feed tem
-- até 30 publicações e elas caem em poucos grupos; pedir `ranking_do_grupo`
-- uma vez por grupo seria uma ida ao banco por grupo. Esta função devolve os
-- rankings de vários grupos numa ida só, com o nome e o @ de cada pessoa.
--
-- Invoker, como `ranking_do_grupo`, que ela chama: quem não é membro do grupo
-- não lê o grupo nem os membros (RLS de 0058) e recebe zero linhas daquele
-- grupo. Teto de 20 grupos por chamada — o feed nunca pede mais que isso.

create or replace function public.placares_dos_grupos(p_grupos uuid[])
returns table (grupo_id uuid, perfil_id uuid, nome text, usuario text, pontos int, dias int)
language sql stable security invoker set search_path = 'public' as $$
  select g.id, r.perfil_id, pf.nome, pf.usuario, r.pontos, r.dias
    from unnest((p_grupos)[1:20]) as g(id)
   cross join lateral public.ranking_do_grupo(g.id) r
    join public.perfis pf on pf.id = r.perfil_id
   order by g.id, r.pontos desc, r.dias desc, pf.nome;
$$;

revoke execute on function public.placares_dos_grupos(uuid[]) from public, anon;
grant execute on function public.placares_dos_grupos(uuid[]) to authenticated;
