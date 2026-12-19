@AGENTS.md

# Reps Club

> CLAUDE.md do produto, no formato do Maverick Solo Builder (`.claude/metodo/`).
> Curto de propósito: é lido em toda sessão e em todo card. Estratégia longa vive
> em `docs/` e só é lida quando um card apontar para ela.

## Visão

**Desde 29/11/2026, uma rede social de treino de musculação** (referências: GymRats e
Hevy) — **posicionada desde 13/12 como "clube de desafios e diário de treino"**:
grupos fechados com ranking por desafio e conta privada. Quem treina posta o treino — a foto, os exercícios e as séries —, segue quem
treina com ela, curte e comenta, e **ganha pontos** a cada dia treinado e postado. A
estratégia: rede engajada → pontos trocados por produtos fitness ou desconto no
**cartão Reps** (fintech que nasce da comunidade). Plano e milestones:
`docs/plan/rede-social.md`.

**O produto anterior — personal monta treino, aluno executa — saiu** (decisão do
Otávio, 29/11). Tudo o que está abaixo, em Decisões, com data até 09/10 descreve
aquele produto: vale como histórico e como lição (policies, fuso, i18n, fotos), não
como tela que existe.

| Interface | Contexto de uso |
|---|---|
| Web mobile-first (PWA) em `/app` | Celular, depois do treino ou entre séries |

Interface em **português do Brasil**, que é o idioma de origem; inglês e espanhol desde
05/10, escolhidos pelo usuário (cookie `reps_idioma`). Texto novo nasce nas três línguas.

## Git e ambientes

- **Repositório:** `github.com/tatografa/tatografa`
- **Branch de trabalho atual:** `claude/reps-club-fase-0-aebdup`.
  _Desvio consciente da lei 1 do método:_ as sessões deste projeto são abertas com uma
  branch designada pelo harness. Enquanto isso valer, ela faz o papel da branch de
  milestone. Não trocar de branch sem o Otávio pedir.
- **Preview/produção:** **Vercel conectada** em `tatografa.vercel.app`, publicando a
  branch de trabalho. Todo push vira deploy. O Supabase é o `reps-club-dev`.
  O domínio é **`repsclub.com.br`** (Hostinger), e desde 13/09 **a raiz aponta para a
  Vercel** (`A @ → 76.76.21.21`; `www` é CNAME que segue a raiz). O site que morava ali
  desde nov/2025 saiu do ar por decisão do Otávio — é o site que este app substitui.
  Apontar não exigiu mudança de código: `getSiteOrigin()` deriva do host da requisição.
  E-mail do domínio (MX, SPF, DKIM, DMARC) e os subdomínios do VPS (`n8n`, `easypanel`,
  `evolutionapi`, `wahaapi`) **não foram tocados**.
  Roteiro e quem faz o quê: `docs/plan/configurar-dominio-e-email.md`.
- **Piloto:** **usa o mesmo projeto** `reps-club-dev` (decisão do Otávio, 17/09). A
  pendência do M4 fecha aqui. O limite aceito e conhecido: dado de aluno real convive com
  o dado de teste que já está lá, e é nesse mesmo projeto que eu aplico migration e rodo
  prova de burla. Nada mistura entre carteiras — o RLS separa por personal —, mas os
  números do painel somam os alunos de teste, e apagar lixo exige saber o que é lixo.

## Stack

Perfil: `web-nextjs` (`.claude/profiles/web-nextjs.md`), com três desvios deliberados —
o perfil descreve o caminho padrão, e mudar isso agora seria reescrever a Fase 0 sem
ganho de produto:

| Perfil diz | Aqui é | Motivo |
|---|---|---|
| pnpm | **npm** | Projeto nasceu com npm; trocar não entrega nada ao usuário |
| shadcn/ui | **Componentes próprios** em `components/ui/` | Doc 04 define um design system próprio; shadcn traria outro |
| Tokens DTCG + Style Dictionary | **Tailwind v4 `@theme`** em `app/globals.css` | Alvo único (web); build de tokens multiplataforma é peso sem uso |

- **Framework:** Next.js 16 (App Router) + TypeScript. **Não é o Next que você conhece** —
  `proxy.ts` no lugar de `middleware.ts`, APIs de request assíncronas. Ler
  `node_modules/next/dist/docs/` antes de escrever código.
- **Banco e auth:** Supabase (Postgres + Auth + Storage), RLS em todas as tabelas.
- **Estilo:** Tailwind CSS v4.
- **Validação:** zod v4 (a API de mensagem mudou: `error`, não `errorMap`).
- **Ícones:** lucide-react.

## Milestones

Fatias verticais do `docs/plan/milestones.md`. Todo milestone é validável pelo Otávio.

| # | Fase | Entrega | Status |
|---|---|---|---|
| M0 | Fase 0 · Fundação | Conta de personal, login, `/painel` protegido | validado |
| M1 | Fase 1 · Fatia vertical | Convite → treino → execução → histórico | **validado em campo** |
| M2 | Fase 2 · Utilidade contínua | Macrotreino, PRs, progresso, painel completo | **validado em campo** |
| M3 | Fase 3 · Social e reavaliação | Feed, fotos, reavaliação física, agenda | **validado em campo** |
| M4 | Fase 4 · Pronto para o piloto | PWA, estados vazios/erro, e-mails, termos | **feito · piloto encerrado no pivô** |
| M5 | Rede social · 1º corte | Cadastro aberto, perfil, seguir, postar treino, feed, pontos, Hevy | **no ar (29/11) · a validar em campo** |
| M5.1 | Clube de desafios | Grupos fechados, ranking por desafio, conta privada, landing nova | **no ar (13/12) · a validar em campo** |
| M6–M10 | Rede social | Garmin, app nativo, desafios, loja de pontos, cartão | planejado (`docs/plan/rede-social.md`) |

> **O M3 foi validado em campo em 15-16/09/2026**, em duas rodadas: 106 de 115 passos
> na primeira e 27 de 27 no reteste. Os dois defeitos reais estavam em **caminho que
> existe mas não parte de onde o usuário está** — nenhum na lógica de negócio nem nas
> policies. Registro em `docs/plan/milestones.md`.
>
> **M1 e M2 foram validados em campo em 10-11/09/2026** — 50 dos 51 passos do roteiro,
> com Supabase de verdade, treino executado no celular e conferência no painel.
> Os quatro defeitos encontrados estavam todos em **bordas de autenticação e estado de
> sessão**, nenhum na lógica de negócio. Registro em `docs/plan/milestones.md`.

## Design System

**Fonte de verdade do design.** Nada de cor ou espaçamento mágico — tudo sai dos tokens.
Hex solto em componente reprova na revisão.

- **Tokens:** `app/globals.css`, bloco `@theme`. Marca, tema claro, tema escuro
  (execução do treino), semânticas, tipografia, raios, sombras.
- **Componentes base:** `components/ui/` — Button, Input, Card, Badge, Dialog,
  EscolhaCards. Exportados por `components/ui/index.ts`. Os da rede em `components/rede/`.
- **Utilitário `eyebrow`:** label mono maiúsculo, definido em `globals.css`.
- **Tipografia:** Inter na interface toda; JetBrains Mono só em eyebrow, label, badge e timer.
- **Referência visual:** `docs/design/` — o handoff original, com os specs das 12 telas do
  aluno (`05-telas-aluno.md`), das 10 do painel (`06-telas-personal.md`) e os protótipos
  `.dc.html`. Os protótipos são **referência, não código**: reconstruir em React, nunca
  copiar o HTML. Onde o handoff e este arquivo discordarem, **este vence** — ele registra
  o que foi decidido depois, com o produto na mão.

## Convenções de código

- **Regra de negócio fica em `lib/domain/`**, como função pura, testável sem banco.
  Cálculo de PR, volume, streak, semana do macrotreino, rotação, duração estimada.
- **Texto ou regra que um componente cliente e uma página servidor dividem vive num
  módulo neutro.** Função exportada de módulo `"use client"` não pode ser *chamada*
  pelo servidor, só renderizada como componente — e duplicar a frase para contornar
  isso é como duas cópias de um texto aprovado saem de sincronia.
- **Acesso a dado fica em `lib/queries/`**, tipado, com `import "server-only"`.
- **Nada de N+1.** Buscar em lote e agrupar em memória, mesmo com poucos registros.
- **Autorização de verdade mora no layout** (`exigirPerfil()`, desde a rede; antes
  `requireTrainer()`/`requireStudent()`), não no `proxy.ts` — o proxy é otimista.
- **Policy de escrita confere o relacionamento, não só o dono da linha — e no
  `UPDATE` também.** Foi o mesmo furo três vezes (migrations 0007, 0009, 0010).
  Toda coluna que aponta para o relacionamento (`student_id`, `workout_id`,
  `trainer_id`) precisa estar no `with check` do insert **e** do update: um
  `insert` bem trancado não vale nada se o update reescreve a mesma coluna.
- **Nunca confiar em metadado de usuário para papel.** Metadado é editável pelo próprio
  usuário; a checagem é a existência da linha em `perfis`.
- **Helper de RLS vive no schema `private`.** O PostgREST publica como RPC toda função de
  `public`; helper de autorização exposto é superfície de ataque sem ganho.
- **Server Action valida com zod** e devolve `errosPorCampo` para o formulário. Todo
  formulário leva `noValidate` — a validação nativa do navegador aparece em inglês.
- **Módulo `"use server"` só exporta função assíncrona.** Uma constante exportada no
  meio das ações **zera as exportações do arquivo inteiro**, e o erro do build aponta
  para as ações que sumiram, não para a constante. Valor compartilhado entre a ação e o
  formulário vai para `lib/domain/`.
- **Comentário explica o porquê, não o quê.** Em português.
- **Segredo nunca vai ao git.** `.env.local` é ignorado; `.env.example` é o template.

## Memória e handoffs

- **Aprendizados:** `docs/LEARNINGS.md` — ler antes de codar; curar ao fim do milestone.
- **Handoffs:** `docs/handoffs/<feature>.md` — contrato de dado que a tela consome.
  Hoje: `prescricao.md` (o que a execução lê), `execucao.md` (o que o histórico lê) e
  `macrotreino.md` (programa, rotação e treino sugerido).

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build
```

Migrations em `supabase/migrations/`, aplicadas pelo MCP do Supabase. Depois de mudar o
schema, regerar `types/database.ts`.

## Verificação

Provar que funciona sem o Otávio ler código:

1. `npm run typecheck && npm run lint && npm run build` — os três limpos.
2. Lógica de banco (RLS, gatilho, constraint) testada por SQL, incluindo os casos de burla.
3. Interface conferida no navegador, com screenshot dos estados: vazio, erro, carregando, sucesso.
4. **Fluxo com sessão real se confere daqui** desde 30/11: o host do Supabase está na
   lista do ambiente remoto, e o servidor local precisa de `NODE_USE_ENV_PROXY=1` para as
   chamadas do Node passarem pelo proxy. Cada ida ao banco custa de 170 a 400 ms deste
   ambiente — tempo medido aqui é teto, não o de produção.

## Cards

`docs/cards/` · milestones em `docs/plan/milestones.md` · brief por milestone em
`docs/plan/<milestone>-brief.md`. Etiquetas: `junior`, `pleno`, `senior`.

## Decisões de arquitetura

- **[2026-11-29, decisão do Otávio]** **Pivô: o Reps Club virou uma rede social de
  treino, no mesmo repositório, domínio e banco.** Saíram o painel do personal, o
  convite, a carteira, a agenda, a reavaliação, o macrotreino e a execução série a série
  (≈220 arquivos). Ficaram a autenticação, o i18n, os documentos legais (reescritos), o
  design system e o que servia à rede: foto reduzida no aparelho, avatar, curtir e
  comentar. Endereços antigos (`/painel/*`, `/convite/*`, `/acesso`, `/app/feed`…)
  viram **redirect** em `next.config.ts` — há link salvo e WhatsApp apontando para eles.
  As decisões do Otávio que moldam o plano: **substituir no mesmo lugar**, **web primeiro
  com integração pela nuvem** (Hevy agora; Apple Watch e Health Connect só com app nativo,
  M7) e **pontos já no primeiro corte**. Strava fica fora: o acordo de API dele proíbe
  mostrar os dados de um atleta a outros, que é o que um feed faz.
- **[2026-11-29]** **Migration 0055, não destrutiva: tabelas novas em português ao lado
  das antigas** (`perfis`, `seguidores`, `publicacoes`, `publicacao_exercicios`,
  `publicacao_series`, `curtidas`, `comentarios`, `pontos`, `integracoes`, bucket
  `publicacoes`). Os nomes não colidem com `workouts`/`posts` do produto que sai, e as
  tabelas antigas ficam sem tela até os dados do piloto serem exportados — o `drop` vem
  numa migration própria. Perfil nasce para toda conta que já existia (nome e foto
  aproveitados, @ tirado do e-mail — 6 perfis para 6 contas). **A 0055 foi rodada pelo
  Otávio no SQL Editor**, porque o MCP do Supabase recusou a senha (28P01) por algumas
  horas; registrei-a depois em `schema_migrations` à mão. `types/database.ts` foi escrito
  à mão naquele intervalo e conferido campo a campo contra o gerado depois: iguais.
- **[2026-11-29]** **Publicar é uma porta só, e o banco calcula os pontos**
  (`publicar_treino`, security definer). Não há policy de insert em `publicacoes`: a
  função confere que a foto **subiu de verdade** para a pasta de quem publica (consulta
  `storage.objects`), grava publicação, exercícios e séries numa transação e lança os
  pontos. Ponto calculado pela tela seria ponto que a tela inventa; `lib/domain/pontos.ts`
  só **explica** a regra. **Regra:** 10 pela primeira publicação com foto do dia (fuso de
  SP) e +5 se lista exercício; um dia pontua uma vez (índice parcial `(perfil_id, dia)
  where pontos_ganhos > 0` — dois cliques não pontuam duas vezes). Curtir e comentar não
  pontuam. **Sem edição de publicação no M5**: editar depois de pontuar reabriria a conta.
- **[2026-11-29]** **Pontos são extrato, não saldo.** `pontos` só cresce: ganhar é uma
  linha, apagar a publicação lança o **estorno** (gatilho). Nenhuma policy de escrita.
  É o formato que loja e cartão vão exigir de auditoria. O saldo é visível **só ao dono**:
  quando ponto virar produto, ele é dado financeiro; o perfil público mostra treinos.
  **Antes da loja, a pontuação precisa depender de dado verificável** (relógio, Hevy
  conferido no servidor): hoje "via Hevy" é declarado pela tela e por isso não rende bônus.
- **[2026-11-29]** **Tudo é visível a quem está logado** (o padrão do Hevy): perfil,
  publicações, curtidas, comentários e quem segue quem. Conta privada e bloqueio ficam
  para depois, e a política diz isso com todas as letras. A foto continua em bucket
  privado com URL assinada: a leitura exige que **exista uma publicação** apontando para
  ela (foto apagada ou nunca publicada não se lê), e `foto_path` é preso à pasta do autor
  por `check` — a lição da 0054.
- **[2026-11-29]** **A chave do Hevy é cifrada no servidor do app** (AES-256-GCM,
  `lib/integracoes/cifra.ts`, segredo `REPS_CHAVE_INTEGRACOES` só na Vercel) antes de ir
  ao banco, e é conferida no Hevy antes de ser guardada. Um vazamento do banco não entrega
  a conta de ninguém no Hevy. Sem o segredo, a tela diz que a integração não está ligada.
  Importar não posta sozinho: o treino chega pronto em `/app/publicar?hevy=<id>` e falta
  a foto, que é da pessoa. O aquecimento sai (não é o treino).
- **[2026-11-29]** **O @usuario é o endereço da pessoa** (`/app/u/<usuario>`), único e
  minúsculo, com a mesma regra no `check` do banco e em `lib/domain/usuario.ts`. O
  cadastro pergunta `usuario_disponivel` antes; se mesmo assim o @ estiver ocupado (corrida
  ou conta antiga), a conta nasce sem perfil e `/bem-vindo` pede outro — melhor que
  recusar o cadastro com erro opaco. `/bem-vindo` fica fora do layout de `/app` porque o
  layout exige perfil e mandaria de volta para lá.
- **[2026-11-29]** **Termos e política reescritos, versão `2026-11-29`**: todo mundo passa
  pelo portão de re-aceite. Três pontos sem rodeio: o que se posta é visível à rede; o
  Reps Club não orienta treino; **ponto não é dinheiro** (não se compra, vende nem
  transfere; troca virá com regulamento próprio). A landing ganhou a proposta nova e
  perdeu as capturas (eram do painel que saiu) e o campo da lista — o cadastro é aberto;
  `entrar_na_lista` perdeu o `execute` (porta pública sem tela, a regra da 0044).
- **[2026-11-29]** **Provas da 0055: 31 no banco, 18 de burla.** Recusados: insert
  direto em `publicacoes` e em `pontos`, inflar `pontos_ganhos` por update (0 linhas),
  publicar com foto de outra pessoa e com foto que nunca subiu (`foto_inexistente`), 31
  exercícios, seguir/curtir em nome de outro, editar perfil alheio, trocar o próprio `id`,
  ler pontos e integração alheios, apagar publicação alheia, gravar integração em outra
  conta, visitante publicando, lendo perfis ou entrando na lista. Funcionando: 1ª com foto
  e exercícios rende 15, 2ª do dia rende 0, exercícios e séries gravados, seguir, curtir,
  comentar, outra pessoa vê a publicação e a foto, dono apaga comentário alheio, apagar a
  própria publicação lança estorno (saldo volta a 0) e a foto deixa de ser lida por
  outros, visitante confere @ livre. **O gatilho do cadastro, nos três casos:** @ válido
  ganha perfil e aceite; @ repetido fica sem perfil (vai a `/bem-vindo`) com aceite; @
  inválido, nada. Telas conferidas antes numa rota descartável a 390px e 1366px, em
  português e inglês. **Migration 0056**, do relatório de segurança do Supabase:
  `search_path` fixo em `pontos_da_publicacao` e `convite_por_token` sem `execute` (porta
  pública sem tela). Ficam no relatório, de propósito: `usuario_disponivel` aberta ao
  visitante (o cadastro pergunta antes) e `publicar_treino` aberta ao logado (é a porta).

- **[2026-11-29, decisão do Otávio]** **O Hevy saiu do ar antes de ligar.** "Não quero
  que conecte com Hevy ainda": a tela de conectar, a importação em `/app/publicar` e o
  selo "via Hevy" saíram; "Relógio e apps" virou uma lista de **em breve** (Hevy, Garmin,
  Apple Watch, Android), e landing, termos e política dizem que a conexão ainda não
  existe — a versão dos documentos **não subiu**, porque o que mudou foi tirar uma coleta
  que nunca aconteceu. Ficaram, sem tela, `lib/domain/hevy.ts`, `lib/integracoes/cifra.ts`
  e a tabela `integracoes`: voltam quando a integração voltar. Publicar grava sempre
  `fonte = 'manual'`. `REPS_CHAVE_INTEGRACOES` não é mais necessária na Vercel.
- **[2026-11-30]** **Revisão de usabilidade com o app de verdade**: servidor local contra
  o `reps-club-dev`, duas contas de teste no celular (390px) — cadastro, `/bem-vindo`
  com @ ocupado, portão, sugestão de quem seguir, seguir, publicar com foto e exercícios
  (15 pontos), segunda do dia (0), curtir, comentar, apagar comentário alheio como dono
  da publicação, apagar publicação (estorno), perfil, pontos, explorar, inglês, 404 e
  links antigos. Para isso o host do Supabase entrou na lista do ambiente remoto, e o
  Node precisa de `NODE_USE_ENV_PROXY=1` para as Server Actions passarem pelo proxy.
  **O que faltava e entrou:** a lista de **seguidores e seguindo**
  (`/app/u/<usuario>/seguidores` e `/seguindo`) — os números do perfil eram só números,
  e "quem?" é justamente de onde se acha mais gente para seguir; o link se chama "1
  seguidor", não "1" (o rótulo estava escondido do leitor de tela). Também: o feed vazio
  ganhou "Encontrar pessoas", o erro do nome do treino some quando se digita, o campo do
  exercício se chama "Exercício N" para o leitor de tela, e o idioma em Editar perfil
  ganhou título. **Não é defeito:** os buracos brancos numa captura de página inteira da
  landing são o surgir ao rolar (`lp-surge`); rolando, os blocos aparecem.
- **[2026-12-13, pedido do Otávio]** **Fluidez: o toque responde na hora, e o servidor
  roda ao lado do banco** (`docs/plan/fluidez.md`, com a medida antes e depois). O
  "travado" do teste no celular era a soma de quatro coisas: **funções na região padrão
  da Vercel (EUA) e banco em São Paulo**, com 6 a 8 idas em fila por tela; **duas idas
  ao servidor de autenticação** por tela (`getUser()` no proxy e no layout); **nenhum
  `loading.tsx`** (no Next 16, rota dinâmica sem ele não é pré-carregada e o toque
  espera o servidor inteiro); e **o menu acendendo a aba só quando a tela nova chegava**.
  O que mudou: `vercel.json` com `regions: ["gru1"]`; **`getClaims()`** no lugar de
  `getUser()` (o projeto assina com ES256, então o token se confere em memória — sessão
  encerrada em outro aparelho vale até o token vencer, como já valia para o banco);
  **página que só precisa do id usa `exigirUsuario()`**, que sai do token, e a consulta
  dela começa junto com a do layout — quem barra conta sem perfil continua sendo o
  layout; autor **embutido** nas consultas de publicações, comentários, sugestões e
  listas, perfil e portão dos termos em paralelo, `idsQueSigo` com `cache()`, e o perfil
  público filtra as publicações pelo @ na própria consulta (`!inner`); **esqueletos em
  toda rota do app** (`components/rede/esqueletos.tsx`, com a forma da tela que
  substituem); **o menu acende no toque**; **`staleTimes.dynamic = 30`**, e por isso
  **toda Server Action que escreve chama `revalidatePath("/app", "layout")`** — sem
  isso, voltar ao feed logo depois de curtir mostraria o coração vazio e o
  `useOptimistic` desfaria a curtida na tela; **URL assinada reaproveitada** enquanto
  vale (memória da instância, só para caminho que a consulta da própria pessoa
  devolveu) e foto nova sobe com cache de um ano (`CACHE_DA_FOTO`; o nome é aleatório);
  primeira foto da tela com prioridade. Migration **0057**: índices de
  `curtidas.perfil_id` e `comentarios.autor_id`. **Regra daqui em diante: rota nova no
  app nasce com `loading.tsx`, e escrita nova invalida o app.**
- **[2026-12-13, pedido do Otávio]** **Clube de desafios e diário de treino: grupos
  fechados, ranking por desafio e conta privada — construídos antes de a landing
  prometê-los** (`docs/plan/grupos-e-desafios.md`). O texto novo da landing falava
  de grupo fechado e ranking, que não existiam; o Otávio escolheu construir antes.
  **Quem vê:** perfil público → todos com conta; conta privada → só **amigos
  (seguir mútuo, sem fila de pedidos)**; registro num grupo → só o grupo. Cada
  registro vai ao perfil e/ou a grupos (`no_perfil` + `publicacao_grupos`), e
  quem decide é o RLS de `publicacoes` (migration **0058**): exercícios, séries,
  curtidas e comentários herdam a visibilidade por `exists`, e curtir/comentar
  exige ver. **Desafio tem início e fim** e entra-se por **link de convite** (32
  hex, trocável pelo dono — o antigo morre na hora); o ranking
  (`ranking_do_grupo`, invoker) soma os registros feitos no grupo dentro das datas
  com a regra de sempre, um dia uma vez; empate divide a posição. Membro e vínculo
  só nascem por função (`entrar_no_grupo`, `publicar_treino`), nunca por insert.
  32 provas no banco e o fluxo inteiro no navegador com duas contas. **Grupos
  virou a 2ª aba; Explorar virou a lupa do feed.** O convite atravessa login,
  cadastro e o link de confirmação (`?proximo=`). Termos e política em
  **`2026-12-13`**. **Regra daqui em diante: toda leitura nova de publicação passa
  pelo RLS — nunca filtrar visibilidade só na tela.**
- **[2026-12-13, pedido do Otávio]** **Comentários no padrão do Instagram: um campo
  só, numa folha que abre por cima da tela.** A página da publicação tinha dois
  lugares de comentário (o botão do cartão e a caixa de baixo); a caixa saiu, e o
  "N comentários" ao lado das curtidas abre a folha (`components/rede/comentarios.tsx`)
  em qualquer cartão — feed, perfil, grupo e detalhe —, sem sair da tela. A folha
  busca a conversa **no toque** (`lerConversa`), e comentar ou apagar devolvem a
  conversa nova. **Respostas de um nível só** (migration **0059**,
  `comentarios.resposta_a`): "Responder" põe "@usuario " no campo e mostra
  "Respondendo a…"; responder a uma resposta pendura no comentário de cima; as
  respostas ficam atrás de "Ver N respostas"; apagar um comentário leva as respostas
  (cascata); o @ vira link para o perfil (`lib/domain/comentarios.ts`). A trava do
  pai (mesma publicação, comentário de topo) é `private.resposta_valida`, **e não um
  `exists` direto**: subconsulta a `comentarios` dentro da policy de `comentarios`
  estoura **42P17 (recursão)** — e estourou no primeiro apply, derrubando todo
  comentário por um minuto. **Regra: policy que precisa olhar a própria tabela
  passa por helper `security definer` no `private`.** 10 provas no banco (3 de
  burla) e o fluxo com duas contas no navegador.
  **Curtir comentário** veio no mesmo dia (migration **0060**,
  `comentario_curtidas`): o coração à direita com o número embaixo, troca na hora e
  volta se não gravar; ver e curtir seguem a visibilidade do comentário (estranho
  em conta privada não vê nem curte — 9 provas). **É a única escrita que não
  invalida o app**, de propósito: nenhuma tela do servidor mostra curtida de
  comentário, e recarregar o feed a cada coração seria custo sem nada a atualizar.
  **O feed perdeu o quadro de boas-vindas inteiro** (a frase, "Quem está
  postando" e os botões "Encontrar pessoas" e "Postar meu primeiro treino",
  pedido do Otávio): mostra só os registros. Achar gente é a lupa do cabeçalho;
  postar é o + do menu. Saiu junto `sugestoesParaSeguir`, que só o quadro usava.
- **[2026-12-14, pedido do Otávio]** **Editar e excluir a publicação, com os pontos
  recalculados** (migration **0061**). Reverte a decisão de 29/11 ("sem edição no M5").
  O **⋮** no detalhe (só do dono) abre **Ações → Editar / Excluir**; Excluir é a
  confirmação de sempre (estorno). A edição usa o **mesmo formulário de publicar**,
  pré-preenchido (prop `inicial`), com a foto em três caminhos (`foto_acao`: manter,
  trocar, remover — a atual é lida do banco, não do cliente; a antiga sai do bucket só
  depois de a função aceitar). **`editar_treino` (security definer) recalcula os pontos no
  dia original** e lança a diferença como linha **`ajuste`** no extrato (+ ou −), ao lado
  de `treino` e `estorno` — o extrato continua só-cresce, nenhuma linha é reescrita. A
  regra é a mesma do publicar e olha os OUTROS registros do dia (um dia pontua uma vez):
  ganhar foto pode voltar a pontuar, perder foto/exercícios abaixa; a 2ª do dia editada
  não fura o teto. 19 provas no banco (editar alheia, foto inexistente, sem destino, grupo
  alheio recusados; delta +5/−5/±15, saldo fecha) e o fluxo com duas contas no navegador.
  **Regra: escrita que recalcula pontos lança o delta como `ajuste`, nunca reescreve
  `treino`/`estorno`.** `/app/p/[id]/editar` nasceu com `loading.tsx`.
- **[2026-12-14, pedido do Otávio]** **O feed nunca fica vazio, e a publicação aceita
  vídeo** (migration **0062**). *Feed:* `feed_ids` passou a trazer também os registros
  de perfil de **quem eu não sigo** — o que o RLS deixa ver (conta privada continua só
  para amigos) —, e a preferência fica com o "conectado" (o meu, o de quem eu sigo, o
  dos meus grupos), que na ordenação **conta como dois dias mais novo**: o de ontem de
  quem eu sigo vem antes do de agora de um estranho, e o da semana passada não trava o
  topo. Cada cartão ganhou **"+ Seguir" / "✓ Seguindo"** ao lado do autor
  (`BotaoSeguir pilula`), fora do perfil da própria pessoa (o cabeçalho já tem) e das
  minhas. *Vídeo:* MP4, MOV ou WebM, até 1 minuto e 50 MB (o teto de arquivo do
  Supabase), no mesmo campo e na mesma coluna da foto (`foto_path`; o tipo sai da
  extensão, `lib/domain/midia.ts`) e pontuando igual. **O vídeo não passa pela Server
  Action** (corta em 6 MB): `prepararEnvioDeVideo` escolhe o caminho na pasta da pessoa
  e devolve um token de envio, o navegador sobe direto para o bucket e a ação recebe só
  o caminho — que o banco confere de novo (`foto_inexistente`). O vídeo sobe no envio,
  não na escolha, e o caminho fica guardado para uma nova tentativa; se a função
  recusa, **o vídeo fica** (a foto, que a ação subiu, sai). No cartão o vídeo fica
  **fora do link** (os controles não abrem a publicação), com `#t=0.1` para o Safari
  mostrar o primeiro quadro; a CSP ganhou o Supabase em `media-src`. Termos e política
  em **`2026-12-14`** (vídeo no que se coleta, e o aviso de que os registros do perfil
  aparecem a quem não te segue). Provas: a ordem do feed para três contas (quem segue,
  quem não segue ninguém, conta privada) e, no navegador, vídeo longo recusado, vídeo
  publicado rendendo 10, seguir pelo cartão. **Limite aceito:** MOV em HEVC do iPhone
  pode não tocar no Chrome do Android; e quem desiste depois de uma recusa deixa o
  vídeo órfão no bucket.
- **[2026-12-14, pedido do Otávio]** **Grupo ganhou foto, busca e o tipo aberto ou
  fechado, com pedido para entrar** (migration **0063**). Decisão do Otávio: **a busca
  acha todos os grupos**; grupo **aberto** entra-se com um toque, **fechado** manda
  pedido que o dono aceita ou recusa. Os que já existiam ficaram fechados (o padrão), e
  o link de convite continua entrando direto nos dois. **A busca não abre o select de
  `grupos`** — a linha guarda o `convite`, que é o segredo do link —: é a função estreita
  `buscar_grupos` (security definer, até 30, `%` e `_` escapados), com a irmã
  `resumo_do_grupo` para a página de quem não é membro (foto, nome, datas, quantos
  membros, quem criou e o botão). Ranking, membros e registros continuam só para membros
  (RLS de sempre). `grupo_pedidos`: vê quem pediu e o dono; desiste quem pediu; aceitar e
  recusar só por `responder_pedido` (dono, teto de 100); um gatilho apaga o pedido de
  quem vira membro por qualquer porta. **Foto** no bucket próprio `grupos` (2 MB,
  reduzida a 800px no aparelho), caminho preso à pasta do grupo por `check`; lê qualquer
  pessoa logada se um grupo aponta para o arquivo (aparece na busca), escreve e apaga só
  o dono da pasta; apagar o grupo apaga a foto antes da linha. "Editar grupo" (dono):
  nome, foto e tipo — **as datas não**, mudariam o ranking de quem já registrou. O
  formulário é um só para criar e editar, com `onSubmit` + `startTransition` (regra do
  cadastro). Termos e política dizem que nome, foto e tipo do grupo são públicos na rede
  e que o dono vê o pedido; **a versão ficou `2026-12-14`**, porque só o Otávio tinha
  aceitado o texto de horas antes. 26 provas no banco (11 de burla) e o fluxo com três
  contas no navegador. **O teste achou um defeito, e é a lição da 0051 de novo:** trocar
  ou remover a foto deixava a antiga órfã — o storage só apaga o que quem pede consegue
  **ler**, e a foto velha deixa de ser legível no instante em que o grupo para de
  apontar para ela. A **0064** deixa o dono ler a pasta do próprio grupo; conferido com
  duas trocas seguidas (sobra só a atual). **Regra: bucket cuja leitura depende de uma
  linha apontar para o arquivo precisa deixar o dono ler a própria pasta, senão apagar o
  arquivo antigo depois do update não apaga nada.**
- **[2026-12-14, pedido do Otávio]** **Número de novidade no menu** (migrations
  **0065–0067**). Selo vermelho (`SeloDeNovidade`, "9+" no teto) em **Grupos** — a soma
  dos grupos — e em **Perfil** — seguidores novos —, e em cada grupo da lista e no
  número de seguidores do meu perfil. **Novo é contra a última vez que olhei:**
  `perfis.seguidores_vistos_em` e `grupo_membros.visto_em`, que nascem em `now()` (ninguém
  abre o app com novidade do que já viu, nem quem acabou de entrar num grupo). Por grupo
  conta quem entrou, os treinos postados por **outras** pessoas e — só para o dono — os
  **pedidos pendentes**, que ficam até a resposta (pedido é tarefa, não notícia). A conta
  é uma função só (`minhas_novidades`, invoker: cada parcela passa pelo RLS), com
  `cache()` por requisição — o layout e a página dividem a mesma ida. **Zerar é escrita,
  então é Server Action**: `MarcarComoVisto` (cliente) chama `marcarGrupoVisto` /
  `marcarSeguidoresVistos` ao abrir o grupo ou a minha lista de seguidores, só quando há
  o que zerar, e a invalidação faz o menu — que mora no layout e não redesenha numa
  navegação — perder o número. `grupo_membros` continua sem policy de update: marcar é
  função estreita. **Dois achados do teste:** a entrada que o próprio dono aceitou voltava
  como novidade para ele (a **0066** guarda `aceito_por` e não a conta para quem aceitou;
  para os outros membros continua sendo novidade); e a chave estrangeira de `aceito_por`
  criou uma **segunda relação** `grupo_membros → perfis`, o PostgREST passou a recusar o
  embutido sem dica (PGRST201) e **a página de todo grupo caiu em produção** — a **0067**
  tirou a chave na hora, antes do deploy, e o código passou a dar a dica
  (`perfis!grupo_membros_perfil_id_fkey`). **Regra: chave estrangeira nova entre duas
  tabelas que já se ligam quebra todo embutido sem dica entre elas — procurar os
  embutidos antes de aplicar.** 9 provas no banco e o fluxo com três contas no navegador
  (aparece, zera ao abrir, o pedido fica até aceitar, outro membro vê a entrada).
- **[2026-12-17, pedido do Otávio]** **O feed virou tela cheia, no estilo do TikTok, e o
  menu de baixo virou uma barra presa à borda** (fase 1 da avaliação "Feed em tela
  cheia"). *Feed:* cada registro ocupa a tela e o próximo vem arrastando para cima — a
  rolagem é do próprio feed (`snap-mandatory`), não da janela, presa entre o topo e a
  barra; no computador vira uma coluna de 480px no centro (`FeedEmTelaCheia`). **O treino
  vai por cima da mídia, desenhado pela tela** (nome, duração, pontos e os 3 exercícios
  com a série mais pesada), não gravado na imagem: traduz, o leitor de tela lê e a edição
  aparece na hora. Foto deitada não é cortada: vai inteira por cima de uma cópia dela
  desfocada (cortar em 9:16 corta a cabeça de quem posa). **Post sem foto ganha um
  cartão gerado**, com o nome do treino grande e até 6 exercícios. À direita, o
  **trilho**: avatar com o "+" de seguir pendurado (vira ✓), curtir e comentar com o
  número embaixo — variantes `trilho`/`mais` dos botões de sempre, com o número no rótulo
  acessível. **Vídeo toca sozinho só quando está na tela**, sem som e em loop
  (`VideoDoFeed`, 60% visível), um por vez; tocar pausa, o alto-falante liga o som, e
  quem pediu menos movimento ao sistema não vê nada começar sozinho. Duas abas pela URL:
  **"Para você"** (o `feed_ids` de sempre) e **"Seguindo"** (`?aba=seguindo`, migration
  **0068**, `feed_seguindo_ids`: só o meu, o de quem eu sigo e o dos meus grupos, do mais
  novo para o mais velho — função nova ao lado da antiga, porque mudar a assinatura exige
  `drop function`). A última tela diz que acabou e leva a Explorar e a Grupos.
  *Barra:* escura, de ponta a ponta, **56px + área segura**, a mesma no app inteiro;
  ícone com o nome escrito embaixo e o "+" no meio como botão claro. **O vermelho
  continua sendo só a aba aberta** (09/10): um traço que desliza no alto da barra. A
  pílula flutuante saiu porque cobriria a legenda e o treino de cada publicação. O layout
  reserva 80px embaixo (era 104). Perfil, grupo, explorar e o detalhe continuam com o
  cartão de antes. **Fases seguintes** (na avaliação): carrossel com ficha e placar do
  desafio, escolha do selo, vídeo mais leve, exportar para Stories e a trilha do Spotify
  por link — **a biblioteca do Spotify não entra**: o modo de desenvolvimento atende 5
  contas, a cota ampliada pede empresa com 250 mil usuários ativos, e as regras proíbem
  tocar música junto com foto ou vídeo.
- **[2026-12-18, do teste no iPhone]** **Duas faixas no feed em tela cheia, e só uma era
  defeito.** *Defeito:* às vezes o app instalado abre com a tela de layout mais curta que
  a tela real pela altura da barra de status (59pt com Dynamic Island) — tudo que é
  `fixed; bottom: 0` (a barra do menu e o feed) ficava suspenso, com o fundo claro
  aparecendo embaixo. É do WebKit com `black-translucent` + `viewport-fit=cover`
  (bugs 237961 e 236445), vem e vai, e o Chromium daqui não reproduz. `AjusteDaTela`
  (no layout do app) **mede o sintoma**: uma sonda fixa no pé diz onde o navegador
  acha que é o fundo, e a diferença para a altura real do aparelho vira
  `--folga-ios`, que a barra e o feed descontam. Só no app instalado, só em telefone e
  só até 90px; fora do defeito vale 0. **Regra: elemento novo preso ao pé da tela
  desconta `var(--folga-ios,0px)`.** *Escolha minha que parecia defeito:* a foto ia
  inteira (`contain`), e a foto em pé do celular (3:4) numa tela quase 9:20 deixava
  faixas desfocadas em cima e embaixo. Agora **foto e vídeo em pé preenchem a tela**
  (`cover`, corta um pouco dos lados) e **deitados vão inteiros** sobre a cópia
  desfocada; quem decide é o tamanho real do arquivo ao carregar (`marcarForma`, um
  `data-forma` no elemento, sem estado do React).
- **[2026-12-18, pedido do Otávio]** **Foto ou vídeo com treino virou carrossel, os grupos
  viraram uma pílula só, e a névoa branca do topo saiu.** *Carrossel*
  (`CarrosselDoTreino`): a capa é a mídia limpa — quem postou, a legenda e o nome do
  treino numa linha com "Ver treino ›" (os pontos vão nessa linha, em texto: a pílula
  ao lado cortava o nome) — e a segunda página é a **ficha série a série**, com a foto
  desfocada atrás. Arrastar para o lado troca de página, para cima troca de
  publicação; duas bolinhas no alto dizem a página e levam a ela; o vídeo pausa
  sozinho na ficha. O "Ver treino" é botão do componente servidor com `data-ir-ficha`,
  e o clique sobe até o carrossel. Post sem foto continua o cartão gerado (já é o
  treino); foto sem exercício fica sem carrossel. *Grupos* (`GruposDoRegistro`): um
  grupo é a pílula de sempre; dois ou mais viram "primeiro grupo +N", e o toque abre a
  lista por cima (`<details>`, sem JavaScript). *Névoa:* no app instalado o iOS tinge a
  faixa atrás do relógio com a **cor de fundo da página**, e o cinza-claro do app
  virava branco por cima da foto; `html:has([data-tela-cheia])` pinta o fundo de escuro
  enquanto o feed (ou o esqueleto dele) está na tela. **Regra: tela escura de ponta a
  ponta leva `data-tela-cheia`.**
- **[2026-12-18, pedido do Otávio]** **A página de uma publicação só saiu: a publicação
  vive no feed e no perfil.** `/app/p/<id>` virou **redirecionamento para o perfil de
  quem postou** (`usuarioDoAutor`, pelo RLS: o que não se pode ver cai no "não
  encontrado") — há link salvo e WhatsApp apontando para lá; `/app/p/<id>/editar`
  continua, é a edição. O que morava na página foi para onde a publicação aparece: o
  **⋮ de Editar / Excluir** (`AcoesDaPublicacao`, em `components/rede/`) fica no
  **trilho do feed** (variante `escuro`) e no **cabeçalho do cartão** do perfil e do
  grupo, no lugar do "Seguir"; o **"Publicado! +N pontos"** virou um aviso no feed
  (`/app?pontos=N`, `AvisoDePontos`, que tira o `?pontos` da barra de endereço na hora).
  Publicar e editar voltam ao feed; excluir não redireciona, a tela redesenha sem a
  publicação. Sem página para onde levar um "+N", o **cartão mostra todos os
  exercícios**; a foto, o título e o extrato de pontos deixaram de ser links. A ficha do
  carrossel perdeu o "Abrir a publicação".
- **[2026-12-19, pedido do Otávio]** **Fase 2 do carrossel: o placar do desafio.** Registro
  postado num grupo com desafio ganha uma página a mais no carrossel do feed
  (`PlacarDoDesafio`): nome do grupo, datas e quanto falta, **a posição de quem postou** em
  número grande ("1º", "#1", "1.º"; empate divide a posição, como no ranking), três
  números — pontos, dias com treino e **quanto falta para a posição de cima** (ou o troféu
  "na liderança") — e o **ranking de agora**, os 5 primeiros com barra relativa ao líder e
  quem postou destacado (fora do top 5, entra depois de um "…"), com "Ver o desafio".
  O placar vale **o de hoje**, não o do dia do post: é a pergunta que o carrossel responde
  ("como está a disputa?"), e congelar o de então pediria guardar um retrato por registro.
  Post sem foto também ganha o placar (cartão gerado → placar); foto sem exercício vira
  capa → placar. Com vários grupos, vale o primeiro que tem ranking. **Uma ida só para o
  feed inteiro** (migration **0069**, `placares_dos_grupos(uuid[])`, invoker, até 20
  grupos): chama `ranking_do_grupo` de cada um, então quem não é membro não recebe
  linha nenhuma e o placar simplesmente não aparece. `CarrosselDoTreino` virou genérico
  (lista de páginas com rótulo), e o botão que leva a uma página é `data-ir-pagina="N"`.
  3 provas no banco (membro vê, não membro recebe 0, `anon` recusado) e, no navegador,
  as duas contas, as três línguas e "Ver treino" ainda indo à ficha.
- **[2026-12-19, pedido do Otávio]** **O dono pode zerar o placar do grupo** (migration
  **0070**). Zerar **não apaga nada**: o grupo ganha `placar_zerado_em`, e
  `ranking_do_grupo` passa a somar só os registros **feitos depois** (`created_at`), dentro
  das datas e com a regra de sempre — o ranking da página e o placar do carrossel seguem
  juntos. Os registros continuam no grupo e **o extrato de cada pessoa não muda**: ponto é
  da pessoa, placar é do grupo. A coluna se grava pelo update que o dono já tinha, e
  **quem decide o valor é o gatilho** (`grupos_placar_zerado_agora`): qualquer mudança vira
  `now()` — sem ele o dono poria a data no futuro (ninguém pontua) ou voltaria para nulo,
  desfazendo o zerar depois de os membros verem o placar limpo. Por isso **zerar não se
  desfaz**, e a confirmação diz isso. Todo membro vê "Placar zerado · Hoje · 00h30" embaixo
  do ranking; o botão fica só com o dono. 7 provas no banco (membro não zera, editar o
  nome não zera, data futura vira agora, nulo não desfaz, registro novo conta) e o fluxo
  com duas contas no navegador. **Limite aceito:** o registro feito mais cedo no mesmo dia
  do zerar não conta, e um segundo registro naquele dia conta para o grupo mesmo sem
  render ponto no extrato (o ranking sempre contou por dia dentro do grupo).
- **[2026-12-14, do teste de cadastro]** **O cadastro falhou com "Não conseguimos
  enviar o e-mail agora", e a causa é a Hostinger, não o código.** O log de auth do
  Supabase traz o erro do SMTP: `553 5.7.1 <contato@repsclub.com.br>: Sender address
  rejected: not owned by user contato@repsclub.com.br`. A caixa existe na Hostinger;
  quem recusa é o servidor de envio, e o conserto é no painel (SMTP do Supabase e a
  caixa na Hostinger), fora do repositório. Sem o e-mail **nenhuma conta nova
  nasce** — o Supabase desfaz o cadastro quando o envio falha. **De quebra, um defeito
  real:** com `action={acao}` o React reseta o formulário ao fim da ação, e o reset
  desmarcava a caixinha do aceite **na tela** (o estado continuava marcado) e apagava a
  senha. O cadastro passou a enviar por `onSubmit` + `startTransition`, que não reseta.
  **Regra: formulário com campo controlado não usa `action={...}` direto.**
- **[2026-12-13, do teste no iPhone]** **O topo das telas ficava embaixo do relógio.**
  Instalado na tela inicial, o app roda em tela cheia (`statusBarStyle:
  "black-translucent"` e `viewportFit: "cover"`, `app/layout.tsx`): a barra de status
  fica **por cima** da página, e o layout de `/app` só reservava 16px no topo — o título
  de cada tela e os números do perfil apareciam borrados atrás da hora e da bateria. O
  menu de baixo sempre somou `safe-area-inset-bottom`; o topo nunca somou o
  `safe-area-inset-top`. Agora soma, em toda moldura que encosta no topo: o layout do
  app, as telas de entrada, a landing, termos e política, o portão dos termos, a escolha
  do @ e os avisos (offline, não encontrado, erro). **No navegador comum o valor é 0 e
  nada muda** — por isso o defeito só aparecia no app instalado, e por isso o Chromium
  daqui não o mostra. **Regra: moldura nova que encosta no topo soma
  `env(safe-area-inset-top)`.**

- **[2026-08-23]** Um projeto Next.js serve as duas interfaces, com route groups
  `(marketing)`, `(auth)`, `(personal)`, `(aluno)`. Não são dois apps.
- **[2026-08-23]** Linha de `trainers` criada por gatilho no banco, não pelo cliente: com
  confirmação de e-mail ligada o `signUp` não devolve sessão, e um insert do cliente
  esbarraria no RLS.
- **[2026-08-31, corrigido em 2026-09-13]** Convite do aluno chega por **link copiável**
  (WhatsApp), não por e-mail. A decisão continua valendo; **o motivo registrado estava
  errado.** Não era "~2 e-mails/hora": o serviço de e-mail embutido do Supabase
  **só entrega para endereços da equipe do projeto** e recusa todo o resto com
  `Email address not authorized`. Não é limite de volume, é lista de convidados — e
  nenhum aluno de verdade jamais receberia nada. O motivo bom do link copiável é outro
  e é de produto: aluno de academia abre WhatsApp, não abre e-mail.
- **[2026-09-13]** **E-mail transacional sai pelo SMTP da Hostinger** (`smtp.hostinger.com`,
  remetente `contato@repsclub.com.br`), que o Otávio já paga, não por provedor novo.
  Ligado e validado em 13/09: `/recuperar` entrega de verdade. Limite da caixa: 100
  e-mails por dia. Recuperação de senha e link mágico são os únicos fluxos
  que dependem de e-mail — não há como um terceiro gerar esses links sem a chave de
  serviço do banco, e guardá-la na Vercel ampliaria o estrago de um vazamento para o
  banco inteiro. O convite segue no WhatsApp.
- **[2026-09-13]** **O personal não monta treino antes de o aluno se cadastrar, e por ora
  fica assim.** `students.id` **é** o id de `auth.users`, então a linha do aluno não pode
  existir antes da conta — e o macrotreino pendura em `student_id`. A ordem é convite →
  aceite → montar → abrir. O enum tem `status = 'convidado'` como padrão da tabela e
  ninguém o usa: resquício de um desenho em que o personal preparava antes; a permissão
  existe (`students_insert` aceita o personal), a chave estrangeira é que fecha.
  **Não desacoplar agora** (decisão do Otávio, 13/09): `students.id` é usado por
  `mesocycles`, `workout_sessions` e por toda policy que compara `id = auth.uid()`, e
  mexer na camada de acesso inteira às vésperas do primeiro aluno real custa mais do que
  entrega. O piloto decide se importa: com um aluno por vez, dez minutos de espera não é
  problema; com dez, vira.

- **[2026-09-27, pedido do Otávio]** **O painel do personal segue o layout do protótipo**
  (`Painel do Personal - Dashboard.dc.html`), medido no código dele: fundo cinza com dois
  cartões brancos de canto 20px (navegação e página), **um cabeçalho só para as dezessete
  páginas** (`CabecalhoDaPagina`: título 22px, subtítulo, ações à direita, fio embaixo) e
  o avatar do personal fixo no canto, levando às configurações. O dashboard virou **duas
  colunas** — números, alerta, convites e gráficos à esquerda; Top 10 e treinos recentes
  num trilho de até 340px à direita —, todos no mesmo `CartaoDoPainel` (selo de ícone,
  título, apoio, linhas com fio). Um componente para os seis blocos porque o que faz a
  tela parecer ferramenta é **repetição**, e seis cópias do cabeçalho divergiriam.
- **[2026-09-27]** **O que ficou diferente do protótipo, cada um com motivo.**
  *Rolagem:* no protótipo rola o cartão de dentro; aqui rola a janela e a navegação fica
  `sticky` — rolagem interna faria o voltar do navegador e o Ctrl+F errarem de contêiner.
  *Busca global, sino, "Plano Pro", "Modo escuro":* já descartados em 18/09, pelo mesmo
  motivo. *Pílula de variação nos números ("+12%"):* compara com o mês anterior, e o
  painel não guarda nenhum dos quatro números do mês anterior — seria número inventado no
  lugar mais visível. *Receita, ticket, churn, renovações e "Distribuição por plano":* não
  há cobrança nem plano no modelo de dados (decisão de 18/09 continua). *Progressão em
  percentual e não em quilos:* em quilos o agachamento ganha de toda rosca todo mês (18/09).
  *"Painel" e não "Dashboard" no título:* é o nome do item no menu, e a interface é inteira
  em português. *Paleta:* a cinza-azulada do protótipo não entrou; os tokens continuam os
  que passaram em AA.
- **[2026-09-27]** **O traço vermelho do item ativo saiu da navegação.** Estava lá desde
  18/09 porque "cor sozinha não é sinal"; o protótipo marca o ativo com fundo preenchido e
  peso de fonte, e isso **também não é só cor** — é forma mais peso. A regra de
  acessibilidade continua atendida; mudou o jeito.
- **[2026-09-27]** **Colunas por container query, não por ponto de quebra da janela.** Com
  a navegação aberta ou recolhida a largura útil muda 184px, então quem decide se o trilho
  da direita cabe (e se os quatro números vão numa linha ou em duas) é a largura da
  coluna, não a da janela. A primeira versão usava `flex-wrap` e `auto-fit`: o trilho
  descia preso aos 340px e ficava órfão num canto, e os quatro números caíam em três mais
  um sobrando. Os dois só apareceram no screenshot a 1100px, nenhum no de 1440.
- **[2026-09-27, decisão do Otávio]** **"Treinos" virou a divisão de treino do protótipo,
  e "Macrotreinos" saiu do menu.** Uma tela por aluno: à esquerda o aluno, o painel de
  macrociclos, o objetivo, a frequência, os nomes dos dias e o volume da semana; à direita
  um cartão por treino, lado a lado, num quadro pontilhado com zoom. `/painel/macrotreinos`,
  `/painel/treinos/novo` e `/painel/treinos/<id>` continuam de pé como **redirect** para o
  programa certo — há link salvo e mensagem de WhatsApp apontando para eles. Aluno e
  programa vão na **URL** (`?aluno=&programa=`), não em estado: o link recarrega e se cola
  numa conversa sem perder onde se estava, e id torto cai no padrão sem virar erro.
- **[2026-09-27, decisão do Otávio]** **RIR é por exercício, não por série.** O protótipo
  prescreve série a série (Aquecimento, Preparatória, Work, Drop, Falha, cada uma com reps
  e RIR); isso mudaria a execução e o histórico inteiros e ficou fora. Entrou
  `workout_exercises.rir_target` (migration 0037): texto, "2" ou "0-2", de 0 a 10, com
  `check` no banco — mesma razão de `reps_target` ser texto. Nulo = não prescrito, que é
  todo treino anterior a hoje. **Para o aluno o RIR vai em palavras** ("Pare com 0 a 2
  repetições sobrando", `rirEmPalavras`), com a sigla entre parênteses: RIR é a língua de
  quem prescreve, e quem lê está entre uma série e outra. No lugar das "séries detalhadas"
  o cartão abre os campos que o editor antigo tinha: séries, reps, RIR, descanso, técnica e
  observação.
- **[2026-09-27, decisão do Otávio]** **A rotação continua; o cartão diz "Treino A", não
  "Segunda".** O protótipo prende cada treino a um dia da semana. Aqui o aluno faz o
  próximo da rotação (decisão de 04/09): quem falta na segunda faz o A na terça. Por isso a
  **frequência semanal é o número de treinos da divisão** — 4x são 4 cartões, e o volume
  "semanal" é a soma deles — e os botões 1x…7x acrescentam ou tiram cartões, como no
  protótipo. Tirar cartão com treino salvo passa por confirmação que diz o que some.
- **[2026-09-27, decisão do Otávio]** **O objetivo mora no programa, não no aluno**
  (`mesocycles.goal`, enum `training_goal`). O mesmo aluno faz um bloco de força e depois
  um de hipertrofia; guardar no aluno reescreveria o passado a cada troca. É outro campo
  que `students.goal` ("o que eu quero da vida"), e os rótulos vivem separados
  (`OBJETIVO_DO_PROGRAMA`). Nulo é "não informado", sem sexto valor — mesma regra do
  perfil biológico. Salva na escolha, sem botão.
- **[2026-09-27]** **Salvar é um botão só, e salva cartão por cartão, não numa
  transação.** "Enviar para o aluno" (programa ativo) ou "Salvar rascunho" (arquivado), no
  cabeçalho. Cada treino é independente, e um cartão com erro não deve impedir os outros
  seis de chegar ao aluno; o que falhou fica marcado **no próprio cartão**. Sem redirect —
  o editor antigo redirecionava, e aqui isso levaria embora a edição dos cartões ao lado.
  Trocar de aluno, de programa ou ativar/arquivar pergunta antes se há cartão por salvar,
  e fechar a aba dispara o aviso do navegador.
- **[2026-09-27]** **A ação devolve os ids das linhas na ordem da tela, e sem isso o
  segundo "Salvar" apagaria histórico.** O editor antigo redirecionava e relia tudo do
  banco. Sem redirect, o cartão continuaria com as linhas novas sem id; o salvar seguinte
  as mandaria como novas outra vez — `gravarPrescricao` criaria cópias e **apagaria as
  originais**, levando por cascata qualquer série que o aluno registrasse no meio. Achado
  lendo o fluxo antes de escrever a tela, não em campo.
- **[2026-09-27]** **Programa arquivado aceita treino novo — a regra de 04/09 foi
  revogada.** "Treino novo só em programa ativo" nasceu quando arquivado era só passado.
  Desde a duplicação (17/09) o arquivado é também o rascunho: a cópia nasce arquivada e
  "quase sempre leva um ajuste antes de ativar". Recusar treino novo ali obrigava a ativar
  primeiro e montar com o aluno já vendo o programa pela metade. O quadro marca
  "Arquivado · o aluno não vê", e o botão diz "Salvar rascunho".
- **[2026-09-27]** **As abas do painel de macrociclos são Atual, Histórico e Novo**, não
  as Ativos, Inativos e Rascunhos do protótipo. O modelo não tem rascunho separado (o
  arquivado é o rascunho), e "o programa na tela" nem sempre é o ativo — o personal pode
  estar ajustando um arquivado antes de ativar. Uma aba só (aluno sem programa) não
  desenha abas: vai direto ao formulário.
- **[2026-09-27]** **Coluna nova em tabela que uma função copia coluna por coluna precisa
  entrar na função.** `duplicar_macrotreino` e `duplicar_treino` listam as colunas de
  `workout_exercises` uma a uma; sem reescrevê-las na 0037, duplicar um programa **apagaria
  em silêncio** o RIR e o objetivo da cópia. Provado: a cópia leva `goal = forca` e as
  linhas com `0-2`. Quinze provas no banco — sete de burla (outro personal e o aluno
  tentando mudar RIR e objetivo, contar séries de programa alheio, anon executando) e oito
  de caminho legítimo, incluindo o `check` recusando "11" e "até falha".
- **[2026-09-27]** **O "Volume insights" divide por grupo muscular, não por tipo de
  série.** Sem tipo por série não há o que o protótipo divide; a pergunta que sobra, e que
  o personal faz a um treino, é "estou pondo peito demais?". Reps somam faixa **pelo
  meio** (8-12 vale 10, `repeticoesDaSoma`): o piso subestimaria toda faixa e o teto
  contaria como feito o que é limite. A tela diz isso no `title` do número.
- **[2026-09-27]** **Zoom por `zoom`, não por `transform: scale`.** O scale encolhe o
  desenho e deixa a caixa do tamanho original — a rolagem do quadro continuaria do
  tamanho de 100%, metade vazia.
- **[2026-09-27]** **Quinto `primeiroNome`, e dessa vez virou um só** (`lib/domain/nome.ts`).
  Cinco cópias idênticas em cinco telas, a mesma história das iniciais de 18/09. A tela
  nova precisava de uma sexta.
- **[2026-09-27, pedido do Otávio]** **O Feed do painel segue o protótipo:** uma coluna
  de 680px, a faixa escura "Reps Club · N publicações", os filtros "Todos os alunos" e
  "Todo o período" (agora com 90 dias, e "todo o período" como padrão — o recorte de 30
  escondia justamente o post antigo que ficou sem resposta), e cada post com foto, **o
  treino que a gerou exercício por exercício** ("Supino reto · 4x8 · 62 kg"), curtidas,
  a conversa com o selo PERSONAL e o campo "Adicionar comentário…". A faixa soma "N sem
  sua resposta": é o motivo de o personal abrir a tela, e o protótipo não diz.
- **[2026-09-27]** **No painel o post mostra cada exercício; no feed do aluno, só o
  total — e a diferença é deliberada.** Lá o leitor pode ser um colega, e quanto o outro
  levantou não é assunto da turma (14/09). Aqui o leitor é o personal, que já vê cada série
  na ficha. As reps de "4x8 · 62 kg" são **as da série mais pesada**, não média: o par
  "8 com 62" precisa ter acontecido, e é o mesmo critério do recorde. Exercício todo
  pulado aparece como "pulado", não some. Três idas para o lote inteiro, sem N+1.
- **[2026-09-27]** **Do feed do protótipo, três coisas não entraram.** *"+ Publicar
  aviso":* o personal não publica no feed (`posts_insert` é do aluno; quem quer postar
  vira aluno de si mesmo, 13/09). *Post "Conquista do aluno"* (macrociclo iniciado ou
  terminado, com fotos de antes e depois): não existe no modelo — seria um tipo de post
  novo, não um desenho novo. *Moldura 4:3 de "sem foto":* ficou com 96px; 450px de caixa
  vazia empurravam para fora da tela o treino, que é o conteúdo daquele post.
- **[2026-09-27, decisão do Otávio]** **Exercício ganhou vídeo, descrição e instruções de
  segurança, e o aluno vê** (migration 0038, nas duas tabelas). A tela de exercícios
  virou a biblioteca do protótipo: lista por grupo muscular com busca e filtros à esquerda,
  o exercício à direita — vídeo 16:9, descrição, grupo, execução e segurança —, e o
  formulário **no próprio painel**, não num diálogo: com três campos longos o cadastro não
  cabia numa caixa. Na execução, o aluno ganha **"Como fazer"**, uma folha de baixo com o
  vídeo e os textos — folha e não tela nova, para não tirar o aluno do meio da série e do
  cronômetro. Sem conteúdo, o botão não aparece.
- **[2026-09-27]** **Vídeo só de YouTube ou Vimeo, e quem decide é `enderecoDeEmbed`.** O
  link vira `<iframe>` na tela do aluno, e um endereço qualquer ali seria uma página
  arbitrária aberta dentro do app. Duas camadas: o `check` do banco confere https e o
  domínio (recusa `youtube.com.evil.com` e `http://`), e `lib/domain/video.ts` extrai o
  id do vídeo — o que ela não reconhece nunca vira iframe. O YouTube toca por
  `youtube-nocookie.com`: abrir "Como fazer" não deve plantar cookie de rastreio no
  aparelho do aluno. O link é guardado como o personal colou; a conversão é na leitura.
- **[2026-09-27, decisão do Otávio]** **O catálogo ganhou as mesmas colunas, vazias, e o
  conteúdo dele vem do Otávio por migration.** Continua só-leitura pela API (não há policy
  de escrita, e a ausência é a trava — provado: personal tentando gravar vídeo no catálogo
  afeta 0 linhas). **Um grupo muscular por exercício continua**, também decisão dele:
  recorde, progresso e volume por grupo contam por um grupo só. Quatorze provas no banco,
  nove de burla.
- **[2026-09-27, pedido do Otávio]** **Agenda e reavaliações viraram uma tela só**
  (`/painel/agenda`), no layout da tela "Reavaliações" do protótipo: quatro números,
  calendário de semana ou de mês, e à direita a próxima sessão e as filas (sessões
  esperando marcação, reavaliações esperando o aluno, respondidas recentemente). As duas
  respondem à mesma pergunta — "o que eu tenho com cada aluno e o que está esperando" — e
  em duas telas o personal olhava metade dela de cada vez. O menu tem um item, "Agenda",
  aceso também em `/painel/reavaliacoes/<aluno>` (a comparação continua com endereço
  próprio). `/painel/reavaliacoes` virou **redirect**, pelo mesmo motivo de
  `/painel/macrotreinos`: há link salvo apontando para lá.
- **[2026-09-27]** **Reavaliação não tem hora, então vai numa faixa no alto do dia**, não
  na grade: um chip no dia em que foi liberada e outro no dia em que foi respondida.
  Pôr num horário inventado faria dela um encontro marcado, que ela não é — o aluno
  responde quando mede.
- **[2026-09-27]** **A grade de horas voltou, revendo a decisão de 15/09** ("sete linhas,
  não uma grade de horas", que morava no comentário da tela antiga). O motivo de lá
  continua certo — carteira de piloto tem duas ou três sessões por dia —, mas o protótipo
  pede a grade, e ela mostra o que a lista escondia: sessão sobreposta e buraco no dia. O
  vazio foi contido de dois jeitos: a faixa é 6h–22h (esticada só se houver sessão fora
  dela) e a grade **rola dentro do cartão** até 560px, com foco de teclado, para a página
  não virar uma parede de linhas.
- **[2026-09-27]** **Do protótipo, três coisas não entraram.** *Semana começando no
  domingo:* a agenda continua na segunda (15/09). *Tipo "Bioimpedância" e situações
  "Confirmado/Pendente":* o modelo tem sessão e reavaliação, e `agendada / realizada /
  faltou / cancelada` — confirmação seria o fluxo de aceite descartado em 15/09, e tipo
  novo é coluna nova. **Os quatro números** são: sessões nos próximos 7 dias,
  reavaliações esperando o aluno, sessões esperando a marcação do personal e
  comparecimento no mês (`realizadas / (realizadas + faltou)`; cancelada não conta —
  desmarcar com antecedência não é falta —, e sem nenhuma das duas o número é "—", não 0%).
- **[2026-09-27]** **O evento abre num `<details>`, e a grade não tem JavaScript.** Veio,
  Faltou e Cancelar moram no próprio popover, então marcar presença não exige sair do
  calendário; e a tela inteira continua componente servidor — os únicos pedaços cliente
  são os botões que já existiam.
- **[2026-09-28, pedido do Otávio]** **Alunos segue o protótipo:** os quatro números em
  ladrilho cinza, a busca com o botão "Filtros" que abre os filtros avançados em chips
  (Status, Programa, Tempo sem treino), a tabela com avatar, pílula de status com ponto e
  "Último treino" em vermelho com triângulo para quem passou do limiar, e o rodapé
  "Mostrando N de M alunos". **As colunas de cobrança viraram as perguntas que sobram
  delas:** "Plano" → **Programa** (nome e semana), "Vencimento" → **Aderência**,
  "Tipo biológico" entrou como **Perfil biológico**. O filtro "Vencimento" não tem
  equivalente e saiu; "Plano" virou "com programa / sem programa".
- **[2026-09-28]** **Do protótipo de Alunos, três coisas não entraram.** *Caixinha de
  seleção por linha:* não existe ação em lote, e caixa que se marca sem nada para fazer
  com a marcação é controle mentindo. *Paginação de seis em seis:* carteira de piloto
  cabe numa página, e paginar esconde do Ctrl+F e da ordenação o aluno que se procura —
  quando a carteira passar de uma página de consulta, a busca vira filtro do servidor e a
  paginação vem junto. *Avatar colorido por aluno:* cor por nome não carrega informação
  e pediria seis tokens novos sem contraste medido; ficou o `brand-soft` do feed.
  *Inativo* é cinza, não vermelho: arquivar é decisão do personal, não problema — o
  vermelho da tabela é o do "último treino", que é o alerta.
- **[2026-09-28]** **"Precisam de atenção" virou botão que liga o filtro "N+ dias" da
  própria tabela**, com `aria-pressed`, e o degrau do filtro é o limiar configurado, não
  o "4+ dias" fixo do protótipo: o número do ladrilho e o tamanho da lista que ele abre
  saem da mesma função (`precisaDeAtencao`). **E o arquivado deixou de contar** — o
  indicador somava quem o personal arquivou de propósito, ao contrário do alerta do
  dashboard, que sempre o pulou. Só apareceu com o triângulo vermelho na linha de um
  inativo, no screenshot.
- **[2026-09-28]** **Terceiro ladrilho de número, e virou um só** (`NumeroDoTopo`):
  painel, agenda e alunos tinham cada um a sua cópia, e a da agenda já tinha um selo que
  as outras não sabiam desenhar. O conteúdo é `span`, não `p`, porque o mesmo ladrilho
  vira `<button>`.
- **[2026-09-28, pedido do Otávio]** **O perfil do aluno segue o protótipo em três
  colunas:** quem é o aluno (avatar, status, sessões e dias seguidos, os dados e a meta de
  peso num cartão à parte), a **atividade** no meio (faixa escura "Reps Club · Atividade
  de…" e um cartão por treino) e o **programa atual** à direita, com as abas Planilha e
  Gráfico. Colunas por container query: três a partir de 1040px de conteúdo, duas
  (identidade + programa em cima da atividade) a partir de 680, uma abaixo disso.
  **As laterais são percentuais (26% e 37%, pedido do Otávio, 28/09)**, e a atividade
  fica com o que sobra: a primeira versão tinha 230 e 350px fixos, e a 1440px o feed
  ocupava 45% da largura — a coluna que se lê rolando era a maior, e as duas que se
  consultam num relance ficavam espremidas.
- **[2026-09-28]** **Na atividade o cartão nasce da sessão, e o post pendura nela pelo
  `session_id`** (`montarAtividade`, `lib/domain/atividade.ts`). É o treino que o
  personal vem conferir; a foto é o que às vezes veio junto. Post avulso vira cartão
  próprio. O cartão é o **mesmo** do feed do painel (`CartaoDeAtividade`) — duas cópias
  divergiriam, e a moldura de "sem foto" já tinha mudado uma vez. A sessão que não virou
  post **não** desenha "Sem foto nesta execução": ela não ficou sem foto, ela não foi
  publicada; e não tem curtida nem comentário, porque não há post onde comentar. Embaixo
  do treino vai o que o histórico antigo mostrava numa linha — duração, "14 de 16
  séries", volume, a observação do aluno e **"Série a série"**. Quinze cartões; o resto
  das cinquenta sessões continua em "Treinos anteriores", compacto. O bloco escuro das
  sessões sem post é buscado **só para os quinze cartões**: as séries vêm numa consulta
  só, e o corte de página do PostgREST é silencioso.
- **[2026-09-28, revisto no mesmo dia a pedido do Otávio]** **O "Gráfico" do programa é
  em barras, como no protótipo** — por treino (o primeiro abre sozinho), um gráfico por
  exercício com as seis sessões mais recentes e as métricas Carga, Repetições e Volume.
  A primeira versão reaproveitava a linha do app do aluno para os dois não conversarem
  sobre números diferentes; **isso continua garantido pelo número, não pelo desenho**: a
  barra de Carga é a carga máxima da sessão, o mesmo ponto da linha e o mesmo critério do
  recorde (`barrasDoExercicio`, `lib/domain/planilha-do-aluno.ts`). No peso corporal a
  "carga" vira repetições, e o cabeçalho diz "em reps". "Loads" do protótipo virou
  **Volume**: é a palavra que o resto do produto usa para carga × repetições.
- **[2026-09-28]** **Abrir um exercício na Planilha mostra o que o aluno fez nele**, como
  no protótipo: o proposto (séries × reps, RIR, descanso, técnica), o **recorde** — a
  maior carga já levantada, o mesmo da tela de recordes — e cada sessão, **por data ou
  por série** (a série 1 de cada dia, depois a 2…, que é como se vê a última série caindo
  semana a semana). O destaque de cada bloco diz "maior", e não "Recorde" como no
  protótipo: recorde neste produto é um número só, o de todos os tempos, e chamar de
  recorde o melhor de um dia faria o painel ter dez recordes para um exercício. Um
  exercício aberto por vez. A prescrição casa com o histórico pela chave
  `(origem, id)` (`chaveDe`), que a consulta agora também usa — duas cópias do formato da
  chave seriam o jeito de elas pararem de casar.
- **[2026-09-28]** **O coração continua coração.** O protótipo curte com 🔥 no painel; o
  aluno curte com coração no app, e o mesmo gesto com dois ícones faria o personal achar
  que são duas coisas. Última reavaliação e anotações privadas continuam abaixo do
  programa (o protótipo não as desenha), e o "Falar no WhatsApp" desceu para o fim do
  cartão de identidade, depois dos dados.
- **[2026-10-02, pedido do Otávio]** **"Quero começar" virou "Entrar na lista", com o
  campo de e-mail à esquerda**, no herói e no fechamento da versão para personais. Só o
  e-mail. O aluno continua com "Entrar em contato" e o formulário: ele não entra numa
  lista, ele chega a um personal. **A lista é tabela fechada com porta por função**
  (migration 0041, `entrar_na_lista`, `security definer`): `on conflict do nothing` com
  RLS exige policy de select — provado, o `anon` foi recusado com 42501 —, e sem ele o
  e-mail repetido devolveria erro de chave única, contando a qualquer um quem já está na
  lista. A função responde igual nos dois casos. E-mail guardado em minúsculas, único.
  Dez provas: três de caminho legítimo (inclusive o repetido sem erro), duas de lixo e
  quatro de burla.
- **[2026-10-02, pedido do Otávio]** **O formulário de contato do personal saiu** (quantos
  alunos, plataforma atual) — tela, validação e banco. O formulário é só do aluno, e o
  personal tem a lista. A tabela estava vazia. **No banco foi em dois passos:** a 0042
  (aplicada) faz `perfil` valer `aluno` por padrão e recusar outro valor, e a 0045
  (**pendente**) tira as três colunas. O MCP do Supabase pede confirmação para
  `drop column`, e a sessão remota não a consegue dar — três tentativas expiraram sem a
  consulta chegar ao banco. A 0042 deixa o site certo sem depender da 0045: o código
  não manda mais `perfil`. **De quebra fechou um furo da 0040:** `cardinality(null)` é
  nulo, `check` nulo passa, e contato de aluno sem objetivo nenhum entrava. Dez provas.
- **[2026-10-02, pedido do Otávio]** **"Para Alunos" também ganhou o e-mail com "Entrar na
  lista"**, no lugar de "Entrar em contato". A lista passa a guardar **de qual versão o
  e-mail veio** (`lista_de_espera.perfil`, migration 0043): escrever a um personal e a um
  aluno são duas conversas. E-mail continua único — quem volta pela outra página fica com
  o perfil da primeira vez, e a resposta não conta que já estava lá. **Função nova ao lado
  da antiga**, `entrar_na_lista(email, perfil)`: trocar a assinatura exige `drop function`,
  a mesma trava de confirmação; a de um argumento sai na 0045, pendente. Onze provas. A
  política de privacidade agora descreve só a lista.
- **[2026-10-02, decisão do Otávio]** **O formulário de contato saiu inteiro**, o do aluno
  também: a landing tem um jeito só de falar com a gente, a lista. Saíram o componente,
  a ação `enviarContato` e os tipos; `lib/domain/contato.ts` virou
  `lib/domain/lista-de-espera.ts`, que é o que sobrou nele. A tabela `contatos_do_site`
  (0 linhas) **ficou sem porta** — a 0044 tira o `insert` de `anon` e `authenticated`,
  porque porta pública que nenhuma tela usa só junta lixo de robô — e **sai na 0045,
  pendente**, junto com a `entrar_na_lista` de um argumento: `drop` exige a confirmação
  que a sessão remota não dá. Aplicar a 0045 pelo SQL Editor e regerar os tipos.
- **[2026-10-02, pedido do Otávio]** **`/acesso` é e-mail e senha.** Era um botão
  "Entrar com senha" levando a `/entrar` e, embaixo, o pedido de link por e-mail. A senha
  já era o caminho que sempre funciona (o aluno a cria no onboarding, e o link depende de
  o e-mail chegar com ele na academia); agora é a tela inteira, e quem esqueceu tem
  "Esqueci minha senha". **O link mágico saiu** — tela e `enviarLinkDeAcesso`; a
  recuperação de senha continua. **Um formulário só para as duas portas**
  (`FormularioLogin`, com `para="aluno"`): muda o texto e o destino padrão, `/app`.
  `destinoSeguro` passou a aceitar `/app`, comparando por segmento inteiro (`/apple` não
  passa), e `/acesso` agora honra o `?proximo` que o `proxy.ts` sempre mandou e a tela
  ignorava — o aluno que abre um link do app sem sessão volta para ele depois de entrar.
  O slogan da moldura virou parágrafo: o `h1` é o título do formulário, e no celular a
  moldura esconde o slogan — a tela ficava sem título nenhum.
  **E o painel escuro da moldura passou a dizer "Área do aluno"** em `/acesso` (pedido do
  Otávio, 02/10): o aluno que entrava pelo computador lia "Área do personal trainer".
  `ChamadaDaMoldura` decide pelo endereço, porque o layout não sabe que página está
  dentro dele; sai pronto no HTML do servidor. `/entrar` e `/recuperar`, que servem os
  dois papéis, ficam com o texto do personal.
- **[2026-10-05, pedido do Otávio]** **A landing fala português, inglês e espanhol, pela
  URL** (`?lang=en`, `?lang=es`; sem parâmetro é português), com o seletor PT · EN · ES ao
  lado do botão de entrar — links, como o seletor de perfil, e os dois montam o endereço
  pela mesma função (`enderecoDaLanding`), para um não perder o outro. _No mesmo dia a
  tradução passou das telas de entrada (etapa 1, abaixo), e o "(in Portuguese)" dos links
  saiu._ As capturas de tela continuam sendo do produto em português. Todo o texto mora em `lib/landing/textos.ts`
  (neutro: página, campo da lista e aviso de cookies leem dali), e a ação da lista passou
  a devolver **código de erro** (`ErroDaLista`), não frase — o servidor não sabe em que
  língua a pessoa lê. "Aluno" é *client* em inglês e *alumno* em espanhol. O `lang` vai
  no contêiner da página, para o leitor de tela pronunciar certo; o `<html>` continua
  `pt-BR`.
- **[2026-10-05, pedido do Otávio]** **O idioma é escolha do visitante, guardada num
  cookie, e a tradução vem em três etapas** (escolha do Otávio). **Etapa 1, feita:**
  landing, entrar, acesso, cadastro, recuperar e nova senha, o convite inteiro (as duas
  etapas, os avisos de link vencido e o "Tudo pronto") e termos e política. **Etapa 2:**
  o app do aluno, com a opção no Perfil. **Etapa 3:** o painel, com a opção em
  Configurações. **A opção de idioma só aparece numa área depois que ela estiver
  traduzida** — seletor que troca a sigla e deixa a tela em português é controle
  mentindo. _As etapas 2 e 3 entraram no mesmo dia (abaixo): hoje o produto inteiro
  fala os três idiomas._
  **Como funciona:** `?lang=` vale para a página e o `proxy.ts` grava `reps_idioma` (um
  ano) — **também na requisição em curso**, senão o layout leria o cookie antigo e a
  moldura sairia num idioma e o formulário em outro. `idiomaAtual()` decide: parâmetro,
  cookie, português. O seletor (`SeletorDeIdioma`) é feito de `<a>`, **não de `<Link>`**:
  numa navegação suave o layout não redesenha, e a moldura ficaria no idioma velho. Ele
  leva junto o resto da URL (`?proximo=` do login, `?para=` da landing).
  **Os textos são dado, não função** (`lib/i18n/autenticacao.ts`, `lib/i18n/convite.ts`):
  o dicionário atravessa do servidor para o formulário cliente, e função não atravessa;
  frase com nome usa `{nome}` e `preencher`. **Os esquemas zod são montados por chamada**
  (`esquemas(idioma)`, `camposObrigatoriosDoAluno(idioma)`), porque a mensagem de erro é
  do idioma de quem enviou, e `traduzErro` e as regras de senha recebem o idioma. O
  convite perdeu o artigo antes do nome do personal ("os treinos *da* Augusto"): o
  artigo afirma o gênero de alguém que a tela não conhece.
  **O que continua em português:** os e-mails do Supabase (confirmação e recuperação de
  senha) — o modelo é um só, configurado no painel do Supabase, e não sabe o idioma de
  quem pediu.
- **[2026-10-05, pedido do Otávio]** **Etapa 2: o app do aluno fala os três idiomas, e a
  escolha mora no Perfil** ("Idioma do app", três linhas com o nome de cada idioma escrito
  nele mesmo, link com recarga inteira — o mesmo `?lang=` → cookie da etapa 1). O cookie é
  um só: quem escolheu inglês na landing já abre o app em inglês. **O dicionário é um
  arquivo por área** (`lib/i18n/app/`: comum, treinos, execução, histórico, feed, perfil),
  com as três línguas de cada frase lado a lado. **Duas vias, uma regra:** componente de
  servidor recebe `idioma` por prop e lê `TEXTOS_DO_APP[idioma]`; componente cliente lê
  `useIdioma()`, de um `ProvedorDoIdioma` no layout do aluno que recebe **só o dicionário
  do idioma escolhido** — importar os três num componente cliente poria as três línguas no
  JavaScript de quem abre o app na academia. Pelo mesmo motivo as frases montadas
  (`rirNoIdioma`, `tendenciaNoIdioma`…) moram em `lib/i18n/app/frases.ts`, fora do
  dicionário. Server Action lê o idioma do cookie (`textosDoApp()`, `cache()` por
  requisição) e devolve a mensagem nele; esquema zod com mensagem é montado na hora.
  **Data, hora e número passam por `formatos(idioma)`** (`lib/i18n/formatos.ts`): em
  português cada formato **é** a função que já existia (o painel usa as mesmas), nos
  outros o `Intl`, sempre no fuso do produto. Hora é "18h20" em português e "18:20" nos
  outros. **O que não se traduz:** o que o personal escreveu (nome do treino, técnica,
  observação) e o nome dos exercícios do catálogo — o app não reescreve a prescrição de
  ninguém. **Componentes que o painel divide com o app** (`TelaSessaoDoHistorico`,
  `Comparacao`, `PortaoDeAceite`, `AvisoDeFalha`, `NaoEncontrado`, `BotaoSair`,
  `VideoDoExercicio`) recebem idioma ou rótulo **opcional, com português de padrão**; desde
  a etapa 3 o painel passa o dele. O portão de re-aceite do aluno ganhou o "o que mudou" em inglês e
  espanhol (`O_QUE_MUDOU_TRADUZIDO`), que **só vale para a versão em que foi escrito**:
  subiu a versão sem traduzir, o portão cai no português em vez de mostrar a frase velha.
- **[2026-10-05, pedido do Otávio]** **Etapa 3: o painel do personal fala os três
  idiomas, e a escolha mora em Configurações** ("Idioma do painel", o mesmo
  `EscolhaDeIdioma` do Perfil do aluno, que saiu de `components/aluno/` para
  `components/`). O cookie continua um só: o personal que treina a si mesmo troca num lado
  e o outro acompanha. **Mesmo desenho da etapa 2:** um arquivo por área em
  `lib/i18n/painel/` (comum, rótulos do banco, dashboard, alunos, ficha, feed, treinos,
  exercícios, agenda, configurações), `textosDoPainel()` no servidor (`cache()` por
  requisição, devolve `idioma`, `t` e `f`), `usePainel()` no cliente, com
  `ProvedorDoPainel` no layout recebendo **só o dicionário escolhido**. Consulta que
  monta texto (feed do painel, anotações) recebe `idioma`, como as do app. **Os rótulos
  dos enums** (grupo muscular, equipamento, objetivo, status, situação da sessão) moram
  em `lib/i18n/painel/rotulos.ts`: em português são os de `lib/rotulos.ts`, e o objetivo
  em inglês e espanhol é **o mesmo objeto** que o aluno escolheu no convite.
  **Uma trava segurou o painel em português até a última tela** (`PAINEL_TRADUZIDO`,
  já removida): cada parte foi publicada, e quem tinha o cookie em inglês veria um
  painel metade em cada língua. **Formatos novos em `formatos(idioma)`:** a semana da
  agenda (`formatRange`, que junta os dois meses na virada), os dias curtos da grade
  (SEG/MON/LUN, do `Intl` nas três línguas) e o dia com ano do histórico de programas.
  **O que continua em português:** o que o personal ou o aluno escreveu, o nome dos
  exercícios do catálogo (dado do banco), o sufixo "(cópia)" que `duplicar_treino` põe no
  nome dentro do SQL, e o nome de reserva de linha órfã ("Exercício removido"), que
  nasce na consulta e quase nunca aparece.
- **[2026-10-05, do teste de campo]** **O dashboard caía em inglês e espanhol** ("Couldn't
  load this"). O banco devolve o mês do gráfico de crescimento como `date`
  ("2026-09-01", `alunos_por_mes`), e `formatos().mesCurto` montava `${mes}-01` —
  "2026-09-01-01", data inválida que o `Intl` recusa com `RangeError`. Em português
  passava porque `rotuloDoMes` só lê os caracteres do mês; e a minha conferência usou
  dado de teste no formato "2026-09", não no que o banco manda. Agora o formato aceita
  os dois. **A lição:** dado de teste de rota descartável copia o formato **da
  coluna do banco**, não o do tipo TypeScript — `PontoDoMes.mes` é `string` e as duas
  formas cabem nela.
- **[2026-10-05, pedido do Otávio]** **O bloco "Precisam de atenção" saiu do
  dashboard.** A mesma fila continua em `/painel/alunos`, no ladrilho que liga o filtro
  "N+ dias", e o limiar em Configurações agora diz isso. `lerResumoDaCarteira` deixou de
  montar os alertas; `alunosQuePrecisamDeAtencao` fica em `lib/domain/atencao.ts`, sem
  uso por ora. Revê as decisões de 16/09 e 18/09, que punham o bloco logo abaixo dos
  números.
- **[2026-10-05]** **`plural` e `preencher` não se encadeiam.** `plural` já troca `{n}`,
  e `preencher` apaga toda chave que não recebe — então `preencher(plural(n, frase),
  { dias })` devolvia "1 novo em  dias": o `{dias}` sumia no primeiro passo. Frase plural
  com outra chave usa **`forma`** (escolhe a forma sem preencher) e um `preencher` só com
  todas as chaves. Entrou com a tradução da carteira e só apareceu no screenshot em
  inglês ("1 new in days"); valia para o português também. Varri os dicionários: era o
  único caso.
- **[2026-10-05]** **Duas frases do painel afirmavam o gênero do aluno** e foram
  reescritas na tradução: "volte aqui quando **ele** tiver entrado" (divisão de treino sem
  aluno) e "**está inativo**… na ficha **dele**" (programa novo de aluno pausado — que
  agora diz "o acesso de Carla está pausado", a palavra do resto do produto). E a
  exclusão de treino dizia "e **as 1 série** registrada" quando havia uma: a frase era
  montada aos pedaços, e virou duas frases inteiras.
- **[2026-10-05]** **Três coisas que a tradução achou no caminho.** *A saudação da home
  usava a hora do servidor* — UTC na Vercel —, e às 21h de Brasília dizia "Bom dia" a quem
  chegava para o treino da noite; agora é a hora do fuso do produto. *A tela de acesso
  pausado dizia "Ele ainda não cadastrou um WhatsApp"*, e a de apagar fotos "é com eles que
  ele acompanha": o artigo afirmava o gênero do personal; as frases foram reescritas sem
  ele. *`FORA_DA_TURMA`* saiu de `lib/domain/turma.ts` para o dicionário do feed, com o
  comentário que explica as três frases.
- **[2026-10-05, decisão do Otávio]** **Termos e política em inglês e espanhol são
  tradução de referência; o que vale é o português.** A página traduzida diz isso
  **antes da primeira seção**, com "Ler em português" — quem lê uma tradução jurídica
  precisa saber antes de ler, não no rodapé. O aceite continua gravando a versão do texto
  em português, e a tradução não tem versão própria. `lib/legal/en.ts` e `es.ts` seguem
  `termos.ts` e `privacidade.ts` seção por seção, com as mesmas âncoras (`#cookies`,
  `#contato-pelo-site`): **mudou o português, muda a tradução no mesmo commit.**
  A seção "Cookies" passou a declarar o cookie de idioma, e **a versão não subiu**: é
  cookie essencial (lembra uma preferência, não identifica ninguém), o mesmo caso da
  barra do painel.
- **[2026-10-05]** **Cadastro, recuperar e nova senha não tinham `h1`.** O título do
  formulário era `h2`, e desde 02/10 a moldura não tem mais título — as três telas
  ficavam sem nenhum. Achado ao conferir as telas traduzidas; o convite também ganhou
  `<main>`, que não tinha.
- **[2026-10-05, pedido do Otávio]** **O nome da aba é sempre "Reps Club".** Os títulos
  por página ("Treinos", "Alunos"…, 37 deles) saíram, em vez de ficarem declarados e
  mascarados por um modelo sem `%s`: título escrito que não aparece em lugar nenhum é
  código que mente. Página nova não declara título.
- **[2026-10-05, pedido do Otávio]** **Entrar e criar conta têm "Voltar"** para a landing
  (`VoltarAoInicio`): o aluno em `/acesso` volta para `/?para=alunos`, o resto para a
  versão do personal, e "Criar nova senha" não tem — quem está ali veio do link do
  e-mail no meio da troca. O botão de entrar da landing ficou **branco** (o branco da
  pílula de perfil), e o aviso de cookies foi para o **centro, embaixo**: no meio da tela
  ele cobriria o título e o campo da lista.
- **[2026-10-05, pedido do Otávio]** **A landing tem aviso de cookies com "Aceitar" e
  "Recusar"** (`AvisoDeCookies`), e ele diz a verdade de hoje: **só há cookies
  essenciais** (sessão do Supabase, barra do painel e a própria escolha). Os dois botões
  têm o mesmo tamanho e peso — recusar não pode dar mais trabalho que aceitar —, o aviso
  não é modal, e o link "Cookies" no rodapé apaga a escolha e o traz de volta: retirar o
  consentimento tem de ser tão fácil quanto dar. A escolha mora no cookie `reps_cookies`
  (um ano), lida por `consentimentoDe` em `lib/domain/cookies.ts`, que é neutro de
  propósito. **Regra para o futuro: ferramenta de medição de uso só entra se carregar
  atrás de `aceitouMedicao`**; sem escolha vale recusa. O aviso não sai no HTML do
  servidor (`useSyncExternalStore` com "carregando" no servidor), senão quem já escolheu
  o veria piscar a cada visita. A política ganhou a seção "Cookies" (âncora `#cookies`),
  que declara também a fila de séries no aparelho, e **a versão não subiu**: nada novo é
  coletado, só declarado o que já existia.
- **[2026-10-05, decisão do Otávio]** **A senha exige minúscula, maiúscula, número e
  símbolo, e é a mesma regra nos dois lados.** O painel do Supabase está em "Lowercase,
  uppercase letters, digits and symbols", e `lib/domain/senha.ts` passou a cobrar o
  mesmo — com a **lista de símbolos copiada da do Supabase**, não "tudo que não é letra
  nem número": "é", "ç" e espaço não contam lá, e contar aqui faria a tela aprovar o que
  o servidor recusa. As quatro telas que criam senha (cadastro do personal, convite do
  aluno com a lista que acende, nova senha e trocar senha) leem dali, então mudou tudo de
  uma vez. Isto também fecha a dívida de 17/09: a senha fraca não passa mais num POST
  direto. **Mudou lá, muda aqui** — e o inverso. Quem já tem senha mais simples continua
  entrando; a regra só vale ao criar ou trocar.
- **[2026-10-06, da análise de segurança]** **Nona vez do mesmo formato: o `id` do aluno
  se reescrevia pelo update** (migration 0046). A 0019 trancou o `insert` de `students`
  nas duas pontas; o `update` continuava conferindo só o `trainer_id`. O personal pegava
  uma linha da carteira sem nada pendurado e trocava o `id` pelo de outra conta — que
  virava aluno dele sem convite. Valia contra toda conta sem linha de aluno (outro
  personal, aluno excluído, cujas fotos de reavaliação continuam na pasta com o id
  dele). Provado antes da correção. O gatilho `students_id_nao_muda` recusa trocar o
  `id` para qualquer um — `students.id` **é** o id de `auth.users`, e nenhum fluxo o
  troca. Nove provas: três de burla (personal em linha vazia, personal em linha com
  histórico, aluno no próprio id) e seis de caminho legítimo (editar nome dos dois
  lados, pausar e reativar, meta de peso da 0034).
- **[2026-10-06, da análise de segurança]** **`/auth/confirmar` era redirecionador
  aberto.** A checagem "começa com `/` e não com `//`" deixava passar `/\site.com`, que
  o navegador lê como `https://site.com/`. Agora o link do e-mail e o login usam a
  mesma regra (`destinoSeguro`, `lib/domain/destino.ts`): só debaixo de `/painel`,
  `/app` e `/recuperar/nova-senha`, por segmento inteiro, e `\` ou caractere de
  controle derrubam o valor. **O que a análise achou e ficou para depois:** proteção
  contra senha vazada desligada (exige o plano Pro), lista de espera sem limite de
  envio, páginas sem CSP e a 0045 pendente.
  **No mesmo dia, a pedido do Otávio, as funções do painel e do app deixaram de
  aceitar o `anon`** (migration 0047). Onze funções tinham `grant ... to
  authenticated` e mais nada — mas o Postgres dá `execute` a `PUBLIC` em toda função
  nova, e o Supabase dá ao `anon`; o `grant` acrescentava, não restringia. Não vazava
  (são `security invoker`, e para o `anon` nenhuma tabela devolve linha), era superfície
  sem uso. **Função nova em `public` nasce com `revoke execute ... from public, anon`**
  antes do `grant` — a 0020, a 0023 e a 0037 já faziam assim. Abertas ao visitante, de
  propósito, só `convite_por_token` e `entrar_na_lista`. Vinte provas: onze de burla
  (o `anon` em cada função), duas das portas públicas continuando e sete de caminho
  legítimo, do personal e do aluno, com dado real. Os 7 arquivos de prova sem dono no storage
  (pastas `PROVA-DESCARTAVEL` e `bbbbbbbb-…`, de 13-14/09) foram apagados no mesmo
  dia: eram só linha em `storage.objects`, sem tamanho — nunca houve arquivo por trás,
  então liberar a trava `storage.allow_delete_query` na transação não deixa órfão.
- **[2026-10-07, pedido do Otávio]** **O aluno põe foto no perfil, e ela aparece
  para o personal.** Era a quarta coluna com a intenção escrita no schema e
  nenhuma tela preenchendo (depois de `posts.session_id`, `trainers.phone` e
  `workout_sessions.notes`). `students.avatar_url` virou `students.avatar_path`
  (migration 0048): a coluna guarda o CAMINHO do arquivo no bucket, não a URL,
  padrão de `posts.photo_path` e dos três caminhos de `assessments` — bucket
  privado só se lê por URL assinada, e o path é o que fica fixo. **Bucket próprio
  `avatares`**, não `treinos`: lá a leitura passa por `posts.photo_path` + visibilidade
  do post, aqui a foto é identidade do aluno. Limite de 2 MB (metade do `treinos`),
  JPEG/PNG/WebP. Policy de escrita: dono só escreve na própria pasta (`<student_id>/…`,
  mesma trava de `treinos`). Policy de leitura: dono, personal do dono, colega de
  turma do dono — a mesma turma do `pode_ver_post` com visibilidade pública (14/09).
  **O CAMINHO guarda o nome aleatório por versão** (`crypto.randomUUID`), não um
  nome fixo como `<id>/avatar.jpg`: a URL assinada vive uma hora, e com nome fixo
  o navegador serviria a foto velha do cache até a assinatura expirar.
  **Dois defeitos achados ao escrever a policy, e os dois na mesma política de
  leitura** (migration 0049, **pendente** — como a 0045, o MCP do Supabase deu
  timeouts repetidos no `drop policy / create policy` e a função helper
  `private.turma_do_aluno` ficou criada mas a policy ainda é a antiga):
  **(1)** `exists (select 1 from students s where s.id::text = (storage.foldername(name))[1])`
  resolveu o `name` solto como `students.name` — a tabela daquele `from` tem
  coluna `name` —, e a policy virou `storage.foldername(student.name)[1]`, que
  lê a coluna errada. Nem o personal via a foto do aluno. **(2)** Mesmo com a
  qualificação certa, o colega de turma não veria: `students_select` devolve
  ao aluno **só a própria linha**, então `exists ... from students` dentro da
  policy some para ele. O helper `private.turma_do_aluno(text)` resolve as duas:
  é `security definer`, aceita texto (nome de pasta pode ser qualquer coisa,
  `cast ... as uuid` estouraria), devolve nulo em id torto e o `trainer_id` do
  dono em id válido. **Lição:** nome de coluna que colide com a tabela do `from`
  dentro de uma policy é bomba silenciosa — o planner não avisa.
  _A 0049 foi aplicada em 09/10 por `alter policy` (abaixo)._
  **Onde a foto aparece hoje**: cabeçalho do perfil do aluno no app e o `IdentidadeDoAluno`
  da ficha do aluno no painel (`avatarUrl` chega pronta, URL assinada por `urlDoAvatar`
  em `lib/queries/avatar.ts`). Deixei de fora, por escopo: a home do aluno, a tabela
  de alunos do painel, os cartões de atividade e o pé da barra do painel — todas
  ainda com as iniciais. **Troca é imediata e sem botão "Salvar"**: `prepararFoto` encolhe
  a foto no aparelho (o mesmo do feed e da reavaliação), a prévia local aparece e
  o formulário escondido envia na hora com `requestSubmit`. **A ordem importa**: sobe
  o novo, atualiza `avatar_path`, **só depois** apaga o antigo; se o update falha, o
  upload é desfeito; se o remove falha, sobra arquivo órfão (menos ruim que ficar sem
  foto). **Remover é confirmação em folha de baixo**, pelo mesmo motivo das três fotos
  da reavaliação (15/09): tirar foto do perfil é decisão com peso.
- **[2026-10-08, do teste de campo]** **A foto do perfil nunca chegou ao servidor.** O
  envio passava por um `<form>` escondido com `requestSubmit`, e o campo de arquivo
  morava **fora** dele, sem `name`: a ação recebia o formulário vazio e respondia "Não
  conseguimos ler essa imagem" — **a mesma frase** que o aparelho usa quando não
  decodifica a foto. Dois consertos foram atrás do HEIC do iPhone (o `accept` e o
  `decode()`, que ficam: não fazem mal) antes de o bucket mostrar **zero arquivos**.
  Agora a foto reduzida vai num `FormData` direto para a ação, e o servidor responde
  "não conseguimos trocar a foto" quando nada chega. **A lição:** a mesma mensagem em
  dois lugares que falham por motivos diferentes esconde de onde vem o erro — e
  conferir o que chegou ao banco vem antes de teorizar sobre o formato do arquivo.
- **[2026-10-09, pedido do Otávio]** **A foto do aluno aparece em todo lugar que tinha
  as iniciais dele — e a do personal que treina a si mesmo, nos lugares do personal.**
  Treze círculos viraram um componente (`Avatar`, `components/avatar.tsx`, neutro: sem
  diretiva nem hook, porque o dashboard e a agenda são servidor e a tabela e o feed são
  cliente), que desenha a foto ou as mesmas iniciais de antes, cada tela com a sua roupa.
  Do lado do aluno: home, feed e post (autor e comentários) e o cartão do personal no
  perfil. Do lado do personal: canto do painel, pé da barra, Configurações, carteira,
  ficha, atividade, feed, treinos recentes do dashboard, agenda e o seletor de treinos.
  **A foto do personal é a da linha de aluno de si mesmo** (13/09): é a única conta que
  já tem foto, e um segundo upload em Configurações seriam duas fotos da mesma pessoa
  divergindo. Personal sem linha de aluno fica com as iniciais.
  **Os caminhos saem de `caminhos_dos_avatares`** (migration 0050), irmã de
  `nomes_no_feed`: recebe ids, devolve só `(id, avatar_path)` e com a **mesma regra de
  turma** da política do bucket — se discordassem, viria caminho que o bucket recusa
  assinar. `students_select` devolve ao aluno só a própria linha, e abri-lo entregaria
  peso e perfil biológico dos colegas para desenhar um círculo. `fotosDe(ids)` faz o lote
  em duas idas (a função e um `createSignedUrls`). Seis provas da 0050 (aluno pausado sai
  da turma e volta às iniciais, outro personal recebe zero, `anon` sem `execute`).
  **A 0049 entrou por `alter policy`**, que troca a expressão sem a confirmação de
  destrutivo que o `drop` pedia — vale tentar o mesmo na 0045 onde der.
  **A foto do perfil sobe com 512px, não 1600**: o maior círculo tem 80px, e com 1600px
  cada linha da carteira baixaria ~300 kB. A foto que já subiu fica como está até trocar.
  **De quebra:** no feed do painel o nome de quem **comenta** só era procurado entre os
  autores dos posts, e o colega que comentava o post de outro aparecia como "Aluno"; agora
  nome e foto saem de todos os que aparecem na tela.
- **[2026-10-09, pedido do Otávio]** **A carteira ganhou um ⋮ no fim de cada linha:
  inativar ou reativar o acesso, e excluir o aluno** (`AcoesDoAluno`). Inativar é a
  mesma `mudarAcessoDoAluno` da ficha, com a mesma confirmação; reativar não pergunta.
  A linha "Você" não tem menu, pelo mesmo motivo de a ficha esconder "Pausar acesso".
  **Excluir apaga a linha de `students`, e a cascata leva todo o resto** — programas,
  sessões, séries, posts, comentários, reavaliações, agenda e anotações —, que é o que
  a política de privacidade promete para a exclusão da conta. **Pede o primeiro nome
  digitado** (`confereNome`, sem maiúscula nem acento), conferido também na ação: é a
  única ação do painel que não se desfaz, e o menu fica a um clique da linha vizinha. O
  diálogo do aluno ativo aponta "Inativar acesso" como a alternativa que não apaga nada.
  **As fotos saem antes da linha** (migration 0051): as três pastas `<student_id>/…`
  só aceitavam delete do dono, e a exclusão deixaria fotos do corpo de alguém num
  bucket que mais ninguém lê nem apaga. A política nova deixa o personal apagar a pasta
  de um aluno **dele** (`turma_do_aluno`), o que não é poder novo — quem apaga o aluno
  inteiro pode apagar as fotos. Depois do delete a pasta não é de ninguém e a política
  não alcança mais; por isso a ordem, e por isso foto que falha cancela tudo. Quinze
  provas (outro personal e colega recusados, pasta torta, cascata vazia). **Dois
  limites:** o storage só apaga o que quem pede consegue **ler**, então foto de treino
  sem post (órfã de antes) fica; e **o login em `auth.users` fica** — apagar conta de
  autenticação pede a chave de serviço, que não mora na Vercel. Sem linha de aluno a
  pessoa cai em "sem perfil" e, enquanto o login existir, o mesmo e-mail não recebe
  convite novo; para apagar de vez, o Otávio remove em Authentication → Users.
  **O menu vai para o `<body>` por portal**, com posição fixa medida no clique: dentro
  da tabela a rolagem horizontal o cortaria na última linha, e o `@container` da página
  vira o referencial de `position: fixed`. E a célula do ⋮ alinha com flex, não com
  `text-right`: os diálogos nascem dentro dela e herdavam o alinhamento — só apareceu
  no screenshot.
- **[2026-10-09, pedido do Otávio]** **No painel do personal todo botão é preto; o
  vermelho fica para o que é alerta.** O `Button` é um só para os dois lados, então a
  troca é por escopo e não por variante nova: o layout do painel leva `data-painel`, e
  a variante `painel:` (`@custom-variant` em `globals.css`, com `:where` para ficar na
  especificidade da classe) pinta `primary` e `danger` de `ink`, com hover em
  `ink-hover` e a sombra `shadow-cta-ink`. **O app do aluno continua vermelho** — foi o
  pedido, e lá o vermelho é a marca na tela de academia. **O `danger` também ficou
  preto**, porque o pedido foi "todos os botões vermelhos": a ação destrutiva passa a
  se distinguir pelo texto e pela confirmação, não pela cor. Os botões escritos à mão
  (chips selecionados, "Agendar sessão", enviar comentário, "Novo treino", "Editar", os
  botões de texto e o "Excluir" dos menus) foram trocados um a um. **Ficaram vermelhos,
  de propósito, os indicadores:** o "hoje" do calendário, o número de "precisam de
  atenção", o último treino atrasado, o selo PERSONAL, as barras de gráfico, de volume
  e de meta, os avatares e as mensagens de erro. **Componente novo no painel com cor de
  ação usa `ink`, não `brand`.** As capturas da landing mostram o painel com botões
  vermelhos e precisam ser refeitas (regra de 01/10).
- **[2026-10-09, pedido do Otávio]** **A mono do app do aluno voltou para o lugar dela.**
  O Otávio notou "fontes diferentes": eram oito usos da JetBrains Mono fora da regra
  (rótulo, selo, cronômetro, metadado) — as iniciais do avatar no feed e no post (a mesma
  pessoa saía em Inter na home e no painel), o "(RIR 0-2)" no meio de uma frase em Inter,
  o número da série e do exercício ao lado de "60 kg" e "10 reps" em Inter, o "3/4" do
  histórico e a legenda "12/09 · 57,5 kg" do gráfico. Todos viraram Inter; número que
  precisa alinhar em coluna usa **`tabular-nums`**, que é o que a mono dava de útil ali.
  Ficam em mono os rótulos em caixa alta (o `eyebrow` e os labels de formulário), o
  `Badge`, a data dos comentários, o contador de caracteres, a barra de baixo e o
  cronômetro. **Número dentro de linha em Inter é Inter.**
- **[2026-10-09, pedido do Otávio]** **O menu de baixo do app é a pílula do protótipo
  A6 ("Treinar integrado").** Escura, flutuando 24px acima da borda, só com ícones —
  **Treinar, Progresso, Feed e Perfil, nessa ordem** (pedido do Otávio, 09/10: o
  protótipo punha o Treinar na ponta direita).
  **A aba aberta é um círculo vermelho que desliza até ela, e só ela fica vermelha** —
  o Treinar também, fora da própria tela, fica cinza como as outras. A primeira versão
  (mesmo dia) deixava o Treinar sempre vermelho e marcava a aba atual com um círculo
  branco: eram dois destaques ao mesmo tempo, e o Otávio leu o vermelho como "o que
  está aberto". **Os rótulos
  escritos saíram**, como no protótipo: o nome vai no `aria-label`, e o custo aceito é
  a leitura de relance para quem não reconhece o ícone. O haltere é desenhado deitado,
  não o `Dumbbell` inclinado do lucide. Pausado continua igual: Progresso e Feed
  apagados, Treinar e Perfil abertos. O conteúdo do app ganhou 104px de folga embaixo
  (pílula de 64 + 24 de distância + 16) para o fim da página não ficar atrás dela; a
  execução e o resumo continuam cobrindo a pílula. Sombra nova em token
  (`shadow-menu`).
- **[2026-10-09, pedido do Otávio]** **Descanso de 120 segundos em todo exercício**
  (migration 0052): o padrão do catálogo e dos exercícios próprios, **e** o descanso já
  prescrito em todo treino — mudar só o padrão deixaria os treinos montados nos 60 de
  antes, e mudar só a prescrição faria o próximo exercício acrescentado voltar aos 60. O
  padrão das três colunas e o campo do cadastro também passaram a 120. O personal
  continua mudando exercício por exercício no quadro.
- **[2026-10-09, pedido do Otávio]** **Todo exercício do catálogo ganha um vídeo de
  demonstração do YouTube**, e entra por migration (conteúdo do catálogo vem do Otávio,
  27/09). **Parte 1 (0053): 197 dos 501**, começando pelos 19 que já estavam em algum
  treino. **Como o link foi escolhido:** busca "<nome> como fazer" restrita ao YouTube e o
  primeiro vídeo de demonstração cujo título casa com o exercício, de preferência em
  português (onde não havia, inglês ou espanhol). **O vídeo foi escolhido pelo título, não
  assistido** — o YouTube não abre desta sessão (rede bloqueada) —, e o Otávio troca pelo
  painel o que não servir. A migration casa pelo **nome**, não pelo id (id gerado não se
  escreve em migration), e é idempotente. **Falta a parte 2** (304 exercícios: o resto de
  ombros, panturrilha, peito, posterior, quadríceps, trapézio e tríceps, mais 12 que a
  busca em português não achou — Rosca Waiter, Rosca com kettlebell, Barra fixa com
  pegada mista, Puxada frontal na barra guiada, Rack pull, Remada Kroc, Remada Yates,
  Remada na polia alta sentado, Coice no Smith, Elevação pélvica unilateral na máquina,
  Levantamento terra sumô com halter, Crucifixo inverso na máquina unilateral). O que
  falta se acha com `select name from exercises_catalog where video_url is null`.
- **[2026-10-09, pedido do Otávio]** **Revisão geral de segurança: um furo real, e ele
  morava na conversa entre uma policy de storage e uma coluna solta** (migration 0054).
  A leitura do bucket `treinos` libera o arquivo para quem pode ver **um** post que
  aponte para ele — e nada prendia `posts.photo_path` à pasta do autor. Um aluno criava
  (ou editava) um post dele, só para o personal, apontando para a foto de um colega, e
  passava a ler aquela foto — inclusive a que o colega publicou só para o personal.
  Provado antes (0 → 1 arquivo legível). Exigia saber o caminho, que é aleatório, mas
  ele está em toda URL assinada que o colega já viu. Agora é `check`: o caminho começa
  pelo id do dono da linha e não tem outra barra (sem `../`); o mesmo para
  `students.avatar_path`. **Décima vez do formato de sempre, com outra cara:** coluna
  que uma policy **de outra tabela** usa como chave precisa de trava na tabela dela.
  Também na 0054: a `entrar_na_lista(text)` antiga perdeu o `execute` (o `drop` segue
  na 0045) e a lista ganhou teto — acima de 60 inscrições na última hora a função
  ignora em silêncio, com a resposta de sempre. Onze provas (quatro de burla, cinco de
  caminho legítimo, a versão antiga recusando o `anon` e o teto segurando a 61ª).
  **E o site ganhou CSP, `Permissions-Policy` e HSTS** (`next.config.ts`). A CSP tranca
  script de outro domínio, iframe só de YouTube sem cookie e Vimeo (os de
  `enderecoDeEmbed`), página dentro de iframe alheio, `<object>`, `<base>` e formulário
  postando para fora; `'unsafe-inline'` fica porque o Next hidrata com script inline e
  nonce tornaria toda página dinâmica. **Domínio novo de imagem, vídeo ou API entra na
  CSP no mesmo commit** — senão a tela quebra só em produção. HSTS **sem
  `includeSubDomains`**: os subdomínios do VPS não são deste app.
  **O que a revisão conferiu e estava certo:** RLS em toda tabela, toda policy `to
  authenticated` e por relacionamento, os três buckets privados, nenhuma chave de
  serviço no código nem no git, toda Server Action com `requireTrainer()` ou
  `requireStudent()` (menos a lista, que é pública), redirecionamento só por
  `destinoSeguro`, nenhum `dangerouslySetInnerHTML`. **De propósito, não mudou:** o
  aluno ainda grava série numa sessão já concluída — é a fila do aparelho sendo
  esvaziada depois do "Concluir" (02/09). **Fica com o Otávio:** a proteção contra
  senha vazada (plano Pro), aplicar a 0045 pelo SQL Editor e apagar em Authentication
  o login de aluno excluído.
- **[2026-10-06, pedido do Otávio]** **Todo gráfico do produto segue um desenho só**
  (`GraficoDeBarras` e `CabecalhoDoGrafico`, `components/grafico-de-barras.tsx`), o da
  referência "Evolução mensal de alunos": barras em pílula com o número em cima, cinco
  marcas redondas no eixo (`escalaDoGrafico`, `lib/domain/grafico.ts`), grade clara,
  rótulos embaixo, dica escura no mouse e, no cabeçalho, o número grande com a pílula de
  variação. Vale para os quatro gráficos: crescimento da carteira e atividade diária
  (dashboard), carga por treino (app do aluno, com as miniaturas da lista) e o gráfico
  por exercício do programa (perfil do aluno no painel). **Revê duas decisões:** a linha
  do crescimento (18/09) e a linha de carga do aluno (02/09), que escalava entre o
  mínimo e o máximo. **Barra começa no zero, sempre** — cortada, a de 60 kg teria o dobro
  da de 55; a diferença pequena agora se lê pelo número em cima de cada barra e pela
  pílula "+5 kg no período". O componente **não tem diretiva nem hook**: o dashboard o
  usa como servidor (dica em CSS, zero JavaScript), o app como cliente, com cada barra
  virando botão que abre as séries do dia.
  **Pílula verde só onde subir é bom para qualquer um** (carteira e carga, o critério das
  progressões de 18/09); queda e "sem mudança" ficam neutras, e a da atividade ("em 20
  dias") não é variação — não há janela anterior guardada para comparar. **O que ficou
  diferente da referência:** a fonte continua Inter (18/09) e as cores são os tokens que
  passaram em AA; o número some de cima das barras quando elas não cabem (atividade em
  coluna estreita, mais de 8 sessões no celular) e continua na dica e na descrição; com
  pouco espaço o eixo mostra um rótulo sim, um não, decidido por container query. A
  dica fica presa à barra, logo acima do número: no topo do gráfico ela cobria o
  cabeçalho. **As capturas da landing do painel e do progresso foram refeitas** — a do
  painel ainda mostrava "Precisam de atenção", que saiu em 05/10. axe-core sem violação
  nos gráficos.
- **[2026-10-02, do teste de campo]** **Os cinco botões do painel de macrociclos não
  faziam nada no caso comum** — Criar e ativar, Ativar (dois), Arquivar e Duplicar,
  desde o redesenho de 27/09. Todos passam por `FormularioSeguro`, que cancelava o envio,
  perguntava a `seguro` se havia cartão por salvar e pedia um envio novo com
  `requestSubmit`. Sem nada por salvar, `seguro` responde **na hora**, ainda dentro do
  evento de submit — e o navegador **ignora `requestSubmit` enquanto o formulário está
  disparando o envio**. Nenhum erro, nenhum POST: o botão simplesmente não respondia.
  Com cartão por salvar funcionava, porque o pedido novo saía depois da confirmação,
  fora do evento — e foi o único caminho em que eu tinha pensado. Agora o envio original
  só é cancelado quando há o que perguntar. Reproduzido numa rota descartável antes da
  correção (1 submit, 0 POST) e conferido depois nos dois caminhos (sem alteração: POST
  direto; com alteração: "Sair sem salvar?" e POST ao descartar). **A lição:** guarda
  que chama de volta precisa ser testada no caminho em que ela **não** tem nada a
  guardar — é o mais comum e o que eu não abri no navegador.
- **[2026-10-01, pedido do Otávio]** **A landing segue o protótipo** (`Landing Page.dc.html`,
  pacote `Reps_Club_Student_Onboarding_2`): herói escuro com o seletor "Para Personais /
  Para Alunos", o painel num navegador (personal) ou três celulares (aluno), três pilares
  de demonstração só para o personal, o fechamento e o rodapé em cartões escuros, e o
  formulário de contato. **O perfil vai na URL** (`/?para=alunos`), não em estado: é o
  link que o personal cola no WhatsApp para o aluno, e o seletor é feito de links. A
  página inteira é servidor; o único pedaço cliente é o campo da lista.
- **[2026-10-01]** **As capturas da landing são do produto, não as do protótipo.** As que
  vieram no pacote mostram receita mensal, churn, ticket médio, plano, vencimento, busca
  global e modo escuro — tudo o que o produto decidiu **não** ter (18/09, 27/09). Numa
  página pública isso é anunciar o que não existe. As de `public/landing/` são as telas
  reais (painel, alunos, divisão de treino, perfil do aluno, home, execução e progresso
  do aluno) com dados de demonstração coerentes entre si, tiradas de uma rota
  descartável. **Refazer as capturas quando uma dessas telas mudar de cara.**
- **[2026-10-01]** **Três frases do protótipo foram ajustadas, e uma porque não era
  verdade.** "Acompanhe a execução **em tempo real**": o personal vê cada série que o
  aluno registra, mas ao abrir a tela — nada atualiza sozinho —, e virou "veja cada série
  que seus alunos registram". "Adesão" virou **aderência**, a palavra do resto do
  produto. E **Instagram e LinkedIn saíram do rodapé**: no protótipo são `href="#"`, e
  não há endereço para eles; voltam quando houver.
- **[2026-10-01]** **O formulário de contato grava, e ninguém lê pela API** (migration
  0040, `contatos_do_site`). No protótipo ele dizia "Recebemos seu contato" e não guardava
  nada. Insert para `anon` e `authenticated`, nenhuma policy de select, update nem delete
  — a ausência é a trava, como em `trainer_notes` —, e `check` de tamanho e formato,
  porque a porta é pública. **Quem lê é o Otávio, pelo painel do Supabase**; uma tela
  disso precisaria de papel de administrador, que não existe. Onze provas: duas de envio
  legítimo, cinco de burla (visitante e personal logado lendo, alterando, apagando) e
  quatro de lixo recusado. Campo-armadilha para robô, que responde "recebido" sem gravar.
- **[2026-10-01]** **A política de privacidade declara o formulário, e a versão não
  subiu.** Seção nova, "Se você nos escreveu pelo site", com âncora para o link do
  próprio formulário. Não subiu a versão porque não mudou nada do que se coleta **de quem
  aceitou** os documentos: quem preenche o formulário ainda não é usuário, e o aviso
  está embaixo do botão de enviar. Re-aceite cobraria dos três alunos concordância com
  algo que não é sobre eles.
- **[2026-10-01]** **Surgir ao rolar é CSS, não JavaScript** (`lp-surge`, linha do tempo
  de rolagem). No protótipo o bloco nasce invisível e um IntersectionObserver o mostra:
  sem JavaScript, ou antes da hidratação, a página tinha três buracos brancos. Aqui o
  navegador que não conhece `animation-timeline` mostra o bloco parado, e quem pediu
  menos movimento também.
- **[2026-10-01, do teste de campo]** **O perfil do aluno ganhou "Pausar acesso ao app" e
  "Reativar acesso"** (`AcessoDoAluno`, `mudarAcessoDoAluno`). A regra de 26/09 trancava
  o app pelo `students.status`, e **nenhuma tela mudava o status** — o roteiro do
  redesenho precisava que eu pausasse pelo banco, e o Otávio não achou a porta na
  plataforma. Pausar confirma antes e diz o que **não** acontece (nada é apagado);
  reativar não pergunta. O botão não aparece na linha do personal que treina a si mesmo
  (trancaria o app em que ele treina), nem para convidado.
- **[2026-10-01]** **Oitava vez do mesmo formato, e esta deixava a trava inteira de 26/09
  sem efeito** (migration 0039). `students_update` deixa o aluno escrever na própria
  linha para editar o perfil, e nada restringia a coluna `status`: o aluno pausado se
  reativava com um `update` direto. Provado antes da correção (1 linha, `ativo`). O
  gatilho `students_status_e_do_personal` recusa mudar o status a quem não é o
  `trainer_id` da linha — a forma de `students_dado_do_corpo` com o papel invertido.
  Nove provas: quatro de burla (aluno pausado se reativando, aluno ativo mudando o
  próprio status, aluno mexendo no colega, outro personal) e cinco de caminho legítimo,
  incluindo o pausado **continuando a editar o próprio nome** e a 0034 intacta.
  **Efeito colateral aceito:** sem usuário logado (SQL do MCP), o status também não muda
  — mudar status é coisa do personal, pela tela.
- **[2026-09-30, do teste de campo]** **A barra recolhida mora num cookie, não mais no
  `localStorage`.** O servidor não enxerga o `localStorage`: todo F5 chegava com a barra
  aberta e só recolhia depois da hidratação — um relance de barra larga, com o item ativo
  piscando na troca (passo 10 do roteiro do redesenho). Com o cookie
  (`reps_painel_barra_recolhida`, caminho `/painel`), o layout lê a preferência e o HTML
  já sai do jeito que o personal deixou. Isso também aposenta o `useMontado()` + troca de
  `key` da barra, registrado em 18/09. Quem recolheu antes da mudança recolhe uma vez de
  novo: a preferência antiga fica no `localStorage` e ninguém mais a lê.
- **[2026-09-28, pedido do Otávio]** **A barra lateral recolhe e expande com um clique em
  qualquer lugar livre dela**, não só na seta. Link e botão continuam fazendo o que
  fazem — o clique neles não alterna (`closest("a, button, …")`). **A seta fica**: é o
  caminho do teclado e do leitor de tela, porque um `<aside>` clicável não recebe foco
  nem se anuncia; o clique na barra é atalho de mouse, não o único jeito. O pé da barra
  virou um cartão com as iniciais, o nome e "Sua conta" (levando às configurações) e a
  saída como ícone ao lado; **recolhida, a saída continua lá**, embaixo das iniciais —
  antes a faixa de ícones mostrava só as iniciais, e sair exigia expandir primeiro. O
  indicador de desenvolvimento do Next foi para o canto direito: no esquerdo ele cobria
  exatamente esse pé.
- **[2026-09-28, pedido do Otávio]** **Configurações segue o protótipo:** o cartão
  "Perfil" em cima (iniciais, nome, e-mail e WhatsApp), com "Editar perfil" no
  cabeçalho da página, e embaixo dois cartões — **Alerta de inatividade** no lugar de
  "Plano e assinatura" (não há cobrança no modelo, 18/09) e **Segurança** com trocar
  senha e sair da conta. **O personal passa a editar o próprio nome**, que nenhuma tela
  editava: é o nome que o aluno vê no app. O **e-mail não se edita**: é o login em
  `auth.users`, e a tela mostra esse, não a cópia de `trainers.email`.
- **[2026-09-28]** **Trocar senha pede a senha atual**, conferida por
  `signInWithPassword` com o e-mail de `auth.users`. O Supabase aceitaria só a sessão,
  e o painel roda em computador de academia e notebook aberto: quem achar a sessão
  esquecida não deve conseguir trancar o dono fora da conta. A regra de força é a de
  `lib/domain/senha.ts`, e as senhas nunca voltam no estado da ação.
- **[2026-09-28]** **Do protótipo de Configurações, quatro coisas não entraram, e uma
  delas porque é falsa.** *"Nome da consultoria":* coluna nova que nenhuma tela leria.
  *2FA:* o Supabase tem, mas é um fluxo inteiro (cadastro do fator, desafio no login,
  recuperação); um interruptor que não protege nada é pior que nenhum. *"Última
  alteração há 3 meses":* o Supabase não guarda quando a senha mudou. *"Sua conta está
  protegida por criptografia de ponta a ponta":* **não é verdade** — o banco lê os
  dados, é assim que o personal vê o treino do aluno —, e tela de segurança é o último
  lugar para uma frase falsa.
- **[2026-09-26, decisão do Otávio]** **Aluno inativo perde o acesso ao app.** O dado
  histórico fica — não se apaga nada —, mas o login é limitado até ele voltar a pagar.
  Duas camadas: o **banco** tranca a escrita (migration 0036) e a **tela** explica
  (`(ativo)/layout.tsx` + `AcessoPausado`). A trava de verdade é a primeira; um POST
  direto não passa por layout nenhum.
- **[2026-09-26]** **Perfil e histórico ficam abertos, e não por esquecimento.** A
  política de privacidade publicada promete, em "Seus direitos", que "seu perfil e seu
  histórico estão todos lá, o perfil é editável" — corrigir dado errado sobre si e ver o
  que se levantou são direitos da LGPD, não itens de assinatura. Trancá-los faria do
  texto publicado uma mentira, que é o mesmo defeito de 14/09 de cabeça para baixo: lá o
  texto prometia o que a tela não fazia, aqui a tela tiraria o que o texto promete.
- **[2026-09-26]** **Route group `(ativo)`, e não um `if` em cada página.** A autorização
  mora no layout — mas não podia morar no layout **de cima**, porque `/app/perfil` e
  `/app/historico` são irmãos das rotas fechadas e continuam abertos. `(ativo)` não muda
  nenhuma URL: é uma cerca em volta do que é produto. O `requireStudent()` do layout de
  dentro não custa consulta a mais: ele é `cache()` por requisição desde o M0.
- **[2026-09-26]** **A trava do treino é só no `insert`, e isso é deliberado.** Quem for
  arquivado com um treino aberto no celular precisa conseguir fechá-lo e mandar as séries
  que ficaram na fila do aparelho — bloquear o `update` transformaria a trava em perda de
  dado **dele**, e o que se quer é que ele pare de treinar, não que perca o que levantou.
  Sem poder abrir sessão nova, isso acontece no máximo uma vez. É a única exceção à regra
  de "insert e update juntos", e ela existe porque as duas escritas fazem coisas
  diferentes aqui: uma começa, a outra encerra.
- **[2026-09-26]** **`private.aluno_ativo()` é escrita sobre `minha_turma()`**, e não com
  um `status = 'ativo'` de novo. Duas cópias da mesma condição divergem no dia em que
  "ativo" deixar de ser o único valor que vale — e aí uma policy liberaria o que a outra
  recusa, em silêncio. Mesma razão de `pode_ver_post` e `nomes_no_feed` dividirem a regra
  desde a 0020.
- **[2026-09-26]** **O personal continua comentando e curtindo o post do aluno
  arquivado.** `post_comments_insert` e `post_likes_insert` ganharam
  `aluno_ativo() or trainer_of(dono do post)`: a trava é sobre quem **é** aluno, e o
  personal não é aluno de ninguém. Sem o segundo ramo, arquivar um aluno calaria o
  personal embaixo das fotos que ele já tinha comentado.
- **[2026-09-26]** **A tela não diz "arquivado", não diz por quê, e não é beco sem
  saída.** "Arquivado" e "inativo" são palavras do painel — do lado do aluno soam como
  punição e não explicam nada; "pausado" diz o que é: interrompido e reversível. E o
  produto **não sabe** o motivo (não há cobrança no modelo de dados), então chutar "sua
  mensalidade venceu" seria inventar um fato sobre a vida de alguém. Quem sabe é o
  personal, e é para ele que o botão aponta. As duas portas que continuam abertas
  aparecem como link, porque tela que tranca sem mostrar a porta faz o usuário achar que
  perdeu tudo.
- **[2026-09-26, do screenshot de novo]** **Personal sem WhatsApp cadastrado transformava
  a tela de pausa em beco sem saída.** O `CardDoPersonal` perde o botão quando não há
  número — regra certa desde 15/09 —, mas nesta tela, cujo assunto inteiro é "fale com
  ele", perder o botão é perder a saída. A frase de apoio passa a dizer que o caminho
  existe fora do app. Segunda vez na mesma semana que o defeito aparece **no par de
  estados**, não no estado que eu fui escrever: ver os dois lado a lado é o que mostra.
- **[2026-09-26]** **O portão dos termos vem antes do portão da pausa**, porque ele está
  no layout de cima. É a ordem certa: o aluno pausado continua lendo o próprio histórico e
  o próprio perfil, e ler dado sob termos que ele não aceitou seria pior que a estranheza
  de aceitar termos de um app que está pausado. Registrado porque parece errado à primeira
  vista.
- **[2026-09-26]** **`students.status` existia em três valores e o feed nunca olhou para
  ele.** O personal arquivava um aluno — a carteira mostrava "Inativo", o dashboard parava
  de contá-lo, o alerta de inatividade o pulava — e no app dele **nada mudava**: continuava
  vendo foto, legenda e comentários de toda a turma, e continuava publicando para ela. Não
  era decisão antiga que ficou para trás; era uma pergunta que nenhuma tela e nenhuma
  policy chegaram a fazer. A política de privacidade, publicada e aceita por três pessoas,
  já dizia o contrário: "**os outros alunos do seu personal**, e apenas eles". Migration
  0035.
- **[2026-09-26]** **Filtra quem OLHA, não quem escreveu** — e a assimetria é o ponto. O
  arquivado deixa de ver a turma; os posts que ele **já publicou** continuam visíveis para
  quem já os via. Filtrar pelo autor apagaria da tela dos colegas um post que eles viram
  ontem, comentaram e curtiram: a promessa da política foi feita a eles também, e
  histórico não some porque um terceiro mudou de status. Provado nos dois sentidos —
  arquivado vê 0 posts e 0 nomes da turma, e o colega ativo continua vendo o post antigo
  dele **com o nome**.
- **[2026-09-26]** **A trava nova é função nova, e é por isso que ela não quebrou nada.**
  A tentação era pôr `status = 'ativo'` dentro de `private.my_trainer_id()`. Aquela função
  sustenta `students_update` (**no `with check`**), `trainers_select` e `exercises_select`:
  com ela devolvendo nulo, o arquivado perderia a edição do próprio perfil e deixaria de
  enxergar a linha do próprio personal — trava certa no lugar errado, estragando telas que
  funcionavam. `private.minha_turma()` é estreita e só responde "qual é a minha turma
  agora", usada por `pode_ver_post` e `nomes_no_feed`, que precisam concordar (0020).
  Consertar `pode_ver_post` consertou de graça **cinco** outros lugares que passam por ela,
  inclusive a policy de leitura do bucket `treinos` — ou seja, a foto também.
- **[2026-09-26]** **Sétima vez do mesmo formato, e a primeira em que eu criaria o furo.**
  Trancar só `posts_insert` deixaria o arquivado gravar como `personal` e virar `publico`
  por `update` na linha seguinte. Depois de 0007, 0009, 0010, 0019, 0022 e 0030, a regra
  agora é reflexo: **toda coluna que a trava lê precisa estar no `with check` dos dois.**
  Provado: publicar para a turma recusado, falar só com o personal permitido, virar público
  por update recusado, comentar e curtir post da turma recusados.
- **[2026-09-26]** **Isto NÃO subiu a versão dos documentos, e a razão importa.** A regra
  escrita em `documentos.ts` manda subir quando muda "com quem se compartilha" — e aqui
  mudou: o compartilhamento **encolheu**. Consentimento dado cobre o alcance maior; exigir
  re-aceite por uma restrição de privacidade seria um portão cobrando concordância para
  algo que protege quem concorda. Sobe a versão o que amplia; o que aperta não.
- **[2026-09-26, do screenshot]** **A frase errada não era a que eu fui corrigir.** Ao
  acrescentar o terceiro estado vazio do feed ("A turma não aparece mais"), a frase da aba
  **privada** continuou dizendo "a não ser que você escolha mostrar para a turma" — escolha
  que o compositor tinha acabado de parar de oferecer. Eu só vi porque tirei os quatro
  vazios num screenshot só, lado a lado. É a mesma lição de 17/09 com outra cara: caminho
  novo não transforma em mentira **um** estado vazio, transforma todos os que ele alcança —
  e ler o código não mostra isso, ver as telas juntas mostra.
- **[2026-09-18, decisão do Otávio]** **`students` ganhou telefone, cidade/UF, meta de
  peso e perfil biológico** (migration 0034), os quatro informados **pelo aluno**. O
  perfil biológico (natural / reposição / hormonizado) é **dado de saúde sensível pela
  LGPD**: guardar isso obriga a declarar, então a política de privacidade e os termos
  passam a descrever os quatro campos, `VERSAO_DOS_DOCUMENTOS` foi para `2026-09-18` e
  todo mundo passa pelo portão de re-aceite. **Não existe valor `nao_informado` no enum**
  — "não informado" é a ausência do dado, e é isso que `null` quer dizer; um quarto valor
  faria o banco guardar uma afirmação onde só há silêncio, e as duas coisas se contariam
  separado no dia em que alguém somar.
- **[2026-09-18]** **`students_update` sempre deixou o personal escrever na linha do
  aluno, e isso passou a importar.** O ramo `trainer_id = auth.uid()` existe desde a 0001
  e é o que permite arquivar e reativar; já valia para peso e altura e ninguém tinha
  reparado. Com o perfil biológico a consequência muda de tamanho: um personal registrando
  sozinho que alguém faz reposição hormonal é **uma suposição sobre o corpo de outra
  pessoa gravada como fato**. O gatilho `students_dado_do_corpo` recusa a mudança de
  `biological_profile` e de `weight_goal_kg` quando quem escreve não é o dono da linha —
  e o personal continua editando o resto. É a mesma regra de
  `student_measurements_insert` ("o número tem que vir de quem mediu") e o **terceiro
  gatilho pelo mesmo motivo de sempre**: o `using` do RLS vê a linha antiga e o
  `with check` a nova, e nenhum dos dois diz "esta coluna não pode **mudar** a não ser
  que…". Provado com nove casos, dois deles de burla direta — o personal tentando escrever
  cada uma das duas colunas, recusado com 42501.
- **[2026-09-18]** **A barra da meta de peso mede do peso inicial até a meta, não do
  zero.** "75 de 70 kg" não é 107% de nada: o que importa é quanto do caminho combinado já
  foi andado, e o caminho começa onde a pessoa estava. O inicial sai da **reavaliação mais
  antiga** que trouxe peso — e sem consulta nova, porque a lista já está na tela —, com o
  peso de cadastro como reserva. Quem anda para o lado errado fica em 0 e quem passou da
  meta fica em 1: barra negativa não existe, e barra cheia é a resposta certa para
  "chegou". **E não é pintada de verde nem de vermelho**, pela mesma razão da variação da
  medida (15/09): perder dois quilos é vitória para um objetivo e prejuízo para outro.
- **[2026-09-18]** **Os quatro indicadores da carteira não são de cobrança, e o quarto
  mudou de pergunta.** O protótipo mostra "Renovações · vencendo nos próximos 7 dias" e
  "24 de 40 vagas do plano"; não há plano, preço nem pagamento no modelo, e o "40" seria
  inventado — número falso no lugar mais visível da tela é o oposto do que um indicador
  serve. No lugar entra **quem precisa de atenção**, com o limiar que o personal
  configurou, e é o único dos quatro que vira link, porque é o único que é fila de
  trabalho. `novosNoMes` é contado **no servidor**: é dia de calendário no fuso do produto,
  e a tabela é componente cliente — a mesma razão de `dias_sem_treinar`.
- **[2026-09-18]** **Ordenação de tabela: o que não tem valor vai para o fim nas duas
  direções, e o primeiro clique entra pela ordem mais útil da coluna.** "Nunca treinou" e
  "sem aderência" não são zero nem infinito, são a ausência do número; jogá-los no topo do
  crescente abriria a tabela com quem não dá para avaliar. E em "última sessão" e
  "aderência" o primeiro clique desce, não sobe: quem interessa é o extremo ruim — quem
  está sumido há mais tempo e quem está treinando menos. `localeCompare` com `pt-BR` no
  nome, senão "Ângela" cai depois de "Zeca".
- **[2026-09-18]** **Botão que manda para outra tela precisa que a outra tela saiba
  disso.** "Agendar sessão" na ficha do aluno leva a `/painel/agenda?aluno=<id>` — e a
  agenda não lia esse parâmetro. Seria a quarta vez do mesmo defeito ("promessa de tela
  sem tela"), só que em silêncio: o link funcionaria, abriria a agenda, e o personal
  escolheria o aluno de novo num seletor de trinta nomes. Agora a página confere o id
  **contra a carteira que o RLS devolveu** e abre o diálogo já preenchido; id torto ou de
  estranho não pré-seleciona ninguém e não vira erro — uma URL errada não deve explodir na
  cara de quem só clicou num botão.
- **[2026-09-18]** **`telefoneDoPersonal` virou `telefoneOpcional` no dia em que o aluno
  ganhou telefone.** O nome antigo empurraria a segunda tela a escrever a própria cópia da
  regra — que é exatamente como as iniciais do nome viraram quatro. O esquema é um só, e
  a coluna nova nasceu com `check` no banco (`^[0-9]{10,15}$`), que `trainers.phone` nunca
  teve: lá a regra vive só no zod desde 2026-08-23.
- **[2026-09-18]** **Os três gráficos do dashboard agregam no banco, não em memória**
  (migration 0033: `alunos_por_mes`, `sessoes_por_dia`, `progressoes_da_carteira`). O
  motivo não é desempenho: é que o **corte de página do PostgREST é silencioso**, e as
  progressões varrem `session_sets` da carteira inteira. Uma página perdida faria a barra
  desenhar menos treino do que aconteceu — número errado com cara de certo, sem erro
  nenhum aparecer. As três são `security invoker` e **nenhuma recebe id de personal**,
  como `sessoes_na_semana`: quem define "a carteira" é o RLS, e um id vindo do cliente
  seria uma segunda fonte de verdade sobre de quem é o dado. Onze provas no banco — cinco
  de burla (outro personal e o aluno em cada função) e seis de caminho legítimo, três
  delas com dado sintético dentro de transação desfeita.
- **[2026-09-18]** **Progressão é comparação de par `(aluno, exercício)`, ordenada por
  percentual.** Em quilos, o agachamento ganharia de toda rosca direta todo mês e o "top
  10" viraria um ranking de exercício pesado em vez de um de evolução. A carga de cada
  sessão é a **série mais pesada** — o mesmo critério do recorde pessoal (decisão do
  Otávio, 02/09) —, porque duas contas para "quanto ele evoluiu" fariam o painel discordar
  da tela que o aluno vê. Quatro exclusões, cada uma com motivo: série pulada e carga nula
  (peso corporal não tem carga para comparar), par com uma sessão só (não há de onde para
  onde), carga inicial zero (seria aumento infinito) e **quem caiu** — uma lista chamada
  "as maiores progressões" que mostra quedas quando faltam dez mente pelo título, e o
  vazio diz a verdade melhor. **Agrupa por `(exercise_source, exercise_id)`**, nunca por
  `workout_exercise_id`: provado com uma segunda prescrição do mesmo exercício em outro
  programa, que virou **uma** linha de três sessões e não duas de uma.
- **[2026-09-18]** **O crescimento da carteira é o acumulado ao fim de cada mês, e o eixo
  começa no zero.** Duas decisões opostas à do gráfico do aluno, e as duas pela mesma
  razão: a pergunta é outra. "Novos alunos por mês" desenharia uma queda em abril só
  porque ninguém entrou, quando ninguém saiu; e cortar o eixo entre o mínimo e o máximo —
  que no gráfico de carga é justamente o que torna a evolução visível — aqui
  transformaria 12 alunos virando 13 numa escalada. **Contagem se desenha a partir do
  zero.** O mês vazio entra por `generate_series` e repete o total anterior, senão o eixo
  pula de janeiro para março e a inclinação da linha mente.
- **[2026-09-18, revisto em 2026-09-27]** **Os gráficos ficam abaixo do que é decisão de
  hoje, ao contrário do protótipo, que os põe no topo.** _Com o layout de duas colunas
  (27/09) isto encolheu para o mínimo: os gráficos voltaram para a coluna da esquerda,
  como no protótipo, e só o alerta "Precisam de atenção" fica entre eles e os números —
  sem ninguém parado ele não desenha nada e os gráficos sobem. O resto do raciocínio
  abaixo continua valendo._ É a aplicação direta da lição de 16/09: o dashboard
  responde "o que mudou hoje" — quem parou, o que aconteceu, quem está devendo reavaliação
  —, e foi por empurrar isso para fora da dobra que a lista de alunos saiu daqui. Tendência
  é a camada seguinte: útil, e nunca urgente.
- **[2026-09-18]** **Gráfico de leitura não vira componente cliente por causa de uma
  dica de mouse.** Os três são servidor, sem uma linha de JavaScript no navegador; o que o
  ponteiro revela é `group-hover` do CSS. O painel abre em toda navegação, e hidratar três
  gráficos em toda visita seria peso por um recurso que o teclado não usa. Por isso **o
  que o mouse revela nunca é a única via para o número**: cada bloco imprime em texto o
  que desenha, e o SVG leva a frase inteira no `aria-label` ("6 treinos concluídos em 3
  dos últimos 30 dias; o dia mais cheio foi qua, 09/09, com 3"). axe-core sem violação
  nem incompleto.
- **[2026-09-18]** **Rótulo de eixo se posiciona na fração do item que nomeia, não por
  `justify-between`.** Com trinta barras e sete rótulos, espaçar por igual põe "09/09"
  debaixo de outra barra — e um eixo que aponta para o dia errado é pior que não ter
  eixo. A conta muda com a forma: a barra ocupa uma faixa e o rótulo vai no meio dela
  (`(i + 0,5) / n`); o ponto da linha é uma coordenada e o rótulo vai em cima dele
  (`i / (n - 1)`). Achado olhando o screenshot, não lendo o código.
- **[2026-09-18]** **O toco do dia sem treino não é dado, é a marca de que existe um dia
  ali.** Ele fica em `border-strong`, que não alcança os 3:1 da WCAG para objeto gráfico —
  e não precisa: quem carrega informação é a barra, em `brand` sobre `surface` (5,38). O
  que diz "ninguém treinou" é o buraco entre as barras e a frase acima delas, não o tom do
  toco.
- **[2026-09-18]** **A navegação do painel é lateral e colapsável, e a barra do topo
  saiu.** Não é preferência de gosto: as duas navegam as mesmas dez páginas, e a barra
  horizontal dava ao painel a silhueta de um *site* onde o protótipo desenha uma
  *ferramenta* — é a diferença de acabamento que mais salta ao comparar, e a única grande
  que **não depende de dado novo nenhum**. A preferência de recolher mora no aparelho
  (`reps:painel:sidebar-colapsada`), lida no inicializador do `useState` com o padrão
  `useMontado()` + troca de `key`: ler no render de hidratação daria HTML diferente do
  servidor, e ler em efeito é `setState` em efeito, que o lint recusa.
  **Quatro detalhes que só aparecem depois de medir no navegador:**
  (1) o marcador de 3px do item ativo é **fora do fluxo** (`absolute`) — em fila, ele
  empurrava o ícone 3px para fora do centro da faixa de 68px, e o desalinhamento é
  visível justamente no estado em que só o ícone identifica a página;
  (2) `LayoutGrid` e `LayoutDashboard` desenham **a mesma grade de quatro quadrados**, e
  na faixa recolhida não há rótulo para desempatar — "Exercícios" virou `Library`;
  (3) o item ativo é a **rota mais específica** que casa, senão "Painel" ficaria aceso em
  toda tela, porque toda rota do painel começa por `/painel`;
  (4) o marcador é retângulo em `brand`, não a cor do texto: cor sozinha não é sinal para
  quem não distingue vermelho. Conferido no navegador: 236/68px, preferência sobrevivendo
  ao recarregar, foco percorrendo os dez itens, **axe-core sem violação nem incompleto**.
- **[2026-09-18]** **Terceiro par de iniciais, e o comentário que previa isso estava
  escrito no arquivo certo.** O pé da sidebar recolhida mostra as iniciais do personal, e
  eu escrevi uma quarta cópia da mesma regra dentro do componente — `lib/domain/nome.ts`
  já dizia, em comentário, "o dia em que um componente cliente precisar das mesmas
  iniciais ele importa daqui". A lição não é "reusar função": é que **comentário que
  descreve um uso futuro só serve se alguém for ler o arquivo** — e quem escreve a tela
  nova não vai. O que faz a regra ser uma só é ela estar no lugar óbvio com o nome óbvio.
- **[2026-09-18]** **Três coisas da sidebar do protótipo não foram construídas, e nenhuma
  por falta de tempo.** *Busca global:* não existe busca que atravesse alunos, treinos e
  exercícios, e um campo que abre e não acha nada é pior que campo nenhum. *Card "Plano
  Pro · 24/40 alunos":* pressupõe que o Reps Club cobra do personal — não há plano, preço
  nem pagamento em lugar nenhum do modelo de dados, e o número "40" seria inventado.
  *Alternador de tema:* os tokens `dark-*` existem para a tela de execução do treino, no
  celular, na academia; modo escuro do painel é revisar cada um dos componentes, não uma
  classe no `<html>`. Registrado aqui para não voltar como "faltou".
- **[2026-09-18, decisão do Otávio]** **A fonte da interface é Inter.** O doc 04 pedia
  Archivo e deixava a escolha em aberto ("decida com o Otávio"); a Inter já estava no ar
  desde o M0, sem decisão registrada. Agora está: **Inter**, e Archivo sai do escopo.
  **O custo, medido e aceito:** a Inter é uma família de UI deliberadamente neutra e a
  Archivo é uma grotesca com personalidade — a 800/26px com `-0.02em`, que é o título de
  toda tela, a diferença entre as duas é o maior fator isolado de "as telas não parecem o
  protótipo". Não é defeito: é a escolha.
- **[2026-09-18, corrigido em 2026-09-27]** **Os protótipos `.dc.html` renderizam, sim —
  só não do jeito óbvio.** São apps React que buscam `react@18.3.1`, `react-dom@18.3.1` e
  `@babel/standalone@7.29.0` do unpkg, que a política de rede bloqueia. O registro do npm
  **não** é bloqueado: `npm pack` dos três pacotes numa pasta de rascunho e um
  `page.route("**/unpkg.com/**")` do Playwright servindo os arquivos locais fazem o
  protótipo abrir inteiro no Chromium, com fonte e tudo. O que estava registrado aqui ("não
  renderizam, e nunca renderizaram") valeu por um mês de conferências feitas só pelos
  markdown — **e foi por isso que o acabamento derrapou**: a estrutura batia porque os docs
  descrevem estrutura, e o acabamento só a imagem mostra. Desde 27/09, comparar é
  screenshot lado a lado, medido no código do protótipo.
- **[2026-09-18]** **A paleta divergiu do protótipo em exatamente cinco cores, e as cinco
  do protótipo reprovam em AA.** Medido: cinza secundário `#9a9a95` sobre branco = 2,83;
  terciário `#84847f` = 3,76; branco sobre o vermelho `#ff2a2a` = 3,74; verde `#1f9d57`
  sobre canvas = 3,17; âmbar `#d4a331` = 2,10. Os meus equivalentes dão 5,77 / 5,36 /
  5,38 / 4,55 / 4,74. **O protótipo nunca passou por auditoria de contraste**; o M4-04
  passou, e foi de 17 violações a zero escurecendo justamente estas cinco. O resto da
  paleta é idêntico byte a byte (`#0a0a0a`, `#54544f`, `#fafafa`, `#e8e8e3`, `#232323`,
  `#3a3a3a`, `#f4f4f2`, `#e7e7e2`), e raios (14/12/16) e escala tipográfica também batem.
  **A diferença não é desleixo, é uma troca** — e reverter é decisão de produto que custa
  a conformidade.
- **[2026-09-17]** **Sexta vez do mesmo formato — e a primeira em que nenhuma policy
  está errada sozinha** (migration 0030). `workout_sessions_delete` exige
  `finished_at is null`, e é essa a trava de "sessão concluída não se apaga" (02/09).
  Só que `workout_sessions_update` **não guarda `finished_at`**: o aluno zera a coluna,
  a sessão volta a "em andamento" e o delete passa. Provado no banco: recusa no primeiro
  delete, `update ... set finished_at = null` afetando 1 linha, segundo delete afetando 1
  linha, e uma sessão com 12 séries desaparecida. Não vaza dado — o aluno apaga o
  **próprio** histórico —, mas **mente para quem depende dele**: o personal abre a ficha
  e o treino ruim não está lá, sem rastro. **A lição nova:** as duas policies estão
  certas isoladamente, e o furo mora na conversa entre elas. Ao ler uma trava que depende
  de uma coluna, procurar **quem mais escreve naquela coluna**.
- **[2026-09-17]** **Congelar exige gatilho, não policy — de novo.** É a mesma razão de
  `assessments_imutavel`: o `using` do RLS enxerga a linha antiga e o `with check` a
  nova, mas nenhum consegue dizer "o valor novo não pode ser nulo **se** o antigo não
  era". Quem compara as duas é o gatilho. `workout_sessions_imutavel` congela o que é
  fato da execução e o personal lê como verdade — começo, fim, duração, treino, aluno —
  e **deixa `notes` livre**, pela mesma divisão da 0026: a observação é a voz do aluno
  sobre o próprio treino e não reescreve nenhum número que o personal usou para decidir.
- **[2026-09-17]** **`workout_sessions.notes` existia desde a 0001 e nunca recebeu uma
  linha** — terceira coluna com a intenção escrita no schema e nenhuma tela preenchendo,
  depois de `posts.session_id` e `trainers.phone`. O menu ⋮ da execução (doc 05 §5), que
  o handoff pedia e nunca existiu, passa a preenchê-la. O valor é de produto: o personal
  vê a carga cair de 60 para 40 e **não tem como saber** se foi lesão, sono ruim ou
  preguiça — e o produto inteiro existe para ele saber o que o aluno de fato fez. A
  observação é lida na **mesma tela** que os dois lados compartilham
  (`TelaSessaoDoHistorico`), com rótulo neutro: "sua observação" soaria errado para o
  personal, "observação do aluno" para o aluno.
- **[2026-09-17, decisão do Otávio]** **O personal também aceita os termos** — e o
  caminho não existia. `private.handle_new_user` gravava `term_acceptances` a partir de
  `termos_versao`, mas **dentro do ramo do aluno**, e o ramo do personal dá `return new`
  antes de chegar lá: nenhum personal jamais teve linha de aceite, embora os termos falem
  dele em cada seção. Não era policy — `term_acceptances_insert` sempre foi
  `user_id = auth.uid()`, neutro de papel. O bloco subiu para **antes** dos ramos
  (migration 0032): um lugar só, senão o papel que ficasse para trás seria descoberto por
  auditoria, não por erro de tela. O portão de re-aceite entrou no layout do painel, pelo
  mesmo motivo que está no do app: é o único lugar por onde toda tela passa.
- **[2026-09-17]** **O aceite é por `user_id`, e é isso que faz o personal que treina a
  si mesmo aceitar uma vez só.** `students.id = trainers.id = auth.users.id` na conta do
  Otávio, então o aceite que ele deu pelo app do aluno **já vale** para o painel — ele não
  vê dois portões. Não foi projetado, caiu de graça de a tabela apontar para `auth.users`
  em vez de para `students`; fica registrado porque o dia em que alguém "arrumar" a chave
  para apontar ao papel, isso quebra.
- **[2026-09-17]** **Texto com efeito jurídico não se copia entre telas.** O checkbox de
  aceite eram quarenta linhas dentro do onboarding do aluno; virou
  `components/aceite-dos-termos.tsx` antes de o cadastro do personal precisar dele. Duas
  cópias de uma frase que vincula juridicamente divergem na primeira revisão, e a
  diferença aparece numa auditoria, não numa tela quebrada. Mesmo motivo de
  `O_QUE_MUDOU` e `O_QUE_NAO_MUDA` serem **um objeto por papel** e não duas constantes
  soltas: a mudança é a mesma, a leitura é de lados opostos — para o aluno é "guardam
  algo sobre mim", para o personal é "o que eu escrevo fica registrado".
- **[2026-09-17]** **Escrita de aceite em `lib/legal/aceite.ts`, autorização em cada
  lado.** Precedente de `lib/feed/escrita.ts`: `registrarAceite(userId)` é uma só, e
  `app/(aluno)/acoes-de-aceite.ts` e `app/(personal)/acoes-de-aceite.ts` fazem
  `requireStudent()` / `requireTrainer()` antes de chamá-la. Dois arquivos `"use server"`
  e não uma função a mais no do aluno: módulo `"use server"` é fronteira de rede, e a
  autorização de cada lado mora no lado dele.

- **[2026-09-17]** **Num conjunto de caminhos que chegam ao mesmo lugar, a força real é a
  do mais frouxo.** Existiam **três** regras de senha: o cadastro do aluno exigia 8
  caracteres, uma letra e um número; o do personal e a **troca de senha** exigiam só o
  comprimento. Quem tinha senha forte podia trocá-la por "12345678" pela tela de verdade
  — e ninguém olha a tela de recuperação quando pensa em "força de senha". Uma regra só,
  em `lib/domain/senha.ts`, usada pelas três Server Actions, pelos dois textos de apoio e
  pelo medidor do onboarding. **O `SENHA_MINIMA = 8` também estava em duas cópias**, uma
  por arquivo de ação, e o comentário do onboarding já dizia (sobre os campos do perfil)
  que "duas cópias divergiriam": divergiram, só não era o perfil.
  **O que isto não resolve, e continua na dívida técnica:** a senha fraca ainda passa num
  POST direto à API do Supabase, que não conhece estas regras. Fechar aquilo é
  configuração no painel do Supabase, e a proteção contra senha vazada exige o plano Pro.

- **[2026-09-17, decisão do Otávio]** **O aluno NÃO troca o exercício prescrito.** Com a
  máquina ocupada ele **pula** ou **espera** — e só. O "trocar exercício" do doc 05 §5
  está descartado, não adiado: **não construir, e não "consertar" depois achando que
  faltou.** Quem monta o treino é o personal, e um exercício substituído pelo aluno faria
  o histórico dizer que ele fez o que foi prescrito quando fez outra coisa. O banco já
  concordava: `private.serie_no_treino_da_sessao` (migration 0009) recusa série apontando
  para fora do treino da sessão. As outras três ações do doc entraram no menu.
  **O caminho do "pulou" já existe e está certo:** "Pular exercício" grava as séries que
  faltam como `skipped` — não as some, senão o exercício voltaria como pendente e a barra
  de progresso nunca fecharia —, elas não contam para referência nem para recorde, e a
  tela de sessão mostra **"Série pulada"** como estado próprio, diferente de "Não
  registrada". O personal enxerga a diferença entre abandonar e não chegar lá; o **porquê**
  vai na observação do treino, que agora existe.
- **[2026-09-17]** **`BottomSheet` é componente à parte do `Dialog`, e a diferença não é
  de estilo.** O diálogo do painel é uma caixa centrada num desktop; a folha da execução
  encosta na borda de baixo, respeita a área segura do aparelho e se apoia no polegar —
  e roda no tema escuro, então reaproveitar o `Dialog` exigiria condicionar cada cor dele
  por uma prop. Os dois são `<dialog>` nativo pelo mesmo motivo: foco preso, Esc e o
  resto da página inerte saem de graça.
- **[2026-09-17, do teste de campo]** **Funcionalidade nova transforma em mentira um
  estado vazio que estava certo.** O card "está sem programa — e sem treino no app" foi
  escrito quando "sem programa ativo" e "sem programa nenhum" eram a mesma coisa.
  Duplicar criou um terceiro estado — tem programa, nenhum ativo — e aí, logo depois de
  copiar um programa para um aluno, a primeira coisa da seção dele **afirmava o oposto**
  e oferecia "Criar programa", refazer à mão o que estava pronto duas linhas abaixo. A
  etiqueta "Arquivado" estava lá, no DOM e acima da dobra; ninguém olhava para ela.
  Agora, com arquivado na lista, o texto diz "não tem nenhum programa **ativo** — ative um
  dos que estão logo abaixo" e o botão some. **Ao acrescentar um caminho que cria dado,
  reler os estados vazios que aquele dado agora preenche.**
- **[2026-09-17]** **Duplicar programa é uma transação só, e a cópia nasce arquivada.**
  Copiar um macrotreino é 1 `mesocycles` + N `workouts` + M `workout_exercises`
  (`duplicar_macrotreino`, migration 0029). Em passos soltos pela Server Action, uma
  falha no meio deixa um programa que **existe e parece real** — aparece na lista, abre,
  e tem dois dos cinco treinos; o personal ativa, e o aluno vai à academia sem o treino
  de quinta. Mesma decisão de `ativar_macrotreino` e de `enviar_reavaliacao`.
  **`security invoker`**, como a 0012: leitura e escrita passam pelo RLS de quem chamou,
  e a função não alarga o acesso de ninguém. Três coisas **não** se copiam, e cada uma
  por um motivo: `started_at` (a semana da rotação sai dele, então herdar faria a cópia
  nascer na semana 5 de 8), `trainer_id` (a cópia é de quem copiou) e o histórico de
  execução — `workout_sessions` é o que o aluno levantou, e trazê-lo junto daria ao aluno
  novo um passado que não é dele e ao personal um recorde inventado.
- **[2026-09-17]** **Duplicar macrotreino É o "atribuir a um ou vários alunos" do doc 06
  §5** — dar um programa a outro aluno é copiá-lo para ele, e duas telas para a mesma
  operação seriam duas. Um aluno por vez, e não uma lista de caixinhas: cada cópia nasce
  arquivada e quase sempre leva um ajuste antes de ativar, então "vários de uma vez" só
  pareceria mais rápido — a segunda metade do trabalho continuaria uma a uma. O botão
  aparece **também no programa arquivado**, que é justamente o modelo que o personal
  guardou para reusar: escondê-lo lá tiraria o caso mais comum.
- **[2026-09-17]** **A letra do treino tem duas implementações da mesma regra, e isso é
  deliberado.** `proximaLetraLivre` (`lib/domain/treino.ts`) sugere a letra no campo do
  editor; o SQL de `duplicar_treino` a atribui dentro da transação da cópia. São
  trabalhos diferentes — sugestão que o personal sobrescreve digitando, contra atribuição
  que precisa acontecer junto com o insert. Se discordarem, o pior é o campo vir com uma
  letra diferente da que a cópia escolheria; ninguém fica sem treino. É o oposto de
  `nomes_no_feed`, onde duas regras discordando faziam aparecer post sem nome — lá a
  duplicata era proibida, aqui é barata.
- **[2026-09-17]** **`no_data_found` em PL/pgSQL é `P0002`, não o `02000` do padrão SQL.**
  Duas provas da 0029 "falharam" por expectativa minha errada, não por defeito: as burlas
  recusaram certo. O código é o mesmo que `ativar_macrotreino` levanta desde a 0012.
- **[2026-09-17]** **Reordenar exercício é por setas ↑↓, não por arraste** — o doc 06 §5
  pede arraste e o editor entrega o mesmo resultado com dois botões. Divergência
  consciente: arraste exige biblioteca ou muito código próprio, e é pior para teclado e
  para leitor de tela num painel que já passou por auditoria de acessibilidade. O que o
  doc quer é reordenar; o gesto é meio.
- **[2026-09-17]** **A anotação do personal é tabela própria porque `students` é
  legível pelo aluno.** `students_select` devolve a ele a própria linha inteira, então
  uma coluna `observacoes` ali seria lida pelo app do aluno na primeira consulta — e a
  anotação profissional de quem treina alguém deixa de ser escrita com honestidade no
  segundo em que o avaliado lê. `trainer_notes` (migration 0028) não tem policy de select
  para o aluno: com RLS ligado, **a ausência é a trava**, como em `term_acceptances`.
  O nome diz de quem é a caneta — ao lado de `student_measurements` (medidas *do* aluno,
  escritas *pelo* aluno), um `student_notes` leria como anotação do aluno. Provado com 13
  casos: seis de burla (o aluno lendo, escrevendo e apagando; outro personal lendo,
  escrevendo e editando) e sete de caminho legítimo.
- **[2026-09-17]** **Apagar e editar são permitidos aqui, ao contrário de sessão e de
  reavaliação.** Lá o registro fechado é histórico de que **outra pessoa** depende: o
  aluno perde a evolução, o personal perde a comparação. Aqui ninguém mais lê e nenhum
  número do produto sai da anotação, então travar só obrigaria a esvaziar o texto para
  fingir que sumiu. A regra não é "registro não se apaga", é "não se apaga o que o outro
  já leu".
- **[2026-09-17]** **O cadeado na tela é parte da funcionalidade, não enfeite.** Um campo
  de texto numa ficha não diz a quem pertence, e o personal só escreve "não confio na
  execução dele no agachamento" se souber que o aluno não lê. Quem garante é o RLS; quem
  faz ele **confiar** é a linha "só você vê" no cabeçalho e a dica embaixo do campo. Sem
  elas o campo existe e vira lugar de elogio.
- **[2026-09-17]** **Guardar dado sobre alguém obriga a dizer que ele existe — e a regra
  de quando subir a versão já estava escrita.** `documentos.ts` diz: "mudar o que se
  coleta, com quem se compartilha ou por quanto tempo se guarda" sobe a data. A anotação
  muda o que se coleta, então `VERSAO_DOS_DOCUMENTOS` foi para `2026-09-17` e **todo aluno
  passa pelo portão de re-aceite na próxima visita**. Subir agora, com o piloto começando,
  custa quase nada; subir com trinta alunos custa trinta portões. A política declara a
  anotação em quatro lugares — o que se coleta, quem vê, o que a exclusão leva e os
  direitos —, e diz a verdade inteira: o aluno não vê pela tela, mas pode pedir o que está
  escrito. É o par da decisão de 14/09 (texto legal é contrato com a tela), agora no
  sentido inverso: **tela que coleta sem o texto declarar é o mesmo defeito de cabeça
  para baixo.**
- **[2026-09-17]** **Nem typecheck nem lint pegam `server-only` importado por componente
  cliente; só o `build`.** `LIMITE_DAS_OBSERVACOES` nasceu em `lib/queries/observacoes.ts`
  por ser o `limit()` daquela consulta, e a tela que mostra "as 50 mais recentes" é
  cliente. Terceira vez que o mesmo formato aparece, depois de `PERIODOS` e de
  `iniciaisDe`. **Dado de tela mora em `lib/domain/`, mesmo quando "pertence" à consulta.**
- **[2026-09-16]** **O dashboard responde "o que mudou hoje"; a carteira tem endereço
  próprio.** A lista de alunos saiu de `/painel` para `/painel/alunos` (doc 06 §3), com
  tabela, busca e filtro por status. Não é organização: enquanto a lista morava no
  dashboard, ela empurrava tudo abaixo dela para fora da dobra **a cada aluno novo** — o
  bloco mais útil da tela sumindo à medida que o produto dá certo. No lugar dela entraram
  os dois pedaços que o doc 06 §2 pedia desde o começo e nunca foram feitos: o quarto
  indicador (**reavaliações pendentes**, o único que vira link, porque é o único que é
  fila de trabalho) e **atividade recente**. O menu tinha nove `<Link>` iguais escritos à
  mão, e foi assim que "Alunos" continuou apontando para `/painel`; virou lista.
  **O que o doc 06 pede aqui e não foi feito:** o "assistente de novo aluno". O aluno
  preenche o próprio perfil no onboarding e o personal não monta treino antes do
  cadastro (decisão de 13/09), então o assistente seria o diálogo de convite com mais
  passos.
- **[2026-09-16]** **Busca e filtro da carteira rodam na tela, não no banco** — e é por
  isso que a conta de "há quantos dias" **não** roda junto. A lista inteira já veio para
  montar a tabela, e um `ilike` por tecla digitada seria uma ida ao banco para reduzir o
  que já está na memória (`filtrarAlunos`, `lib/domain/carteira.ts`). Mas dia de
  calendário é outra coisa: `diasSemTreinar` conta no fuso do produto, e a tabela é
  componente cliente — contar ali usaria o fuso e o relógio do aparelho, daria um número
  diferente do bloco "precisam de atenção" na tela ao lado, e ainda arriscaria divergir
  entre o render do servidor e o da hidratação. O servidor manda o número; a tela só
  conjuga a frase.
- **[2026-09-16]** **A linha da tabela é clicável pelo `::after` do link do nome**, não
  por `onClick` no `<tr>`. `<tr onClick>` daria o clique e mais nada: sem foco pelo
  teclado, sem menu de contexto, sem abrir em outra aba. E `<table>` de verdade, não
  grade de `<div>`: o cabeçalho de coluna é o que dá nome a cada célula para quem usa
  leitor de tela, e numa grade "72%" seria lido sem dizer 72% de quê.
- **[2026-09-15]** **A agenda é o registro de quem veio, não um convite.** O personal marca
  a sessão e depois marca o que aconteceu (`realizada`, `faltou`, `cancelada`); o aluno
  **lê** a própria e não escreve nada — marcar a própria presença é assinar a própria
  chamada. Quem combina horário são duas pessoas conversando, e transformar isso em fluxo
  de aceite dentro do app criaria um estado ("pendente") capaz de discordar do que já foi
  combinado no WhatsApp. A tela do personal promete que o aluno vê a próxima sessão na home
  dele, então a linha na home do aluno **faz parte da mesma fatia** — promessa de tela sem
  tela é o defeito que este projeto já cometeu três vezes.
- **[2026-09-15]** **Horário sobreposto é avisado pela tela, não impedido pelo banco.** Duas
  sessões no mesmo horário podem ser erro de digitação ou dois alunos treinando juntos, e só
  o personal sabe qual — uma constraint de exclusão recusaria o atendimento em dupla, que é
  comum, para evitar um engano que ele enxerga na hora. O aviso compara **relógio local**
  (dia + minuto do dia), nunca instante: quem avisa é componente cliente, e
  `new Date("2026-09-15T18:00")` no navegador usa o fuso **do navegador**.
- **[2026-09-15]** **A semana da agenda começa na segunda do calendário**, ao contrário da
  semana do macrotreino, que sai do `started_at` do programa. Não é inconsistência: a do
  macrotreino é uma janela de sete dias corridos daquele aluno; a agenda é um calendário, e
  "essa semana" para quem olha uma agenda começa na segunda. As duas convivem em
  `lib/domain/` com nomes diferentes (`janelaDaSemana` e `semanaDe`) para ninguém trocar uma
  pela outra.
- **[2026-09-15]** **Sessão presencial fechada não se apaga** (`appointments_delete` exige
  `status = 'agendada'`). "Faltou" é o registro mais incômodo da agenda e por isso o mais
  fácil de querer sumir depois — e é ele que dá sentido à aderência. Desmarcar de verdade é
  mudar o status para `cancelada`, que deixa rastro. Mesma decisão de
  `workout_sessions_delete`.
- **[2026-09-15]** **O WhatsApp do personal é a única via do aluno para falar com ele, e
  mora em `trainers.phone`** — coluna que existia desde a 0001 e que **nenhuma tela
  escrevia**. O app não tem mensagem e nem deveria ter: a conversa já acontece onde essas
  duas pessoas se falam. O número é guardado só com dígitos e **sem o 55**, para o mesmo
  número não entrar de duas formas e para a leitura conseguir formatar "(11) 99999-9999";
  `lib/domain/telefone.ts` recoloca o código do país ao montar o link. Personal sem número
  informado não vira botão quebrado, vira card sem botão. Sem número o card continua — ele
  diz quem treina o aluno, e sumir por falta de telefone faria a tela mudar de forma por um
  dado que não é do aluno.
- **[2026-09-15]** **A reavaliação é um formulário de mão dupla numa linha só, e ela
  congela ao ser enviada.** O personal cria a linha com `released_at` e mais nada; o aluno
  preenche peso, percentual, medidas, fotos e observação e fecha com `submitted_at`.
  **O personal não digita medida do corpo de ninguém** — o número tem que vir de quem
  mediu, e `student_measurements_insert` recusa o personal. Congelar importa porque o
  valor da reavaliação é a comparação com a anterior: resposta reescrita depois de lida
  transforma a seta "72,0 → 74,5 kg" que o personal viu em outra coisa, sem aviso. É a
  mesma regra de `workout_sessions` — registro fechado é histórico. **RLS não congela
  nada**: ele olha a linha nova, não a antiga; quem compara é o gatilho
  `assessments_imutavel`. Uma aberta por aluno é índice parcial, pelo mesmo motivo de
  `mesocycles_um_ativo_por_aluno_idx`. Responder é uma transação só
  (`enviar_reavaliacao`): N medidas mais o fechamento em passos soltos deixam metade
  gravada e a tela sem saber o que já foi.
- **[2026-09-15]** **Congelou, menos as fotos** (migration 0026). Depois do envio a única
  escrita aceita é os três caminhos de foto virarem **nulos** — trocar uma foto por outra
  não passa, nem apagar a foto e corrigir o peso na mesma escrita. O motivo é a política
  de privacidade: ela promete, para a foto do feed, que "você apaga quando quiser", e
  abrir uma segunda tela que tira três fotos do corpo sem o mesmo botão seria a terceira
  vez que o texto legal andaria à frente da tela aqui. Os números ficam: são a comparação
  que o personal usa. Com isso o `using` da policy de update largou o `submitted_at is
  null` — duas travas para a mesma regra, em lugares diferentes, é como uma afrouxa sem
  ninguém notar, e a do gatilho é a que sabe comparar com o valor antigo.
- **[2026-09-15]** **A variação da medida não é pintada de verde nem de vermelho.** Dois
  centímetros a menos na cintura é vitória para quem quer perder gordura e prejuízo para
  quem quer ganhar massa; dois a mais no braço, o contrário. Só o personal sabe o que foi
  combinado, e colorir seria o app dando um parecer que não é dele. A tela mostra a seta e
  o número; o julgamento vai no comentário.
- **[2026-09-15]** **Bucket `reavaliacoes` separado do `treinos`.** Não é organização: a
  regra de leitura é outra. No feed, a policy casa o caminho com `posts.photo_path` e a
  visibilidade do post; aqui alcança o aluno dono e o personal dele, e mais ninguém —
  nem o colega de turma. Misturar as duas regras num bucket só é como uma afrouxa a outra.
  Foto de reavaliação **nunca** vira post: são tabelas, buckets e telas separados.
- **[2026-09-14]** **A foto é oferecida no fim do treino, e o post carrega o treino que
  o gerou.** `posts.session_id` existia desde a 0018, com a intenção escrita no schema,
  e **ninguém preenchia**: o doc 05 §6 pedia "Tirar foto do treino" e "Concluir sem
  foto" na tela de conclusão, e ela só tinha "Concluir". Duas consequências. A de
  produto: o momento de maior intenção do app — acabou de terminar, celular na mão — não
  oferecia nada, e publicar exigia navegar até o Feed meia hora depois. A de identidade:
  sem a sessão, o post é uma foto com legenda como em qualquer rede; com ela, o card
  mostra "A · Peito e tríceps · 16 séries · 4.275 kg", que é a única coisa que este feed
  tem e os outros não. O resumo **não aparece para o colega**: o RLS de
  `workout_sessions` não devolve sessão alheia, e quanto o outro levantou não é assunto
  da turma. A sessão é validada **duas vezes** — na página, que decide o que a tela
  mostra, e na Server Action, que decide o que o banco grava; id inválido não derruba a
  publicação, vira post avulso, porque recusar o post puniria o aluno por uma URL torta.
- **[2026-09-14]** **Quinta vez do mesmo furo** (migration 0022): `posts_insert` conferia
  `student_id` e deixava `session_id` solto. Não tinha consequência enquanto nada
  preenchia a coluna; passou a ter no mesmo dia em que a tela de conclusão começou a
  preenchê-la. Um POST direto criava post legítimo do próprio atacante **apontando para a
  sessão de um colega** — e como o RLS protege o atacante de ler aquela sessão, o selo
  não aparecia para ele, mas **o personal lê as duas** e veria o post do aluno A rotulado
  com o treino e o volume do aluno B. Não vaza para quem não podia ver: **mente para quem
  podia**, que num produto cujo valor é o registro do que foi levantado é pior. Depois de
  0007, 0009, 0010 e 0019 — e o achado veio de uma prova de comportamento que eu escrevi
  esperando "1" e que revelou o buraco, não de uma releitura da policy.
- **[2026-09-14]** **A política de privacidade é um contrato com a tela, não só um
  texto.** Ela promete em "Seus direitos" que o perfil é editável — e `/app/perfil` era
  só leitura, com um comentário dizendo que editar estava fora de escopo. Corrigir dado
  errado sobre si é direito da LGPD, então a frase publicada fazia da tela um defeito,
  não o contrário. É a segunda vez na mesma semana: "você apaga o post quando quiser"
  também foi escrito antes de o botão existir. **Ao mexer no texto legal, conferir cada
  verbo contra uma tela que faz aquilo.** O que o perfil **não** edita: `trainer_id`
  (`students_update` recusa, e a tela nem envia — mandar para ser recusado seria um erro
  na cara do aluno por algo que nunca foi oferecido) e o e-mail, que é a identidade em
  `auth.users` e muda por fluxo de confirmação, não por update de linha; a tela diz isso
  e dá o canal.
- **[2026-09-14]** **Reescrita mecânica de policy se gera, não se digita** (migration
  0021). As 30 policies com `auth.uid()` solto passaram a `(select auth.uid())` — o
  Postgres deixa de reavaliar a identidade por linha e passa a uma vez por consulta. O
  SQL saiu de `pg_get_expr` sobre `pg_policy` do banco vivo, com duas trocas de texto;
  digitar 30 policies à mão é como o `and` da 0019 vira `or` sem ninguém notar.
  Embrulhar `private.my_trainer_id()` também vale (não recebe nada da linha); os outros
  helpers recebem uma coluna, então rodar por linha é o trabalho deles. **Prova em dois
  níveis:** um diff mecânico das 40 policies antes/depois com o subselect desembrulhado
  (0 diferenças), e 18 casos de comportamento — dez de burla e **sete de caminho
  legítimo**, porque afrouxar e apertar são os dois jeitos de errar isto. E
  `comment on policy` não sobrevive a `drop policy`: os sete comentários que guardam o
  motivo de cada trava foram reescritos na mesma migration.
- **[2026-09-14]** **`/painel/social` é a outra ponta de `visibility = 'personal'`.**
  O compositor do aluno já nascia com "só o meu personal" como padrão — e a política
  de privacidade recomenda essa opção —, mas **nenhuma tela do painel lia posts**: o RLS
  liberava e o post caía num poço. Não era escopo novo, era a metade que faltou da
  fatia anterior; achado relendo o doc 06 antes de escolher o próximo passo, não por
  bug. A tela também é o único lugar onde o personal responde sem virar aluno. Os
  comentários vêm inteiros e não contados: o valor é a conversa, e abrir post a post
  para ler duas linhas seria um toque a mais em cada um. `semResposta` (nenhum
  comentário do personal) é o que a tela destaca no cabeçalho — é a fila de trabalho
  dele.
- **[2026-09-14]** **Escrita que os dois papéis dividem vive em `lib/feed/escrita.ts`**,
  com `import "server-only"`, recebendo o id do usuário pronto. `post_comments.author_id`
  e `post_likes.user_id` apontam para `auth.users`, não para `students`, e as policies da
  0018 tratam aluno e personal igual — mas a **autorização** continua no layout de cada
  lado (`requireStudent()` / `requireTrainer()`), e cada Server Action passa adiante o id
  que ele devolveu. Sem isso seriam duas cópias da mesma regra, que é como elas divergem.
- **[2026-09-14]** **Dado de tela não mora em módulo `server-only`, nem quando "pertence"
  à consulta.** `PERIODOS` (os rótulos "7 dias/30 dias/Tudo") nasceu em
  `lib/queries/social.ts` e quebrou o build assim que um componente cliente importou o
  componente que os renderiza: `'server-only' cannot be imported from a Client Component`.
  Foi para `lib/domain/feed.ts`. A regra já estava escrita em Convenções; o que faltava
  era aplicá-la a **dado**, e não só a texto.
- **[2026-09-14]** **Documento novo exige aceite novo, e o portão mora no layout do
  app do aluno.** `term_acceptances` já guardava uma linha por (usuário, documento,
  versão), append-only (0017) — mas **nada conferia** essa versão depois do onboarding.
  Eu afirmei que o mecanismo existia; existia metade dele. Agora `aceiteEstaEmDia()`
  roda no layout, pelo mesmo motivo que `requireStudent()` roda: é o único lugar por
  onde toda tela passa, e num componente de página o portão seria contornável por uma
  URL digitada. `/termos` e `/privacidade` ficam fora do grupo de rotas do aluno de
  propósito — ler o que se está aceitando não pode depender de aceitar. O portão é
  bloqueante e não faixa dispensável: faixa que se fecha é notificação, não
  consentimento. `O_QUE_MUDOU` vive junto da versão porque quem sobe a data escreve a
  frase — portão que diz só "atualizamos os documentos" faz clicar sem ler.
- **[2026-09-13]** **Nome de quem aparece no feed sai da RPC estreita
  `nomes_no_feed`** (migration 0020), não de `students`. `students_select` devolve ao
  aluno **só a própria linha**, então buscar direto trazia um nome e deixava todo colega
  como "Aluno" — defeito encontrado por SQL, não na tela. Abrir o `students_select`
  entregaria e-mail, peso, altura e objetivo dos colegas para escrever um nome; a chave
  de serviço ignoraria o RLS do banco inteiro. A função **recebe os ids** em vez de
  listar a turma: é preciso já conhecer o id, e o único jeito de conhecê-lo é ter lido
  um post ou comentário que o RLS deixou passar. A regra de turma dela é a mesma de
  `private.pode_ver_post` — se as duas discordarem, aparece post sem nome ou nome sem
  post.
- **[2026-09-13]** **A foto do feed é reduzida no aparelho antes de subir**
  (`lib/imagem.ts`): no máximo 1600px no maior lado, JPEG a 0,82. Medido: 11,8 MB e
  4032×3024 viraram 924 kB e 1600×1200 no pior caso (ruído puro). Resolve três coisas de
  uma vez — a internet da academia, o limite de corpo da Server Action (1 MB por padrão
  no Next; o `next.config.ts` sobe para 6 MB só como rede de segurança) e o **HEIC do
  iPhone**, que não está entre os tipos do bucket e às vezes escapa do conversor do iOS:
  o canvas do Safari decodifica e devolve JPEG. Por isso o `accept` do campo é
  `image/*`, e não a lista do bucket — é a conversão que normaliza.
- **[2026-09-13]** **O personal treina virando aluno de si mesmo**, e não publicando
  "como personal". Decisão do Otávio. Uma linha em `students` com `id` e
  `trainer_id` iguais ao próprio usuário — `students.id` já é o id de
  `auth.users`, então isso sempre foi uma linha válida; faltava a permissão.
  A partir dela ele aparece na própria carteira, monta o próprio macrotreino no
  editor de sempre, executa no app do aluno e posta no feed da turma. **Nenhuma
  tela nova** foi escrita para isso, e **nenhum campo de "modo"** existe: painel e
  app são endereços diferentes, cada um com a sua autorização no layout, então
  trocar de lado é navegar. Um campo "modo atual" criaria um estado capaz de
  discordar da URL. Isso também resolve o selo "PERSONAL" do doc 05, que a
  policy `posts_insert` não permitiria de outro jeito (só aluno publica): a tela
  compara o autor do post com o `trainer_id` de quem olha, sem consulta a mais,
  porque só existe um personal por turma. O limite aceito: o personal entra na
  contagem de alunos do próprio painel e no alerta de inatividade. A linha dele
  vem marcada com "Você" na lista.
- **[2026-09-13]** **Policy de escrita confere as DUAS pontas do relacionamento,
  não só a que aponta para você** (migration 0019). `students_insert` exigia
  `trainer_id = auth.uid()` e deixava `id` livre: um personal inseria
  `students (id = <outro usuário>, trainer_id = si mesmo)` e **alistava um
  estranho na própria carteira**, sem convite — bastava a vítima não ter linha
  em `students`, o que vale para qualquer outro personal. Alistado, o atacante
  lia o perfil, as sessões e (com a 0018) os posts dela. É a quarta vez que o
  mesmo formato aparece, depois de 0007, 0009 e 0010. **Cuidado ao comparar com
  a 0010:** ela tirou desta policy um ramo `id = auth.uid()` unido por `or`, e a
  0019 recoloca `id = auth.uid()` unido por `and`. Com `or` o `trainer_id` fica
  livre e o furo da 0010 volta; com `and` as duas colunas ficam presas ao mesmo
  usuário.
- **[2026-08-31]** Leitura do convite sem sessão usa a função estreita
  `convite_por_token`, não a chave de serviço: a chave ignoraria o RLS do banco inteiro
  se vazasse do ambiente.
- **[2026-09-01]** Policy de escrita confere o **relacionamento**, não só o dono da linha.
  `mesocycles_write` exigia apenas `trainer_id = auth.uid()`, e isso deixava um personal
  qualquer criar macrotreino para aluno alheio — e empurrar treino que o aluno via.
  Migration `0007` acrescentou `private.trainer_of(student_id)`.
- **[2026-09-04]** O macrotreino tem tela própria (`/painel/macrotreinos`) e o treino
  **nasce dentro de um programa**: o editor recebe o programa pela URL e não pergunta
  mais aluno, nome nem semanas. Substitui a muleta do M1, em que o programa era
  nomeado ao salvar o primeiro treino.
- **[2026-09-04]** **Um programa ativo por aluno é índice no banco**, não convenção de
  código (`mesocycles_um_ativo_por_aluno_idx`). É por esse campo que as telas do aluno
  decidem o que mostrar: dois ativos seria a tela errada, em silêncio, e dois cliques
  simultâneos bastam para criar os dois.
- **[2026-09-04]** **Arquivar é mudar o status; apagar programa com histórico não é
  possível pela API** (`mesocycles_delete`). O delete levaria treino, prescrição e
  série por cascata. Programa sem nenhuma sessão continua apagável — lixo criado por
  engano não fica preso. Sessão em andamento sobrevive ao arquivamento: o aluno
  termina e salva.
- **[2026-09-04]** **Trocar o programa ativo é uma transação só** (`ativar_macrotreino`,
  migration 0012), e o programa novo **nasce arquivado** para depois ser ativado. Em
  dois passos soltos, uma falha no meio deixa o aluno sem programa nenhum — abrindo o
  app na academia sem treino.
- **[2026-09-04]** A **semana da rotação sai do `started_at`**, não da segunda-feira do
  calendário: programa começado numa quarta tem a semana 1 de quarta a terça. O número
  que a tela mostra e a rotação vêm da mesma conta, então nunca discordam. Cuidado com
  o par: `semanaAtual` tem teto (é rótulo), `semanaCorridaDoPrograma` não tem (é
  janela) — travar a janela congelaria a rotação depois do prazo.
- **[2026-09-01]** Editar a prescrição **atualiza** as linhas que continuam em vez de
  apagar e recriar: `session_sets` referencia `workout_exercises.id` com cascata, e
  recriar levaria o histórico do aluno junto.
- **[2026-09-02]** A execução grava por **fila local com reenvio**, não por requisição
  síncrona: confirmar série é local e imediato, o `localStorage` guarda o que falta
  enviar, e o servidor faz `upsert` em `(session_id, workout_exercise_id, set_number)`.
  Reenvio e correção passam pelo mesmo caminho e não viram duplicata. O limite aceito é
  a fila viver no aparelho até a Fase 4 — por isso o contador de pendentes fica visível
  e o botão de concluir só fecha a sessão com a fila vazia.
- **[2026-09-02]** Sessão em andamento de outro treino é **encerrada e salva**, nunca
  apagada: série que o aluno executou é histórico. Só a sessão com zero séries é
  descartada — e "zero séries" é medido **depois** de enviar a fila que o aparelho
  guarda daquela sessão, porque a contagem do servidor não enxerga um treino feito sem
  sinal. Encerrar grava `finished_at` e `duration_seconds`.
- **[2026-09-02]** Toda chave de `localStorage` que guarda dado de uma sessão é
  **chaveada pelo id da sessão**. Chave global vira apagamento: o efeito de persistência
  roda na montagem com o estado vazio e limpa o que era de outra sessão.
- **[2026-09-02]** Ler `localStorage` no cliente exige separar o **render de hidratação**
  do resto: nele a janela já existe, então `typeof window` não protege. O gate é
  `useMontado()` (`lib/usar-montado.ts`, sobre `useSyncExternalStore`) trocando a `key`
  do componente — e não `setState` em efeito, que o lint recusa.
- **[2026-09-02]** Policy de escrita de `session_sets` confere também **a que treino o
  exercício pertence**. `owns_session` sozinho deixava o aluno gravar série apontando
  para a prescrição de um treino alheio e inflar o histórico de um estranho. Migration
  `0009` acrescentou `private.serie_no_treino_da_sessao`.
- **[2026-09-01]** Repetições aceitam **só número ou faixa** (`12`, `8-10`). "Até a falha"
  e afins vão no campo de observação do exercício, que já existe. Decisão do Otávio: o
  alvo numérico garante que a tela de execução sempre tem o que mostrar no contador.
- **[2026-09-01]** Data do histórico é formatada **no servidor com fuso fixo
  `America/Sao_Paulo`**, não no fuso do aparelho. Formatar no cliente deixaria a data — que
  é o rótulo da linha — vazia até a hidratação, e a linha sem identidade. O limite aceito:
  aluno em Manaus ou Rio Branco vê a data no horário de Brasília. Para o piloto serve;
  quando houver aluno fora do fuso, guardar a preferência no perfil.
- **[2026-09-02]** O aluno **não nasce por API**: `students_insert` só aceita
  `trainer_id = auth.uid()` (o personal). O gatilho é `security definer` e não
  passa por policy, então o convite continua funcionando — e um POST direto
  deixou de valer mais que um token de 192 bits. Do mesmo jeito, o aluno não
  troca o próprio `trainer_id`: mudar de personal é decisão de quem convida.
- **[2026-09-02]** Sessão concluída não se apaga (`workout_sessions_delete`
  exige `finished_at is null`). Apagar levaria as séries por cascata, e quem
  perde a leitura é o personal. Só a sessão em andamento e vazia é descartável.
- **[2026-09-02]** Toda conta de "que dia é hoje" passa por `lib/domain/fuso.ts`
  (`America/Sao_Paulo`), nunca pelo fuso do processo: o servidor roda em UTC e
  às 21h no Brasil já virou o dia seguinte — exatamente o horário em que se
  treina. Coluna `date` ("2026-09-01") é dia de calendário e não se converte.
- **[2026-09-02]** Recorde pessoal é a **maior carga levantada**, independente das
  repetições. Decisão do Otávio, que **contraria o doc 03** ("maior carga com pelo menos as
  reps alvo") — registrada aqui para não ser "corrigida" por engano. Motivo: é o que o
  aluno entende sem explicação. Limite aceito: premia quem reduz repetição para pôr mais
  peso. Mudar isso é trocar uma função pura em `lib/domain/`.
- **[2026-09-04]** **Histórico por exercício agrupa por `(exercise_source, exercise_id)`,
  nunca por `workout_exercise_id`.** Este último é uma linha de prescrição — existe uma
  por treino e outra a cada programa novo —, então agrupar por ele faria "a última vez que
  fiz supino" recomeçar do zero a cada macrotreino. `chaveDoExercicio` monta a chave;
  `lib/domain/recordes.ts` a trata como texto opaco.
- **[2026-09-02, desenho revisto em 2026-10-06]** Gráfico de evolução é **à mão**, sem biblioteca. Um gráfico de linha
  com pontos clicáveis não paga ~100 kB de dependência, e biblioteca genérica atrapalha o
  que o doc 05 pede: linha de borda a borda, datas na horizontal, mais recente primeiro.
