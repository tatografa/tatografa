# Roteiro — Reels "The Fed is about to raise rates" (60s, vertical, inglês)

Gancho de notícia: **reunião do Fed em 8–9/dez/2026; decisão na quarta, 9/dez. Mercado vê ~93–98% de chance de alta de 0,25 p.p., para 4,00–4,25%.**
Hook no formato "aviso curto" (formato 3 do post de hooks): "Heads up: on Wednesday…".
Produção: **Higgsfield** (skill `higgsfield-faceless-video`) — colagem em papel escuro com brilho laranja, imagem de estilo do Bitcoin 5.
Voz: seed_audio "Arthur" · Vídeo: 6 cenas minimax_h3 de 6s esticadas para 10s · Música: `musica.mp3`
Na tela: "WEDNESDAY · DECEMBER 9 / THE FED RAISES RATES" nos 4s iniciais + selo com o número-chave de cada bloco.
Thumbnail: `ThumbFedHike` / `ThumbFedHikeWide` — quadro da cena 1 (prédio + alavanca + mostrador) + "THE FED IS ABOUT TO RAISE RATES · ~95% ODDS OF A HIKE".
Arquivos de trabalho: `out/fed/` (não versionado).

| # | Tempo | Narração (EN) | Selo | Visual |
|---|-------|---------------|------|--------|
| 1 | 0–10s | Heads up: on Wednesday, the Fed will almost certainly raise interest rates. Here's what that means for your money. | título → ~95% | Banco central; alavanca sobe, ponteiro entra no laranja |
| 2 | 10–20s | Inflation is stuck near four percent, almost double the Fed's target. So instead of cutting rates, it's raising them. | 3.8% | Carrinho de compras, etiquetas subindo, termômetro |
| 3 | 20–30s | It already hiked in September, the first time since twenty twenty-three. Wednesday would push rates above four percent. | 4.00–4.25% | Escada acendendo degrau por degrau, martelo |
| 4 | 30–40s | For you, loans, credit cards and mortgages get more expensive. The good news: savings accounts pay you more. | LOANS ↑ · SAVINGS ↑ | Casa e cartões acorrentados × cofrinho enchendo |
| 5 | 40–50s | But stocks and Bitcoin usually hate higher rates, and that's part of why both have been falling lately. | STOCKS ↓ BTC ↓ | Gráfico sendo esmagado; moeda afundando |
| 6 | 50–60s | The decision comes Wednesday afternoon. Will the Fed hike? Comment below, and follow for the result. | WED · DEC 9 | Relógio chegando à hora em frente ao banco central |

## Fatos e fontes (consultadas em 6/dez/2026)
- **Reunião 8–9/dez; alta de 0,25 p.p. para 4,00–4,25% vista como quase certa (CME FedWatch ~93,5–98,2%, conforme a data); inflação anual em 3,8%; Waller chegou a falar em considerar 0,50 p.p.:** Yahoo Finance (OCDE) — https://finance.yahoo.com/economy/policy/articles/fed-expected-raise-rates-december-132958300.html ; NewsLantern — https://newslantern.com/news/26897/2026-12-05/federal-reserve-set-to-raise-rates-to-4-00-4-25-at-tuesday-s-meeting ; Edge Consultancy — https://edgeconsultancykw.com/odds-of-quarter-point-fed-hike-on-9-december-stand-at-95-6-percent/ ; Cala Terminal — https://www.calaterminal.com/blog/fed-december-2026-hike-desk
- **Alta de setembro (16/set/2026) para 3,75–4,00%, a primeira desde jul/2023, por 12 a 0, primeira decisão de Kevin Warsh; pausa em 28/out:** Axios — https://www.axios.com/2026/09/16/fed-rates-warsh-trump ; Euronews — https://euronews.com/business/2026/09/16/fed-raises-rates-for-the-first-time-since-2023-in-unanimous-vote-defying-trump ; OPB/NPR — https://www.opb.org/article/2026/10/28/fed-holds-interest-rates-steady-despite-stubborn-inflation/
- **Contexto da semana (empregos −6 mil, juro de 10 anos perto de 5%, decisão na quarta e CPI na quinta):** Regards of Wall Street — https://www.regardsofwallstreet.com/news/stock-market-week-ahead-december-7-2026 ; CNBC — https://www.cnbc.com/2026/12/03/stock-market-today-live-updates.html
- **Juros altos pesando em Bitcoin e ações de risco (dólar forte, juro de 10 anos > 5%):** Babypips — https://www.babypips.com/news/headline-bitcoin-price-drop-december-2026-quantum-encryption-liquidations

## Notas
- **Publicar antes de quarta (9/dez) à tarde** — depois da decisão, o vídeo perde o sentido. Se o Fed surpreender (não subir ou subir 0,50), dá para fazer um vídeo de resposta.
- **"~95%"** é um arredondamento das probabilidades do CME FedWatch entre 4 e 6/dez (93,5% a 98,2%).
- **"Near four percent"** na narração = inflação anual de 3,8%; a meta do Fed é 2%.
- **Narração 5 refeita** (ruído no fim da primeira versão).

## Entrega
- Vídeo: `out/FedRateHike.mp4` — 60s, 1440x2560 (9:16), legendas queimadas, título + selos.
- Custo Higgsfield: ~82 créditos (saldo 341,78 → 259,88): 7 takes de voz + 6 clipes de 6s.
- As narrações 1–3 têm pausas naturais de ~0,8–0,9s entre frases; a montagem avisou, mas não reprovou.
