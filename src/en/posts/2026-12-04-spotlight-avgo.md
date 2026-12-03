---
title: "US Markets Spotlight · AVGO — AI revenue up threefold, and the December 9 report that has to confirm it"
date: 2026-12-04T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "Broadcom closed at $344.08 on December 3, up 1.09%. Fiscal third-quarter revenue was $29.59 billion, up 86% from a year earlier, and AI semiconductor revenue reached $16.7 billion, up 221% and 56% of the total. Guidance for the fourth quarter is $34.8 billion, of which AI is $21.7 billion. The company sees AI revenue of $115 billion in fiscal 2027 and $230 billion in fiscal 2028. The catch is that all of it runs through six customers. On November 20 a report that Google had cut 2027 TPU 8i orders by about 20% sent the stock down 12.12%; it has since recovered most of that. December 9 is where the $21.7 billion quarterly AI guide and the $115 billion outlook have to be repeated. Gross margin is coming down from 78% to 73%."
tickers: ["AVGO", "GOOGL", "META", "AMZN", "MSFT", "NVDA", "AMD", "MU", "TSM"]
spotlight:
  snapshot:
    - { label: "Close", value: "$344.08", note: "+1.09% · 30.5% below the $495 high", tone: "up" }
    - { label: "Market cap", value: "About $1.64 trillion", note: "29% below the June high" }
    - { label: "Q3 revenue", value: "$29.591 billion", note: "+86% · $29.36bn expected", tone: "up" }
    - { label: "AI semiconductor revenue", value: "$16.7 billion", note: "+221% · 56% of total", tone: "up" }
    - { label: "Infrastructure software", value: "$8.75 billion", note: "30% of total" }
    - { label: "Gross margin", value: "75.0%", note: "Q4 guide about 73%", tone: "down" }
    - { label: "Q3 operating income", value: "$20.095 billion", note: "Non-GAAP · 67.9% margin" }
    - { label: "Earnings per share", value: "$3.32", note: "+96% · non-GAAP", tone: "up" }
    - { label: "Q4 guidance", value: "$34.8 billion", note: "+93% from a year earlier" }
    - { label: "Q4 AI revenue guide", value: "$21.7 billion", note: "+236% from a year earlier", tone: "up" }
    - { label: "FY2027 AI outlook", value: "$115 billion", note: "FY2028: $230 billion" }
    - { label: "Free cash flow", value: "$13.665 billion", note: "Q3 · 46% of revenue", tone: "up" }
    - { label: "Price to earnings", value: "35.3x", note: "Trailing non-GAAP EPS $9.76" }
    - { label: "Quarterly dividend", value: "$0.65", note: "$2.60 a year · 0.8% yield" }
  charts:
    - title: "Quarterly revenue"
      unit: "billion dollars"
      caption: "Third-quarter revenue grew 86%, and the fourth-quarter guide is 93% growth. The growth rate itself is turning back up after a single quarter. What changes in the fourth quarter is the mix: AI reaches 62% of revenue, which makes the base heavier and the margin lower."
      rows:
        - { label: "FY25 Q4", sub: "Nov 2025", value: 18.02, digits: 2, note: "Actual" }
        - { label: "FY26 Q1", sub: "Feb 2026", value: 19.31, digits: 2, note: "Actual" }
        - { label: "FY26 Q2", sub: "May 2026", value: 22.19, digits: 2, note: "Actual" }
        - { label: "FY26 Q3", sub: "Aug 2026", value: 29.59, digits: 2, note: "+86%", subject: true }
        - { label: "FY26 Q4", sub: "Nov 2026", value: 34.80, digits: 2, note: "Guidance" }
    - title: "AI semiconductor revenue"
      unit: "billion dollars"
      caption: "From $6.5 billion a year ago to $21.7 billion: 3.3 times. It passed half of total revenue in the third quarter and reaches 62% in the fourth. The growth rate runs from 74% to 236%, but every dollar of it assumes six customers keep their delivery schedules."
      rows:
        - { label: "FY25 Q4", sub: "Actual", value: 6.50, digits: 2, note: "+74%" }
        - { label: "FY26 Q1", sub: "Actual", value: 8.40, digits: 2, note: "+106%" }
        - { label: "FY26 Q2", sub: "Actual", value: 10.80, digits: 2, note: "+143%" }
        - { label: "FY26 Q3", sub: "Actual", value: 16.70, digits: 2, note: "+221%", subject: true }
        - { label: "FY26 Q4", sub: "Guidance", value: 21.70, digits: 2, note: "+236%" }
    - title: "Gross margin"
      unit: "%"
      caption: "Down 4.9 points in a year, and the cause is mix. The more custom accelerators and networking it ships, the more memory content it carries, and the smaller the software share becomes. Whether 73% in the fourth quarter is the floor, or margins recover as memory prices ease, decides the direction of earnings."
      rows:
        - { label: "FY25 Q4", sub: "Actual", value: 77.9, digits: 1, note: "Non-GAAP" }
        - { label: "FY26 Q1", sub: "Actual", value: 77.0, digits: 1, note: "Non-GAAP" }
        - { label: "FY26 Q2", sub: "Actual", value: 77.1, digits: 1, note: "Non-GAAP" }
        - { label: "FY26 Q3", sub: "Actual", value: 75.0, digits: 1, note: "−2.1pt", subject: true }
        - { label: "FY26 Q4", sub: "Guidance", value: 73.0, digits: 1, note: "−2.0pt" }
    - title: "AI semiconductor revenue outlook"
      unit: "billion dollars"
      caption: "This is the company's own path: $58 billion in fiscal 2026, $115 billion in 2027 and $230 billion in 2028, doubling twice. Management says it has secured the supply for those numbers and, in the same call, put fiscal 2028 earnings above $30 a share. The larger the number, the more the six customers matter."
      rows:
        - { label: "FY2025", sub: "Actual", value: 20.0, digits: 1, note: "+65%" }
        - { label: "FY2026", sub: "Outlook", value: 58.0, digits: 1, note: "+186%" }
        - { label: "FY2027", sub: "Outlook", value: 115.0, digits: 1, note: "+98%", subject: true }
        - { label: "FY2028", sub: "Outlook", value: 230.0, digits: 1, note: "+100%" }
watchItems:
  - tag: "Earnings"
    tone: "next"
    title: "December 9 — $34.8 billion, $21.7 billion, and a repeat of $115 billion"
    detail: "Fiscal fourth-quarter results come after the close on December 9. Guidance is $34.8 billion of revenue (+93% year on year), $21.7 billion of AI semiconductors (+236%), $26.1 billion of semiconductors overall (+136%), $8.7 billion of infrastructure software (+24-25%), gross margin near 73% and a non-GAAP operating margin near 66%. Consensus is around $34.9 billion of revenue. Three things matter: whether AI revenue clears $21.7 billion, whether the $115 billion fiscal 2027 outlook is left unchanged, and where the January-quarter guide lands relative to it. A cut to the outlook trims fiscal 2028 estimates first, and the stock then reacts through the multiple rather than the quarter."
    when: "After the close, Dec 9"
  - tag: "Customers"
    tone: "down"
    title: "The Google TPU 8i cut — neither confirmed nor denied, and the report lands first"
    detail: "On November 20, TF International's Ming-Chi Kuo said his industry survey showed Google cutting 2027 shipments of Broadcom-designed TPU 8i by about 1 million units, roughly 20%, with most of the cut in the pricier 8i Max, and shifting toward MediaTek-designed 8t. Neither Google nor Broadcom confirmed it, and the stock fell 12.12% in a session. On December 1, a note projecting that the Google relationship runs to at least 2031 and that Broadcom is likely to win work on the v10i Merope processor lifted the shares 5.4%. On the third-quarter call, management said the long-term Google agreement covers multi-tens of billions of dollars of TPUs a year. Analysts also argue that unit share is not revenue: Broadcom's content per chip includes memory, networking and packaging, and Google's total TPU volumes are growing."
    when: "Dec 9 results · 2027 orders"
  - tag: "Margins"
    tone: "down"
    title: "Gross margin from 78% to 73% — growth is paid for in cost of goods"
    detail: "Gross margin was 77.9% a year ago, 75.0% in the third quarter and guided to about 73% for the fourth. Revenue grows 93% while the margin falls nearly 5 points, because memory-heavy custom accelerators and networking now dominate the mix while software falls to 30% of revenue. Management's target of more than $30 of earnings per share in fiscal 2028 requires both $230 billion of revenue and a margin recovery at the same time. The first test is whether the January-quarter guide takes gross margin below 73% on December 9."
    when: "Dec 9 · fiscal 2027 guidance"
  - tag: "Financing"
    tone: "down"
    title: "Six customers, and two of them raise the money outside"
    detail: "Broadcom says it has six custom AI customers, four of them very large. Google, Meta, Anthropic and OpenAI are the named four; the other two are undisclosed. Anthropic is expected to become Broadcom's largest XPU customer in 2027: 1GW of Ironwood in 2026, then 5GW of TPU 8i in 2027 and 10GW in 2028. OpenAI deploys 1.3GW of Jalapeño in 2027 and more than 5GW in 2028. Meta takes three generations of MTIA by the end of 2027. The financing is the catch. Broadcom set up a platform with outside investors to fund Anthropic's and OpenAI's computing build-outs and closed a first $35 billion round for Anthropic in June, and it says it may provide 'modest residual value guarantees' — meaning that if a customer's data centre opens late, Broadcom absorbs part of the equipment's value."
    when: "Quarterly disclosure · customer financing"
  - tag: "Competition"
    tone: "flat"
    title: "Between Nvidia's general-purpose GPU and MediaTek as a second source"
    detail: "Broadcom's pitch is singular: a chip co-designed for one model does the same work at half the cost of a general-purpose GPU. It says OpenAI's Jalapeño beats Grace Blackwell Ultra on inference and is comparable to Vera Rubin. On the other side sit Nvidia's rack-scale integration and CUDA ecosystem, with the Vera Rubin ramp due in 2027. Competition also exists inside the customer base: Google is building MediaTek into a second TPU supplier, while Meta and OpenAI design alongside Broadcom. Broadcom's defence is design IP — SerDes, chip-to-chip interconnect, HBM and SRAM integration, advanced packaging — and a record of going from definition to production without respins. December 9 and the 2027 volumes are where that defence gets numbers."
    when: "Dec 9 · 2027 TPU and MTIA ramps"
  - tag: "Rates"
    tone: "down"
    title: "35.3x — a multiple recalculated on a 5.08% 10-year"
    detail: "On trailing four-quarter non-GAAP earnings of $9.76 a share, the stock trades at 35.3 times. It is 29% below its June high and 30.5% below its 52-week high of $495. That multiple is a function of rates. With the 10-year at 5.08% and a 25bp hike at the December 8-9 meeting all but settled, the same earnings buy a lower price when yields rise. It is why several brokers cut their valuations in November while leaving earnings estimates alone. December 9 puts the earnings report and the Fed decision on the same day: good company numbers can still meet a lower multiple if the rate decision presses on valuations."
    when: "Dec 9 results · FOMC the same day"
sources:
  - label: "Broadcom — Third Quarter Fiscal Year 2026 financial results"
    url: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-third-quarter-fiscal-year-2026-financial"
  - label: "Broadcom — Second Quarter Fiscal Year 2026 financial results"
    url: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-second-quarter-fiscal-year-2026-financial"
  - label: "Broadcom — First Quarter Fiscal Year 2026 financial results"
    url: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-first-quarter-fiscal-year-2026-financial"
  - label: "Broadcom — Fourth Quarter and Fiscal Year 2025 financial results"
    url: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2025"
  - label: "Broadcom — Fiscal Q3 2026 earnings call transcript"
    url: "https://exa.ai/library/organization/35wbvp4jqgk/earnings/tq20q0yggpf/transcript"
  - label: "Broadcom — Fiscal Q2 2026 earnings call transcript"
    url: "https://exa.ai/library/organization/35wbvp4jqgk/earnings/fq11w5rh937/transcript"
  - label: "CNBC — Broadcom (AVGO) Q3 earnings report 2026"
    url: "https://www.cnbc.com/2026/09/02/broadcom-avgo-q3-earnings-report-2026.html"
  - label: "CNBC — Broadcom (AVGO) Q2 earnings report 2026"
    url: "https://www.cnbc.com/2026/06/03/broadcom-avgo-earnings-report-q2-2026.html"
  - label: "IG — Broadcom results preview: can explosive AI growth overcome concerns?"
    url: "https://www.ig.com/uk/news-and-trade-ideas/broadcom-results-preview--can-explosive-ai-growth-overcome-rising-concerns-over-the-AI-boom-261203"
  - label: "stockanalysis.com — Broadcom falls 11% after an analyst says Google cut 2027 orders for its TPU 8i chips"
    url: "https://stockanalysis.com/news/broadcom-falls-google-tpu-cut-mediatek/"
  - label: "Investing.com — Why is Broadcom stock sliding today?"
    url: "https://www.investing.com/news/stock-market-news/why-is-broadcom-stock-sliding-today-93CH-5042272"
  - label: "Bloomberg (Yahoo Finance) — Broadcom predicts surge in AI chip sales over next two years"
    url: "https://sg.finance.yahoo.com/news/broadcom-predicts-surge-ai-chip-190237314.html"
  - label: "Investing.com — Broadcom just replaced Nvidia as Morgan Stanley's top chip pick"
    url: "https://www.investing.com/analysis/broadcom-just-replaced-nvidia-as-morgan-stanleys-top-chip-pickheres-why-200692753"
  - label: "Yahoo Finance — Broadcom stock jumps on potential new Google chip win through 2031"
    url: "https://finance.yahoo.com/technology/articles/broadcom-stock-jumps-potential-google-160307534.html"
  - label: "Trefis (Yahoo Finance) — Two reasons to stay away from Broadcom stock now"
    url: "https://finance.yahoo.com/markets/stocks/articles/two-reasons-stay-away-broadcom-150833425.html"
  - label: "stockanalysis.com — Broadcom (AVGO) stock price history"
    url: "https://stockanalysis.com/stocks/avgo/history/"
---

## The company, and where it sits in the chain

Broadcom sells chips, and it also designs them with its customers. The business is two blocks. Semiconductor solutions makes custom AI accelerators — XPUs — plus AI networking and ordinary parts such as Wi-Fi and broadband. Infrastructure software is built around VMware Cloud Foundation. In fiscal 2025, revenue of $63.887 billion split into $36.858 billion of semiconductors and $27.029 billion of software. One year later the balance has shifted: in the fiscal third quarter of 2026 semiconductors were $20.8 billion, 70% of the company, and AI semiconductors alone were $16.7 billion, 56% of total revenue.

Its place in the chain differs from Nvidia's. Nvidia sells standardised GPUs and racks to as many buyers as possible; Broadcom co-designs a chip with a handful of very large customers to fit their own models. Above it sit TSMC's foundry and advanced packaging and the high-bandwidth memory of SK Hynix, Samsung and Micron. Below it sit six customers led by Google, Meta, Anthropic and OpenAI. What Broadcom earns is not the margin on a single die but the content of a rack: chip, networking, packaging and memory together. That is why a loss of unit share need not mean lost revenue, and why a customer's delayed data centre can leave inventory and commitments on Broadcom's books.

The products carry customers' names. For Google it builds TPUs: Ironwood, TPU v7, shipped in volume to Google and Anthropic in the third quarter, and the inference-tuned v8i went into production ahead of MediaTek's v8t. For OpenAI it shipped Jalapeño, that company's first custom accelerator. For Meta it will deliver three generations of MTIA by the end of 2027. Networking comes with it: Tomahawk 6 switches, DSPs and optical components. Broadcom's argument that "when you co-develop a chip optimised for your particular LLM workloads, you will outperform any GPU" rests on that bundle.

## The quarter, and the numbers that matter

Fiscal third-quarter revenue, for the quarter ended August 2, was <strong>$29.591 billion</strong>, up 86% from a year earlier and 33% from the prior quarter, beating the $29.36 billion consensus. Semiconductors were <strong>$20.8 billion</strong>, up 127% and 70% of the total, and AI semiconductors within them were <strong>$16.7 billion</strong>, up 221%. AI rose from 49% of revenue in the second quarter to 56%. Infrastructure software was $8.75 billion, 30% of revenue. Custom accelerator shipments rose more than 3.5 times year on year and were 73% of AI revenue, and AI revenue from the six XPU customers more than tripled.

Profit grew faster than sales, but the margin came down. Non-GAAP operating income was <strong>$20.095 billion</strong>, a 67.9% margin, with GAAP operating income at $15.955 billion. Non-GAAP net income was $16.372 billion and GAAP $13.088 billion. Earnings per share were $2.68 on a GAAP basis and <strong>$3.32</strong> non-GAAP, up 96%. Gross margin fell 2.1 points to 75.0% from 77.1% as memory-heavy custom chips and networking took a larger share. Free cash flow was <strong>$13.665 billion</strong>, 46% of revenue, and cash at quarter end was $24.0 billion.

Fourth-quarter guidance is <strong>$34.8 billion</strong> of revenue, up 93% year on year: $26.1 billion of semiconductors (+136%), including <strong>$21.7 billion</strong> of AI (+236%), $4.3 billion of non-AI semiconductors and $8.7 billion of infrastructure software (+24-25%). The guide assumes gross margin near 73%, a non-GAAP operating margin near 66%, $1.4 billion of capital spending, a 16% non-GAAP tax rate and 4.94 billion shares. In the same release the company raised its fiscal 2026 AI revenue outlook to <strong>$58 billion</strong> from $56 billion and laid out <strong>$115 billion</strong> for fiscal 2027 and <strong>$230 billion</strong> for fiscal 2028, with earnings per share above $30 targeted for fiscal 2028.

Cash goes back to shareholders. The quarterly dividend is $0.65, or $2.60 a year, a 0.8% yield at today's price; the company raised it 10% on the back of $26.9 billion of fiscal 2025 free cash flow. At $344.08 against trailing four-quarter non-GAAP earnings of $9.76, the stock trades at <strong>35.3 times</strong>. It is 29% below its June high and 30.5% below the 52-week high of $495.

## What happened overnight, and the competitive picture

The stock closed at <strong>$344.08 (+1.09%)</strong> on December 3. It opened at $343.57, reached $345.67, fell to $337.81 and finished higher on volume of 15.52 million shares. That is the continuation of a retracement from November 20, when Ming-Chi Kuo of TF International said his survey showed Google cutting 2027 shipments of Broadcom-designed TPU 8i by about 1 million units, roughly 20%, with most of the cut in the pricier 8i Max, and shifting to MediaTek-designed 8t. On a day the chip index fell 8%, Broadcom closed <strong>12.12% lower at $304.65</strong>. Neither company confirmed the report.

The rebound came ten days later. On December 1 a note projecting that the Google relationship runs to at least 2031 and that Broadcom is likely to win work on the v10i Merope processor lifted the shares 5.4%. On December 2, Morgan Stanley was reported to have named Broadcom its top chip pick in place of Nvidia, and the stock closed flat. It added 1.09% on December 3, about 13% above the November 20 close.

Competition works at different layers. Nvidia's GPUs remain the standard for training and general inference, with the Vera Rubin ramp due in 2027; what Broadcom sells is less a substitute than a complement. Its claim is that a chip designed around one model runs the same work at half the cost of a GPU, and that OpenAI's Jalapeño beats Grace Blackwell Ultra on inference and is comparable to Vera Rubin. At the same time a second supplier is growing inside the customer base: Google is building MediaTek into a TPU 8t supplier while Broadcom answers with design speed, shipping v8i into production ahead of v8t.

The customer map changes again in 2027. Broadcom says Anthropic becomes its largest XPU customer that year: after 1GW of Ironwood in 2026, 5GW of TPU 8i in 2027 and 10GW in 2028. OpenAI deploys 1.3GW of Jalapeño in 2027 and more than 5GW in 2028, becoming the second-largest. Meta takes three generations of MTIA by the end of 2027 and 3GW through 2028. Google has a multi-year agreement covering multi-tens of billions of dollars of TPUs a year. Four of the six customers have committed at that scale.

## Checkpoints and risks

The first gate is the fiscal fourth-quarter report after the close on December 9. Guidance is $34.8 billion of revenue and $21.7 billion of AI; consensus is about $34.9 billion. The questions are whether AI revenue clears the guide, whether the $115 billion fiscal 2027 outlook is repeated, and where the January-quarter guide lands above it. A lower outlook trims fiscal 2028 estimates first, and the stock reacts through the multiple rather than the quarter.

The second is customer concentration. Most AI revenue comes from six customers, and four of them carry the bulk. The Google TPU 8i report arrives at the results neither confirmed nor denied. Unit share and revenue can still diverge: Broadcom's content per chip includes memory, networking and packaging, and Google's total TPU volumes are growing. The numbers to watch are the January-quarter AI guide and the direction of 2027 volumes.

The third is margin. Gross margin has come from 78% to 73% in a year while revenue grows 93%, and the cause is the memory-heavy custom mix. The target of more than $30 of earnings per share in fiscal 2028 requires $230 billion of revenue and a margin recovery together. Whether HBM prices ease and when early ramp costs end decides that.

The fourth is financing. Broadcom built a platform with outside investors to fund Anthropic's and OpenAI's computing, closing a first $35 billion round for Anthropic in June, and it may provide "modest residual value guarantees" — if a customer cannot bring capacity online on time, Broadcom absorbs part of the equipment's value. Management itself said it does not assume that all 30GW across customers is deployed within 2027-28. In a business where revenue is recognised before the cash arrives, the size of those guarantees is the next cycle's variable.

The fifth is competition. Nvidia's general-purpose GPUs, MediaTek as a second source, and customers' own designs each press on Broadcom's share at a different layer. Its defence is design IP, speed to production and multi-year agreements with six customers. December 9 and the 2027 TPU and MTIA ramps are where that defence is measured.

The last is rates and the multiple. 35.3 times is calculated with the 10-year at 5.08% and a December hike all but settled. December 9 puts earnings and the Fed decision on the same day. Good company numbers can meet a lower multiple if the rate decision presses on valuations, and a lower yield makes the same earnings more expensive. Where a stock that has fallen about 30% from its June high settles between those two is December's last checkpoint.

## Sources

- [Broadcom — Third Quarter Fiscal Year 2026 financial results](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-third-quarter-fiscal-year-2026-financial)
- [Broadcom — Second Quarter Fiscal Year 2026 financial results](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-second-quarter-fiscal-year-2026-financial)
- [Broadcom — First Quarter Fiscal Year 2026 financial results](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-first-quarter-fiscal-year-2026-financial)
- [Broadcom — Fourth Quarter and Fiscal Year 2025 financial results](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2025)
- [Broadcom — Fiscal Q3 2026 earnings call transcript](https://exa.ai/library/organization/35wbvp4jqgk/earnings/tq20q0yggpf/transcript)
- [Broadcom — Fiscal Q2 2026 earnings call transcript](https://exa.ai/library/organization/35wbvp4jqgk/earnings/fq11w5rh937/transcript)
- [CNBC — Broadcom (AVGO) Q3 earnings report 2026](https://www.cnbc.com/2026/09/02/broadcom-avgo-q3-earnings-report-2026.html)
- [CNBC — Broadcom (AVGO) Q2 earnings report 2026](https://www.cnbc.com/2026/06/03/broadcom-avgo-earnings-report-q2-2026.html)
- [IG — Broadcom results preview: can explosive AI growth overcome concerns?](https://www.ig.com/uk/news-and-trade-ideas/broadcom-results-preview--can-explosive-ai-growth-overcome-rising-concerns-over-the-AI-boom-261203)
- [stockanalysis.com — Broadcom falls 11% after an analyst says Google cut 2027 orders for its TPU 8i chips](https://stockanalysis.com/news/broadcom-falls-google-tpu-cut-mediatek/)
- [Investing.com — Why is Broadcom stock sliding today?](https://www.investing.com/news/stock-market-news/why-is-broadcom-stock-sliding-today-93CH-5042272)
- [Bloomberg (Yahoo Finance) — Broadcom predicts surge in AI chip sales over next two years](https://sg.finance.yahoo.com/news/broadcom-predicts-surge-ai-chip-190237314.html)
- [Investing.com — Broadcom just replaced Nvidia as Morgan Stanley's top chip pick](https://www.investing.com/analysis/broadcom-just-replaced-nvidia-as-morgan-stanleys-top-chip-pickheres-why-200692753)
- [Yahoo Finance — Broadcom stock jumps on potential new Google chip win through 2031](https://finance.yahoo.com/technology/articles/broadcom-stock-jumps-potential-google-160307534.html)
- [Trefis (Yahoo Finance) — Two reasons to stay away from Broadcom stock now](https://finance.yahoo.com/markets/stocks/articles/two-reasons-stay-away-broadcom-150833425.html)
- [stockanalysis.com — Broadcom (AVGO) stock price history](https://stockanalysis.com/stocks/avgo/history/)

*This report is published for information only. It does not recommend buying or selling any security and is not investment advice.*
