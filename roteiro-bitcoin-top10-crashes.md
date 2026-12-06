# Roteiro — Reels "Top 10 · Bitcoin's worst crashes ever" (60s, vertical, inglês)

Gancho de notícia: **3/dez/2026 — Bitcoin cai a ~US$ 51 mil (menor nível desde ago/2024) com medo de computadores quânticos.**
Formato: ranking do 10º ao 1º por tamanho da queda, fechando com a queda atual como reviravolta.
Produção: **Higgsfield** (skill `higgsfield-faceless-video`) — colagem em papel escuro com brilho laranja, imagem de estilo do Bitcoin 5.
Voz: seed_audio "Arthur" · Vídeo: 6 cenas minimax_h3 de 6s esticadas para 10s · Música: `musica.mp3`
Na tela: "TOP 10 · BITCOIN / WORST CRASHES EVER" nos 4s iniciais + selo vermelho por posição (laranja no "NOW").
Thumbnail: `ThumbBtcCrashes` / `ThumbBtcCrashesWide` — vermelho, "TOP 10 · BITCOIN'S WORST CRASHES · −99.9% THE WORST ONE EVER".
Arquivos de trabalho: `out/btccrash/` (não versionado).

| # | Tempo | Narração (EN) | Selos | Visual |
|---|-------|---------------|-------|--------|
| 1 | 0–10s | Bitcoin just hit a two-year low on quantum fears. But it has survived worse. Here are its ten worst crashes. | título | Moeda rachando sob linhas de circuito quântico; gráfico despencando |
| 2 | 10–20s | Ten: China's ICO ban, down twenty percent. Nine: FTX, down twenty-five. Eight: China's mining crackdown, down thirty. | #10 · #9 · #8 | Carimbo oficial, torre de vidro se partindo, mineradoras apagando |
| 3 | 20–30s | Seven: the COVID crash, down thirty-seven percent in a single day. Six: China's bank ban in twenty thirteen cut Bitcoin in half. | #7 · #6 | Rua vazia; moeda cai e se parte ao meio |
| 4 | 30–40s | Five: the twenty twenty-two crypto winter, down seventy-seven percent. Four: the twenty eighteen crash, down eighty-four. | #5 · #4 | Inverno: moedas presas no gelo, bolha estourando |
| 5 | 40–50s | Three: the Mt. Gox era, down eighty-six percent. Two: Bitcoin's very first bubble, back in twenty eleven, down ninety-three percent. | #3 · #2 | Cofre arrombado de uma corretora antiga; balão estourando |
| 6 | 50–60s | Number one: a hack sent Bitcoin from seventeen dollars to one cent. Today's crash: down sixty percent. Will it recover? | #1 · NOW | Monitor antigo com a linha no chão; moeda rachada volta a brilhar |

## Critério do ranking
Queda percentual de cada episódio, do topo ao fundo daquele episódio. Mistura quedas de um dia (COVID, hack de 2011) com mercados de baixa longos (2011, 2014, 2018, 2022). Algumas se sobrepõem no tempo (ex.: FTX está dentro do inverno de 2022) — cada uma é contada como um evento próprio.

## Fatos e fontes (consultadas em 6/dez/2026)
- **#10 — Proibição de ICOs na China (set/2017), ~−20%** (de ~US$ 5 mil para ~US$ 3.978): Fortune — https://fortune.com/2017/09/11/bitcoin-price-value-usd-china/ . *Várias listas dizem "−40%" (até US$ 3 mil); as fontes da época mostram ~20%.*
- **#9 — Colapso da FTX (nov/2022), ~−25% em poucos dias** (~US$ 21 mil → ~US$ 15,5 mil): Decrypt — https://decrypt.co/344676/9-biggest-bitcoin-crashes-history
- **#8 — Repressão chinesa à mineração / "Black Wednesday" (19/mai/2021), ~−30% em ~12 horas** (~US$ 43 mil → ~US$ 30 mil): Decrypt (acima).
- **#7 — "Black Thursday" da COVID (12/mar/2020), −37,5% em 24h** (Coin Metrics via Bloomberg): https://www.bloomberg.com/news/articles/2020-04-28/bitcoin-s-most-volatile-day-prompts-exchanges-to-make-changes
- **#6 — China proíbe bancos de lidar com Bitcoin (dez/2013), ~−50% em dias** (> US$ 1.200 → < US$ 600): Decrypt (acima).
- **#5 — Inverno cripto 2021–22 (Luna, Celsius, FTX), ~−77%** (US$ 69 mil → US$ 15,5 mil): Quartz — https://qz.com/bitcoin-biggest-crashes-from-2011-to-2022-as-it-falls-below-58000
- **#4 — Estouro da bolha 2017–18, −83/84%** (US$ 19.497 → US$ 3.237): Decrypt / Quartz (acima).
- **#3 — Era Mt. Gox 2013–15, −86%** (nov/2013 → jan/2015): Bankrate — https://bankrate.com/investing/biggest-bitcoin-crashes-in-history ; Fortune — https://fortune.com/2017/09/18/bitcoin-crash-history/
- **#2 — Primeira bolha (2011), ~−93%** (~US$ 32 → ~US$ 2): Quartz / Decrypt (acima).
- **#1 — Hack da Mt. Gox (19/jun/2011), de ~US$ 17,50 para US$ 0,01 em minutos:** BitMEX — https://www.bitmex.com/blog/the-june-2011-bitcoin-flash-crash ; Blockworks — https://blockworks.com/news/bitcoin-zero-clooney
- **Agora — susto quântico (3/dez/2026):** mínima ~US$ 50,7–52,9 mil, menor nível desde ago/2024; alerta da NSA e de 8 empresas de tecnologia por criptografia pós-quântica; órgãos dos EUA dizem que **não há ameaça imediata**. CryptoSlate — https://cryptoslate.com/bitcoin-crashes-to-two-year-low-as-quantum-fears-mount-and-nearly-2-billion-in-crypto-bets-unravel/ ; Cointelegraph — https://cointelegraph.com/news/bitcoin-crashes-28-month-low-52-crypto-diverges-security-risk ; Capwolf — https://capwolf.com/?p=143722 . **−60%** = de ~US$ 126 mil (recorde de out/2025) a ~US$ 51 mil.

## Notas
- **A queda atual (−60%) já passaria do 6º lugar** — é o gancho do final, mas o vídeo só pergunta "Will it recover?", sem prever nada.
- **Narrações 1, 2, 4 e 6 refeitas** (cortadas no fim da janela de 9s).
- **Publicar rápido:** o preço muda todo dia; se o Bitcoin cair ou subir muito, o "−60%" precisa ser revisto.

## Entrega
- Vídeo: `out/BitcoinTop10Crashes.mp4` — 60s, 1440x2560 (9:16), legendas queimadas, título + 11 selos (10 posições + "NOW").
- Custo Higgsfield: ~89 créditos (saldo 430,68 → 341,78): 10 takes de voz (4 refeitos) + 6 clipes de 6s.
