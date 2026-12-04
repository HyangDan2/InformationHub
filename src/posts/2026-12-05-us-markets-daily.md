---
title: "US Markets 데일리 리포트 · 12월 5일"
date: 2026-12-05T06:35:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "daily"
summary: "12월 4일 뉴욕장은 AI 쪽에서 무너졌습니다. S&P 500이 1.47% 내린 7,297.07, 나스닥이 2.37% 내린 24,186.78, 다우가 0.77% 내린 50,760.79로 끝났고, 필라델피아 반도체지수는 6.40% 빠진 9,362.48로 10,000선을 하루 만에 반납했습니다. 방아쇠는 두 가지였습니다. 월스트리트저널이 오픈AI의 11월 말 연환산 매출이 약 500억 달러로 두 달째 제자리이고 내부 4분기 목표보다 20%가량 낮다고 보도했고, 세마포는 엔비디아가 10-Q 제출을 늦출 것이라고 전했습니다. 엔비디아가 7.81% 내린 138.81달러, 브로드컴이 7.82%, AMD가 8.01% 빠졌고 오라클은 9.44% 내린 97.52달러로 3년여 만의 최저를 찍었습니다. 반대로 11월 고용보고서는 6,000명 감소로 예상 8만 6,000명 증가를 크게 밑돌았고, 10년물은 5.02%로 6bp 내렸습니다. 지수는 내렸지만 S&P 500 구성 종목 503개 가운데 281개는 올랐습니다. 하락은 AI 한 축에 집중됐고, 헬스케어(+1.57%)와 필수소비재(+1.00%)가 그 반대편에 섰습니다. 비트코인은 4만 8,183달러로 2024년 8월 이후 최저까지 밀렸습니다."
tickers: ["NVDA", "MSFT", "AAPL", "GOOGL", "META", "AMZN", "TSLA", "AVGO", "AMD", "MU", "TSM", "ORCL", "ANT", "CRWV", "NBIS", "IREN", "DELL", "COHR", "MPWR", "INTC", "FTNT", "AKAM", "ULTA", "LLY", "JNJ", "MSTR", "COIN", "GEV"]
market:
  indices:
    - name: "S&P 500"
      value: 7297.07
      change: -108.91
      pct: -1.47
    - name: "NASDAQ"
      value: 24186.78
      change: -586.24
      pct: -2.37
    - name: "DOW"
      value: 50760.79
      change: -396.08
      pct: -0.77
    - name: "SOX"
      value: 9362.48
      change: -639.81
      pct: -6.40
    - name: "US 10Y"
      value: 5.02
      digits: 2
      change: -0.06
      changeDigits: 2
      pct: -1.18
    - name: "VIX"
      value: 21.72
      change: 3.26
      pct: 17.66
    - name: "WTI"
      value: 83.17
      change: -1.09
      pct: -1.29
    - name: "USD/KRW"
      value: 1322.70
      digits: 2
      change: 1.40
      changeDigits: 2
      pct: 0.11
watchlistStatus:
  - code: "NVDA"
    status: "급락"
    tone: "down"
    pct: -7.81
    close: 138.81
    note: "10-Q 지연 보도, S&P에서 33포인트 끌어내림"
  - code: "MSFT"
    status: "하락"
    tone: "down"
    pct: -3.66
    close: 450.00
    note: "AI 설비투자 회의론, 지수 -14.8포인트"
  - code: "AAPL"
    status: "보합"
    tone: "flat"
    pct: -0.28
    close: 345.87
    note: "AI 노출 작아 매도장에서 방어"
  - code: "GOOGL"
    status: "하락"
    tone: "down"
    pct: -2.17
    close: 285.39
    note: "장중 294달러까지 올랐다 반납"
  - code: "META"
    status: "보합"
    tone: "flat"
    pct: -0.29
    close: 625.70
    note: "장중 651달러, 상승분 대부분 반납"
  - code: "AMZN"
    status: "하락"
    tone: "down"
    pct: -1.65
    close: 254.52
    note: "소비재 약세와 함께 밀림"
  - code: "TSLA"
    status: "하락"
    tone: "down"
    pct: -3.32
    close: 410.65
    note: "사이버캡 발언·성장주 매도"
  - code: "AVGO"
    status: "급락"
    tone: "down"
    pct: -7.82
    close: 317.18
    note: "지수 -14.9포인트, 12월 9일 실적 앞"
  - code: "AMD"
    status: "급락"
    tone: "down"
    pct: -8.01
    close: 451.14
    note: "AI 거래 되돌림, 지수 -7.4포인트"
  - code: "MU"
    status: "하락"
    tone: "down"
    pct: -4.47
    close: 727.08
    note: "로직보다는 선방, 12월 17일 실적"
  - code: "TSM"
    status: "하락"
    tone: "down"
    pct: -4.69
    close: 358.41
    note: "반도체지수 급락에 동반"
  - code: "ORCL"
    status: "급락"
    tone: "down"
    pct: -9.44
    close: 97.52
    note: "오픈AI 매출 미달, 3년여 최저"
watchItems:
  - tag: "금리"
    tone: "down"
    title: "고용 -6,000 — 12월 9일 인상은 그대로, 남은 질문은 2027년의 속도다"
    detail: "11월 비농업 고용은 6,000명 감소했습니다. 다우존스 컨센서스 8만 6,000명 증가, FX스트리트 9만 명 증가를 크게 밑돈 숫자입니다. 9월은 5만 7,000명, 10월은 2만 1,000명 하향 수정돼 두 달 합계가 7만 8,000명 줄었고, 3개월 평균은 4만 7,000명으로 절반 아래로 내려왔습니다. 실업률은 4.0%로 0.1%포인트 내렸지만 노동참가율이 61.8%로 떨어지며 노동력이 17만 8,000명 줄어든 결과였습니다. 시간당 평균임금은 전월 0.2%, 전년 대비 3.0%로 예상을 밑돌았습니다. 시장은 반대로 움직였습니다. 10년물이 5.02%로 6bp, 2년물이 4.80%로 5bp, 30년물이 5.37%로 4bp 내렸고, 연준워치는 12월 9일 25bp 인상을 94%로 반영하면서 50bp 확률은 6%로 낮췄습니다. 2027년까지의 누적 인상 기대는 90.5bp에서 81.5bp로 줄었습니다. 물가가 목표 위에 있는 한, 고용 한 번의 충격으로 12월 인상이 취소되지는 않는 구조입니다. 12월 10일 소비자물가지수가 그 다음 확인입니다."
    when: "12월 9일 FOMC · 12월 10일 CPI"
  - tag: "AI 수요"
    tone: "down"
    title: "오픈AI 연환산 500억 달러, 두 달째 제자리 — 숫자가 아니라 기울기가 문제였다"
    detail: "월스트리트저널은 12월 3일 밤 오픈AI의 11월 말 연환산 매출이 약 500억 달러로 9월 이후 거의 변하지 않았고, 내부 4분기 목표보다 20%가량 낮다고 보도했습니다. 문제는 절대 수준이 아니라 성장의 기울기입니다. 이 회사의 매출 전망 위에 데이터센터 발주와 전력 계약, 칩 주문이 쌓여 있기 때문에, 두 달간 평평했다는 사실 하나가 밸류체인 전체의 2027년 추정치를 다시 계산하게 만들었습니다. 오라클이 9.44% 빠져 3년여 최저로 밀렸고, 5년 신용부도스왑은 384.87bp로 사상 최고를 새로 썼습니다. 코어위브 12.23%, 아이렌 11.17%, 네비우스 11%대가 함께 무너졌고 델과 어플라이드디지털도 밀렸습니다. 반대로 경쟁사 앤스로픽은 4.10% 오른 126달러로 마감했습니다. 다음 숫자는 12월 9일 브로드컴, 12월 14일 오라클, 12월 17일 마이크론에서 나옵니다."
    when: "12월 9일 브로드컴 · 12월 14일 오라클 · 12월 17일 마이크론"
  - tag: "규제"
    tone: "down"
    title: "엔비디아 10-Q, 마감일 낮까지 EDGAR에 없었다 — 다음 기한은 12월 9일"
    detail: "엔비디아의 3분기(10월 25일 마감) 10-Q 제출 기한은 12월 4일이었습니다. 미국 증권거래위원회의 대형 가속 제출인 40일 규정에 따른 날짜입니다. 12월 4일 정오 무렵까지 EDGAR에는 10-Q도, 지연 신고서(12b-25)도 올라오지 않았습니다. 12b-25를 내면 5일이 더 주어져 12월 9일이 새 기한이 됩니다. 회사는 사유를 공시하지 않았고 로이터 질의에도 답하지 않았습니다. 재무책임자는 며칠 전 제출이 거의 끝났다고 말했던 상태입니다. 10-Q에는 실적 발표문에 없는 위험 요인과 내부통제 서술이 들어가고, 젠슨 황 최고경영자의 상원 증언과 하원 조사 확대가 이 문서에 반영될 수밖에 없습니다. 시장이 가장 두려워하는 것은 지연 자체가 아니라 과거 기간 수정(restatement) 가능성입니다. 엔비디아는 7.81% 내린 138.81달러로 마감했고, 하루에 시가총액 2,500억 달러 이상이 사라졌습니다."
    when: "12월 9일 12b-25 기한 · 12월 17일 상무부 청문회"
  - tag: "반도체"
    tone: "down"
    title: "SOX -6.40%, 10,000선 하루 만에 반납 — 전날의 3.90% 상승을 그대로 돌려줬다"
    detail: "필라델피아 반도체지수는 6.40% 내린 9,362.48로 마감했습니다. 전날 3.90% 오르며 되찾은 10,000선을 하루 만에 반납한 것입니다. 개별 낙폭은 지수보다 컸습니다. 엔비디아 7.81%, 브로드컴 7.82%, AMD 8.01%, 인텔 6.8%, 모놀리식파워 8.08%, 코히런트 9.48%였고, TSMC 4.69%, 마이크론 4.47%는 상대적으로 덜 빠졌습니다. 메모리와 파운드리가 로직보다 선방한 것은 이번 매도의 성격이 수요 전망보다 밸류에이션과 자금 조달 쪽에 있음을 보여줍니다. 12월 9일 브로드컴 실적과 같은 날 연준 회의가 겹치는 주에, 반도체지수는 11월 20일 저점과 12월 3일 고점 사이에 다시 서게 됐습니다."
    when: "12월 9일 브로드컴 실적 · 12월 17일 마이크론 실적"
  - tag: "크립토"
    tone: "down"
    title: "비트코인 4만 8,183달러, 시가총액 1조 달러 아래로 — 이틀에 19%"
    detail: "비트코인은 8.67% 내린 4만 8,183달러로 마감했습니다. 장중 4만 7,468달러까지 밀려 2024년 8월 이후 가장 낮았고, 시가총액은 9,700억 달러로 1조 달러 아래로 내려왔습니다. 이틀 누적 낙폭은 19%입니다. 12월 2일 국가안보국의 양자내성암호 전환 권고와 8개 기술기업의 공동성명이 촉매였고, 글래스노드에 따르면 전날 하루 실현 손실 40억 달러로 역대 최대 '항복'이 나왔습니다. 관련주도 함께 밀렸습니다. 스트래티지 9.2%, 코인베이스 6.2%, 서클 2.0% 하락입니다. 같은 성명이 사이버보안에는 매수 재료, 암호자산에는 매도 재료로 작동한 흐름이 사흘째 이어지고 있습니다."
    when: "양자내성암호 전환 일정 · 다음 주 CPI"
  - tag: "한국"
    tone: "down"
    title: "코스피 -5.01% 5,241.55, 매도 사이드카 — 외국인이 하루 만에 돌아섰다"
    detail: "코스피는 5.01%(276.72포인트) 내린 5,241.55로 마감했습니다. 1.83% 오른 5,619.51로 출발해 장중 5,682.55(+2.98%)까지 갔다가 오후에 방향을 뒤집었고, 코스피와 코스닥 양쪽에 매도 사이드카가 발동됐습니다. 외국인은 9,330억원을 순매도해 5거래일 연속 순매수를 끝냈습니다. 장 초 4,541억원 순매수에서 마감까지 1조 3,871억원이 뒤집힌 것입니다. 개인도 4,326억원을 팔았고 기관이 4,587억원(연기금 2,570억원)을 받아냈지만 역부족이었습니다. 코스닥은 5.92% 내린 711.39입니다. 다만 코스피200 선물에서는 외국인이 1조 5,640억원 매수 우위여서, 현물 매도가 전면 철수인지 포지션 조정인지는 더 지켜봐야 합니다. 원·달러 환율은 1.4원 오른 1,322.7원에 마감했습니다."
    when: "12월 5일 한국장 · 12월 9일 FOMC"
sources:
  - label: "Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq sink as AI sell-off deepens, bitcoin falls below $50K"
    url: "https://finance.yahoo.com/markets/live/stock-market-today-friday-december-4-dow-sp-500-nasdaq-openai-november-jobs-report-140951828.html"
  - label: "AP — Sharp drops for Nvidia and other AI stocks wipe out Wall Street's gain for the week"
    url: "https://apnews.com/article/stocks-markets-bitcoin-rates-oil-241e864d287230b0b68d809d508db46d"
  - label: "AP — How major US stock indexes fared Friday 12/4/2026"
    url: "https://apnews.com/article/stocks-dow-nasdaq-wall-street-3bc4ddd96bd53fd0f3b81dafae86ad06"
  - label: "Reuters (StreetInsider) — Wall Street records sharp drop as Nvidia sparks fresh AI worries"
    url: "https://www.streetinsider.com/Market+Check/Wall+Street+records+sharp+drop+as+Nvidia+sparks+fresh+AI+worries/27436790.html"
  - label: "Reuters (Investing.com) — Nvidia likely to delay its quarterly financial report, Semafor reports"
    url: "https://www.investing.com/news/stock-market-news/nvidia-likely-to-delay-its-quarterly-financial-report-semafor-reports-5067539"
  - label: "Trend & Ticker — Nvidia 10-Q delay leaves report off EDGAR on deadline day"
    url: "https://trendandticker.com/news/markets/semiconductors/2026-12-04/nvidia-nvda-10-q-deadline-filing-delay-report"
  - label: "CNBC — Jobs report November 2026: Payrolls drop 6,000, unemployment 4%"
    url: "https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html"
  - label: "CNBC — 10-year Treasury yield slides after unexpected November decline in jobs"
    url: "https://www.cnbc.com/2026/12/04/treasury-yields-bonds-fed.html"
  - label: "CNBC — Stocks making the biggest moves Friday: Ulta, CoreWeave, Oracle, Nvidia & more"
    url: "https://www.cnbc.com/2026/12/04/stocks-moving-the-most-today-live-updates.html"
  - label: "CNBC — Bitcoin drops below $50,000 for the first time in 2 years on fears AI will crack its encryption"
    url: "https://www.cnbc.com/2026/12/04/bitcoin-price-today-quantum-fears.html"
  - label: "Bloomberg (swissinfo) — Stocks Slide on Tech Worries, Weak Payrolls Data: Markets Wrap"
    url: "https://www.swissinfo.ch/eng/stocks-slide%2C-treasuries-climb-on-weak-jobs-data%3A-markets-wrap/92485213"
  - label: "stockanalysis.com — Oracle falls 9.5% and has now lost half its value this year"
    url: "https://stockanalysis.com/news/oracle-worst-year-since-2001-debt-costs-record/"
  - label: "Reuters (Investing.com) — Oracle's five-year CDS widens to new peak, bond yield hits record high"
    url: "https://www.investing.com/news/stock-market-news/oracles-fiveyear-cds-widens-to-new-peak-bond-yield-hits-record-high-5067707"
  - label: "Yahoo Finance — Oracle Sinks 7% as OpenAI's Revenue Stalls at $50 Billion"
    url: "https://finance.yahoo.com/markets/stocks/articles/oracle-sinks-7-openai-revenue-145511918.html"
  - label: "MarketWatch — Oracle shares sink toward their worst year since 2001 as debt fears mount"
    url: "https://www.marketwatch.com/story/oracle-shares-sink-toward-their-worst-year-since-2001-as-debt-fears-mount-caa58e20"
  - label: "Yahoo Finance — PHLX Semiconductor (^SOX) historical data"
    url: "https://finance.yahoo.com/quote/%5ESOX/history/"
  - label: "stockanalysis.com — NVIDIA (NVDA) stock price history"
    url: "https://stockanalysis.com/stocks/nvda/history/"
  - label: "stockanalysis.com — Broadcom (AVGO) stock price"
    url: "https://stockanalysis.com/stocks/avgo/"
  - label: "stockanalysis.com — Oracle (ORCL) stock price & overview"
    url: "https://stockanalysis.com/stocks/orcl/"
  - label: "TickerTiles — S&P 500 sector heatmap, December 4, 2026"
    url: "https://tickertiles.com/markets/heatmap/sectors/"
  - label: "Investing.com — Investing.com's stocks of the week, December 4, 2026"
    url: "https://finance.yahoo.com/markets/stocks/articles/investing-com-stocks-week-192910906.html"
  - label: "연합뉴스 — [코스피] 276.72p(5.01%) 내린 5,241.55(장종료)"
    url: "https://www.yna.co.kr/view/AKR20261204123700008"
  - label: "Businesskorea — KOSPI Falls 5.01%, KOSDAQ Drops 5.92% on OpenAI Shock"
    url: "https://www.businesskorea.co.kr/news/articleView.html?idxno=282981"
  - label: "뉴스1 — 달러·원 환율, 장중 1310원대서 반등…1322.7원 마감"
    url: "https://www.news1.kr/finance/market-exr/6376625"
---

## 시황 — 지수가 아니라 한 축이 무너졌다

S&P 500은 <strong>1.47%(108.91포인트) 내린 7,297.07</strong>, 나스닥종합지수는 <strong>2.37%(586.24포인트) 내린 24,186.78</strong>, 다우는 <strong>0.77%(396.08포인트) 내린 50,760.79</strong>로 마감했습니다. 러셀2000은 0.21% 내린 2,772.91로 선방했습니다. 지수를 무너뜨린 것은 반도체였습니다. 필라델피아 반도체지수(SOX)가 <strong>6.40%(639.81포인트) 내린 9,362.48</strong>로, 전날 3.90% 오르며 되찾은 10,000선을 하루 만에 반납했습니다. S&P 500은 10월 6일 사상 최고 7,818.93에서 6.67% 내려온 자리입니다.

지수 하락의 정체는 폭이 아니라 무게였습니다. S&P 500 구성 503개 가운데 <strong>281개가 올랐고 220개가 내렸습니다</strong>. 그런데도 지수가 1.47% 빠진 것은 상위 무게가 AI에 몰려 있기 때문입니다. 엔비디아 하나가 지수에서 <strong>33.0포인트</strong>를 깎았고, 브로드컴 14.9포인트, 마이크로소프트 14.8포인트, 알파벳 7.6포인트, AMD 7.4포인트가 뒤를 이었습니다. 이 다섯 종목이 만든 하락분만 77포인트로, 지수 전체 하락분의 70%가 넘습니다. 업종도 정확히 갈렸습니다. 기술이 <strong>3.76%</strong> 빠지는 동안 헬스케어 <strong>1.57%</strong>, 부동산 1.07%, 필수소비재 <strong>1.00%</strong>, 소재 0.75%가 올랐습니다. 일라이릴리가 2.34%, 존슨앤드존슨이 1.48%, 버크셔해서웨이가 1.30% 올라 지수를 받쳤습니다. 이번 주 S&P 500은 결국 <strong>-0.01%</strong>로 끝났습니다. 월요일 +0.65%, 화요일 +0.81%로 쌓은 것을 금요일 하루에 돌려준 셈입니다.

방아쇠는 오픈AI였습니다. 월스트리트저널은 12월 3일 밤 오픈AI의 11월 말 연환산 매출이 <strong>약 500억 달러</strong>로 9월 이후 거의 변하지 않았고, 내부 4분기 목표보다 <strong>20%가량</strong> 낮다고 보도했습니다. 절대 수준보다 기울기가 문제였습니다. 이 회사의 매출 전망 위에 데이터센터 발주, 전력 계약, 칩 주문이 쌓여 있는 구조에서 두 달간 평평했다는 사실 하나가 2027년 추정치 전체를 다시 계산하게 만들었습니다. 오라클이 <strong>9.44% 내린 97.52달러</strong>로 3년여 만의 최저를 찍었고, 5년 신용부도스왑(CDS)은 384.87bp로 사상 최고를 새로 썼습니다. 2031년 만기 채권 금리는 8.47%로, 2036년물 8.91%, 2050년물 8.729%와 함께 최고치를 경신했습니다. 신용등급은 S&P 기준 BBB-로 정크 한 단계 위입니다. 네오클라우드도 함께 무너졌습니다. 코어위브 12.23%, 아이렌 11.17%, 네비우스 11%대 하락이고 델과 어플라이드디지털도 밀렸습니다. 반대로 경쟁사 앤스로픽은 <strong>4.10% 오른 126달러</strong>로 마감했습니다. 같은 재료가 한 회사에는 매도, 경쟁사에는 매수가 된 하루였습니다.

두 번째 방아쇠는 엔비디아의 공시였습니다. 세마포가 12월 4일 엔비디아의 10-Q 제출이 늦춰질 것이라고 보도했습니다. 3분기(10월 25일 마감) 10-Q의 법정 기한은 40일 규정에 따라 바로 그날이었는데, 정오 무렵까지 EDGAR에는 10-Q도, 지연 신고서(12b-25)도 없었습니다. 12b-25를 내면 5일이 더 주어져 12월 9일이 새 기한이 됩니다. 회사는 사유를 밝히지 않았고 로이터 질의에도 답하지 않았습니다. 재무책임자는 며칠 전 제출이 거의 끝났다고 말했던 상태입니다. 10-Q에는 실적 발표문에 없는 위험 요인과 내부통제 서술이 들어가고, 젠슨 황 최고경영자의 상원 증언과 하원 조사 확대가 반영될 수밖에 없습니다. 시장이 실제로 두려워하는 것은 지연이 아니라 과거 기간 수정 가능성입니다. <strong>엔비디아는 7.81% 내린 138.81달러</strong>로 마감했고, 장중 136.51달러까지 밀렸습니다. 거래량은 3억 2,900만 주로 30일 평균을 크게 웃돌았고, 하루에 시가총액 2,500억 달러 이상이 사라졌습니다.

매크로는 반대 방향에서 시장을 흔들었습니다. 11월 비농업 고용은 <strong>6,000명 감소</strong>했습니다. 다우존스 컨센서스 8만 6,000명 증가, FX스트리트 9만 명 증가를 크게 밑돈 숫자입니다. 9월은 5만 7,000명, 10월은 2만 1,000명 하향 수정돼 두 달 합계가 7만 8,000명 줄었고, 3개월 평균은 4만 7,000명으로 절반 아래로 내려왔습니다. 실업률은 <strong>4.0%</strong>로 0.1%포인트 내렸지만 노동참가율이 61.8%로 떨어지며 노동력이 17만 8,000명 줄어든 결과였습니다. 시간당 평균임금은 전월 0.2%, 전년 대비 3.0%로 예상을 밑돌았습니다. 네이비페더럴의 헤더 롱 수석이코노미스트는 "충격적인 보고서"라며 최근 몇 달의 고용이 훨씬 약해 보인다고 말했습니다. 채권은 이 숫자에 바로 반응했습니다. <strong>10년물 5.02%(-6bp), 2년물 4.80%(-5bp), 30년물 5.37%(-4bp)</strong>입니다. 연준워치는 12월 9일 25bp 인상을 94%로 반영하면서 50bp 확률을 6%로 낮췄고, 2027년까지의 누적 인상 기대는 90.5bp에서 81.5bp로 줄었습니다. 기준금리는 3.75~4.00%입니다.

여기서 시장이 읽은 결론은 '인상 중단'이 아니라 '인상 속도의 축소'였습니다. 골드만삭스자산운용의 린지 로스너는 "노동 지표는 다소 실망스러웠지만 시장은 견조하고, 목표 위의 물가와 강한 성장을 감안하면 연준에 선택지가 많지 않다"며 "다음 주 인상에 이어 1월이나 3월에 한 번 더"를 예상했습니다. 실제로 금리 인하 기대가 아니라 인상 횟수 기대가 줄어든 것이 이날 채권 랠리의 성격입니다. 10년물이 5%를 살짝 웃도는 수준에서 6bp 내린 것으로는 주식의 배수를 되돌리기에 부족했습니다. 12월 10일 소비자물가지수가 다음 확인이고, 같은 주 화요일 10년물과 목요일 30년물 입찰이 금리의 하단을 시험합니다.

숨은 자리는 따로 있었습니다. 위험을 줄이려는 자금이 기술에서 필수소비재로, 그리고 실적이 확인된 개별 종목으로 이동했습니다. ULTA뷰티가 3분기 주당순이익 5.90달러, 매출 30억 8,000만 달러로 예상을 넘고 연간 가이던스를 올리며 <strong>5.92%</strong> 올랐습니다. 크로거 4%, 맥코믹 3%, 필수소비재 ETF(XLP) 1%대 상승입니다. 포티넷 <strong>8.30%</strong>, 아카마이 7.27%로 사이버보안 강세도 이어졌습니다. 더트레이드데스크는 유튜브가 외부 업체를 통한 광고 판매를 검토한다는 보도로 6% 올랐습니다. 반대로 코히런트 9.48%, 모놀리식파워 8.08%, 인텔 6.8%가 빠졌고, GE버노바는 가스터빈 공급과잉 전망에 투자의견이 내려가 4%대 하락했습니다. 프리덤홀딩스는 미국 증권거래위원회의 사기 혐의 제소로 25% 폭락했습니다. 변동성지수(VIX)는 <strong>21.72</strong>로 17.66% 올라 20선을 넘었습니다.

암호자산은 사흘째 같은 재료에 맞고 있습니다. 비트코인은 <strong>8.67% 내린 4만 8,183달러</strong>로 마감했습니다. 장중 4만 7,468달러까지 밀려 2024년 8월 이후 가장 낮았고, 시가총액은 9,700억 달러로 1조 달러 아래로 내려왔습니다. 이틀 누적 낙폭은 19%입니다. 12월 2일 국가안보국의 양자내성암호 전환 권고와 아마존·앤스로픽·애플·클라우드플레어·구글·마이크로소프트·오픈AI·오라클 8개사의 공동성명이 촉매였고, 글래스노드에 따르면 전날 하루 실현 손실 40억 달러로 역대 최대 '항복'이 나왔습니다. 스트래티지 9.2%, 코인베이스 6.2%, 서클 2.0%가 함께 밀렸습니다. 같은 성명이 사이버보안에는 매수 재료, 암호자산에는 매도 재료로 작동하는 구도가 굳어지고 있습니다.

달러와 원자재는 조용했습니다. 달러인덱스는 장중 상승을 반납하고 0.1% 안쪽으로 내렸습니다. 금은 온스당 <strong>3,786달러</strong>로 1.4% 올랐고, 은도 강세를 이어갔습니다. 원유는 밀렸습니다. 서부텍사스중질유(WTI)는 배럴당 <strong>83.17달러</strong>로 1.4% 내렸고 브렌트유는 91달러 안팎이었습니다. 경기 둔화 우려가 원유 수요 전망을 눌렀고, 에너지 업종은 0.13%로 거의 제자리였습니다. 안전자산으로는 국채와 금이, 위험자산에서는 AI가 팔리고 헬스케어와 필수소비재가 사들여진, 전형적인 방어적 로테이션입니다.

한국장은 뉴욕보다 먼저, 더 세게 무너졌습니다. <strong>코스피는 5.01%(276.72포인트) 내린 5,241.55</strong>로 마감했습니다. 1.83% 오른 5,619.51로 출발해 장중 5,682.55(+2.98%)까지 갔다가 오후에 방향을 뒤집었고, 코스피와 코스닥 양쪽에 매도 사이드카가 발동됐습니다. 외국인은 9,330억원을 순매도해 5거래일 연속 순매수를 끝냈습니다. 장 초 4,541억원 순매수에서 마감까지 1조 3,871억원이 뒤집힌 것입니다. 개인도 4,326억원을 팔았고 기관이 4,587억원(연기금 2,570억원)을 받아냈지만 역부족이었습니다. <strong>코스닥은 5.92% 내린 711.39</strong>입니다. 다만 코스피200 선물에서는 외국인이 1조 5,640억원 매수 우위여서, 현물 매도가 전면 철수인지 포지션 조정인지는 더 지켜봐야 합니다. 원·달러 환율은 1.4원 오른 <strong>1,322.7원</strong>에 마감했습니다. 장 초 1,316원대까지 내렸다가 오후 외국인 매도 전환과 함께 되돌아섰습니다.

마지막으로 이 시장의 가격표를 확인해 둡니다. S&P 500은 사상 최고에서 6.67% 내려왔고, 이번 주 상승분을 모두 반납했습니다. 10년물이 5.02%인 상태에서 12월 인상이 94% 반영돼 있고, 12월 9일에는 브로드컴 실적과 연준 결정이 같은 날 겹칩니다. 오늘의 하락은 실적이 나빠서가 아니라 실적의 전제가 흔들려서 나온 것입니다. 그래서 다음 주에 확인할 것은 지수 레벨이 아니라 개별 숫자입니다. 브로드컴의 4분기 AI 매출, 오라클의 수주잔고와 자금 조달, 엔비디아의 10-Q, 그리고 11월 소비자물가지수입니다.

## US Markets 항목별 리포트

### NVDA · 엔비디아

<strong>138.81달러(-7.81%)</strong>. 140.05달러에서 출발해 장중 141.18달러까지 올랐다가 136.51달러까지 밀렸습니다. 거래량은 3억 2,900만 주로 이날 미국 시장에서 가장 많았습니다. 하루에 시가총액 2,500억 달러 이상이 사라졌고, 시가총액은 3조 3,500억 달러로 내려왔습니다. 두 가지가 겹쳤습니다. 세마포의 10-Q 지연 보도와 오픈AI 매출 미달입니다. 10-Q는 법정 기한인 12월 4일 정오까지 EDGAR에 오르지 않았고, 12b-25를 내면 12월 9일이 새 기한이 됩니다. 회사는 사유를 밝히지 않았습니다. 11월 17일 실적에서 제시한 4분기 가이던스는 중국 데이터센터 매출 0으로 만든 숫자이고 매출총이익률은 71~72%입니다. 11월 20일 125.53달러 저점에서 20%가량 되돌린 자리에서 하루 만에 8%를 반납했습니다.

### MSFT · 마이크로소프트

<strong>450.00달러(-3.66%)</strong>. 457.95달러에서 출발해 446.13달러까지 내렸습니다. 지수에서 14.8포인트를 깎았습니다. 회사 고유 재료는 없었고, AI 설비투자 회수에 대한 의문이 대형 기술주 전반의 배수를 눌렀습니다. 마이크로소프트는 오픈AI에 대한 지분과 애저 계약을 통해 이번 논란의 한가운데에 있으면서도, 오라클처럼 계약 이행 의무가 한 고객에 집중된 구조는 아닙니다. 그래도 AI 매출이 실제로 언제 현금이 되는지에 대한 질문은 피할 수 없습니다. 다음 확인은 1월 말로 예정된 회계 2분기 실적입니다.

### AAPL · 애플

<strong>345.87달러(-0.28%)</strong>. 장중 350.92달러까지 올랐다가 345.60달러까지 내렸고, 거래량은 1,810만 주였습니다. AI 설비투자 논쟁에서 가장 멀리 서 있는 종목답게 이날 매도장에서 방어했습니다. 이번 주 암호화 전환 공동성명에는 서명했지만 주가 재료는 아니었습니다. 연말 판매와 메모리 조달 비용이 4분기 하드웨어 마진에 어떻게 반영되는지가 다음 확인입니다.

### GOOGL · 알파벳

<strong>285.39달러(-2.17%)</strong>. 289.53달러에서 출발해 장중 294.42달러까지 올랐다가 283.34달러까지 밀렸습니다. 거래량은 2,844만 주였습니다. 장 초 상승은 전날 반도체 랠리의 잔상이었고, 오후에는 AI 심리 위축과 TPU 논쟁이 되살아나며 상승분을 모두 반납했습니다. 오픈AI 매출 미달은 구글에게는 직접적 타격이 아니라, 자체 모델과 TPU를 가진 쪽이 상대적으로 덜 노출된 종목이라는 평가로 이어졌습니다. 12월 9일 브로드컴 실적에서 TPU 발주 관련 언급이 나오면 이 종목의 상대 위치가 다시 계산됩니다.

### META · 메타플랫폼스

<strong>625.70달러(-0.29%)</strong>. 631.17달러에서 출발해 장중 651.29달러까지 올랐다가 625.72달러로 마감했습니다. 거래량은 951만 주였습니다. 장중 4% 가까이 올랐던 것이 마감에서 모두 사라진, 이날 시장 심리를 가장 잘 보여준 차트입니다. 자체 칩(MTIA)과 외부 임대를 병행하는 구조는 브로드컴의 12월 9일 실적에서 숫자로 확인됩니다. 광고 매출 자체는 AI 자본지출 논쟁과 거리가 있습니다.

### AMZN · 아마존

<strong>254.52달러(-1.65%)</strong>. 255.93달러에서 출발해 252.33달러까지 내렸습니다. 거래량은 3,690만 주였습니다. AWS의 AI 수요는 유지되고 있지만, 이날은 경기 둔화 우려와 소비재 약세가 함께 작용했습니다. 임대용 AI 컴퓨팅을 파는 사업 구조상 오픈AI 같은 단일 고객 의존도가 낮다는 점이 오라클과의 차이입니다. 다음 확인은 연말 소비 지표와 12월 9일 브로드컴 실적입니다.

### TSLA · 테슬라

<strong>410.65달러(-3.32%)</strong>. 거래량은 2,923만 주였습니다. 전날 주주총회에서 일론 머스크 최고경영자가 사이버캡 운영의 현실적 어려움을 언급한 것이 성장주 매도와 겹쳤습니다. 자동차 사업의 실적보다 지배구조와 자율주행 일정이 가격을 정하는 국면이 이어지고 있습니다. 4분기 인도량 발표가 다음 숫자입니다.

### AVGO · 브로드컴

<strong>317.18달러(-7.82%)</strong>. 328.03달러에서 출발해 312.80달러까지 밀렸습니다. 거래량은 2,696만 주였습니다. 지수에서 14.9포인트를 깎았습니다. 11월 20일 TPU 8i 발주 축소 보도로 급락한 뒤 12월 1일 5.4% 반등하며 되찾았던 것을 하루에 대부분 돌려줬습니다. 12월 9일 회계연도 4분기 실적에서 4분기 AI 매출 가이던스 217억 달러와 2027회계연도 1,150억 달러 전망을 그대로 제시하는지가 기준입니다. 오픈AI가 주요 고객 중 하나라는 점에서 이번 보도의 직접 영향권에 있습니다.

### AMD · 어드밴스드 마이크로 디바이시스

<strong>451.14달러(-8.01%)</strong>. 거래량은 3,386만 주였습니다. 지수에서 7.4포인트를 깎았습니다. 12월 1일 UBS 콘퍼런스에서 재확인한 2027년 매출 성장률 80% 이상 전망은 그대로지만, 이날은 전망이 아니라 AI 거래 전체의 되돌림에 맞았습니다. 4분기 매출 가이던스는 약 170억 달러(±3%)이고 실적 발표는 2027년 2월입니다. 직전 분기 데이터센터 매출은 85억 달러로 97% 늘었습니다. 11월 19일 공매도 보고서 이후 회복분의 절반가량을 반납한 자리입니다.

### MU · 마이크론

<strong>727.08달러(-4.47%)</strong>. 거래량은 3,452만 주였습니다. 반도체지수가 6.40% 빠지는 동안 4.47%로 선방했습니다. 2027년 고대역폭메모리(HBM) 생산능력의 75%가 고정가·구속력 있는 계약으로 팔렸고, 2027~2028년 공급이 2026년보다 타이트하다는 회사 설명은 수요 둔화 우려와 별개로 유효합니다. 12월 17일 회계연도 1분기 실적에서 615억 달러 가이던스를 채우는지가 다음 기준입니다. 352억 달러 자사주 매입은 12월 9일부터 시작됩니다.

### TSM · TSMC

<strong>358.41달러(-4.69%)</strong>. 360.42달러에서 출발해 356.34달러까지 내렸고, 거래량은 1,316만 주였습니다. 파운드리 수주 자체에 대한 뉴스는 없었고, 반도체지수 급락에 동반했습니다. 11월 20일부터 발효된 대중 수출 규칙으로 중국 고객향 일부 출하를 멈추고 허가를 신청했다는 보도가 있었고, 중국 고객은 3분기 매출의 5% 수준입니다. AI 칩 발주가 실제로 줄었다는 확인은 아직 없습니다.

### ORCL · 오라클

<strong>97.52달러(-9.44%)</strong>. 101.48달러에서 출발해 장중 96.66달러까지 밀려 52주 최저를 새로 썼습니다. 거래량은 5,582만 주로 65일 평균 3,488만 주의 1.6배였습니다. 올해 들어 50% 하락으로 2001년(-52.5%) 이후 가장 나쁜 해가 유력해졌고, 시가총액은 3,050억 달러로 줄었습니다. 오픈AI가 오라클의 주요 컴퓨팅 인프라 제공자라는 점이 이번 보도의 직격탄이 됐습니다. 5년 CDS는 384.87bp로 사상 최고, 2031년물 금리는 8.47%로 최고치입니다. S&P 신용등급은 BBB-입니다. 11월 말 회사는 오픈AI 인프라 계약이 전액 자금 조달됐다고 밝혔지만, 시장은 계약 상대방의 매출이 멈춘 상태에서의 이행 능력을 다시 계산하고 있습니다. 12월 14일 회계 2분기 실적이 다음 관문입니다. 이 종목은 이번 호 스포트라이트에서 따로 다뤘습니다.

### 오늘의 특징주 — AI 인프라의 양쪽 끝, 그리고 방어주

같은 보도가 밸류체인을 정확히 갈랐습니다. <strong>오픈AI에 가까운 쪽이 무너졌습니다</strong>. 오라클 -9.44%, 코어위브 47.94달러(-12.23%), 아이렌 14.48달러(-11.17%), 네비우스 102달러 안팎(-11%)입니다. 델과 어플라이드디지털도 밀렸고, 코히런트 9.48%, 모놀리식파워 8.08%, 인텔 6.8%가 반도체 약세를 더했습니다. 반대로 <strong>경쟁사 앤스로픽은 126.00달러(+4.10%)</strong>로 상장 후 최고를 다시 썼고, 이번 주 31.8% 올랐습니다. 앤스로픽의 3분기 매출은 169억 6,000만 달러로 알려졌습니다.

방어 쪽에서는 실적과 방어 성격이 갈렸습니다. <strong>ULTA뷰티 5.92%</strong>, 크로거 4%대, 맥코믹 3%, JM스머커 2%가 필수소비재와 소비재 실적 기대를 반영했습니다. 헬스케어에서는 일라이릴리 2.34%, 존슨앤드존슨 1.48%, 애브비 1.27%, 머크 1.27%가 올랐습니다. <strong>포티넷 8.30%, 아카마이 7.27%</strong>로 암호화 전환 기대가 이어졌고, 센티널원은 장전 10.5% 상승에서 마감까지 상승분을 유지했습니다. 더트레이드데스크는 유튜브의 외부 광고 판매 검토 보도로 6% 올랐습니다. 반대편에서는 GE버노바가 가스터빈 공급과잉 전망에 4%대 하락했고, 프리덤홀딩스는 SEC 사기 제소로 25% 폭락했습니다. 테라울프는 앤스로픽 데이터센터용 50억 달러 고수익채 발행 보도로 5% 빠졌습니다. 스트래티지 9.2%, 코인베이스 6.2%는 비트코인 급락에 동반됐습니다.

## 앞으로 지켜볼 변수

<!-- 이 목록은 frontmatter의 watchItems에서 카드로 렌더링됩니다. -->

## 출처

- [Yahoo Finance — Stock market today: Dow, S&P 500, Nasdaq sink as AI sell-off deepens, bitcoin falls below $50K](https://finance.yahoo.com/markets/live/stock-market-today-friday-december-4-dow-sp-500-nasdaq-openai-november-jobs-report-140951828.html)
- [AP — Sharp drops for Nvidia and other AI stocks wipe out Wall Street's gain for the week](https://apnews.com/article/stocks-markets-bitcoin-rates-oil-241e864d287230b0b68d809d508db46d)
- [AP — How major US stock indexes fared Friday 12/4/2026](https://apnews.com/article/stocks-dow-nasdaq-wall-street-3bc4ddd96bd53fd0f3b81dafae86ad06)
- [Reuters (StreetInsider) — Wall Street records sharp drop as Nvidia sparks fresh AI worries](https://www.streetinsider.com/Market+Check/Wall+Street+records+sharp+drop+as+Nvidia+sparks+fresh+AI+worries/27436790.html)
- [Reuters (Investing.com) — Nvidia likely to delay its quarterly financial report, Semafor reports](https://www.investing.com/news/stock-market-news/nvidia-likely-to-delay-its-quarterly-financial-report-semafor-reports-5067539)
- [Trend & Ticker — Nvidia 10-Q delay leaves report off EDGAR on deadline day](https://trendandticker.com/news/markets/semiconductors/2026-12-04/nvidia-nvda-10-q-deadline-filing-delay-report)
- [CNBC — Jobs report November 2026: Payrolls drop 6,000, unemployment 4%](https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html)
- [CNBC — 10-year Treasury yield slides after unexpected November decline in jobs](https://www.cnbc.com/2026/12/04/treasury-yields-bonds-fed.html)
- [CNBC — Stocks making the biggest moves Friday: Ulta, CoreWeave, Oracle, Nvidia & more](https://www.cnbc.com/2026/12/04/stocks-moving-the-most-today-live-updates.html)
- [CNBC — Bitcoin drops below $50,000 for the first time in 2 years on fears AI will crack its encryption](https://www.cnbc.com/2026/12/04/bitcoin-price-today-quantum-fears.html)
- [Bloomberg (swissinfo) — Stocks Slide on Tech Worries, Weak Payrolls Data: Markets Wrap](https://www.swissinfo.ch/eng/stocks-slide%2C-treasuries-climb-on-weak-jobs-data%3A-markets-wrap/92485213)
- [stockanalysis.com — Oracle falls 9.5% and has now lost half its value this year](https://stockanalysis.com/news/oracle-worst-year-since-2001-debt-costs-record/)
- [Reuters (Investing.com) — Oracle's five-year CDS widens to new peak, bond yield hits record high](https://www.investing.com/news/stock-market-news/oracles-fiveyear-cds-widens-to-new-peak-bond-yield-hits-record-high-5067707)
- [Yahoo Finance — Oracle Sinks 7% as OpenAI's Revenue Stalls at $50 Billion](https://finance.yahoo.com/markets/stocks/articles/oracle-sinks-7-openai-revenue-145511918.html)
- [MarketWatch — Oracle shares sink toward their worst year since 2001 as debt fears mount](https://www.marketwatch.com/story/oracle-shares-sink-toward-their-worst-year-since-2001-as-debt-fears-mount-caa58e20)
- [Yahoo Finance — PHLX Semiconductor (^SOX) historical data](https://finance.yahoo.com/quote/%5ESOX/history/)
- [stockanalysis.com — NVIDIA (NVDA) stock price history](https://stockanalysis.com/stocks/nvda/history/)
- [stockanalysis.com — Broadcom (AVGO) stock price](https://stockanalysis.com/stocks/avgo/)
- [stockanalysis.com — Oracle (ORCL) stock price & overview](https://stockanalysis.com/stocks/orcl/)
- [TickerTiles — S&P 500 sector heatmap, December 4, 2026](https://tickertiles.com/markets/heatmap/sectors/)
- [Investing.com — Investing.com's stocks of the week, December 4, 2026](https://finance.yahoo.com/markets/stocks/articles/investing-com-stocks-week-192910906.html)
- [연합뉴스 — [코스피] 276.72p(5.01%) 내린 5,241.55(장종료)](https://www.yna.co.kr/view/AKR20261204123700008)
- [Businesskorea — KOSPI Falls 5.01%, KOSDAQ Drops 5.92% on OpenAI Shock](https://www.businesskorea.co.kr/news/articleView.html?idxno=282981)
- [뉴스1 — 달러·원 환율, 장중 1310원대서 반등…1322.7원 마감](https://www.news1.kr/finance/market-exr/6376625)

*본 리포트는 정보 제공을 목적으로 작성됐으며, 특정 종목의 매매를 권유하거나 투자 판단을 대신하지 않습니다.*
