-- 0056 · Dois ajustes do relatório de segurança do Supabase, depois da 0055
--
-- 1. `private.pontos_da_publicacao` nasceu sem `search_path` fixo. Ela não lê
--    tabela nenhuma (é aritmética), mas função sem caminho fixo resolve nome
--    pelo caminho de quem chama — e é ela que decide quanto vale um ponto.
-- 2. `convite_por_token` continuava aberta ao visitante e não há mais tela de
--    convite (a rede tem cadastro aberto, 29/11). Porta pública que nenhuma tela
--    usa só junta lixo de robô (0044). O `drop` vem com as tabelas antigas.

alter function private.pontos_da_publicacao(boolean, int) set search_path = '';

revoke execute on function public.convite_por_token(text) from public, anon, authenticated;
