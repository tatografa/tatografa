-- 0068 · A aba "Seguindo" do feed em tela cheia.
--
-- O feed ganhou duas abas, como o TikTok: "Para você" é o `feed_ids` de
-- sempre (0062: tudo o que o RLS deixa ver, com o conectado na frente) e
-- "Seguindo" é só o conectado — o meu, o de quem eu sigo e o dos meus
-- grupos —, do mais novo para o mais velho, sem o reforço de dois dias (que
-- só serve para ordenar dois grupos diferentes).
--
-- Função nova ao lado da antiga, e não um parâmetro a mais em `feed_ids`:
-- trocar a assinatura exige `drop function`, que a sessão remota não consegue
-- confirmar (a lição da 0045). Invoker, como a irmã: quem decide o que se vê
-- continua sendo o RLS de `publicacoes`.

create or replace function public.feed_seguindo_ids(p_limite int default 30)
returns table (id uuid)
language sql stable security invoker set search_path = 'public' as $$
  select p.id
    from public.publicacoes p
   where p.perfil_id = auth.uid()
      or p.perfil_id in (select s.seguido_id from public.seguidores s where s.seguidor_id = auth.uid())
      or private.publicacao_no_meu_grupo(p.id)
   order by p.created_at desc
   limit least(greatest(p_limite, 1), 60);
$$;

revoke execute on function public.feed_seguindo_ids(int) from public, anon;
grant execute on function public.feed_seguindo_ids(int) to authenticated;
