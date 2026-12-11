---
title: "US Markets Spotlight · MU — December 17 is the day the memory cycle has to prove itself"
date: 2026-12-12T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Micron rose 6.62% to $756.75 on December 11 and led the semiconductor rebound. Its 52-week range is $221.69 to $1,255.00: up 188% over the past year and now about 40% below the high. Fiscal 2026 revenue was $133.19 billion, up 256% from a year earlier, with $54.23 billion booked in the fourth quarter alone. The bar for the fiscal first quarter, reported after the close on December 17, was set by the company on September 30: revenue of $61.5 billion, plus or minus $1.5 billion, a non-GAAP gross margin near 86.25% and non-GAAP earnings of $38.15 a share, plus or minus $1.00. The consensus is about $61.8 billion of revenue and $38.27 a share. The argument around this stock is not the numbers but the conditions behind them: high-bandwidth memory is booked through 2027 and 75% of 2027 supply is already contracted, yet how much customer deposits and long-term agreements cushion price, and whether capacity added after 2027 bends the cycle, are both tested on December 17. At $756.75 the stock trades at 10.2 times trailing earnings and 4.3 times forward earnings."
tickers: ["MU", "NVDA", "AVGO", "AMD", "TSM", "SKHY", "SSNLF", "SNDK"]
spotlight:
  snapshot:
    - { label: "Close", value: "$756.75", note: "+6.62% · $719.56-$764.42 on the day", tone: "up" }
    - { label: "Market cap", value: "About $858.9 billion", note: "About 40% below the $1,255 high", tone: "down" }
    - { label: "52-week range", value: "$221.69 - $1,255.00", note: "+188% over a year · 50-day average $819", tone: "flat" }
    - { label: "Next earnings", value: "December 17", note: "After the US close · fiscal Q1 2027", tone: "next" }
    - { label: "Q1 revenue guide", value: "$61.5 billion", note: "Plus or minus $1.5 billion · +355% year over year", tone: "up" }
    - { label: "Q1 EPS guide", value: "$38.15", note: "Non-GAAP · up from $33.42 in Q4", tone: "up" }
    - { label: "Q4 revenue", value: "$54.23 billion", note: "+379% year over year · net income $37.7 billion", tone: "up" }
    - { label: "Revenue, trailing 12 months", value: "$133.19 billion", note: "+256.3% year over year", tone: "up" }
    - { label: "Gross margin", value: "80.7%", note: "Operating margin 74.6% · net margin 63.8%", tone: "up" }
    - { label: "Free cash flow", value: "$58.96 billion", note: "Trailing 12 months · capex $30.7 billion", tone: "up" }
    - { label: "Net cash", value: "$68.27 billion", note: "$73.45 billion of cash · $5.18 billion of debt", tone: "up" }
    - { label: "Price/earnings", value: "10.2x", note: "4.3x forward · 14.6x price/FCF", tone: "flat" }
    - { label: "HBM share", value: "18%", note: "Q2 2026 revenue · SK Hynix 50%, Samsung 33%", tone: "flat" }
    - { label: "2027 supply pre-sold", value: "75%", note: "Company figure · 26 customer agreements, $32 billion of deposits and commitments", tone: "flat" }
  charts:
    - title: "Quarterly revenue and the Q1 guide"
      unit: "billion dollars"
      caption: "Revenue went from $13.6 billion in fiscal Q1 2026 to $54.2 billion in Q4, four times in four quarters. The $61.5 billion first-quarter guide is more than five times the $11.3 billion booked in the year-earlier quarter. That guide assumes a gross margin near 86.25%, and the company describes this quarter as the low point for margins in the fiscal year."
      rows:
        - { label: "FQ1 2026", sub: "Ended Nov 2025", value: 13.64, note: "+57%" }
        - { label: "FQ2 2026", sub: "Ended Feb 2026", value: 23.86, note: "+196%" }
        - { label: "FQ3 2026", sub: "Ended May 2026", value: 41.46, note: "+346%" }
        - { label: "FQ4 2026", sub: "Ended Sep 2026", value: 54.23, note: "+379%", subject: true }
        - { label: "FQ1 2027 guide", sub: "Ends Dec 2026", value: 61.50, digits: 1, note: "Plus or minus $1.5 billion" }
    - title: "Revenue by business unit, fiscal Q4"
      unit: "billion dollars"
      caption: "Of $54.2 billion in the fourth quarter, Core Data Center accounted for $18.0 billion, Cloud Memory $16.3 billion, Mobile and Client $13.1 billion and Automotive and Embedded $6.8 billion. The two data center units were 63%, up from 54% a year earlier. Mobile and Client, the most price-sensitive business, fell from 33% to 24% of revenue, which is the evidence cited for this cycle being built differently from the last one."
      rows:
        - { label: "Core Data Center", sub: "CDBU", value: 18.00, note: "33.2%" }
        - { label: "Cloud Memory", sub: "CMBU", value: 16.28, note: "30.0%" }
        - { label: "Mobile and Client", sub: "MCBU", value: 13.11, note: "24.2%" }
        - { label: "Automotive and Embedded", sub: "AEBU", value: 6.82, note: "12.6%" }
    - title: "Two months of price"
      unit: "dollars"
      caption: "The stock was $884.74 on October 30 and fell to $594.51 on November 20, briefly trading below $550 around Thanksgiving. It rose 11.11% to $739.08 on December 9 when the CHIPS Act buyback restriction lapsed, then closed at $756.75 on December 11. The 50-day average of $819.05 and the 200-day average of $792.69 both remain overhead."
      rows:
        - { label: "Oct 30", sub: "Near the high", value: 884.74, note: "-5.3%" }
        - { label: "Nov 12", sub: "Mid-November", value: 798.44, note: "-1.6%" }
        - { label: "Nov 20", sub: "The low", value: 594.51, note: "-13.9%" }
        - { label: "Nov 23", sub: "Bounce", value: 707.70, note: "+19.0%" }
        - { label: "Dec 9", sub: "Buyback restriction lifted", value: 739.08, note: "+11.1%" }
        - { label: "Dec 11", sub: "Chip rebound", value: 756.75, note: "+6.6%", subject: true }
watchItems:
  - tag: "Earnings"
    tone: "next"
    title: "December 17 — the company already set the bar at $61.5 billion, 86.25% and $38.15"
    detail: "On September 30, alongside its fourth-quarter results, the company guided the first quarter to $61.5 billion of revenue, plus or minus $1.5 billion, a non-GAAP gross margin near 86.25% and diluted earnings of $38.15 a share, plus or minus $1.00. The consensus sits slightly above at about $61.8 billion and $38.27. Read the margin first, not the revenue line: a revenue beat with a gross margin below 86.25% would mean more volume sold at lower prices, the first sign that the price side of this cycle has turned. The company describes this quarter as the low point for margins in the fiscal year."
    when: "After the close on December 17"
  - tag: "Contracts"
    tone: "flat"
    title: "26 long-term agreements and $32 billion — how far deposits hold the price"
    detail: "The company has signed 26 strategic customer agreements, mostly five-year terms, backed by about $32 billion in customer deposits and other financial commitments. The agreements carry volumes, minimum and maximum price bands, and take-or-pay provisions, and the company says even floor pricing yields gross margins above its peak quarterly margin in any past cycle. About 75% of 2027 supply is already contracted, with discussions extending into 2028. Deposits are collateral rather than revenue: a customer that meets minimum purchases gets the money back, and one that does not can forfeit part of it. Whether the deposit and commitment balance rises or flattens is the clearest read on who holds the pricing power."
    when: "December 17 · every quarter"
  - tag: "Price"
    tone: "down"
    title: "Expectations came down while the stock went up — the open question is capacity after 2027"
    detail: "Bernstein cut its rating this week, arguing the competitive advantage is already in the price, and several firms lowered their outlooks. Goldman Sachs went the other way, upgrading to buy from neutral, and RBC Capital's Srini Pajjuri said the DRAM upcycle is in its 15th quarter and could run four to five more, against a typical eight to nine. Friday's 6.62% gain suggests the market treated the cuts as priced. When and how much new supply arrives from 2027 decides how this argument ends."
    when: "2027 capacity plans · quarterly guidance"
  - tag: "HBM"
    tone: "flat"
    title: "An 18% share — booked through 2027, but a long way from first place"
    detail: "On second-quarter 2026 HBM revenue, SK Hynix held 50%, Samsung 33% and Micron 18%, down from 21% in the first quarter. The company says HBM is booked through calendar 2027 with visibility into 2028, and it sizes the market at about $35 billion in 2025 rising to about $100 billion in 2028. The technology path is HBM4 on a 1-beta node and HBM4E on an EUV-based 1-gamma node, with volume ramp scheduled for 2027. On December 17, the HBM revenue mix and whether the 1-gamma schedule has slipped matter more than the total."
    when: "December 17 · 2027 ramp"
  - tag: "Buyback"
    tone: "up"
    title: "A $35.16 billion repurchase authorization is live again — the limit lapsed December 9"
    detail: "Buybacks had been restricted since 2024 as a condition of CHIPS Act support. That restriction lapsed on December 9, restoring the board's $35.16 billion authorization, and the stock rose 11.11% that day. Much of this week's gain overlaps with that catalyst. Actual pace and size have not been disclosed, and buybacks compete with capital spending, the dividend and debt repayment for the same cash. The next check is the cash flow discussion on December 17 and subsequent filings."
    when: "December 17 · later filings"
  - tag: "Demand"
    tone: "flat"
    title: "68.6% of revenue is American — the regional mix is the geopolitical exposure"
    detail: "Of $133.19 billion in fiscal 2026 revenue, the United States accounted for $91.32 billion, or 68.6%, Taiwan for $16.95 billion, or 12.7%, mainland China for $8.34 billion, or 6.3%, and Hong Kong for $6.29 billion, or 4.7%. That means data center customers are concentrated in the US, and that Taiwan production and China sales sit in the path of regulation. How Commerce's November 19 export controls and China's push for memory self-sufficiency change this structure is the medium-term variable."
    when: "Every quarter"
sources:
  - label: "Micron — Reports record fiscal fourth-quarter and full-year 2026 results"
    url: "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx"
  - label: "The Benchmarque — Micron's December 17 test: the $61.5B guide, 18% of HBM and three cutoffs"
    url: "http://thebenchmarque.com/articles/2026-12-10-micron-mu-dec-17-2026-earnings-preview-hbm4-margin-audit"
  - label: "S&P Global Market Intelligence — Micron: a look at memory ahead of Q1 2027 earnings"
    url: "https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/micron-a-look-at-memory-ahead-of-q1-2027-earning"
  - label: "Benzinga — Micron earnings preview: Street expects $61.8 billion revenue, up 355%"
    url: "https://www.benzinga.com/trading-ideas/movers/26/12/64037162/micron-earnings-preview-street-expects-61-8-billion-revenue-up-355"
  - label: "Benzinga — Why Is Micron Stock Surging Friday?"
    url: "https://www.benzinga.com/trading-ideas/movers/26/12/64068546/why-is-micron-stock-surging-friday"
  - label: "MarketWatch — Micron's stock leads S&P 500 gainers as it rebounds from a bruising selloff"
    url: "https://www.marketwatch.com/story/microns-stock-is-bouncing-back-from-a-bruising-selloff-3a6e5089"
  - label: "TipRanks — Chip stocks Micron, SanDisk, Nvidia and AMD are rebounding in pre-market, December 11"
    url: "https://www.tipranks.com/news/chip-stocks-micron-sandisk-nvidia-and-amd-are-rebounding-in-pre-market-december-11-heres-why"
  - label: "FX Leaders — Micron's LPDDR6 launch adds momentum as MU stock faces key $770 resistance"
    url: "https://www.fxleaders.com/news/2026/12/11/microns-lpddr6-launch-adds-momentum-as-mu-stock-faces-key-770-resistance/"
  - label: "VLSI Korea — Micron must prove $61.5B revenue guidance on December 17"
    url: "https://www.vlsi.kr/en/micron-fq1-2027-earnings-test-en/"
  - label: "CNBC — Stock market news for Dec. 11, 2026"
    url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html"
  - label: "CNBC — Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others"
    url: "https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html"
  - label: "CNBC — Broadcom beats on earnings and issues strong guidance as AI chip sales soar 245%"
    url: "https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html"
  - label: "stockanalysis.com — Micron (MU) statistics and valuation"
    url: "https://stockanalysis.com/stocks/mu/statistics/"
  - label: "stockanalysis.com — Micron revenue by segment and geography"
    url: "https://stockanalysis.com/stocks/mu/revenue/"
  - label: "stockanalysis.com — Micron quarterly financials"
    url: "https://stockanalysis.com/stocks/mu/financials/?p=quarterly"
  - label: "stockanalysis.com — Micron (MU) stock price history"
    url: "https://stockanalysis.com/stocks/mu/history/"
---

## The company and where it sits in the chain

Micron makes memory and storage. DRAM is the heavier side of the business, and inside DRAM the high-bandwidth memory that sits next to AI accelerators is at the center of this cycle. Of $133.19 billion in fiscal 2026 revenue, ended September 3, <strong>Cloud Memory accounted for $43.09 billion, or 32.3%</strong>, <strong>Core Data Center for $37.59 billion, or 28.2%</strong>, Mobile and Client for $36.60 billion, or 27.5%, and Automotive and Embedded for $15.89 billion, or 11.9%. A year earlier Mobile and Client was the largest unit; now the two data center units are more than 60% of revenue.

In the chain, Micron's role is <strong>manufacturing</strong>. Nvidia and Broadcom design, TSMC prints, and Micron builds and stacks the memory that sits beside those chips. That puts its results on two hinges at once: accelerator shipments and the tightness of memory supply. At the UBS conference on December 1 and a forum on November 18, management said supply and demand would be tighter in 2027 and 2028 than in 2026. The other side is that capacity added after 2027 brings prices down first. Memory companies have repeated that pattern, which is why the claim that this cycle is different can only be proved with numbers.

The regional split is the geopolitical exposure. Fiscal 2026 revenue was <strong>$91.32 billion from the United States, or 68.6%</strong>, <strong>$16.95 billion from Taiwan, or 12.7%</strong>, $8.34 billion from mainland China, or 6.3%, $6.29 billion from Hong Kong, or 4.7%, $5.78 billion from the rest of Asia-Pacific, $2.07 billion from Japan and $1.72 billion from Europe. Most revenue comes from American customers while production is spread across Taiwan, Japan and Singapore. What Commerce's November 19 export controls do to that structure has not yet shown up in the numbers.

Competition has two layers. In high-bandwidth memory, SK Hynix and Samsung sit ahead: on second-quarter 2026 revenue the split was <strong>SK Hynix 50%, Samsung 33% and Micron 18%</strong>, down from 21% in the first quarter. In commodity DRAM the same three compete on price, and in NAND the rivals are Kioxia, SanDisk and Western Digital. SanDisk and Western Digital rose with Micron on December 11, but Micron moved the most. A five-year beta of 2.46 makes it one of the highest-amplitude names in the sector.

## Results and numbers

Fiscal fourth-quarter revenue, ended September 3, was <strong>$54.23 billion, up 379% from a year earlier</strong> and 30.8% above the prior quarter's $41.46 billion. GAAP net income was <strong>$37.70 billion</strong>, or $32.87 a diluted share; non-GAAP was $38.40 billion, or $33.42. Gross profit of $47.05 billion was an <strong>86.8% gross margin</strong>, and operating income of $43.75 billion was an 80.7% operating margin. A company that lost $1.5 billion in 2023 made $43.75 billion of operating profit in a single quarter two years later.

For the year: revenue of <strong>$133.19 billion, up 256.3%</strong>, net income of $84.97 billion and earnings of $74.33 a share. Gross margin was 80.7%, operating margin 74.6% and net margin 63.8%. Operating cash flow of $89.68 billion less $30.71 billion of capital spending left <strong>free cash flow of $58.96 billion</strong>, or 44.3% of revenue. With $73.45 billion of cash and investments against $5.18 billion of debt, <strong>net cash is $68.27 billion</strong>, or $60.16 a share. A memory maker that raises capital spending this hard and still builds net cash shows how strong this upcycle is.

The bar for December 17 is already set. The first-quarter guidance filed on September 30 calls for <strong>revenue of $61.5 billion, plus or minus $1.5 billion</strong>, a GAAP gross margin near 85.95% and a non-GAAP margin near <strong>86.25%</strong>, with diluted earnings of $38.15 a share, plus or minus $1.00. That is 13.4% sequential revenue growth at a gross margin slightly below the 86.8% just reported. Management describes this as the low point for margins in the fiscal year. The consensus is a little higher at about $61.8 billion and $38.27 a share.

The stock trades at a low multiple relative to those numbers. At $756.75 it is at <strong>10.2 times trailing earnings</strong>, 4.3 times forward earnings and 14.6 times free cash flow. The market value of about $858.9 billion sits roughly 40% below the 52-week high of $1,255. The stock is up 188% over the past year, and both the 50-day average of $819.05 and the 200-day average of $792.69 are above it, so the trend still points down. The relative strength index is 51.88. The market's doubt about how long peak-cycle earnings last is what that multiple reflects.

## Two months of price and the memory-cycle argument

Friday's session opened at $727.78, traded down to $719.56 and up to $764.42, and closed <strong>6.62% higher at $756.75</strong> on volume of 42.4 million shares against a 20-day average of 37.7 million. There was no new company filing. On a day the semiconductor index rose 4.24% with all 30 members higher, Micron gained the most among the large chip names, and a beta of 2.46 explains why.

The catalysts had already landed. On December 9 the buyback restriction tied to CHIPS Act support lapsed, restoring the board's <strong>$35.16 billion</strong> authorization, and the stock rose 11.11% that day. On the evening of December 10 the company said it had shipped the industry's first qualified samples of automotive-grade LPDDR6 DRAM, which offers about 80% more bandwidth than an equivalent LPDDR5X configuration.

Analysts moved the other way over the same stretch. Bernstein cut its rating on December 7, arguing DRAM's competitive advantage is already in the price, and several firms lowered their outlooks this week. Goldman Sachs upgraded to buy from neutral, and RBC Capital's Srini Pajjuri said the DRAM upcycle is in its 15th quarter and could continue for four to five more, against a typical eight to nine. Friday's 6.62% gain despite the cuts suggests the market treated them as already priced.

The argument reduces to three things. First, the quality of the earnings: the two data center units were 63% of fourth-quarter revenue, and the price-sensitive Mobile and Client share fell from 33% to 24%. If that mix holds, a drop in consumer demand no longer hits revenue the way it did in past cycles. Second, the thickness of the contracts: 26 strategic agreements, mostly five years, about $32 billion in deposits and commitments, and roughly 75% of 2027 supply pre-sold. If those agreements lock both volume and price bands, the floor under earnings is different even when spot prices wobble. Third, capacity after 2027: new supply pushes prices down first, and that moment marks the peak in earnings. Whether December 17 addresses those three in plain language sets the direction for the next two quarters.

## Checkpoints and risks

<!-- Rendered as cards from the frontmatter watchItems. -->

## Sources

- [Micron — Reports record fiscal fourth-quarter and full-year 2026 results](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx)
- [The Benchmarque — Micron's December 17 test: the $61.5B guide, 18% of HBM and three cutoffs](http://thebenchmarque.com/articles/2026-12-10-micron-mu-dec-17-2026-earnings-preview-hbm4-margin-audit)
- [S&P Global Market Intelligence — Micron: a look at memory ahead of Q1 2027 earnings](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/micron-a-look-at-memory-ahead-of-q1-2027-earning)
- [Benzinga — Micron earnings preview: Street expects $61.8 billion revenue, up 355%](https://www.benzinga.com/trading-ideas/movers/26/12/64037162/micron-earnings-preview-street-expects-61-8-billion-revenue-up-355)
- [Benzinga — Why Is Micron Stock Surging Friday?](https://www.benzinga.com/trading-ideas/movers/26/12/64068546/why-is-micron-stock-surging-friday)
- [MarketWatch — Micron's stock leads S&P 500 gainers as it rebounds from a bruising selloff](https://www.marketwatch.com/story/microns-stock-is-bouncing-back-from-a-bruising-selloff-3a6e5089)
- [TipRanks — Chip stocks Micron, SanDisk, Nvidia and AMD are rebounding in pre-market, December 11](https://www.tipranks.com/news/chip-stocks-micron-sandisk-nvidia-and-amd-are-rebounding-in-pre-market-december-11-heres-why)
- [FX Leaders — Micron's LPDDR6 launch adds momentum as MU stock faces key $770 resistance](https://www.fxleaders.com/news/2026/12/11/microns-lpddr6-launch-adds-momentum-as-mu-stock-faces-key-770-resistance/)
- [VLSI Korea — Micron must prove $61.5B revenue guidance on December 17](https://www.vlsi.kr/en/micron-fq1-2027-earnings-test-en/)
- [CNBC — Stock market news for Dec. 11, 2026](https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html)
- [CNBC — Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others](https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html)
- [CNBC — Broadcom beats on earnings and issues strong guidance as AI chip sales soar 245%](https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html)
- [stockanalysis.com — Micron (MU) statistics and valuation](https://stockanalysis.com/stocks/mu/statistics/)
- [stockanalysis.com — Micron revenue by segment and geography](https://stockanalysis.com/stocks/mu/revenue/)
- [stockanalysis.com — Micron quarterly financials](https://stockanalysis.com/stocks/mu/financials/?p=quarterly)
- [stockanalysis.com — Micron (MU) stock price history](https://stockanalysis.com/stocks/mu/history/)

*This report is for information only. It does not recommend buying or selling any security and does not substitute for an investment decision.*
