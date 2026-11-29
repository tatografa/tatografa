-- 0055 · A rede social de treino (pivô de 29/11/2026)
--
-- O Reps Club deixa de ser personal + aluno e vira uma rede: quem treina posta
-- o treino (foto e exercícios), segue quem quiser e ganha pontos pela
-- constância. Plano em docs/plan/rede-social.md.
--
-- **Não destrutiva.** As tabelas do produto antigo (trainers, students,
-- mesocycles, workouts, posts…) ficam onde estão, sem tela, até os dados do
-- piloto serem exportados; saem numa migration própria. Os nomes novos são em
-- português e não colidem com os antigos — `workouts` e `posts` continuam
-- sendo do produto que sai.
--
-- Cinco regras que esta migration fixa no banco, e não na tela:
--
-- 1. **Perfil é a identidade.** `perfis.id` é o id de `auth.users`; o @usuario
--    é único, minúsculo, e é o endereço público da pessoa.
-- 2. **Publicar é uma porta só** (`publicar_treino`, security definer). Não há
--    policy de insert em `publicacoes`: a função confere a foto no storage,
--    grava publicação, exercícios e séries numa transação, e calcula os pontos.
--    Ponto calculado pela tela seria ponto que a tela inventa.
-- 3. **Pontos são extrato, não saldo.** `pontos` só cresce: ganhar é uma linha,
--    apagar a publicação é outra (o estorno). Ninguém escreve nela pela API.
--    É o formato que uma loja de pontos e um cartão vão exigir de auditoria.
-- 4. **Um dia, uma pontuação.** Índice parcial em `publicacoes (perfil_id, dia)`
--    onde pontuou: dois cliques ao mesmo tempo não pontuam duas vezes.
-- 5. **Foto só na pasta do dono** (a lição da 0054): `foto_path` começa pelo id
--    do autor, e a leitura do bucket exige uma publicação apontando para ela.

-- ---------------------------------------------------------------------------
-- Perfis

create table public.perfis (
  id          uuid primary key references auth.users (id) on delete cascade,
  usuario     text not null unique
                check (usuario ~ '^[a-z0-9_.]{3,20}$' and usuario !~ '^\.|\.$|\.\.'),
  nome        text not null check (char_length(btrim(nome)) between 1 and 60),
  bio         text check (bio is null or char_length(bio) <= 160),
  avatar_path text,
  created_at  timestamptz not null default now(),
  constraint perfis_avatar_na_pasta_do_dono
    check (avatar_path is null or avatar_path ~ ('^' || id::text || '/[A-Za-z0-9._-]+$'))
);

comment on table public.perfis is
  'Quem está na rede. O id é o de auth.users; o @usuario é o endereço público (/app/u/<usuario>).';

alter table public.perfis enable row level security;

-- Perfil é público para quem está logado: é o que se segue.
create policy perfis_select on public.perfis
  for select to authenticated using (true);

-- Cada um cria e edita o próprio. Quem caiu sem perfil (conta antiga, @ que
-- estava ocupado no cadastro) cria o dele em /app/bem-vindo.
create policy perfis_insert on public.perfis
  for insert to authenticated with check (id = (select auth.uid()));

create policy perfis_update on public.perfis
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Para o cadastro dizer "esse @ já existe" antes de enviar. O @ é público de
-- qualquer jeito (é endereço de perfil), então perguntar não vaza nada.
create or replace function public.usuario_disponivel(p_usuario text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select lower(btrim(p_usuario)) ~ '^[a-z0-9_.]{3,20}$'
     and not exists (select 1 from public.perfis where usuario = lower(btrim(p_usuario)));
$$;

revoke execute on function public.usuario_disponivel(text) from public, anon, authenticated;
grant execute on function public.usuario_disponivel(text) to anon, authenticated;

-- @ inicial para quem já tem conta: a parte do e-mail antes do @, limpa, com
-- número quando colide. A pessoa troca no perfil.
create or replace function private.usuario_a_partir_de(p_email text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  v_base text := left(regexp_replace(lower(split_part(coalesce(p_email, ''), '@', 1)), '[^a-z0-9_]', '', 'g'), 15);
  v_tentativa text;
  v_n int := 0;
begin
  if char_length(v_base) < 3 then v_base := 'reps' || v_base; end if;
  v_tentativa := v_base;
  while exists (select 1 from public.perfis where usuario = v_tentativa) loop
    v_n := v_n + 1;
    v_tentativa := v_base || v_n::text;
  end loop;
  return v_tentativa;
end;
$$;

-- Toda conta que já existe ganha perfil, com o nome e a foto que já tinha.
do $$
declare
  r record;
begin
  for r in
    select u.id, u.email,
           coalesce(s.name, t.name, split_part(u.email, '@', 1)) as nome,
           s.avatar_path
      from auth.users u
      left join public.students s on s.id = u.id
      left join public.trainers t on t.id = u.id
     order by u.created_at
  loop
    insert into public.perfis (id, usuario, nome, avatar_path)
    values (r.id, private.usuario_a_partir_de(r.email), left(r.nome, 60),
            case when r.avatar_path ~ ('^' || r.id::text || '/[A-Za-z0-9._-]+$') then r.avatar_path end)
    on conflict (id) do nothing;
  end loop;
end $$;

-- O cadastro novo: aceite dos documentos (como desde a 0032) e o perfil, se o
-- @ veio válido e livre. Se não veio, a conta nasce sem perfil e o app manda
-- para /app/bem-vindo — melhor que recusar o cadastro com um erro opaco.
-- Convite e papel saíram: a rede não tem convite.
create or replace function private.handle_new_user()
  returns trigger
  language plpgsql security definer set search_path = public
as $$
declare
  v_dados   jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v_versao  text  := nullif(v_dados ->> 'termos_versao', '');
  v_usuario text  := lower(btrim(coalesce(v_dados ->> 'usuario', '')));
  v_nome    text  := left(btrim(coalesce(v_dados ->> 'name', '')), 60);
begin
  if v_versao is not null then
    insert into public.term_acceptances (user_id, documento, versao)
    values (new.id, 'termos', v_versao), (new.id, 'privacidade', v_versao)
    on conflict do nothing;
  end if;

  if v_usuario ~ '^[a-z0-9_.]{3,20}$'
     and v_usuario !~ '^\.|\.$|\.\.'
     and char_length(v_nome) >= 1
     and not exists (select 1 from public.perfis where usuario = v_usuario) then
    insert into public.perfis (id, usuario, nome) values (new.id, v_usuario, v_nome)
    on conflict do nothing;
  end if;

  return new;
end;
$$;

comment on function private.handle_new_user() is
  'Grava o aceite dos documentos e cria o perfil da rede quando o @usuario veio válido e livre.';

-- A landing da rede não tem mais o campo "Entrar na lista" (o cadastro é
-- aberto): porta pública que nenhuma tela usa só junta lixo de robô (0044).
-- A tabela fica, com o que já entrou; a política diz o que é feito dela.
revoke execute on function public.entrar_na_lista(text, text) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Seguir

create table public.seguidores (
  seguidor_id uuid not null references public.perfis (id) on delete cascade,
  seguido_id  uuid not null references public.perfis (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (seguidor_id, seguido_id),
  check (seguidor_id <> seguido_id)
);

create index seguidores_seguido_idx on public.seguidores (seguido_id);

alter table public.seguidores enable row level security;

create policy seguidores_select on public.seguidores
  for select to authenticated using (true);

-- Só se segue em nome próprio. As duas pontas são presas: o seguidor é quem
-- pede, e o seguido precisa existir (a chave estrangeira).
create policy seguidores_insert on public.seguidores
  for insert to authenticated with check (seguidor_id = (select auth.uid()));

create policy seguidores_delete on public.seguidores
  for delete to authenticated using (seguidor_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Publicações

create table public.publicacoes (
  id            uuid primary key default gen_random_uuid(),
  perfil_id     uuid not null references public.perfis (id) on delete cascade,
  titulo        text not null check (char_length(btrim(titulo)) between 1 and 60),
  legenda       text check (legenda is null or char_length(legenda) <= 500),
  foto_path     text,
  duracao_min   smallint check (duracao_min is null or duracao_min between 1 and 600),
  iniciado_em   timestamptz,
  fonte         text not null default 'manual' check (fonte in ('manual', 'hevy')),
  externo_id    text check (externo_id is null or char_length(externo_id) <= 100),
  dia           date not null,
  pontos_ganhos smallint not null default 0 check (pontos_ganhos >= 0),
  created_at    timestamptz not null default now(),
  constraint publicacoes_foto_na_pasta_do_autor
    check (foto_path is null or foto_path ~ ('^' || perfil_id::text || '/[A-Za-z0-9._-]+$'))
);

comment on column public.publicacoes.dia is
  'O dia do treino no fuso de São Paulo, quando foi publicado. É o dia que conta para os pontos.';
comment on column public.publicacoes.externo_id is
  'O id do treino no app de origem (Hevy). Com a fonte, impede importar o mesmo treino duas vezes.';

create index publicacoes_perfil_idx on public.publicacoes (perfil_id, created_at desc);
create index publicacoes_recentes_idx on public.publicacoes (created_at desc);
create unique index publicacoes_um_dia_pontuado_idx
  on public.publicacoes (perfil_id, dia) where pontos_ganhos > 0;
create unique index publicacoes_externo_idx
  on public.publicacoes (perfil_id, fonte, externo_id) where externo_id is not null;

alter table public.publicacoes enable row level security;

-- Toda publicação é vista por quem está logado (o padrão do Hevy). Conta
-- privada vem depois, e a política de privacidade diz isso.
create policy publicacoes_select on public.publicacoes
  for select to authenticated using (true);

-- Sem insert nem update: entra por `publicar_treino`, e editar fica para depois
-- (editar depois de pontuar reabriria a conta dos pontos).
create policy publicacoes_delete on public.publicacoes
  for delete to authenticated using (perfil_id = (select auth.uid()));

create table public.publicacao_exercicios (
  id             uuid primary key default gen_random_uuid(),
  publicacao_id  uuid not null references public.publicacoes (id) on delete cascade,
  posicao        smallint not null check (posicao between 1 and 30),
  nome           text not null check (char_length(btrim(nome)) between 1 and 80),
  catalogo_id    uuid references public.exercises_catalog (id) on delete set null,
  unique (publicacao_id, posicao)
);

create table public.publicacao_series (
  id            uuid primary key default gen_random_uuid(),
  exercicio_id  uuid not null references public.publicacao_exercicios (id) on delete cascade,
  posicao       smallint not null check (posicao between 1 and 20),
  repeticoes    smallint check (repeticoes is null or repeticoes between 0 and 1000),
  carga_kg      numeric(6, 2) check (carga_kg is null or carga_kg between 0 and 2000),
  unique (exercicio_id, posicao)
);

alter table public.publicacao_exercicios enable row level security;
alter table public.publicacao_series enable row level security;

create policy publicacao_exercicios_select on public.publicacao_exercicios
  for select to authenticated using (true);
create policy publicacao_series_select on public.publicacao_series
  for select to authenticated using (true);

-- ---------------------------------------------------------------------------
-- Curtidas e comentários

create table public.curtidas (
  publicacao_id uuid not null references public.publicacoes (id) on delete cascade,
  perfil_id     uuid not null references public.perfis (id) on delete cascade,
  created_at    timestamptz not null default now(),
  primary key (publicacao_id, perfil_id)
);

create table public.comentarios (
  id            uuid primary key default gen_random_uuid(),
  publicacao_id uuid not null references public.publicacoes (id) on delete cascade,
  autor_id      uuid not null references public.perfis (id) on delete cascade,
  texto         text not null check (char_length(btrim(texto)) between 1 and 500),
  created_at    timestamptz not null default now()
);

create index comentarios_publicacao_idx on public.comentarios (publicacao_id, created_at);

alter table public.curtidas enable row level security;
alter table public.comentarios enable row level security;

create policy curtidas_select on public.curtidas for select to authenticated using (true);
create policy curtidas_insert on public.curtidas
  for insert to authenticated with check (perfil_id = (select auth.uid()));
create policy curtidas_delete on public.curtidas
  for delete to authenticated using (perfil_id = (select auth.uid()));

create policy comentarios_select on public.comentarios for select to authenticated using (true);
create policy comentarios_insert on public.comentarios
  for insert to authenticated with check (autor_id = (select auth.uid()));

-- Apaga o comentário quem escreveu, e o dono da publicação: é a casa dele.
create policy comentarios_delete on public.comentarios
  for delete to authenticated using (
    autor_id = (select auth.uid())
    or exists (
      select 1 from public.publicacoes p
       where p.id = comentarios.publicacao_id and p.perfil_id = (select auth.uid())
    )
  );

-- ---------------------------------------------------------------------------
-- Pontos

create table public.pontos (
  id            uuid primary key default gen_random_uuid(),
  perfil_id     uuid not null references public.perfis (id) on delete cascade,
  quantidade    integer not null check (quantidade <> 0),
  motivo        text not null check (motivo in ('treino', 'estorno')),
  -- Sem chave estrangeira de propósito: o estorno aponta para uma publicação
  -- que acabou de ser apagada, e o extrato não pode perder a referência.
  publicacao_id uuid,
  created_at    timestamptz not null default now()
);

comment on table public.pontos is
  'Extrato de pontos, só cresce. Nenhuma policy de escrita: entra por publicar_treino e pelo estorno ao apagar.';

create index pontos_perfil_idx on public.pontos (perfil_id, created_at desc);

alter table public.pontos enable row level security;

-- O saldo é de quem o tem. O perfil público mostra quantos treinos, não quantos
-- pontos: o dia em que ponto vira produto e desconto, ele é dado financeiro.
create policy pontos_select on public.pontos
  for select to authenticated using (perfil_id = (select auth.uid()));

-- Apagar a publicação estorna os pontos dela. Na exclusão da conta o perfil já
-- saiu e o extrato vai junto pela cascata — o `exists` evita gravar estorno
-- para um perfil que não existe mais.
create or replace function private.estorna_pontos()
  returns trigger
  language plpgsql security definer set search_path = public
as $$
begin
  if old.pontos_ganhos > 0 and exists (select 1 from public.perfis where id = old.perfil_id) then
    insert into public.pontos (perfil_id, quantidade, motivo, publicacao_id)
    values (old.perfil_id, -old.pontos_ganhos, 'estorno', old.id);
  end if;
  return old;
end;
$$;

create trigger publicacoes_estorna_pontos
  after delete on public.publicacoes
  for each row execute function private.estorna_pontos();

-- ---------------------------------------------------------------------------
-- Publicar

-- A regra dos pontos, em um lugar só (espelhada para a tela em
-- lib/domain/pontos.ts, que só **explica** — quem decide é esta):
-- 10 pela primeira publicação com foto do dia, +5 se lista exercício.
create or replace function private.pontos_da_publicacao(p_tem_foto boolean, p_exercicios int)
returns smallint
language sql immutable
as $$
  select case when p_tem_foto then (10 + case when p_exercicios > 0 then 5 else 0 end)::smallint
              else 0::smallint end;
$$;

create or replace function public.publicar_treino(p jsonb)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_eu        uuid := auth.uid();
  v_id        uuid;
  v_dia       date := (now() at time zone 'America/Sao_Paulo')::date;
  v_foto      text := nullif(btrim(coalesce(p ->> 'foto_path', '')), '');
  v_fonte     text := coalesce(nullif(p ->> 'fonte', ''), 'manual');
  v_exs       jsonb := coalesce(p -> 'exercicios', '[]'::jsonb);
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
      (perfil_id, titulo, legenda, foto_path, duracao_min, iniciado_em, fonte, externo_id, dia, pontos_ganhos)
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
      v_pontos
    )
    returning id into v_id;
  exception when unique_violation then
    -- Duas publicações do mesmo dia ao mesmo tempo: a segunda entra sem pontos.
    -- O mesmo treino importado duas vezes não entra.
    if v_fonte <> 'manual' and exists (
      select 1 from public.publicacoes
       where perfil_id = v_eu and fonte = v_fonte and externo_id = nullif(btrim(coalesce(p ->> 'externo_id', '')), '')
    ) then
      raise exception 'ja_importado' using errcode = '23505';
    end if;
    v_pontos := 0;
    insert into public.publicacoes
      (perfil_id, titulo, legenda, foto_path, duracao_min, iniciado_em, fonte, externo_id, dia, pontos_ganhos)
    values (
      v_eu, btrim(p ->> 'titulo'), nullif(btrim(coalesce(p ->> 'legenda', '')), ''), v_foto,
      nullif(p ->> 'duracao_min', '')::smallint, nullif(p ->> 'iniciado_em', '')::timestamptz,
      v_fonte, nullif(btrim(coalesce(p ->> 'externo_id', '')), ''), v_dia, 0
    )
    returning id into v_id;
  end;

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
$$;

comment on function public.publicar_treino(jsonb) is
  'A única porta de entrada de publicações: confere a foto no storage, grava treino, exercícios e séries numa transação e lança os pontos.';

revoke execute on function public.publicar_treino(jsonb) from public, anon;
grant execute on function public.publicar_treino(jsonb) to authenticated;

-- ---------------------------------------------------------------------------
-- Integrações

create table public.integracoes (
  perfil_id     uuid not null references public.perfis (id) on delete cascade,
  provedor      text not null check (provedor in ('hevy')),
  -- Cifrada no servidor do app (AES-256-GCM, REPS_CHAVE_INTEGRACOES) antes de
  -- chegar aqui: um vazamento do banco não entrega a conta de ninguém no Hevy.
  chave_cifrada text not null check (char_length(chave_cifrada) <= 1000),
  conectado_em  timestamptz not null default now(),
  primary key (perfil_id, provedor)
);

alter table public.integracoes enable row level security;

create policy integracoes_dono on public.integracoes
  for all to authenticated
  using (perfil_id = (select auth.uid()))
  with check (perfil_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Storage

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('publicacoes', 'publicacoes', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "publicacoes: escreve na propria pasta"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'publicacoes'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "publicacoes: apaga da propria pasta"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'publicacoes'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- Lê a foto quem vê a publicação — e publicação é vista por todo logado. A
-- condição é a publicação **existir**: foto de publicação apagada, ou subida e
-- nunca publicada, não se lê a não ser pelo dono. `objects.name` qualificado:
-- nome solto dentro de subconsulta é a bomba da 0049.
create policy "publicacoes: le quem ve a publicacao"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'publicacoes'
    and (
      (storage.foldername(objects.name))[1] = (select auth.uid())::text
      or exists (select 1 from public.publicacoes p where p.foto_path = objects.name)
    )
  );

-- O bucket `avatares` continua o mesmo (escrita na própria pasta, 0048); a
-- leitura ganha a regra da rede: foto de perfil é pública para quem está logado.
create policy "avatares: le a foto de qualquer perfil"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'avatares'
    and exists (select 1 from public.perfis pf where pf.avatar_path = objects.name)
  );
