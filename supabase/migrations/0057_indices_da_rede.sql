-- 0057 · Índices das chaves estrangeiras da rede que ficaram sem índice.
--
-- Apontados pelo relatório de desempenho do Supabase (docs/plan/fluidez.md):
-- `curtidas.perfil_id` e `comentarios.autor_id`. Sem índice, apagar um perfil
-- varre as duas tabelas inteiras para achar o que a cascata leva, e "o que esta
-- pessoa curtiu/comentou" também. Hoje as tabelas são pequenas e o efeito não
-- se mede; o custo de criar agora é nenhum, e depois seria criar com a tabela
-- grande. Não destrutiva.

create index if not exists curtidas_perfil_idx on public.curtidas (perfil_id);
create index if not exists comentarios_autor_idx on public.comentarios (autor_id);
