# Grupos de desafio e conta privada

> 13/12/2026 · pedido do Otávio: reposicionar a landing de "rede social" para
> **"Clube de desafios e diário de treino"**. O texto pedido prometia grupo
> fechado, ranking e desafio, que não existiam. Decisão dele: **construir antes,
> publicar depois**. A landing nova só entrou depois das telas e das provas.

## As decisões do Otávio

| Pergunta | Resposta |
|---|---|
| Quem vê um registro? | No perfil: todo mundo com conta (perfil público) ou só amigos (perfil privado). No grupo: só o grupo. |
| E o seguir? | Continua, junto com os grupos. |
| Como é o ranking? | Desafio com início e fim. |
| Como se entra? | Link de convite. |

**Como interpretei, e disse antes de construir:** amigo é **seguir mútuo** (sem
fila de pedidos); um registro vai ao perfil e/ou a um ou mais grupos; o ranking
soma os registros feitos no grupo dentro das datas, com a mesma regra de pontos e
um dia contando uma vez; o dono troca o link, remove membros e apaga o grupo;
membro sai.

## Banco (migration 0058)

- `perfis.privado`, `publicacoes.no_perfil`.
- `grupos` (nome, dono, início, fim, convite de 32 hex), `grupo_membros`,
  `publicacao_grupos`. Até 366 dias de desafio e 100 membros.
- `publicacoes_select`: dono, **ou** `no_perfil` e o perfil visível para quem
  olha (público, ou amigos), **ou** a publicação está num grupo de que quem olha
  é membro. Exercícios, séries, curtidas e comentários seguem a publicação
  (`exists`); curtir e comentar exigem ver.
- Portas: `criar_grupo`, `grupo_por_convite` (a prévia do convite), `entrar_no_grupo`,
  `ranking_do_grupo` (invoker), `feed_ids` (invoker) e `publicar_treino` com
  `no_perfil` e `grupos` (`sem_destino`, `grupo_alheio`). Não há insert direto em
  membros nem em `publicacao_grupos`.
- **32 provas no banco**, desfeitas no fim (estranho não vê perfil privado, post
  de grupo, exercícios, grupo, ranking nem foto; não curte nem comenta às cegas;
  não se alista; amigo vê o perfil privado mas não o grupo; membro removido perde
  o acesso; link trocado invalida o antigo; o dono não sai — apaga).

## Telas

- **Grupos** é a segunda aba do menu (no lugar de Explorar, que virou a lupa do
  feed): lista, novo desafio, página do grupo (situação, ranking com empate
  dividindo a posição, convite com copiar e compartilhar, registros, membros,
  sair/apagar), convite `/app/grupos/entrar/<convite>`.
- **Postar treino** pergunta "Onde registrar" quando a pessoa tem desafio aberto;
  `?grupo=` chega marcado. Sem grupo, a pergunta não aparece.
- O cartão mostra o selo do desafio — só para quem é do grupo (RLS).
- **Perfil:** "Conta privada" com cadeado; quem não é amigo vê "Esta conta é
  privada". No perfil dos outros, só o que foi registrado no perfil. Editar
  perfil ganhou o interruptor.
- O convite atravessa o cadastro (`?proximo=` no login, no cadastro e no link de
  confirmação do e-mail).

## Conferido no navegador (13/12, duas contas, 390px)

Criar desafio (com erro de nome vazio), copiar o convite, registrar só no grupo
(15 pontos), sem destino recusado, conta privada ligada, segundo registro do dia
(0), o amigo vê o perfil privado sem ver o registro do grupo, o grupo dá 404 a
quem não é membro, entrar pelo convite, convite de novo leva ao grupo, ranking
com os dois, deixar de seguir mostra o cadeado e tira o registro do feed, do
explorar e do link direto, sair do grupo, apagar o grupo, portão dos termos.
Dados de teste apagados.

## Documentos

Termos e política reescritos em "Quem vê cada coisa", "O que você posta",
"Pontos" (desafios) e "Por quanto tempo" (sair e apagar grupo), nos três idiomas.
**Versão `2026-12-13`**: muda o que se coleta (grupos) e com quem se compartilha.

## Landing

O texto do Otávio, com dois ajustes para não prometer o que não existe:

- Passo 3: "você acompanha sua evolução de carga" virou "cada carga fica anotada
  no seu diário" — não há gráfico de evolução na rede ainda.
- O cartão de exemplo ganhou o selo do desafio; "curtidas" virou "apoios" como
  pedido, **mas o app ainda diz "curtidas"** (decidir se o app muda também).

## Fica para depois

Ligas por frequência, volume e recordes (a landing diz "em breve"); bloqueio de
pessoas; gráfico de evolução de carga; pedido para seguir conta privada.
