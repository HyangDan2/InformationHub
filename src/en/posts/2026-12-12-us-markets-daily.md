---
title: "US Markets Daily Report · December 12"
date: 2026-12-12T06:35:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "daily"
summary: "Wall Street split on December 11: the index level barely moved while the sectors inside it went opposite ways. The Nasdaq rose 1.09% to 23,587.96 and the S&P 500 added 0.28% to 7,066.17, but the Dow fell 154.71 points, or 0.31%, to 48,993.88. The PHLX semiconductor index jumped 4.24% to 9,167.84 with all 30 members higher, Broadcom rose 8.72% to $350.80 for a fourth straight gain, Micron climbed 6.62% to $756.75 and Meta added 5.85% to $687.34, its highest close since October 21. Energy went the other way, down 4.3%: the House passed a war powers resolution on Iran and Israel's parliament approved an Eisenkot-led government, sending WTI down 5.8% to $77.20 and Brent down 6% to $84.77, with Chevron and ExxonMobil each off more than 5%. Treasury yields fell with the 10-year at 4.895%, about 3 basis points lower, and the VIX dropped 10.18% to 23.56. For the week the Dow lost 3.5%, the S&P 500 3.2% and the Nasdaq 2.5%, a second straight losing week. Korea's Kospi fell 5.36% to 5,064.32 and the Kosdaq 3.53% to 707.88, with the won at 1,327.70 per dollar, up 6.5."
tickers: ["NVDA", "MSFT", "AAPL", "GOOGL", "META", "AMZN", "TSLA", "AVGO", "AMD", "MU", "TSM", "UNH", "DIS", "INTC", "CVX", "XOM", "CRWV", "NBIS", "UAL", "BTC-USD"]
market:
  indices:
    - name: "S&P 500"
      value: 7066.17
      change: 19.60
      pct: 0.28
    - name: "NASDAQ"
      value: 23587.96
      change: 253.62
      pct: 1.09
    - name: "DOW"
      value: 48993.88
      change: -154.71
      pct: -0.31
    - name: "SOX"
      value: 9167.84
      change: 372.89
      pct: 4.24
    - name: "US 10Y"
      value: 4.895
      digits: 3
      change: -0.03
      changeDigits: 2
      pct: -0.51
    - name: "VIX"
      value: 23.56
      change: -2.67
      pct: -10.18
    - name: "WTI"
      value: 77.20
      change: -4.71
      pct: -5.75
    - name: "USD/KRW"
      value: 1327.70
      digits: 2
      change: 6.50
      changeDigits: 2
      pct: 0.49
watchlistStatus:
  - code: "NVDA"
    status: "Rebound"
    tone: "up"
    pct: 1.56
    close: 127.53
    note: "Touched $123.88 before closing higher · week -8.1%"
  - code: "MSFT"
    status: "Flat"
    tone: "flat"
    pct: -0.38
    close: 439.91
    note: "Slipped below $440"
  - code: "AAPL"
    status: "Lower"
    tone: "down"
    pct: -0.81
    close: 338.65
    note: "Second down day, below $340"
  - code: "GOOGL"
    status: "Lower"
    tone: "down"
    pct: -1.15
    close: 268.85
    note: "Fourth straight decline · weakest of the M7"
  - code: "META"
    status: "Surge"
    tone: "up"
    pct: 5.85
    close: 687.34
    note: "Highest close since Oct 21"
  - code: "AMZN"
    status: "Higher"
    tone: "up"
    pct: 1.00
    close: 252.39
    note: "Back above $250"
  - code: "TSLA"
    status: "Flat"
    tone: "flat"
    pct: 0.37
    close: 349.17
    note: "Second day in the $349s"
  - code: "AVGO"
    status: "Surge"
    tone: "up"
    pct: 8.72
    close: 350.80
    note: "Fourth straight gain · week +10.6%"
  - code: "AMD"
    status: "Higher"
    tone: "up"
    pct: 3.15
    close: 420.28
    note: "Recovered half of Thursday's drop"
  - code: "MU"
    status: "Surge"
    tone: "up"
    pct: 6.62
    close: 756.75
    note: "Led the chip rebound · earnings Dec 17"
  - code: "TSM"
    status: "Higher"
    tone: "up"
    pct: 2.07
    close: 330.97
    note: "Taipei shares fell 4.98% the same day"
  - code: "UNH"
    status: "Lower"
    tone: "down"
    pct: -1.25
    close: 341.69
    note: "Second down day, testing $340"
  - code: "DIS"
    status: "Flat"
    tone: "flat"
    pct: -0.54
    close: 131.70
    note: "Left out of the sector rebound"
watchItems:
  - tag: "Rates"
    tone: "down"
    title: "Goolsbee's warning — producer prices on December 15 are the next number"
    detail: "Chicago Fed President Austan Goolsbee said at the Chicago Fed's Economic Outlook Symposium on December 11 that inflation progress has stalled and that prices in services are getting worse in ways he finds disturbing. He supported this week's hike and warned that the Fed may need to move faster if inflation worsens. The Fed raised rates 25 basis points to 4.00%-4.25% on December 9, and the median projection for the end of next year rose to 4.6%, implying two more hikes in 2027. The next check is November producer prices on December 15, expected up 0.2% on the month."
    when: "Producer prices on Dec 15"
  - tag: "AI funding"
    tone: "down"
    title: "Chips rose while the neoclouds fell again — the market split one question in two"
    detail: "On a day the semiconductor index rose 4.24%, CoreWeave fell more than 5%, Nebius 6% and Iren 10%, a second straight decline. Since Nscale paused its West Virginia campus for Anthropic, the market has started pricing two different questions: whether AI demand exists, and whether the money to build the capacity exists. The companies that make the chips rose; the ones that rent out the buildings fell. The next check is new project notices and the 2027 capital spending plans of the large cloud operators."
    when: "Project notices through December"
  - tag: "Oil"
    tone: "flat"
    title: "Brent at $84.77 — if the war premium comes off, the inflation math changes"
    detail: "WTI settled 5.8% lower at $77.20 and Brent 6% lower at $84.77, the lowest since early August. The House passed a concurrent resolution on December 10 seeking to halt military action against Iran without congressional approval, and Israel's parliament approved a minority government led by former chief of staff Gadi Eisenkot, ending Benjamin Netanyahu's tenure as prime minister. The resolution is not binding, and attacks near the Strait of Hormuz and off Fujairah continue; freight averaged about $15 a barrel in November, five times the 2025 average. Sustained prices here would ease energy-driven inflation, but renewed Middle East risk pushes the other way."
    when: "Iran talks · Hormuz freight"
  - tag: "Meta"
    tone: "up"
    title: "A Muse-driven rally — $687.34, the highest close since October 21"
    detail: "Meta rose 5.85% to $687.34. The direct trigger was JPMorgan naming it one of its top three internet picks for 2027 in a sector outlook, projecting 23% revenue growth on AI-driven advertising, with estimates that do not include contributions from new AI products. Reports that Muse, the personal AI agent launched in the European Union on December 7, reached No. 1 among free iPhone apps in all 27 member states within three days added support. App rankings do not establish revenue or paid subscribers. The next check is fourth-quarter results and the 2027 capex plan."
    when: "Q4 results in January"
  - tag: "Korea"
    tone: "down"
    title: "Kospi at 5,064.32 — a second black Friday, and Monday is the next test"
    detail: "The Kospi fell 5.36%, or 286.77 points, to 5,064.32 and the Kosdaq 3.53% to 707.88. A sell-side sidecar triggered seven minutes after the open, and foreign investors sold a net 2.69 trillion won, a sixth straight session of selling. Samsung Electronics fell 5.89% to 175,900 won and SK Hynix 8.12%. The won closed at 1,327.70 per dollar, up 6.5, after touching 1,335.30. New York's overnight rebound reaches Seoul on December 14, but with index gains of only 0.3% to 1.1% and the neocloud and memory names still split, whether that is recovery or a pause will show in the first hours of trading."
    when: "Korea opens Dec 14"
  - tag: "Earnings"
    tone: "next"
    title: "Oracle on December 14, Micron on December 17 — the second proof for the capex argument"
    detail: "Oracle reports on December 14 and Micron after the close on December 17. Micron is holding to the guidance it gave on September 30: first-quarter revenue of $61.5 billion, plus or minus $1.5 billion, a non-GAAP gross margin near 86.25% and non-GAAP earnings of $38.15 a share, plus or minus $1.00. The consensus is about $61.8 billion of revenue and $38.27 a share. Oracle's cloud backlog and capex plan can show what the Nscale episode means for a large operator. Nike, Accenture and FedEx also report that week."
    when: "Oracle Dec 14 · Micron Dec 17"
sources:
  - label: "CNBC — Stock market news for Dec. 11, 2026"
    url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html"
  - label: "CNBC — Stocks making the biggest moves Friday: Broadcom, United Airlines, CoreWeave, Principal Financial & more"
    url: "https://www.cnbc.com/2026/12/11/stocks-moving-the-most-today-live-updates.html"
  - label: "CNBC — Treasury yields slide as investors seek shelter from stock sell-off"
    url: "https://www.cnbc.com/2026/12/11/treasury-yields-bonds-fed.html"
  - label: "CNBC — Oil falls 6% as political shifts in the U.S. and Israel raise hopes of Iran war de-escalation"
    url: "https://www.cnbc.com/2026/12/11/oil-price-today-wti-brent.html"
  - label: "RTTNews — Nasdaq Regains Some Ground But Dow Sees Further Downside"
    url: "https://www.rttnews.com/3722772/nasdaq-regains-some-ground-but-dow-sees-further-downside.aspx"
  - label: "Reuters — Nasdaq, S&P 500 end higher with pause in tech selling, decline in oil"
    url: "https://financialnewsletter.com/nasdaq-sp-500-end-9/"
  - label: "Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq post weekly losses after volatile sell-off"
    url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html"
  - label: "Nasdaq — PHLX Semiconductor index history"
    url: "https://indexes.nasdaqomx.com/Index/History/SOX"
  - label: "TradingKey — Nasdaq Rises 1% as Tech Leads Gains; Micron Jumps Over 6%, SpaceX Gains 4%"
    url: "https://www.tradingkey.com/analysis/stocks/us-stocks/262346289-nasdaq-rebounds-as-micron-meta-spacex-rally-tradingkey"
  - label: "CNBC — Meta soars in a tough week for the market. What's going right there"
    url: "https://www.cnbc.com/investingclub/2026/12/11/meta-soars-in-a-tough-week-for-the-market-whats-going-right-there.html"
  - label: "Stocktwits — Meta stock jumps as JPMorgan names it among top internet picks for 2027"
    url: "https://stocktwits.com/news-articles/markets/equity/meta-stock-jumps-as-jp-morgan-names-it-among-top-internet-picks-for-2027-muse-tops-eu-app-store-charts/cN580FaR9yD"
  - label: "Benzinga — Why Is Micron Stock Surging Friday?"
    url: "https://www.benzinga.com/trading-ideas/movers/26/12/64068546/why-is-micron-stock-surging-friday"
  - label: "CNBC — Chicago Fed President Goolsbee: inflation is worsening on numerous fronts"
    url: "https://www.cnbc.com/2026/12/11/chicago-fed-president-goolsbee-worries-that-inflation-is-getting-worse.html"
  - label: "CNBC — S&P 500 sell-off: What weak market breadth means"
    url: "https://www.cnbc.com/2026/12/11/sp-500-market-breadth-selloff.html"
  - label: "Yonhap — Kospi falls 5.36% on another black Friday"
    url: "https://www.yna.co.kr/view/AKR20261211077151008"
  - label: "KBS — Kospi closes more than 5% lower as sell-side sidecar triggers"
    url: "https://news.kbs.co.kr/news/pc/view/view.do?ncd=8736576"
  - label: "Yonhap — Won rises 6.5 to 1,327.7 on dollar strength and risk aversion"
    url: "https://www.yna.co.kr/view/AKR20261211132100002"
  - label: "Chosun Biz — Won closes at 1,327.7, up 6.5"
    url: "https://www.chosun.com/economy/economy_general/2026/12/11/MU4TAN3BGMYTAMBVMZRDMYZQMI/"
  - label: "NBC News — Senate advances a short-term funding bill to avert a shutdown this weekend"
    url: "https://www.nbcnews.com/politics/congress/senate-votes-short-term-funding-bill-avert-shutdown-weekend-rcna613838"
  - label: "CBS News — Senate advances House bill to avoid government shutdown"
    url: "https://www.cbsnews.com/news/government-shutdown-senate-house/"
  - label: "stockanalysis.com — Micron (MU) stock price history"
    url: "https://stockanalysis.com/stocks/mu/history/"
  - label: "stockanalysis.com — Nvidia (NVDA) stock price history"
    url: "https://stockanalysis.com/stocks/nvda/history/"
  - label: "stockanalysis.com — Broadcom (AVGO) stock price history"
    url: "https://stockanalysis.com/stocks/avgo/history/"
  - label: "stockanalysis.com — Meta Platforms (META) stock price history"
    url: "https://stockanalysis.com/stocks/meta/history/"
  - label: "CoinDesk — Bitcoin drops nearly 5% to $46,700 as AI fears hammer Asian tech stocks"
    url: "https://www.coindesk.com/markets/2026/12/11/bitcoin-drops-nearly-5-to-usd46-700-as-ai-fears-hammer-asian-tech-stocks"
---

## The session — chips turned around in a day, and the index stayed put

December 11 looked quiet at the index level and loud underneath. <strong>The S&P 500 rose 0.28%, or 19.60 points, to 7,066.17</strong> and <strong>the Nasdaq Composite jumped 1.09%, or 253.62 points, to 23,587.96</strong>, while <strong>the Dow fell 0.31%, or 154.71 points, to 48,993.88</strong>. After 1,586 points came off the Dow the day before, the rebound was small, and the split between the indexes came from their mix. The Dow carries Chevron and ExxonMobil and a heavier energy weight than the S&P 500, and energy fell 4.3% on the day.

The rebound was led by semiconductors. <strong>The PHLX semiconductor index rose 4.24%, or 372.89 points, to 9,167.84</strong>, with all 30 members higher, recovering most of Thursday's 4.69% drop in one session. <strong>Broadcom gained 8.72% to $350.80</strong> for a fourth straight advance and 10.6% over the week. <strong>Micron rose 6.62% to $756.75</strong>, ASML 5.30%, Applied Materials 4.37%, <strong>AMD 3.15% to $420.28</strong>, Intel 2.57% and Texas Instruments 2.25%. Nvidia traded as low as $123.88 before closing <strong>1.56% higher at $127.53</strong>, still down 8.1% for the week.

How deep Thursday's damage was shows in the breadth. Only <strong>29 S&P 500 stocks</strong> finished higher on Thursday, and at the New York Stock Exchange 399 names rose against 2,330 that fell, the worst session breadth of 2026 according to Barclays' trading desk. Friday's move was therefore less a broad recovery than money returning first to what had fallen hardest. By sector, information technology rose 1.7%, real estate 1.4%, industrials 1.3%, consumer discretionary 1.2%, materials 1.2%, communication services 1.0%, health care 0.7% and consumer staples 0.3%; energy fell 4.3%, utilities 1.2% and financials 0.1%.

Mega-caps went separate ways. <strong>Meta rose 5.85% to $687.34</strong>, its highest close since October 21, after JPMorgan named it one of its top three internet picks for 2027 in a sector outlook, projecting 23% revenue growth on AI-driven advertising improvements. Reports that Muse, the personal AI agent launched in the European Union on December 7, reached No. 1 among free iPhone apps in all 27 member states within three days added to it. Amazon rose 1.00% to $252.39 and Tesla 0.37% to $349.17. <strong>Alphabet fell 1.15% to $268.85</strong> for a fourth straight decline, with Apple down 0.81% and Microsoft 0.38%. A Nasdaq up more than 1% while those three fell means the buying followed specific catalysts rather than the index.

The largest move of the day was not in equities but in crude. <strong>WTI settled 5.8% lower at $77.20 and Brent 6% lower at $84.77</strong>, the lowest since early August. The trigger was the House passing a concurrent resolution on December 10 seeking to halt military action against Iran without congressional approval. The measure is not binding and Republicans control Congress, but Democrats take both chambers on January 3 with ending the war as a stated priority, and prices moved on that. Israel's parliament approving a minority government led by former chief of staff Gadi Eisenkot, ending Benjamin Netanyahu's tenure, pushed the same way. Energy equities took the hit: <strong>Chevron and ExxonMobil each fell more than 5%</strong> and APA 6%. Lower crude helped the transport side: <strong>United Airlines rose 11%</strong>, Southwest and American each more than 9%, and Carnival and Royal Caribbean more than 3%.

Rates moved against equities. <strong>The 10-year Treasury yield fell more than 3 basis points to 4.895%</strong>, the 30-year to 5.279% and the 2-year to 4.763%. Bonds catching a bid on a day stocks rose suggests the rebound came with risk reduction rather than an improved outlook. The dollar stayed firm: the dollar index rose 0.92 to <strong>105.582</strong>, the highest since early March 2025. <strong>The VIX fell 10.18% to 23.56</strong> from 26.23 on December 9, which is a retreat from a spike, not calm.

The Fed's shadow did not move. It raised rates 25 basis points on December 9 to 4.00%-4.25%, its second increase of the year, and the median projection for the end of 2027 rose to 4.6%, implying two more hikes. On December 11 Goolsbee said inflation progress has stalled and services prices are getting worse in disturbing ways, and that the pace may need to accelerate if that continues. Semiconductors rallied while Fed officials said that, which supports the reading that buyers were picking up prices that had already fallen rather than re-pricing the rate path.

For the week it was a loss. <strong>The Dow fell 3.5%, the S&P 500 3.2% and the Nasdaq 2.5%</strong>, a second straight losing week for all three. The Nasdaq is now less than one percentage point away from erasing its 2026 gain, which is a poor omen for anyone still hoping for a year-end rally. Barclays strategist Emmanuel Cau reached back to December 2018, when a hawkish Fed amid slowing growth contributed to a roughly 20% equity drawdown, and wrote that with the Fed's pain threshold hard to gauge, it is difficult to see what would entice investors to catch a falling knife.

Korea sold off first, and harder. <strong>The Kospi fell 5.36%, or 286.77 points, to 5,064.32</strong> and the Kosdaq 3.53% to 707.88. A sell-side sidecar triggered seven minutes after the open. Foreign investors sold a net 2.69 trillion won, a sixth straight session of selling, and institutions sold another 539.1 billion won; individuals and other corporations bought 2.35 trillion and 876.1 billion won but could not hold the index. <strong>Samsung Electronics fell 5.89% to 175,900 won and SK Hynix 8.12%.</strong> Electrical and electronics dropped 6.64%, with 789 decliners against 91 advancers. <strong>The won closed at 1,327.70 per dollar, up 6.5</strong>, after touching 1,335.30. Taiwan's weighted index fell 5.12%, the Nikkei 2.75% and Australia 1.65%, with SoftBank down 7%, Kioxia 6.48% and Advantest 5.89%.

In short, the market did not answer whether the AI build-out continues. It split the question. The companies that make the chips rose; the companies that rent out the capacity fell again. Oracle gives the next piece of evidence on December 14 and Micron on December 17. Until then, direction is likely to come less from the index than from the temperature difference between sectors.

## US Markets stocks, name by name

### NVDA · Nvidia

<strong>$127.53 (+1.56%)</strong>. It traded down to $123.88, below Thursday's $125.57 close, then recovered into the bell. Volume was 266 million shares against a 20-day average of 363 million. For the week it went from $138.81 to $127.53, down 8.1%. There was no new company filing; the stock absorbed Thursday's 10-Q and testimony and rode the chip rebound. What the 10-Q left behind — SEC, DOJ and Commerce investigations, material weaknesses in internal control, and financing risk at data center partners — remains on the checklist. This name was covered separately in Thursday's spotlight. The next checks are the annual report in February 2027 and fourth-quarter results.

### MSFT · Microsoft

<strong>$439.91 (-0.38%)</strong>. It traded up to $443.25 and down to $435.70 before closing below $440. Over four sessions it has come from $457.89 to $439.91. The loss was small but the direction was down, and it fell on a day the Nasdaq rose more than 1%. The EU's designation of Azure as a gatekeeper under the Digital Markets Act still weighs, as does the worry that the AI capex argument reaches cloud operators' capital budgets. The next check is fiscal second-quarter results, expected in late January, and Azure growth.

### AAPL · Apple

<strong>$338.65 (-0.81%)</strong>. It traded down to $338.15 and closed below $340 for a second straight decline. There was no company-specific news. Holiday sales and the extent to which memory costs hit hardware margins in the December quarter are the next checks.

### GOOGL · Alphabet

<strong>$268.85 (-1.15%)</strong>. It traded down to $262.07 before paring the loss, a fourth straight decline and the weakest of the M7 on the day. It is down nearly 9% from $295.16 on November 30. Broadcom raising its fiscal 2027 AI revenue outlook to $125 billion is a signal that Google's tensor processor orders continue, but profit-taking in its own chip and cloud businesses took precedence. The next checks are fourth-quarter results and the 2027 capex plan.

### META · Meta Platforms

<strong>$687.34 (+5.85%)</strong>. It opened at $660.53, traded up to $688.00 and closed at its highest level since October 21, still about 12% below the record close of $777.59 on September 24. JPMorgan named it one of its top three internet picks for 2027 with 23% revenue growth, noting that the estimate excludes contributions from new AI products such as Muse. Reports that Muse reached No. 1 among free iPhone apps in all 27 EU countries three days after its December 7 launch added support. App rankings are not revenue or paid subscribers, and regulatory overhangs remain, including an EU court ruling upholding the Commission's investigative powers and a new UK antitrust probe into WhatsApp AI. The next check is fourth-quarter results and 2027 capex.

### AMZN · Amazon

<strong>$252.39 (+1.00%)</strong>. It traded between $250.60 and $255.90 and recovered $250. Customer diversification in the cloud rental business and holiday spending data have been the supports cited, and it joined the broader risk recovery. December retail sales and fourth-quarter results are next.

### TSLA · Tesla

<strong>$349.17 (+0.37%)</strong>. It moved between $343.60 and $352.95, a second day in the $349s. Since a 10.36% drop on December 7 it has bounced and slipped without finding a direction. A business mix far from AI capex has helped relatively, but there is little new material before fourth-quarter deliveries and robotaxi commercialization milestones.

### AVGO · Broadcom

<strong>$350.80 (+8.72%)</strong>. A fourth straight gain, up 10.6% this week from $317.18, and it traded as high as $353.22. Its December 9 report after the close showed fiscal fourth-quarter AI semiconductor revenue up 245% from a year earlier to $22.3 billion against a $21.3 billion consensus, and the company raised its fiscal 2027 AI revenue outlook to $125 billion from $115 billion; the market is still working through that. With prices lower after Thursday's rout, it also became the natural vehicle for the chip rebound. The stock remains more than a third below its June high.

### AMD · Advanced Micro Devices

<strong>$420.28 (+3.15%)</strong>. It traded down to $402.69 and up to $424.40, recovering half of Thursday's 6.94% drop. There was no company news. The outlook confirmed on December 1 — revenue growth of more than 80% in 2027 and fourth-quarter revenue of about $17 billion, plus or minus 3% — stands, with results due in February 2027.

### MU · Micron

<strong>$756.75 (+6.62%)</strong>. It traded between $719.56 and $764.42 on volume of 42.4 million shares against a 20-day average of 37.7 million. The gain came not from a new filing but from the chip rebound plus positioning ahead of December 17 results. The material is already public. On December 9 the buyback restriction tied to CHIPS Act support lapsed, reviving a $35.16 billion repurchase authorization, and the stock rose 11.11% that day. Bernstein cut its rating this week and several firms lowered their expectations, while Goldman Sachs went the other way, upgrading to buy from neutral. The market treated the cuts as already priced. This name is covered separately in this issue's spotlight.

### TSM · TSMC

<strong>$330.97 (+2.07%)</strong>. The ADR rose with the chip rebound while Taipei shares fell 4.98% the same day, on a day Taiwan's weighted index dropped 5.12%. November revenue was NT$561.91 billion, up 63.5% from a year earlier and a record for the month, and the January-November total of NT$5.05 trillion was up 45.3%. The fourth-quarter revenue guide is $52.3 billion to $54.3 billion. Analysts say Commerce's industrial security bureau export controls introduced on November 19 could delay some orders, though the consensus is that the annual target is largely unaffected.

### Session movers — oil moved more than chips did

Energy led the downside: <strong>Chevron and ExxonMobil each more than 5% lower and APA 6%</strong>, with the sector down 4.3% on a day crude fell nearly 6%. Airlines and cruise lines took the other side: <strong>United Airlines 11%, Southwest and American each more than 9%, Carnival and Royal Caribbean more than 3%</strong>.

The neoclouds sat out the rebound. <strong>CoreWeave fell more than 5%, Nebius 6% and Iren 10%</strong>, a second straight decline. After Nscale paused its West Virginia campus for Anthropic, the funding worry for the companies that rent out capacity has not cleared. Anthropic's own shares rose 4%.

Among single names, <strong>Principal Financial fell nearly 7%</strong> for a third straight decline, still weighed by the multi-day outage at the website of a firm serving 83 million 401(k) customers, reported on December 7. <strong>GameStop fell 13%</strong> after filing to sell as many as 600 million shares through an at-the-market offering, more than double its current share count, with some proceeds earmarked to help fund a proposed eBay acquisition. <strong>RH fell 10%</strong> after cutting fourth-quarter revenue growth guidance to 7%-9% from 16.1%-21.2%. <strong>Stitch Fix rose 18%</strong> on better-than-expected fiscal second-quarter sales guidance and a forecast of positive free cash flow for the year. Planet Labs fell 12% after lowering the top of its fiscal 2027 revenue outlook to $435 million from $440 million, and Birkenstock, down 23% the day before, rebounded 5%.

Bitcoin stayed weak in the $46,000s. It fell as low as $45,620 before recovering $46,000, a drop of about 4%. Fed tightening and dollar strength weighed on risk assets broadly.

## What to watch

<!-- Rendered as cards from the frontmatter watchItems. -->

## Sources

- [CNBC — Stock market news for Dec. 11, 2026](https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html)
- [CNBC — Stocks making the biggest moves Friday: Broadcom, United Airlines, CoreWeave, Principal Financial & more](https://www.cnbc.com/2026/12/11/stocks-moving-the-most-today-live-updates.html)
- [CNBC — Treasury yields slide as investors seek shelter from stock sell-off](https://www.cnbc.com/2026/12/11/treasury-yields-bonds-fed.html)
- [CNBC — Oil falls 6% as political shifts in the U.S. and Israel raise hopes of Iran war de-escalation](https://www.cnbc.com/2026/12/11/oil-price-today-wti-brent.html)
- [RTTNews — Nasdaq Regains Some Ground But Dow Sees Further Downside](https://www.rttnews.com/3722772/nasdaq-regains-some-ground-but-dow-sees-further-downside.aspx)
- [Reuters — Nasdaq, S&P 500 end higher with pause in tech selling, decline in oil](https://financialnewsletter.com/nasdaq-sp-500-end-9/)
- [Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq post weekly losses after volatile sell-off](https://finance.yahoo.com/markets/live/stock-market-today-friday-december-11-dow-sp-500-nasdaq-091820304.html)
- [Nasdaq — PHLX Semiconductor index history](https://indexes.nasdaqomx.com/Index/History/SOX)
- [TradingKey — Nasdaq Rises 1% as Tech Leads Gains; Micron Jumps Over 6%, SpaceX Gains 4%](https://www.tradingkey.com/analysis/stocks/us-stocks/262346289-nasdaq-rebounds-as-micron-meta-spacex-rally-tradingkey)
- [CNBC — Meta soars in a tough week for the market. What's going right there](https://www.cnbc.com/investingclub/2026/12/11/meta-soars-in-a-tough-week-for-the-market-whats-going-right-there.html)
- [Stocktwits — Meta stock jumps as JPMorgan names it among top internet picks for 2027](https://stocktwits.com/news-articles/markets/equity/meta-stock-jumps-as-jp-morgan-names-it-among-top-internet-picks-for-2027-muse-tops-eu-app-store-charts/cN580FaR9yD)
- [Benzinga — Why Is Micron Stock Surging Friday?](https://www.benzinga.com/trading-ideas/movers/26/12/64068546/why-is-micron-stock-surging-friday)
- [CNBC — Chicago Fed President Goolsbee: inflation is worsening on numerous fronts](https://www.cnbc.com/2026/12/11/chicago-fed-president-goolsbee-worries-that-inflation-is-getting-worse.html)
- [CNBC — S&P 500 sell-off: What weak market breadth means](https://www.cnbc.com/2026/12/11/sp-500-market-breadth-selloff.html)
- [Yonhap — Kospi falls 5.36% on another black Friday](https://www.yna.co.kr/view/AKR20261211077151008)
- [KBS — Kospi closes more than 5% lower as sell-side sidecar triggers](https://news.kbs.co.kr/news/pc/view/view.do?ncd=8736576)
- [Yonhap — Won rises 6.5 to 1,327.7 on dollar strength and risk aversion](https://www.yna.co.kr/view/AKR20261211132100002)
- [Chosun Biz — Won closes at 1,327.7, up 6.5](https://www.chosun.com/economy/economy_general/2026/12/11/MU4TAN3BGMYTAMBVMZRDMYZQMI/)
- [NBC News — Senate advances a short-term funding bill to avert a shutdown this weekend](https://www.nbcnews.com/politics/congress/senate-votes-short-term-funding-bill-avert-shutdown-weekend-rcna613838)
- [CBS News — Senate advances House bill to avoid government shutdown](https://www.cbsnews.com/news/government-shutdown-senate-house/)
- [stockanalysis.com — Micron (MU) stock price history](https://stockanalysis.com/stocks/mu/history/)
- [stockanalysis.com — Nvidia (NVDA) stock price history](https://stockanalysis.com/stocks/nvda/history/)
- [stockanalysis.com — Broadcom (AVGO) stock price history](https://stockanalysis.com/stocks/avgo/history/)
- [stockanalysis.com — Meta Platforms (META) stock price history](https://stockanalysis.com/stocks/meta/history/)
- [CoinDesk — Bitcoin drops nearly 5% to $46,700 as AI fears hammer Asian tech stocks](https://www.coindesk.com/markets/2026/12/11/bitcoin-drops-nearly-5-to-usd46-700-as-ai-fears-hammer-asian-tech-stocks)

*This report is for information only. It does not recommend buying or selling any security and does not substitute for an investment decision.*
