-- 0064 · O dono lê a pasta do próprio grupo (achado no teste da 0063)
--
-- O storage só apaga o que quem pede consegue **ler** (a mesma lição da 0051).
-- Na 0063 a leitura exigia que um grupo apontasse para o arquivo — e trocar ou
-- remover a foto do grupo primeiro tira o apontamento e só depois apaga o
-- arquivo velho, que a essa altura ninguém mais lia: o remove não apagava nada e
-- a foto antiga ficava órfã no bucket. O dono da pasta passa a ler o que está
-- nela; ninguém mais ganha nada.

alter policy "grupos: le foto de grupo" on storage.objects
  using (
    bucket_id = 'grupos'
    and (private.e_foto_de_grupo(name) or private.dono_da_pasta_do_grupo((storage.foldername(name))[1]))
  );
