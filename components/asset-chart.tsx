"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { mockAssetData, assetDetails } from "@/lib/mock-data"

interface AssetChartProps {
  title: string
  icon: React.ReactNode
  asset: string
  timeRange: string
}

export function AssetChart({ title, icon, asset, timeRange }: AssetChartProps) {
  const data = mockAssetData[asset as keyof typeof mockAssetData]?.[timeRange as keyof typeof mockAssetData.gold]
  const details = assetDetails[asset]

  if (!data || !details) {
    return (
      <Card className="p-6 border-destructive/50">
        <div className="text-center text-destructive">
          <p className="text-sm">차트 데이터 없음</p>
        </div>
      </Card>
    )
  }

  const currentValue = details.price
  const change = details.change
  const isPositive = change >= 0

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">{icon}</div>
          <div>
            <h3 className="font-semibold text-sm">{title}</h3>
            <p className="text-2xl font-bold mt-1">{currentValue.toLocaleString("ko-KR")}</p>
          </div>
        </div>
        <div
          className={`flex items-center gap-1 px-2 py-1 rounded-md ${
            isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
          }`}
        >
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span className="text-sm font-medium">{Math.abs(change).toFixed(2)}%</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={150}>
        <LineChart data={data}>
          <XAxis
            dataKey="time"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
            width={40}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={isPositive ? "hsl(var(--chart-1))" : "hsl(var(--destructive))"}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>추세: {isPositive ? "상승" : "하락"}</span>
        <span>{timeRange} 차트</span>
      </div>
    </Card>
  )
}
