---
title: "US Markets Daily Report · December 5"
date: 2026-12-05T06:35:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "daily"
summary: "Friday broke on the AI side. The S&P 500 fell 1.47% to 7,297.07, the Nasdaq 2.37% to 24,186.78 and the Dow 0.77% to 50,760.79, while the PHLX semiconductor index dropped 6.40% to 9,362.48, giving back 10,000 one day after reclaiming it. Two reports set it off. The Wall Street Journal said OpenAI's annualized revenue was about $50 billion at the end of November, roughly flat for two months and about 20% below its internal fourth-quarter target, and Semafor said Nvidia would delay its 10-Q. Nvidia fell 7.81% to $138.81, Broadcom 7.82% and AMD 8.01%, and Oracle dropped 9.44% to $97.52, its lowest in more than three years. Against that, November payrolls fell 6,000 against expectations of an 86,000 gain, and the 10-year yield fell 6bp to 5.02%. The index fell but 281 of its 503 members rose. The damage was concentrated in AI, with health care (+1.57%) and consumer staples (+1.00%) on the other side. Bitcoin slid to $48,183, its lowest since August 2024."
tickers: ["NVDA", "MSFT", "AAPL", "GOOGL", "META", "AMZN", "TSLA", "AVGO", "AMD", "MU", "TSM", "ORCL", "ANT", "CRWV", "NBIS", "IREN", "DELL", "COHR", "MPWR", "INTC", "FTNT", "AKAM", "ULTA", "LLY", "JNJ", "MSTR", "COIN", "GEV"]
market:
  indices:
    - name: "S&P 500"
      value: 7297.07
      change: -108.91
      pct: -1.47
    - name: "NASDAQ"
      value: 24186.78
      change: -586.24
      pct: -2.37
    - name: "DOW"
      value: 50760.79
      change: -396.08
      pct: -0.77
    - name: "SOX"
      value: 9362.48
      change: -639.81
      pct: -6.40
    - name: "US 10Y"
      value: 5.02
      digits: 2
      change: -0.06
      changeDigits: 2
      pct: -1.18
    - name: "VIX"
      value: 21.72
      change: 3.26
      pct: 17.66
    - name: "WTI"
      value: 83.17
      change: -1.09
      pct: -1.29
    - name: "USD/KRW"
      value: 1322.70
      digits: 2
      change: 1.40
      changeDigits: 2
      pct: 0.11
watchlistStatus:
  - code: "NVDA"
    status: "Plunges"
    tone: "down"
    pct: -7.81
    close: 138.81
    note: "Reported 10-Q delay; took 33 points off the S&P"
  - code: "MSFT"
    status: "Falls"
    tone: "down"
    pct: -3.66
    close: 450.00
    note: "AI capex doubts; 14.8 points off the index"
  - code: "AAPL"
    status: "Flat"
    tone: "flat"
    pct: -0.28
    close: 345.87
    note: "Little AI exposure, held up in the sell-off"
  - code: "GOOGL"
    status: "Falls"
    tone: "down"
    pct: -2.17
    close: 285.39
    note: "Touched $294 intraday, gave it all back"
  - code: "META"
    status: "Flat"
    tone: "flat"
    pct: -0.29
    close: 625.70
    note: "Reached $651, returned most of the gain"
  - code: "AMZN"
    status: "Falls"
    tone: "down"
    pct: -1.65
    close: 254.52
    note: "Slipped with consumer names"
  - code: "TSLA"
    status: "Falls"
    tone: "down"
    pct: -3.32
    close: 410.65
    note: "Cybercab remarks, growth selling"
  - code: "AVGO"
    status: "Plunges"
    tone: "down"
    pct: -7.82
    close: 317.18
    note: "14.9 points off the index; December 9 results ahead"
  - code: "AMD"
    status: "Plunges"
    tone: "down"
    pct: -8.01
    close: 451.14
    note: "AI trade unwound; 7.4 points off the index"
  - code: "MU"
    status: "Falls"
    tone: "down"
    pct: -4.47
    close: 727.08
    note: "Held up better than logic; December 17 results"
  - code: "TSM"
    status: "Falls"
    tone: "down"
    pct: -4.69
    close: 358.41
    note: "Followed the chip index lower"
  - code: "ORCL"
    status: "Plunges"
    tone: "down"
    pct: -9.44
    close: 97.52
    note: "OpenAI revenue miss; lowest in more than three years"
watchItems:
  - tag: "Rates"
    tone: "down"
    title: "Payrolls -6,000 — the December 9 hike stands; the question is the pace in 2027"
    detail: "November nonfarm payrolls fell 6,000. The Dow Jones consensus was a gain of 86,000 and FXStreet 90,000, so the miss was large. September was revised down 57,000 and October 21,000, cutting 78,000 from the two months combined, and the three-month average fell to 47,000, less than half its prior level. The unemployment rate fell 0.1 point to 4.0%, but that came with labour force participation dropping to 61.8% and the labour force shrinking by 178,000. Average hourly earnings rose 0.2% on the month and 3.0% on the year, below expectations. Markets moved the other way. The 10-year fell 6bp to 5.02%, the 2-year 5bp to 4.80% and the 30-year 4bp to 5.37%, while CME FedWatch kept the December 9 quarter-point hike at 94% and cut the odds of a half-point move to 6%. Cumulative tightening priced through 2027 fell from 90.5bp to 81.5bp. With inflation above target, one weak payroll print does not cancel the December hike. The December 10 CPI is the next receipt."
    when: "Dec 9 FOMC · Dec 10 CPI"
  - tag: "AI demand"
    tone: "down"
    title: "OpenAI's $50 billion annualized revenue, flat for two months — the problem was the slope, not the level"
    detail: "The Wall Street Journal reported late on December 3 that OpenAI's annualized revenue was about $50 billion at the end of November, little changed since September and roughly 20% below its internal fourth-quarter target. The level was not the issue; the flattening was. Data-centre orders, power contracts and chip orders are stacked on top of this company's revenue outlook, so two flat months forced the entire value chain to redo its 2027 estimates. Oracle fell 9.44% to a three-year low and its five-year credit default swap widened to a record 384.87bp. CoreWeave fell 12.23%, IREN 11.17% and Nebius about 11%, with Dell and Applied Digital also lower. Rival Anthropic, by contrast, closed 4.10% higher at $126. The next numbers come from Broadcom on December 9, Oracle on December 14 and Micron on December 17."
    when: "Dec 9 Broadcom · Dec 14 Oracle · Dec 17 Micron"
  - tag: "Regulation"
    tone: "down"
    title: "Nvidia's 10-Q was not on EDGAR by midday on its deadline — the next date is December 9"
    detail: "Nvidia's 10-Q for the quarter ended October 25 was due on December 4, forty days after quarter-end under SEC rules for large accelerated filers. By midday on December 4 there was neither a 10-Q nor a Form 12b-25 late-filing notice on EDGAR. A 12b-25 would buy five more days, making December 9 the new deadline. The company has not explained the timing in any filing and did not respond to a Reuters request for comment. Its finance chief had said days earlier that the filing was nearly complete. The 10-Q carries risk factors and internal-control disclosure that the earnings release does not, and Jensen Huang's Senate testimony and the expanded House inquiry have to be reflected somewhere in it. What the market fears is not the delay but the possibility of a restatement. Nvidia closed 7.81% lower at $138.81 on 329 million shares, losing more than $250 billion of market value in a day."
    when: "Dec 9 12b-25 deadline · Dec 17 Commerce hearing"
  - tag: "Semiconductors"
    tone: "down"
    title: "SOX -6.40%, 10,000 given back in a day — Thursday's 3.90% gain returned in full"
    detail: "The PHLX semiconductor index closed 6.40% lower at 9,362.48, surrendering the 10,000 level it had reclaimed with a 3.90% gain the previous day. Single names fell further than the index: Nvidia 7.81%, Broadcom 7.82%, AMD 8.01%, Intel 6.8%, Monolithic Power 8.08% and Coherent 9.48%, while TSMC fell 4.69% and Micron 4.47%. Memory and foundry holding up better than logic says this sell-off was about valuation and financing rather than demand. In a week when Broadcom's results and the Fed decision fall on the same day, the chip index is back between its November 20 low and December 3 high."
    when: "Dec 9 Broadcom results · Dec 17 Micron results"
  - tag: "Crypto"
    tone: "down"
    title: "Bitcoin at $48,183, market value below $1 trillion — 19% in two days"
    detail: "Bitcoin closed 8.67% lower at $48,183. It traded as low as $47,468, its weakest since August 2024, and its market value fell to about $970 billion, back below $1 trillion. The two-day loss is 19%. The trigger was the National Security Agency's December 2 advice to move to post-quantum cryptography and the joint statement from eight technology companies; Glassnode put Thursday's realized losses at $4 billion, the largest capitulation day on record. Related equities fell with it: Strategy 9.2%, Coinbase 6.2% and Circle 2.0%. The same statement has been a buy signal for cybersecurity and a sell signal for crypto assets for three sessions running."
    when: "PQC migration schedule · CPI next week"
  - tag: "Korea"
    tone: "down"
    title: "KOSPI -5.01% to 5,241.55, sell sidecars — foreign investors reversed in a single day"
    detail: "The KOSPI closed 5.01%, or 276.72 points, lower at 5,241.55. It opened 1.83% higher at 5,619.51, reached 5,682.55 (+2.98%) intraday and reversed in the afternoon, triggering sell sidecars in both the KOSPI and KOSDAQ markets. Foreign investors sold a net 933 billion won, ending a five-session buying streak; they had bought 454.1 billion won by 9:46 a.m. and finished 933 billion won net sellers, a swing of 1.39 trillion won. Retail sold 432.6 billion won and institutions bought 458.7 billion won, including 257 billion won from pension funds, but that was not enough. The KOSDAQ fell 5.92% to 711.39. In KOSPI 200 futures, however, foreigners were net buyers of 1.56 trillion won, so it is too early to call the spot selling a full exit rather than position adjustment. The won closed at 1,322.7 per dollar, up 1.4 won."
    when: "Dec 5 Korean session · Dec 9 FOMC"
sources:
  - label: "Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq sink as AI sell-off deepens, bitcoin falls below $50K"
    url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-4-dow-sp-500-nasdaq-openai-november-jobs-report-140951828.html"
  - label: "AP — Sharp drops for Nvidia and other AI stocks wipe out Wall Street's gain for the week"
    url: "https://apnews.com/article/stocks-markets-bitcoin-rates-oil-241e864d287230b0b68d809d508db46d"
  - label: "AP — How major US stock indexes fared Friday 12/4/2026"
    url: "https://apnews.com/article/stocks-dow-nasdaq-wall-street-3bc4ddd96bd53fd0f3b81dafae86ad06"
  - label: "Reuters (StreetInsider) — Wall Street records sharp drop as Nvidia sparks fresh AI worries"
    url: "https://www.streetinsider.com/Market+Check/Wall+Street+records+sharp+drop+as+Nvidia+sparks+fresh+AI+worries/27436790.html"
  - label: "Reuters (Investing.com) — Nvidia likely to delay its quarterly financial report, Semafor reports"
    url: "https://www.investing.com/news/stock-market-news/nvidia-likely-to-delay-its-quarterly-financial-report-semafor-reports-5067539"
  - label: "Trend & Ticker — Nvidia 10-Q delay leaves report off EDGAR on deadline day"
    url: "https://trendandticker.com/news/markets/semiconductors/2026-12-04/nvidia-nvda-10-q-deadline-filing-delay-report"
  - label: "CNBC — Jobs report November 2026: Payrolls drop 6,000, unemployment 4%"
    url: "https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html"
  - label: "CNBC — 10-year Treasury yield slides after unexpected November decline in jobs"
    url: "https://www.cnbc.com/2026/12/04/treasury-yields-bonds-fed.html"
  - label: "CNBC — Stocks making the biggest moves Friday: Ulta, CoreWeave, Oracle, Nvidia & more"
    url: "https://www.cnbc.com/2026/12/04/stocks-moving-the-most-today-live-updates.html"
  - label: "CNBC — Bitcoin drops below $50,000 for the first time in 2 years on fears AI will crack its encryption"
    url: "https://www.cnbc.com/2026/12/04/bitcoin-price-today-quantum-fears.html"
  - label: "Bloomberg (swissinfo) — Stocks Slide on Tech Worries, Weak Payrolls Data: Markets Wrap"
    url: "https://www.swissinfo.ch/eng/stocks-slide%2C-treasuries-climb-on-weak-jobs-data%3A-markets-wrap/92485213"
  - label: "stockanalysis.com — Oracle falls 9.5% and has now lost half its value this year"
    url: "https://stockanalysis.com/news/oracle-worst-year-since-2001-debt-costs-record/"
  - label: "Reuters (Investing.com) — Oracle's five-year CDS widens to new peak, bond yield hits record high"
    url: "https://www.investing.com/news/stock-market-news/oracles-fiveyear-cds-widens-to-new-peak-bond-yield-hits-record-high-5067707"
  - label: "Yahoo Finance — Oracle Sinks 7% as OpenAI's Revenue Stalls at $50 Billion"
    url: "https://finance.yahoo.com/markets/stocks/articles/oracle-sinks-7-openai-revenue-145511918.html"
  - label: "MarketWatch — Oracle shares sink toward their worst year since 2001 as debt fears mount"
    url: "https://www.marketwatch.com/story/oracle-shares-sink-toward-their-worst-year-since-2001-as-debt-fears-mount-caa58e20"
  - label: "Yahoo Finance — PHLX Semiconductor (^SOX) historical data"
    url: "https://finance.yahoo.com/quote/%5ESOX/history/"
  - label: "stockanalysis.com — NVIDIA (NVDA) stock price history"
    url: "https://stockanalysis.com/stocks/nvda/history/"
  - label: "stockanalysis.com — Broadcom (AVGO) stock price"
    url: "https://stockanalysis.com/stocks/avgo/"
  - label: "stockanalysis.com — Oracle (ORCL) stock price & overview"
    url: "https://stockanalysis.com/stocks/orcl/"
  - label: "TickerTiles — S&P 500 sector heatmap, December 4, 2026"
    url: "https://tickertiles.com/markets/heatmap/sectors/"
  - label: "Investing.com — Investing.com's stocks of the week, December 4, 2026"
    url: "https://finance.yahoo.com/markets/stocks/articles/investing-com-stocks-week-192910906.html"
  - label: "Yonhap — KOSPI closes down 276.72 points (5.01%) at 5,241.55"
    url: "https://www.yna.co.kr/view/AKR20261204123700008"
  - label: "Businesskorea — KOSPI Falls 5.01%, KOSDAQ Drops 5.92% on OpenAI Shock"
    url: "https://www.businesskorea.co.kr/news/articleView.html?idxno=282981"
  - label: "News1 — Won-dollar rate rebounds from the 1,310s to close at 1,322.7"
    url: "https://www.news1.kr/finance/market-exr/6376625"
---

## Market wrap — an index fall that was really one axis breaking

The S&P 500 fell <strong>1.47% (108.91 points) to 7,297.07</strong>, the Nasdaq Composite <strong>2.37% (586.24 points) to 24,186.78</strong> and the Dow <strong>0.77% (396.08 points) to 50,760.79</strong>. The Russell 2000 held up, down 0.21% at 2,772.91. Semiconductors did the damage: the PHLX Semiconductor Index fell <strong>6.40% (639.81 points) to 9,362.48</strong>, giving back in one session the 10,000 level it had reclaimed with a 3.90% gain the day before. The S&P 500 now sits 6.67% below its October 6 record of 7,818.93.

The fall was about weight, not breadth. <strong>281 of the S&P 500's 503 members rose and 220 fell</strong>, yet the index lost 1.47% because its largest weights are AI names. Nvidia alone took <strong>33.0 points</strong> off the index, followed by Broadcom at 14.9, Microsoft at 14.8, Alphabet at 7.6 and AMD at 7.4. Those five account for 77 points, more than 70% of the day's decline. Sectors split the same way. Technology fell <strong>3.76%</strong>, while health care rose <strong>1.57%</strong>, real estate 1.07%, consumer staples <strong>1.00%</strong> and materials 0.75%. Eli Lilly added 2.34%, Johnson & Johnson 1.48% and Berkshire Hathaway 1.30%. For the week the S&P 500 finished <strong>down 0.01%</strong>, handing back in Friday's session what Monday (+0.65%) and Tuesday (+0.81%) had built.

The first trigger was OpenAI. The Wall Street Journal reported late on December 3 that OpenAI's annualized revenue was <strong>about $50 billion</strong> at the end of November, little changed since September and roughly <strong>20%</strong> below its internal fourth-quarter target. The level mattered less than the slope. With data-centre orders, power contracts and chip orders stacked on that revenue outlook, two flat months forced a rewrite of 2027 estimates across the chain. Oracle fell <strong>9.44% to $97.52</strong>, its lowest in more than three years, and its five-year credit default swap widened to a record 384.87bp. The 2031 notes yielded 8.47%, with the 2036s at 8.91% and the 2050s at 8.729%, all records. S&P rates the company BBB-, one notch above junk. The neoclouds fell with it: CoreWeave 12.23%, IREN 11.17% and Nebius about 11%, with Dell and Applied Digital lower. Rival Anthropic, by contrast, <strong>rose 4.10% to $126</strong>. The same report was a sell signal for one company and a buy signal for its competitor.

The second trigger came from Nvidia's filings. Semafor reported on December 4 that Nvidia would likely delay its 10-Q. The filing for the quarter ended October 25 was due that very day under the 40-day rule, and by midday there was neither a 10-Q nor a Form 12b-25 on EDGAR. A 12b-25 would buy five more days, making December 9 the new deadline. The company gave no reason in any filing and did not answer Reuters. Its finance chief had said days earlier that the filing was nearly complete. The 10-Q carries risk factors and internal-control language the earnings release omits, and Huang's Senate testimony and the widening House inquiry have to land somewhere in it. The market's real fear is not the delay but a restatement. <strong>Nvidia closed 7.81% lower at $138.81</strong>, having traded down to $136.51, on 329 million shares. More than $250 billion of market value disappeared in a day.

Macro pushed from the other direction. November nonfarm payrolls <strong>fell 6,000</strong> against a Dow Jones consensus of an 86,000 gain and FXStreet's 90,000. September was revised down 57,000 and October 21,000, so the two months combined lost 78,000 jobs, and the three-month average dropped to 47,000, less than half the prior pace. The unemployment rate fell to <strong>4.0%</strong>, but only because participation dropped to 61.8% and the labour force shrank by 178,000. Average hourly earnings rose 0.2% on the month and 3.0% on the year, both below expectations. Heather Long, chief economist at Navy Federal Credit Union, called it "a shocking jobs report" that paints a much weaker picture of recent months. Bonds repriced at once: <strong>10-year 5.02% (-6bp), 2-year 4.80% (-5bp), 30-year 5.37% (-4bp)</strong>. CME FedWatch kept the December 9 quarter-point hike at 94% while cutting the half-point odds to 6%, and cumulative tightening priced through 2027 fell from 90.5bp to 81.5bp. The target range is 3.75% to 4.00%.

The conclusion markets drew was not a pause but a slower path. Lindsay Rosner of Goldman Sachs Asset Management said the labour data were "a little disappointing" but the market "remains solid," and that with above-target inflation and robust growth "this leaves the FOMC with little option but to keep tightening," expecting a hike next week and another in January or March. The bond rally was about fewer hikes, not cuts. A 6bp decline in the 10-year from just above 5% was not enough to repair equity multiples. The December 10 CPI is the next test, with 10-year and 30-year auctions on Tuesday and Thursday of that week setting the floor.

Underneath, money rotated rather than left. Ulta Beauty rose <strong>5.92%</strong> after earnings of $5.90 a share on $3.08 billion of revenue beat estimates and the company raised guidance. Kroger added 4%, McCormick 3% and the consumer staples ETF about 1%. Fortinet gained <strong>8.30%</strong> and Akamai 7.27% as the cybersecurity bid continued. Trade Desk rose 6% on a report that YouTube is weighing selling ads through outside firms. On the losing side, Coherent fell 9.48%, Monolithic Power 8.08% and Intel 6.8%, while GE Vernova dropped more than 4% after a downgrade on gas-turbine oversupply. Freedom Holding plunged 25% after the SEC charged it with fraud. The VIX rose <strong>17.66% to 21.72</strong>, back above 20.

Crypto took the same hit for a third session. Bitcoin closed <strong>8.67% lower at $48,183</strong>, having traded as low as $47,468, its weakest since August 2024, and its market value fell to about $970 billion, below $1 trillion. The two-day loss is 19%. The December 2 NSA advice on post-quantum cryptography and the joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle were the trigger, and Glassnode put Thursday's realized losses at $4 billion, the largest capitulation on record. Strategy fell 9.2%, Coinbase 6.2% and Circle 2.0%. One statement has become a buy signal for cybersecurity and a sell signal for crypto assets.

The dollar and commodities were quiet. The dollar index gave back an intraday gain and finished about 0.1% lower. Gold rose 1.4% to <strong>$3,786</strong> an ounce and silver stayed firm. Crude fell: WTI dropped 1.4% to <strong>$83.17</strong> a barrel and Brent traded around $91. Slowing-growth worries weighed on demand, and energy finished almost flat at 0.13%. It was a textbook defensive rotation: Treasuries and gold bought, AI sold, health care and staples bought.

Korea fell first and harder. The <strong>KOSPI dropped 5.01% (276.72 points) to 5,241.55</strong>. It opened 1.83% higher at 5,619.51, reached 5,682.55 (+2.98%) and reversed in the afternoon, triggering sell sidecars in both markets. Foreign investors sold a net 933 billion won, ending a five-day buying streak; a 454.1 billion won purchase by 9:46 a.m. became a 933 billion won sale by the close, a 1.39 trillion won swing. Retail sold 432.6 billion won and institutions bought 458.7 billion won, including 257 billion won from pension funds, but could not absorb it. The <strong>KOSDAQ fell 5.92% to 711.39</strong>. In KOSPI 200 futures, though, foreigners were net buyers of 1.56 trillion won, so whether this was an exit or a position adjustment is still open. The won closed at <strong>1,322.7</strong> per dollar, up 1.4 won, having touched the 1,316 level in the morning.

Finally, the price tag. The S&P 500 is 6.67% below its record and has given back the week's gains. With the 10-year at 5.02% and a December hike 94% priced, December 9 puts Broadcom's results and the Fed decision on the same day. Friday's decline came not from bad earnings but from a wobbling premise behind them. What to watch next week is therefore individual numbers rather than index levels: Broadcom's fourth-quarter AI revenue, Oracle's backlog and financing, Nvidia's 10-Q and November CPI.

## US Markets stocks, by name

### NVDA · Nvidia

<strong>$138.81 (-7.81%)</strong>. It opened at $140.05, reached $141.18 and fell to $136.51. Volume of 329 million shares was the highest in the US market. More than $250 billion of market value vanished, leaving the company at $3.35 trillion. Two things collided: Semafor's report of a 10-Q delay and OpenAI's revenue miss. The 10-Q was not on EDGAR by midday on its December 4 deadline, and a 12b-25 would move the deadline to December 9. The company has given no reason. Guidance for the fourth quarter, set with China data-centre revenue at zero and gross margin at 71-72%, is unchanged. The stock had recovered about 20% from its November 20 low of $125.53 and gave back 8% in a day.

### MSFT · Microsoft

<strong>$450.00 (-3.66%)</strong>. It opened at $457.95 and fell to $446.13, taking 14.8 points off the index. There was no company-specific news; doubts about returns on AI capex compressed multiples across mega-cap tech. Microsoft sits at the centre of the debate through its OpenAI stake and Azure contracts, but unlike Oracle it does not carry a delivery obligation concentrated on a single customer. The question of when AI revenue turns into cash still applies. The next checkpoint is the fiscal second-quarter report in late January.

### AAPL · Apple

<strong>$345.87 (-0.28%)</strong>. It traded between $350.92 and $345.60 on 18.1 million shares. With the least exposure to the AI capex debate, it defended in the sell-off. It signed this week's encryption statement, but that was not a driver. Holiday sales and memory procurement costs in fourth-quarter hardware margins are the next things to watch.

### GOOGL · Alphabet

<strong>$285.39 (-2.17%)</strong>. It opened at $289.53, reached $294.42 and fell to $283.34 on 28.4 million shares. The early gain was a remnant of Thursday's chip rally; in the afternoon the AI mood and the TPU debate returned and erased it. The OpenAI miss is not a direct hit to Google; if anything it favoured the company with its own models and TPUs. Broadcom's December 9 report will reprice that relative position if TPU orders come up.

### META · Meta Platforms

<strong>$625.70 (-0.29%)</strong>. It opened at $631.17 and reached $651.29 before closing at $625.72 on 9.5 million shares. A gain of nearly 4% that disappeared by the close was the day's clearest sentiment chart. Its mix of in-house MTIA chips and external rentals will show up in Broadcom's December 9 numbers. Advertising revenue itself is some distance from the AI capex argument.

### AMZN · Amazon

<strong>$254.52 (-1.65%)</strong>. It opened at $255.93 and fell to $252.33 on 36.9 million shares. AWS AI demand is intact, but slowing-growth worries and weakness in consumer names weighed. Because it sells AI compute to many customers, its dependence on any single one is lower than Oracle's. Holiday spending data and Broadcom's December 9 report are next.

### TSLA · Tesla

<strong>$410.65 (-3.32%)</strong> on 29.2 million shares. Elon Musk's remarks at Thursday's shareholder meeting about the practical difficulties of running Cybercabs landed alongside selling in growth stocks. Governance and autonomy timelines, rather than auto results, continue to set the price. Fourth-quarter deliveries are the next number.

### AVGO · Broadcom

<strong>$317.18 (-7.82%)</strong>. It opened at $328.03 and fell to $312.80 on 27.0 million shares, taking 14.9 points off the index. It had fallen sharply on November 20 on the TPU 8i order-cut report and recovered with a 5.4% gain on December 1; Friday returned most of that. The December 9 fiscal fourth-quarter report has to repeat the $21.7 billion quarterly AI guide and the $115 billion fiscal 2027 outlook. OpenAI is one of its major customers, so it sits directly in the path of this report.

### AMD · Advanced Micro Devices

<strong>$451.14 (-8.01%)</strong> on 33.9 million shares, taking 7.4 points off the index. The 80%-plus 2027 revenue growth outlook reiterated at the December 1 UBS conference still stands, but Friday was about the AI trade unwinding, not the outlook. Fourth-quarter revenue guidance is about $17 billion (±3%) with results in February 2027; data-centre revenue was $8.5 billion, up 97%, in the prior quarter. It has given back about half of its recovery since the November 19 short report.

### MU · Micron

<strong>$727.08 (-4.47%)</strong> on 34.5 million shares. It outperformed as the chip index fell 6.40%. The company's point that 75% of 2027 HBM capacity is sold on fixed-price, binding contracts and that 2027-2028 supply will be tighter than 2026 still holds regardless of demand worries. The December 17 fiscal first-quarter report has to meet the $61.5 billion guide. The $35.2 billion buyback starts December 9.

### TSM · TSMC

<strong>$358.41 (-4.69%)</strong>. It opened at $360.42 and fell to $356.34 on 13.2 million shares. There was no foundry-specific news; it followed the chip index. Reports said it had halted some shipments to Chinese customers and applied for licences under export rules effective November 20; China was about 5% of third-quarter revenue. There is still no confirmation that AI chip orders have actually been cut.

### ORCL · Oracle

<strong>$97.52 (-9.44%)</strong>. It opened at $101.48 and fell to $96.66, a new 52-week low, on 55.8 million shares, 1.6 times its 65-day average of 34.9 million. The stock is down 50% this year, on course for its worst year since 2001 (-52.5%), and market value has shrunk to $305 billion. Oracle is OpenAI's primary computing infrastructure provider, which made the report a direct hit. Its five-year CDS widened to a record 384.87bp and its 2031 notes yield 8.47%, also a record. S&P rates it BBB-. In November the company said the OpenAI infrastructure contract was fully funded; the market is now recalculating the ability to perform when the counterparty's revenue has stalled. The December 14 fiscal second-quarter report is the next gate. This name is covered separately in this issue's spotlight.

### Friday's movers — both ends of the AI infrastructure chain, and the defensives

The same report split the value chain cleanly. <strong>Everything close to OpenAI fell</strong>: Oracle -9.44%, CoreWeave -12.23% to $47.94, IREN -11.17% to $14.48 and Nebius about -11% near $102. Dell and Applied Digital fell, while Coherent -9.48%, Monolithic Power -8.08% and Intel -6.8% added to the chip losses. <strong>Rival Anthropic rose 4.10% to $126.00</strong>, a fresh post-IPO high and a 31.8% gain for the week. Its third-quarter revenue was reported at $16.96 billion.

Among defensives, earnings and defensive names split the bids. <strong>Ulta Beauty rose 5.92%</strong>, Kroger about 4%, McCormick 3% and J.M. Smucker 2%. In health care, Eli Lilly added 2.34%, Johnson & Johnson 1.48%, AbbVie 1.27% and Merck 1.27%. <strong>Fortinet gained 8.30% and Akamai 7.27%</strong> as the encryption-driven bid continued, and SentinelOne held its premarket gain of more than 10%. Trade Desk rose 6% on reports that YouTube is considering outside ad sales. On the other side, GE Vernova fell more than 4% on a gas-turbine oversupply downgrade, Freedom Holding plunged 25% on SEC fraud charges, and TeraWulf fell 5% on a reported $5 billion high-yield bond sale to finance Anthropic data centres. Strategy fell 9.2% and Coinbase 6.2% with bitcoin.

## What to watch

<!-- This list is rendered as cards from the frontmatter's watchItems. -->

## Sources

- [Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq sink as AI sell-off deepens, bitcoin falls below $50K](https://finance.yahoo.com/markets/live/stock-market-today-friday-december-4-dow-sp-500-nasdaq-openai-november-jobs-report-140951828.html)
- [AP — Sharp drops for Nvidia and other AI stocks wipe out Wall Street's gain for the week](https://apnews.com/article/stocks-markets-bitcoin-rates-oil-241e864d287230b0b68d809d508db46d)
- [AP — How major US stock indexes fared Friday 12/4/2026](https://apnews.com/article/stocks-dow-nasdaq-wall-street-3bc4ddd96bd53fd0f3b81dafae86ad06)
- [Reuters (StreetInsider) — Wall Street records sharp drop as Nvidia sparks fresh AI worries](https://www.streetinsider.com/Market+Check/Wall+Street+records+sharp+drop+as+Nvidia+sparks+fresh+AI+worries/27436790.html)
- [Reuters (Investing.com) — Nvidia likely to delay its quarterly financial report, Semafor reports](https://www.investing.com/news/stock-market-news/nvidia-likely-to-delay-its-quarterly-financial-report-semafor-reports-5067539)
- [Trend & Ticker — Nvidia 10-Q delay leaves report off EDGAR on deadline day](https://trendandticker.com/news/markets/semiconductors/2026-12-04/nvidia-nvda-10-q-deadline-filing-delay-report)
- [CNBC — Jobs report November 2026: Payrolls drop 6,000, unemployment 4%](https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html)
- [CNBC — 10-year Treasury yield slides after unexpected November decline in jobs](https://www.cnbc.com/2026/12/04/treasury-yields-bonds-fed.html)
- [CNBC — Stocks making the biggest moves Friday: Ulta, CoreWeave, Oracle, Nvidia & more](https://www.cnbc.com/2026/12/04/stocks-moving-the-most-today-live-updates.html)
- [CNBC — Bitcoin drops below $50,000 for the first time in 2 years on fears AI will crack its encryption](https://www.cnbc.com/2026/12/04/bitcoin-price-today-quantum-fears.html)
- [Bloomberg (swissinfo) — Stocks Slide on Tech Worries, Weak Payrolls Data: Markets Wrap](https://www.swissinfo.ch/eng/stocks-slide%2C-treasuries-climb-on-weak-jobs-data%3A-markets-wrap/92485213)
- [stockanalysis.com — Oracle falls 9.5% and has now lost half its value this year](https://stockanalysis.com/news/oracle-worst-year-since-2001-debt-costs-record/)
- [Reuters (Investing.com) — Oracle's five-year CDS widens to new peak, bond yield hits record high](https://www.investing.com/news/stock-market-news/oracles-fiveyear-cds-widens-to-new-peak-bond-yield-hits-record-high-5067707)
- [Yahoo Finance — Oracle Sinks 7% as OpenAI's Revenue Stalls at $50 Billion](https://finance.yahoo.com/markets/stocks/articles/oracle-sinks-7-openai-revenue-145511918.html)
- [MarketWatch — Oracle shares sink toward their worst year since 2001 as debt fears mount](https://www.marketwatch.com/story/oracle-shares-sink-toward-their-worst-year-since-2001-as-debt-fears-mount-caa58e20)
- [Yahoo Finance — PHLX Semiconductor (^SOX) historical data](https://finance.yahoo.com/quote/%5ESOX/history/)
- [stockanalysis.com — NVIDIA (NVDA) stock price history](https://stockanalysis.com/stocks/nvda/history/)
- [stockanalysis.com — Broadcom (AVGO) stock price](https://stockanalysis.com/stocks/avgo/)
- [stockanalysis.com — Oracle (ORCL) stock price & overview](https://stockanalysis.com/stocks/orcl/)
- [TickerTiles — S&P 500 sector heatmap, December 4, 2026](https://tickertiles.com/markets/heatmap/sectors/)
- [Investing.com — Investing.com's stocks of the week, December 4, 2026](https://finance.yahoo.com/markets/stocks/articles/investing-com-stocks-week-192910906.html)
- [Yonhap — KOSPI closes down 276.72 points (5.01%) at 5,241.55](https://www.yna.co.kr/view/AKR20261204123700008)
- [Businesskorea — KOSPI Falls 5.01%, KOSDAQ Drops 5.92% on OpenAI Shock](https://www.businesskorea.co.kr/news/articleView.html?idxno=282981)
- [News1 — Won-dollar rate rebounds from the 1,310s to close at 1,322.7](https://www.news1.kr/finance/market-exr/6376625)

*This report is for information only. It does not recommend buying or selling any security or replace your own investment judgment.*
