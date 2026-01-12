"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts"
import { mockComparisonData } from "@/lib/mock-data"
import { TrendingUp, TrendingDown, BarChart3, Activity, Target } from "lucide-react"

interface AssetComparisonProps {
  timeRange: string
  selectedAssets: string[]
}

export function AssetComparison({ timeRange, selectedAssets }: AssetComparisonProps) {
  const [viewMode, setViewMode] = useState<"bar" | "radar" | "line">("bar")
  const [sortBy, setSortBy] = useState<"return" | "volatility" | "name">("return")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const data = mockComparisonData[timeRange as keyof typeof mockComparisonData] || mockComparisonData["1D"]

  const assetMap: Record<string, string> = {
    gold: "금",
    crypto: "암호화폐",
    forex: "환율",
    "real-estate": "부동산",
  }
  const assetNames = selectedAssets.map((id) => assetMap[id]).filter(Boolean)

  let filteredData = data.filter((item) => assetNames.includes(item.name))

  if (sortBy !== "name") {
    filteredData = [...filteredData].sort((a, b) => {
      const multiplier = sortOrder === "asc" ? 1 : -1
      return (a[sortBy] - b[sortBy]) * multiplier
    })
  } else {
    filteredData = [...filteredData].sort((a, b) => {
      const multiplier = sortOrder === "asc" ? 1 : -1
      return a.name.localeCompare(b.name) * multiplier
    })
  }

  const avgReturn = filteredData.reduce((sum, item) => sum + item.return, 0) / filteredData.length
  const avgVolatility = filteredData.reduce((sum, item) => sum + item.volatility, 0) / filteredData.length

  const stats = {
    avgReturn: Math.round(avgReturn * 10) / 10,
    avgVolatility: Math.round(avgVolatility * 10) / 10,
    correlation: 0.68,
    totalVolume: "1.8B",
  }

  const radarData = filteredData.map((item) => ({
    name: item.name,
    수익률점수: Math.max(0, Math.min(100, (item.return + 20) * 2.5)),
    안정성점수: Math.max(0, 100 - item.volatility * 2),
    종합점수: Math.max(0, ((item.return + 20) * 2.5 + (100 - item.volatility * 2)) / 2),
  }))

  const handleSort = (key: typeof sortBy) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(key)
      setSortOrder("desc")
    }
  }

  return (
    <Card className="p-6 border-2">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-xl font-bold">자산별 변동률 비교</h3>
            <p className="text-sm text-muted-foreground">선택한 기간 동안의 수익률을 다각도로 분석합니다</p>
          </div>
          <div className="flex gap-2">
            <Button variant={viewMode === "bar" ? "default" : "outline"} size="sm" onClick={() => setViewMode("bar")}>
              <BarChart3 className="w-4 h-4 mr-1" />
              막대
            </Button>
            <Button
              variant={viewMode === "radar" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("radar")}
            >
              <Target className="w-4 h-4 mr-1" />
              레이더
            </Button>
            <Button variant={viewMode === "line" ? "default" : "outline"} size="sm" onClick={() => setViewMode("line")}>
              <Activity className="w-4 h-4 mr-1" />
              추세
            </Button>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => handleSort("return")} className="text-xs">
            수익률 {sortBy === "return" && (sortOrder === "desc" ? "↓" : "↑")}
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleSort("volatility")} className="text-xs">
            변동성 {sortBy === "volatility" && (sortOrder === "desc" ? "↓" : "↑")}
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleSort("name")} className="text-xs">
            이름 {sortBy === "name" && (sortOrder === "desc" ? "↓" : "↑")}
          </Button>
        </div>
      </div>

      {viewMode === "bar" && (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--foreground))", fontSize: 14, fontWeight: 600 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              label={{
                value: "변동률 (%)",
                angle: -90,
                position: "insideLeft",
                style: { fill: "hsl(var(--foreground))" },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                padding: "12px",
              }}
              labelStyle={{ fontWeight: 600, marginBottom: "8px" }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar dataKey="return" name="수익률" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
            <Bar dataKey="volatility" name="변동성" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}

      {viewMode === "radar" && (
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="name" tick={{ fill: "hsl(var(--foreground))", fontSize: 14, fontWeight: 600 }} />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <Radar
              name="수익률 점수"
              dataKey="수익률점수"
              stroke="hsl(var(--chart-1))"
              fill="hsl(var(--chart-1))"
              fillOpacity={0.6}
            />
            <Radar
              name="안정성 점수"
              dataKey="안정성점수"
              stroke="hsl(var(--chart-2))"
              fill="hsl(var(--chart-2))"
              fillOpacity={0.6}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      )}

      {viewMode === "line" && (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--foreground))", fontSize: 14, fontWeight: 600 }}
            />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                padding: "12px",
              }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Line
              type="monotone"
              dataKey="return"
              name="수익률"
              stroke="hsl(var(--chart-1))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--chart-1))", r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="volatility"
              name="변동성"
              stroke="hsl(var(--chart-2))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--chart-2))", r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-br from-chart-1/10 to-chart-1/5 border-chart-1/20">
          <div className="flex items-center gap-2 mb-1">
            {stats.avgReturn >= 0 ? (
              <TrendingUp className="w-4 h-4 text-success" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" />
            )}
            <div className="text-xs text-muted-foreground">평균 수익률</div>
          </div>
          <div className={`text-2xl font-bold ${stats.avgReturn >= 0 ? "text-success" : "text-destructive"}`}>
            {stats.avgReturn >= 0 ? "+" : ""}
            {stats.avgReturn}%
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-chart-2" />
            <div className="text-xs text-muted-foreground">평균 변동성</div>
          </div>
          <div className="text-2xl font-bold text-chart-2">{stats.avgVolatility}%</div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-chart-3" />
            <div className="text-xs text-muted-foreground">상관계수</div>
          </div>
          <div className="text-2xl font-bold text-chart-3">{stats.correlation}</div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-4 h-4 text-chart-4" />
            <div className="text-xs text-muted-foreground">총 거래량</div>
          </div>
          <div className="text-2xl font-bold text-chart-4">{stats.totalVolume}</div>
        </Card>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-3">상세 분석</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-3 font-semibold">자산</th>
                <th className="text-right py-2 px-3 font-semibold">수익률</th>
                <th className="text-right py-2 px-3 font-semibold">변동성</th>
                <th className="text-right py-2 px-3 font-semibold">위험 대비 수익</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => {
                const riskAdjustedReturn = item.volatility !== 0 ? (item.return / item.volatility).toFixed(2) : "N/A"
                return (
                  <tr key={index} className="border-b hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-3 font-medium">{item.name}</td>
                    <td
                      className={`text-right py-3 px-3 font-semibold ${item.return >= 0 ? "text-success" : "text-destructive"}`}
                    >
                      {item.return >= 0 ? "+" : ""}
                      {item.return}%
                    </td>
                    <td className="text-right py-3 px-3">{item.volatility}%</td>
                    <td className="text-right py-3 px-3 font-semibold text-chart-3">{riskAdjustedReturn}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}
