-- 0066 · A entrada que o dono aceitou não é novidade para ele (achado no teste da 0065)
--
-- O dono abria o grupo, aceitava um pedido — e o número voltava a 1: a pessoa
-- aceita "entrou no grupo" depois do último `visto_em` dele. Não é notícia para
-- quem acabou de clicar em Aceitar. `grupo_membros.aceito_por` guarda quem
-- aceitou (só `responder_pedido` preenche), e a contagem de "quem entrou" pula
-- as entradas aceitas por quem pergunta. Para os outros membros continua sendo
-- novidade: eles não viram a pessoa chegar.

alter table public.grupo_membros
  add column if not exists aceito_por uuid references public.perfis (id) on delete set null;
-- (A chave estrangeira saiu na 0067: quebrou o embutido grupo_membros → perfis.)

create or replace function public.responder_pedido(p_grupo uuid, p_perfil uuid, p_aceitar boolean)
returns void language plpgsql security definer set search_path = 'public' as $$
begin
  if not exists (select 1 from public.grupos where id = p_grupo and dono_id = auth.uid()) then
    raise exception 'nao_e_dono' using errcode = '42501';
  end if;
  if not exists (select 1 from public.grupo_pedidos where grupo_id = p_grupo and perfil_id = p_perfil) then
    raise exception 'sem_pedido' using errcode = 'P0002';
  end if;
  if p_aceitar then
    if (select count(*) from public.grupo_membros where grupo_id = p_grupo) >= 100 then
      raise exception 'grupo_cheio' using errcode = '22023';
    end if;
    insert into public.grupo_membros (grupo_id, perfil_id, aceito_por) values (p_grupo, p_perfil, auth.uid())
    on conflict do nothing;
  end if;
  delete from public.grupo_pedidos where grupo_id = p_grupo and perfil_id = p_perfil;
end;
$$;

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
             where o.grupo_id = m.grupo_id and o.perfil_id <> m.perfil_id and o.entrou_em > m.visto_em
               and o.aceito_por is distinct from m.perfil_id)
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
