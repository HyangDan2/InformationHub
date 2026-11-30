---
title: "US Markets Spotlight · GOOGL — Cloud revenue doubled, free cash flow went negative"
date: 2026-12-01T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Alphabet rose 7.35% to $295.16 on November 30, the day Morgan Stanley added it to its Fresh Money Buy List, with an FT interview in which Google DeepMind's chief credited recursive self-improvement for the Gemini 4 gains sitting behind the move. Third-quarter revenue grew 25% to $127.58 billion, the thirteenth straight quarter of double-digit growth, and Google Cloud grew 103% to $30.71 billion with $11.12 billion of operating income. Cloud backlog stands at $561 billion. The cost of that growth is the question: $51.36 billion of capital spending left third-quarter free cash flow at -$9.07 billion, the second negative quarter in a row. Market capitalisation is about $3.57 trillion and the stock trades at 20 times forward earnings against a 10-year average of 24."
tickers: ["GOOGL", "GOOG", "ANT", "AVGO", "NVDA", "TSM", "AMD", "MSFT", "AMZN", "META", "SPCX"]
spotlight:
  snapshot:
    - { label: "Close", value: "$295.16", note: "+7.35% · 27.8% below the May high", tone: "up" }
    - { label: "Market cap", value: "About $3.57T", note: "$3.36T for Class A alone" }
    - { label: "Q3 revenue", value: "$127.58B", note: "+25% · 13 straight double-digit quarters", tone: "up" }
    - { label: "Q3 operating income", value: "$40.58B", note: "31.8% operating margin" }
    - { label: "Google Cloud revenue", value: "$30.71B", note: "+103% · a record", tone: "up" }
    - { label: "Cloud operating income", value: "$11.12B", note: "36.2% margin, from 23.7%", tone: "up" }
    - { label: "Cloud backlog", value: "$561B", note: "Just over 55% recognised in 24 months" }
    - { label: "Q3 capex", value: "$51.36B", note: "Full year $195-205B" }
    - { label: "Q3 free cash flow", value: "-$9.07B", note: "Second negative quarter in a row", tone: "down" }
    - { label: "Q3 earnings per share", value: "$2.12", note: "From $2.87 · other income -$8.22B" }
    - { label: "Forward P/E", value: "20x", note: "Against a 10-year average of 24x" }
  charts:
    - title: "Quarterly revenue"
      unit: "$bn"
      caption: "Revenue went from $102.35 billion to $127.58 billion. The growth rate climbed for five straight quarters, from 16% to 18%, 22%, 24% and 25%. Advertising grew 11% and carried the base; cloud lifted the rate."
      rows:
        - { label: "Q3 2025", sub: "reported", value: 102.35, digits: 2, note: "+16%" }
        - { label: "Q4 2025", sub: "reported", value: 113.83, digits: 2, note: "+18%" }
        - { label: "Q1 2026", sub: "reported", value: 109.90, digits: 2, note: "+22%" }
        - { label: "Q2 2026", sub: "reported", value: 119.80, digits: 2, note: "+24%" }
        - { label: "Q3 2026", sub: "reported", value: 127.58, digits: 2, note: "+25%", subject: true }
    - title: "Google Cloud revenue"
      unit: "$bn"
      caption: "Growth widened from 48% to 63%, 82% and 103%. Enterprise AI infrastructure and AI solutions on Google Cloud Platform led the quarter, and sales of TPU systems to outside customers added to it. TPU system sales scale further in Q4 and ramp meaningfully in 2027."
      rows:
        - { label: "Q3 2025", sub: "reported", value: 15.16, digits: 2, note: "+48%" }
        - { label: "Q4 2025", sub: "reported", value: 17.66, digits: 2, note: "+48%" }
        - { label: "Q1 2026", sub: "reported", value: 20.03, digits: 2, note: "+63%" }
        - { label: "Q2 2026", sub: "reported", value: 24.77, digits: 2, note: "+82%" }
        - { label: "Q3 2026", sub: "reported", value: 30.71, digits: 2, note: "+103%", subject: true }
    - title: "Quarterly capital expenditure"
      unit: "$bn"
      caption: "More than doubled in a year. Of the $51.36 billion in Q3, 65% went to servers and networking equipment with six-year lives and 35% to data centres with lives of seven to 40 years. A server-heavy mix means depreciation leans on the P&L for the next six years."
      rows:
        - { label: "Q3 2025", sub: "reported", value: 23.95, digits: 2, note: "reported" }
        - { label: "Q4 2025", sub: "reported", value: 27.85, digits: 2, note: "reported" }
        - { label: "Q1 2026", sub: "reported", value: 35.67, digits: 2, note: "reported" }
        - { label: "Q2 2026", sub: "reported", value: 44.92, digits: 2, note: "reported" }
        - { label: "Q3 2026", sub: "reported", value: 51.36, digits: 2, note: "Guide $195-205B a year", subject: true }
    - title: "Quarterly free cash flow"
      unit: "$bn"
      caption: "From $24.55 billion in Q4 2025 to -$9.07 billion four quarters later. Q3 also carried inventory built for TPU system sales and a $5.2 billion cash payment of a 2018 EU fine. Trailing-twelve-month free cash flow is still positive at $19.75 billion."
      rows:
        - { label: "Q4 2025", sub: "reported", value: 24.55, digits: 2, note: "peak" }
        - { label: "Q1 2026", sub: "reported", value: 10.12, digits: 2, note: "reported" }
        - { label: "Q2 2026", sub: "reported", value: -5.86, digits: 2, note: "first negative", tone: "down" }
        - { label: "Q3 2026", sub: "reported", value: -9.07, digits: 2, note: "second straight", subject: true }
watchItems:
  - tag: "Cash flow"
    tone: "down"
    title: "Two negative quarters for free cash flow — the 2027 plan is the real test"
    detail: "The 2026 capex guide is unchanged at $195-205 billion, but the company has already said 2027 rises significantly, and some on the sell side see more than $300 billion. With 65% of the spend in servers, depreciation and data-centre power costs keep pressing on the P&L. Consensus has 2027 free cash flow at -$45.6 billion, which assumes no improvement on this year. The stock needs a stretch where revenue grows faster than capex. The next report is in early February."
    when: "Early February, Q4 results"
  - tag: "Cloud"
    tone: "up"
    title: "A $561 billion backlog — the contracts exist, the margin gets squeezed from Q4"
    detail: "Remaining performance obligations were $567.7 billion at the end of Q3, $560.8 billion of it Google Cloud, and the company expects to recognise just over 55% within 24 months. Supply is short enough that it began using third-party bridging capacity at the very end of Q3 and ramps that in Q4; management flagged near-term margin headwinds from it. TPU system sales to outside customers also carry a lower margin early on. Revenue growth and margin will move against each other for a quarter or two, and how the market reads that decides the stock."
    when: "Q4 results · 2027 TPU ramp"
  - tag: "Rates"
    tone: "down"
    title: "20 times forward earnings — the discount depends on rates"
    detail: "The 10-year average is 24 times. Consensus has 2027 earnings per share at $15.41 from $12.87 this year, about 20% growth, above the 14% Morgan Stanley forecasts for the market. Better-than-average growth at a below-average multiple, on one condition: that the discount rate stops rising. October core PCE at 3.3% and third-quarter GDP revised to 4.3% put a 25bp hike on December 9 close to certain. A higher discount rate re-prices the 20 times as well."
    when: "Dec 4 payrolls · Dec 9 FOMC"
  - tag: "Competition"
    tone: "flat"
    title: "Gemini 4 Neon and in-house silicon — the only company with both"
    detail: "Google shipped four Gemini 4 models between September 30 (Argon) and November 18 (Neon), with Carbon on November 10 and Hydrogen on November 12. Neon, at $3 per million input tokens and $15 per million output, was built for the price-performance middle, and has set daily usage records in Antigravity and the Gemini app since release. The chip running all of it is Google's own TPU. Morgan Stanley sees Google at less than 40% of Broadcom's 2027 AI revenue estimate and expects TPU to at least hold share. But Anthropic and OpenAI are customers and competitors at once, and much of Anthropic's committed compute points at Alphabet and Amazon."
    when: "Model cadence · Dec 9 Broadcom results"
  - tag: "Regulation"
    tone: "down"
    title: "A $5.2 billion EU fine paid in cash, and the AI rules are only starting"
    detail: "Third-quarter operating cash flow of $42.29 billion absorbed a $5.2 billion cash payment of a 2018 European Commission fine after the appeal process ended. That money could no longer be deferred. Add the expectation of tighter AI rules after November's midterms, already partly in market rates. Alphabet is a company that has fought regulators for two decades, and search, advertising, models and cloud are all inside the perimeter. If competitors writing safety and transparency standards set the rules, those rules land hardest on the largest company."
    when: "Every quarter · legislation calendar"
  - tag: "Flows"
    tone: "flat"
    title: "27.8% below the May high — a buy-list addition is a start, not a floor"
    detail: "The 52-week low was $262.73 on November 25. Monday's close is 12.4% above it and 27.8% below the May 18 high of $408.61. The slide began when the stock fell 12.6% the day after third-quarter results on October 28. Of the analysts covering it, 63 rate it a buy, nine a hold and none a sell. Morgan Stanley's list changes the direction of flows; it does not set a price. Broadcom's December 9 report and Alphabet's own results in early February are the next two gates."
    when: "Dec 9 · early February"
sources:
  - label: "Alphabet Investor Relations — Third Quarter 2026 Results (SEC 8-K exhibit)"
    url: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm"
  - label: "Alphabet — 2026 Q3 Earnings Call remarks"
    url: "https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx"
  - label: "Alphabet — Form 10-Q for the quarter ended September 30, 2026"
    url: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm"
  - label: "Alphabet — Second Quarter 2026 Results"
    url: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000066/googexhibit991q22026.htm"
  - label: "Alphabet — First Quarter 2026 Results"
    url: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000043/googexhibit991q12026.htm"
  - label: "Alphabet — Fourth Quarter and Fiscal Year 2025 Results"
    url: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000012/googexhibit991q42025.htm"
  - label: "CNBC — Alphabet (GOOGL) earnings Q3 2026"
    url: "https://www.cnbc.com/2026/10/28/alphabet-googl-earnings-q3-2026.html"
  - label: "Reuters (Investing.com) — Alphabet stock sinks as search woes cause revenue miss, cash burn worsens"
    url: "https://www.investing.com/news/stock-market-news/alphabets-heavy-cloud-spending-drives-biggerthanexpected-cash-burn-4980612"
  - label: "Investing.com — Morgan Stanley sees 'go time' for U.S. stocks, adds these stocks to buy list"
    url: "https://www.investing.com/news/stock-market-news/morgan-stanley-sees-go-time-for-us-stocks-adds-these-stocks-to-buy-list-5055432"
  - label: "Wall Street Observer — Alphabet stock rises on Morgan Stanley buy-list addition"
    url: "https://wallstreetobserver.com/articles/alphabet-stock-morgan-stanley-buy-list"
  - label: "TIKR — Alphabet soars as Morgan Stanley adds it to buy list, says 'correction is over'"
    url: "https://www.tikr.com/blog/alphabet-soars-6-as-morgan-stanley-adds-it-to-buy-list-says-correction-is-over"
  - label: "The Globe and Mail — Market Factors: Fresh Money Buy List reflects bullish outlook"
    url: "https://www.theglobeandmail.com/investing/investment-ideas/article-market-factors-fresh-money-buy-list/"
  - label: "The Frontier Desk — DeepMind chief credits RSI for Gemini 4's leap (FT)"
    url: "https://temperature2.com/p/2026-11-29-deepmind-kavukcuoglu-rsi-gemini-leap/"
  - label: "The Aigentic — Google DeepMind chief Kavukcuoglu credits recursive self-improvement, FT reports"
    url: "https://www.theaigentic.com/wire/wmx1emejt7e86e36f"
  - label: "ExplainX — DeepMind chief credits RSI for Gemini leap, puts Neon at the center"
    url: "https://explainx.ai/blog/google-deepmind-kavukcuoglu-rsi-gemini-ft-interview-november-2026"
  - label: "Chip Dispatch — DeepMind credits self-improvement for Gemini surge"
    url: "https://chipdispatch.com/articles/deepmind-chief-credits-recursive-self-improvement-for-gemini-surge"
  - label: "Investing.com — Morgan Stanley picks Broadcom over Nvidia as Top Pick (Google TPU share)"
    url: "https://www.investing.com/news/stock-market-news/morgan-stanley-just-picked-this-ai-chip-stock-over-nvidia-as-its-new-top-pick-5055390"
  - label: "VolumeBrief — Why did GOOGL stock jump? 2026-11-30"
    url: "https://www.volumebrief.com/stocks/GOOGL"
  - label: "CNBC — Treasury yields steady as markets await jobs data"
    url: "https://www.cnbc.com/2026/11/30/us-treasurys-bonds-yields.html"
  - label: "CNBC — Fed's preferred inflation gauge accelerated to 3.8% in October"
    url: "https://www.cnbc.com/2026/11/25/pce-inflation-report-october-2026.html"
---

## The company, and where it sits in the chain

Alphabet is halfway between an advertising company and an advertising-and-cloud company. Revenue comes in three blocks. Google Services is $96.3 billion: Search and other advertising at $63.35 billion, YouTube ads at $11.21 billion, Google Network at $7.46 billion and subscriptions, platforms and devices at $14.29 billion. Google Cloud is $30.71 billion and Other Bets is $372 million. Trailing-twelve-month revenue is $471.1 billion, with 204,757 employees.

Its place in the value chain is unusual: it buys chips and builds them. Model training and inference run on its own tensor processing units, and the capacity it lacks is rented from Nvidia GPUs and outside operators such as SpaceX. The $920 million a month Alphabet pays SpaceX for computing says its own data centres cannot meet demand by themselves. Since this year it also sells TPU systems to outside customers, and that line contributed meaningfully to the 103% cloud growth in the third quarter.

On the selling side there are three routes: advertising sold against attention on Search and YouTube, cloud and AI infrastructure sold to enterprises, and subscriptions sold to consumers and businesses. Having all three on one foundation is the strength. Having all three compete for the same capital budget is the weakness. Every data centre built has to serve advertising experiments, Gemini training, enterprise cloud and third-party TPU sales at once. DeepMind's chief, who also keeps the title of Google's chief AI architect, says he coordinates between chip design, cloud and product teams and mediates fights over scarce resources such as TPUs. That is the same structure described from the inside.

Competition differs by layer. In Search it is OpenAI's and Anthropic's assistants; in cloud it is Microsoft and Amazon; in models it is OpenAI, Anthropic and Meta's open weights. Anthropic is awkwardly both: a company Alphabet invested in and one of its largest compute customers. Selling chips and power to a competitor produces revenue, and it also hands that competitor the means to replace your search product.

## The quarter, and the numbers that matter

Third-quarter revenue was <strong>$127.58 billion</strong>, up 25% from a year earlier. That is the thirteenth consecutive quarter of double-digit growth, and the rate has risen for five straight quarters: 16%, 18%, 22%, 24%, 25%. Search advertising grew 12% and the company said query growth was the highest in five years; retail and finance contributed the most.

The weight of the numbers is cloud. Google Cloud revenue was <strong>$30.71 billion</strong>, up 103%, and quarterly operating income went from $3.59 billion to <strong>$11.12 billion</strong>. The operating margin rose from 23.7% to 36.2%. Backlog stood at <strong>$560.8 billion</strong> of the group's $567.7 billion, with just over 55% expected to be recognised within 24 months.

Total operating income was <strong>$40.58 billion</strong>, a 31.8% margin. Google Services earned $39.16 billion at a 40.7% margin, Other Bets lost $2.05 billion, and Alphabet-level activities — mostly shared AI research and development — cost $7.66 billion.

Net income was $26.17 billion and earnings per share <strong>$2.12</strong>, down from $2.87 a year earlier. The decline was below the operating line, not in it: other income and expense swung from a $12.76 billion gain to an $8.22 billion loss. In the second quarter the same line produced a $97.98 billion gain and net income of $112.1 billion. Quarterly net income has to be read with that in mind.

Cash turned. Third-quarter operating cash flow was $42.29 billion, and it carried inventory built for TPU system sales plus the $5.2 billion cash payment of a 2018 EU fine. Capital expenditure was <strong>$51.36 billion</strong>, which left free cash flow at <strong>-$9.07 billion</strong> — from $24.55 billion in the fourth quarter of 2025 to negative four quarters later, and negative for a second consecutive quarter. Trailing-twelve-month free cash flow is still positive at $19.75 billion. The 2026 capex guide of $195-205 billion is unchanged, and the company has said 2027 increases significantly.

## What happened overnight, and the competitive picture

The stock closed at <strong>$295.16, up 7.35%</strong>, after opening at $278.28 and trading through $293 intraday. Volume was 58.07 million shares against a 30-day average of 45.2 million. That is 12.4% above the 52-week low of $262.73 set on November 25 and 27.8% below the May 18 high of $408.61. The slide started with a 12.6% drop the day after third-quarter results on October 28.

Monday's trigger came from outside the company. Morgan Stanley's Michael Wilson added Alphabet to the Fresh Money Buy List, alongside Broadcom, TSMC, ASML, Seagate, Lam Research, Bloom Energy, GE Vernova, Hut 8 and Lowe's. His argument was about the whole market. After the S&P briefly undercut the 7,100-7,300 support band on Wednesday and came back on lower volume with less downside momentum, he judged the correction that began in June complete. His sentiment indicator had fallen to levels last seen in December 2018, and the VIX had reached 36. He wrote that equities had priced in negative 2027 earnings growth against his forecast of 14%. The line that carries the note: "The Fed remains the main risk, but waiting for all uncertainty to clear risks missing the best prices."

Company news had arrived over the weekend. Google DeepMind chief Koray Kavukcuoglu told the Financial Times on the 29th that advances in recursive self-improvement produced the recent jump in capability and the faster release pace, with four Gemini 4 models between September 30 and November 18. <strong>Neon</strong>, released November 18 at $3 per million input tokens and $15 per million output, was described as the price-performance middle and has set daily usage records in Antigravity and the Gemini app. He declined to give user numbers or market share, and said Google will never fully give up human oversight.

The claim needs context. In the Gemini 4 Argon safety report published in October, Google says more than 75% of DeepMind production code is AI-written, and the share of changes made almost entirely by AI rose from 7.5% in April to 11.9% in September. The same report found no statistically significant change in the slope of its research-acceleration measure before and after April 1. The interview describes direction; the safety report describes a measurement. They answer different questions.

Money moved too. Alphabet already pays SpaceX $920 million a month for computing and is reported to be looking at renting more large-scale capacity. Crux AI, a cloud venture backed by Blackstone and Alphabet, is in talks with banks to expand a $22 billion AI chip loan to $29 billion, and its $16.8 billion multi-year commercial agreement sits inside Alphabet's backlog.

The semiconductor read-across came the same day. Morgan Stanley put Google at less than 40% of Broadcom's 2027 AI revenue estimate and said the TPU architecture is "clearly competitive and will at least hold share." The company that designs its own accelerator also lifts the company that sells the surrounding silicon. If Broadcom's December 9 report confirms that the reported Google TPU order cuts are wrong, Alphabet's cloud cost outlook improves with it.

## Checkpoints and risks

In one sentence: growth is proven, and the price of that growth is still being calculated. Revenue growth has risen for five straight quarters and cloud backlog has reached $561 billion. What is unanswered is whether revenue outruns the depreciation and power costs that the build creates.

The first gate is fourth-quarter results in early February. Three things matter: the size of the 2027 capex plan, whether free cash flow turns positive again, and how much the ramp in third-party compute takes off cloud margin. Management has already flagged the fourth-quarter margin headwind.

The second is depreciation. Of the $51.36 billion spent in Q3, 65% went into servers and networking equipment with six-year lives. What is bought now is expensed over six years. At roughly $200 billion in 2026 and more in 2027, depreciation in 2027-2029 will be far larger than today's. Whether the 36.2% cloud margin carries that is what sets the direction of earnings.

The third is rates. Twenty times forward earnings is below the 10-year average of 24, but that comparison assumes rates are what they were. With core PCE at 3.3% and third-quarter GDP revised to 4.3%, a 25bp hike on December 9 is close to certain. The odds of another in January have slipped to 58.4%, but as long as inflation sits in the threes, the discount rate has little room to fall.

The fourth is flows. The stock is 27.8% below its May high, with 63 buys, nine holds and no sells among analysts. Being added to a buy list changes direction; it does not set a floor. Broadcom's December 9 report and Alphabet's own results in February are the next two gates.

The fifth is regulation. The $5.2 billion EU fine was paid in cash in the third quarter, and with the appeal exhausted that money could no longer be deferred. Expectations of tighter AI rules after the midterms are already partly reflected. A company with search, advertising, models and cloud in one place is the largest single target of whatever standard gets written.

Finally, the stock is now the barometer of the AI capex debate. When Alphabet spends more, AI infrastructure names rise; when its free cash flow deteriorates, the same argument comes back at its own price. Monday showed the structure: Alphabet up 7.35%, Broadcom up 3.83%, Micron up 6.73%. What this company reports next quarter is not one company's problem.

## Sources

- [Alphabet Investor Relations — Third Quarter 2026 Results (SEC 8-K exhibit)](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000080/googexhibit991q32026.htm)
- [Alphabet — 2026 Q3 Earnings Call remarks](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx)
- [Alphabet — Form 10-Q, quarter ended September 30, 2026](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)
- [Alphabet — Second Quarter 2026 Results](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000066/googexhibit991q22026.htm)
- [Alphabet — First Quarter 2026 Results](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000043/googexhibit991q12026.htm)
- [Alphabet — Fourth Quarter and Fiscal Year 2025 Results](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000012/googexhibit991q42025.htm)
- [CNBC — Alphabet (GOOGL) earnings Q3 2026](https://www.cnbc.com/2026/10/28/alphabet-googl-earnings-q3-2026.html)
- [Reuters (Investing.com) — Alphabet stock sinks as search woes cause revenue miss, cash burn worsens](https://www.investing.com/news/stock-market-news/alphabets-heavy-cloud-spending-drives-biggerthanexpected-cash-burn-4980612)
- [Investing.com — Morgan Stanley sees 'go time' for U.S. stocks](https://www.investing.com/news/stock-market-news/morgan-stanley-sees-go-time-for-us-stocks-adds-these-stocks-to-buy-list-5055432)
- [Wall Street Observer — Alphabet stock rises on Morgan Stanley buy-list addition](https://wallstreetobserver.com/articles/alphabet-stock-morgan-stanley-buy-list)
- [TIKR — Alphabet soars as Morgan Stanley adds it to buy list](https://www.tikr.com/blog/alphabet-soars-6-as-morgan-stanley-adds-it-to-buy-list-says-correction-is-over)
- [The Globe and Mail — Fresh Money Buy List reflects bullish outlook](https://www.theglobeandmail.com/investing/investment-ideas/article-market-factors-fresh-money-buy-list/)
- [The Frontier Desk — DeepMind chief credits RSI for Gemini 4's leap](https://temperature2.com/p/2026-11-29-deepmind-kavukcuoglu-rsi-gemini-leap/)
- [The Aigentic — Kavukcuoglu credits recursive self-improvement (FT)](https://www.theaigentic.com/wire/wmx1emejt7e86e36f)
- [ExplainX — DeepMind chief credits RSI, puts Neon at the center](https://explainx.ai/blog/google-deepmind-kavukcuoglu-rsi-gemini-ft-interview-november-2026)
- [Chip Dispatch — DeepMind credits self-improvement for Gemini surge](https://chipdispatch.com/articles/deepmind-chief-credits-recursive-self-improvement-for-gemini-surge)
- [Investing.com — Morgan Stanley picks Broadcom over Nvidia as Top Pick](https://www.investing.com/news/stock-market-news/morgan-stanley-just-picked-this-ai-chip-stock-over-nvidia-as-its-new-top-pick-5055390)
- [VolumeBrief — Why did GOOGL stock jump? 2026-11-30](https://www.volumebrief.com/stocks/GOOGL)
- [CNBC — 10-year Treasury yield steady on final November trading day](https://www.cnbc.com/2026/11/30/us-treasurys-bonds-yields.html)
- [CNBC — Fed's preferred inflation gauge accelerated to 3.8% in October](https://www.cnbc.com/2026/11/25/pce-inflation-report-october-2026.html)
