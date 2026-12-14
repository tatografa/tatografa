-- 0065 · Números de novidade no menu (pedido do Otávio, 14/12)
--
-- O número vermelho em cima de "Grupos" e de "Perfil" no menu de baixo, e em
-- cada grupo da lista. "Novo" é medido contra a última vez que a pessoa olhou:
--
-- * **Seguidores novos:** quem passou a me seguir depois de
--   `perfis.seguidores_vistos_em`. Some ao abrir a minha lista de seguidores.
-- * **Por grupo:** quem entrou e os registros postados por **outras** pessoas
--   no grupo depois de `grupo_membros.visto_em`, mais — só para o dono — os
--   pedidos para entrar **pendentes**: pedido não é notícia, é tarefa, e o
--   número fica até ele responder. Some (menos os pedidos) ao abrir o grupo.
--
-- As duas colunas nascem em `now()`, inclusive para quem já existe: ninguém
-- abre o app amanhã com 40 "novidades" de coisas que já viu. Quem entra num
-- grupo também nasce com `visto_em = now()` — os registros antigos do grupo não
-- são novidade para quem acabou de chegar.
--
-- Contar é `security invoker`: cada parcela passa pelo RLS de quem pergunta
-- (pedido só o dono lê; registro do grupo só o membro). Marcar como visto é
-- função `security definer` estreita — `grupo_membros` não tem policy de update,
-- e não ganha uma: a única coluna que a pessoa muda é o próprio `visto_em`.

alter table public.perfis
  add column if not exists seguidores_vistos_em timestamptz not null default now();
alter table public.grupo_membros
  add column if not exists visto_em timestamptz not null default now();

-- Uma linha com grupo nulo (seguidores novos) e uma por grupo meu.
create or replace function public.minhas_novidades()
returns table (grupo_id uuid, n int)
language sql stable security invoker set search_path = 'public' as $$
  select null::uuid,
         (select count(*)::int
            from public.seguidores s
            join public.perfis p on p.id = (select auth.uid())
           where s.seguido_id = (select auth.uid()) and s.created_at > p.seguidores_vistos_em)
  union all
  select m.grupo_id,
         ( (select count(*) from public.grupo_membros o
             where o.grupo_id = m.grupo_id and o.perfil_id <> m.perfil_id and o.entrou_em > m.visto_em)
         + (select count(*) from public.publicacao_grupos pg
              join public.publicacoes p on p.id = pg.publicacao_id
             where pg.grupo_id = m.grupo_id and p.perfil_id <> m.perfil_id and p.created_at > m.visto_em)
         + (select count(*) from public.grupo_pedidos q
              join public.grupos g on g.id = q.grupo_id
             where q.grupo_id = m.grupo_id and g.dono_id = m.perfil_id)
         )::int
    from public.grupo_membros m
   where m.perfil_id = (select auth.uid());
$$;

create or replace function public.marcar_grupo_visto(p_grupo uuid)
returns void language sql security definer set search_path = 'public' as $$
  update public.grupo_membros set visto_em = now()
   where grupo_id = p_grupo and perfil_id = auth.uid();
$$;

create or replace function public.marcar_seguidores_vistos()
returns void language sql security definer set search_path = 'public' as $$
  update public.perfis set seguidores_vistos_em = now() where id = auth.uid();
$$;

revoke execute on function public.minhas_novidades() from public, anon;
revoke execute on function public.marcar_grupo_visto(uuid) from public, anon;
revoke execute on function public.marcar_seguidores_vistos() from public, anon;
grant execute on function public.minhas_novidades() to authenticated;
grant execute on function public.marcar_grupo_visto(uuid) to authenticated;
grant execute on function public.marcar_seguidores_vistos() to authenticated;
