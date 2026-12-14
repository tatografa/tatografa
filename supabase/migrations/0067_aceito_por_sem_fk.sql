-- 0067 · `aceito_por` sem chave estrangeira (conserto da 0066, aplicado na hora)
--
-- A chave estrangeira de `grupo_membros.aceito_por` para `perfis` criou uma
-- **segunda** relação entre as duas tabelas, e o PostgREST passou a recusar o
-- embutido `grupo_membros → perfis` sem dica (PGRST201, "more than one
-- relationship"): a página de todo grupo caiu em produção, que ainda rodava o
-- código sem a dica. Tirar a chave devolveu a tela na hora, sem esperar deploy.
-- A coluna fica — é só "quem aceitou", usada para não contar como novidade a
-- entrada que o próprio dono aprovou; perfil apagado deixa um id solto que não
-- casa com ninguém, e isso não muda nenhuma contagem. O código passou a dar a
-- dica (`perfis!grupo_membros_perfil_id_fkey`) mesmo assim.
--
-- **Regra: chave estrangeira nova entre duas tabelas que já se ligam quebra todo
-- embutido sem dica entre elas — procurar os embutidos antes de aplicar.**

alter table public.grupo_membros drop constraint if exists grupo_membros_aceito_por_fkey;
