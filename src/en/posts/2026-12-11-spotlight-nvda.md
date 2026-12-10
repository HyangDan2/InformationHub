---
title: "US Markets Spotlight · NVDA — at its 52-week low, a $3 trillion company leaves three questions"
date: 2026-12-11T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Nvidia fell 5.46% to $125.57 on December 10, within 0.9% of its 52-week low of $124.50. That is 48% below its October high of $243.37 and down 31.5% over twelve months. The same day, the market absorbed the delayed 10-Q the company filed on December 9: investigations by the SEC, DOJ and Commerce Department, matters related to Megaspeed, material weaknesses in internal control over financial reporting, and a self-review of Taiwan shipments for export-control violations. The business numbers remain strong. Fiscal third-quarter revenue was $115.84 billion, up 103% from a year earlier, adjusted EPS of $2.68 beat estimates, and the fourth-quarter guide is $130 billion. The company raised its fiscal 2028 growth outlook to 75% from 70%. The problem is not the numbers but the conditions under which they hold: financing for data center partners, guidance that assumes zero China data center revenue, and investigations around senior management, all at once. At $125.57 the stock trades at 13.5 times trailing earnings and 8.7 times forward earnings."
tickers: ["NVDA", "AMD", "AVGO", "TSM", "MU", "MSFT", "GOOGL", "META", "AMZN", "ORCL", "CRWV", "NBIS", "INTC"]
spotlight:
  snapshot:
    - { label: "Close", value: "$125.57", note: "-5.46% · $125.08-$132.89 on the day", tone: "down" }
    - { label: "Market cap", value: "About $3.02 trillion", note: "About 48% below the October high", tone: "down" }
    - { label: "52-week range", value: "$124.50 - $243.37", note: "0.9% above the low · -31.5% over a year", tone: "down" }
    - { label: "Q3 revenue", value: "$115.84 billion", note: "+103% year over year · above the $109.1 billion consensus", tone: "up" }
    - { label: "Q3 adjusted EPS", value: "$2.68", note: "Above the $2.48 consensus", tone: "up" }
    - { label: "Q4 revenue guide", value: "$130 billion", note: "+90% year over year · above the $125.1 billion consensus", tone: "up" }
    - { label: "FY2028 growth outlook", value: "75%", note: "Raised from 70% · company guidance", tone: "up" }
    - { label: "Revenue, trailing 12 months", value: "$361.8 billion", note: "+93.3% year over year", tone: "up" }
    - { label: "Net income, trailing 12 months", value: "$226.3 billion", note: "EPS $9.31", tone: "up" }
    - { label: "Gross margin", value: "74.9%", note: "Operating margin 66.1% · net margin 62.5%", tone: "up" }
    - { label: "Free cash flow", value: "$148.7 billion", note: "Trailing 12 months · 41% of revenue", tone: "up" }
    - { label: "Price/earnings", value: "13.5x", note: "8.7x forward · 20.2x price/FCF", tone: "flat" }
    - { label: "Relative strength index", value: "31.4", note: "5-year beta 2.32 · 20-day average volume 363 million", tone: "flat" }
    - { label: "China, Hong Kong and Taiwan revenue", value: "$41.35 billion", note: "36% of Q3 revenue", tone: "flat" }
  charts:
    - title: "Annual revenue and the Q4 guide, annualized"
      unit: "billion dollars"
      caption: "Revenue went from $60.9 billion in fiscal 2024 to $215.9 billion in fiscal 2026 and $361.8 billion over the last twelve months. Annualizing the $130 billion fourth-quarter guide gives $520 billion, four times what the company booked in fiscal 2025. That guide, however, includes no China data center revenue at all."
      rows:
        - { label: "FY2024", sub: "Ended Jan 2024", value: 60.9, digits: 1, note: "+126%" }
        - { label: "FY2025", sub: "Ended Jan 2025", value: 130.5, digits: 1, note: "+114%" }
        - { label: "FY2026", sub: "Ended Jan 2026", value: 215.9, digits: 1, note: "+65%" }
        - { label: "Trailing 12M", sub: "Through Oct 2026", value: 361.8, digits: 1, note: "+93%", subject: true }
        - { label: "Q4 guide, annualized", sub: "Ends Jan 2027", value: 520.0, digits: 1, note: "Calculated from guidance" }
    - title: "Two months of price"
      unit: "dollars"
      caption: "The stock was $230.86 on October 1, $204.64 at the end of October and $125.53 by November 20. On November 23 it jumped 31.5% to $165.05 on the CEO's return, then slid back to $125.57 on December 10, almost exactly the November 20 close. The intraday low of $125.08 came within 1% of the 52-week low of $124.50."
      rows:
        - { label: "Oct 1", sub: "Near the high", value: 230.86, note: "-0.8%" }
        - { label: "Oct 30", sub: "End of October", value: 204.64, note: "-4.2%" }
        - { label: "Nov 20", sub: "After CEO resignation", value: 125.53, note: "-14.0% · 52-week low" }
        - { label: "Nov 23", sub: "CEO reinstated", value: 165.05, note: "+31.5%" }
        - { label: "Nov 30", sub: "End of November", value: 152.55, note: "+1.4%" }
        - { label: "Dec 10", sub: "10-Q and testimony", value: 125.57, note: "-5.5%", subject: true }
    - title: "Fiscal 2026 revenue by region"
      unit: "billion dollars"
      caption: "In fiscal 2026 the United States accounted for $149.62 billion, or 69.3% of revenue, Taiwan for $42.35 billion, or 19.6%, and China with Hong Kong for $19.68 billion, or 9.1%. Taiwan and China together were 28.7%. The 10-Q said China, Hong Kong and Taiwan revenue was $41.35 billion in the third quarter, or 36% of the total, and that the top five direct customers in Taiwan generated 91% of regional revenue. The regional split is the geopolitical exposure."
      rows:
        - { label: "United States", sub: "FY2026", value: 149.62, digits: 1, note: "69.3%" }
        - { label: "Taiwan", sub: "FY2026", value: 42.35, digits: 1, note: "19.6%" }
        - { label: "China and Hong Kong", sub: "FY2026", value: 19.68, digits: 1, note: "9.1%" }
        - { label: "Other", sub: "FY2026", value: 4.30, digits: 1, note: "2.0%" }
watchItems:
  - tag: "Investigations"
    tone: "down"
    title: "What the 10-Q says — three investigations, a material weakness, and the February annual report"
    detail: "According to the 10-Q, the SEC and several state authorities are investigating the company, and the DOJ and Commerce Department are examining matters related to Megaspeed and other issues including the board's decisions. The company identified material weaknesses in internal control over financial reporting but said prior financials do not need restating. It did say investors can no longer rely on the auditor's conclusions in the annual report, and that it is reviewing Taiwan shipments for export-control violations and will self-report any it finds. It added that fines could be material and that additional due diligence could suspend or cancel sales. The next document is the annual report in February 2027."
    when: "FY2026 annual report in February"
  - tag: "China"
    tone: "down"
    title: "A guide built on zero China revenue — what is left is the Taiwan line"
    detail: "The company said its fourth-quarter guide assumes no China data center compute revenue at all. After Commerce moved on November 16 to close a route that let Chinese companies lease Nvidia equipment located abroad, the remaining China exposure is largely indirect. Third-quarter China, Hong Kong and Taiwan revenue was $41.35 billion, or 36% of the total, and the top five customers in Taiwan took 91% of regional revenue. Zeroing out China protects the guide for now, but if regulation reaches the Taiwan side the premise itself weakens."
    when: "Export-control rules · February results"
  - tag: "Demand"
    tone: "down"
    title: "The partners' funding line — a risk the company acknowledged for the first time"
    detail: "The 10-Q said data center partners are struggling to secure financing, land and power for their projects. It is the first time the company has disclosed financing risk in the buildout. Nscale's December 10 halt of a West Virginia campus for Anthropic fits the same pattern. The company said it will rigorously evaluate future investments and guarantees. Among its holdings, the stake in Anthropic carries $12.7 billion of unrealized gains. If customers cannot raise money, revenue and investment gains weaken together."
    when: "December project notices · 2027 capex plans"
  - tag: "Supply"
    tone: "flat"
    title: "Advanced packaging and memory — the bottleneck that shifts revenue between quarters"
    detail: "Supply, not demand, sets the guide. If advanced packaging, high-bandwidth memory or foundry allocations slip, revenue moves between quarters, and the gap between guidance and actuals lands in the stock. Micron trading up to $776 before closing at $709 on December 10, and TSMC falling 4.8% despite reporting 63.5% November growth, both show that prices inside the supply chain move on their own."
    when: "Every quarter"
  - tag: "Competition"
    tone: "flat"
    title: "Custom silicon versus general accelerators — the question Broadcom's raise posed"
    detail: "Broadcom raised its fiscal 2027 AI revenue outlook to $125 billion on December 10 and was the only tech name to rise. It builds chips designed by Google, Meta, Anthropic and OpenAI for their own workloads. Those custom chips and Nvidia's general-purpose accelerators are not substitutes; they divide the same capital budgets. The open question for 2027 is where Nvidia's share stops growing as cloud operators shift more volume to their own designs."
    when: "2027 customer orders"
  - tag: "Price"
    tone: "next"
    title: "$124.50 — whether the 52-week low holds"
    detail: "The 52-week closing low is $125.53 from November 20, and the intraday low is $124.50. The December 10 close of $125.57 sits between the two. At this price the stock trades at 13.5 times trailing earnings, 8.7 times forward earnings and 20.2 times free cash flow. It remains below its 50-day average of $186.93 and 200-day average of $200.53, so the trend still points down. Volume on December 10 was 256.2 million shares, below the 20-day average of 363.0 million. Whether volume dries up or expands near the low is the next marker."
    when: "Through December"
sources:
  - label: "CNBC — Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others"
    url: "https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html"
  - label: "Nvidia — Form 10-Q for the quarter ended October 25, 2026 (SEC EDGAR)"
    url: "https://www.sec.gov/ix?doc=/Archives/edgar/data/0001045810/000104581026000100/nvda-20261207.htm"
  - label: "CNBC — Nvidia Q3 2027 earnings report"
    url: "https://www.cnbc.com/2026/11/17/nvidia-nvda-earnings-report-q3-2027.html"
  - label: "CNBC — Nvidia CEO Jensen Huang to make third congressional appearance in 10 days"
    url: "https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html"
  - label: "CNBC — Stock market news for Dec. 10, 2026"
    url: "https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html"
  - label: "CNBC — Stocks making the biggest moves Thursday"
    url: "https://www.cnbc.com/2026/12/10/stocks-moving-the-most-today-live-updates.html"
  - label: "CNBC — Broadcom beats on earnings and issues strong guidance as AI chip sales soar 245%"
    url: "https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html"
  - label: "Reuters (MSN) — Wall St tumbles almost 3% as AI fears jolt tech, more rate hikes seen"
    url: "https://www.msn.com/en-us/money/top-stocks/wall-st-tumbles-almost-3-as-ai-fears-jolt-tech-more-rate-hikes-seen/ar-AA2jipET"
  - label: "Yahoo Finance — Stock market today: Dow falls 1,500 points, S&P 500 and Nasdaq tank as Fed, AI angst returns"
    url: "https://finance.yahoo.com/markets/live/stock-market-today-dow-sp-500-nasdaq-futures-slide-ahead-of-cpi-report-jensen-huangs-congressional-hearing-124534215.html"
  - label: "TSMC — November 2026 revenue report"
    url: "https://pr.tsmc.com/english/news/3361"
  - label: "stockanalysis.com — Nvidia (NVDA) stock price history"
    url: "https://stockanalysis.com/stocks/nvda/history/"
  - label: "stockanalysis.com — Nvidia (NVDA) statistics and valuation"
    url: "https://stockanalysis.com/stocks/nvda/statistics/"
  - label: "stockanalysis.com — Nvidia revenue by segment and geography"
    url: "https://stockanalysis.com/stocks/nvda/revenue/"
  - label: "stockanalysis.com — Nvidia (NVDA) stock price and 52-week range"
    url: "https://stockanalysis.com/stocks/nvda/"
---

## The company and where it sits in the chain

Nvidia runs two businesses inside one company. Compute and networking builds data center accelerators, the networking that ties thousands of them into a single computer, and automotive computing. Graphics builds GPUs for gaming and workstations. Of $215.9 billion in fiscal 2026 revenue, <strong>compute and networking accounted for $193.48 billion, or 89.6%</strong>, and graphics for $22.46 billion, or 10.4%. That mix is why the company calls itself a data center-scale AI infrastructure business.

In the value chain Nvidia sits in <strong>design and software</strong>. It does not manufacture chips; TSMC does. High-bandwidth memory comes from Micron, SK Hynix and others, which is why advanced packaging and foundry allocations are the bottlenecks. Below it sit a handful of very large customers. According to the 10-Q, US revenue was $72.9 billion in the third quarter, the largest region, and the top five direct customers in the US accounted for 76% of US revenue, down from 85% a year earlier. Concentration has eased slightly but a few customers' order timing still swings a quarter.

The regional structure is the geopolitical exposure. Fiscal 2026 revenue was <strong>$149.62 billion in the US (69.3%)</strong>, <strong>$42.35 billion in Taiwan (19.6%)</strong>, <strong>$19.68 billion in China and Hong Kong (9.1%)</strong>, and $4.30 billion elsewhere (2.0%). The 10-Q said China, Hong Kong and Taiwan together produced $41.35 billion in the third quarter, 36% of revenue, and that the top five direct customers in Taiwan generated 91% of regional revenue. A third of sales comes from a region where regulation and supply chains overlap.

## Results and numbers

Fiscal third-quarter revenue, for the period ended October 25, was <strong>$115.84 billion, up 103% from a year earlier</strong>, well above the $109.1 billion consensus. Adjusted earnings per share were <strong>$2.68</strong> against a $2.48 consensus. Those numbers were produced in a quarter when the chief executive was changing.

The guidance mattered more. The company guided the fourth quarter to <strong>about $130 billion</strong>, up 90% from a year earlier and above the $125.1 billion consensus, and said the outlook includes <strong>no China data center compute revenue at all</strong>. The fiscal 2028 growth outlook rose to <strong>75% from 70%</strong>.

Profitability held as the company scaled. Revenue over the last twelve months was <strong>$361.8 billion, up 93.3%</strong>, net income $226.3 billion and earnings per share $9.31. Gross margin was 74.9%, operating margin 66.1% and net margin 62.5%. Operating cash flow of $158.86 billion less $10.14 billion of capital spending left <strong>$148.7 billion of free cash flow</strong>. The company holds $97.73 billion of cash against $38.71 billion of debt, a net cash position of $59.0 billion. As a design company it spends barely $10 billion a year on capital equipment even as revenue doubles.

The stock moves the other way. At $125.57 it trades at <strong>13.5 times trailing earnings</strong>, 8.7 times forward earnings and 20.2 times free cash flow. Market value is about $3.02 trillion, 48% below the October high of $243.37, and the shares are down 31.5% over twelve months. Both the 50-day average of $186.93 and the 200-day average of $200.53 sit above the price. The relative strength index is 31.4.

## Thursday's move and the competitive picture

The stock opened at $130.74, traded as high as $132.89, fell to <strong>$125.08 and closed at $125.57, down 5.46%</strong>. Volume was 256.2 million shares against a 20-day average of 363.0 million. The 52-week closing low is $125.53 from November 20, so the close was effectively the lowest of the year.

What set the price was a filing, not results. The 10-Q filed late on December 9 disclosed <strong>investigations by the SEC and several state authorities, the Justice Department and the Commerce Department</strong>. The matters include Megaspeed, the conduct and relationships of senior management and the board's decisions. The company said it identified <strong>material weaknesses</strong> in internal control over financial reporting. It said prior financial statements do not need restating but that investors can no longer rely on the auditor's conclusions in the annual report. It also said it is reviewing Taiwan shipments for possible export-control violations and will self-report, and that penalties could be material. A separate 8-K set the reinstated chief executive's salary at $1 and granted four senior executives, including the CFO, $15 million in equity each. Jensen Huang testified behind closed doors to the House Intelligence Committee the same day, his third congressional appearance in ten days.

Competition runs on two levels. AMD competes for the same general-purpose accelerator demand, and Broadcom builds custom chips for cloud operators who design their own. On December 10 Broadcom raised its fiscal 2027 AI revenue outlook to $125 billion and was the only tech name to rise, while AMD fell 6.94%. The two prices together show a market pricing two questions at once: whether AI is slowing, and who captures the budget if it is not.

The company also put its own risk in writing for the first time. The 10-Q said <strong>data center partners are struggling to secure financing, land and power</strong>. Nscale's halt of the West Virginia campus for Anthropic and Rowan Digital's Texas pause are the same story. Nvidia said it will rigorously evaluate future investments and guarantees and remain disciplined in how it commits capital.

## Checkpoints and risks

<!-- Rendered as cards from the watchItems in the frontmatter. -->

## Sources

- [CNBC — Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others](https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html)
- [Nvidia — Form 10-Q for the quarter ended October 25, 2026 (SEC EDGAR)](https://www.sec.gov/ix?doc=/Archives/edgar/data/0001045810/000104581026000100/nvda-20261207.htm)
- [CNBC — Nvidia Q3 2027 earnings report](https://www.cnbc.com/2026/11/17/nvidia-nvda-earnings-report-q3-2027.html)
- [CNBC — Nvidia CEO Jensen Huang to make third congressional appearance in 10 days](https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html)
- [CNBC — Stock market news for Dec. 10, 2026](https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html)
- [CNBC — Stocks making the biggest moves Thursday](https://www.cnbc.com/2026/12/10/stocks-moving-the-most-today-live-updates.html)
- [CNBC — Broadcom beats on earnings and issues strong guidance as AI chip sales soar 245%](https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html)
- [Reuters (MSN) — Wall St tumbles almost 3% as AI fears jolt tech, more rate hikes seen](https://www.msn.com/en-us/money/top-stocks/wall-st-tumbles-almost-3-as-ai-fears-jolt-tech-more-rate-hikes-seen/ar-AA2jipET)
- [Yahoo Finance — Stock market today: Dow falls 1,500 points, S&P 500 and Nasdaq tank as Fed, AI angst returns](https://finance.yahoo.com/markets/live/stock-market-today-dow-sp-500-nasdaq-futures-slide-ahead-of-cpi-report-jensen-huangs-congressional-hearing-124534215.html)
- [TSMC — November 2026 revenue report](https://pr.tsmc.com/english/news/3361)
- [stockanalysis.com — Nvidia (NVDA) stock price history](https://stockanalysis.com/stocks/nvda/history/)
- [stockanalysis.com — Nvidia (NVDA) statistics and valuation](https://stockanalysis.com/stocks/nvda/statistics/)
- [stockanalysis.com — Nvidia revenue by segment and geography](https://stockanalysis.com/stocks/nvda/revenue/)
- [stockanalysis.com — Nvidia (NVDA) stock price and 52-week range](https://stockanalysis.com/stocks/nvda/)

*This report is for information only. It does not recommend buying or selling any security or replace investment judgment.*
