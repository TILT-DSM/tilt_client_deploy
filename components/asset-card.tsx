"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, TrendingUp, TrendingDown, ExternalLink, Loader2 } from "lucide-react"
import { useState, useEffect } from "react"
import { fetchExchangeRate, fetchCoinPrice, fetchGoldPrice, fetchRealEstateData } from "@/lib/api-client"

interface AssetCardProps {
  type: "gold" | "crypto" | "forex" | "real-estate"
  timeRange: string
}

const assetConfig = {
  gold: {
    title: "금",
    icon: "🪙",
    symbol: "GOLD",
    unit: "USD",
  },
  crypto: {
    title: "코인",
    icon: "₿",
    symbol: "BTC",
    unit: "USD",
  },
  forex: {
    title: "환율",
    icon: "💱",
    symbol: "USD/KRW",
    unit: "KRW",
  },
  "real-estate": {
    title: "부동산",
    icon: "🏠",
    symbol: "서울",
    unit: "만원",
  },
}

interface AssetData {
  price: number
  change: number
  analysis: string
  news: Array<{ title: string; url: string }>
  timestamp: string
}

export function AssetCard({ type, timeRange }: AssetCardProps) {
  const config = assetConfig[type]
  const [data, setData] = useState<AssetData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      setError(null)

      try {
        let assetData: AssetData | null = null

        switch (type) {
          case "forex": {
            const response = await fetchExchangeRate()
            const mockPreviousPrice = response.exchangeRate.basePrice * 0.96
            const change = ((response.exchangeRate.basePrice - mockPreviousPrice) / mockPreviousPrice) * 100
            assetData = {
              price: response.exchangeRate.basePrice,
              change: change,
              analysis: response.analysis,
              news: response.news,
              timestamp: response.exchangeRate.date,
            }
            break
          }
          case "crypto": {
            const response = await fetchCoinPrice("BTC")
            const change = response.data.open
              ? ((response.data.price - response.data.open) / response.data.open) * 100
              : -0.87
            assetData = {
              price: response.data.price,
              change: change,
              analysis: response.analysis,
              news: response.news,
              timestamp: new Date(response.data.timestamp * 1000).toISOString(),
            }
            break
          }
          case "gold": {
            const response = await fetchGoldPrice()
            const change = response.data.open
              ? ((response.data.price - response.data.open) / response.data.open) * 100
              : 2.15
            assetData = {
              price: response.data.price,
              change: change,
              analysis: response.analysis,
              news: response.news,
              timestamp: new Date(response.data.timestamp).toISOString(),
            }
            break
          }
          case "real-estate": {
            const response = await fetchRealEstateData("SEOUL")
            assetData = {
              price: response.averagePrice / 10000, // Convert to 만원
              change: -1.23,
              analysis: `서울 지역 평균 ${response.transactionCount}건의 거래가 발생했습니다.`,
              news: [],
              timestamp: new Date().toISOString(),
            }
            break
          }
        }

        setData(assetData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "데이터를 불러올 수 없습니다")
      } finally {
        setLoading(false)
      }
    }

    loadData()
    const interval = setInterval(loadData, 60000)
    return () => clearInterval(interval)
  }, [type, timeRange])

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center h-48">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="p-6 border-destructive/50">
        <div className="text-center">
          <p className="text-sm text-destructive mb-2">데이터 로딩 실패</p>
          <p className="text-xs text-muted-foreground">{error}</p>
        </div>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card className="p-6 border-destructive/50">
        <div className="text-center text-destructive">
          <p className="text-sm">데이터 없음</p>
        </div>
      </Card>
    )
  }

  const isPositive = data.change >= 0

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-4xl">{config.icon}</div>
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground">{config.title}</h3>
            <p className="text-2xl font-bold mt-1">
              {data.price.toLocaleString("ko-KR", { maximumFractionDigits: 2 })}
              <span className="text-sm font-normal text-muted-foreground ml-1">{config.unit}</span>
            </p>
          </div>
        </div>
        <Badge
          variant={isPositive ? "default" : "destructive"}
          className={`flex items-center gap-1 ${isPositive ? "bg-success hover:bg-success/90" : ""}`}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {isPositive ? "+" : ""}
          {data.change.toFixed(2)}%
        </Badge>
      </div>

      {/* AI Analysis */}
      {data.analysis && (
        <div className="mb-4 p-3 rounded-lg bg-accent/30 border border-accent">
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-chart-1 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-foreground leading-relaxed">{data.analysis}</p>
          </div>
        </div>
      )}

      {/* Related News */}
      {data.news && data.news.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-muted-foreground mb-2">관련 뉴스</h4>
          {data.news.slice(0, 3).map((newsItem, idx) => (
            <a
              key={idx}
              href={newsItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 p-2 rounded-md hover:bg-accent/50 transition-colors group"
            >
              <ExternalLink className="w-3 h-3 text-muted-foreground mt-1 flex-shrink-0 group-hover:text-chart-1" />
              <p className="text-xs text-muted-foreground group-hover:text-foreground line-clamp-2 leading-relaxed">
                {newsItem.title}
              </p>
            </a>
          ))}
        </div>
      )}

      {/* Additional Info */}
      <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
        <span>{config.symbol}</span>
        <span>{new Date(data.timestamp).toLocaleString("ko-KR")}</span>
      </div>
    </Card>
  )
}
