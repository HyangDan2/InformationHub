---
title: "China AI Spotlight · Hygon — Shenshan 4 unveiled: FP16 1.6P, 288GB HBM3E, 3,000W, still sampling"
date: 2026-12-21T20:00:00+09:00
reportKind: "spotlight"
summary: "Hygon unveiled Shenshan 4 on December 15 with 1.6 PFLOPS of FP16, 3.15 PFLOPS of FP8, 288GB of HBM3E at 7.2TB/s and a 3,000W TDP. The filing says it is still sampling with no volume revenue, and the stock fell 2.07% on launch day and 3.95% on December 21 to 189.22 yuan."
tickers: ["688041"]
spotlight:
  snapshot:
    - { label: "Close", value: "CNY 189.22", note: "-3.95% · open 195.70 → high 197.99 → low 189.06", tone: "down" }
    - { label: "Shenshan 4 FP16", value: "1.6 PFLOPS", note: "FP8 3.15 PFLOPS · 4.57x and 4.44x Shenshan 3 · adds MXFP4, NVFP4" }
    - { label: "HBM3E", value: "288GB · 7.2TB/s", note: "8-high HBM3E · 2x capacity, 3x bandwidth · 4 compute + 4 I/O chiplets" }
    - { label: "TDP", value: "3,000W", note: "Shenshan 3 800W · B300 HGX 1,100W · diamond cooling" }
    - { label: "192-card supernode", value: "FP4 1.2 EFLOPS", note: "55.3TB unified memory · 1.38PB/s aggregate bandwidth" }
    - { label: "9M26 revenue", value: "CNY 14.955bn", note: "+57.58% YoY · profit CNY 2.847bn (+45.12%) · 3Q gross margin 58.73%" }
    - { label: "9M26 operating cash flow", value: "-CNY 2.443bn", note: "inventory CNY 8.921bn · prepayments CNY 5.885bn · contract liabilities CNY 12m" }
    - { label: "Market value", value: "CNY 439.713bn", note: "172.8x 2025 profit · 128.2x trailing four quarters (calculated)" }
  charts:
    - title: "Shenshan 4 versus Shenshan 3"
      unit: "x"
      caption: "Source: December 15 HAIC 2026 presentation, Caixin and Sina Finance. Ratios against Shenshan 3; the top SKU puts four compute chiplets, four I/O chiplets and eight HBM3E stacks on 2.5D packaging for 290bn transistors and 1.6 PFLOPS of dense FP16."
      rows:
        - { label: "FP16 dense", value: 4.57, digits: 2, note: "1.6 PFLOPS" }
        - { label: "FP8", value: 4.44, digits: 2, note: "3.15 PFLOPS" }
        - { label: "HBM capacity", value: 2.00, digits: 2, note: "288GB" }
        - { label: "HBM bandwidth", value: 3.00, digits: 2, note: "7.2TB/s", subject: true }
        - { label: "Transistors", value: 3.87, digits: 2, note: "290bn" }
    - title: "Shenshan 4 versus Nvidia B300 (company comparison)"
      unit: "%"
      caption: "Source: Caixin report on December 15 citing the on-site presentation. B300 is set at 100. TDP is 3,000W, 3.75 times Shenshan 3's 800W and above the 1,100W of B300 HGX and 1,400W of GB300 NVL72 (Nvidia figures cited by Caixin)."
      rows:
        - { label: "FP16 compute", value: 64, digits: 0, note: "B300=100" }
        - { label: "FP8 compute", value: 63, digits: 0 }
        - { label: "FP4 compute", value: 42, digits: 0 }
        - { label: "FP32 vector", value: 123, digits: 0, note: "+23% vs B300" }
        - { label: "Memory capacity", value: 103, digits: 0 }
        - { label: "Memory bandwidth", value: 90, digits: 0, subject: true }
    - title: "Quarterly revenue"
      unit: "CNY 100m"
      caption: "Source: company first- and third-quarter 2026 reports and 2025 annual report. Revenue rose for a third quarter to CNY 4.034bn, CNY 5.065bn and CNY 5.856bn; 2025 quarters are derived from disclosed figures. Third-quarter growth was +45.46% year on year and +15.60% quarter on quarter."
      rows:
        - { label: "2025 1Q", value: 24.00, digits: 2, note: "reported" }
        - { label: "2025 2Q", value: 30.64, digits: 2, note: "derived" }
        - { label: "2025 3Q", value: 40.26, digits: 2, note: "derived" }
        - { label: "2025 4Q", value: 48.87, digits: 2, note: "derived" }
        - { label: "2026 1Q", value: 40.34, digits: 2, note: "+68.06% YoY" }
        - { label: "2026 2Q", value: 50.65, digits: 2, note: "+65% YoY" }
        - { label: "2026 3Q", value: 58.56, digits: 2, note: "+15.60% QoQ", subject: true }
    - title: "Close before and after the launch"
      unit: "yuan"
      caption: "Source: Laocaifu daily quotes for 688041. After the December 9 peak of 216.17 yuan the stock fell 2.07% on launch day and 3.95% on December 21 to 189.22. It is 12.47% below the December 9 high and 3.23% below the launch-day close."
      rows:
        - { label: "12/8", value: 204.48, digits: 2, note: "+5.95%" }
        - { label: "12/9", value: 216.17, digits: 2, note: "peak" }
        - { label: "12/10", value: 210.80, digits: 2, note: "-2.48%" }
        - { label: "12/11", value: 201.57, digits: 2, note: "-4.38%" }
        - { label: "12/14", value: 199.68, digits: 2, note: "filing day" }
        - { label: "12/15", value: 195.54, digits: 2, note: "launch -2.07%" }
        - { label: "12/16", value: 192.62, digits: 2, note: "-1.49%" }
        - { label: "12/17", value: 194.40, digits: 2, note: "+0.92%" }
        - { label: "12/18", value: 197.00, digits: 2, note: "+1.34%" }
        - { label: "12/21", value: 189.22, digits: 2, note: "-3.95%", subject: true }
watchItems:
  - tag: "Product"
    tone: "next"
    title: "The filing says no volume revenue yet — and the stock is more than 12% below its December 9 peak"
    detail: "In its filing of December 14 (No. 2026-051), Hygon said Shenshan 4 had finished internal testing and benchmarking and begun sending engineering samples to key customers and ecosystem partners, stating twice that there is no volume revenue yet. Vice president Ying Zhiwei called it a product-level launch on December 15 and said the post-silicon validation cycle was cut from about a year to around six months, but the stock is 12.47% below its December 9 peak of 216.17 yuan."
    when: "Late January to April 2027 results"
  - tag: "Performance"
    tone: "event"
    title: "64% of B300 on FP16 and 42% on FP4 — the point is 3,000W and a system-level design"
    detail: "On the company's comparison Shenshan 4 reaches 64% of Nvidia B300 on FP16, 63% on FP8 and 42% on FP4, with FP32 vector 123%, memory capacity 103% and bandwidth 90%. The top SKU delivers 1.6 PFLOPS of FP16, 3.15 PFLOPS of FP8 and 288GB at 7.2TB/s, but TDP rose from 800W to 3,000W, addressed with a diamond heat-spreading layer and composite heat sink from Sugon Shuchuang."
    when: "December 2026 to 2027"
  - tag: "System"
    tone: "up"
    title: "192 cards, 55.3TB and 1.38PB/s — the contest is moving from the card to the rack and cluster"
    detail: "A 192-card supernode on a single-stage full interconnect claims 1.2 EFLOPS of FP4, 55.3TB of unified memory and 1.38PB/s of aggregate bandwidth. HySwitch 2.0 provides 3.2TB/s per card and scales to about 18,000 cards; largest shareholder Sugon (27.96%) unveiled the 192-card scaleX192 and 96-card scaleX96 the same day."
    when: "2027"
  - tag: "Results"
    tone: "down"
    title: "Revenue +57.58% but operating cash flow -CNY 2.443bn — inventory of CNY 8.921bn and prepayments of CNY 5.885bn"
    detail: "Nine-month revenue was CNY 14.955bn (+57.58%), already above full-year 2025 revenue of CNY 14.377bn, with net profit of CNY 2.847bn (+45.12%). Operating cash flow, however, was -CNY 2.443bn, with inventory at CNY 8.921bn and prepayments at CNY 5.885bn. Whether cash flow turns positive in the fourth quarter is the first check."
    when: "Late January 2027"
  - tag: "Flows"
    tone: "down"
    title: "Three straight days of net outflow after the launch — a CNY 439.7bn market value, 172.8 times 2025 profit"
    detail: "On December 21 the stock closed at 189.22 yuan (-3.95%) with a CNY 448m main-fund outflow (Sina level-2, 10.85% of turnover). The CNY 439.713bn market value is 172.8 times 2025 profit and 128.2 times trailing four-quarter profit of CNY 3.430bn (calculated); the company has bought back shares at CNY 161.18-174.99, reaching 99.9% of its lower bound."
    when: "Early January 2027 buyback progress disclosure"
sources:
  - label: "Hygon — voluntary announcement on the new product (No. 2026-051, December 15)"
    url: "https://static.cninfo.com.cn/finalpage/2026-12-15/1225725460.PDF"
  - label: "Hygon — third-quarter 2026 report (revenue CNY 5.856bn, profit CNY 1.048bn, operating cash flow -CNY 2.443bn)"
    url: "https://static.cninfo.com.cn/finalpage/2026-10-20/1225611145.PDF"
  - label: "Hygon — first-quarter 2026 report (revenue CNY 4.034bn, +68.06%)"
    url: "https://static.cninfo.com.cn/finalpage/2026-04-08/1225083112.PDF"
  - label: "Hygon — 2024 annual report (quarterly data)"
    url: "https://static.cninfo.com.cn/finalpage/2025-03-01/1222675682.PDF"
  - label: "Hygon — third-quarter results briefing investor relations record"
    url: "https://pdf.dfcfw.com/pdf/H22_AN202610281831112538_1.pdf"
  - label: "Caixin — December 15 Shenshan 4 launch (B300 comparison, 3,000W, chiplets, domestic process)"
    url: "https://www.caixin.com/2026-12-15/102515553.html"
  - label: "Cailianshe — December 15 Shenshan 4 launch"
    url: "https://www.cls.cn/detail/2562293"
  - label: "STAR Market Daily — December 15 supernode and LPDDR plan"
    url: "https://www.cls.cn/detail/2563090"
  - label: "Cailianshe — December 15 Ying Zhiwei interview"
    url: "https://m.cls.cn/detail/2562544"
  - label: "IT Home — December 15 Shenshan 4 specs"
    url: "https://www.ithome.com/1/042/043.htm"
  - label: "CNR — December 15 Shenshan 4, HySwitch 2.0, C86-4G/H"
    url: "http://finance.cnr.cn/ycbd/20261215/t20261215_527904768.shtml"
  - label: "Sina Finance — December 15 Shenshan 4 3,000W and B300 comparison"
    url: "https://finance.sina.com.cn/roll/2026-12-15/doc-inkefsxh7346337.shtml"
  - label: "Pedaily — December 21 Sugon scaleX and Hygon Shenshan 4"
    url: "https://news.pedaily.cn/20261221/145997.shtml"
  - label: "10jqka — December 21 Hygon Shenshan 4"
    url: "https://stock.10jqka.com.cn/20261221/c683091031.shtml"
  - label: "Xueqiu — December 15 launch-day stock, buyback and valuation"
    url: "https://www.xueqiu.com/1367827451/421162716"
  - label: "OFweek — December 15 Shenshan 4, results, inventory"
    url: "https://ee.ofweek.com/2026-12/ART-8460-2801-30716759.html"
  - label: "Sina Finance — December 21 Hygon"
    url: "https://finance.sina.com.cn/money/fund/aiassistant/zcgyd/2026-12-21/doc-inkewqsu8559397.shtml"
  - label: "Sina Finance — December 21 top-20 turnover and main funds"
    url: "https://finance.sina.com.cn/stock/aiassist/zjzd/2026-12-21/doc-inkewqsu8605943.shtml"
  - label: "Securities Times DataBao — December 21 STAR market main outflows"
    url: "https://www.stcn.com/article/detail/4389539.html"
  - label: "JRJ (Sohu) — December 21 top main-fund outflows"
    url: "https://www.sohu.com/a/1117799095_114984"
  - label: "Zhitong — December 21 A-share close"
    url: "https://www.zhitongcaijing.com/content/detail/1540542.html"
  - label: "10jqka — December 21 STAR chip ETF"
    url: "http://stock.10jqka.com.cn/20261221/c683103016.shtml"
  - label: "Laocaifu — 688041 quote and daily history"
    url: "https://www.laocaifu.com/stock/688041/"
  - label: "10jqka — Hygon financial overview"
    url: "https://basic.10jqka.com.cn/688041/finance.html"
  - label: "21st Century Business Herald — third-quarter briefing (chairman Li Jun)"
    url: "https://www.21jingji.com/article/20261023/herald/5a5188f3489c0fd4b66e27cd3a84793e.html"
  - label: "China News — 2025 results and first-quarter 2026"
    url: "http://www.chinanews.com.cn/cj/2026/04-07/10600015.shtml"
  - label: "Gawin Research — Hygon deep dive"
    url: "https://gawinresearch.com/hygon-deep-dive-1020-cn/"
  - label: "Southern Metropolis Daily (10jqka) — IDC shipments, Morgan Stanley outlook"
    url: "https://stock.10jqka.com.cn/20261208/c682651797.shtml"
  - label: "Cailianshe — MiniMax M4 and Ascend 950DT"
    url: "https://www.cls.cn/detail/2556272"
  - label: "National Business Daily — December 21 Anthropic USD 17bn deal"
    url: "https://www.nbd.com.cn/articles/2026-12-21/4683251.html"
---

## The company and where it sits in the chain

Hygon is a fabless semiconductor design company founded in 2014. Its two product lines are the x86-compatible Hygon C86 server CPU family and the GPGPU-based DCU (Shenshan) accelerator family. Of CNY 14.377bn of 2025 revenue, high-end processors accounted for CNY 14.362bn, or 99.9%, so it is effectively a single business.

- **Four DCU generations**: Shenshan 1 commercialised in 2021, Shenshan 2 in 2023, Shenshan 3 in volume operation in late 2025, and Shenshan 4 (DCU-4G) unveiled on December 15, 2026.
- **Specs**: the top S4000 places four compute chiplets, four I/O chiplets and eight HBM3E stacks on 2.5D packaging for 290bn transistors, 1.6 PFLOPS of dense FP16, 3.15 PFLOPS of FP8 and 288GB of HBM3E at 7.2TB/s. It adds MXFP4 and NVFP4 and removes the dedicated FP64 units.
- **Interconnect and software**: HSL and HySwitch 2.0 (3.2TB/s per card, up to about 18,000 cards), plus DTK and DAS 2.0 with about 2,000 operators and over 100 AI tools, adapted to more than 400 large models and 6,000 partners through the Guanghe organisation.
- **Value chain**: Caixin reports Shenshan 4 is made on a domestic process. Largest shareholder Sugon (27.96%) was the largest customer at CNY 8.149bn, or 56.68% of 2025 revenue; the absorption merger announced in 2025 was terminated on December 10 of that year. Chairman Li Jun is also chairman of Sugon.

## Results and numbers

- **Third quarter**: revenue <strong>CNY 5.856bn</strong> (+45.46% YoY, +15.60% QoQ), net profit <strong>CNY 1.048bn</strong> (+37.90%) and gross margin <strong>58.73%</strong> (+3.84 points QoQ), with R&D at CNY 1.820bn (+48.68%), or 31.08% of revenue.
- **Nine months**: revenue <strong>CNY 14.955bn</strong> (+57.58%), above full-year 2025 revenue, and net profit <strong>CNY 2.847bn</strong> (+45.12%), or CNY 3.586bn (+76.90%) excluding share-based payments.
- **Cash**: operating cash flow was <strong>-CNY 2.443bn</strong> against +CNY 2.255bn a year earlier. Inventory rose from CNY 6.406bn at end-2025 to CNY 8.921bn, and with prepayments of CNY 5.885bn the two items total CNY 14.806bn.
- **Valuation**: market value <strong>CNY 439.713bn</strong>, 172.8 times 2025 profit of CNY 2.545bn, 128.2 times trailing four-quarter profit of CNY 3.430bn (calculated) and 22.2 times trailing twelve-month revenue of CNY 19.842bn.
- **Buyback**: CNY 500-800m plan at a ceiling of CNY 318.52 through November 3, 2027. By November 30 it had bought 2.9838m shares (0.13%) for CNY 499.62m, 99.9% of the lower bound, at CNY 161.18-174.99.

## Today's move and the competitive picture

- **The move**: on December 21 the stock closed at <strong>CNY 189.22 (-3.95%)</strong> on turnover of CNY 4.129bn (+0.5%) with a CNY 448m main-fund outflow, a third straight day of net outflow. The close sits below the 5-day at 193.76, 20-day at 193.10 and 60-day at 196.39, 12.47% below the December 9 high and 48.9% below the year high of 370.30.
- **The path**: +5.95% on December 8 and +5.72% on the 9th to 216.17 yuan, a filing on the evening of the 14th, then -2.07% on launch day and -3.95% on December 21.
- **The competition**: IDC counted 69,000 Hygon AI chips shipped in the first half of 2026, fifth among domestic vendors. Morgan Stanley's 2026 estimate for China AI chip shipments is 2.34m units, with Huawei 1.0m, Pingtouge 280,000, Cambricon 250,000 and Hygon 185,000. Hygon's position is an x86 CPU cash flow with DCU and supernodes layered on top.
- **Status**: Shenshan 4 is still in customer sampling and ecosystem adaptation with no volume revenue, and the filing warns adoption could be slower than expected. The 2026 annual report and first-quarter 2027 report, due late January to April 2027, are the next checkpoint.

## Checkpoints and risks

<!-- 이 목록은 frontmatter의 watchItems에서 카드로 렌더링됩니다. -->

## Sources

- [Hygon — voluntary announcement on the new product (No. 2026-051)](https://static.cninfo.com.cn/finalpage/2026-12-15/1225725460.PDF)
- [Hygon — third-quarter 2026 report](https://static.cninfo.com.cn/finalpage/2026-10-20/1225611145.PDF)
- [Caixin — December 15 Shenshan 4 launch](https://www.caixin.com/2026-12-15/102515553.html)
- [Cailianshe — December 15 Shenshan 4 launch](https://www.cls.cn/detail/2562293)
- [Sina Finance — December 15 Shenshan 4 3,000W and B300 comparison](https://finance.sina.com.cn/roll/2026-12-15/doc-inkefsxh7346337.shtml)
- [Pedaily — December 21 Sugon scaleX and Hygon Shenshan 4](https://news.pedaily.cn/20261221/145997.shtml)
- [Sina Finance — December 21 Hygon](https://finance.sina.com.cn/money/fund/aiassistant/zcgyd/2026-12-21/doc-inkewqsu8559397.shtml)
- [Laocaifu — 688041 quote](https://www.laocaifu.com/stock/688041/)
- [10jqka — Hygon financial overview](https://basic.10jqka.com.cn/688041/finance.html)
- [Southern Metropolis Daily (10jqka) — IDC shipments, Morgan Stanley outlook](https://stock.10jqka.com.cn/20261208/c682651797.shtml)

*This report is based on the Shanghai and Shenzhen closing data for Monday, December 21.*

*This report is for information only and does not recommend buying or selling any security or replace investment judgement.*
