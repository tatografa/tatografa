# Reps Club · rede social de treino

> Pivô pedido pelo Otávio em 29/11/2026. Substitui o produto personal + aluno
> **no mesmo repositório, domínio e banco**. Referências: GymRats (pontos,
> constância) e Hevy (perfil, seguir, treino com exercícios).

## A tese

1. **Rede de engajamento.** Quem treina musculação posta o treino — a foto e os
   exercícios — para quem o segue. Treinar vira hábito porque tem plateia.
2. **Pontos.** Cada dia treinado e postado rende pontos. O saldo é o registro da
   constância, e é o que a rede tem de diferente das outras.
3. **Troca.** Com a rede engajada, os pontos viram produto fitness ou desconto
   no **cartão Reps** — a fintech que nasce da comunidade.

O que **não** existe mais: personal montando treino, carteira de alunos,
convite, agenda, reavaliação, execução série a série com cronômetro. O treino
acontece onde a pessoa já treina (relógio, Hevy, caderno); aqui ele é postado.

## Decisões de 29/11 (Otávio)

| Pergunta | Decisão |
|---|---|
| O produto atual | **Substituir no mesmo lugar.** A parte do personal sai do código; dados do piloto são exportados e arquivados antes de as tabelas antigas saírem. |
| Relógio e apps | **Web primeiro, pela nuvem.** Hevy agora (API do Hevy Pro: treino com exercícios e séries). Garmin em seguida. Apple Watch / Apple Saúde e Health Connect só com app nativo, numa fase própria. |
| Pontos | **Já no primeiro corte.** Saldo e extrato; sem loja ainda. |

## Restrições que moldam o plano

- **Apple Saúde não tem API web.** Os dados do Apple Watch vivem no HealthKit,
  que só um app iOS nativo lê. O mesmo vale para o Health Connect no Android.
- **Strava não serve para o feed.** O acordo de API do Strava (revisto em
  nov/2024) só deixa mostrar os dados de um atleta **para ele mesmo** — um feed
  que mostra o treino de um para os outros é exatamente o que fica proibido.
- **Garmin exige aprovação.** O Garmin Connect Developer Program (Activity /
  Health API) é gratuito para empresa, mas pede cadastro e aprovação da Garmin,
  e entrega por *push* para um endpoint nosso — que precisa gravar sem a sessão
  do usuário.
- **Pontos com valor exigem dado verificável.** Enquanto o ponto não compra
  nada, foto + um treino por dia basta. Antes da loja, a pontuação precisa
  depender de dado que o usuário não digita (relógio, Hevy), senão a loja paga
  por treino inventado.
- **Cartão é regulado.** Emitir cartão no Brasil passa por instituição
  autorizada pelo Banco Central. O caminho realista é parceria com uma
  plataforma de *banking as a service* que é o emissor; o Reps Club é a marca e
  a comunidade. Fica para quando houver rede.

## Milestones

| # | Entrega | Validável por |
|---|---|---|
| **M5** | **Rede + pontos + Hevy.** Cadastro aberto com @usuario, perfil, seguir, buscar pessoas, postar treino (foto, título, duração, exercícios e séries), feed de quem você segue, curtir, comentar, pontos (saldo e extrato), conectar Hevy e importar um treino. Landing, termos e privacidade novos. | Criar conta, seguir alguém, postar com foto e ver os pontos; conectar o Hevy e importar o último treino. |
| M6 | **Garmin.** Conectar a conta Garmin (OAuth), receber o treino de força do relógio e virar publicação pré-preenchida. Pontuação passa a valer mais para treino verificado. | Treinar com o relógio e achar o treino esperando para postar. |
| M7 | **App nativo** (Expo / React Native) para Apple Saúde e Health Connect: Apple Watch, Galaxy Watch, Pixel Watch. Mesmo backend. | Treino do Apple Watch aparecendo no app. |
| M8 | **Grupos e desafios** (o GymRats): desafio com prazo, ranking por pontos dentro do grupo. | Criar desafio com amigos e ver o ranking. |
| M9 | **Loja de pontos.** Catálogo de produtos de parceiros, resgate, estoque, antifraude. | Trocar pontos por um produto. |
| M10 | **Cartão Reps.** Parceria com emissor; pontos viram desconto na fatura. | — |

## M5 em detalhe

**Pontos (regra do banco, `private.pontuar_publicacao`):**

- **10 pontos** pela primeira publicação **com foto** de cada dia (fuso de São
  Paulo). Outras no mesmo dia não pontuam.
- **+5** se a publicação lista pelo menos um exercício.
- Apagar a publicação lança o **estorno** no extrato (o extrato só cresce; nada
  se reescreve). O dia volta a ficar livre.
- Curtir e comentar não pontuam: seria convite a spam.
- O banco calcula, não a tela: a publicação inteira entra por uma função
  (`publicar_treino`) que confere a foto no storage e lança os pontos na mesma
  transação.

**Quem vê o quê:** toda publicação é visível a qualquer pessoa **logada** (como
o Hevy no padrão). Conta privada e bloqueio ficam para depois, e a política de
privacidade diz isso.

**Hevy:** a pessoa cola a chave da API do Hevy (Hevy Pro → Settings →
Developer). A chave é **cifrada no servidor** (AES-256-GCM, segredo
`REPS_CHAVE_INTEGRACOES` na Vercel) antes de ir ao banco: um vazamento do banco
não entrega a conta de ninguém no Hevy. A tela lista os últimos treinos e
"Postar este" preenche a publicação; a foto continua sendo da pessoa.

**Dados antigos:** as tabelas do personal/aluno ficam no banco, sem tela, até a
exportação; saem numa migration separada. Os perfis nascem para todas as contas
que já existem (nome e foto aproveitados), cada uma com um @ gerado do e-mail
que a pessoa pode trocar.
