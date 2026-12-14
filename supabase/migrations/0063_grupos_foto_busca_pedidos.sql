-- 0063 · Foto do grupo, busca de grupos e pedido para entrar (pedido do Otávio, 14/12)
--
-- Até aqui o grupo era invisível para quem não é membro, e só se entrava pelo
-- link de convite. Agora:
--
-- * **Todo grupo aparece na busca** — nome, foto, datas, quantos membros, quem
--   criou e se é aberto ou fechado. O resto (membros, ranking, registros e o
--   link de convite) continua só para membros: a busca é uma função estreita
--   (`buscar_grupos`, security definer), **não** um select aberto em `grupos`,
--   porque a linha guarda o `convite`, que é o segredo do link.
-- * **Aberto** (`privado = false`): entra-se com um toque. **Fechado**
--   (`privado = true`, o padrão — os grupos que já existem eram fechados): a
--   pessoa manda um pedido e o dono aceita ou recusa. O link de convite
--   continua entrando direto nos dois casos: quem tem o link foi convidado.
-- * **Foto do grupo** num bucket próprio (`grupos`), com o caminho preso à
--   pasta do grupo por `check` (a lição da 0054). Quem lê: qualquer pessoa
--   logada, se alguma linha de `grupos` aponta para o arquivo — a foto aparece
--   na busca. Quem escreve e apaga: só o dono do grupo da pasta.
--
-- Membro continua nascendo só por função (`entrar_no_grupo`, `entrar_ou_pedir`,
-- `responder_pedido`), nunca por insert direto.

alter table public.grupos
  add column if not exists privado boolean not null default true,
  add column if not exists foto_path text;

alter table public.grupos add constraint grupos_foto_na_pasta
  check (foto_path is null or foto_path ~ ('^' || id::text || '/[^/]+$'));

-- ------------------------------------------------------------ pedidos ---

create table if not exists public.grupo_pedidos (
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  perfil_id uuid not null references public.perfis (id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key (grupo_id, perfil_id)
);
create index if not exists grupo_pedidos_perfil_idx on public.grupo_pedidos (perfil_id);
alter table public.grupo_pedidos enable row level security;

-- Vê o pedido quem pediu e o dono do grupo.
create policy grupo_pedidos_select on public.grupo_pedidos
  for select to authenticated
  using (perfil_id = (select auth.uid()) or private.dono_do_grupo(grupo_id));

-- Desistir (quem pediu). Aceitar ou recusar passa por `responder_pedido`.
create policy grupo_pedidos_delete on public.grupo_pedidos
  for delete to authenticated
  using (perfil_id = (select auth.uid()));

-- Quem virou membro (por convite, por aceite, por grupo aberto) não fica com
-- pedido pendurado.
create or replace function private.limpa_pedido_de_membro()
returns trigger language plpgsql security definer set search_path = 'public' as $$
begin
  delete from public.grupo_pedidos where grupo_id = new.grupo_id and perfil_id = new.perfil_id;
  return new;
end;
$$;
create trigger grupo_membros_limpa_pedido after insert on public.grupo_membros
  for each row execute function private.limpa_pedido_de_membro();

-- ------------------------------------------------------- foto: storage ---

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('grupos', 'grupos', false, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Recebe o nome da pasta como texto: pasta torta não pode estourar um cast.
create or replace function private.dono_da_pasta_do_grupo(p_pasta text)
returns boolean language sql stable security definer set search_path = 'public' as $$
  select exists (select 1 from public.grupos g where g.id::text = p_pasta and g.dono_id = (select auth.uid()));
$$;

-- `security definer` porque quem lê a foto pela busca não é membro, e o RLS
-- de `grupos` não lhe devolveria a linha.
create or replace function private.e_foto_de_grupo(p_nome text)
returns boolean language sql stable security definer set search_path = 'public' as $$
  select exists (select 1 from public.grupos g where g.foto_path = p_nome);
$$;

revoke execute on function private.dono_da_pasta_do_grupo(text) from public, anon;
revoke execute on function private.e_foto_de_grupo(text) from public, anon;
revoke execute on function private.limpa_pedido_de_membro() from public, anon;
grant execute on function private.dono_da_pasta_do_grupo(text) to authenticated;
grant execute on function private.e_foto_de_grupo(text) to authenticated;

create policy "grupos: le foto de grupo" on storage.objects
  for select to authenticated
  using (bucket_id = 'grupos' and private.e_foto_de_grupo(name));

create policy "grupos: dono escreve" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'grupos' and private.dono_da_pasta_do_grupo((storage.foldername(name))[1]));

create policy "grupos: dono apaga" on storage.objects
  for delete to authenticated
  using (bucket_id = 'grupos' and private.dono_da_pasta_do_grupo((storage.foldername(name))[1]));

-- ---------------------------------------------------------------- RPCs ---

-- A busca. Termo vazio: os grupos com mais gente, em andamento primeiro.
-- `%` e `_` do termo são escapados: são curingas do `ilike`.
create or replace function public.buscar_grupos(p_termo text default '')
returns table (
  id uuid, nome text, foto_path text, inicio date, fim date, privado boolean,
  membros int, dono text, sou_membro boolean, pedi boolean
)
language sql stable security definer set search_path = 'public' as $$
  with t as (
    select replace(replace(replace(left(btrim(coalesce(p_termo, '')), 60), '\', '\\'), '%', '\%'), '_', '\_') as termo
  )
  select g.id, g.nome, g.foto_path, g.inicio, g.fim, g.privado,
         (select count(*)::int from public.grupo_membros m where m.grupo_id = g.id) as membros,
         (select p.nome from public.perfis p where p.id = g.dono_id),
         exists (select 1 from public.grupo_membros m where m.grupo_id = g.id and m.perfil_id = auth.uid()),
         exists (select 1 from public.grupo_pedidos q where q.grupo_id = g.id and q.perfil_id = auth.uid())
    from public.grupos g, t
   where auth.uid() is not null
     and (t.termo = '' or g.nome ilike '%' || t.termo || '%')
   order by (g.fim >= (now() at time zone 'America/Sao_Paulo')::date) desc, membros desc, g.created_at desc
   limit 30;
$$;

-- O mesmo resumo, de um grupo só: a página do grupo para quem não é membro.
create or replace function public.resumo_do_grupo(p_grupo uuid)
returns table (
  id uuid, nome text, foto_path text, inicio date, fim date, privado boolean,
  membros int, dono text, sou_membro boolean, pedi boolean
)
language sql stable security definer set search_path = 'public' as $$
  select g.id, g.nome, g.foto_path, g.inicio, g.fim, g.privado,
         (select count(*)::int from public.grupo_membros m where m.grupo_id = g.id),
         (select p.nome from public.perfis p where p.id = g.dono_id),
         exists (select 1 from public.grupo_membros m where m.grupo_id = g.id and m.perfil_id = auth.uid()),
         exists (select 1 from public.grupo_pedidos q where q.grupo_id = g.id and q.perfil_id = auth.uid())
    from public.grupos g
   where g.id = p_grupo and auth.uid() is not null;
$$;

-- Entrar (grupo aberto) ou pedir para entrar (fechado). Devolve 'membro'
-- (já era), 'entrou' ou 'pedido'.
create or replace function public.entrar_ou_pedir(p_grupo uuid)
returns text language plpgsql security definer set search_path = 'public' as $$
declare
  v_eu uuid := auth.uid();
  v_privado boolean;
begin
  if v_eu is null or not exists (select 1 from public.perfis where id = v_eu) then
    raise exception 'sem_perfil' using errcode = '42501';
  end if;
  select privado into v_privado from public.grupos where id = p_grupo;
  if v_privado is null then
    raise exception 'grupo_inexistente' using errcode = 'P0002';
  end if;
  if exists (select 1 from public.grupo_membros where grupo_id = p_grupo and perfil_id = v_eu) then
    return 'membro';
  end if;
  if v_privado then
    insert into public.grupo_pedidos (grupo_id, perfil_id) values (p_grupo, v_eu) on conflict do nothing;
    return 'pedido';
  end if;
  if (select count(*) from public.grupo_membros where grupo_id = p_grupo) >= 100 then
    raise exception 'grupo_cheio' using errcode = '22023';
  end if;
  insert into public.grupo_membros (grupo_id, perfil_id) values (p_grupo, v_eu) on conflict do nothing;
  return 'entrou';
end;
$$;

-- O dono aceita ou recusa um pedido. Recusar só apaga o pedido (a pessoa pode
-- pedir de novo); aceitar põe a pessoa no grupo, respeitando o teto de 100.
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
    insert into public.grupo_membros (grupo_id, perfil_id) values (p_grupo, p_perfil) on conflict do nothing;
  end if;
  delete from public.grupo_pedidos where grupo_id = p_grupo and perfil_id = p_perfil;
end;
$$;

revoke execute on function public.buscar_grupos(text) from public, anon;
revoke execute on function public.resumo_do_grupo(uuid) from public, anon;
revoke execute on function public.entrar_ou_pedir(uuid) from public, anon;
revoke execute on function public.responder_pedido(uuid, uuid, boolean) from public, anon;
grant execute on function public.buscar_grupos(text) to authenticated;
grant execute on function public.resumo_do_grupo(uuid) to authenticated;
grant execute on function public.entrar_ou_pedir(uuid) to authenticated;
grant execute on function public.responder_pedido(uuid, uuid, boolean) to authenticated;
