-- Zerar o placar de um grupo (só o dono).
--
-- Não se apaga nada: o grupo ganha `placar_zerado_em`, e o ranking passa a
-- somar só os registros feitos DEPOIS dele (dentro das datas, com a regra de
-- sempre). Os registros continuam no grupo, e o extrato de pontos de cada
-- pessoa não muda — ponto é da pessoa, o placar é do grupo.
--
-- O dono já tem update em `grupos` (policy `grupos_update`), então a coluna se
-- grava pelo update comum. Quem decide o VALOR é o gatilho: qualquer mudança
-- vira `now()`. Sem ele, o dono poderia pôr a data no futuro (ninguém pontua)
-- ou voltar para nulo (desfazer o zerar depois de os membros verem o placar
-- limpo). Zerar é "a partir de agora", e não se desfaz.

alter table public.grupos add column if not exists placar_zerado_em timestamptz;

comment on column public.grupos.placar_zerado_em is
  'Quando o dono zerou o placar. O ranking só soma registros feitos depois. Só vira now(), pelo gatilho grupos_placar_zerado_agora.';

create or replace function private.placar_zerado_agora()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.placar_zerado_em := null;
  elsif new.placar_zerado_em is distinct from old.placar_zerado_em then
    new.placar_zerado_em := now();
  end if;
  return new;
end;
$$;

drop trigger if exists grupos_placar_zerado_agora on public.grupos;
create trigger grupos_placar_zerado_agora
  before insert or update of placar_zerado_em on public.grupos
  for each row execute function private.placar_zerado_agora();

-- O ranking: a mesma conta da 0058, com o corte do zerar.
create or replace function public.ranking_do_grupo(p_grupo uuid)
returns table (perfil_id uuid, pontos int, dias int)
language sql stable security invoker set search_path = 'public' as $$
  with g as (
    select inicio, fim, placar_zerado_em from public.grupos where id = p_grupo
  ),
  por_dia as (
    select p.perfil_id, p.dia,
           max(private.pontos_da_publicacao(
             p.foto_path is not null,
             (select count(*)::int from public.publicacao_exercicios e where e.publicacao_id = p.id)
           )) as pts
      from public.publicacao_grupos pg
      join public.publicacoes p on p.id = pg.publicacao_id
      cross join g
     where pg.grupo_id = p_grupo
       and p.dia between g.inicio and g.fim
       and (g.placar_zerado_em is null or p.created_at >= g.placar_zerado_em)
     group by p.perfil_id, p.dia
  )
  select m.perfil_id,
         coalesce(sum(d.pts), 0)::int,
         (count(d.dia) filter (where d.pts > 0))::int
    from public.grupo_membros m
    left join por_dia d on d.perfil_id = m.perfil_id
   where m.grupo_id = p_grupo
   group by m.perfil_id
   order by 2 desc, 3 desc;
$$;

revoke execute on function public.ranking_do_grupo(uuid) from public, anon;
grant execute on function public.ranking_do_grupo(uuid) to authenticated;
