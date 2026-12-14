-- 0062 · Feed que sempre se mexe, e vídeo na publicação (pedido do Otávio, 14/12)
--
-- 1. O feed deixa de ser só "eu, quem eu sigo e os meus grupos". Quem não
--    segue ninguém via uma tela vazia. Agora entram também os registros de
--    perfil de qualquer pessoa que o RLS deixe ver (conta pública; conta
--    privada só para amigos, 0058) — e **quem eu sigo tem a preferência**:
--    na ordenação, o que é meu, de quem eu sigo ou dos meus grupos conta como
--    se fosse dois dias mais novo. Um registro de ontem de quem eu sigo vem
--    antes do de agora de um estranho; um de quem eu sigo da semana passada
--    não trava o topo para sempre.
--
--    Continua `security invoker`: quem decide o que cada pessoa vê é o RLS de
--    `publicacoes`, não esta função (regra de 13/12).
--
-- 2. O bucket `publicacoes` aceita vídeo (MP4, MOV, WebM) e sobe o teto para
--    50 MB, o máximo de um arquivo no plano do Supabase. A foto continua
--    reduzida no aparelho (~1 MB); o vídeo sobe do navegador direto para o
--    bucket por URL assinada de envio, sem passar pela Server Action. A
--    coluna continua `foto_path` (o vídeo pontua como a foto) e a leitura do
--    arquivo continua presa a existir uma publicação apontando para ele.

update storage.buckets
   set file_size_limit = 52428800,
       allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime', 'video/webm']
 where id = 'publicacoes';

create or replace function public.feed_ids(p_limite int default 30)
returns table (id uuid)
language sql stable security invoker set search_path = 'public' as $$
  with conectados as (
    select p.id, p.created_at,
           (p.perfil_id = auth.uid()
             or p.perfil_id in (select s.seguido_id from public.seguidores s where s.seguidor_id = auth.uid())
             or private.publicacao_no_meu_grupo(p.id)) as conectado,
           p.no_perfil
      from public.publicacoes p
  )
  select c.id
    from conectados c
   where c.conectado or c.no_perfil
   order by c.created_at + case when c.conectado then interval '2 days' else interval '0' end desc,
            c.created_at desc
   limit least(greatest(p_limite, 1), 60);
$$;

revoke execute on function public.feed_ids(int) from public, anon;
grant execute on function public.feed_ids(int) to authenticated;
