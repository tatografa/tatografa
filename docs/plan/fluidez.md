# Fluidez do app: análise e plano de ação

> Pedido do Otávio (13/12/2026), depois de testar no celular: "as telas e a navegação
> estão muito travadas e lentas". Análise de front, arquitetura e banco, com medida
> antes e depois.

## Como foi medido

Servidor local (`next start`) ligado ao `reps-club-dev`, conta de teste, Chromium a
390px. Duas medidas:

- **Servidor:** tempo do documento inteiro de cada tela, com sessão, mediana de 5.
- **Toque:** do toque no menu de baixo até a aba acender e a tela trocar.

Deste ambiente cada ida ao Supabase custa de 170 a 400 ms (passa por um proxy). É da
mesma ordem do que a Vercel paga hoje, e por isso a medida local representa bem o
problema: o caminho de cada tela é uma **fila de idas ao banco**, e cada uma custa uma
viagem inteira.

**Antes:**

| Tela | Servidor (mediana) |
|---|---|
| Feed `/app` | 1873 ms |
| Explorar | 1962 ms |
| Pontos | 1404 ms |
| Perfil | 2440 ms |
| Postar | 776 ms |

Toque no menu: **de 1,2 a 2,2 s sem nada acontecer na tela** — nem a aba acende. É o
"travado" do teste.

## O que está lento, por camada

### 1. Arquitetura: o servidor e o banco estão em continentes diferentes

O Supabase está em **São Paulo** (`sa-east-1`). O projeto da Vercel não declara região,
e o padrão da Vercel para funções é **Washington** (`iad1`). Cada consulta atravessa o
continente duas vezes (~120 ms de ida e volta, mais o aperto de mão). Com 6 a 8 idas em
fila por tela, isso sozinho dá de 0,8 a 1,5 s.

### 2. Back: idas ao banco em fila, e duas delas só para saber quem é a pessoa

O caminho do feed, hoje, em fila:

1. `proxy.ts` → `auth.getUser()` — **ida ao servidor de autenticação**;
2. layout/página → `auth.getUser()` de novo — **outra ida**;
3. `perfis` (quem sou eu);
4. `term_acceptances` (portão dos termos), **depois** do perfil, sem motivo;
5. `seguidores` (quem eu sigo) — e de novo, em paralelo, pelas sugestões;
6. `publicacoes`;
7. `perfis` dos autores;
8. URLs assinadas das fotos de perfil — só depois do passo 7.

`getUser()` pergunta ao Supabase a cada chamada. O projeto usa chave de assinatura
**assimétrica (ES256)** — conferido no JWKS —, então `getClaims()` confere o token
**no próprio servidor**, sem ida nenhuma depois da primeira leitura da chave pública. É a
recomendação atual do Supabase.

O mesmo vale para cada toque em curtir, seguir e comentar: `getUser` no proxy, `getUser`
na ação, `perfis`, e só então a escrita.

### 3. Front: tela que espera o servidor inteiro antes de mudar

- **Nenhum `loading.tsx` no app.** No Next 16, rota dinâmica sem `loading.tsx` não é
  pré-carregada, e o toque **espera a resposta inteira do servidor** antes de mudar
  qualquer coisa (é o que a documentação do próprio Next aponta como a causa nº 1 de
  "transição lenta").
- **O menu de baixo só acende a aba depois que a tela nova chega**: ele lê a URL, e a URL
  só muda no fim da navegação. O toque não dá retorno nenhum.
- **Voltar a uma aba já vista refaz tudo**: o cache de rota do cliente vale 0 s para
  página dinâmica (padrão do Next 15+). Feed → Perfil → Feed paga o feed duas vezes.
- **As fotos são baixadas de novo a cada visita.** A URL assinada é gerada a cada
  requisição, e cada uma tem um token novo; para o navegador é outro endereço, e o
  cache não serve. No celular, é o feed inteiro de fotos de novo a cada volta.

### 4. Banco

O banco é pequeno e as consultas usam índice; **não é o gargalo**. O relatório de
desempenho do Supabase aponta duas chaves estrangeiras da rede sem índice
(`curtidas.perfil_id` e `comentarios.autor_id`), que pesam ao apagar perfil e ao
consultar por autor. Entram por serem baratas.

## Plano de ação

Em ordem de impacto. Cada passo é verificável sozinho.

| # | Camada | O que muda | Efeito esperado |
|---|---|---|---|
| 1 | Arquitetura | `vercel.json` com `regions: ["gru1"]`: as funções rodam em São Paulo, ao lado do banco | Cada ida ao banco de ~120 ms para poucos ms, em produção |
| 2 | Back | `getClaims()` no lugar de `getUser()` no proxy e em `exigirUsuario` | Duas idas a menos por tela e por toque em curtir/seguir |
| 3 | Back | Perfil e portão dos termos em paralelo; `idsQueSigo` uma vez por requisição; autor embutido na consulta de publicações e de comentários; fotos de perfil e de treino assinadas juntas | De 8 idas em fila para 4 no feed |
| 4 | Front | `loading.tsx` com esqueletos (feed, perfil, pontos, explorar, publicação, listas, formulários) | A tela troca **no toque**, e o conteúdo chega por cima |
| 5 | Front | Menu de baixo acende a aba **no toque**, sem esperar a navegação | Retorno visual imediato |
| 6 | Front | `staleTimes.dynamic = 30`: voltar a uma aba vista nos últimos 30 s é instantâneo. Toda ação que escreve (curtir, seguir, comentar, apagar, editar) invalida o app inteiro, para nenhuma tela guardada mostrar dado velho | Trocar de aba vira instantâneo |
| 7 | Front/Back | URL assinada **reaproveitada** enquanto vale (mesma foto, mesmo endereço) e fotos novas sobem com cache longo (o nome do arquivo é aleatório, nunca muda de conteúdo) | O navegador reaproveita as fotos que já baixou |
| 8 | Front | Primeira foto do feed com prioridade, as outras preguiçosas e decodificadas fora do caminho | O feed aparece antes |
| 9 | Banco | Migration 0057: índices de `curtidas.perfil_id` e `comentarios.autor_id` | Higiene; não muda o tempo de hoje |

**Fora do plano, de propósito:**

- **Cache de dado entre pessoas** (`use cache`, Cache Components): o feed é pessoal e
  passa pelo RLS de quem pede; cachear entre usuários exigiria a chave de serviço ou
  reescrever a autorização. O ganho que sobra depois dos passos 1 a 7 não paga o risco.
- **Miniaturas das fotos**: a transformação de imagem do Supabase é do plano pago. As
  fotos já são reduzidas no aparelho (até 1600px).

## Resultado (13/12, mesma medida, mesmo ambiente)

| Tela | Servidor antes | Servidor depois |
|---|---|---|
| Feed `/app` | 1873 ms | 1666 ms |
| Explorar | 1962 ms | 1348 ms |
| Pontos | 1404 ms | 664 ms |
| Perfil | 2440 ms | 1029 ms |
| Postar | 776 ms | 457 ms |

| Toque no menu | Antes | Depois |
|---|---|---|
| A aba acende | 1187–2160 ms | 17–78 ms |
| A tela troca (esqueleto) | 1192–2164 ms | 19–84 ms |
| O conteúdo chega, 1ª visita | 1192–2164 ms | 48–1319 ms |
| O conteúdo chega, voltando em até 30 s | 1927–2164 ms | 46–62 ms |

O tempo de servidor que sobra aqui é quase todo **a distância deste ambiente até o
banco** (cada ida custa de 170 a 400 ms daqui). Em produção, com as funções em São
Paulo (passo 1), cada ida cai para poucos milissegundos; esse ganho só se mede
depois do deploy.

**Conferido no navegador, com o banco de verdade:** publicar e o feed já mostrar a
publicação; seguir e o feed mostrar a pessoa; curtir, ir a Pontos, voltar e o coração
continuar cheio (o cache de 30 s não mostra dado velho); a mesma foto com o mesmo
endereço em duas visitas; o esqueleto aparecendo no toque com o servidor atrasado de
propósito; sair e o app pedir login de novo.

## O que segue igual na segurança

- `getClaims()` confere a assinatura do token com a chave pública do projeto; o RLS
  continua conferindo o mesmo token em cada consulta. O que muda: uma sessão encerrada em
  outro aparelho só deixa de valer quando o token vence (até 1 h), em vez de na hora — o
  mesmo comportamento que o banco já tinha.
- A URL assinada reaproveitada só é entregue para caminhos que a consulta da própria
  pessoa devolveu (passaram pelo RLS); ela não abre foto que a pessoa não poderia ver.
