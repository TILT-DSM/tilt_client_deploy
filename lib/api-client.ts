export interface ExchangeRateData {
  exchangeRate: {
    currencyCode: string
    currencyName: string
    basePrice: number
    date: string
  }
  analysis: string
  news: Array<{
    title: string
    url: string
  }>
}

export interface CoinData {
  data: {
    symbol: string
    price: number
    currency: string
    timestamp: number
    open: number | null
    high: number | null
    low: number | null
    volume: number
    marketCap: number
  }
  analysis: string
  news: Array<{
    title: string
    url: string
  }>
}

export interface GoldData {
  data: {
    price: number
    currency: string
    timestamp: number
    open: number | null
    high: number | null
    low: number | null
  }
  analysis: string
  news: Array<{
    title: string
    url: string
  }>
}

export interface RealEstateData {
  regionCode: string
  averagePrice: number
  transactionCount: number
}

const API_BASE_URL = "https://tilt-api.dsmhs.kr";

export async function fetchExchangeRate(): Promise<ExchangeRateData> {
  const response = await fetch(`${API_BASE_URL}/exchange/USD`, {
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 }, // Cache for 60 seconds
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch exchange rate: ${response.status}`)
  }

  const data = await response.json()
  return data
}

export async function fetchCoinPrice(symbol = "BTC"): Promise<CoinData> {
  const response = await fetch(`${API_BASE_URL}/coin/price/${symbol}`, {
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch coin price: ${response.status}`)
  }

  const data = await response.json()
  return data
}

export async function fetchGoldPrice(): Promise<GoldData> {
  const response = await fetch(`${API_BASE_URL}/gold/price`, {
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch gold price: ${response.status}`)
  }

  const data = await response.json()
  return data
}

export async function fetchRealEstateData(regionCode = "SEOUL"): Promise<RealEstateData> {
  const response = await fetch(`${API_BASE_URL}/realestate/${regionCode}`, {
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 300 }, // Cache for 5 minutes
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch real estate data: ${response.status}`)
  }

  const data = await response.json()
  return data
}

// Helper function to calculate change percentage
export function calculateChange(current: number, previous: number): number {
  if (previous === 0) return 0
  return ((current - previous) / previous) * 100
}
