---
title: "US Markets Spotlight · TSMC — on the day chips jumped 6%, the speed of 2nm leaving Taiwan"
date: 2026-12-17T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "TSMC's ADR closed 5.04% higher at $333.40 on December 16. The PHLX semiconductor index rose 5.99%, AMD 9.30% and Micron 7.87% the same day. The gain came 16.1% below its December 1 close of $378.32, after a slide to $317.41 on December 15, on volume of 13.4 million shares against a 20-day average of 16.47 million. Two chip stories were the material: Apple's announcement of an $8.5 billion agreement with Micron for US-made memory, and Xinhua's report that President Trump told Xi Jinping the US was willing to export more chips to China. The company's third-quarter numbers were $46.72 billion of revenue, up 41.2% from a year earlier, a 66.4% gross margin, a 58.7% operating margin, NT$763.06 billion of net income, up 68.7%, and diluted earnings of NT$29.43 a share. High-performance computing was 68% of revenue and 2nm rose to 8% of wafer revenue. Fourth-quarter guidance is $52.3-54.3 billion of revenue and a 65-67% gross margin. The company sees about 44% US dollar revenue growth in 2026 and kept its 2026 capex budget at $60-64 billion. November revenue was NT$561.91 billion, up 63.5% from a year earlier and a record for the month, with the January-November total up 45.3%. The gross margin dilution from overseas fabs, however, is set to widen to 3-4 percentage points over the next few years, and the stock sits 31.6% below its 52-week high of $487.47 and below both its 50-day average of $387.78 and 200-day average of $401.86. The next results are expected on January 14, 2027."
tickers: ["TSM", "NVDA", "AAPL", "MU", "AVGO", "AMD", "GOOGL", "META", "MSFT", "AMZN"]
spotlight:
  snapshot:
    - { label: "Close", value: "$333.40", note: "+5.04% · $326.09-$335.94 intraday", tone: "up" }
    - { label: "Market cap", value: "$1.66tn", note: "Enterprise value $1.57tn", tone: "flat" }
    - { label: "52-week move", value: "+16.29%", note: "31.6% below the $487.47 high · low $275.08", tone: "flat" }
    - { label: "Q3 revenue", value: "$46.72bn", note: "+41.2% YoY · +16.2% QoQ", tone: "up" }
    - { label: "Q3 gross margin", value: "66.4%", note: "-1.3pp QoQ · 2nm initial ramp", tone: "flat" }
    - { label: "Q3 operating margin", value: "58.7%", note: "Operating income NT$876.45bn · -1.6pp QoQ", tone: "flat" }
    - { label: "Q3 net income", value: "NT$763.06bn", note: "+68.7% YoY · 51.1% net margin", tone: "up" }
    - { label: "Q3 EPS", value: "NT$29.43", note: "$4.60 per ADR · ROE 45.5%", tone: "flat" }
    - { label: "HPC share", value: "68%", note: "66% in Q2 · +22% QoQ", tone: "up" }
    - { label: "Smartphone share", value: "21%", note: "30% a year earlier · down 9pp", tone: "flat" }
    - { label: "Advanced nodes", value: "79%", note: "7nm and below · 2nm 8% · 3nm 33%", tone: "up" }
    - { label: "Q4 revenue guide", value: "$52.3-54.3bn", note: "Midpoint +14% QoQ · +58% YoY", tone: "next" }
    - { label: "Q4 gross margin guide", value: "65-67%", note: "Operating margin 56.5-58.5%", tone: "next" }
    - { label: "2026 revenue outlook", value: "+44%", note: "In US dollars · raised from low 40s", tone: "next" }
    - { label: "2026 capex", value: "$60-64bn", note: "Q3 $13.84bn · Q1-Q3 $40.64bn", tone: "flat" }
    - { label: "November revenue", value: "NT$561.91bn", note: "+63.5% YoY · -4.3% MoM · record for November", tone: "up" }
    - { label: "Next results", value: "January 14, 2027", note: "Q4 results and 2027 capex", tone: "next" }
  charts:
    - title: "Quarterly revenue and the fourth-quarter guide"
      unit: "billions of dollars"
      caption: "US dollar revenue rose from $33.10 billion in the third quarter of 2025 to $46.72 billion a year later, up 41.2%. It has increased for six straight quarters, and the company's fourth-quarter guidance of $52.3-54.3 billion implies a midpoint 14% above the third quarter and 58% above a year earlier. The 2026 full-year growth outlook is about 44% in US dollars."
      rows:
        - { label: "Q3 2025", sub: "quarter ended Sep 2025", value: 33.10, note: "+30.3% in NT$" }
        - { label: "Q4 2025", sub: "quarter ended Dec 2025", value: 33.73, note: "+1.9% QoQ" }
        - { label: "Q1 2026", sub: "quarter ended Mar 2026", value: 35.90, note: "+6.4% QoQ" }
        - { label: "Q2 2026", sub: "quarter ended Jun 2026", value: 40.20, note: "+12.0% QoQ" }
        - { label: "Q3 2026", sub: "quarter ended Sep 2026", value: 46.72, note: "+16.2% QoQ", subject: true }
        - { label: "Q4 2026 guide", sub: "quarter ending Dec 2026", value: 53.30, note: "range 52.3-54.3" }
    - title: "Revenue by platform (third quarter)"
      unit: "%"
      caption: "High-performance computing produced 68% of third-quarter revenue, up from 57% a year earlier, while the smartphone share fell from 30% to 21%. HPC revenue rose 22% from the second quarter and automotive 23%. Customers in North America were 79% of revenue."
      rows:
        - { label: "HPC", sub: "AI accelerators · servers", value: 68, note: "+22% QoQ", subject: true }
        - { label: "Smartphone", sub: "", value: 21, note: "+10% QoQ" }
        - { label: "IoT", sub: "", value: 4, note: "+5% QoQ" }
        - { label: "Automotive", sub: "", value: 4, note: "+23% QoQ" }
        - { label: "Digital consumer", sub: "", value: 1, note: "-12% QoQ" }
        - { label: "Others", sub: "", value: 2, note: "-10% QoQ" }
    - title: "Wafer revenue by node (third quarter)"
      unit: "%"
      caption: "Advanced nodes at 7nm and below were 79% of wafer revenue. 2nm rose to 8% from 3% in the second quarter and 3nm was the largest at 33%. The company said annual capacity for the 2nm family will more than double in 2027. The initial 2nm ramp lowered the gross margin by 1.3 percentage points from the second quarter."
      rows:
        - { label: "2nm", sub: "N2", value: 8, note: "3% in Q2" }
        - { label: "3nm", sub: "N3", value: 33, note: "30% in Q2", subject: true }
        - { label: "5nm", sub: "N5", value: 28, note: "33% in Q2" }
        - { label: "7nm", sub: "N7", value: 10, note: "11% in Q2" }
        - { label: "16/20nm", sub: "", value: 6, note: "" }
        - { label: "28nm", sub: "", value: 6, note: "" }
        - { label: "65nm", sub: "", value: 4, note: "" }
        - { label: "40/45nm", sub: "", value: 2, note: "" }
        - { label: "Others", sub: "90nm and above", value: 3, note: "" }
    - title: "The December price path"
      unit: "dollars"
      caption: "The stock fell 16.1% from $378.32 on December 1 to $317.41 on December 15, then closed 5.04% higher at $333.40 on December 16. The drops on December 4 (-4.69%), December 10 (-4.80%) and December 11 (-4.91%) were the sharpest. It is 31.6% below its 52-week high of $487.47 on October 5 and below its 50-day average of $387.78 and 200-day average of $401.86, with an RSI of 42.73."
      rows:
        - { label: "December 1", sub: "", value: 378.32, note: "" }
        - { label: "December 2", sub: "", value: 370.61, note: "-2.0%" }
        - { label: "December 3", sub: "", value: 376.05, note: "+1.5%" }
        - { label: "December 4", sub: "Arizona expansion event", value: 358.41, note: "-4.7%" }
        - { label: "December 7", sub: "", value: 340.80, note: "-4.9%" }
        - { label: "December 8", sub: "", value: 337.64, note: "-0.9%" }
        - { label: "December 9", sub: "", value: 341.43, note: "+1.1%" }
        - { label: "December 10", sub: "November revenue report", value: 324.26, note: "-4.8%" }
        - { label: "December 11", sub: "", value: 330.97, note: "+2.1%" }
        - { label: "December 14", sub: "", value: 323.20, note: "-2.3%" }
        - { label: "December 15", sub: "", value: 317.41, note: "-1.8%" }
        - { label: "December 16", sub: "chip index +6.0%", value: 333.40, note: "+5.0%", subject: true }
watchItems:
  - tag: "Earnings"
    tone: "next"
    title: "January 14, 2027 — the day $53 billion of fourth-quarter revenue and 2027 capex arrive together"
    detail: "The company guided fourth-quarter revenue to $52.3-54.3 billion. The midpoint is 14% above the third quarter and 58% above a year earlier. October and November revenue already total NT$1.1488 trillion, so December needs only about NT$514 billion, roughly the November level, to clear the low end of the range. Fourth-quarter results are expected on January 14, 2027. The points to check are whether the gross margin lands in the 65-67% range, whether the 2nm ramp leads to the doubling of 2027 capacity, and the size of 2027 capital spending. The company kept 2026 capex at $60-64 billion and said investment in 2026-2028 will be significantly higher than in the past three years."
    when: "January 14, 2027"
  - tag: "2nm"
    tone: "up"
    title: "2nm at 8% — its share of wafer revenue rose two and a half times in one quarter"
    detail: "2nm was 8% of third-quarter wafer revenue, up from 3% in the second quarter. The company said 2nm entered volume production in the fourth quarter of 2025 and is ramping in multiple phases at Hsinchu and Kaohsiung, and that annual capacity will more than double in 2027. A14, the 1.4nm-class node targeted for 2028 volume production, enters risk production in 2027. The initial 2nm ramp lowered the third-quarter gross margin by 1.3 percentage points from the second quarter, and the fourth-quarter gross margin guide is 40 basis points lower still at the midpoint."
    when: "Q4 2026 to 2027"
  - tag: "Overseas fabs"
    tone: "flat"
    title: "Gross margin dilution from 2% toward 3-4% — Arizona first, Texas next"
    detail: "The company said the gross margin dilution from ramping overseas fabs is closer to 2% for 2026 but will widen to 3-4 percentage points over the next few years. Arizona is a $265 billion plan: the first fab entered 4nm volume production in the fourth quarter of 2024, the second starts 3nm volume production in the third quarter of 2027, and the third targets 2nm and A16 before 2030. A groundbreaking for the fifth phase was held on December 4, where Apple's Tim Cook called Apple the first customer. On December 16, Reuters reported that TSMC was weighing a $22.6 billion site for 2nm or more advanced chips in Brazos County, Texas. Taiwan's economy minister said the 1.6nm and 1.4nm processes will be made only in Taiwan before 2030."
    when: "2027-2030"
  - tag: "Export controls"
    tone: "down"
    title: "China at 5% of revenue and the November 19 export rules — conflicting signals from the Trump-Xi report"
    detail: "China-based customers were 5% of third-quarter revenue and North America 79%. Analysts still see the US Commerce Department's November 19 export controls, introduced by its industrial security bureau, as a possible delay to some orders. On December 16, Xinhua reported that President Trump told Xi Jinping the US was willing to export more chips to China, while Reuters reported the same day that Nvidia had told Chinese customers it was suspending shipments of several AI chips it is allowed to sell under US export rules. The US-China tariff truce expires on January 10. A change in the regulatory direction would affect not only TSMC's China revenue but also orders from large customers that sell into China."
    when: "January 10, 2027 tariff truce expiry"
  - tag: "Capex"
    tone: "flat"
    title: "$60-64 billion of capex — $13.8 billion spent in the third quarter alone"
    detail: "The 2026 capital budget is $60-64 billion. TSMC spent $40.64 billion in the first three quarters, an average of about $13.5 billion a quarter, including $13.84 billion in the third quarter. Third-quarter operating cash flow was NT$919.78 billion; subtracting NT$443.21 billion of capital spending left NT$476.57 billion (about $14.9 billion) of free cash flow. Cash and short-term investments were NT$4.017 trillion and total debt $33.57 billion, for net cash of $92.48 billion. The company said capex in 2026-2028 will be far larger than in the prior three years."
    when: "January 14, 2027 results"
  - tag: "Stock"
    tone: "flat"
    title: "31.6% below the 52-week high — a 5% bounce does not confirm a trend"
    detail: "The December 16 close of $333.40 is up 16.29% over 52 weeks, 31.6% below the 52-week high of $487.47 on October 5 and 21.2% above the 52-week low of $275.08 on December 17, 2025. It sits below both its 50-day average of $387.78 and 200-day average of $401.86, with an RSI of 42.73. The trailing P/E is 22.64, forward 16.09, price/sales 10.19 and price/free cash flow 35.34. The dividend yield is 1.34%. December 16 volume of 13.4 million shares was below the 20-day average of 16.47 million."
    when: "January 14, 2027"
sources:
  - label: "TSMC Investor Relations — 2026 Q3 quarterly results and guidance"
    url: "https://investor.tsmc.com/english/quarterly-results/2026/q3"
  - label: "TSMC — 3Q26 Management Report (PDF)"
    url: "https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-10/f83780000ddc0c3b48e57a87eab6814c4ab35058/3Q26%20ManagementReport.pdf"
  - label: "TSMC — TSMC Reports Third Quarter EPS of NT$29.43"
    url: "https://pr.tsmc.com/english/news/3346"
  - label: "TSMC — 3Q26 Earnings Conference Transcript (PDF)"
    url: "https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-10/eba4fac72873bf546b669bd2b5d973df5c93215d/TSMC%203Q26%20Transcript.pdf"
  - label: "TSMC — 4Q25 Earnings Release (PDF)"
    url: "https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-01/3e49621566a3ca53bdf8aee2586929b666c17fd6/4Q25EarningsRelease.pdf"
  - label: "TSMC — 1Q26 Earnings Release (PDF)"
    url: "https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-04/e85216eea8dccd8ca75d7e040e8d57be3ccd618b/1Q26%20EarningsRelease.pdf"
  - label: "TSMC — TSMC Celebrates Continued U.S. Expansion (December 4, 2026)"
    url: "https://pr.tsmc.com/english/news/3358"
  - label: "CNBC — TSMC's November sales jump as AI chip demand stays strong"
    url: "https://www.cnbc.com/2026/12/10/tsmcs-trade-surge-november.html"
  - label: "TrendForce — TSMC Accelerates U.S. Buildout with $22.6 Billion Texas Campus for 2nm or Beyond, Eyes 2031 Launch"
    url: "https://www.trendforce.com/news/2026/12/16/news-tsmc-accelerates-u-s-buildout-with-22-6-billion-texas-campus-for-2nm-or-beyond-eyes-2031-launch/"
  - label: "ChipDispatch — TSMC Posts Record NT$561.9 Billion November Revenue"
    url: "https://chipdispatch.com/articles/tsmc-posts-nt-561-9-billion-november-revenue-up-63-5-year-on-year"
  - label: "ChipDispatch — TSMC Arizona to Build 100 Million Apple Chips in 2026"
    url: "https://chipdispatch.com/articles/tsmc-arizona-will-build-over-100-million-apple-chips"
  - label: "ChipDecoder — TSMC's U.S. expansion: Arizona and Texas"
    url: "https://chipdecoder.com/trending/tsmc-texas"
  - label: "Business Stats — TSMC Revenue Hits $46.7B in Q3 2026 as HPC Climbs to 68%"
    url: "https://businesstats.com/tsmc-revenue/"
  - label: "CNA — TSMC Arizona expansion ceremony on December 4; 2nm considered for Texas"
    url: "https://www.cna.com.tw/news/afe/202611250153.aspx"
  - label: "CNBC — Trump tells Xi U.S. is willing to export more chips to China, Xinhua says"
    url: "https://www.cnbc.com/2026/12/16/us-export-more-chips-china.html"
  - label: "CNBC — Apple announces $8.5 billion deal with Micron for memory"
    url: "https://www.cnbc.com/2026/12/16/apple-micron-memory-deal.html"
  - label: "Reuters via StreetInsider — US stocks rally, powered by tech shares"
    url: "https://www.streetinsider.com/General+News/US+stocks+rally%2C+powered+by+tech+shares/27481345.html"
  - label: "stockanalysis.com — TSMC (TSM) statistics and valuation"
    url: "https://stockanalysis.com/stocks/tsm/statistics/"
  - label: "stockanalysis.com — TSMC (TSM) quarterly financials"
    url: "https://stockanalysis.com/stocks/tsm/financials/?p=quarterly"
  - label: "stockanalysis.com — TSMC (TSM) quarterly cash flow statement"
    url: "https://stockanalysis.com/stocks/tsm/financials/cash-flow-statement/?p=quarterly"
  - label: "stockanalysis.com — TSMC (TSM) quarterly balance sheet"
    url: "https://stockanalysis.com/stocks/tsm/financials/balance-sheet/?p=quarterly"
  - label: "stockanalysis.com — TSMC (TSM) stock price history"
    url: "https://stockanalysis.com/stocks/tsm/history/"
  - label: "CNBC — TSMC (TSM) quote and 52-week range"
    url: "https://www.cnbc.com/quotes/TSM"
---

## The company and where it sits in the chain

TSMC is a foundry: it does not design chips, it manufactures chips that other companies design. It is headquartered in Hsinchu, Taiwan, and runs the most advanced processes, including 2nm, 3nm and 5nm. Advanced nodes at 7nm and below produced 79% of its third-quarter wafer revenue. Its customers are chip designers such as Nvidia and Apple, whose AI accelerators, smartphone processors and server CPUs are printed as wafers in TSMC's fabs.

Revenue splits by platform. In the third quarter, <strong>high-performance computing was 68% of revenue</strong> and smartphones 21%. A year earlier HPC was 57% and smartphones 30%, so AI accelerators and servers have replaced the smartphone as the largest source of revenue. By geography, North American customers were 79%, Asia Pacific 10%, China 5%, and Japan and EMEA 3% each.

Its place in the value chain comes down to one point: <strong>the number of places that can mass-produce the latest chips designed by Nvidia and Apple is essentially TSMC and its nearest competitor</strong>. Designers book process technology and capacity years before launching a product, and TSMC builds capacity against those bookings. That is why third-quarter HPC revenue rose 22% from the second quarter and why the company is holding 2026 capital spending at $60-64 billion.

Production is still concentrated in Taiwan. The company has nearly 20 fabs in progress worldwide: 13 leading-edge and advanced-packaging fabs in Taiwan over the next few years and five to six overseas. In the US, Arizona and Texas are the core. Arizona is a $265 billion plan; the first fab has run 4nm volume production since the fourth quarter of 2024 and the second is installing tools for 3nm volume production in the third quarter of 2027. A groundbreaking for the fifth phase was held on December 4, where Apple's Tim Cook called Apple the first customer. Taiwan's government has said the 1.6nm and 1.4nm processes will be made only in Taiwan before 2030.

There is a cost to that structure. Overseas fabs cost more than Taiwan's, and the initial ramp of a leading-edge node weighs on margins while yields mature. Right now 2nm and the overseas fabs are pressing on margins together.

## Results and numbers

<strong>Third-quarter revenue was NT$1.494 trillion ($46.72 billion), up 50.9% from a year earlier and 17.6% from the second quarter.</strong> In US dollars it rose 41.2% from a year earlier and 16.2% from the previous quarter, above the company's guidance of $44.6-45.8 billion. The first nine months totaled NT$3.899 trillion, up more than 40% from a year earlier.

Margins remain high but are moving down. <strong>The third-quarter gross margin was 66.4%, 1.3 percentage points below the second quarter</strong> and 6.9 points above a year earlier. The company attributed the decline to the initial 2nm ramp. <strong>The operating margin was 58.7%</strong>, down 1.6 points from the second quarter, and <strong>net income was NT$763.06 billion, up 68.7% from a year earlier and 8.0% from the previous quarter.</strong> The net margin was 51.1%, diluted earnings per share NT$29.43 ($4.60 per ADR) and return on equity 45.5%. Third-quarter wafer shipments were 4.476 million 12-inch equivalent wafers, up 9.6% from a year earlier.

The mix shows where AI sits. <strong>High-performance computing was 68% of revenue</strong>, up from 66% in the second quarter, with smartphones at 21%, IoT 4%, automotive 4%, digital consumer electronics 1% and others 2%. By technology, advanced nodes at 7nm and below were 79% of wafer revenue, with <strong>2nm rising to 8% from 3%, 3nm at 33%, 5nm at 28% and 7nm at 10%</strong>.

Cash went into equipment. <strong>Third-quarter operating cash flow was NT$919.78 billion</strong> and <strong>capital spending NT$443.21 billion ($13.84 billion)</strong>, leaving free cash flow of about NT$476.57 billion ($14.9 billion). Capital spending for the first three quarters was $40.64 billion: $11.10 billion in the first quarter, $15.70 billion in the second and $13.84 billion in the third. <strong>Cash and short-term investments were NT$4.017 trillion</strong>; inventory rose 11% from the second quarter's NT$385.53 billion to NT$427.75 billion and receivables rose 10% to NT$483.56 billion. Total debt was $33.57 billion, leaving net cash of $92.48 billion, with a debt-to-equity ratio of 0.15.

Guidance is <strong>fourth-quarter revenue of $52.3-54.3 billion, a gross margin of 65-67% and an operating margin of 56.5-58.5%</strong>. The revenue midpoint is 14% above the third quarter and 58% above a year earlier, using an assumed exchange rate of NT$31.8 per dollar. The company raised its <strong>2026 US dollar revenue growth outlook to about 44%</strong> and kept its 2026 capex budget at $60-64 billion. Gross margin dilution from overseas fabs is closer to 2% for 2026 but widens to 3-4 percentage points over the next few years.

Monthly revenue confirms the trend. <strong>November revenue was NT$561.91 billion, up 63.5% from a year earlier and down 4.3% from October.</strong> It was a record for November and the second-highest month in the company's history after October's NT$586.89 billion. The January-November total was NT$5.0475 trillion, up 45.3% and past NT$5 trillion for the first time. Monthly revenue has topped NT$500 billion for four straight months, and year-over-year growth has continued for 34 months.

The stock is not expensive relative to those numbers. The December 16 close of $333.40 is <strong>22.64 times trailing earnings, 16.09 times forward earnings, 10.19 times sales and 7.20 times book value</strong>. Market value is $1.66 trillion and enterprise value $1.57 trillion. The stock is up 16.29% over 52 weeks, 31.6% below its 52-week high of $487.47 and 21.2% above its low of $275.08. Beta is 1.24 and short interest is 32.41 million shares, or 0.67% of shares outstanding. The dividend is $4.46 a share, a yield of 1.34%.

## December 16, and the speed of 2nm leaving Taiwan

The stock opened at $328.20, traded up to $335.94 and down to $326.09, and closed <strong>$15.99, or 5.04%, higher at $333.40</strong>. Volume was 13.4 million shares, below the 20-day average of 16.47 million. The same day the PHLX semiconductor index rose 5.99%, AMD 9.30% and Micron 7.87%. The gain came 16.1% below its December 1 close of $378.32, after eleven sessions of decline to $317.41 on December 15.

There were two catalysts. First, <strong>Apple announced an $8.5 billion agreement with Micron for US-made memory</strong>, lifting memory and the semiconductor sector as a whole; Apple is one of TSMC's largest customers. Second, <strong>the Trump-Xi chip cooperation reported by Xinhua</strong>: the agency said Trump told Xi at a December 14 dinner in Florida that the US was willing to export more chips to China and the two leaders agreed to cooperate on chips. The report did not say which chips or whether rules would change, and the White House did not comment. Reuters reported the same day that TSMC was weighing a $22.6 billion site in Brazos County, Texas, for 2nm or more advanced chips, with Texas offering $230 million from its semiconductor innovation fund and $31.49 million from its enterprise fund and production targeted for 2031.

Reading the bounce against the company's numbers means looking at how fast 2nm is leaving Taiwan. 2nm, which entered volume production in the fourth quarter of 2025, was already 8% of third-quarter wafer revenue. The company said annual 2nm capacity will more than double in 2027. At the same time, overseas fabs are ramping in earnest: Arizona's second fab starts 3nm volume production in the third quarter of 2027, and the third targets 2nm and A16 before 2030. Apple confirmed that more than 100 million advanced processors for Apple devices will come out of Arizona in 2026 alone.

Three conditions hang on that speed.

First, <strong>how long the 2nm ramp weighs on margins</strong>. The initial ramp cut the third-quarter gross margin by 1.3 percentage points from the second quarter, and the fourth-quarter guide's midpoint of 66% is another 40 basis points lower. The company said overseas fab dilution is closer to 2% in 2026 and widens to 3-4 percentage points over the next few years. This is a cost taken in the middle of the chain, not a price paid by customers.

Second, <strong>whether capacity keeps up with customer bookings</strong>. The company says it builds fabs against multi-year customer production plans and now sends teams to check data-centre construction and power supply directly. Taiwan's economy minister said the 1.6nm and 1.4nm processes will be made only in Taiwan before 2030. Overseas fabs may take on 2nm, but the very leading edge stays in Taiwan, which also leaves Taiwan concentration as a variable.

Third, <strong>demand outside AI</strong>. The chief executive said AI demand is extremely robust and that agentic AI and open-source models are adding to leading-edge silicon demand. At the same time, he said consumer and price-sensitive segments are challenged by rising component prices and economic uncertainty, and that the company is being prudent in planning for 2027. The raised 2026 growth outlook of about 44% and the cautious view of 2027 came out of the same call.

The 5% move on December 16 answered none of these three questions. What the company left behind is clear, though: fourth-quarter revenue guidance of $52.3-54.3 billion, about 44% growth in 2026, capex of $60-64 billion, and 3-4 percentage points of overseas fab dilution. The answer comes on January 14, 2027.

## Checkpoints and risks

<!-- Rendered as cards from the frontmatter watchItems. -->

## Sources

- [TSMC Investor Relations — 2026 Q3 quarterly results and guidance](https://investor.tsmc.com/english/quarterly-results/2026/q3)
- [TSMC — 3Q26 Management Report (PDF)](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-10/f83780000ddc0c3b48e57a87eab6814c4ab35058/3Q26%20ManagementReport.pdf)
- [TSMC — TSMC Reports Third Quarter EPS of NT$29.43](https://pr.tsmc.com/english/news/3346)
- [TSMC — 3Q26 Earnings Conference Transcript (PDF)](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-10/eba4fac72873bf546b669bd2b5d973df5c93215d/TSMC%203Q26%20Transcript.pdf)
- [TSMC — 4Q25 Earnings Release (PDF)](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-01/3e49621566a3ca53bdf8aee2586929b666c17fd6/4Q25EarningsRelease.pdf)
- [TSMC — 1Q26 Earnings Release (PDF)](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-04/e85216eea8dccd8ca75d7e040e8d57be3ccd618b/1Q26%20EarningsRelease.pdf)
- [TSMC — TSMC Celebrates Continued U.S. Expansion (December 4, 2026)](https://pr.tsmc.com/english/news/3358)
- [CNBC — TSMC's November sales jump as AI chip demand stays strong](https://www.cnbc.com/2026/12/10/tsmcs-trade-surge-november.html)
- [TrendForce — TSMC Accelerates U.S. Buildout with $22.6 Billion Texas Campus for 2nm or Beyond, Eyes 2031 Launch](https://www.trendforce.com/news/2026/12/16/news-tsmc-accelerates-u-s-buildout-with-22-6-billion-texas-campus-for-2nm-or-beyond-eyes-2031-launch/)
- [ChipDispatch — TSMC Posts Record NT$561.9 Billion November Revenue](https://chipdispatch.com/articles/tsmc-posts-nt-561-9-billion-november-revenue-up-63-5-year-on-year)
- [ChipDispatch — TSMC Arizona to Build 100 Million Apple Chips in 2026](https://chipdispatch.com/articles/tsmc-arizona-will-build-over-100-million-apple-chips)
- [ChipDecoder — TSMC's U.S. expansion: Arizona and Texas](https://chipdecoder.com/trending/tsmc-texas)
- [Business Stats — TSMC Revenue Hits $46.7B in Q3 2026 as HPC Climbs to 68%](https://businesstats.com/tsmc-revenue/)
- [CNA — TSMC Arizona expansion ceremony on December 4; 2nm considered for Texas](https://www.cna.com.tw/news/afe/202611250153.aspx)
- [CNBC — Trump tells Xi U.S. is willing to export more chips to China, Xinhua says](https://www.cnbc.com/2026/12/16/us-export-more-chips-china.html)
- [CNBC — Apple announces $8.5 billion deal with Micron for memory](https://www.cnbc.com/2026/12/16/apple-micron-memory-deal.html)
- [Reuters via StreetInsider — US stocks rally, powered by tech shares](https://www.streetinsider.com/General+News/US+stocks+rally%2C+powered+by+tech+shares/27481345.html)
- [stockanalysis.com — TSMC (TSM) statistics and valuation](https://stockanalysis.com/stocks/tsm/statistics/)
- [stockanalysis.com — TSMC (TSM) quarterly financials](https://stockanalysis.com/stocks/tsm/financials/?p=quarterly)
- [stockanalysis.com — TSMC (TSM) quarterly cash flow statement](https://stockanalysis.com/stocks/tsm/financials/cash-flow-statement/?p=quarterly)
- [stockanalysis.com — TSMC (TSM) quarterly balance sheet](https://stockanalysis.com/stocks/tsm/financials/balance-sheet/?p=quarterly)
- [stockanalysis.com — TSMC (TSM) stock price history](https://stockanalysis.com/stocks/tsm/history/)
- [CNBC — TSMC (TSM) quote and 52-week range](https://www.cnbc.com/quotes/TSM)

*This report is for information only. It does not recommend buying or selling any security and does not replace your own investment judgment.*
