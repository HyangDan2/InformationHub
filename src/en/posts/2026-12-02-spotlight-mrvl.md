---
title: "US Markets Spotlight · MRVL — 84% of revenue is data centre, and the open questions are margin and dilution"
date: 2026-12-02T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Marvell reported fiscal third-quarter revenue of $3.155 billion, up 52% from a year earlier, and non-GAAP earnings of $1.11 a share. Data centre revenue rose 75% to $2.650 billion, or 84% of the total, and fourth-quarter guidance of $3.9 billion plus or minus 5% and $1.47 of earnings plus or minus 9 cents came in 4% to 8% above consensus. The company also raised, again, the roughly $20 billion fiscal 2028 revenue outlook it set at its October investor day. Yet the stock closed 6.03% higher at $153.67 and slipped about 2% after hours. Gross margin fell to 58.4% from 59.7% a year earlier, and the $115 billion all-stock acquisition of Lumentum is unfinished, leaving the questions of dilution and integration open. The stock fell 26% in November and is up 80% this year."
tickers: ["MRVL", "LITE", "AVGO", "NVDA", "AMD", "MU", "TSM", "GOOGL", "AMZN", "MSFT", "META", "ANET", "CRDO", "ALAB", "COHR"]
spotlight:
  snapshot:
    - { label: "Close", value: "$153.67", note: "+6.03% · about 2% lower after hours", tone: "up" }
    - { label: "Market cap", value: "About $138B", note: "On 901 million basic shares" }
    - { label: "Q3 revenue", value: "$3.155B", note: "+52% · a record quarter", tone: "up" }
    - { label: "Data centre revenue", value: "$2.650B", note: "+75% · 84% of revenue", tone: "up" }
    - { label: "Q3 non-GAAP EPS", value: "$1.11", note: "Against $1.10 expected" }
    - { label: "Non-GAAP gross margin", value: "58.4%", note: "From 59.7% a year ago and 58.9% in Q2", tone: "down" }
    - { label: "Q3 operating cash flow", value: "$775.5M", note: "A record", tone: "up" }
    - { label: "Q4 revenue guide", value: "$3.9B ±5%", note: "Consensus $3.73B", tone: "up" }
    - { label: "Q4 non-GAAP EPS guide", value: "$1.47 ±0.09", note: "Consensus $1.36", tone: "up" }
    - { label: "Fiscal 2028 revenue", value: "About $20B", note: "Raised again from October" }
    - { label: "Lumentum consideration", value: "$115B", note: "All stock · 4.5 shares per LITE share" }
    - { label: "FY2031 EPS target", value: "Over $35", note: "Versus over $30 stand-alone" }
  charts:
    - title: "Quarterly revenue"
      unit: "$bn"
      caption: "Revenue went from $2.0745 billion to $3.1555 billion in a year. Growth reached 52%, more than doubling the pace, and the company guided the fourth quarter to $3.9 billion. That is 76% above the same quarter a year earlier ($2.2187 billion), in a quarter when data centre revenue is expected to more than double year over year."
      rows:
        - { label: "Q3 2025", sub: "reported", value: 2.07, digits: 2, note: "+20%" }
        - { label: "Q4 2025", sub: "reported", value: 2.22, digits: 2, note: "+22%" }
        - { label: "Q1 2026", sub: "reported", value: 2.42, digits: 2, note: "+27%" }
        - { label: "Q2 2026", sub: "reported", value: 2.74, digits: 2, note: "+37%" }
        - { label: "Q3 2026", sub: "reported", value: 3.16, digits: 2, note: "+52%", subject: true }
        - { label: "Q4 2026", sub: "guided", value: 3.90, digits: 2, note: "+76%" }
    - title: "Data centre revenue"
      unit: "$bn"
      caption: "Growth widened from 21% to 75%. Custom XPUs (the Amazon Trainium and Microsoft Maia families), optical interconnect at 800G and 1.6T PAM4, switching and data centre storage all grew together. In the fourth quarter this business is expected to more than double year over year."
      rows:
        - { label: "Q3 2025", sub: "reported", value: 1.52, digits: 2, note: "+21%" }
        - { label: "Q4 2025", sub: "reported", value: 1.65, digits: 2, note: "+21%" }
        - { label: "Q1 2026", sub: "reported", value: 1.83, digits: 2, note: "+23%" }
        - { label: "Q2 2026", sub: "reported", value: 2.17, digits: 2, note: "+46%" }
        - { label: "Q3 2026", sub: "reported", value: 2.65, digits: 2, note: "+75%", subject: true }
    - title: "Data centre share of revenue"
      unit: "%"
      caption: "From 73% to 84% in a year. Communications and other fell 9% to $504.8 million in the third quarter. The concentration that produced the growth also means there is a thin second leg to stand on if hyperscaler orders turn."
      rows:
        - { label: "Q3 2025", sub: "reported", value: 73, digits: 0, note: "reported" }
        - { label: "Q4 2025", sub: "reported", value: 74, digits: 0, note: "reported" }
        - { label: "Q1 2026", sub: "reported", value: 76, digits: 0, note: "reported" }
        - { label: "Q2 2026", sub: "reported", value: 79, digits: 0, note: "reported" }
        - { label: "Q3 2026", sub: "reported", value: 84, digits: 0, note: "reported", subject: true }
watchItems:
  - tag: "Margin"
    tone: "down"
    title: "Revenue up 52%, gross margin down 1.3 points"
    detail: "Non-GAAP gross margin was 58.4% in the third quarter, below 59.7% a year earlier and 58.9% in the prior quarter. Custom silicon carries high development costs, and the few customers who order enormous volumes hold pricing leverage. The company guides to 59.0-60.0% for the fourth quarter. If that does not hold, the picture becomes a company whose revenue growth does not reach operating income. The next report is in late February or early March 2027."
    when: "Late February 2027 Q4 report"
  - tag: "Deal"
    tone: "flat"
    title: "Lumentum at $115 billion — the timetable moved up, the dilution did not go away"
    detail: "Lumentum holders receive 4.5 Marvell shares per share and will own 33% of the combined company, with existing Marvell holders at 67%. Marvell now targets closing by the end of calendar 2027, pulled forward from the first half of 2028, and set a combined fiscal 2031 non-GAAP EPS target of more than $35 against more than $30 stand-alone. On a pro forma basis the combined company has $17.7 billion of annualised revenue at a 39% non-GAAP operating margin, and one quarter further out more than $21 billion at a margin in the low 40s. The 33% is the catch: more shares dilute per-share numbers, and shareholder votes and regulatory approvals remain."
    when: "Target close by end of calendar 2027"
  - tag: "Competition"
    tone: "flat"
    title: "Two companies hold 95% of custom AI silicon; Marvell has 10-12%"
    detail: "Broadcom has 80-85% and Marvell 10-12% of custom AI chip design, a duopoly of more than 95%. Broadcom has co-designed Google's TPUs for seven generations, carries a $73 billion AI backlog and targets $100 billion of annual AI chip revenue in 2027. Marvell started with Amazon and Microsoft, added a multiyear technology supply agreement with Google in August, and says it supplies custom silicon to all four major U.S. hyperscalers. Hyperscalers keep adding suppliers, though, and Qualcomm's tie-up with Amazon is one example."
    when: "Design win cycle · Broadcom's 2027 target"
  - tag: "Flows"
    tone: "down"
    title: "Options priced a 10% move; the reaction was 2%"
    detail: "Ahead of the print, options implied a move of about 10.7%, against an average absolute reaction of 9.9% over the last four reports. The result was about 2% after hours. In August the stock fell 10.3% after a beat, so this name has been trading on guidance, dilution and margin rather than on the quarter. Morgan Stanley cut its target to $196 from $300, Susquehanna to $225 and Cantor to $200; RBC kept $250. The $295-305 average target still contains pre-cut numbers and should be read with care."
    when: "Late February 2027 next report"
  - tag: "Share price"
    tone: "flat"
    title: "Down 26% in November, still up 80% this year"
    detail: "The stock fell 26% in November on dilution worries around Lumentum, the AI capex debate and rising yields, and is still up 80% year to date. It closed the regular session on the report day at $153.67, up 6.03%, after trading between $146.79 and $155.57. A 10% range in a day."
    when: "Year-end flows · December 18 expiry"
  - tag: "Partner"
    tone: "up"
    title: "Nvidia put in $2 billion and plugged Marvell into NVLink"
    detail: "On March 31 Nvidia invested $2 billion in Marvell and formed an NVLink Fusion partnership, letting customers attach their custom XPUs to Nvidia racks using Marvell's silicon and scale-up networking. Competitor and ecosystem partner at once is the clearest description of where this company sits. It also means the relationship can move with Nvidia's own supply situation, and export controls and China rules reach Marvell indirectly."
    when: "Checked each quarter"
sources:
  - label: "Marvell Investor Relations — Third Quarter of Fiscal Year 2027 financial results"
    url: "https://www.businesswire.com/news/home/20261201757612/en/Marvell-Technology-Inc.-Reports-Third-Quarter-of-Fiscal-Year-2027-Financial-Results-and-Provides-Update-on-Lumentum-Transaction"
  - label: "Marvell Investor Relations — Q3 FY2027 earnings conference call"
    url: "https://investor.marvell.com/news-events/ir-calendar/detail/20261201-q3-2027-marvell-technology-inc-earnings-conference-call"
  - label: "Marvell Investor Relations — Fourth quarter and fiscal year 2026 financial results"
    url: "https://investor.marvell.com/news-events/press-releases/detail/1011/marvell-technology-inc-reports-fourth-quarter-and-fiscal-year-2026-financial-results"
  - label: "Marvell Investors — FY26 and Q4 FY26 financial and business results"
    url: "https://investor.marvell.com/_assets/_c8b5c7be7627f26c20be25056bbe4c06/marvell/db/3735/35341/file/2026_03_05_Marvell_Q4_FY26_financial_business_results_FINAL.pdf"
  - label: "Marvell — Second quarter fiscal 2027 results (8-K exhibit 99.1)"
    url: "https://investor.marvell.com/sec-filings/all-sec-filings/content/0001835632-26-000022/q227_8kx812026ex-991.htm"
  - label: "Marvell and Lumentum — Combination press release"
    url: "https://investor.marvell.com/news-events/press-releases/detail/1040/marvell-and-lumentum-to-combine-creating-a-category-leader-in-ai-connectivity"
  - label: "SEC — Form 425, joint call transcript on the Lumentum transaction"
    url: "https://investor.marvell.com/sec-filings/all-sec-filings/content/0001193125-26-443876/0001193125-26-443876.pdf"
  - label: "SEC — Form 8-K, Lumentum merger agreement"
    url: "https://investor.marvell.com/sec-filings/all-sec-filings/content/0001193125-26-442717/0001193125-26-442717.pdf"
  - label: "Investing.com — Marvell beats Q3 estimates, Q4 revenue outlook tops consensus"
    url: "https://www.investing.com/news/stock-market-news/marvell-beats-q3-estimates-q4-revenue-outlook-tops-consensus-5059616"
  - label: "Reuters (StreetInsider) — Marvell forecasts quarterly revenue largely above estimates"
    url: "https://www.streetinsider.com/Reuters/Marvell+forecasts+quarterly+revenue+largely+above+estimates/27421965.html"
  - label: "AskTraders — Marvell stock slips despite guiding revenue above forecasts"
    url: "https://www.asktraders.com/analysis/marvell-stock-slips-despite-guiding-revenue-above-forecasts/"
  - label: "TipRanks — Marvell stock slips after topping Q3 estimates and guidance"
    url: "https://www.tipranks.com/news/marvell-stock-slips-after-topping-q3-estimates-and-guidance"
  - label: "TipRanks — Marvell Q3 earnings preview and analyst targets"
    url: "https://www.tipranks.com/news/marvell-q3-earnings-preview-heres-what-analysts-and-options-traders-expect"
  - label: "Tradingpedia — Marvell faces split Wall Street signals before Q3"
    url: "https://www.tradingpedia.com/2026/12/01/marvell-faces-split-wall-street-signals-before-q3/"
  - label: "Marvell — NVIDIA AI ecosystem expands as Marvell joins through NVLink Fusion"
    url: "https://www.marvell.com/company/newsroom/nvidia-ai-ecosystem-expands-marvell-joins-forces-through-nvlink-fusion.html"
  - label: "Tom's Hardware — Nvidia invests $2 billion in Marvell"
    url: "https://www.tomshardware.com/tech-industry/nvidia-invests-2-billion-in-marvell-to-deepen-nvlink-fusion-partnership"
  - label: "Tom's Hardware — The custom AI ASIC state of play"
    url: "https://www.tomshardware.com/tech-industry/semiconductors/custom-ai-asics-examined-from-broadcom-to-mtia"
  - label: "CNBC — Marvell shares have soared; CEO says it works with everybody"
    url: "https://www.cnbc.com/2026/09/08/marvell-shares-soared-ceo.html"
  - label: "StockAnalysis — Marvell investor day 2026 transcript summary"
    url: "https://stockanalysis.com/stocks/mrvl/transcripts/"
  - label: "exa.ai — MRVL quote, December 1, 2026"
    url: "https://exa.ai/library/markets/stocks/MRVL"
---

## The company and where it sits in the value chain

Marvell is a data infrastructure semiconductor company based in Santa Clara, with two end markets: data centre, and communications and other. Data centre breaks into four lines: designing and supplying the custom accelerators hyperscalers build for themselves, the DSPs and data centre interconnect modules behind 800G and 1.6T optical transceivers, Ethernet switching, and storage controllers for data centres. Communications and other, which covers telecom equipment, enterprise networking and automotive and industrial, produced $504.8 million of revenue in the third quarter.

Its place in the value chain is unusual: it does not sell a general-purpose chip and it does not buy one. It designs the chip somebody else will own. Where Nvidia sells general-purpose GPUs, Marvell designs the silicon Amazon and Microsoft build around their own workloads — the Trainium and Maia families are the best-known examples — and in August it signed a multiyear technology supply agreement with Google, long Broadcom's most important custom-chip customer. The company says it supplies custom silicon to all four major U.S. hyperscalers. TSMC manufactures; Marvell owns the design, the software and the packaging work.

The competitive map is simple. Custom AI chip design is a duopoly: Broadcom at 80-85% and Marvell at 10-12%, more than 95% between them. Broadcom has co-designed Google's TPUs for seven generations and carries a $73 billion AI backlog; Marvell cites 18 design wins and more than 50 new opportunities and targets a 20% share by fiscal 2028. In March, Nvidia invested $2 billion and formed an NVLink Fusion partnership, letting customers attach custom XPUs to Nvidia racks using Marvell silicon and scale-up networking. That opens Nvidia's ecosystem to Marvell's customers and ties Marvell to Nvidia's. Competitor and partner at once is the clearest description of where this company stands.

Last month added another layer. On November 1, Marvell agreed to acquire Lumentum in an all-stock deal valued at $115 billion on an enterprise basis, at 4.5 Marvell shares per Lumentum share. Lumentum makes high-performance lasers, optical transceivers, optical circuit switching and compound semiconductors. Marvell owns the electrical side — DSPs and the chips that drive signals; Lumentum owns the parts that turn those signals into light. Combined, the company can design from XPU through switch and from electrical through optical under one roof, and it puts the combined market at $550 billion in 2030, $60 billion more than the sum of the two stand-alone opportunities.

## Results and numbers

Third-quarter revenue was <strong>$3.1555 billion</strong>, up 52% year over year and 15% sequentially, a record. It came in $5.2 million above the midpoint of the guidance given in August. Growth has now accelerated for five straight quarters, from 20% to 22%, 27%, 37% and 52%. With fiscal 2026 revenue at $8.195 billion, up 42%, the company earned roughly one and a half times that year's average quarter in three months.

The weight is data centre. Revenue there was <strong>$2.6504 billion</strong>, up 75%, and <strong>84%</strong> of the total, against 73% a year earlier. Optical interconnect grew on 800G demand and the first 1.6T revenue, alongside custom silicon, switching and storage. Switch revenue passed $300 million in fiscal 2026 and is expected to pass $600 million in fiscal 2027. Communications and other fell 9% to $504.8 million as customer inventory digestion continued.

Profitability moved the other way. GAAP gross margin was 52.8% and non-GAAP <strong>58.4%</strong>, down from 59.7% a year earlier and 58.9% in the prior quarter: as custom silicon becomes a larger share, development cost and customer leverage press on margin. Net income was $693.1 million GAAP, or $0.75 a share, and $1.025 billion non-GAAP, or <strong>$1.11</strong> a share, above the $1.10 consensus.

Cash improved. Operating cash flow was a record <strong>$775.5 million</strong> in the quarter, after a fiscal 2026 in which the company returned $2.245 billion to shareholders through buybacks and dividends.

Guidance was well above consensus. Fourth-quarter revenue is guided to <strong>$3.9 billion plus or minus 5%</strong>, more than 4% above the $3.73 billion consensus, with non-GAAP earnings of <strong>$1.47 plus or minus 9 cents</strong> against $1.36 expected. The top of the revenue range, $4.095 billion, is above the highest analyst estimate. Non-GAAP gross margin is guided back up to 59.0-60.0%. Data centre revenue is expected to more than double year over year in the quarter.

The annual outlook has been raised twice. In March the company pointed to fiscal 2027 revenue approaching $11 billion, up more than 30%. At its October 6 investor day it set a fiscal 2028 revenue outlook of about $20 billion. On Tuesday it raised that outlook again, saying much of it rests on supply already secured and bookings already taken.

## Overnight action and the competitive picture

The stock closed the regular session at <strong>$153.67 (+6.03%)</strong>, having opened at $150.44 and traded between $146.79 and $155.57, on 43.56 million shares. It had the tailwind of a 4.71% day for the SOX heading into the print. After the release it fell to $147.96, down 3.7% at the worst, and finished about 2% lower.

On the numbers there is little to fault: revenue slightly ahead, earnings in line, guidance 4% to 8% above consensus. Three things pushed the stock down anyway. First, it had already risen 6% in the regular session. Second, revenue came in $5.2 million above the midpoint of a guidance that matched the consensus almost exactly, so a small beat was not news. Third, gross margin fell to 58.4% from 59.7%, which leaves a question about the quality of growth. In August this stock fell 10.3% after a beat, and it has traded on the next quarter, margin and dilution ever since.

The Lumentum paperwork also came out. The company filed its Form S-4 registration statement and joint proxy and posted an updated transaction presentation. Two things were new. The closing target moved to the end of calendar 2027 from the first half of 2028, on the absence of competitive overlap, positive customer feedback and a record of closing acquisitions early. And the combined fiscal 2031 non-GAAP EPS target is more than $35, five dollars above the stand-alone target of more than $30. Set beside the pro forma $17.7 billion of annualised revenue at a 39% non-GAAP operating margin presented on the November 2 joint call, the intent is clear: this is being sold as a margin story, not just a scale story.

Competition has intensified. Broadcom is exploring up to $50 billion of financing to support OpenAI's custom chip purchases and has backstopped $42 billion for Anthropic, underwriting customers' purchasing power and taking their financial risk in exchange for orders. Marvell has taken the other position: not tied to one customer but working with all of them. Its chief executive has described the company as "the Switzerland of this entire market." The price of that position is a thin buffer when one customer's orders slow. Data centre was 84% of revenue, and within it a handful of hyperscaler custom programmes matter most; the company itself lists reliance on a few customers as a risk in the S-4.

Flows were part of Tuesday too. Analysts had cut targets into the print: Morgan Stanley to $196 from $300 (equal weight), Susquehanna to $225 (buy) and Cantor to $200, while RBC kept $250. The $295-305 average target still contains pre-cut numbers and should be read with care. November's 26% decline was those cuts, dilution worry and the AI capex debate arriving together.

That is the quarter and the day. In one sentence: growth is proven and the cost of that growth is still being calculated. Revenue growth has accelerated for five quarters, fourth-quarter guidance is more than 4% above consensus, and the fiscal 2028 outlook was raised again two months after it was set. Three questions remain.

The first is margin. Custom silicon grows revenue fast and margin slowly. Whether 58.4% was the low and whether the 59-60% fourth-quarter guide holds is the next test. If it breaks, the story becomes a company whose revenue grows faster than its profit, and the $11 billion and $20 billion outlooks lose weight with it.

The second is dilution. Lumentum holders will own 33% of the combined company. The fourth-quarter guidance assumes 922 million diluted shares against 901 million basic, 2.3% more. After closing that number rises in steps. The $35 fiscal 2031 EPS target assumes the post-merger share count, so a slow integration or weak synergies push per-share numbers back. Shareholder votes, regulatory approvals and the delivery of more than $1 billion of run-rate cost synergies are the gates.

The third is customer concentration. Data centre is 84% of revenue, and a few hyperscaler custom programmes are the bulk of it. Marvell has widened from Amazon and Microsoft to Google, but hyperscalers keep adding suppliers — Qualcomm's tie-up with Amazon is one example — and a design win that lasts years can be lost for years.

There are outside variables too. Export controls around Nvidia and China-related rules reach Marvell's customers indirectly. Rates hit the valuation directly: with the 10-year back above 5% at 5.056%, a $20 billion fiscal 2028 outlook read as distant growth compresses the multiple. Conversely, if the late-February report confirms $3.9 billion of revenue and a 59-60% margin together, the case for recovering November's 26% decline is in place.

This stock is the AI capex debate in miniature. When hyperscalers spend more on custom silicon, Marvell's bookings rise; when they spend less, the outlooks at Broadcom and Marvell come down together. Tuesday, with the SOX up 4.71% and this stock up 6.03%, showed the mechanism. The numbers this company reports next are not a single-stock matter.

## Checkpoints and risks

<!-- This list renders as cards from the watchItems frontmatter. -->

## Sources

- [Marvell Investor Relations — Third Quarter of Fiscal Year 2027 financial results](https://www.businesswire.com/news/home/20261201757612/en/Marvell-Technology-Inc.-Reports-Third-Quarter-of-Fiscal-Year-2027-Financial-Results-and-Provides-Update-on-Lumentum-Transaction)
- [Marvell Investor Relations — Q3 FY2027 earnings conference call](https://investor.marvell.com/news-events/ir-calendar/detail/20261201-q3-2027-marvell-technology-inc-earnings-conference-call)
- [Marvell Investor Relations — Fourth quarter and fiscal year 2026 financial results](https://investor.marvell.com/news-events/press-releases/detail/1011/marvell-technology-inc-reports-fourth-quarter-and-fiscal-year-2026-financial-results)
- [Marvell Investors — FY26 and Q4 FY26 financial and business results](https://investor.marvell.com/_assets/_c8b5c7be7627f26c20be25056bbe4c06/marvell/db/3735/35341/file/2026_03_05_Marvell_Q4_FY26_financial_business_results_FINAL.pdf)
- [Marvell — Second quarter fiscal 2027 results (8-K exhibit 99.1)](https://investor.marvell.com/sec-filings/all-sec-filings/content/0001835632-26-000022/q227_8kx812026ex-991.htm)
- [Marvell and Lumentum — Combination press release](https://investor.marvell.com/news-events/press-releases/detail/1040/marvell-and-lumentum-to-combine-creating-a-category-leader-in-ai-connectivity)
- [SEC — Form 425, joint call transcript on the Lumentum transaction](https://investor.marvell.com/sec-filings/all-sec-filings/content/0001193125-26-443876/0001193125-26-443876.pdf)
- [SEC — Form 8-K, Lumentum merger agreement](https://investor.marvell.com/sec-filings/all-sec-filings/content/0001193125-26-442717/0001193125-26-442717.pdf)
- [Investing.com — Marvell beats Q3 estimates, Q4 revenue outlook tops consensus](https://www.investing.com/news/stock-market-news/marvell-beats-q3-estimates-q4-revenue-outlook-tops-consensus-5059616)
- [Reuters (StreetInsider) — Marvell forecasts quarterly revenue largely above estimates](https://www.streetinsider.com/Reuters/Marvell+forecasts+quarterly+revenue+largely+above+estimates/27421965.html)
- [AskTraders — Marvell stock slips despite guiding revenue above forecasts](https://www.asktraders.com/analysis/marvell-stock-slips-despite-guiding-revenue-above-forecasts/)
- [TipRanks — Marvell stock slips after topping Q3 estimates and guidance](https://www.tipranks.com/news/marvell-stock-slips-after-topping-q3-estimates-and-guidance)
- [TipRanks — Marvell Q3 earnings preview and analyst targets](https://www.tipranks.com/news/marvell-q3-earnings-preview-heres-what-analysts-and-options-traders-expect)
- [Tradingpedia — Marvell faces split Wall Street signals before Q3](https://www.tradingpedia.com/2026/12/01/marvell-faces-split-wall-street-signals-before-q3/)
- [Marvell — NVIDIA AI ecosystem expands as Marvell joins through NVLink Fusion](https://www.marvell.com/company/newsroom/nvidia-ai-ecosystem-expands-marvell-joins-forces-through-nvlink-fusion.html)
- [Tom's Hardware — Nvidia invests $2 billion in Marvell](https://www.tomshardware.com/tech-industry/nvidia-invests-2-billion-in-marvell-to-deepen-nvlink-fusion-partnership)
- [Tom's Hardware — The custom AI ASIC state of play](https://www.tomshardware.com/tech-industry/semiconductors/custom-ai-asics-examined-from-broadcom-to-mtia)
- [CNBC — Marvell shares have soared; CEO says it works with everybody](https://www.cnbc.com/2026/09/08/marvell-shares-soared-ceo.html)
- [StockAnalysis — Marvell investor day 2026 transcript summary](https://stockanalysis.com/stocks/mrvl/transcripts/)
- [exa.ai — MRVL quote, December 1, 2026](https://exa.ai/library/markets/stocks/MRVL)
