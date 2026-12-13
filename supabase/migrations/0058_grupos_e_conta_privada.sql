-- 0058 · Grupos de desafio, conta privada e destino do registro (13/12/2026).
--
-- Decisões do Otávio (docs/plan/grupos-e-desafios.md):
--   * O registro tem destino: o perfil e/ou um ou mais grupos.
--     - No perfil, conta pública: qualquer pessoa com conta vê.
--     - No perfil, conta privada: só amigos — quem a pessoa segue **e** que a
--       segue de volta. Sem fila de pedidos: seguir de volta é aprovar.
--     - No grupo: só os membros do grupo.
--   * Seguir continua existindo.
--   * Grupo é um desafio com início e fim; o ranking conta os registros feitos
--     no grupo dentro das datas, com a mesma regra dos pontos.
--   * Entra-se por link de convite.
--
-- Não destrutiva: colunas novas com padrão que preserva o comportamento de
-- hoje (perfil público, registro no perfil), tabelas novas e policies de
-- leitura apertadas. Os pontos (extrato) não mudam: continuam um por dia.

-- -------------------------------------------------------------- colunas ---

alter table public.perfis
  add column if not exists privado boolean not null default false;

alter table public.publicacoes
  add column if not exists no_perfil boolean not null default true;

-- ------------------------------------------------------------- tabelas ---

create table if not exists public.grupos (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(btrim(nome)) between 1 and 60),
  dono_id uuid not null references public.perfis (id) on delete cascade,
  inicio date not null,
  fim date not null,
  -- 32 caracteres hex (122 bits aleatórios): o convite é o segredo do link.
  convite text not null unique default replace(gen_random_uuid()::text, '-', '')
    check (convite ~ '^[0-9a-f]{32}$'),
  created_at timestamptz not null default now(),
  check (fim >= inicio),
  check (fim - inicio <= 366)
);
create index if not exists grupos_dono_idx on public.grupos (dono_id);

create table if not exists public.grupo_membros (
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  perfil_id uuid not null references public.perfis (id) on delete cascade,
  entrou_em timestamptz not null default now(),
  primary key (grupo_id, perfil_id)
);
create index if not exists grupo_membros_perfil_idx on public.grupo_membros (perfil_id);

create table if not exists public.publicacao_grupos (
  publicacao_id uuid not null references public.publicacoes (id) on delete cascade,
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  primary key (publicacao_id, grupo_id)
);
create index if not exists publicacao_grupos_grupo_idx on public.publicacao_grupos (grupo_id);

alter table public.grupos enable row level security;
alter table public.grupo_membros enable row level security;
alter table public.publicacao_grupos enable row level security;

-- ------------------------------------------------------------- helpers ---
-- No schema `private`: o PostgREST não os publica. `security definer` porque
-- leem tabelas cuja policy depende deles — sem isso, recursão de RLS.

create or replace function private.membro_do_grupo(p_grupo uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.grupo_membros
     where grupo_id = p_grupo and perfil_id = (select auth.uid())
  );
$$;

create or replace function private.dono_do_grupo(p_grupo uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.grupos where id = p_grupo and dono_id = (select auth.uid())
  );
$$;

-- Amigos: seguem um ao outro.
create or replace function private.sao_amigos(p_a uuid, p_b uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.seguidores where seguidor_id = p_a and seguido_id = p_b)
     and exists (select 1 from public.seguidores where seguidor_id = p_b and seguido_id = p_a);
$$;

-- O perfil deste autor deixa quem pergunta ver os registros do perfil?
create or replace function private.perfil_visivel(p_autor uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select p_autor = (select auth.uid())
      or exists (select 1 from public.perfis where id = p_autor and not privado)
      or private.sao_amigos((select auth.uid()), p_autor);
$$;

-- O registro foi feito num grupo de que quem pergunta é membro?
create or replace function private.publicacao_no_meu_grupo(p_publicacao uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
      from public.publicacao_grupos pg
      join public.grupo_membros gm on gm.grupo_id = pg.grupo_id
     where pg.publicacao_id = p_publicacao and gm.perfil_id = (select auth.uid())
  );
$$;

revoke execute on function private.membro_do_grupo(uuid) from public, anon;
revoke execute on function private.dono_do_grupo(uuid) from public, anon;
revoke execute on function private.sao_amigos(uuid, uuid) from public, anon;
revoke execute on function private.perfil_visivel(uuid) from public, anon;
revoke execute on function private.publicacao_no_meu_grupo(uuid) from public, anon;
grant execute on function private.membro_do_grupo(uuid) to authenticated;
grant execute on function private.dono_do_grupo(uuid) to authenticated;
grant execute on function private.sao_amigos(uuid, uuid) to authenticated;
grant execute on function private.perfil_visivel(uuid) to authenticated;
grant execute on function private.publicacao_no_meu_grupo(uuid) to authenticated;

-- ------------------------------------------- leitura dos registros ---
-- A regra mora em `publicacoes_select`. Tudo o que pendura num registro
-- (exercícios, séries, curtidas, comentários, a foto no bucket) confere com
-- um `exists` em `publicacoes` — e esse `exists` passa pelo RLS de quem
-- pergunta, então herda a regra sem uma segunda cópia dela.

alter policy publicacoes_select on public.publicacoes
  using (
    perfil_id = (select auth.uid())
    or (no_perfil and private.perfil_visivel(perfil_id))
    or private.publicacao_no_meu_grupo(id)
  );

alter policy publicacao_exercicios_select on public.publicacao_exercicios
  using (exists (select 1 from public.publicacoes p where p.id = publicacao_id));

alter policy publicacao_series_select on public.publicacao_series
  using (exists (select 1 from public.publicacao_exercicios e where e.id = exercicio_id));

alter policy curtidas_select on public.curtidas
  using (exists (select 1 from public.publicacoes p where p.id = publicacao_id));

alter policy comentarios_select on public.comentarios
  using (exists (select 1 from public.publicacoes p where p.id = publicacao_id));

-- Curtir e comentar só o que se pode ver: sem isto, quem soubesse o id de um
-- registro de grupo alheio curtiria e comentaria às cegas.
alter policy curtidas_insert on public.curtidas
  with check (
    perfil_id = (select auth.uid())
    and exists (select 1 from public.publicacoes p where p.id = publicacao_id)
  );

alter policy comentarios_insert on public.comentarios
  with check (
    autor_id = (select auth.uid())
    and exists (select 1 from public.publicacoes p where p.id = publicacao_id)
  );

-- A foto: a policy "publicacoes: le quem ve a publicacao" já faz `exists` em
-- `publicacoes`, que agora passa pela regra nova. Não muda.

-- ---------------------------------------------------------- grupos ---

create policy grupos_select on public.grupos
  for select to authenticated
  using (private.membro_do_grupo(id));

-- Só quem criou edita (nome, datas, link) — e não passa o grupo adiante.
create policy grupos_update on public.grupos
  for update to authenticated
  using (dono_id = (select auth.uid()))
  with check (dono_id = (select auth.uid()));

create policy grupos_delete on public.grupos
  for delete to authenticated
  using (dono_id = (select auth.uid()));

-- Criar passa por `criar_grupo` (grupo + quem criou como membro, juntos).

create policy grupo_membros_select on public.grupo_membros
  for select to authenticated
  using (private.membro_do_grupo(grupo_id));

-- Sair (quem não é dono) ou tirar alguém (o dono, que não sai do próprio
-- grupo: para isso apaga o grupo). Entrar passa por `entrar_no_grupo`.
create policy grupo_membros_delete on public.grupo_membros
  for delete to authenticated
  using (
    (perfil_id = (select auth.uid()) and not private.dono_do_grupo(grupo_id))
    or (private.dono_do_grupo(grupo_id) and perfil_id <> (select auth.uid()))
  );

create policy publicacao_grupos_select on public.publicacao_grupos
  for select to authenticated
  using (private.membro_do_grupo(grupo_id));

-- Sem insert/update/delete diretos: o vínculo nasce em `publicar_treino`, que
-- confere a filiação, e some com a publicação (cascata).

-- --------------------------------------------------------------- RPCs ---

create or replace function public.criar_grupo(p_nome text, p_inicio date, p_fim date)
returns uuid language plpgsql security definer set search_path = 'public' as $$
declare
  v_eu uuid := auth.uid();
  v_id uuid;
begin
  if v_eu is null or not exists (select 1 from public.perfis where id = v_eu) then
    raise exception 'sem_perfil' using errcode = '42501';
  end if;
  insert into public.grupos (nome, dono_id, inicio, fim)
  values (btrim(p_nome), v_eu, p_inicio, p_fim)
  returning id into v_id;
  insert into public.grupo_membros (grupo_id, perfil_id) values (v_id, v_eu);
  return v_id;
end;
$$;

-- O que a tela de convite mostra antes de entrar. Só com o convite em mãos.
create or replace function public.grupo_por_convite(p_convite text)
returns table (id uuid, nome text, inicio date, fim date, membros int, dono text, ja_sou_membro boolean)
language sql stable security definer set search_path = 'public' as $$
  select g.id, g.nome, g.inicio, g.fim,
         (select count(*)::int from public.grupo_membros m where m.grupo_id = g.id),
         (select p.nome from public.perfis p where p.id = g.dono_id),
         exists (select 1 from public.grupo_membros m where m.grupo_id = g.id and m.perfil_id = auth.uid())
    from public.grupos g
   where g.convite = lower(btrim(p_convite));
$$;

create or replace function public.entrar_no_grupo(p_convite text)
returns uuid language plpgsql security definer set search_path = 'public' as $$
declare
  v_eu uuid := auth.uid();
  v_grupo uuid;
begin
  if v_eu is null or not exists (select 1 from public.perfis where id = v_eu) then
    raise exception 'sem_perfil' using errcode = '42501';
  end if;
  select id into v_grupo from public.grupos where convite = lower(btrim(p_convite));
  if v_grupo is null then
    raise exception 'convite_invalido' using errcode = 'P0002';
  end if;
  if (select count(*) from public.grupo_membros where grupo_id = v_grupo) >= 100 then
    raise exception 'grupo_cheio' using errcode = '22023';
  end if;
  insert into public.grupo_membros (grupo_id, perfil_id) values (v_grupo, v_eu)
  on conflict do nothing;
  return v_grupo;
end;
$$;

-- O ranking do desafio: por membro, cada dia dentro das datas vale o que o
-- melhor registro daquele dia **feito no grupo** valeria em pontos (a regra de
-- `pontos_da_publicacao`: 10 com foto, +5 com exercícios). Um dia conta uma
-- vez. Contado aqui, e não no extrato, porque o extrato pontua o primeiro
-- registro do dia em qualquer destino — e quem treina em dois desafios
-- registra uma vez e aparece nos dois.
-- `security invoker`: quem não é membro não lê o grupo e recebe nada.
create or replace function public.ranking_do_grupo(p_grupo uuid)
returns table (perfil_id uuid, pontos int, dias int)
language sql stable security invoker set search_path = 'public' as $$
  with g as (
    select inicio, fim from public.grupos where id = p_grupo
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
     where pg.grupo_id = p_grupo and p.dia between g.inicio and g.fim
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

-- O feed: os meus registros, os do perfil de quem eu sigo (se eu puder vê-los)
-- e os dos meus grupos. Só os ids, na ordem; a página monta os cartões.
create or replace function public.feed_ids(p_limite int default 30)
returns table (id uuid)
language sql stable security invoker set search_path = 'public' as $$
  select p.id
    from public.publicacoes p
   where p.perfil_id = auth.uid()
      or (p.no_perfil and p.perfil_id in (select s.seguido_id from public.seguidores s where s.seguidor_id = auth.uid()))
      or private.publicacao_no_meu_grupo(p.id)
   order by p.created_at desc
   limit least(greatest(p_limite, 1), 60);
$$;

revoke execute on function public.criar_grupo(text, date, date) from public, anon;
revoke execute on function public.grupo_por_convite(text) from public, anon;
revoke execute on function public.entrar_no_grupo(text) from public, anon;
revoke execute on function public.ranking_do_grupo(uuid) from public, anon;
revoke execute on function public.feed_ids(int) from public, anon;
grant execute on function public.criar_grupo(text, date, date) to authenticated;
grant execute on function public.grupo_por_convite(text) to authenticated;
grant execute on function public.entrar_no_grupo(text) to authenticated;
grant execute on function public.ranking_do_grupo(uuid) to authenticated;
grant execute on function public.feed_ids(int) to authenticated;
-- O ranking roda como quem pergunta e usa a regra dos pontos (função pura).
grant execute on function private.pontos_da_publicacao(boolean, integer) to authenticated;

-- ------------------------------------------- registrar com destino ---
-- `publicar_treino` ganha `no_perfil` (padrão true) e `grupos` (lista de ids).
-- Precisa haver ao menos um destino, e cada grupo precisa ser meu.

create or replace function public.publicar_treino(p jsonb)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_eu        uuid := auth.uid();
  v_id        uuid;
  v_dia       date := (now() at time zone 'America/Sao_Paulo')::date;
  v_foto      text := nullif(btrim(coalesce(p ->> 'foto_path', '')), '');
  v_fonte     text := coalesce(nullif(p ->> 'fonte', ''), 'manual');
  v_exs       jsonb := coalesce(p -> 'exercicios', '[]'::jsonb);
  v_no_perfil boolean := coalesce((p ->> 'no_perfil')::boolean, true);
  v_grupos    jsonb := coalesce(p -> 'grupos', '[]'::jsonb);
  v_grupo     uuid;
  v_pontos    smallint;
  v_ex        jsonb;
  v_serie     jsonb;
  v_ex_id     uuid;
  v_i         int := 0;
  v_j         int;
begin
  if v_eu is null then
    raise exception 'sem_sessao' using errcode = '42501';
  end if;
  if not exists (select 1 from public.perfis where id = v_eu) then
    raise exception 'sem_perfil' using errcode = '42501';
  end if;
  if jsonb_typeof(v_exs) <> 'array' or jsonb_array_length(v_exs) > 30 then
    raise exception 'exercicios_invalidos' using errcode = '22023';
  end if;
  if jsonb_typeof(v_grupos) <> 'array' or jsonb_array_length(v_grupos) > 20 then
    raise exception 'grupos_invalidos' using errcode = '22023';
  end if;
  if not v_no_perfil and jsonb_array_length(v_grupos) = 0 then
    raise exception 'sem_destino' using errcode = '22023';
  end if;
  for v_grupo in select (jsonb_array_elements_text(v_grupos))::uuid loop
    if not exists (select 1 from public.grupo_membros where grupo_id = v_grupo and perfil_id = v_eu) then
      raise exception 'grupo_alheio' using errcode = '42501';
    end if;
  end loop;

  -- A foto tem que estar na pasta de quem publica **e** ter subido de verdade:
  -- é ela que pontua, e um caminho inventado pontuaria sem foto nenhuma.
  if v_foto is not null and not exists (
    select 1 from storage.objects o
     where o.bucket_id = 'publicacoes' and o.name = v_foto
       and (storage.foldername(o.name))[1] = v_eu::text
  ) then
    raise exception 'foto_inexistente' using errcode = '22023';
  end if;

  v_pontos := private.pontos_da_publicacao(v_foto is not null, jsonb_array_length(v_exs));
  if v_pontos > 0 and exists (
    select 1 from public.publicacoes where perfil_id = v_eu and dia = v_dia and pontos_ganhos > 0
  ) then
    v_pontos := 0;
  end if;

  begin
    insert into public.publicacoes
      (perfil_id, titulo, legenda, foto_path, duracao_min, iniciado_em, fonte, externo_id, dia, pontos_ganhos, no_perfil)
    values (
      v_eu,
      btrim(p ->> 'titulo'),
      nullif(btrim(coalesce(p ->> 'legenda', '')), ''),
      v_foto,
      nullif(p ->> 'duracao_min', '')::smallint,
      nullif(p ->> 'iniciado_em', '')::timestamptz,
      v_fonte,
      nullif(btrim(coalesce(p ->> 'externo_id', '')), ''),
      v_dia,
      v_pontos,
      v_no_perfil
    )
    returning id into v_id;
  exception when unique_violation then
    -- Dois registros do mesmo dia ao mesmo tempo: o segundo entra sem pontos.
    -- O mesmo treino importado duas vezes não entra.
    if v_fonte <> 'manual' and exists (
      select 1 from public.publicacoes
       where perfil_id = v_eu and fonte = v_fonte and externo_id = nullif(btrim(coalesce(p ->> 'externo_id', '')), '')
    ) then
      raise exception 'ja_importado' using errcode = '23505';
    end if;
    v_pontos := 0;
    insert into public.publicacoes
      (perfil_id, titulo, legenda, foto_path, duracao_min, iniciado_em, fonte, externo_id, dia, pontos_ganhos, no_perfil)
    values (
      v_eu, btrim(p ->> 'titulo'), nullif(btrim(coalesce(p ->> 'legenda', '')), ''), v_foto,
      nullif(p ->> 'duracao_min', '')::smallint, nullif(p ->> 'iniciado_em', '')::timestamptz,
      v_fonte, nullif(btrim(coalesce(p ->> 'externo_id', '')), ''), v_dia, 0, v_no_perfil
    )
    returning id into v_id;
  end;

  insert into public.publicacao_grupos (publicacao_id, grupo_id)
  select distinct v_id, (jsonb_array_elements_text(v_grupos))::uuid;

  for v_ex in select * from jsonb_array_elements(v_exs) loop
    v_i := v_i + 1;
    if jsonb_typeof(coalesce(v_ex -> 'series', '[]'::jsonb)) <> 'array'
       or jsonb_array_length(coalesce(v_ex -> 'series', '[]'::jsonb)) > 20 then
      raise exception 'series_invalidas' using errcode = '22023';
    end if;

    insert into public.publicacao_exercicios (publicacao_id, posicao, nome, catalogo_id)
    values (v_id, v_i, btrim(v_ex ->> 'nome'), nullif(v_ex ->> 'catalogo_id', '')::uuid)
    returning id into v_ex_id;

    v_j := 0;
    for v_serie in select * from jsonb_array_elements(coalesce(v_ex -> 'series', '[]'::jsonb)) loop
      v_j := v_j + 1;
      insert into public.publicacao_series (exercicio_id, posicao, repeticoes, carga_kg)
      values (v_ex_id, v_j, nullif(v_serie ->> 'repeticoes', '')::smallint, nullif(v_serie ->> 'carga_kg', '')::numeric);
    end loop;
  end loop;

  if v_pontos > 0 then
    insert into public.pontos (perfil_id, quantidade, motivo, publicacao_id)
    values (v_eu, v_pontos, 'treino', v_id);
  end if;

  return jsonb_build_object('id', v_id, 'pontos', v_pontos);
end;
$function$;
