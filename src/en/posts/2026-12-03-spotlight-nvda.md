---
title: "US Markets Spotlight · NVDA — $115.8 billion of revenue, a stock below its 50-day line"
date: 2026-12-03T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Nvidia closed at $151.72 on December 2, down 3.16%. Third-quarter revenue rose 103% to $115.8 billion and data centre revenue reached $107.6 billion, yet the stock sits 37.7% below its 52-week high and under both its 50-day and 200-day averages. Lawmakers said after Tuesday's 11-hour closed-door House interviews that Jensen Huang acknowledged some chips had been diverted to China, and he faces a public Senate hearing on December 3. The company announced a multiyear inference partnership with Cerebras on December 1; fourth-quarter guidance is $130 billion with gross margin falling to 71-72%; and supply commitments rose to $390 billion from $279 billion."
tickers: ["NVDA", "AMZN", "MSFT", "GOOGL", "META", "ORCL", "TSM", "AMD", "AVGO", "MU"]
spotlight:
  snapshot:
    - { label: "Close", value: "$151.72", note: "-3.16% · 37.7% below the 52-week high", tone: "down" }
    - { label: "Market cap", value: "About $3.67T", note: "Second in the world · 52-week high $243.37" }
    - { label: "Q3 revenue", value: "$115.8B", note: "+103% · consensus $109.3B", tone: "up" }
    - { label: "Data centre revenue", value: "$107.6B", note: "+110% · 93% of total", tone: "up" }
    - { label: "Hyperscale / ACIE", value: "$60.1B / $47.5B", note: "ACIE +195% from a year ago", tone: "up" }
    - { label: "Gross margin", value: "74.9%", note: "Q4 guide 71-72%", tone: "down" }
    - { label: "Q3 operating income", value: "$77.9B", note: "67.2% operating margin" }
    - { label: "Earnings per share", value: "$2.68", note: "+111% · adjusted", tone: "up" }
    - { label: "Q4 guidance", value: "$130.0B", note: "±3% · assumes no China data centre revenue" }
    - { label: "Supply commitments", value: "$390B", note: "Up from $279B in Q2", tone: "down" }
    - { label: "Maximum guarantee exposure", value: "$118B", note: "Includes $105B for SB Energy Ohio", tone: "down" }
    - { label: "Price/earnings", value: "18.1x", note: "On trailing four-quarter EPS of $8.39" }
  charts:
    - title: "Quarterly revenue"
      unit: "$bn"
      caption: "Revenue doubled in a year. The $130 billion fourth-quarter guide is nearly twice the $68.1 billion of the same quarter a year earlier, and the fiscal 2028 growth outlook was raised to 75% from 70%. The growth rate itself, however, steps down from 103% in Q3 to roughly 90% in Q4."
      rows:
        - { label: "Q3 FY26", sub: "Oct 2025", value: 57.01, digits: 2, note: "reported" }
        - { label: "Q4 FY26", sub: "Jan 2026", value: 68.13, digits: 2, note: "+20% q/q" }
        - { label: "Q1 FY27", sub: "Apr 2026", value: 81.62, digits: 2, note: "+20% q/q" }
        - { label: "Q2 FY27", sub: "Jul 2026", value: 96.20, digits: 2, note: "+18% q/q" }
        - { label: "Q3 FY27", sub: "Oct 2026", value: 115.80, digits: 2, note: "+103% · +20%", subject: true }
    - title: "Data centre revenue"
      unit: "$bn"
      caption: "Data centre is 93% of revenue. In Q3, hyperscale was $60.1 billion, up 71% from a year earlier, and AI clouds, industrial and enterprise (ACIE) was $47.5 billion, up 195%. ACIE is growing far faster, which means the customer base has broadened. It is also where the credit risk sits."
      rows:
        - { label: "Q3 FY26", sub: "reported", value: 51.22, digits: 2, note: "+22%" }
        - { label: "Q4 FY26", sub: "reported", value: 62.31, digits: 2, note: "+22%" }
        - { label: "Q1 FY27", sub: "reported", value: 75.25, digits: 2, note: "+21%" }
        - { label: "Q2 FY27", sub: "reported", value: 89.00, digits: 2, note: "+18%" }
        - { label: "Q3 FY27", sub: "reported", value: 107.61, digits: 2, note: "+110%", subject: true }
    - title: "Quarterly operating income"
      unit: "$bn"
      caption: "Operating income more than doubled while revenue doubled. The operating margin climbed from 63.2% to 66.9%, and in Q4 it should fall for the first time as gross margin drops about three points."
      rows:
        - { label: "Q3 FY26", sub: "reported", value: 36.01, digits: 2, note: "63.2%" }
        - { label: "Q4 FY26", sub: "reported", value: 44.30, digits: 2, note: "65.0%" }
        - { label: "Q1 FY27", sub: "reported", value: 53.54, digits: 2, note: "65.6%" }
        - { label: "Q2 FY27", sub: "reported", value: 63.70, digits: 2, note: "66.2%" }
        - { label: "Q3 FY27", sub: "reported", value: 77.50, digits: 2, note: "66.9%", subject: true }
    - title: "Supply commitments"
      unit: "$bn"
      caption: "Up $111 billion in a single quarter. The company says most of the increase is multi-year memory secured in advance. The obligation builds before the revenue does, and if customers' data centres open late, the inventory and the cash stay tied up."
      rows:
        - { label: "Q2 FY27", sub: "quarter end", value: 279, digits: 0, note: "reported" }
        - { label: "Q3 FY27", sub: "quarter end", value: 390, digits: 0, note: "+40%", subject: true }
watchItems:
  - tag: "Regulation"
    tone: "down"
    title: "The Senate on Thursday, then Commerce — the questions around the company set the price"
    detail: "The Senate Banking Committee holds a public hearing at 10 a.m. on December 3 under the title 'Protecting America's AI Advantage: Oversight of U.S. Export Controls.' The closed-door House Foreign Affairs and Select Committee on China interviews on December 1 ran more than 11 hours, after which ranking Democrat Gregory Meeks said Huang 'admitted under oath' that some chips had been diverted to China. Republican chairman John Moolenaar said he dropped his claim that smuggling was 'fake news.' On December 10, Commerce Secretary Howard Lutnick reversed his commitment to appear and chairman Tim Scott is weighing a subpoena. Layered on top is the Commerce interim final rule effective November 19, which requires licences for advanced chips going to Indonesia, Malaysia, Singapore, Thailand and Brazil, and the requirement that non-U.S. neoclouds run Nvidia's chip-tracking software. What the stock prices is not a fine but a revenue ceiling: the fourth-quarter outlook assumes no China data centre revenue at all."
    when: "Dec 3 Senate · Dec 10 Commerce"
  - tag: "Margins"
    tone: "down"
    title: "A 71-72% gross margin in Q4 — the low point of this cycle is now"
    detail: "Gross margin was 74.9% in Q3 and is guided to 71-72% in Q4. The company attributes that to the early Vera Rubin ramp and revised pricing, calls Q4 the trough, and guides fiscal 2028 back to 72-73%. At $130 billion of revenue and 72%, gross profit is about $93.6 billion, higher than Q3's $86.7 billion but growing more slowly than revenue. The market is watching two things: how fast Rubin production settles and margins recover into the mid-70s, and whether HBM prices ease enough to bring cost down. The $390 billion of memory commitments sits on the other side of that cost."
    when: "Q4 results Feb 2027 · fiscal 2028"
  - tag: "Balance sheet"
    tone: "down"
    title: "$390 billion of supply commitments and $118 billion of guarantees — growth is moving onto the balance sheet"
    detail: "Supply commitments rose to $390 billion at the end of Q3 from $279 billion in Q2, mostly multi-year memory. Add $32 billion of commitments tied to AI cloud providers and up to $118 billion of maximum guarantee exposure, including up to $105 billion of credit support for land, power and buildings at SB Energy's Ohio campus, which is leased to OpenAI for 20 years. In a business where revenue is recognised before the cash arrives, commitments and guarantees are both evidence of demand and a risk the company carries if customers' schedules slip. This is the structure S&P pointed at when it put Nvidia on downgrade watch over governance and circular-financing concerns."
    when: "Disclosed quarterly · S&P review"
  - tag: "Earnings"
    tone: "next"
    title: "February's fourth quarter — $130 billion and 72% have to arrive together"
    detail: "The fourth-quarter guide is $130 billion, plus or minus 3%, above the $125.1 billion consensus, and the fiscal 2028 growth outlook rose to 75% from 70%. The two numbers have to be read together. Revenue above $130 billion with gross margin below 71% disappoints on earnings; margin above 73% is a tailwind even if growth is unchanged. The quarter also contains an extra fiscal week, so the first check is whether sequential growth of 20% holds without it."
    when: "Q4 results Feb 2027"
  - tag: "Competition"
    tone: "flat"
    title: "Inference with Cerebras — why Nvidia turned a competitor into a partner"
    detail: "On December 1 Nvidia and Cerebras announced a multiyear strategic collaboration. Nvidia's GB300 NVL72 handles prompt processing (prefill), Cerebras CS-3 handles token generation (decode), and Nvidia's open-source Dynamo framework coordinates the two. In 2027 the design extends to Vera Rubin NVL72 and Cerebras CS-4 and CS-5, and the companies are exploring NVLink Fusion and the MGX rack architecture. No financial terms were disclosed. The deal concedes that inference is not one chip's problem, and at the same time pulls part of the market that ASICs and wafer-scale silicon would have taken into Nvidia's own stack. Add the Hugging Face acquisition agreement and the company is widening what it sells from chips to developer reach and runtime."
    when: "Cerebras Cloud this year · 2027 roadmap"
  - tag: "Flows"
    tone: "flat"
    title: "18.1 times — a cheap-looking multiple gets recalculated on a 5.08% yield"
    detail: "On trailing four-quarter adjusted earnings of $8.39 a share, the stock trades at 18.1 times. That looks low for a company growing revenue more than 100%, but with the 10-year at 5.08% and a December hike all but settled, the multiple is a function of rates. The stock is 37.7% below its 52-week high of $243.37 and under both its 50-day average of $199.47 and its 200-day average of $202.37. Good earnings with higher yields compress the multiple; lower yields make the same earnings more expensive. Friday's payrolls and the December 9 Fed meeting decide the next move."
    when: "Dec 4 payrolls · Dec 9 FOMC"
sources:
  - label: "NVIDIA — Third Quarter Fiscal 2027 results"
    url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/default.aspx"
  - label: "NVIDIA — Q3 FY27 CFO commentary (SEC filing)"
    url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm"
  - label: "NVIDIA — CEO transition announcement"
    url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/default.aspx"
  - label: "NVIDIA — Fourth Quarter and Fiscal 2026 results"
    url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2026/default.aspx"
  - label: "NVIDIA — First Quarter Fiscal 2027 results"
    url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2027/default.aspx"
  - label: "CNBC — Nvidia Q3 2027 earnings report"
    url: "https://www.cnbc.com/2026/11/17/nvidia-nvda-earnings-report-q3-2027.html"
  - label: "Cerebras — Cerebras and NVIDIA collaborate to accelerate agentic inference"
    url: "https://www.cerebras.ai/press-release/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference"
  - label: "CNBC — Cerebras stock soars 17% on Nvidia AI inference partnership"
    url: "https://www.cnbc.com/2026/12/01/cerebras-stock-nvidia-partnership.html"
  - label: "CNBC — Jensen Huang admitted that Nvidia chips had been diverted to China, lawmakers say"
    url: "https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html"
  - label: "CNBC — Senate banking chair 'prepared to compel' Lutnick to testify on Nvidia"
    url: "https://www.cnbc.com/2026/12/01/lutnick-senate-testimony-nvidia-huang.html"
  - label: "Reuters (StreetInsider) — Wall Street ends mixed; Nvidia weighs on Nasdaq"
    url: "https://www.streetinsider.com/Market+Check/Wall+Street+ends+mixed%3B+Nvidia+weighs+on+Nasdaq/27423884.html"
  - label: "Futurum — NVIDIA Q3 FY 2027: Vera Rubin gains raise supply commitments"
    url: "https://futurumgroup.com/insights/nvidia-q3-fy-2027-vera-rubin-gains-raise-supply-commitments/"
  - label: "Data Center Dynamics — Nvidia partners with Cerebras to boost agentic AI inference"
    url: "https://www.datacenterdynamics.com/en/news/nvidia-partners-with-cerebras-to-boost-agentic-ai-inference/"
  - label: "Yahoo Finance — NVIDIA (NVDA) historical prices"
    url: "https://finance.yahoo.com/quote/NVDA/history/"
  - label: "Nasdaq — PHLX Semiconductor (SOX) overview, 2026-12-02"
    url: "https://indexes.nasdaq.com/Index/Overview/sox"
  - label: "TreasuryBonds.com — Bond Market Wrap-Up: 10-year back at 5.08%"
    url: "https://treasurybonds.com/news/2026-12-02-bond-market-wrap-up-yields-climb-again-10-year-back-at-508/"
---

## The company, and where it sits in the chain

Nvidia is midway between selling chips and selling AI factories. Data centre was $193.7 billion of fiscal 2026's $215.9 billion of revenue, more than 90%, and in the third quarter it was $107.6 billion of $115.8 billion. What it sells is not a graphics processor but a rack: GPUs and its own Vera CPUs, NVLink switching, Spectrum-X Ethernet and InfiniBand networking, and software such as Dynamo, all delivered as one system. Customers are not buying parts; they are buying a production asset whose value is measured in tokens per megawatt.

Its place in the chain runs long in both directions. Upstream are TSMC's foundry and advanced packaging, the high-bandwidth memory of SK Hynix, Samsung and Micron, substrates, optical modules and server assembly. The company's explanation that most of its $390 billion of supply commitments is multi-year memory says plainly where a large part of its cost sits. Downstream are hyperscalers, AI clouds, and industrial, enterprise and sovereign customers. Hyperscale revenue was $60.1 billion in the third quarter, up 71% from a year earlier, while AI clouds, industrial and enterprise (ACIE) reached $47.5 billion, up 195%. Growth is shifting from the public clouds to neoclouds, sovereign AI and enterprises, which means customers' credit and their ability to raise money now move the revenue line.

The product cycle turns every year. Vera Rubin NVL72 began shipping in the third quarter, about $20 billion of product in its first quarter, which the company calls its fastest ramp. CoreWeave, Google Cloud, Microsoft Azure, Oracle Cloud Infrastructure and Nebius are running racks, with SpaceX coming online soon. The selling argument is 10 times as many tokens per watt as GB300 on the MLPerf Endpoints benchmark. The cost of that speed is what the rest of this report is about: components secured in advance, customers' data centres opening on time, and margin absorbing the initial production cost.

Two things changed recently. First, the company accepted that inference's bottleneck has moved from prompt processing to token generation and partnered with Cerebras rather than fighting it. Second, it agreed to buy Hugging Face. In a phase where chip performance alone is getting harder to differentiate, the judgement is that the next contest is over where developers choose models and run agents.

## The quarter, and the numbers that matter

Third-quarter revenue was <strong>$115.8 billion</strong>, up 103% from a year earlier and 20% sequentially, ahead of the $109.3 billion consensus and the $110.2 billion high end of guidance. Data centre revenue was <strong>$107.6 billion</strong>, up 110%, and edge computing $8.2 billion, up 42%. Hyperscale was $60.1 billion (+71%) and ACIE $47.5 billion (+195%). A broader customer base is a real achievement. It is also true that ACIE is where neoclouds and sovereign AI sit, and those are the customers most dependent on financing.

Profit grew faster than revenue. Gross margin was 74.8% on a GAAP basis and 74.9% adjusted, up 1.4 points from a year earlier. Operating income was <strong>$77.9 billion</strong> adjusted, a 67.2% margin. Net income was $64.9 billion and adjusted earnings per share <strong>$2.68</strong>, up 111%. That came in the first year stock-based compensation was included in the adjusted measures.

The fourth-quarter guide is <strong>$130 billion</strong>, plus or minus 3%, in a quarter with an extra fiscal week and no China data centre revenue assumed. Gross margin falls to <strong>71-72%</strong>. The company calls that the result of the early Rubin ramp and revised pricing, says Q4 is the trough, and guides fiscal 2028 back to 72-73%. In the same release it raised its fiscal 2028 revenue growth outlook to 75% from 70%. Higher growth, lower margin.

Cash went back to shareholders as well. The company returned <strong>$28.1 billion</strong> in buybacks and dividends in the third quarter and has $227.3 billion left on an authorisation it raised by $150 billion in September. The $0.25 quarterly dividend goes to shareholders of record on December 2 and is paid on December 23. At $151.72 and trailing four-quarter adjusted earnings of $8.39, the stock trades at 18.1 times.

The balance sheet now carries the cost of growth. Supply commitments rose to <strong>$390 billion</strong> from $279 billion, with $32 billion tied to AI cloud providers. Maximum guarantee exposure is <strong>$118 billion</strong>, including up to $105 billion of credit support for SB Energy's Ohio campus. China contributed $2.4 billion of licensed Hopper product in the quarter, and none of it is in the fourth-quarter outlook; that growth rate is being delivered with China essentially absent.

## What happened overnight, and the competitive picture

The stock closed at <strong>$151.72, down 3.16%</strong>, from a previous close of $156.42, trading as low as $149.22 on volume of about 200 million shares against a 30-day average of 168 million. The SOX fell 2.59% the same day, so this was not a single-stock event. The trigger, though, came from Washington. After more than 11 hours of closed-door interviews before the House Foreign Affairs Committee and the House Select Committee on China, ranking Democrat Gregory Meeks said Huang 'admitted under oath' that some chips had been diverted to China. Republican chairman John Moolenaar said he dropped his claim that smuggling was 'fake news,' and Rep. Brian Mast described a 'willful blindness' where national security meets the company's chips. Huang's prepared remarks said Nvidia had not sold restricted chips to customers it believed were diverting them, but the argument has moved to the company's duty of oversight.

The backdrop is turmoil inside the company. Huang resigned as chief executive and from the board on November 12 over a personal scandal, and chief financial officer Colette Kress became interim CEO. The third-quarter results on November 17 were filed under her name. Huang returned on November 23, and the board appointed Harvey Jones as its first-ever chair. How the market treats a company that changed chief executive twice in a month is a question for its discount rate, separate from its earnings. S&P's downgrade watch over governance and circular financing sits in the same file.

The public Senate Banking Committee hearing at 10 a.m. on December 3 is the next stop. The title is 'Protecting America's AI Advantage: Oversight of U.S. Export Controls,' and the questions are likely to run along three lines: diversion around Megaspeed and Alice Huang, the Blackwell racks found in a Shanghai data centre, and Huang's relationship with President Trump. Meeks said Huang told the committee he regularly deletes his text messages, which likely included exchanges with the president, and that he has committed to preserving them going forward. On December 10, Commerce Secretary Howard Lutnick reversed his commitment to appear and chairman Tim Scott is weighing a subpoena. Jed Ellerbroek of Argent Capital put the market's problem plainly: 'Investors have basically decided to give Jensen a pass, but lawmakers and regulators have not.'

The company moved on strategy the same week. On December 1 it announced a multiyear collaboration with Cerebras: GB300 NVL72 handles prompt processing, Cerebras CS-3 handles token generation, and Nvidia's open-source Dynamo coordinates the two. KV cache moves over remote direct memory access on RoCE, the service runs in Cerebras Cloud this year, and customer data-centre deployments have begun. In 2027 the design extends to Vera Rubin NVL72 and CS-4 and CS-5. No financial terms were disclosed, and Cerebras stock rose 17% on the day. The company that was cast as a rival is now the decode half of an Nvidia system.

Competition differs by layer. AMD is the only general-purpose alternative in training and inference; the largest customers' own chips are built by Broadcom and Marvell as custom ASICs. Google sells TPUs to outside customers, and Meta is moving to a mix of its own silicon plus rented capacity from Crux AI and Google Cloud. Nvidia's defence is a yearly product cadence, rack-scale integration, and the software layer running from CUDA to Dynamo. Whether that holds shows up in Broadcom's December 9 report and in the Rubin ramp through 2027.

## Checkpoints and risks

The first gate is the hearings: the Senate on December 3 and Commerce on December 10. So far the pressure is political rather than a fine or a ban. If anti-smuggling legislation is actually written, however, the scope of export controls widens and the cost shows up as a revenue ceiling. The company's decision to assume zero China data centre revenue in the fourth quarter already prices the worst case; any loosening of licences creates immediate upside.

The second is margin. Whether 71-72% really is the trough and whether fiscal 2028 returns to 72-73% decides the earnings path. Revenue above $130 billion with margin below 71% has the market looking at cost, not growth. Early Rubin production cost, HBM prices and the unit economics of $390 billion of supply commitments all feed into that number.

The third is customers' finances. ACIE delivered 195% growth, and that group includes neoclouds and sovereign AI projects built on debt. The company's $32 billion of commitments to those customers, and up to $105 billion of credit support for the SB Energy Ohio campus leased to OpenAI, mean that if a customer cannot pay, Nvidia carries the equipment and the inventory. That is the point S&P's 'circular financing' note is aimed at.

The fourth is competition. The more customers build their own silicon, the smaller Nvidia's share. Google's external TPU sales, Broadcom's ASICs, Marvell's custom chips and Cerebras's decode each press on the company's pricing from a different layer. Partnering with Cerebras acknowledges that pressure; it also hands over part of the inference market.

The fifth is rates and the multiple. 18.1 times is low against the growth rate, but with the 10-year at 5.08% and a December hike settled, the multiple is a rate-sensitive number. A stock below its 50-day and 200-day averages says the market is looking at rates and politics before earnings. Friday's payrolls, the December 9 Fed meeting and February's fourth-quarter results will set the direction in that order.

The last is governance. A chief executive left and returned within a month, and the board created a chair for the first time. Good numbers will not settle that story, and until it is settled institutional buying stays slow. If the hearings pass without incident and the fourth quarter meets guidance, today's discount can narrow quickly.

## Sources

- [NVIDIA — Third Quarter Fiscal 2027 results](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/default.aspx)
- [NVIDIA — Q3 FY27 CFO commentary (SEC filing)](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm)
- [NVIDIA — CEO transition announcement](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/default.aspx)
- [NVIDIA — Fourth Quarter and Fiscal 2026 results](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2026/default.aspx)
- [NVIDIA — First Quarter Fiscal 2027 results](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2027/default.aspx)
- [CNBC — Nvidia Q3 2027 earnings report](https://www.cnbc.com/2026/11/17/nvidia-nvda-earnings-report-q3-2027.html)
- [Cerebras — Cerebras and NVIDIA collaborate to accelerate agentic inference](https://www.cerebras.ai/press-release/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference)
- [CNBC — Cerebras stock soars 17% on Nvidia AI inference partnership](https://www.cnbc.com/2026/12/01/cerebras-stock-nvidia-partnership.html)
- [CNBC — Jensen Huang admitted that Nvidia chips had been diverted to China, lawmakers say](https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html)
- [CNBC — Senate banking chair 'prepared to compel' Lutnick to testify on Nvidia](https://www.cnbc.com/2026/12/01/lutnick-senate-testimony-nvidia-huang.html)
- [Reuters (StreetInsider) — Wall Street ends mixed; Nvidia weighs on Nasdaq](https://www.streetinsider.com/Market+Check/Wall+Street+ends+mixed%3B+Nvidia+weighs+on+Nasdaq/27423884.html)
- [Futurum — NVIDIA Q3 FY 2027: Vera Rubin gains raise supply commitments](https://futurumgroup.com/insights/nvidia-q3-fy-2027-vera-rubin-gains-raise-supply-commitments/)
- [Data Center Dynamics — Nvidia partners with Cerebras to boost agentic AI inference](https://www.datacenterdynamics.com/en/news/nvidia-partners-with-cerebras-to-boost-agentic-ai-inference/)
- [Yahoo Finance — NVIDIA (NVDA) historical prices](https://finance.yahoo.com/quote/NVDA/history/)
- [Nasdaq — PHLX Semiconductor (SOX) overview, 2026-12-02](https://indexes.nasdaq.com/Index/Overview/sox)
- [TreasuryBonds.com — Bond Market Wrap-Up: 10-year back at 5.08%](https://treasurybonds.com/news/2026-12-02-bond-market-wrap-up-yields-climb-again-10-year-back-at-508/)
