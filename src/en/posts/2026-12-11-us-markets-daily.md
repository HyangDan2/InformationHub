---
title: "US Markets Daily Report · December 11"
date: 2026-12-11T06:35:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "daily"
summary: "Wall Street sold off hard on December 10 as sticky inflation and a first real crack in AI infrastructure financing landed together. The S&P 500 fell 2.91% to 7,046.57, the Nasdaq Composite 3.03% to 23,334.34 and the Dow 1,586.58 points, or 3.13%, to 49,148.59. The PHLX semiconductor index dropped 4.69% to 8,794.95 and the VIX jumped 26.53% to 26.23, above 26. The trigger was a report that Nscale, backed by Nvidia, halted construction on a West Virginia campus for Anthropic. Caterpillar fell 7.77% and Intel 7.42%, with CoreWeave and Nebius down sharply. Nvidia slid 5.46% to $125.57, near its 52-week low, after its delayed 10-Q disclosed SEC, DOJ and Commerce investigations and material weaknesses in internal controls. November CPI fell 0.1% on the month but rose 3.7% year over year with core at 2.9%, and odds of a January hike rose to 78.1%. Broadcom was the only tech gainer, up 1.99% to $322.66, after raising its fiscal 2027 AI revenue outlook to $125 billion."
tickers: ["NVDA", "MSFT", "AAPL", "GOOGL", "META", "AMZN", "TSLA", "AVGO", "AMD", "MU", "TSM", "INTC", "CAT", "UNH", "DIS", "CRWV", "NBIS", "BTC-USD"]
market:
  indices:
    - name: "S&P 500"
      value: 7046.57
      change: -211.50
      pct: -2.91
    - name: "NASDAQ"
      value: 23334.34
      change: -729.04
      pct: -3.03
    - name: "DOW"
      value: 49148.59
      change: -1586.58
      pct: -3.13
    - name: "SOX"
      value: 8794.95
      change: -433.24
      pct: -4.69
    - name: "US 10Y"
      value: 4.92
      digits: 2
      change: -0.016
      changeDigits: 2
      pct: -0.32
    - name: "VIX"
      value: 26.23
      change: 5.50
      pct: 26.53
    - name: "WTI"
      value: 81.91
      change: -0.10
      pct: -0.12
    - name: "USD/KRW"
      value: 1321.20
      digits: 2
      change: 1.30
      changeDigits: 2
      pct: 0.10
watchlistStatus:
  - code: "NVDA"
    status: "Plunge"
    tone: "down"
    pct: -5.46
    close: 125.57
    note: "10-Q out · 0.9% above 52-week low"
  - code: "MSFT"
    status: "Lower"
    tone: "down"
    pct: -3.56
    close: 441.60
    note: "Second down day · tests $440"
  - code: "AAPL"
    status: "Lower"
    tone: "down"
    pct: -3.08
    close: 341.43
    note: "Mid-pack among the M7"
  - code: "GOOGL"
    status: "Lower"
    tone: "down"
    pct: -3.74
    close: 271.98
    note: "Slides to $270"
  - code: "META"
    status: "Steady"
    tone: "flat"
    pct: -0.28
    close: 649.34
    note: "Held up best in the M7"
  - code: "AMZN"
    status: "Lower"
    tone: "down"
    pct: -2.97
    close: 249.89
    note: "Below $250"
  - code: "TSLA"
    status: "Steady"
    tone: "flat"
    pct: -0.33
    close: 347.87
    note: "Rebounded intraday, erased most of the loss"
  - code: "AVGO"
    status: "Up"
    tone: "up"
    pct: 1.99
    close: 322.66
    note: "Only tech name in the green"
  - code: "AMD"
    status: "Plunge"
    tone: "down"
    pct: -6.94
    close: 407.45
    note: "Tests support at $400"
  - code: "MU"
    status: "Lower"
    tone: "down"
    pct: -3.97
    close: 709.77
    note: "Ran to $776, then gave it back"
  - code: "TSM"
    status: "Plunge"
    tone: "down"
    pct: -4.80
    close: 324.26
    note: "Fell despite November sales +63.5%"
  - code: "UNH"
    status: "Lower"
    tone: "down"
    pct: -3.80
    close: 346.02
    note: "Defensive names sold too"
  - code: "DIS"
    status: "Steady"
    tone: "flat"
    pct: -0.57
    close: 132.41
    note: "Moved with the tape"
watchItems:
  - tag: "Rates"
    tone: "down"
    title: "A 78.1% chance of a January hike — the market is trading the next number, not the Fed's words"
    detail: "November CPI fell 0.1% on the month, but almost all of that was an 8.6% drop in gasoline. The year-over-year rate was 3.7%, the same as September, with food up 0.5% and shelter up 0.4%. Core prices rose 0.2% on the month and 2.9% on the year, up from 2.6% in October. After the release, CME FedWatch priced a 78.1% chance of at least a quarter-point hike in January, up from 74.1% the day before and 70% a week earlier. President Trump called the Fed's rate policy 'INSANE' on social media, which did not change the path. The next tests are the December CPI and the January FOMC meeting."
    when: "December CPI · January FOMC"
  - tag: "AI funding"
    tone: "down"
    title: "Nscale's West Virginia halt — the buildout's funding line faces its first real test"
    detail: "Nscale, a cloud operator backed by Nvidia, paused construction on a West Virginia data center campus for Anthropic while it secures full financing, saying current market conditions mean it needs more time to raise the money. The project is central to a $45 billion contract with Anthropic. Rowan Digital also paused a Texas project over a grid-connection audit, according to reports. CoreWeave fell about 6% and Nebius about 10%. Nvidia's 10-Q warned for the first time that data center partners are struggling to secure financing, land and power. The next signals are whether paused projects restart, whether more are added to the list, and what the large cloud operators guide for 2027 capital spending."
    when: "December project notices · 2027 capex guidance"
  - tag: "Nvidia"
    tone: "down"
    title: "What the 10-Q left behind — three investigations, a material weakness, and self-reported export reviews"
    detail: "In the 10-Q filed late on December 9, Nvidia disclosed that the SEC and several state authorities are investigating the company, that the DOJ and Commerce Department are looking into matters related to Megaspeed and other issues including board decisions, and that it identified material weaknesses in internal control over financial reporting. The company said prior financials do not need restating but that investors can no longer rely on the auditor's conclusions in the annual report. It also said it is reviewing Taiwan shipments for export-control violations and will self-report, that fines could be material, and that additional due diligence could suspend or cancel sales. A separate 8-K set the reinstated CEO's salary at $1 and granted four senior executives, including the CFO, $15 million in equity each. Jensen Huang appeared before the House Intelligence Committee in a closed briefing on December 10, his third congressional appearance in ten days."
    when: "FY2026 annual report in February · investigations"
  - tag: "Korea"
    tone: "down"
    title: "Kospi 5,351.09 — New York's selloff gets absorbed in Seoul on December 11"
    detail: "The Kospi closed up 1.71%, or 90.21 points, at 5,351.09 on December 10, after opening 3.10% higher at 5,424.23 and touching 5,445.97 before giving back more than half the gain. Foreigners sold about 460 billion won and retail investors about 690 billion won, while other corporations and institutions bought. Foreigners have now sold for five straight sessions. SK Hynix bought back 700,000 shares for about 894.4 billion won, supporting the index. The sequencing matters: Seoul closed before New York fell 2.91%, with the semiconductor index down 4.69%, so the December 11 session starts with that loss to absorb. The dollar-won rate closed at 1,321.20, up 1.3 won, and the dollar index at a high last seen in March 2025 adds pressure on foreign flows."
    when: "December 11 Seoul session"
  - tag: "Earnings"
    tone: "next"
    title: "Oracle on December 14 and Micron on December 17 — the next evidence on AI capex"
    detail: "Next week brings the reports that speak directly to the AI buildout debate. Oracle reports December 14 and Micron December 17. Micron will pair its September guidance of $6.15 billion in quarterly revenue, give or take 3%, with details on buybacks, after the stock jumped 11% on December 9 when a CHIPS Act buyback restriction expired. Actual execution speed and the memory price outlook are the points to watch. Oracle's cloud backlog and capital spending plan will show what the Nscale news means for a large operator. Nike, Accenture and FedEx also report on December 17."
    when: "Dec 14 Oracle · Dec 17 Micron"
  - tag: "Politics"
    tone: "next"
    title: "One day before the shutdown deadline — the Senate votes December 11"
    detail: "Federal funding runs out at midnight on December 11. The House passed a short-term bill funding the government through March 19 by 344 to 74 on December 9. After a larger package tying the stopgap to the farm bill and the defense authorization bill failed to clear 60 votes on December 9, Majority Leader John Thune moved on December 10 to bring up the House bill on its own. The vote is set for December 11, and final passage could slip into the weekend without unanimous consent. The market has not priced this risk all week."
    when: "December 11 Senate vote"
sources:
  - label: "CNBC — Stock market news for Dec. 10, 2026"
    url: "https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html"
  - label: "CNBC — Stocks making the biggest moves Thursday: Caterpillar, Ciena, Strategy, Broadcom & more"
    url: "https://www.cnbc.com/2026/12/10/stocks-moving-the-most-today-live-updates.html"
  - label: "CNBC — CPI inflation report November 2026"
    url: "https://www.cnbc.com/2026/12/10/cpi-inflation-report-november-2026.html"
  - label: "Reuters (Euronext) — Stocks fall, dollar rises as rate-hike outlook in focus"
    url: "https://live.euronext.com/en/financial-news/stocks-fall-dollar-rises-rate-hike-outlook-focus"
  - label: "Reuters (Investing.com) — Stocks fall, dollar rises as rate-hike outlook in focus"
    url: "https://www.investing.com/news/economy-news/asia-markets-stage-relief-rally-as-fed-hikes-nvidia-files-10q-5077961"
  - label: "Reuters (MSN) — Wall St tumbles almost 3% as AI fears jolt tech, more rate hikes seen"
    url: "https://www.msn.com/en-us/money/top-stocks/wall-st-tumbles-almost-3-as-ai-fears-jolt-tech-more-rate-hikes-seen/ar-AA2jipET"
  - label: "AP — The S&P 500 sinks 2.9%, and the Dow drops 1,500 in a wipeout on Wall Street as inflation stays high"
    url: "https://apnews.com/article/stocks-markets-fed-ai-nvidia-2a6a615c765132b891b83eb692974919"
  - label: "RTTNews — U.S. Stocks Plummet On Interest Rate, AI Concerns"
    url: "https://www.rttnews.com/3722363/u-s-stocks-plummet-on-interest-rate-ai-concerns.aspx"
  - label: "Yahoo Finance — Stock market today: Dow falls 1,500 points, S&P 500 and Nasdaq tank as Fed, AI angst returns"
    url: "https://finance.yahoo.com/markets/live/stock-market-today-dow-sp-500-nasdaq-futures-slide-ahead-of-cpi-report-jensen-huangs-congressional-hearing-124534215.html"
  - label: "Yahoo Finance (MT Newswires) — US Equity Indexes Plunge as Sticky Core Inflation Backs Fed's Hawkish Pivot for 2027"
    url: "https://finance.yahoo.com/economy/policy/articles/us-equity-indexes-plunge-sticky-205648960.html"
  - label: "Reuters — Soft inflation report does little to reduce inflation concerns"
    url: "https://finance.yahoo.com/economy/policy/articles/soft-inflation-report-does-little-140833907.html"
  - label: "CNBC — Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others"
    url: "https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html"
  - label: "CNBC — Broadcom beats on earnings and issues strong guidance as AI chip sales soar 245%"
    url: "https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html"
  - label: "TSMC — November 2026 revenue report"
    url: "https://pr.tsmc.com/english/news/3361"
  - label: "Focus Taiwan — TSMC November revenue up 63.5%, highest ever for month"
    url: "https://focustaiwan.tw/business/202612100011"
  - label: "CNBC — Oil settles mixed as tanker attacks offset oversupply concerns"
    url: "https://www.cnbc.com/2026/12/10/oil-wti-brent-hormuz-dollar.html"
  - label: "Yonhap — Oil settles mixed as Middle East tanker attacks offset oversupply"
    url: "https://www.yna.co.kr/view/AKR20261211008100072"
  - label: "Yonhap — Kospi rises 1.7% to 5,351 on US chip strength"
    url: "https://www.yna.co.kr/view/AKR20261210149451008"
  - label: "News1 — Kospi adds 1.7% to 5,350 as rate uncertainty eases"
    url: "https://www.news1.kr/finance/general-stock/6382920"
  - label: "ChosunBiz — Won-dollar rate closes at 1,321.2, up 1.3 won"
    url: "https://www.chosun.com/english/market-money-en/2026/12/10/M2MMQEMOVZAKBHGSTUUQO2GYVU/"
  - label: "CoinDesk — Live updates: Bitcoin adds to losses as U.S. stocks plunge nearly 3%"
    url: "https://www.coindesk.com/business/2026/12/10/live-updates-bitcoin-slips-under-usd48-000-as-traders-brace-for-cpi-after-fed-hike"
  - label: "Decrypt — Bitcoin Falls Below $48,000 as Sticky US Inflation Rattles Global Markets"
    url: "https://decrypt.co/384952/bitcoin-price-below-48000-sticky-us-inflation"
  - label: "USA Today — Senate to vote on government funding to March 19 to avoid shutdown"
    url: "https://www.usatoday.com/story/news/politics/2026/12/10/senate-vote-government-funding-shutdown/93174824007/"
  - label: "Roll Call — Shutdown risk ebbs as Senate turns to House-passed funding bill"
    url: "https://rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill"
  - label: "stockanalysis.com — Nvidia (NVDA) stock price history"
    url: "https://stockanalysis.com/stocks/nvda/history/"
  - label: "stockanalysis.com — Broadcom (AVGO) stock price history"
    url: "https://stockanalysis.com/stocks/avgo/history/"
  - label: "stockanalysis.com — Caterpillar (CAT) stock price history"
    url: "https://stockanalysis.com/stocks/cat/history/"
---

## The session — inflation was sticky, and AI's funding line cracked first

Wall Street moved in one direction all day on December 10. <strong>The S&P 500 fell 2.91%, or 211.50 points, to 7,046.57</strong>; <strong>the Nasdaq Composite lost 3.03%, or 729.04 points, to 23,334.34</strong>; and <strong>the Dow dropped 3.13%, or 1,586.58 points, to 49,148.59</strong>. It was the Dow's worst day since November 5, and the S&P 500 finished 9.9% below its all-time high. <strong>94% of S&P 500 members fell</strong>, including healthcare, consumer staples and utilities.

On the surface the trigger was inflation. November CPI fell <strong>0.1% on the month</strong>, but that was almost entirely an 8.6% drop in gasoline; the year-over-year rate was <strong>3.7%</strong>. Core prices rose 0.2% on the month and <strong>2.9% on the year</strong>, up from 2.6% in October. The figures matched forecasts, but coming a day after the Fed's quarter-point hike, the market read "high as expected" as bad news. Odds of a January hike rose to <strong>78.1%</strong> from 74.1% the previous day.

What actually took 3% off the index was not rates but <strong>the funding behind AI infrastructure</strong>. Nscale, a cloud operator backed by Nvidia, halted construction on a West Virginia data center campus for Anthropic while it secures full financing. The project sits at the center of a $45 billion contract with Anthropic. "The Nscale news is bad for people who are basing their investment thesis on a continued AI buildout," said Steve Sosnick of Interactive Brokers. "The fact that the company basically acknowledges that they can't get financing tells you that the concerns about the weakest credits seem to be manifested." A report that Texas developer Rowan Digital paused a project over a grid-connection audit added to it.

The losses were largest where they connect directly to the buildout. <strong>Caterpillar, which supplies natural gas power equipment for the campus, fell 7.77% to $530.20</strong> and turned negative for the year. <strong>CoreWeave fell about 6%, Nebius about 10% and Iren</strong> joined them. Industrials, materials and optical networking fell together: <strong>Corning 6.46%, Applied Materials 6.11% and Ciena 10.99%</strong>, the last on a weaker-than-expected adjusted profit after the close.

Chips fell harder than the index. <strong>The PHLX semiconductor index dropped 4.69%, or 433.24 points, to 8,794.95</strong>, giving back all of Wednesday's 3.29% gain and more. It traded as high as 9,344 early and as low as 8,784 near the close. <strong>Intel fell 7.42% to $53.28</strong> and <strong>AMD 6.94% to $407.45</strong>. Nvidia touched $125.08 intraday, within 0.9% of its 52-week low of $124.50, and closed at <strong>$125.57, down 5.46%</strong>.

Nvidia had a company-specific catalyst as well. Its delayed 10-Q, filed on December 9, disclosed that <strong>the SEC and several state authorities, the Justice Department and the Commerce Department</strong> are investigating matters related to Megaspeed and the conduct and relationships of senior management. The company said it identified <strong>material weaknesses</strong> in internal control over financial reporting, is reviewing Taiwan shipments for export-control violations and will self-report any it finds, and that fines could be material. It said no restatement is needed but that investors can no longer rely on the auditor's conclusions in the annual report. Jensen Huang appeared before the House Intelligence Committee in a closed briefing, his third congressional appearance in ten days.

Broadcom was the exception among tech names. It closed <strong>up 1.99% at $322.66</strong> after trading as high as $345.70, a gain of more than 9%, before fading. The prior evening's results beat estimates, and on the call the company <strong>raised its fiscal 2027 AI semiconductor revenue outlook to $125 billion from $115 billion</strong> and authorized <strong>$20 billion of buybacks through the end of 2027</strong>. TSMC reported November revenue of <strong>NT$561.91 billion, up 63.5% from a year earlier</strong>, and still fell 4.80% to $324.26. Flows, not results, set prices on this day.

Rates and the dollar moved the other way. <strong>The 10-year yield fell 1.6bp to 4.92%</strong> while the 2-year rose about 1.4bp to 4.79%, flattening the curve further. The dollar index rose 0.7% to about 105.4, its highest since March 2025. <strong>The VIX jumped 26.53% to 26.23</strong>, trading between 19.89 and 26.53. Commodities split: <strong>WTI fell 0.12% to $81.91</strong> and Brent rose 0.54% to $90.18. <strong>Bitcoin dropped into the $47,000s, down around 6%</strong>, handing back the $50,000 it recovered the day before.

Seoul moved first, and the other way. <strong>The Kospi rose 1.71%, or 90.21 points, to 5,351.09</strong>, and the Kosdaq added 1.26% to 733.78. It opened 3.10% higher at 5,424.23, touched 5,445.97, then gave back more than half the gain. Foreigners sold about 460 billion won and retail investors about 690 billion won, while other corporations and institutions bought. Foreigners have sold for five straight sessions. SK Hynix bought back 700,000 shares for about 894.4 billion won, supporting the index. <strong>The dollar-won rate closed at 1,321.20</strong>, up 1.3 won. New York's 2.9% drop gets absorbed in Seoul on December 11.

Put simply, the market did not set its direction on the inflation number. Inflation was as expected; what broke the index was the first physical evidence on whether money keeps flowing into AI infrastructure. That makes the next checks three, not one: whether paused data center projects restart, how far Nvidia's investigations and disclosures go, and what Micron on December 17 and Oracle on December 14 say about the next quarter of spending.

## US Markets stocks, name by name

### NVDA · Nvidia

<strong>$125.57 (-5.46%)</strong>. The stock touched $125.08 intraday, within 0.9% of its 52-week low of $124.50. The 52-week range is $124.50 to $243.37, and the stock sits about 48% below its October high. It trades below both its 50-day average of $186.93 and its 200-day average of $200.53. The December 9 10-Q put the investigations and control weaknesses into the market, and the closed-door House briefing added to the day. The filing said for the first time that data center partners are struggling to secure financing, land and power. Third-quarter revenue was $115.84 billion, up 103% from a year earlier, and the fourth-quarter guide is $130 billion. This name is covered in this issue's spotlight.

### MSFT · Microsoft

<strong>$441.60 (-3.56%)</strong>. A second straight decline, with an intraday low of $440.65. There was no new company-specific problem. Software and cloud names saw risk reduction, and the AI financing debate feeds directly into cloud capital spending. The regulatory burden from the EU designating Azure a gatekeeper under the Digital Markets Act on December 8 remains. The next test is the fiscal second-quarter report due in late January and the Azure growth rate.

### AAPL · Apple

<strong>$341.43 (-3.08%)</strong>. Apple followed the broad megacap selloff with no company news of its own. Its defensive position over the past two months did not protect it on this day. The next check is holiday sales and how memory procurement costs feed into hardware margins in the December quarter.

### GOOGL · Alphabet

<strong>$271.98 (-3.74%)</strong>. A third straight decline took the stock to the $270 line. Broadcom's raised fiscal 2027 AI outlook on its call is a signal that Google's tensor processing unit orders continue, but profit-taking in custom chips and cloud took priority on the day. The next check is fourth-quarter results and the 2027 capital spending plan.

### META · Meta Platforms

<strong>$649.34 (-0.28%)</strong>. Meta held up best in the M7, trading as high as $673.42 before nearly erasing the loss. The debate over advertising conditions versus capital spending continues, but Meta was not at the center of the selling. The next checks are fourth-quarter guidance and the 2027 capex plan.

### AMZN · Amazon

<strong>$249.89 (-2.97%)</strong>. The stock fell below $250. Customer diversification in the cloud rental business and holiday spending data have been cited as support, but Amazon could not avoid the broader de-risking. December retail sales and fourth-quarter results are next.

### TSLA · Tesla

<strong>$347.87 (-0.33%)</strong>. Tesla traded as high as $362.45 before closing near flat, recovering most of Wednesday's 4.30% drop. A business mix far from the AI capex debate helped on a day like this. The next checks are fourth-quarter deliveries and the robotaxi commercialization schedule.

### AVGO · Broadcom

<strong>$322.66 (+1.99%)</strong>. The only tech name to close higher. It ran to $345.70, up more than 9%, before giving most of that back. On the call the company <strong>raised its fiscal 2027 AI semiconductor revenue outlook to $125 billion</strong> and authorized <strong>$20 billion of buybacks through the end of 2027</strong>. The first-quarter guide stayed at $38.7 billion in revenue with $26.0 billion from AI semiconductors. The stock is more than a third below its June record.

### AMD · Advanced Micro Devices

<strong>$407.45 (-6.94%)</strong>. One of the biggest declines among large chip names on a day the semiconductor index fell 4.69%. AMD traded as high as $446.50 and as low as $404.10. There was no company news; Wednesday's 4.51% gain unwound as buildout concerns spread. The 80%-plus revenue growth outlook for 2027 and the fourth-quarter guide of about $17 billion, give or take 3%, are unchanged. Results are due in February 2027.

### MU · Micron

<strong>$709.77 (-3.97%)</strong>. The stock ran to $776.73 before sliding to about $705 by the close, giving back part of Wednesday's 11.11% jump on the expiry of a buyback restriction. Micron reports fiscal first-quarter results on December 17 with its $61.5 billion quarterly revenue guidance, give or take 3% and capital allocation plan. Sandisk fell 5.25% and memory names were broadly lower, but Micron's decline was smaller than the index's.

### TSM · TSMC

<strong>$324.26 (-4.80%)</strong>. TSMC reported November revenue of NT$561.91 billion, up 63.5% from a year earlier, and still fell with the chip index. Revenue was down 4.3% from October's NT$586.89 billion but was the highest ever for November. Cumulative revenue for January through November was NT$5.05 trillion, up 45.3%. The company's fourth-quarter revenue guidance is $52.3 billion to $54.3 billion. Analysts expect export-control rules introduced by the Commerce Department's BIS on November 19 to delay some orders without derailing full-year targets.

### Session movers — Caterpillar and the neoclouds broke first

The epicenter was the companies that build data centers. <strong>Caterpillar fell 7.77%, Ciena 10.99%, Corning 6.46%, Applied Materials 6.11%, CoreWeave and Nebius about 6% and 10%, and Intel 7.42%</strong>. Adobe dropped more than 6% after guiding fiscal 2027 revenue to $27.9 billion to $28.1 billion, below the $29.02 billion consensus. Coinbase fell 6.97% with bitcoin.

Banks took the inflation and rate hit directly. The Invesco KBW Bank ETF fell 3% and sits more than 20% below its recent high. UnitedHealth fell 3.80% to $346.02, while Walt Disney lost 0.57% to $132.41 and moved with the tape. Humana rose about 2% after guiding fiscal 2027 adjusted earnings to at least $20 a share.

## What to watch

<!-- Rendered as cards from the watchItems in the frontmatter. -->

## Sources

- [CNBC — Stock market news for Dec. 10, 2026](https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html)
- [CNBC — Stocks making the biggest moves Thursday: Caterpillar, Ciena, Strategy, Broadcom & more](https://www.cnbc.com/2026/12/10/stocks-moving-the-most-today-live-updates.html)
- [CNBC — CPI inflation report November 2026](https://www.cnbc.com/2026/12/10/cpi-inflation-report-november-2026.html)
- [Reuters (Euronext) — Stocks fall, dollar rises as rate-hike outlook in focus](https://live.euronext.com/en/financial-news/stocks-fall-dollar-rises-rate-hike-outlook-focus)
- [Reuters (Investing.com) — Stocks fall, dollar rises as rate-hike outlook in focus](https://www.investing.com/news/economy-news/asia-markets-stage-relief-rally-as-fed-hikes-nvidia-files-10q-5077961)
- [Reuters (MSN) — Wall St tumbles almost 3% as AI fears jolt tech, more rate hikes seen](https://www.msn.com/en-us/money/top-stocks/wall-st-tumbles-almost-3-as-ai-fears-jolt-tech-more-rate-hikes-seen/ar-AA2jipET)
- [AP — The S&P 500 sinks 2.9%, and the Dow drops 1,500 in a wipeout on Wall Street as inflation stays high](https://apnews.com/article/stocks-markets-fed-ai-nvidia-2a6a615c765132b891b83eb692974919)
- [RTTNews — U.S. Stocks Plummet On Interest Rate, AI Concerns](https://www.rttnews.com/3722363/u-s-stocks-plummet-on-interest-rate-ai-concerns.aspx)
- [Yahoo Finance — Stock market today: Dow falls 1,500 points, S&P 500 and Nasdaq tank as Fed, AI angst returns](https://finance.yahoo.com/markets/live/stock-market-today-dow-sp-500-nasdaq-futures-slide-ahead-of-cpi-report-jensen-huangs-congressional-hearing-124534215.html)
- [Yahoo Finance (MT Newswires) — US Equity Indexes Plunge as Sticky Core Inflation Backs Fed's Hawkish Pivot for 2027](https://finance.yahoo.com/economy/policy/articles/us-equity-indexes-plunge-sticky-205648960.html)
- [Reuters — Soft inflation report does little to reduce inflation concerns](https://finance.yahoo.com/economy/policy/articles/soft-inflation-report-does-little-140833907.html)
- [CNBC — Nvidia says in delayed 10-Q that SEC, DOJ and Commerce are investigating matters related to Megaspeed and others](https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html)
- [CNBC — Broadcom beats on earnings and issues strong guidance as AI chip sales soar 245%](https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html)
- [TSMC — November 2026 revenue report](https://pr.tsmc.com/english/news/3361)
- [Focus Taiwan — TSMC November revenue up 63.5%, highest ever for month](https://focustaiwan.tw/business/202612100011)
- [CNBC — Oil settles mixed as tanker attacks offset oversupply concerns](https://www.cnbc.com/2026/12/10/oil-wti-brent-hormuz-dollar.html)
- [Yonhap — Oil settles mixed as Middle East tanker attacks offset oversupply](https://www.yna.co.kr/view/AKR20261211008100072)
- [Yonhap — Kospi rises 1.7% to 5,351 on US chip strength](https://www.yna.co.kr/view/AKR20261210149451008)
- [News1 — Kospi adds 1.7% to 5,350 as rate uncertainty eases](https://www.news1.kr/finance/general-stock/6382920)
- [ChosunBiz — Won-dollar rate closes at 1,321.2, up 1.3 won](https://www.chosun.com/english/market-money-en/2026/12/10/M2MMQEMOVZAKBHGSTUUQO2GYVU/)
- [CoinDesk — Live updates: Bitcoin adds to losses as U.S. stocks plunge nearly 3%](https://www.coindesk.com/business/2026/12/10/live-updates-bitcoin-slips-under-usd48-000-as-traders-brace-for-cpi-after-fed-hike)
- [Decrypt — Bitcoin Falls Below $48,000 as Sticky US Inflation Rattles Global Markets](https://decrypt.co/384952/bitcoin-price-below-48000-sticky-us-inflation)
- [USA Today — Senate to vote on government funding to March 19 to avoid shutdown](https://www.usatoday.com/story/news/politics/2026/12/10/senate-vote-government-funding-shutdown/93174824007/)
- [Roll Call — Shutdown risk ebbs as Senate turns to House-passed funding bill](https://rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill)
- [stockanalysis.com — Nvidia (NVDA) stock price history](https://stockanalysis.com/stocks/nvda/history/)
- [stockanalysis.com — Broadcom (AVGO) stock price history](https://stockanalysis.com/stocks/avgo/history/)
- [stockanalysis.com — Caterpillar (CAT) stock price history](https://stockanalysis.com/stocks/cat/history/)

*This report is for information only. It does not recommend buying or selling any security or replace investment judgment.*
