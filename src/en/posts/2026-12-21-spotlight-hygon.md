---
title: "China AI Spotlight · Hygon — Shenshan 4 unveiled: FP16 1.6P, 288GB HBM3E, 3,000W, still sampling"
date: 2026-12-21T20:00:00+09:00
reportKind: "spotlight"
summary: "Hygon unveiled the Shenshan 4 (DCU-4G) at the HAIC 2026 conference on December 15. Putting four compute chiplets, four I/O chiplets and eight HBM3E stacks on 2.5D packaging, it claims 290bn transistors, 1.6 PFLOPS of dense FP16 tensor performance, 3.15 PFLOPS of FP8 and 288GB of HBM3E at 7.2TB/s. On the company's on-site comparison with Nvidia's B300, FP16, FP8 and FP4 performance are 64%, 63% and 42% respectively, FP32 vector performance 123%, memory capacity 103% and memory bandwidth 90%. The trade-off is power: TDP rose from 800W in Shenshan 3 to 3,000W, which the company addresses with a diamond heat-spreading layer and a diamond-composite heat sink. A 192-card supernode claims 1.2 EFLOPS of FP4, 55.3TB of unified memory and 1.38PB/s of aggregate bandwidth on a single-stage full interconnect. The filing, however, states that Shenshan 4 is in customer sampling and ecosystem adaptation with no volume revenue yet. The shares fell 2.07% on launch day and another 3.95% on December 21 to 189.22 yuan. Nine-month revenue was CNY 14.955bn (+57.58%) and net profit CNY 2.847bn (+45.12%), but operating cash flow was -CNY 2.443bn with inventory of CNY 8.921bn and prepayments of CNY 5.885bn. At CNY 439.713bn, the market value is 172.8 times 2025 earnings and 128.2 times trailing four-quarter earnings of CNY 3.430bn (calculated)."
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
      caption: "Source: December 15 HAIC 2026 on-site presentation, Caixin and Sina Finance. Ratios against Shenshan 3. According to the company's presentation, the top Shenshan 4 SKU puts four compute chiplets, four I/O chiplets and eight HBM3E stacks on 2.5D packaging for 290bn transistors (3.87x), 1.6 PFLOPS of dense FP16 tensor performance (4.57x), 3.15 PFLOPS of FP8 (4.44x), 288GB of HBM3E (2x) and 7.2TB/s of bandwidth (3x). The dedicated FP64 units of the previous generation were removed so more area could go to low-precision AI compute."
      rows:
        - { label: "FP16 dense", value: 4.57, digits: 2, note: "1.6 PFLOPS" }
        - { label: "FP8", value: 4.44, digits: 2, note: "3.15 PFLOPS" }
        - { label: "HBM capacity", value: 2.00, digits: 2, note: "288GB" }
        - { label: "HBM bandwidth", value: 3.00, digits: 2, note: "7.2TB/s", subject: true }
        - { label: "Transistors", value: 3.87, digits: 2, note: "290bn" }
    - title: "Shenshan 4 versus Nvidia B300 (company comparison)"
      unit: "%"
      caption: "Source: Caixin report on December 15 citing the on-site presentation. B300 is set at 100. FP16 64%, FP8 63%, FP4 42%, FP32 vector 123%, memory capacity about 103% and memory bandwidth 90%. The design compensates for lower absolute compute with more cards tied into a supernode and higher memory bandwidth. TDP is 3,000W, 3.75 times Shenshan 3's 800W and above the 1,100W of B300 HGX and 1,400W of GB300 NVL72 (Nvidia figures cited by Caixin)."
      rows:
        - { label: "FP16 compute", value: 64, digits: 0, note: "B300=100" }
        - { label: "FP8 compute", value: 63, digits: 0 }
        - { label: "FP4 compute", value: 42, digits: 0 }
        - { label: "FP32 vector", value: 123, digits: 0, note: "+23% vs B300" }
        - { label: "Memory capacity", value: 103, digits: 0 }
        - { label: "Memory bandwidth", value: 90, digits: 0, subject: true }
    - title: "Quarterly revenue"
      unit: "CNY 100m"
      caption: "Source: company first- and third-quarter 2026 reports and 2025 annual report. Revenue rose for a third quarter to CNY 4.034bn in the first quarter, CNY 5.065bn in the second and CNY 5.856bn in the third. The 2025 quarterly figures are derived from disclosed first-quarter revenue of CNY 2.400bn, first-half revenue of CNY 5.464bn, nine-month cumulative revenue of CNY 9.490bn and full-year revenue of CNY 14.377bn. Third-quarter growth slowed to +45.46% year on year from +65% in the second quarter but remained +15.60% quarter on quarter. The fourth quarter is not yet reported."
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
      caption: "Source: Laocaifu daily quotes for 688041. The stock rose 5.95% on December 8 on a report about the next GPU and 5.72% on the 9th to 216.17 yuan, then fell every session through the December 15 launch. After the filing on the evening of the 14th it fell 2.07% on launch day, 1.49% the next day and 3.95% on the 21st to 189.22. It is 12.47% below the December 9 high and 3.23% below the launch-day close."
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
    detail: "In its filing of the evening of December 14 (No. 2026-051), Hygon said Shenshan 4 had finished internal functional testing and performance benchmarking with results meeting design expectations and had begun sending engineering samples to selected key customers and ecosystem partners. The filing stated twice that there is no volume revenue yet, and warned that customer adoption during the market-introduction phase could fall short of expectations. Vice president Ying Zhiwei told reporters on December 15 that this is a product-level launch, that several key customers have received samples and begun preparing training and inference on new models, and that the post-silicon validation cycle was cut from about a year to around six months. The shares, however, rose 5.95% on the December 8 report and peaked at 216.17 yuan on the 9th, then fell 2.07% on launch day, 1.49% on the 16th and 3.95% on the 21st to 189.22. That is 12.47% below the December 9 peak and 3.23% below the launch-day close. The next checkpoint is whether the 2026 annual report and first-quarter 2027 report, due late January to April 2027, recognise Shenshan 4 revenue and name customers."
    when: "Late January to April 2027 results"
  - tag: "Performance"
    tone: "event"
    title: "64% of B300 on FP16 and 42% on FP4 — the point is 3,000W and a system-level design"
    detail: "On the comparison the company presented on December 15, Shenshan 4 reaches 64% of Nvidia B300's FP16, 63% of FP8 and 42% of FP4 performance, while its FP32 vector performance is 123%, memory capacity 103% and memory bandwidth 90%. The top SKU stacks four compute chiplets, four I/O chiplets and eight HBM3E stacks on 2.5D packaging for 290bn transistors, 1.6 PFLOPS of dense FP16 tensor performance, 3.15 PFLOPS of FP8, 288GB and 7.2TB/s. It comes in one-, two- and four-chiplet versions and as standard accelerator cards, air-cooled and liquid-cooled modules. TDP, however, rose from 800W in Shenshan 3 to 3,000W. The company says a diamond heat-spreading layer and a diamond-copper composite heat sink developed by Sugon Shuchuang reduce local hot spots. Chairman Li Jun called it an unavoidable choice given semiconductor process constraints and noted that 3,000W used to be the power of a whole cabinet. A version using domestic LPDDR memory is planned for 2027."
    when: "December 2026 to 2027"
  - tag: "System"
    tone: "up"
    title: "192 cards, 55.3TB and 1.38PB/s — the contest is moving from the card to the rack and cluster"
    detail: "A 192-card supernode on a single-stage full interconnect claims 1.2 EFLOPS of FP4, 55.3TB of unified addressed memory and 1.38PB/s of aggregate memory bandwidth. The HySwitch 2.0 switch provides 3.2TB/s of per-card interconnect bandwidth and scales to about 18,000 cards in a two-level network; the company's simulation says about 16,000 Shenshan 4 S4000 cards can handle training a 10-trillion-parameter model. Largest shareholder Sugon (603019) launched the scaleX series on the same day: scaleX192 is a 192-card single-stage full-interconnect rack with 1.2 EFLOPS of FP4, 55.3TB and 1.38PB/s, and scaleX96 is a 96-card version at 604 PFLOPS of FP4. Chairman Li Jun said Sugon will accelerate construction of a domestic training-and-inference cluster of more than 100,000 cards in 2027, and that available compute in China will be extremely tight over the next three to five years. That is why the measure of the company is system-level supply, not a single card."
    when: "2027"
  - tag: "Results"
    tone: "down"
    title: "Revenue +57.58% but operating cash flow -CNY 2.443bn — inventory of CNY 8.921bn and prepayments of CNY 5.885bn carry it"
    detail: "Nine-month 2026 revenue was CNY 14.955bn (+57.58%), already above full-year 2025 revenue of CNY 14.377bn, with net profit of CNY 2.847bn (+45.12%) and profit excluding share-based payments of CNY 3.586bn (+76.90%). Third-quarter revenue was CNY 5.856bn (+45.46% YoY, +15.60% QoQ), net profit CNY 1.048bn (+37.90%) and gross margin 58.73% (+3.84 points QoQ). The problem is cash. Nine-month operating cash flow was -CNY 2.443bn, reversing from +CNY 2.255bn a year earlier; inventory rose from CNY 6.406bn at end-2025 to CNY 8.921bn at the end of September and prepayments were CNY 5.885bn. Contract liabilities fell from CNY 2.019bn at the start of the year to CNY 12m, which the company attributed to completing contractual deliveries. Hygon says it is pre-buying upstream capacity and key materials to meet higher memory prices and demand, and that the inventory will convert into revenue and cash in the fourth quarter and later. Chairman Li Jun said on October 22 that fourth-quarter and full-year revenue and profit would continue to grow. Whether operating cash flow turns positive in the fourth quarter is the first check."
    when: "Late January 2027"
  - tag: "Flows"
    tone: "down"
    title: "Three straight days of net outflow after the launch — a CNY 439.7bn market value, 172.8 times 2025 profit"
    detail: "On December 21 the stock opened at 195.70 yuan, reached 197.99 and closed at 189.22 (-3.95%) near the low of 189.06. Turnover was CNY 4.129bn (+0.5% on the previous day), volume 21.32m shares (+2.4%) and turnover rate 0.917%. Main funds pulled a net CNY 448m (Sina level-2, 10.85% of turnover), with net outflows on 1-, 3- and 5-day measures, and the close fell below the 5-day at 193.76, 10-day at 200.15, 20-day at 193.10 and 60-day at 196.39. Over 20 sessions it is +15.38%, over 60 it is -21.32%, it is 19.85% above the November 26 low of 157.88 and 48.9% below the year high of 370.30. The CNY 439.713bn market value is 172.8 times 2025 net profit of CNY 2.545bn, 128.2 times trailing four-quarter net profit (2025 fourth quarter CNY 583m plus 2026 nine-month CNY 2.847bn = CNY 3.430bn, calculated) and 22.2 times trailing twelve-month revenue of CNY 19.842bn. The company is buying back CNY 500-800m of shares up to CNY 318.52 until November 3, 2027; as of November 30 it had bought 2.9838m shares (0.13%) for CNY 499.62m, 99.9% of the lower bound, at CNY 161.18-174.99. The next monthly progress disclosure comes in early January 2027."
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

Hygon (海光信息, `688041.SH`) is a fabless semiconductor design company founded in 2014. Its products come in two lines. The first is a server CPU family, the Hygon C86 (7000, 5000 and 3000 series, plus a 1000 series for embedded and low-power uses added on September 22, 2026), compatible with the x86 instruction set. The second is the DCU (深算) family of GPGPU-based accelerators. Of CNY 14.377bn of 2025 revenue, high-end processors accounted for CNY 14.362bn, or 99.9%; in the first half of 2026 the share was 99.98%. It is effectively a single business.

Hygon has produced four DCU generations in five years. Shenshan 1 was commercialised in 2021, Shenshan 2 arrived in 2023, Shenshan 3 entered volume operation on the Nanjing Information High-Speed Rail intelligent computing platform in late 2025, and Shenshan 4 (DCU-4G) was unveiled on December 15, 2026. Shenshan 4 comes in one-, two- and four-compute-chiplet versions aimed at smart devices, AI servers and large supernodes and clusters respectively. The top S4000 version places four compute chiplets, four I/O chiplets and eight HBM3E stacks on 2.5D packaging for 290bn transistors, 1.6 PFLOPS of dense FP16 tensor performance, 3.15 PFLOPS of FP8 and 288GB of HBM3E at 7.2TB/s. It adds MXFP4 and NVFP4 to native FP16 and FP8 support and drops the dedicated FP64 units of the previous generation. The product line includes standard accelerator cards, air-cooled compute modules and liquid-cooled compute modules. A version with domestic LPDDR memory is planned for 2027.

What connects the two lines is interconnect. Hygon builds chip-to-chip, in-node and cluster-level links on its HSL (Hygon System Link) bus, and introduced a second-generation Scale-up interconnect chip alongside the HySwitch 2.0 high-speed switch, which has 3.2TB/s of per-card interconnect bandwidth and scales to about 18,000 cards in a two-level network. A new C86-4G/H CPU and HSL 2.0 were also unveiled the same day. The C86-4G/H targets high-concurrency agent workloads with stronger sandbox management, local tool execution and security resource controls, and works with Shenshan 4.

The software stack is DTK and DAS. DAS 2.0 has tuned the full inference path for new versions of DeepSeek, GLM, Qwen, Kimi, Step and MiniMax, supports about 2,000 operators and over 100 AI tools, and the company says it had adapted more than 400 large models by the end of the first half of 2026 and gathered more than 6,000 partners through the Guanghe organisation. Customers include state-owned banks, telecom carriers and internet companies. The starting point for the CPU business is that x86 compatibility lets customers move to a domestic chip with little change to existing systems; the DCU line counters the cost of leaving CUDA with the DTK ecosystem.

In the value chain, foundry and packaging sit above the company and server and supernode makers, internet and telecom carriers, government and financial customers below it. Caixin reports that Shenshan 4 is made on a domestic process. The largest shareholder is Sugon (曙光信息産業, 603019) with 27.96%, and 2025 sales to the related party were CNY 8.149bn, or 56.68% of revenue: the affiliated server and supernode maker is the largest customer. The absorption merger announced on May 25, 2025 (consideration CNY 115.967bn, exchange ratio 1:0.5525) was terminated on December 10 of that year because the deal was large, involved many related parties and the conditions were not mature. Since then the two companies have been run independently, and chairman Li Jun, who took over at the board reshuffle of September 28, 2026, is also chairman of Sugon. On December 15 Sugon unveiled its scaleX series of supernodes built around Shenshan 4.

## Results and numbers

Third-quarter 2026 revenue was <strong>CNY 5.856bn</strong> (+45.46% year on year, +15.60% quarter on quarter) and net profit was <strong>CNY 1.048bn</strong> (+37.90%). Revenue rose for a third straight quarter, but profit fell 5.7% from CNY 1.111bn in the second quarter. The reason is research and development: third-quarter R&D spending was CNY 1.820bn (+48.68%), or 31.08% of revenue, and nine-month R&D was CNY 4.472bn (+52.39%), or 29.90% of revenue. The company attributes the increase to next-generation DCU and CPU development and to adding compiler, operator and architecture staff.

Nine-month revenue was <strong>CNY 14.955bn</strong> (+57.58%), already above full-year 2025 revenue of CNY 14.377bn. Net profit was <strong>CNY 2.847bn</strong> (+45.12%) and profit excluding non-recurring items CNY 2.584bn (+42.25%). Excluding share-based payment expense, profit was CNY 3.586bn, up 76.90%. The lower headline profit growth than revenue growth reflects higher share-based payment expense; excluding it, profit grew faster than revenue. First-half 2026 share-based payment expense was CNY 634m, about 7% of revenue.

Gross margin has changed direction. It peaked at 63.72% in 2024, fell to 57.83% in 2025 and 55.21% in the first half of 2026, then rose to <strong>58.73%</strong> in the third quarter alone, up 3.84 points from 54.89% in the second. It is still 1.30 points below the year-earlier quarter, but the decline has narrowed for three quarters running. The company attributes the rebound to product mix and procurement and cost management.

Cash is the standout item. Nine-month operating cash flow was <strong>-CNY 2.443bn</strong>, opposite in sign to +CNY 2.255bn a year earlier. Inventory rose from CNY 6.406bn at end-2025 to <strong>CNY 8.921bn</strong> at the end of September and prepayments were <strong>CNY 5.885bn</strong>, CNY 14.806bn together. Hygon says it is pre-buying upstream capacity and key materials to meet higher memory prices and demand, and that the inventory will convert into revenue and cash in the fourth quarter and later years. Contract liabilities fell from CNY 2.019bn at the start of the year to CNY 120m at the end of September, which the company says reflects completed deliveries under contracts. Accounts receivable rose 49.39% from the start of the year to CNY 6.026bn, and cash received from borrowings in the first three quarters was CNY 7.127bn. At the third-quarter briefing the company said funding needs had increased as it locked in strategic inventory and upstream capacity amid rapid growth and rising memory prices. At the end of September total assets were CNY 40.688bn, equity CNY 26.423bn, and the weighted average return on equity for the nine months was 11.59%.

Across years, revenue went from CNY 5.125bn in 2022 to CNY 6.012bn in 2023 (+17.31%), CNY 9.162bn in 2024 (+52.40%) and CNY 14.377bn in 2025 (+56.92%), with net profit of CNY 804m, CNY 1.263bn, CNY 1.931bn and CNY 2.545bn in the same years. In the first nine months of 2026 it already exceeded full-year 2025 revenue.

At the December 21 close of 189.22 yuan the market value is <strong>CNY 439.713bn</strong>. On 2025 attributable profit of CNY 2.545bn it is <strong>172.8 times</strong> (quoted static multiple 172.02); on trailing four-quarter profit of <strong>CNY 3.430bn</strong> (calculated: CNY 583m in the fourth quarter of 2025 plus CNY 2.847bn in the first nine months of 2026) it is <strong>128.2 times</strong>. It is 22.2 times trailing twelve-month revenue (CNY 14.377bn + CNY 14.955bn - CNY 9.490bn = CNY 19.842bn) and 16.6 times end-September equity of CNY 26.423bn. These multiples contain the CPU and Shenshan 3 earnings through 2026 together with 2027 expectations, not Shenshan 4 revenue.

The company is buying back CNY 500-800m of shares at a ceiling of CNY 318.52 from November 4, 2026 to November 3, 2027, for an employee share scheme or equity incentive. It spent CNY 235m on 1.3767m shares on the first purchase on November 19; by November 30 it had bought 2.9838m shares (0.13% of total shares) for CNY 499.62m, reaching 99.9% of the lower bound, at CNY 161.18-174.99. CITIC Bank's Beijing branch issued a letter of intent for a three-year CNY 720m buyback loan; the next monthly progress disclosure is due in early January 2027.

## Today's move and the competitive picture

On December 21 the stock closed at <strong>CNY 189.22 (-3.95%)</strong>. It opened at 195.70, rose to <strong>197.99</strong> and ended at the low of <strong>189.06</strong>. Turnover was <strong>CNY 4.129bn</strong> (CNY 4.109bn the previous day, +0.5%), volume 21.32m shares (against 20.82m, +2.4%) and turnover rate 0.917%. Main funds pulled a net <strong>CNY 448m</strong> (Sina level-2, 10.85% of turnover), a third straight day of net outflow. The close fell below the 5-day at 193.76, 10-day at 200.15, 20-day at 193.10 and 60-day at 196.39. Over 20 sessions it is +15.38%, over 60 -21.32%, 12.47% below the December 9 high of 216.17, 19.85% above the November 26 low of 157.88 and 48.9% below the year high of 370.30. The STAR 50 fell 1.04% and all ten top holdings of the STAR chip ETF fell (Cambricon -2.51%, AMEC -2.53%, Montage -1.46%, SMIC -2.41%, Hygon -3.95%, Yuanjie Technology -1.00%, Piotech -0.92%, Hwatsing -0.61%, Hua Hong -4.93%, Zhongke Feice -1.00%), Hygon the most among them.

It began on December 8. On a report that the next domestic high-end GPU, Shenshan 4, would be launched that month, the stock rose <strong>5.95%</strong> to 204.48 yuan, then <strong>5.72%</strong> on the 9th to 216.17. It touched 223.88 on the 10th before closing -2.48%, fell 4.38% on the 11th and 0.94% on the 14th. On the evening of the 14th the company published filing 2026-051 unveiling Shenshan 4. The filing said the product had completed internal functional testing and performance benchmarking, had begun supplying engineering samples to selected key customers and ecosystem partners, and — stated twice — had <strong>no volume revenue yet</strong>. On the 15th at the Guanghe Organisation HAIC 2026 conference the company presented detailed specs and the stock closed <strong>-2.07%</strong> at 195.54. It fell 1.49% on the 16th, rose 0.92% on the 17th and 1.34% on the 18th, and fell 3.95% on the 21st to 189.22. Expectations from the report were priced in first; the filing and the on-site launch were followed by digestion of the news.

Three numbers are central. First, <strong>compute</strong>: the top S4000 claims 1.6 PFLOPS of dense FP16 tensor performance and 3.15 PFLOPS of FP8, 4.57 and 4.44 times Shenshan 3, adding MXFP4 and NVFP4 while removing dedicated FP64 units. The company's on-site comparison with B300 was 64% on FP16, 63% on FP8, 42% on FP4 and 123% on FP32 vector. Second, <strong>memory and connectivity</strong>: eight HBM3E stacks give 288GB and 7.2TB/s. Third, <strong>power and heat</strong>: TDP rose from 800W in Shenshan 3 to 3,000W, above Nvidia's official 1,100W for B300 HGX and 1,400W for GB300 NVL72. Hygon uses the diamond heat-spreading layer and diamond-copper composite heat sink from Sugon Shuchuang to spread local hot spots. Chairman Li Jun said a cabinet used to be 3,000W and now a single chip is 3,000W, an unavoidable choice under semiconductor process constraints. Caixin reports that Shenshan 4 is made on a domestic process.

The company's answer is the system, not the card. The 192-card supernode claims 1.2 EFLOPS of FP4, 55.3TB of unified addressed memory and 1.38PB/s of aggregate bandwidth on a single-stage full interconnect. HySwitch 2.0 provides 3.2TB/s per card and links up to about 18,000 cards in two levels; by the company's simulation about 16,000 S4000 cards can handle a 10-trillion-parameter model. Largest shareholder Sugon unveiled the scaleX series the same day: scaleX192 is a 192-card single-stage full-interconnect rack at 1.2 EFLOPS of FP4, 55.3TB and 1.38PB/s, and scaleX96 gives 604 PFLOPS of FP4 with 96 cards. Chairman Li Jun said Sugon would accelerate a domestic training-and-inference cluster of more than 100,000 cards in 2027 and that available compute in China would be extremely tight over the next three to five years. Against Huawei's Ascend supernodes and the domestic GPUs of Cambricon and Moore Threads, Hygon's position is an x86 CPU cash flow with DCU and supernodes layered on top. IDC counted 69,000 Hygon AI chips shipped in the first half of 2026, fifth among domestic vendors. Morgan Stanley's 2026 estimate for China AI chip shipments is 2.34m units, with Huawei 1.0m, Pingtouge 280,000, Cambricon 250,000 and Hygon 185,000.

As the filing stressed, Shenshan 4 is still in <strong>customer sampling and ecosystem adaptation</strong>. Vice president Ying Zhiwei said on December 15 that this is a product-level launch, that several key customers have received samples and begun training and inference preparation on new models, and that the post-silicon validation cycle was cut from about a year to around six months. He also said the company was already receiving inquiries from large domestic customers wanting to secure capacity after overseas cloud access was restricted. The filing itself, however, says there is no volume revenue and warns that customer adoption could be slower than expected. The 2026 annual report and first-quarter 2027 report, due late January to April 2027, are the next test of whether Shenshan 4 revenue and customer names appear.

In short, Hygon's numbers combine the <strong>cash flow of the CPU and Shenshan 3</strong> with the <strong>2027 expectations for Shenshan 4</strong> in one price. Nine-month revenue rose 57.58% while pre-spending on inventory and prepayments turned operating cash flow to -CNY 2.443bn. After the launch the stock is at 189.22 yuan, 12.47% below the December 9 peak, while the company bought back shares at CNY 161-175 to reach 99.9% of its lower bound. The 3,000W and supernode design still has to turn into orders and cash.

## Checkpoints and risks

<!-- 이 목록은 frontmatter의 watchItems에서 카드로 렌더링됩니다. -->

## Sources

- [Hygon — voluntary announcement on the new product (No. 2026-051)](https://static.cninfo.com.cn/finalpage/2026-12-15/1225725460.PDF)
- [Hygon — third-quarter 2026 report](https://static.cninfo.com.cn/finalpage/2026-10-20/1225611145.PDF)
- [Hygon — first-quarter 2026 report](https://static.cninfo.com.cn/finalpage/2026-04-08/1225083112.PDF)
- [Hygon — 2024 annual report](https://static.cninfo.com.cn/finalpage/2025-03-01/1222675682.PDF)
- [Hygon — third-quarter results briefing record](https://pdf.dfcfw.com/pdf/H22_AN202610281831112538_1.pdf)
- [Caixin — December 15 Shenshan 4 launch](https://www.caixin.com/2026-12-15/102515553.html)
- [Cailianshe — December 15 Shenshan 4 launch](https://www.cls.cn/detail/2562293)
- [STAR Market Daily — December 15 supernode and LPDDR plan](https://www.cls.cn/detail/2563090)
- [Cailianshe — December 15 Ying Zhiwei interview](https://m.cls.cn/detail/2562544)
- [IT Home — December 15 Shenshan 4 specs](https://www.ithome.com/1/042/043.htm)
- [CNR — December 15 Shenshan 4, HySwitch 2.0, C86-4G/H](http://finance.cnr.cn/ycbd/20261215/t20261215_527904768.shtml)
- [Sina Finance — December 15 Shenshan 4 3,000W and B300 comparison](https://finance.sina.com.cn/roll/2026-12-15/doc-inkefsxh7346337.shtml)
- [Pedaily — December 21 Sugon scaleX and Hygon Shenshan 4](https://news.pedaily.cn/20261221/145997.shtml)
- [10jqka — December 21 Hygon Shenshan 4](https://stock.10jqka.com.cn/20261221/c683091031.shtml)
- [Xueqiu — December 15 launch-day stock, buyback and valuation](https://www.xueqiu.com/1367827451/421162716)
- [OFweek — December 15 Shenshan 4, results, inventory](https://ee.ofweek.com/2026-12/ART-8460-2801-30716759.html)
- [Sina Finance — December 21 Hygon](https://finance.sina.com.cn/money/fund/aiassistant/zcgyd/2026-12-21/doc-inkewqsu8559397.shtml)
- [Sina Finance — December 21 top-20 turnover and main funds](https://finance.sina.com.cn/stock/aiassist/zjzd/2026-12-21/doc-inkewqsu8605943.shtml)
- [Securities Times DataBao — December 21 STAR market main outflows](https://www.stcn.com/article/detail/4389539.html)
- [JRJ (Sohu) — December 21 top main-fund outflows](https://www.sohu.com/a/1117799095_114984)
- [Zhitong — December 21 A-share close](https://www.zhitongcaijing.com/content/detail/1540542.html)
- [10jqka — December 21 STAR chip ETF](http://stock.10jqka.com.cn/20261221/c683103016.shtml)
- [Laocaifu — 688041 quote](https://www.laocaifu.com/stock/688041/)
- [10jqka — Hygon financial overview](https://basic.10jqka.com.cn/688041/finance.html)
- [21st Century Business Herald — third-quarter briefing](https://www.21jingji.com/article/20261023/herald/5a5188f3489c0fd4b66e27cd3a84793e.html)
- [China News — 2025 results and first-quarter 2026](http://www.chinanews.com.cn/cj/2026/04-07/10600015.shtml)
- [Gawin Research — Hygon deep dive](https://gawinresearch.com/hygon-deep-dive-1020-cn/)
- [Southern Metropolis Daily (10jqka) — IDC shipments, Morgan Stanley outlook](https://stock.10jqka.com.cn/20261208/c682651797.shtml)
- [Cailianshe — MiniMax M4 and Ascend 950DT](https://www.cls.cn/detail/2556272)
- [National Business Daily — December 21 Anthropic USD 17bn deal](https://www.nbd.com.cn/articles/2026-12-21/4683251.html)

*This report is based on the Shanghai and Shenzhen closing data for Monday, December 21.*

*This report is for information only and does not recommend buying or selling any security or replace investment judgement.*
