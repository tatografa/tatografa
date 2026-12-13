-- 0059 · Respostas a comentários, no padrão do Instagram (pedido do Otávio, 13/12).
--
-- Um comentário pode responder a outro (`resposta_a`). **Um nível só**: quem
-- responde a uma resposta pendura no comentário de cima, com o @ da pessoa no
-- texto — é o que o Instagram faz, e é o que mantém a conversa legível num
-- celular. Apagar um comentário leva as respostas dele (cascata), também como lá.
--
-- A trava é o `with check` do insert: a resposta precisa apontar para um
-- comentário **da mesma publicação** e que **não seja ele próprio uma
-- resposta**. Sem a primeira condição, um POST direto penduraria a resposta
-- numa conversa de outra publicação; sem a segunda, a árvore cresceria sem fim.
-- Não há policy de update em `comentarios`, então `resposta_a` não se reescreve
-- depois — a ausência é a trava.

alter table public.comentarios
  add column resposta_a uuid references public.comentarios(id) on delete cascade;

create index comentarios_resposta_idx on public.comentarios (resposta_a)
  where resposta_a is not null;

-- A condição sobre o pai mora num helper `security definer` do schema
-- `private`, e não num `exists` direto: uma subconsulta a `comentarios` dentro
-- da policy de `comentarios` estoura "infinite recursion detected in policy"
-- (42P17) — e estourou, no primeiro apply, derrubando todo comentário por um
-- minuto. O helper lê sem RLS, mas só responde "existe um comentário de topo
-- com este id nesta publicação", e a publicação já precisa ser visível.
create or replace function private.resposta_valida(p_pai uuid, p_publicacao uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.comentarios pai
     where pai.id = p_pai
       and pai.publicacao_id = p_publicacao
       and pai.resposta_a is null
  )
$$;
revoke execute on function private.resposta_valida(uuid, uuid) from public, anon;
grant execute on function private.resposta_valida(uuid, uuid) to authenticated;

alter policy comentarios_insert on public.comentarios
  with check (
    autor_id = (select auth.uid())
    and exists (select 1 from public.publicacoes p where p.id = comentarios.publicacao_id)
    and (resposta_a is null or private.resposta_valida(resposta_a, publicacao_id))
  );

comment on column public.comentarios.resposta_a is
  'Comentário a que este responde (um nível só, mesma publicação). Nulo = comentário da publicação.';

-- Provas (13/12, desfeitas no fim): comentar e responder funcionam; resposta a
-- uma resposta, resposta pendurada em comentário de outra publicação e pai
-- inventado são recusados (42501); reescrever resposta_a afeta 0 linhas; apagar
-- o comentário leva as respostas.
