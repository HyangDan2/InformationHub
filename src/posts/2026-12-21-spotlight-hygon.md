---
title: "China AI 스포트라이트 · 하이광 — 심산 4호 공개: FP16 1.6P·HBM3E 288GB·3,000W, 아직 샘플 단계"
date: 2026-12-21T20:00:00+09:00
reportKind: "spotlight"
summary: "하이광이 12월 15일 심산 4호를 공개했습니다. FP16 1.6 PFLOPS, FP8 3.15 PFLOPS, HBM3E 288GB·7.2TB/s에 TDP는 3,000W입니다. 다만 아직 고객 샘플 단계로 규모 매출이 없고, 주가는 발표일 -2.07%, 21일 -3.95%로 189.22위안에 마감했습니다."
tickers: ["688041"]
spotlight:
  snapshot:
    - { label: "종가", value: "189.22위안", note: "-3.95% · 시초 195.70 → 고가 197.99 → 저가 189.06", tone: "down" }
    - { label: "심산 4호 FP16", value: "1.6 PFLOPS", note: "FP8 3.15 PFLOPS · 심산 3호의 4.57배·4.44배 · MXFP4·NVFP4 추가" }
    - { label: "HBM3E", value: "288GB · 7.2TB/s", note: "8단 HBM3E · 용량 2배·대역폭 3배 · 연산 4칩렛+I/O 4칩렛" }
    - { label: "TDP", value: "3,000W", note: "심산 3호 800W · B300 HGX 1,100W · 다이아몬드 방열" }
    - { label: "초노드 192카드", value: "FP4 1.2 EFLOPS", note: "통일 주소 메모리 55.3TB · 집계 대역폭 1.38PB/s" }
    - { label: "1~3Q26 매출", value: "149.55억 위안", note: "+57.58% YoY · 순이익 28.47억(+45.12%) · 3Q 매출총이익률 58.73%" }
    - { label: "9M26 영업현금흐름", value: "-24.43억 위안", note: "재고 89.21억 · 선급금 58.85억 · 계약부채 0.12억" }
    - { label: "시가총액", value: "4,397.13억 위안", note: "2025년 순이익 기준 172.8배 · TTM(계산) 128.2배" }
  charts:
    - title: "심산 4호의 심산 3호 대비 성능 배율"
      unit: "배"
      caption: "출처: 12월 15일 HAIC 2026 현장 발표·차이신·시나차이징. 심산 3호 대비 배율이며, 최고 사양은 연산 칩렛 4개·I/O 칩렛 4개·8단 HBM3E 2.5D 패키징으로 트랜지스터 2,900억 개와 FP16 1.6 PFLOPS를 냅니다."
      rows:
        - { label: "FP16 밀집", value: 4.57, digits: 2, note: "1.6 PFLOPS" }
        - { label: "FP8", value: 4.44, digits: 2, note: "3.15 PFLOPS" }
        - { label: "HBM 용량", value: 2.00, digits: 2, note: "288GB" }
        - { label: "HBM 대역폭", value: 3.00, digits: 2, note: "7.2TB/s", subject: true }
        - { label: "트랜지스터", value: 3.87, digits: 2, note: "2,900억 개" }
    - title: "심산 4호 vs 엔비디아 B300 (회사 비교치)"
      unit: "%"
      caption: "출처: 차이신 12월 15일 보도(현장 발표). B300을 100으로 둔 회사 비교치입니다. TDP는 3,000W로 심산 3호 800W의 3.75배이고 B300 HGX 1,100W·GB300 NVL72 1,400W보다 높습니다."
      rows:
        - { label: "FP16 연산", value: 64, digits: 0, note: "B300=100" }
        - { label: "FP8 연산", value: 63, digits: 0 }
        - { label: "FP4 연산", value: 42, digits: 0 }
        - { label: "FP32 벡터", value: 123, digits: 0, note: "B300보다 +23%" }
        - { label: "메모리 용량", value: 103, digits: 0 }
        - { label: "메모리 대역폭", value: 90, digits: 0, subject: true }
    - title: "분기 매출"
      unit: "억 위안"
      caption: "출처: 회사 2026년 1·3분기 보고서와 2025년 연간보고서. 2026년 1분기 40.34억, 2분기 50.65억, 3분기 58.56억 위안으로 세 분기 연속 늘었습니다. 2025년 분기는 공시값에서 역산했고, 3분기 성장률은 전년 동기 +45.46%, 전분기 대비 +15.60%입니다."
      rows:
        - { label: "2025 1Q", value: 24.00, digits: 2, note: "공시 값" }
        - { label: "2025 2Q", value: 30.64, digits: 2, note: "역산" }
        - { label: "2025 3Q", value: 40.26, digits: 2, note: "역산" }
        - { label: "2025 4Q", value: 48.87, digits: 2, note: "역산" }
        - { label: "2026 1Q", value: 40.34, digits: 2, note: "+68.06% YoY" }
        - { label: "2026 2Q", value: 50.65, digits: 2, note: "+65% YoY" }
        - { label: "2026 3Q", value: 58.56, digits: 2, note: "+15.60% QoQ", subject: true }
    - title: "발표 전후 종가"
      unit: "위안"
      caption: "출처: 라오차이푸 688041 일별 시세. 12월 9일 고점 216.17위안 이후 발표일 15일 -2.07%, 21일 -3.95%로 189.22위안에 마감했습니다. 12월 9일 고점 대비 -12.47%, 발표일 종가 대비 -3.23%입니다."
      rows:
        - { label: "12/8", value: 204.48, digits: 2, note: "+5.95%" }
        - { label: "12/9", value: 216.17, digits: 2, note: "고점" }
        - { label: "12/10", value: 210.80, digits: 2, note: "-2.48%" }
        - { label: "12/11", value: 201.57, digits: 2, note: "-4.38%" }
        - { label: "12/14", value: 199.68, digits: 2, note: "공시일" }
        - { label: "12/15", value: 195.54, digits: 2, note: "발표일 -2.07%" }
        - { label: "12/16", value: 192.62, digits: 2, note: "-1.49%" }
        - { label: "12/17", value: 194.40, digits: 2, note: "+0.92%" }
        - { label: "12/18", value: 197.00, digits: 2, note: "+1.34%" }
        - { label: "12/21", value: 189.22, digits: 2, note: "-3.95%", subject: true }
watchItems:
  - tag: "제품"
    tone: "next"
    title: "공시는 '양산 매출 없음' — 발표 뒤 주가는 12월 9일 고점에서 12% 넘게 빠졌다"
    detail: "12월 14일 공시(2026-051호)는 심산 4호가 내부 기능 테스트와 성능 측정을 마쳤고 일부 핵심 고객·생태 파트너에 엔지니어링 샘플을 제공하기 시작했으며, 아직 규모 매출이 없다고 두 차례 명시했습니다. 부총재 잉즈웨이는 12월 15일 '제품급 발표'라며 실리콘 검증 주기를 약 1년에서 6개월 안팎으로 줄였다고 밝혔지만, 주가는 12월 9일 고점 216.17위안에서 12.47% 내려왔습니다."
    when: "2027년 1월 말~4월 실적 공시"
  - tag: "성능"
    tone: "event"
    title: "B300의 FP16 64%·FP4 42% — 핵심은 3,000W와 시스템으로 메우는 설계"
    detail: "회사 비교치로 FP16·FP8·FP4 성능은 엔비디아 B300의 64%·63%·42%, FP32 벡터 연산은 123%, 메모리 용량 103%, 대역폭 90%입니다. 최고 사양은 연산 칩렛 4개·I/O 칩렛 4개·8단 HBM3E로 FP16 1.6 PFLOPS, FP8 3.15 PFLOPS, 288GB·7.2TB/s를 내지만 TDP가 800W에서 3,000W로 올라 수광수촹의 다이아몬드 방열층과 복합재 방열판으로 대응합니다."
    when: "2026년 12월~2027년"
  - tag: "시스템"
    tone: "up"
    title: "192카드 초노드에 55.3TB·1.38PB/s — 카드가 아니라 랙과 클러스터로 승부한다"
    detail: "192장을 1단계 전연결로 묶은 초노드는 FP4 1.2 EFLOPS, 통일 주소 메모리 55.3TB, 집계 대역폭 1.38PB/s를 제시합니다. HySwitch 2.0은 카드 간 3.2TB/s로 최대 약 1.8만 장까지 확장하며, 지분 27.96% 1대 주주 중커수광은 같은 날 192카드 scaleX192와 96카드 scaleX96을 공개했습니다."
    when: "2027년"
  - tag: "실적"
    tone: "down"
    title: "매출 +57.58%인데 영업현금흐름 -24.43억 — 재고 89.21억·선급금 58.85억"
    detail: "1~3분기 매출 149.55억 위안(+57.58%)으로 2025년 한 해(143.77억)를 넘었고 순이익은 28.47억 위안(+45.12%)입니다. 다만 영업활동 현금흐름이 -24.43억 위안으로 돌아섰고 재고 89.21억·선급금 58.85억 위안이 쌓였습니다. 4분기 영업현금흐름이 플러스로 돌아오는지가 첫 확인점입니다."
    when: "2027년 1월 말"
  - tag: "수급"
    tone: "down"
    title: "발표 뒤 3거래일 연속 순유출 — 시총 4,397억 위안, 2025년 순이익 기준 172.8배"
    detail: "12월 21일 -3.95%로 189.22위안에 마감했고 주력 자금은 4.48억 위안 순유출(시나 레벨2, 거래대금의 10.85%)이었습니다. 시가총액 4,397.13억 위안은 2025년 순이익 기준 172.8배, 최근 4분기 순이익 34.30억 위안(계산) 기준 128.2배이며, 회사는 161.18~174.99위안에서 자사주 매입으로 하한의 99.9%를 채웠습니다."
    when: "2027년 1월 초 자사주 진행 공시"
sources:
  - label: "하이광 — 신제품 발표 자율공시(2026-051호, 12/15)"
    url: "https://static.cninfo.com.cn/finalpage/2026-12-15/1225725460.PDF"
  - label: "하이광 — 2026년 3분기 보고서(매출 58.56억·순이익 10.48억·영업현금흐름 -24.43억)"
    url: "https://static.cninfo.com.cn/finalpage/2026-10-20/1225611145.PDF"
  - label: "하이광 — 2026년 1분기 보고서(매출 40.34억·+68.06%)"
    url: "https://static.cninfo.com.cn/finalpage/2026-04-08/1225083112.PDF"
  - label: "하이광 — 2024년 연간보고서(분기 데이터)"
    url: "https://static.cninfo.com.cn/finalpage/2025-03-01/1222675682.PDF"
  - label: "하이광 — 2026년 3분기 실적설명회 투자자관계 기록"
    url: "https://pdf.dfcfw.com/pdf/H22_AN202610281831112538_1.pdf"
  - label: "차이신 — 12/15 심산 4호 발표(B300 비교·3,000W·칩렛·국산 공정·리쥔 발언)"
    url: "https://www.caixin.com/2026-12-15/102515553.html"
  - label: "차이롄서 — 12/15 심산 4호 공식 발표"
    url: "https://www.cls.cn/detail/2562293"
  - label: "과창판일보 — 12/15 심산 4호 초노드·LPDDR 버전 계획"
    url: "https://www.cls.cn/detail/2563090"
  - label: "차이롄서 — 12/15 잉즈웨이 인터뷰(샘플·검증 주기 6개월)"
    url: "https://m.cls.cn/detail/2562544"
  - label: "IT즈자 — 12/15 심산 4호 칩렛 구성·HBM3E·저정밀 포맷"
    url: "https://www.ithome.com/1/042/043.htm"
  - label: "양광망 — 12/15 심산 4호·HySwitch 2.0·C86-4G/H"
    url: "http://finance.cnr.cn/ycbd/20261215/t20261215_527904768.shtml"
  - label: "시나차이징 — 12/15 심산 4호 3,000W·B300 비교·실적"
    url: "https://finance.sina.com.cn/roll/2026-12-15/doc-inkefsxh7346337.shtml"
  - label: "터우쯔지에 — 12/21 중커수광 scaleX·하이광 심산 4호"
    url: "https://news.pedaily.cn/20261221/145997.shtml"
  - label: "퉁화순 — 12/21 하이광 심산 4호"
    url: "https://stock.10jqka.com.cn/20261221/c683091031.shtml"
  - label: "쉐추 — 12/15 발표일 주가·자사주·밸류에이션 정리"
    url: "https://www.xueqiu.com/1367827451/421162716"
  - label: "OFweek — 12/15 심산 4호·3분기 실적·재고·계약부채"
    url: "https://ee.ofweek.com/2026-12/ART-8460-2801-30716759.html"
  - label: "시나차이징 — 12/21 하이광 주가·거래대금"
    url: "https://finance.sina.com.cn/money/fund/aiassistant/zcgyd/2026-12-21/doc-inkewqsu8559397.shtml"
  - label: "시나차이징 — 12/21 거래대금 상위 20·주력 자금(하이광 -4.48억)"
    url: "https://finance.sina.com.cn/stock/aiassist/zjzd/2026-12-21/doc-inkewqsu8605943.shtml"
  - label: "증권시보·데이터보 — 12/21 과창판 주력 순유출(하이광 5.12억)"
    url: "https://www.stcn.com/article/detail/4389539.html"
  - label: "진룽지에(소후) — 12/21 주력 순유출 상위"
    url: "https://www.sohu.com/a/1117799095_114984"
  - label: "즈퉁차이징 — 12/21 A주 마감 리뷰"
    url: "https://www.zhitongcaijing.com/content/detail/1540542.html"
  - label: "퉁화순 — 12/21 과창칩 ETF 상위 10종목 모두 하락"
    url: "http://stock.10jqka.com.cn/20261221/c683103016.shtml"
  - label: "라오차이푸 — 688041 12/21 시세·일별 시세"
    url: "https://www.laocaifu.com/stock/688041/"
  - label: "퉁화순 — 하이광 재무 개요"
    url: "https://basic.10jqka.com.cn/688041/finance.html"
  - label: "21세기경제망 — 3분기 실적설명회(리쥔 회장)"
    url: "https://www.21jingji.com/article/20261023/herald/5a5188f3489c0fd4b66e27cd3a84793e.html"
  - label: "중신망 — 2025년 실적·2026년 1분기"
    url: "http://www.chinanews.com.cn/cj/2026/04-07/10600015.shtml"
  - label: "Gawin Research — 하이광 심층"
    url: "https://gawinresearch.com/hygon-deep-dive-1020-cn/"
  - label: "난팡도시보(퉁화순) — DCU-3G·IDC 상반기 출하 6.9만 개·모건스탠리 전망"
    url: "https://stock.10jqka.com.cn/20261208/c682651797.shtml"
  - label: "차이롄서 — 미니맥스 M4·승등 950DT"
    url: "https://www.cls.cn/detail/2556272"
  - label: "매일경제신문 — 12/21 Anthropic 170억 달러 딜·엔비디아 칩"
    url: "https://www.nbd.com.cn/articles/2026-12-21/4683251.html"
---

## 기업과 밸류체인 포지션

하이광은 2014년 설립된 팹리스 반도체 설계 회사입니다. x86 명령어와 호환되는 서버용 CPU '하이광 C86' 시리즈와 GPGPU 기반 연산 가속 칩 'DCU(심산)' 시리즈가 두 축이며, 2025년 매출 143.77억 위안 가운데 고급 프로세서가 143.62억(99.9%)으로 사실상 단일 사업입니다.

- **DCU 4세대**: 심산 1호 2021년 상용화 → 심산 2호 2023년 → 심산 3호 2025년 말 규모 운영 → 심산 4호(DCU-4G) 2026년 12월 15일 공개.
- **스펙**: 최고 사양 S4000은 연산 칩렛 4개·I/O 칩렛 4개·8단 HBM3E를 2.5D 패키징에 올려 트랜지스터 2,900억 개, FP16 1.6 PFLOPS, FP8 3.15 PFLOPS, HBM3E 288GB·7.2TB/s를 냅니다. MXFP4·NVFP4를 추가하고 FP64 전용 유닛은 뺐습니다.
- **연결과 소프트웨어**: HSL 버스와 HySwitch 2.0(카드 간 3.2TB/s, 최대 약 1.8만 장), 소프트웨어는 DTK·DAS 2.0으로 2,000여 개 연산자와 100여 개 AI 도구를 지원하며 6,000여 개 광합조직 파트너를 확보했습니다.
- **밸류체인**: 차이신 보도에 따르면 심산 4호는 국산 공정에서 생산됩니다. 1대 주주 중커수광(지분 27.96%)이 2025년 매출의 56.68%(81.49억 위안)를 차지하는 최대 고객이고, 2025년 발표한 흡수합병은 같은 해 12월 10일 종료됐습니다. 리쥔 회장은 중커수광 회장도 겸직합니다.

## 최근 실적과 핵심 지표

- **3분기**: 매출 <strong>58.56억 위안</strong>(+45.46% YoY, +15.60% QoQ), 순이익 <strong>10.48억 위안</strong>(+37.90%), 매출총이익률 <strong>58.73%</strong>(+3.84%p QoQ). 연구개발비 18.20억 위안(+48.68%)으로 매출의 31.08%였습니다.
- **1~3분기**: 매출 <strong>149.55억 위안</strong>(+57.58%)으로 2025년 한 해(143.77억)를 넘었고, 순이익 <strong>28.47억 위안</strong>(+45.12%), 주식보상비용 제외 순이익 35.86억 위안(+76.90%)입니다.
- **현금**: 영업활동 현금흐름 <strong>-24.43억 위안</strong>(전년 동기 +22.55억). 재고가 2025년 말 64.06억에서 89.21억 위안으로 늘고 선급금 58.85억 위안이 더해져 148.06억 위안입니다.
- **밸류에이션**: 시가총액 <strong>4,397.13억 위안</strong>. 2025년 순이익 25.45억 기준 172.8배, 최근 4분기 순이익 34.30억 위안(계산) 기준 128.2배, 최근 12개월 매출 198.42억의 22.2배입니다.
- **자사주**: 5억~8억 위안 매입 계획(상한 318.52위안, 2027년 11월 3일까지). 11월 30일까지 298.38만 주(0.13%)에 4.9962억 위안을 써 하한의 99.9%를 채웠습니다.

## 오늘의 이슈와 경쟁 구도

- **주가**: 12월 21일 <strong>189.22위안(-3.95%)</strong>. 거래대금 41.29억 위안(+0.5%), 주력 자금 4.48억 위안 순유출(3거래일 연속), 5일선 193.76·20일선 193.10·60일선 196.39 아래로 내려섰습니다. 12월 9일 고점 대비 -12.47%, 연중 고점 370.30위안 대비 -48.9%입니다.
- **흐름**: 12월 8일 차세대 GPU 공개 보도에 +5.95%, 9일 +5.72%로 216.17위안 고점 → 14일 저녁 공시 → 15일 발표장에서 -2.07% → 21일 -3.95%입니다.
- **경쟁 구도**: 2026년 상반기 AI 칩 출하량 6.9만 개로 국산 5위(IDC). 모건스탠리의 2026년 중국 AI 칩 출하 추정은 234만 개로 화웨이 100만·핑터우거 28만·캄브리콘 25만·하이광 18.5만 순입니다. 하이광의 위치는 'x86 CPU 현금흐름 위에 DCU와 초노드를 얹는' 구조입니다.
- **상태**: 심산 4호는 아직 고객 샘플·생태 적응 단계로 규모 매출이 없고, 고객 도입 속도가 기대에 못 미칠 위험도 공시에 적혀 있습니다. 2027년 1월 말~4월의 연간·1분기 보고서가 다음 확인점입니다.

## 앞으로 지켜볼 변수와 리스크

<!-- 이 목록은 frontmatter의 watchItems에서 카드로 렌더링됩니다. -->

## 출처

- [하이광 — 신제품 발표 자율공시(2026-051호)](https://static.cninfo.com.cn/finalpage/2026-12-15/1225725460.PDF)
- [하이광 — 2026년 3분기 보고서](https://static.cninfo.com.cn/finalpage/2026-10-20/1225611145.PDF)
- [하이광 — 2026년 1분기 보고서](https://static.cninfo.com.cn/finalpage/2026-04-08/1225083112.PDF)
- [하이광 — 2024년 연간보고서](https://static.cninfo.com.cn/finalpage/2025-03-01/1222675682.PDF)
- [차이신 — 12/15 심산 4호 발표](https://www.caixin.com/2026-12-15/102515553.html)
- [차이롄서 — 12/15 심산 4호 공식 발표](https://www.cls.cn/detail/2562293)
- [과창판일보 — 12/15 심산 4호 초노드·LPDDR 계획](https://www.cls.cn/detail/2563090)
- [차이롄서 — 12/15 잉즈웨이 인터뷰](https://m.cls.cn/detail/2562544)
- [IT즈자 — 12/15 심산 4호 스펙](https://www.ithome.com/1/042/043.htm)
- [양광망 — 12/15 심산 4호·HySwitch 2.0·C86-4G/H](http://finance.cnr.cn/ycbd/20261215/t20261215_527904768.shtml)
- [시나차이징 — 12/15 심산 4호 3,000W·B300 비교](https://finance.sina.com.cn/roll/2026-12-15/doc-inkefsxh7346337.shtml)
- [터우쯔지에 — 12/21 중커수광 scaleX·하이광 심산 4호](https://news.pedaily.cn/20261221/145997.shtml)
- [퉁화순 — 12/21 하이광 심산 4호](https://stock.10jqka.com.cn/20261221/c683091031.shtml)
- [쉐추 — 12/15 발표일 주가·자사주·밸류에이션](https://www.xueqiu.com/1367827451/421162716)
- [OFweek — 12/15 심산 4호·실적·재고](https://ee.ofweek.com/2026-12/ART-8460-2801-30716759.html)
- [시나차이징 — 12/21 하이광](https://finance.sina.com.cn/money/fund/aiassistant/zcgyd/2026-12-21/doc-inkewqsu8559397.shtml)
- [시나차이징 — 12/21 거래대금 상위 20·주력 자금](https://finance.sina.com.cn/stock/aiassist/zjzd/2026-12-21/doc-inkewqsu8605943.shtml)
- [증권시보·데이터보 — 12/21 과창판 주력 순유출](https://www.stcn.com/article/detail/4389539.html)
- [즈퉁차이징 — 12/21 A주 마감 리뷰](https://www.zhitongcaijing.com/content/detail/1540542.html)
- [라오차이푸 — 688041 시세](https://www.laocaifu.com/stock/688041/)
- [퉁화순 — 하이광 재무 개요](https://basic.10jqka.com.cn/688041/finance.html)
- [21세기경제망 — 3분기 실적설명회](https://www.21jingji.com/article/20261023/herald/5a5188f3489c0fd4b66e27cd3a84793e.html)
- [난팡도시보(퉁화순) — IDC 출하·모건스탠리 전망](https://stock.10jqka.com.cn/20261208/c682651797.shtml)
- [매일경제신문 — 12/21 Anthropic 170억 달러 딜](https://www.nbd.com.cn/articles/2026-12-21/4683251.html)

*본 리포트는 12월 21일(월) 상하이·선전 장 마감 데이터를 기준으로 작성됐습니다.*

*본 리포트는 정보 제공을 목적으로 작성됐으며, 특정 종목의 매매를 권유하거나 투자 판단을 대신하지 않습니다.*
