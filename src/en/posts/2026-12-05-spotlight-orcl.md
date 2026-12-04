---
title: "US Markets Spotlight · ORCL — a $664 billion backlog, and a customer whose revenue just stopped growing"
date: 2026-12-05T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Oracle closed 9.44% lower at $97.52 on December 4, its lowest in more than three years, and is down 50% this year, on course for its worst year since 2001. The trigger was a Wall Street Journal report that OpenAI's annualized revenue was about $50 billion at the end of November, flat for two months and about 20% below its internal target. Oracle is OpenAI's primary computing infrastructure provider, and about half of its $664 billion remaining performance obligations at the end of August is believed to come from OpenAI. Spread evenly, OpenAI's reported $300 billion five-year contract works out to $60 billion a year, more than OpenAI's own annualized revenue. Oracle reported first-quarter revenue of $19.3 billion (+30%) and cloud infrastructure of $7.4 billion (+121%), and guided fiscal 2027 revenue to at least $90 billion. The problem is the cash that growth requires: fiscal 2026 free cash flow was -$23.7 billion, total debt is $169 billion, and the five-year credit default swap widened to a record 384.87bp. The December 14 fiscal second-quarter report is the next gate."
tickers: ["ORCL", "MSFT", "AMZN", "GOOGL", "CRWV", "NVDA", "AMD", "AVGO"]
spotlight:
  snapshot:
    - { label: "Close", value: "$97.52", note: "-9.44% · 61% below the $250.25 high", tone: "down" }
    - { label: "Market cap", value: "About $305 billion", note: "Down 50% this year · worst since 2001", tone: "down" }
    - { label: "FY2026 revenue", value: "$67.36 billion", note: "+17% · cloud $34.0 billion", tone: "up" }
    - { label: "Q1 FY27 revenue", value: "$19.3 billion", note: "+30% · first sequential Q1 gain", tone: "up" }
    - { label: "Q1 cloud revenue", value: "$11.6 billion", note: "+62% · 60% of total", tone: "up" }
    - { label: "Q1 cloud infrastructure", value: "$7.4 billion", note: "+121% · 64% of cloud revenue", tone: "up" }
    - { label: "Remaining performance obligations", value: "$664 billion", note: "+$209 billion from a year earlier", tone: "up" }
    - { label: "Q1 capital expenditure", value: "$28.5 billion", note: "Free cash flow -$5 billion", tone: "down" }
    - { label: "FY2027 revenue guidance", value: "At least $90 billion", note: "+34% · FY2028 consensus $132 billion" }
    - { label: "FY2027 EPS guidance", value: "$8.10", note: "Non-GAAP · +18%" }
    - { label: "Long-term debt", value: "$122.3 billion", note: "FY2026 year-end · total debt $169.1 billion", tone: "down" }
    - { label: "Five-year CDS", value: "384.87bp", note: "Record · +21.27bp on the day", tone: "down" }
    - { label: "2031 bond yield", value: "8.47%", note: "Record · rated BBB-", tone: "down" }
    - { label: "Forward price to earnings", value: "11.45x", note: "Five-year average about 21x" }
    - { label: "Quarterly dividend", value: "$0.50", note: "$2.00 a year · 2.05% yield" }
  charts:
    - title: "Quarterly revenue"
      unit: "billion dollars"
      caption: "Quarterly revenue went from $14.93 billion to $19.30 billion in a year, and the company guides 30-34% growth for the second quarter. It was the first time a fiscal first quarter grew sequentially from the prior fourth quarter. Much of that increase, however, comes from contracts that have not yet turned into cash."
      rows:
        - { label: "FY26 Q1", sub: "Aug 2025", value: 14.93, digits: 2, note: "Actual" }
        - { label: "FY26 Q2", sub: "Nov 2025", value: 16.06, digits: 2, note: "+14%" }
        - { label: "FY26 Q3", sub: "Feb 2026", value: 17.19, digits: 2, note: "+22%" }
        - { label: "FY26 Q4", sub: "May 2026", value: 19.18, digits: 2, note: "+21%" }
        - { label: "FY27 Q1", sub: "Aug 2026", value: 19.30, digits: 2, note: "+30%", subject: true }
        - { label: "FY27 Q2", sub: "Nov 2026", value: 21.20, digits: 2, note: "Midpoint of guidance" }
    - title: "Remaining performance obligations"
      unit: "billion dollars"
      caption: "The backlog went from $455 billion a year earlier to $664 billion. It grew $85 billion in the fiscal fourth quarter and $26 billion in the first quarter, and the company says $75 billion of the AI contracts are prepaid or customer-supplied hardware. Twelve percent of the backlog converts to revenue within a year and 34% within 13 to 36 months. The larger the backlog, the more the question becomes the payer's ability to pay."
      rows:
        - { label: "FY26 Q2", sub: "Nov 2025", value: 523, digits: 0, note: "+438%" }
        - { label: "FY26 Q3", sub: "Feb 2026", value: 553, digits: 0, note: "+325%" }
        - { label: "FY26 Q4", sub: "May 2026", value: 638, digits: 0, note: "+363%" }
        - { label: "FY27 Q1", sub: "Aug 2026", value: 664, digits: 0, note: "+$209bn", subject: true }
    - title: "Cloud infrastructure revenue"
      unit: "billion dollars"
      caption: "All of the company's growth comes from this one line. First-quarter growth was 121%, and management says infrastructure revenue growth has accelerated for nine straight quarters, while cloud applications grew 10%. The larger infrastructure becomes, the lower the gross margin and the higher the capex, so growth and cash flow move in opposite directions."
      rows:
        - { label: "FY26 Q1", sub: "Actual", value: 3.35, digits: 2, note: "+68%" }
        - { label: "FY26 Q2", sub: "Actual", value: 4.08, digits: 2, note: "+68%" }
        - { label: "FY26 Q3", sub: "Actual", value: 4.89, digits: 2, note: "+84%" }
        - { label: "FY26 Q4", sub: "Actual", value: 5.79, digits: 2, note: "+93%" }
        - { label: "FY27 Q1", sub: "Actual", value: 7.40, digits: 2, note: "+121%", subject: true }
watchItems:
  - tag: "Earnings"
    tone: "next"
    title: "December 14 — $90 billion, $8.10, and holding the $664 billion backlog"
    detail: "Fiscal second-quarter results arrive on December 14. Guidance is 30-34% revenue growth, 65-71% cloud growth and non-GAAP EPS of $1.85 to $1.93. Three things matter. Whether the backlog grows beyond $664 billion with new contracts, whether the fiscal 2027 outlook of at least $90 billion in revenue and $8.10 in EPS is left intact, and whether the financing explanation behind $90-95 billion of capex still holds. A cut to the outlook would hit the $132 billion fiscal 2028 consensus first."
    when: "After the close on December 14"
  - tag: "Customers"
    tone: "down"
    title: "Half the backlog is one customer — a $60 billion-a-year contract and $50 billion of revenue"
    detail: "S&P Global said about half of the $664 billion backlog at the end of August comes from OpenAI, including the reported $300 billion five-year infrastructure contract, which works out to $60 billion a year, more than OpenAI's roughly $50 billion annualized revenue. Oracle said in November that the OpenAI infrastructure contract was fully funded after a final capital raise, and that most of the first-quarter backlog increase was prepaid or customer-supplied hardware. The company's statement that the contract is funded and the market's arithmetic on the counterparty's revenue are different layers of the problem. Whether new contracts and a broader backlog on December 14 can narrow that gap is the key question."
    when: "December 14 results · OpenAI funding schedule"
  - tag: "Financing"
    tone: "down"
    title: "Free cash flow -$23.7 billion, capex $90-95 billion"
    detail: "Fiscal 2026 operating cash flow was a record $32 billion, but capex of about $50 billion turned free cash flow to -$23.7 billion. Fiscal 2027 capex is guided to $90-95 billion, with net cash capex kept below $70 billion. The first quarter alone used $28.5 billion of capex and produced -$5 billion of free cash flow, alongside a completed $20 billion at-the-market equity sale. The company expects to self-fund growth from fiscal 2029. The five-year CDS at a record 384.87bp is the market's price for that gap."
    when: "December 14 · FY2027 financing plan"
  - tag: "Credit"
    tone: "down"
    title: "BBB-, one notch above junk — the bonds repriced first"
    detail: "Oracle is rated BBB- by S&P, the bottom of investment grade. On December 4 its 2031 notes yielded 8.47%, the 2036s 8.91% and the 2050s 8.729%, all records, while the five-year CDS widened 21.27bp to 384.87bp. Credit is pricing the risk before equity does, and that cost returns as financing expense while the data centres are built. One more downgrade would change both funding costs and the collateral terms on customer contracts."
    when: "December 14 results · next rating review"
  - tag: "Valuation"
    tone: "flat"
    title: "11.45x forward — not cheap, repriced"
    detail: "On trailing EPS of $6.38 the multiple is 15.3x; on the fiscal 2027 guidance of $8.10 it is 11.45x forward, against a five-year average of about 21x. The stock has fallen 50% from its 2025 close of $194.91 and 61% from its 52-week high of $250.25. The catch is that the earnings estimates behind that multiple were written before the OpenAI report. How consensus changes after December 14 will set the denominator."
    when: "Estimate revisions after December 14"
  - tag: "Competition"
    tone: "flat"
    title: "Between Microsoft, Amazon and Google — multi-tenancy and four large customers"
    detail: "Oracle is a late entrant in cloud infrastructure but made a place for itself in AI training and inference on price and speed. AI infrastructure utilisation was 97.9%, it added 850MW of capacity in the quarter, and four customers each signed contracts worth more than $8 billion. Because the infrastructure is multi-tenant, the company argues one customer's gap can be filled by another. Microsoft and Amazon, however, support the same facilities with their own models and service revenue, while Oracle recovers through rent alone. That difference shows up in rates and credit spreads."
    when: "December 14 · 2027 data-centre ramp"
sources:
  - label: "Oracle — Q1 FY27 earnings release"
    url: "https://www.oracle.com/news/announcement/q1fy27-earnings-release-2026-09-10/"
  - label: "Oracle — Q4 and FY2026 earnings release"
    url: "https://www.oracle.com/news/announcement/q4fy26-earnings-release-2026-06-10/"
  - label: "Oracle — Q3 FY26 earnings release"
    url: "https://www.oracle.com/news/announcement/q3fy26-earnings-release-2026-03-10/"
  - label: "Oracle — Q2 FY26 earnings release"
    url: "https://www.oracle.com/news/announcement/q2fy26-earnings-release-2025-12-10/"
  - label: "Oracle — Q1 FY27 earnings slides"
    url: "https://cdn.prod.nntech.io/company-events/reports/96dd668c-87d0-3f44-9895-33b837c14618/presentation.pdf"
  - label: "CNBC — Oracle (ORCL) Q1 earnings report 2027"
    url: "https://www.cnbc.com/2026/09/10/oracle-orcl-q1-earnings-report-2027.html"
  - label: "stockanalysis.com — Oracle falls 9.5% and has now lost half its value this year"
    url: "https://stockanalysis.com/news/oracle-worst-year-since-2001-debt-costs-record/"
  - label: "Reuters (Investing.com) — Oracle's five-year CDS widens to new peak, bond yield hits record high"
    url: "https://www.investing.com/news/stock-market-news/oracles-fiveyear-cds-widens-to-new-peak-bond-yield-hits-record-high-5067707"
  - label: "Yahoo Finance — Oracle Sinks 7% as OpenAI's Revenue Stalls at $50 Billion"
    url: "https://finance.yahoo.com/markets/stocks/articles/oracle-sinks-7-openai-revenue-145511918.html"
  - label: "MarketWatch — Oracle shares sink toward their worst year since 2001 as debt fears mount"
    url: "https://www.marketwatch.com/story/oracle-shares-sink-toward-their-worst-year-since-2001-as-debt-fears-mount-caa58e20"
  - label: "Investing.com — Why is Oracle stock sliding today?"
    url: "https://www.investing.com/news/stock-market-news/why-is-oracle-stock-sliding-today-93CH-5067136"
  - label: "CNBC — Stocks making the biggest moves Friday: Oracle"
    url: "https://www.cnbc.com/2026/12/04/stocks-moving-the-most-today-live-updates.html"
  - label: "stockanalysis.com — Oracle (ORCL) stock price & overview"
    url: "https://stockanalysis.com/stocks/orcl/"
  - label: "Yahoo Finance — Oracle key statistics"
    url: "https://finance.yahoo.com/quote/ORCL/key-statistics/"
  - label: "Oracle — From the Q4 Earnings Call: Driving Sustainable Growth"
    url: "https://blogs.oracle.com/ceo/from-the-q4-earnings-call"
---

## The company and where it sits in the chain

Oracle is a database company becoming a cloud infrastructure company. The business has two halves. Cloud and software covers SaaS such as Autonomous Database, Fusion Applications and NetSuite, plus IaaS through OCI; hardware and services keep the installed base running. Of $67.36 billion in fiscal 2026 revenue (year to May), cloud was $34.0 billion, more than half, and infrastructure within it was $18.1 billion, up 77%. A year earlier cloud infrastructure was $3.35 billion a quarter; in the first quarter of fiscal 2027 it was $7.40 billion.

Its place in the value chain is unusual. Nvidia builds chips, TSMC manufactures them, Broadcom designs them for specific customers' models. Oracle buys those chips, puts them in data centres with power, cooling and networking, and rents them by the hour. Above it sit Nvidia GPUs, memory and power infrastructure; below it sit the customers who train and run AI models. What Oracle earns is not a software licence but rent. It builds the facility first and collects later, which makes who the customer is, and when that customer pays, more important for Oracle than for almost any semiconductor company.

The customer structure explains both the growth and the risk. In the fourth quarter four customers each signed contracts worth more than $8 billion, and AI infrastructure utilisation was 97.9% in the first quarter. Oracle added 850MW of data-centre capacity in the quarter and has delivered more than 300,000 GPUs since the end of the fiscal fourth quarter. At the centre of that sits OpenAI. S&P Global believes about half of the $664 billion backlog at the end of August comes from OpenAI, including the reported $300 billion five-year contract, which spread evenly is $60 billion a year — more than OpenAI's roughly $50 billion annualized revenue.

## Results and numbers

Fiscal 2027 first-quarter revenue (quarter ended August 31) was <strong>$19.3 billion</strong>, up 30% from a year earlier. It was the first time the company's fiscal first-quarter revenue grew sequentially from the prior fourth quarter. Cloud revenue was <strong>$11.6 billion</strong>, up 62% and 60% of the total, and cloud infrastructure within it was <strong>$7.4 billion</strong>, up 121%. CPU and GPU infrastructure alone was $6.5 billion, up 151%. Cloud applications were $4.2 billion, up 10%, while software fell 3% to $5.5 billion.

Profit grew more slowly than revenue. GAAP operating income was $6.7 billion and non-GAAP $8.2 billion, a 42% margin. Gross margin came down as data centres were added, offset by lower operating costs. GAAP EPS was $1.56 and non-GAAP <strong>$1.92</strong>, up 30%. Operating cash flow was a record <strong>$23 billion</strong> on customer prepayments, but capital expenditure was <strong>$28.5 billion</strong>, leaving free cash flow at <strong>-$5 billion</strong>. The company completed a $20 billion at-the-market equity sale during the quarter.

The backlog was <strong>$664 billion</strong>, up $209 billion from a year earlier and $26 billion from the prior quarter. Oracle signed more than $30 billion of new AI cloud contracts in the quarter and said most were prepaid or brought-your-own-hardware, requiring no additional capital. Prepaid and customer-supplied hardware contracts totalled $75 billion at the fourth quarter. Twelve percent of the backlog converts to revenue within 12 months and 34% within 13 to 36 months, and the company says about half converts within three years.

Guidance is <strong>fiscal 2027 revenue of at least $90 billion and non-GAAP EPS of $8.10</strong>. For the second quarter specifically, revenue growth of 30-34%, cloud growth of 65-71% and non-GAAP EPS of $1.85 to $1.93. Capex is $90-95 billion, or no more than $70 billion net of prepayments. With fiscal 2026 revenue at $67.36 billion, that is 34% growth in a year, and analysts see fiscal 2028 revenue at $132 billion. Those estimates were written before December 4.

The balance sheet shows what the growth costs. Long-term debt at the end of fiscal 2026 was <strong>$122.3 billion</strong>, up 43% from $85.3 billion a year earlier; total debt in the latest quarter was $169.1 billion against $37.1 billion of cash. Fiscal 2026 free cash flow was <strong>-$23.7 billion</strong>. Management expects to self-fund growth from fiscal 2029. The stock is down 50% from its 2025 close of $194.91 and 61% from its 52-week high of $250.25. On trailing EPS of $6.38 the multiple is 15.3x; on the fiscal 2027 guidance of $8.10 it is <strong>11.45x</strong> forward, about half the five-year average of 21x.

## Friday's move and the competitive picture

The stock closed at <strong>$97.52 (-9.44%)</strong> on December 4. It opened at $101.48, fell to $96.66 to set a new 52-week low, and traded 55.8 million shares, 1.6 times its 65-day average of 34.9 million. Market value fell to $305 billion. The move took this year's loss to 50%, putting it on course for the worst year since 2001 (-52.5%), and the close was the lowest in more than three years.

The trigger was the Wall Street Journal's December 3 report on OpenAI. Annualized revenue was about $50 billion at the end of November, little changed since September and roughly 20% below the internal fourth-quarter target. Oracle is OpenAI's primary computing infrastructure provider, which made it the direct hit. The same report took CoreWeave down 12.23%, IREN 11.17% and Nebius about 11%, with Dell and Applied Digital lower. Rival Anthropic, by contrast, closed 4.10% higher at $126. The market's judgment that OpenAI's slowdown is not a slowdown in all AI demand showed up in both directions on the same day.

The shock went beyond equity. Oracle's five-year credit default swap widened 21.27bp to a record <strong>384.87bp</strong>, passing the 356bp record set on November 25 within ten days. Its 2031 notes yielded 8.47%, the 2036s 8.91% and the 2050s 8.729%, each a record. S&P rates it BBB-, one notch above junk. The bond market moved first even after the company said in November that the OpenAI infrastructure contract was fully funded, because funding a contract and the counterparty's ability to pay are not the same thing.

Competition differs by layer. Microsoft and Amazon support the same facilities with their own models and service revenue; Google sells its own TPUs alongside cloud. Oracle recovers through rent alone. It competes on price and speed instead: 850MW of capacity added in the quarter, AI infrastructure utilisation at 97.9%, and 92% of GPUs up for renewal renewed in the fourth quarter, with most of the remainder resold to other customers in the same quarter. Multi-tenant infrastructure means one customer's gap can be filled by another. Whether that other customer arrives at the same scale is a separate question.

## Checkpoints and risks

The first gate is the <strong>December 14 fiscal second-quarter report</strong>. Guidance is 30-34% revenue growth, 65-71% cloud growth and non-GAAP EPS of $1.85 to $1.93. The report has to show the backlog growing beyond $664 billion, the fiscal 2027 outlook of at least $90 billion and $8.10 intact, and the financing plan for $90-95 billion of capex unchanged. A cut to the outlook would hit the $132 billion fiscal 2028 consensus first, and the same earnings would then be valued on a lower multiple.

The second is customer concentration. About half the backlog is OpenAI, and the annualized value of that contract exceeds OpenAI's current revenue. Oracle says the contract is funded through prepayments and customer-supplied hardware and that most new first-quarter contracts were structured the same way. If that holds, Oracle's funding risk is smaller than the headline suggests. But revenue is recognized only when the customer actually uses the capacity, and that timing depends on whether the customer's business grows as planned. New contracts and a broader customer base on December 14 are the first chance to narrow the gap.

The third is financing. Fiscal 2026 operating cash flow of $32 billion was not enough for capex of about $50 billion, leaving free cash flow at -$23.7 billion. Fiscal 2027 capex rises to $90-95 billion. The first quarter alone used $28.5 billion and issued $20 billion of equity. Management sees self-funding from fiscal 2029, but rates and credit spreads set the cost in between. A five-year CDS of 384.87bp and a 2031 yield of 8.47% are the price of that window. One more downgrade changes both funding costs and contract terms.

The fourth is valuation. An 11.45x forward multiple is half the five-year average, but the estimates behind it predate the OpenAI report. Whether a 50% decline means cheap, or means the estimates have further to fall, will be settled by post-December 14 revisions. The fact that this is on course to be the worst year since 2001 says the stock has been trading on financing structure and customer concentration rather than on earnings alone.

The fifth is legal and credit risk. On December 2 a New York State Supreme Court judge denied Oracle's motion to dismiss a bondholder class action brought over $18 billion of senior notes; the plaintiffs allege the company concealed additional borrowing plans and its dependence on OpenAI. The suit does not add debt by itself, but it raises disclosure demands around the borrowing structure and feeds credit spreads. In a market where bonds move before stocks, that matters as much as the earnings report.

The last is the quality of the business. Cloud infrastructure grew 121% while gross margin fell, and cloud applications grew 10%. As growth shifts toward renting infrastructure, margin and capex both get heavier. On December 14, whether infrastructure growth, gross margin and capex execution move in the same direction will be the first answer to whether this business can carry its own financing.

## Sources

- [Oracle — Q1 FY27 earnings release](https://www.oracle.com/news/announcement/q1fy27-earnings-release-2026-09-10/)
- [Oracle — Q4 and FY2026 earnings release](https://www.oracle.com/news/announcement/q4fy26-earnings-release-2026-06-10/)
- [Oracle — Q3 FY26 earnings release](https://www.oracle.com/news/announcement/q3fy26-earnings-release-2026-03-10/)
- [Oracle — Q2 FY26 earnings release](https://www.oracle.com/news/announcement/q2fy26-earnings-release-2025-12-10/)
- [Oracle — Q1 FY27 earnings slides](https://cdn.prod.nntech.io/company-events/reports/96dd668c-87d0-3f44-9895-33b837c14618/presentation.pdf)
- [CNBC — Oracle (ORCL) Q1 earnings report 2027](https://www.cnbc.com/2026/09/10/oracle-orcl-q1-earnings-report-2027.html)
- [stockanalysis.com — Oracle falls 9.5% and has now lost half its value this year](https://stockanalysis.com/news/oracle-worst-year-since-2001-debt-costs-record/)
- [Reuters (Investing.com) — Oracle's five-year CDS widens to new peak, bond yield hits record high](https://www.investing.com/news/stock-market-news/oracles-fiveyear-cds-widens-to-new-peak-bond-yield-hits-record-high-5067707)
- [Yahoo Finance — Oracle Sinks 7% as OpenAI's Revenue Stalls at $50 Billion](https://finance.yahoo.com/markets/stocks/articles/oracle-sinks-7-openai-revenue-145511918.html)
- [MarketWatch — Oracle shares sink toward their worst year since 2001 as debt fears mount](https://www.marketwatch.com/story/oracle-shares-sink-toward-their-worst-year-since-2001-as-debt-fears-mount-caa58e20)
- [Investing.com — Why is Oracle stock sliding today?](https://www.investing.com/news/stock-market-news/why-is-oracle-stock-sliding-today-93CH-5067136)
- [CNBC — Stocks making the biggest moves Friday: Oracle](https://www.cnbc.com/2026/12/04/stocks-moving-the-most-today-live-updates.html)
- [stockanalysis.com — Oracle (ORCL) stock price & overview](https://stockanalysis.com/stocks/orcl/)
- [Yahoo Finance — Oracle key statistics](https://finance.yahoo.com/quote/ORCL/key-statistics/)
- [Oracle — From the Q4 Earnings Call: Driving Sustainable Growth](https://blogs.oracle.com/ceo/from-the-q4-earnings-call)

*This report is for information only. It does not recommend buying or selling any security or replace your own investment judgment.*
