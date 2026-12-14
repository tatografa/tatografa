-- 0061 · Editar publicação, recalculando os pontos (decisão do Otávio, 14/12).
--
-- Reverte a regra de 29/11 ("sem edição de publicação no M5"). A edição mexe em
-- tudo — título, legenda, foto, exercícios e séries, no perfil e/ou grupos — e
-- **os pontos são refeitos**. O extrato continua só-cresce: a diferença entra
-- como uma linha `ajuste` (+ ou −), ao lado de `treino` (ganho) e `estorno`
-- (apagar). Nada reescreve linha antiga.
--
-- A regra de pontos é a mesma de `publicar_treino`, e no **dia original** da
-- publicação (editar não muda o dia): foto vale 10, +5 se lista exercício, e um
-- dia pontua uma vez. Por isso o recálculo olha os OUTROS registros do dia — se
-- nenhum pontuou, este pode voltar a pontuar (ganhou foto); se já há um que
-- pontuou, este fica em 0. A trava física continua sendo o índice parcial
-- `(perfil_id, dia) where pontos_ganhos > 0`.

alter table public.pontos drop constraint pontos_motivo_check;
alter table public.pontos add constraint pontos_motivo_check
  check (motivo = any (array['treino'::text, 'estorno'::text, 'ajuste'::text]));

create or replace function public.editar_treino(p_id uuid, p jsonb)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_eu        uuid := auth.uid();
  v_dono      uuid;
  v_dia       date;
  v_antigo    smallint;
  v_foto      text := nullif(btrim(coalesce(p ->> 'foto_path', '')), '');
  v_exs       jsonb := coalesce(p -> 'exercicios', '[]'::jsonb);
  v_no_perfil boolean := coalesce((p ->> 'no_perfil')::boolean, true);
  v_grupos    jsonb := coalesce(p -> 'grupos', '[]'::jsonb);
  v_grupo     uuid;
  v_potencial smallint;
  v_novo      smallint;
  v_delta     int;
  v_ex        jsonb;
  v_serie     jsonb;
  v_ex_id     uuid;
  v_i         int := 0;
  v_j         int;
begin
  if v_eu is null then
    raise exception 'sem_sessao' using errcode = '42501';
  end if;

  -- A publicação precisa existir e ser minha. Guardo o dia (o recálculo é nele)
  -- e os pontos antigos (a base do delta).
  select perfil_id, dia, pontos_ganhos into v_dono, v_dia, v_antigo
    from public.publicacoes where id = p_id;
  if v_dono is null then
    raise exception 'nao_encontrada' using errcode = '42501';
  end if;
  if v_dono <> v_eu then
    raise exception 'publicacao_alheia' using errcode = '42501';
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

  if v_foto is not null and not exists (
    select 1 from storage.objects o
     where o.bucket_id = 'publicacoes' and o.name = v_foto
       and (storage.foldername(o.name))[1] = v_eu::text
  ) then
    raise exception 'foto_inexistente' using errcode = '22023';
  end if;

  v_potencial := private.pontos_da_publicacao(v_foto is not null, jsonb_array_length(v_exs));
  if v_potencial > 0 and exists (
    select 1 from public.publicacoes
     where perfil_id = v_eu and dia = v_dia and id <> p_id and pontos_ganhos > 0
  ) then
    v_novo := 0;
  else
    v_novo := v_potencial;
  end if;
  v_delta := v_novo - v_antigo;

  update public.publicacoes set
    titulo        = btrim(p ->> 'titulo'),
    legenda       = nullif(btrim(coalesce(p ->> 'legenda', '')), ''),
    foto_path     = v_foto,
    duracao_min   = nullif(p ->> 'duracao_min', '')::smallint,
    no_perfil     = v_no_perfil,
    pontos_ganhos = v_novo
  where id = p_id;

  -- Exercícios, séries e grupos são reescritos por inteiro. As séries caem por
  -- cascata com os exercícios; curtidas e comentários pendem da publicação, não
  -- dos exercícios, então não são tocados.
  delete from public.publicacao_exercicios where publicacao_id = p_id;
  delete from public.publicacao_grupos where publicacao_id = p_id;

  insert into public.publicacao_grupos (publicacao_id, grupo_id)
  select distinct p_id, (jsonb_array_elements_text(v_grupos))::uuid;

  for v_ex in select * from jsonb_array_elements(v_exs) loop
    v_i := v_i + 1;
    if jsonb_typeof(coalesce(v_ex -> 'series', '[]'::jsonb)) <> 'array'
       or jsonb_array_length(coalesce(v_ex -> 'series', '[]'::jsonb)) > 20 then
      raise exception 'series_invalidas' using errcode = '22023';
    end if;
    insert into public.publicacao_exercicios (publicacao_id, posicao, nome, catalogo_id)
    values (p_id, v_i, btrim(v_ex ->> 'nome'), nullif(v_ex ->> 'catalogo_id', '')::uuid)
    returning id into v_ex_id;
    v_j := 0;
    for v_serie in select * from jsonb_array_elements(coalesce(v_ex -> 'series', '[]'::jsonb)) loop
      v_j := v_j + 1;
      insert into public.publicacao_series (exercicio_id, posicao, repeticoes, carga_kg)
      values (v_ex_id, v_j, nullif(v_serie ->> 'repeticoes', '')::smallint, nullif(v_serie ->> 'carga_kg', '')::numeric);
    end loop;
  end loop;

  if v_delta <> 0 then
    insert into public.pontos (perfil_id, quantidade, motivo, publicacao_id)
    values (v_eu, v_delta, 'ajuste', p_id);
  end if;

  return jsonb_build_object('id', p_id, 'pontos', v_novo, 'ajuste', v_delta);
end;
$function$;

revoke execute on function public.editar_treino(uuid, jsonb) from public, anon;
grant execute on function public.editar_treino(uuid, jsonb) to authenticated;
