// Mock data generator - 백엔드 API 연동시 이 파일을 교체하세요

function generateTimeSeriesData(baseValue: number, points: number, volatility: number) {
  const data = []
  let value = baseValue

  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * volatility
    value = value * (1 + change)
    data.push({
      time: i < 10 ? `0${i}:00` : `${i}:00`,
      value: Math.round(value * 100) / 100,
      volume: Math.floor(Math.random() * 1000000) + 500000,
    })
  }

  return data
}

export interface AssetData {
  price: number
  change: number
  currency: string
  analysis: string
  news: Array<{
    title: string
    url: string
  }>
  volume?: number
  marketCap?: number
  transactionCount?: number
}

export const mockAssetData = {
  gold: {
    "1D": generateTimeSeriesData(2050, 24, 0.01),
    "1W": generateTimeSeriesData(2050, 7, 0.02),
    "1M": generateTimeSeriesData(2050, 30, 0.03),
    "3M": generateTimeSeriesData(2050, 90, 0.04),
    "1Y": generateTimeSeriesData(2050, 365, 0.05),
  },
  crypto: {
    "1D": generateTimeSeriesData(87442, 24, 0.03),
    "1W": generateTimeSeriesData(87442, 7, 0.05),
    "1M": generateTimeSeriesData(87442, 30, 0.07),
    "3M": generateTimeSeriesData(87442, 90, 0.09),
    "1Y": generateTimeSeriesData(87442, 365, 0.12),
  },
  forex: {
    "1D": generateTimeSeriesData(1300, 24, 0.008),
    "1W": generateTimeSeriesData(1300, 7, 0.012),
    "1M": generateTimeSeriesData(1300, 30, 0.018),
    "3M": generateTimeSeriesData(1300, 90, 0.025),
    "1Y": generateTimeSeriesData(1300, 365, 0.035),
  },
  "real-estate": {
    "1D": generateTimeSeriesData(27216, 24, 0.005),
    "1W": generateTimeSeriesData(27216, 7, 0.01),
    "1M": generateTimeSeriesData(27216, 30, 0.015),
    "3M": generateTimeSeriesData(27216, 90, 0.02),
    "1Y": generateTimeSeriesData(27216, 365, 0.025),
  },
}

export const assetDetails: Record<string, AssetData> = {
  gold: {
    price: 4479.25,
    change: 2.34,
    currency: "USD",
    analysis: "금 가격은 지정학적 불확실성과 인플레이션 우려로 안정적인 상승세를 보이고 있습니다.",
    news: [
      {
        title: "금 가격 사상 최고치 경신, 경제 불확실성 속 안전자산 선호",
        url: "#",
      },
      {
        title: "중앙은행들의 금 매입 지속, 2024년 강세 전망",
        url: "#",
      },
      {
        title: "금값 4,500달러 돌파 임박, 투자자들 주목",
        url: "#",
      },
    ],
  },
  crypto: {
    price: 87442.0,
    change: -0.87,
    currency: "USD",
    volume: 2461714379714304,
    marketCap: 1745930333991643,
    analysis: "비트코인은 현재 87,442.0 USD로, 최근 7일 대비 -0.87% 변동하여 하락세인 부정적 흐름을 보이고 있습니다.",
    news: [
      {
        title: "비트코인, 기관 투자 확대로 9만 달러 돌파 전망",
        url: "#",
      },
      {
        title: "암호화폐 시장 변동성 증가, 투자자 주의 필요",
        url: "#",
      },
      {
        title: "이더리움 업그레이드 완료, 알트코인 시장 활성화 기대",
        url: "#",
      },
    ],
  },
  forex: {
    price: 1300.0,
    change: 4.0,
    currency: "KRW",
    analysis: "최근 환율은 1주일 평균보다 4.00% 높은 상승 추세입니다.",
    news: [
      {
        title: "달러 강세 지속, 원화 약세 심화 우려",
        url: "#",
      },
      {
        title: "연준 금리 결정 앞두고 환율 변동성 확대",
        url: "#",
      },
      {
        title: "수출 기업들, 환헤지 전략 강화",
        url: "#",
      },
    ],
  },
  "real-estate": {
    price: 27216.9,
    change: -1.23,
    currency: "만원",
    transactionCount: 258,
    analysis: "서울 지역 부동산 평균 거래가는 272,169만원이며, 최근 258건의 거래가 발생했습니다.",
    news: [
      {
        title: "서울 아파트 평균 거래가 소폭 하락, 관망세 지속",
        url: "#",
      },
      {
        title: "부동산 거래량 감소세, 규제 완화 논의 시작",
        url: "#",
      },
      {
        title: "강남 3구 가격 안정화, 매수 심리 회복 조짐",
        url: "#",
      },
    ],
  },
}

export const mockMarketSummary = [
  {
    id: "gold",
    name: "금",
    market: "COMEX",
    icon: "🪙",
    change: 2.34,
    volume: "2.5M oz",
    price: 4479.25,
  },
  {
    id: "crypto",
    name: "암호화폐",
    market: "BTC/USD",
    icon: "₿",
    change: -0.87,
    volume: "$45B",
    price: 87442.0,
  },
  {
    id: "forex",
    name: "환율",
    market: "USD/KRW",
    icon: "💱",
    change: 4.0,
    volume: "$95B",
    price: 1300.0,
  },
  {
    id: "real-estate",
    name: "부동산",
    market: "서울",
    icon: "🏠",
    change: -1.23,
    volume: "258건",
    price: 27216.9,
  },
]

export const mockComparisonData = {
  "1D": [
    { name: "금", return: 2.34, volatility: 1.2 },
    { name: "암호화폐", return: -0.87, volatility: 5.8 },
    { name: "부동산", return: -1.23, volatility: 0.8 },
    { name: "환율", return: 4.0, volatility: 1.5 },
  ],
  "1W": [
    { name: "금", return: 4.2, volatility: 2.1 },
    { name: "암호화폐", return: 15.7, volatility: 12.3 },
    { name: "부동산", return: -1.8, volatility: 1.5 },
    { name: "환율", return: 1.2, volatility: 2.8 },
  ],
  "1M": [
    { name: "금", return: 8.5, volatility: 4.5 },
    { name: "암호화폐", return: 28.4, volatility: 25.6 },
    { name: "부동산", return: -0.5, volatility: 3.2 },
    { name: "환율", return: 2.8, volatility: 5.5 },
  ],
  "3M": [
    { name: "금", return: 12.3, volatility: 8.2 },
    { name: "암호화폐", return: 45.2, volatility: 42.8 },
    { name: "부동산", return: 2.1, volatility: 6.5 },
    { name: "환율", return: 5.5, volatility: 10.2 },
  ],
  "1Y": [
    { name: "금", return: 18.5, volatility: 15.8 },
    { name: "암호화폐", return: 85.7, volatility: 78.3 },
    { name: "부동산", return: 8.2, volatility: 12.5 },
    { name: "환율", return: 12.8, volatility: 18.7 },
  ],
}
