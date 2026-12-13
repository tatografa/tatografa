-- 0060 · Curtir comentário, no padrão do Instagram (pedido do Otávio, 13/12).
--
-- Uma linha por (comentário, pessoa). Ver e curtir seguem a visibilidade do
-- comentário, que segue a da publicação (0058): o `exists` em `comentarios`
-- passa pelo RLS dela, então quem não vê a publicação não vê nem curte. Não
-- há update; descurtir é apagar a própria linha. Curtir comentário não pontua.
--
-- O `exists` aqui é em OUTRA tabela (`comentarios`), então não esbarra na
-- recursão da 0059 — a policy de `comentarios` não olha para esta.

create table public.comentario_curtidas (
  comentario_id uuid not null references public.comentarios(id) on delete cascade,
  perfil_id uuid not null references public.perfis(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (comentario_id, perfil_id)
);
create index comentario_curtidas_perfil_idx on public.comentario_curtidas (perfil_id);

alter table public.comentario_curtidas enable row level security;

create policy comentario_curtidas_select on public.comentario_curtidas
  for select to authenticated
  using (exists (select 1 from public.comentarios c where c.id = comentario_curtidas.comentario_id));

create policy comentario_curtidas_insert on public.comentario_curtidas
  for insert to authenticated
  with check (
    perfil_id = (select auth.uid())
    and exists (select 1 from public.comentarios c where c.id = comentario_curtidas.comentario_id)
  );

create policy comentario_curtidas_delete on public.comentario_curtidas
  for delete to authenticated
  using (perfil_id = (select auth.uid()));

revoke all on public.comentario_curtidas from anon;

-- Provas (13/12, desfeitas no fim): curtir funciona e duas vezes dá 23505;
-- curtir em nome de outro (42501) e apagar curtida alheia (0 linhas) recusados;
-- descurtir a própria funciona; com a conta privada e sem amizade, o estranho
-- não vê as curtidas nem curte às cegas (42501); apagar o comentário leva as curtidas.
