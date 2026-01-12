"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import { mockMarketSummary } from "@/lib/mock-data"

interface MarketHeatmapProps {
  timeRange: string
  selectedAssets: string[]
}

export function MarketHeatmap({ timeRange, selectedAssets }: MarketHeatmapProps) {
  const summaries = mockMarketSummary.filter((item) => selectedAssets.includes(item.id))

  const sortedSummaries = [...summaries].sort((a, b) => b.change - a.change)

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {sortedSummaries.map((item) => {
        const isPositive = item.change >= 0
        const intensity = Math.min(Math.abs(item.change) / 10, 1)

        return (
          <Card
            key={item.id}
            className="p-4 relative overflow-hidden transition-all hover:scale-105"
            style={{
              backgroundColor: isPositive
                ? `rgba(34, 197, 94, ${intensity * 0.2})`
                : `rgba(239, 68, 68, ${intensity * 0.2})`,
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="text-2xl">{item.icon}</div>
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-destructive" />
              )}
            </div>
            <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
            <p className="text-xs text-muted-foreground mb-2">{item.market}</p>
            <div className={`text-lg font-bold ${isPositive ? "text-success" : "text-destructive"}`}>
              {isPositive ? "+" : ""}
              {item.change.toFixed(2)}%
            </div>
            {item.volume && <div className="text-xs text-muted-foreground mt-1">{item.volume}</div>}
          </Card>
        )
      })}
    </div>
  )
}
