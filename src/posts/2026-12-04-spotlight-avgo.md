---
title: "US Markets 스포트라이트 · AVGO — AI 매출 3배, 그 숫자를 확인할 12월 9일"
date: 2026-12-04T06:50:00+09:00
channel: "us-markets"
navSection: "us-markets"
reportKind: "spotlight"
summary: "브로드컴은 12월 3일 1.09% 오른 344.08달러로 마감했습니다. 3분기 매출은 295억 9,000만 달러로 1년 전보다 86% 늘었고, AI 반도체 매출이 167억 달러로 221% 증가해 전체의 56%를 차지했습니다. 4분기 가이던스는 348억 달러, 그중 AI가 217억 달러입니다. 회사는 2027회계연도 AI 매출을 1,150억 달러, 2028회계연도를 2,300억 달러로 보고 있습니다. 문제는 이 숫자가 여섯 고객에 걸려 있다는 점입니다. 11월 20일 구글이 2027년 TPU 8i 발주를 약 20% 줄인다는 분석 보고서로 주가가 12.12% 급락했고, 이후 절반 이상을 되찾았습니다. 12월 9일 실적에서 4분기 AI 217억 달러와 2027년 1,150억 달러를 그대로 제시하는지가 다음 판단의 기준입니다. 매출총이익률은 78%에서 73%로 내려오는 중입니다."
tickers: ["AVGO", "GOOGL", "META", "AMZN", "MSFT", "NVDA", "AMD", "MU", "TSM"]
spotlight:
  snapshot:
    - { label: "종가", value: "344.08달러", note: "+1.09% · 52주 최고 495달러 대비 30.5% 아래", tone: "up" }
    - { label: "시가총액", value: "약 1조 6,400억 달러", note: "6월 고점 대비 29% 아래" }
    - { label: "3분기 매출", value: "295억 9,100만 달러", note: "+86% · 컨센서스 293억 6,000만", tone: "up" }
    - { label: "AI 반도체 매출", value: "167억 달러", note: "+221% · 전체의 56%", tone: "up" }
    - { label: "인프라 소프트웨어", value: "87억 5,000만 달러", note: "전체의 30%" }
    - { label: "매출총이익률", value: "75.0%", note: "4분기 가이드 약 73%", tone: "down" }
    - { label: "3분기 영업이익", value: "200억 9,500만 달러", note: "비GAAP · 이익률 67.9%" }
    - { label: "주당순이익", value: "3.32달러", note: "+96% · 비GAAP", tone: "up" }
    - { label: "4분기 가이던스", value: "348억 달러", note: "전년 대비 +93%" }
    - { label: "4분기 AI 매출 가이드", value: "217억 달러", note: "전년 대비 +236%", tone: "up" }
    - { label: "2027회계연도 AI 전망", value: "1,150억 달러", note: "2028회계연도 2,300억 달러" }
    - { label: "잉여현금흐름", value: "136억 7,000만 달러", note: "3분기 · 매출의 46%", tone: "up" }
    - { label: "주가수익비율", value: "35.3배", note: "최근 4개 분기 비GAAP EPS 9.76달러" }
    - { label: "분기 배당", value: "0.65달러", note: "연 2.60달러 · 수익률 0.8%" }
  charts:
    - title: "분기 매출"
      unit: "십억 달러"
      caption: "3분기 매출이 86% 늘었고, 4분기 가이던스는 93% 증가다. 증가율 자체가 한 분기 만에 다시 높아지는 구간이다. 다만 4분기에는 AI 비중이 62%까지 올라가면서 매출 구성이 더 무거워지고, 그만큼 마진은 낮아진다."
      rows:
        - { label: "FY25 4분기", sub: "2025년 11월", value: 18.02, digits: 2, note: "실적" }
        - { label: "FY26 1분기", sub: "2026년 2월", value: 19.31, digits: 2, note: "실적" }
        - { label: "FY26 2분기", sub: "2026년 5월", value: 22.19, digits: 2, note: "실적" }
        - { label: "FY26 3분기", sub: "2026년 8월", value: 29.59, digits: 2, note: "+86%", subject: true }
        - { label: "FY26 4분기", sub: "2026년 11월", value: 34.80, digits: 2, note: "가이던스" }
    - title: "AI 반도체 매출"
      unit: "십억 달러"
      caption: "1년 전 65억 달러에서 217억 달러로 3.3배가 되는 경로다. 3분기에 처음으로 매출의 절반을 넘었고, 4분기에는 62%가 된다. 증가율은 74%에서 236%까지 올라가지만, 이 숫자는 고객 여섯 곳의 발주 일정이 그대로 지켜진다는 가정 위에 서 있다."
      rows:
        - { label: "FY25 4분기", sub: "실적", value: 6.50, digits: 2, note: "+74%" }
        - { label: "FY26 1분기", sub: "실적", value: 8.40, digits: 2, note: "+106%" }
        - { label: "FY26 2분기", sub: "실적", value: 10.80, digits: 2, note: "+143%" }
        - { label: "FY26 3분기", sub: "실적", value: 16.70, digits: 2, note: "+221%", subject: true }
        - { label: "FY26 4분기", sub: "가이던스", value: 21.70, digits: 2, note: "+236%" }
    - title: "매출총이익률"
      unit: "%"
      caption: "1년 사이 4.9%포인트 내려왔습니다. 원인은 매출 구성입니다. 메모리를 많이 쓰는 맞춤형 가속기와 네트워킹이 늘어날수록 원가율이 올라가고, 소프트웨어 비중은 상대적으로 줄어듭니다. 4분기 73%가 저점인지, 메모리 가격이 내려오며 되돌아오는지가 이익의 방향을 정합니다."
      rows:
        - { label: "FY25 4분기", sub: "실적", value: 77.9, digits: 1, note: "비GAAP" }
        - { label: "FY26 1분기", sub: "실적", value: 77.0, digits: 1, note: "비GAAP" }
        - { label: "FY26 2분기", sub: "실적", value: 77.1, digits: 1, note: "비GAAP" }
        - { label: "FY26 3분기", sub: "실적", value: 75.0, digits: 1, note: "-2.1%p", subject: true }
        - { label: "FY26 4분기", sub: "가이던스", value: 73.0, digits: 1, note: "-2.0%p" }
    - title: "AI 반도체 매출 전망"
      unit: "십억 달러"
      caption: "회사가 직접 제시한 경로입니다. 2026회계연도 580억 달러에서 2027년 1,150억, 2028년 2,300억 달러로 두 해 연속 두 배씩입니다. 회사는 이 물량에 필요한 공급을 확보했다고 밝혔고, 같은 발표에서 2028회계연도 주당순이익 30달러 초과도 제시했습니다. 숫자가 커질수록 확인해야 할 고객 수는 여섯 그대로입니다."
      rows:
        - { label: "FY2025", sub: "실적", value: 20.0, digits: 1, note: "+65%" }
        - { label: "FY2026", sub: "전망", value: 58.0, digits: 1, note: "+186%" }
        - { label: "FY2027", sub: "전망", value: 115.0, digits: 1, note: "+98%", subject: true }
        - { label: "FY2028", sub: "전망", value: 230.0, digits: 1, note: "+100%" }
watchItems:
  - tag: "실적"
    tone: "next"
    title: "12월 9일 — 348억 달러와 217억 달러, 그리고 1,150억 달러의 반복"
    detail: "회계연도 4분기 실적은 12월 9일 장 마감 뒤 나옵니다. 회사 가이던스는 매출 348억 달러(전년 대비 +93%), AI 반도체 217억 달러(+236%), 반도체 전체 261억 달러(+136%), 인프라 소프트웨어 87억 달러(+24~25%), 매출총이익률 약 73%, 비GAAP 영업이익률 약 66%입니다. 시장 컨센서스는 매출 349억 달러 안팎입니다. 이 자리에서 봐야 할 것은 세 가지입니다. AI 매출이 217억 달러를 넘는지, 2027회계연도 1,150억 달러 전망을 그대로 두는지, 그리고 1월 마감 분기의 가이던스가 그 위에 놓이는지입니다. 전망을 낮추면 2028년 추정치가 먼저 잘리고, 같은 실적이라도 주가는 배수로 반응합니다."
    when: "12월 9일 장 마감 뒤"
  - tag: "고객"
    tone: "down"
    title: "구글 TPU 8i 20% 감축 보도 — 확인도 부인도 없는 상태로 실적을 맞는다"
    detail: "11월 20일 TF인터내셔널의 밍치궈는 산업 조사에서 구글이 2027년 브로드컴 설계 TPU 8i 출하 계획을 약 100만 개, 20%가량 줄이고 대신 미디어텍 설계 8t 비중을 늘릴 것으로 보인다고 밝혔습니다. 감축은 고가 모델인 8i 맥스에 집중됐고, 구글과 브로드컴 모두 공식 확인하지 않았습니다. 이 보고서로 주가는 하루에 12.12% 빠졌습니다. 12월 1일에는 증권가가 구글과의 협력이 2031년까지 이어지고 v10i 메로페 작업을 따낼 가능성이 있다는 전망을 내 주가가 5.4% 반등했습니다. 3분기 실적 발표에서 회사는 구글과의 장기 계약으로 매년 수백억 달러 규모 TPU를 공급한다고 밝혔습니다. 단위 점유율 하락이 매출 감소와 같지는 않다는 분석도 있습니다. 브로드컴의 칩당 콘텐츠에 메모리·네트워킹·패키징이 함께 들어가기 때문입니다."
    when: "12월 9일 실적 · 2027년 발주 확정"
  - tag: "마진"
    tone: "down"
    title: "매출총이익률 78%에서 73%로 — 성장의 값은 원가로 지불된다"
    detail: "1년 전 77.9%였던 매출총이익률은 3분기 75.0%, 4분기 가이드 약 73%로 내려옵니다. 매출이 93% 늘어나는 동안 이익률이 5%포인트 가까이 낮아지는 구조입니다. 원인은 구성입니다. 메모리를 많이 쓰는 맞춤형 가속기(XPU)와 네트워킹 장비가 매출의 대부분을 차지하고, 상대적으로 마진이 높은 소프트웨어 비중은 30%로 줄었습니다. 회사는 2028회계연도 주당순이익 30달러 초과를 목표로 제시했는데, 이 숫자는 매출 2,300억 달러와 마진 회복이 동시에 성립해야 나옵니다. 12월 9일 1월 분기 가이던스에서 마진이 73% 아래로 더 내려가는지가 첫 번째 확인입니다."
    when: "12월 9일 · 2027회계연도 가이던스"
  - tag: "재무"
    tone: "down"
    title: "여섯 고객, 그중 둘은 자금을 밖에서 조달한다"
    detail: "회사는 맞춤형 AI 칩 고객이 여섯 곳이고 그중 네 곳이 매우 크다고 밝혔습니다. 구글, 메타, 앤스로픽, 오픈AI가 이름이 알려진 네 곳이고 나머지 둘은 공개되지 않았습니다. 앤스로픽은 2027년 브로드컴의 최대 XPU 고객이 될 전망입니다. 2026년 1GW 아이언우드에 이어 2027년 5GW의 TPU 8i, 2028년 10GW가 예정돼 있습니다. 오픈AI는 2027년 1.3GW의 할라페뇨를 배치하고 2028년 5GW 이상을 계획합니다. 메타는 2027년 말까지 MTIA 3세대를 받습니다. 문제는 자금입니다. 회사는 외부 투자사와 함께 앤스로픽·오픈AI의 컴퓨팅 자금을 조달하는 구조를 만들었고, 6월에 앤스로픽용으로 350억 달러 1차 라운드를 마쳤습니다. 회사가 '제한적 잔존가치 보증'을 제공할 수 있다고 밝힌 대목은, 고객의 데이터센터가 늦게 문을 열면 회사가 설비 가치의 일부를 떠안는다는 뜻입니다."
    when: "분기마다 공시 · 고객사 자금 조달 일정"
  - tag: "경쟁"
    tone: "flat"
    title: "엔비디아의 범용 GPU와 미디어텍의 두 번째 공급자 사이"
    detail: "브로드컴의 판매 논리는 하나입니다. 특정 모델에 맞춰 함께 설계한 칩이 범용 GPU보다 같은 작업을 절반 비용으로 한다는 것입니다. 회사는 오픈AI의 할라페뇨가 추론에서 그레이스 블랙웰 울트라를 앞서고 베라 루빈과 비슷하다고 설명합니다. 반대편에는 엔비디아의 랙 단위 통합과 CUDA 생태계가 있고, 2027년 베라 루빈 램프가 예정돼 있습니다. 고객 안에도 경쟁이 있습니다. 구글은 미디어텍을 두 번째 TPU 공급자로 키우고 있고, 메타와 오픈AI는 자체 설계를 브로드컴과 함께 합니다. 브로드컴의 방어는 설계 자산(SerDes, 칩 간 연결, HBM·SRAM 통합, 첨단 패키징)과 설계에서 양산까지 리스핀 없이 가장 빠르게 간다는 실적입니다. 이 방어가 유효한지는 12월 9일과 2027년 물량에서 숫자로 확인됩니다."
    when: "12월 9일 · 2027년 TPU·MTIA 램프"
  - tag: "금리"
    tone: "down"
    title: "35.3배 — 금리 5.08% 위에서 다시 계산되는 배수"
    detail: "최근 4개 분기 비GAAP 주당순이익 9.76달러로 계산하면 주가수익비율은 35.3배입니다. 6월 고점 대비 29%, 52주 최고 495달러 대비 30.5% 내려온 자리입니다. 이 배수는 금리의 함수입니다. 10년물이 5.08%이고 12월 8~9일 회의의 25bp 인상이 거의 확정된 상태에서, 같은 이익도 금리가 오르면 낮은 값을 받습니다. 11월에 여러 증권사가 실적 전망은 유지한 채 적용 배수만 낮춰 목표치를 내린 것도 이 구조 때문입니다. 12월 9일은 실적과 연준 회의가 같은 날 겹칩니다. 회사 숫자가 좋아도 금리 결정이 배수를 누르면 주가는 따로 갈 수 있습니다."
    when: "12월 9일 실적 · 같은 날 FOMC"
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

## 기업 개요와 밸류체인에서의 자리

브로드컴은 칩을 파는 회사이면서, 동시에 고객의 모델에 맞춰 칩을 함께 설계하는 회사입니다. 사업은 두 덩어리입니다. 반도체 솔루션은 맞춤형 AI 가속기(XPU)와 AI 네트워킹, 그리고 와이파이·광대역 같은 통상 반도체로 구성되고, 인프라 소프트웨어는 VM웨어 클라우드 파운데이션을 축으로 합니다. 2025회계연도 매출 638억 8,700만 달러 가운데 반도체가 368억 5,800만 달러, 소프트웨어가 270억 2,900만 달러였습니다. 그 구조가 1년 만에 뒤집혔습니다. 2026회계연도 3분기에는 반도체가 208억 달러로 전체의 70%가 됐고, 그 안에서 AI 반도체만 167억 달러로 회사 전체 매출의 56%를 차지했습니다.

밸류체인에서 이 회사의 자리는 엔비디아와 다릅니다. 엔비디아는 표준화된 GPU와 랙을 가능한 많은 고객에게 파는 회사이고, 브로드컴은 소수의 초대형 고객과 함께 그 고객의 모델에 맞는 칩을 설계해 넘기는 회사입니다. 위로는 TSMC의 파운드리와 첨단 패키징, SK하이닉스·삼성전자·마이크론의 고대역폭메모리(HBM)가 있습니다. 아래로는 구글, 메타, 앤스로픽, 오픈AI로 대표되는 여섯 고객이 있습니다. 이 구조에서 브로드컴이 버는 것은 칩 한 개의 마진이 아니라 칩과 네트워킹, 패키징, 메모리를 묶은 랙 단위 콘텐츠입니다. 그래서 단위 점유율이 줄어도 매출이 줄지 않을 수 있고, 반대로 고객의 데이터센터 일정이 밀리면 재고와 약정이 회사에 남습니다.

제품은 고객 이름으로 불립니다. 구글에는 TPU를 공급합니다. 3분기에 아이언우드(TPU v7)를 구글과 앤스로픽에 대량 출하했고, 추론에 맞춰 메모리와 대역폭을 늘린 차세대 TPU v8i는 미디어텍의 v8t보다 먼저 양산 출하를 시작했습니다. 오픈AI에는 첫 자체 가속기 할라페뇨를 보냈고, 메타에는 추론·추천에 맞춘 MTIA를 2027년 말까지 3세대 공급합니다. 네트워킹 쪽에서는 톰호크 6 스위치와 DSP, 광부품이 함께 팔립니다. 회사가 "칩을 함께 설계하면 어떤 GPU도 앞선다"고 말하는 근거는 이 조합입니다.

## 실적과 숫자

2026회계연도 3분기(8월 2일 마감) 매출은 <strong>295억 9,100만 달러</strong>로 1년 전보다 86%, 전분기보다 33% 늘었습니다. 컨센서스 293억 6,000만 달러를 넘었습니다. 반도체가 <strong>208억 달러</strong>로 127% 늘어 전체의 70%를 차지했고, 그 안의 AI 반도체가 <strong>167억 달러</strong>로 221% 증가했습니다. AI 매출 비중은 2분기 49%에서 56%로 올라섰습니다. 인프라 소프트웨어는 87억 5,000만 달러로 전체의 30%였습니다. 맞춤형 가속기 출하는 1년 전보다 3.5배 이상 늘어 AI 매출의 73%를 차지했고, 여섯 고객에서 나온 AI 매출은 3배 이상으로 늘었습니다.

이익은 매출보다 빠르게 늘었지만 마진은 내려왔습니다. 비GAAP 영업이익은 <strong>200억 9,500만 달러</strong>로 영업이익률 67.9%, GAAP 영업이익은 159억 5,500만 달러였습니다. 비GAAP 순이익 163억 7,200만 달러, GAAP 순이익 130억 8,800만 달러입니다. 주당순이익은 GAAP 2.68달러, 비GAAP <strong>3.32달러</strong>로 1년 전보다 96% 늘었습니다. 매출총이익률은 75.0%로 전분기 77.1%에서 2.1%포인트 내렸습니다. 메모리를 많이 쓰는 맞춤형 칩과 네트워킹 비중이 커진 결과입니다. 잉여현금흐름은 <strong>136억 6,500만 달러</strong>로 매출의 46%, 분기 말 현금은 240억 달러였습니다.

4분기 가이던스는 <strong>매출 348억 달러</strong>(전년 대비 +93%)입니다. 반도체 261억 달러(+136%), 그중 AI가 <strong>217억 달러</strong>(+236%), 비AI 반도체 43억 달러, 인프라 소프트웨어 87억 달러(+24~25%)입니다. 매출총이익률은 약 73%, 비GAAP 영업이익률은 약 66%, 설비투자는 14억 달러, 비GAAP 세율 16%, 주식수 49억 4,000만 주를 가정했습니다. 같은 발표에서 회사는 2026회계연도 AI 매출 전망을 560억 달러에서 <strong>580억 달러</strong>로 올리고, 2027회계연도 <strong>1,150억 달러</strong>, 2028회계연도 <strong>2,300억 달러</strong>라는 경로를 제시했습니다. 2028회계연도 주당순이익 30달러 초과도 목표로 내걸었습니다.

현금은 주주에게 돌아갑니다. 분기 배당은 주당 0.65달러로 연 2.60달러, 지금 주가로 수익률은 0.8%입니다. 2025회계연도 잉여현금흐름은 269억 달러였고, 회사는 이를 근거로 배당을 10% 올렸습니다. 344.08달러에 최근 4개 분기 비GAAP 주당순이익 9.76달러를 대면 주가수익비율은 <strong>35.3배</strong>입니다. 6월 고점 대비 29%, 52주 최고 495달러 대비 30.5% 내려온 자리입니다.

## 간밤의 움직임과 경쟁 구도

12월 3일 주가는 <strong>344.08달러(+1.09%)</strong>로 마감했습니다. 343.57달러에서 출발해 장중 345.67달러까지 갔다가 337.81달러까지 밀린 뒤 다시 올라섰고, 거래량은 1,552만 주였습니다. 이 자리는 11월 20일의 급락을 되돌리는 과정의 연장입니다. 그날 밍치궈는 산업 조사에서 구글이 2027년 브로드컴 설계 TPU 8i 출하 계획을 약 100만 개, 20%가량 줄이고 대신 미디어텍 설계 8t를 늘릴 것으로 보인다며, 감축이 고가 모델인 8i 맥스에 집중됐다고 밝혔습니다. 같은 날 반도체지수가 8% 빠지는 가운데 브로드컴은 <strong>12.12% 하락한 304.65달러</strong>로 마감했습니다. 구글과 브로드컴 모두 확인하지 않았습니다.

반등은 열흘 뒤에 왔습니다. 12월 1일 증권가가 구글과 브로드컴의 협력이 2031년까지 이어지고 차세대 v10i 메로페 작업을 따낼 가능성이 있다는 전망을 내자 주가는 5.4% 올랐습니다. 12월 2일에는 모건스탠리가 반도체 최선호주를 엔비디아에서 브로드컴으로 바꿨다는 보도가 나왔고, 주가는 보합이었습니다. 12월 3일 1.09%를 더했습니다. 11월 20일 종가에서 13%가량 되돌린 셈입니다.

경쟁 구도는 층마다 다릅니다. 학습과 범용 추론의 표준은 여전히 엔비디아의 GPU이고, 2027년 베라 루빈 램프가 예정돼 있습니다. 브로드컴이 파는 것은 그 표준의 대체재가 아니라 보완재에 가깝습니다. 고객이 자기 모델에 맞춰 설계한 칩을 대량으로 돌리면 같은 작업을 절반 비용에 할 수 있다는 것이 회사의 주장이고, 오픈AI의 할라페뇨가 추론에서 그레이스 블랙웰 울트라를 앞서고 베라 루빈과 비슷하다는 설명이 그 근거입니다. 동시에 고객 안에도 두 번째 공급자가 생기고 있습니다. 구글은 미디어텍을 TPU 8t 공급자로 키우고 있고, 브로드컴은 v8i를 v8t보다 먼저 양산해 설계·양산 속도로 맞서고 있습니다.

고객 구도는 2027년에 한 번 더 바뀝니다. 회사는 앤스로픽이 2027년 최대 XPU 고객이 된다고 밝혔습니다. 2026년 1GW의 아이언우드에 이어 2027년 5GW의 TPU 8i, 2028년 10GW가 예정돼 있습니다. 오픈AI는 2027년 1.3GW의 할라페뇨를 배치하고 2028년 5GW 이상을 계획하며, 같은 시점에 두 번째 고객이 됩니다. 메타는 2027년 말까지 MTIA 3세대를 받고 2028년까지 3GW를 배치합니다. 구글은 여러 해에 걸쳐 매년 수백억 달러 규모의 TPU를 받는 장기 계약을 맺었습니다. 여섯 고객 가운데 넷이 이렇게 큰 물량을 예약한 구조입니다.

## 체크포인트와 리스크

첫 번째 관문은 12월 9일 장 마감 뒤 나오는 회계연도 4분기 실적입니다. 회사 가이던스는 매출 348억 달러, AI 217억 달러입니다. 시장 컨센서스는 매출 349억 달러 안팎입니다. 이 자리에서 AI 매출이 가이던스를 넘는지, 2027회계연도 1,150억 달러 전망을 그대로 두는지, 1월 마감 분기 가이던스가 그 위에 놓이는지를 봐야 합니다. 전망을 낮추면 2028년 추정치가 먼저 조정되고, 같은 이익에도 주가는 배수로 반응합니다.

두 번째는 고객 집중입니다. AI 매출의 대부분이 여섯 고객에서 나오고, 그중 넷이 물량의 대부분을 차지합니다. 구글의 TPU 8i 발주 축소 보도는 확인도 부인도 되지 않은 채 실적을 맞이합니다. 다만 단위 점유율과 매출은 다를 수 있습니다. 브로드컴의 칩당 콘텐츠에는 메모리와 네트워킹, 패키징이 함께 들어가고, 구글의 전체 TPU 물량 자체가 늘고 있기 때문입니다. 확인할 숫자는 1월 분기 AI 매출 가이던스와 2027년 물량의 방향입니다.

세 번째는 마진입니다. 매출총이익률이 1년 사이 78%에서 73%로 내려왔습니다. 매출이 93% 늘어나는 동안 이익률이 5%포인트 낮아지는 구조이고, 원인은 메모리를 많이 쓰는 맞춤형 칩의 비중입니다. 회사가 제시한 2028회계연도 주당순이익 30달러 초과는 매출 2,300억 달러와 마진 회복이 동시에 성립해야 나오는 숫자입니다. HBM 가격이 내려오며 원가가 잡히는지, 램프 초기 비용이 언제 끝나는지가 여기에 걸려 있습니다.

네 번째는 자금 구조입니다. 회사는 외부 투자사와 함께 앤스로픽과 오픈AI의 컴퓨팅 자금을 조달하는 플랫폼을 만들었고, 6월에 앤스로픽용 350억 달러 1차 라운드를 마쳤습니다. 회사가 밝힌 '제한적 잔존가치 보증'은 고객이 설비를 제때 가동하지 못할 때 회사가 가치의 일부를 떠안는다는 뜻입니다. 회사 스스로도 고객이 30GW를 2027~2028년 안에 모두 가동한다고 가정하지 않는다고 말했습니다. 매출은 확정됐는데 현금은 나중에 들어오는 구조에서, 이 보증의 크기가 다음 사이클의 변수입니다.

다섯 번째는 경쟁입니다. 엔비디아의 범용 GPU, 미디어텍의 두 번째 공급자 역할, 고객의 자체 설계 확대가 각각 다른 층에서 브로드컴의 몫을 누릅니다. 브로드컴의 방어는 설계 자산과 양산 속도, 그리고 여섯 고객과의 다년 계약입니다. 이 방어가 유효한지는 12월 9일과 2027년 TPU·MTIA 램프에서 숫자로 확인됩니다.

마지막은 금리와 배수입니다. 35.3배는 10년물 5.08%와 12월 인상이 거의 확정된 상태에서 계산된 값입니다. 12월 9일은 실적과 연준 회의가 같은 날 겹칩니다. 회사 숫자가 좋아도 금리 결정이 배수를 누르면 주가는 따로 갈 수 있고, 반대로 금리가 내려오면 같은 실적이 더 비싸집니다. 6월 고점에서 30% 가까이 내려온 주가가 이 두 변수 사이에서 어디에 서는지가 12월의 마지막 확인 사항입니다.

## 출처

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

*본 리포트는 정보 제공을 목적으로 작성됐으며, 특정 종목의 매매를 권유하거나 투자 판단을 대신하지 않습니다.*
