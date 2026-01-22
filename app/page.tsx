"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, ArrowDownRight, DollarSign, Bitcoin, Home, Sparkles, BarChart3 } from "lucide-react"
import { AssetChart } from "@/components/asset-chart"
import { MarketHeatmap } from "@/components/market-heatmap"
import { AssetComparison } from "@/components/asset-comparison"
import { TimeRangeSelector } from "@/components/time-range-selector"
import { AssetSelector } from "@/components/asset-selector"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import Image from "next/image"
import { AssetCard } from "@/components/asset-card"
import { useRouter } from "next/navigation"

export default function AssetInsightPlatform() {
  const [timeRange, setTimeRange] = useState("1D")
  const [selectedAssets, setSelectedAssets] = useState(["gold", "crypto", "forex", "real-estate"])
  const router = useRouter()

  useEffect(() => {
    const onboardingCompleted = localStorage.getItem("onboarding_completed")
    if (!onboardingCompleted) {
      router.push("/onboarding")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/tilt-logo.png" alt="TILT" width={120} height={40} className="h-10 w-auto" priority />
              <div className="ml-2">
                <h1 className="text-xl font-bold text-balance">종합 자산 시장 인사이트</h1>
                <p className="text-sm text-muted-foreground">지금은 어디에 돈이 몰리고 있는가?</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Asset Selector */}
        <AssetSelector selected={selectedAssets} onChange={setSelectedAssets} />

        {/* Asset Cards Grid */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-chart-1" />
            <h2 className="text-lg font-semibold">실시간 자산 현황</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedAssets.includes("gold") && <AssetCard type="gold" timeRange={timeRange} />}
            {selectedAssets.includes("crypto") && <AssetCard type="crypto" timeRange={timeRange} />}
            {selectedAssets.includes("forex") && <AssetCard type="forex" timeRange={timeRange} />}
            {selectedAssets.includes("real-estate") && <AssetCard type="real-estate" timeRange={timeRange} />}
          </div>
        </section>

        {/* Top Movers Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-chart-1" />
            <h2 className="text-lg font-semibold">오늘의 핫 마켓</h2>
          </div>
          <MarketHeatmap timeRange={timeRange} selectedAssets={selectedAssets} />
        </section>

        {/* Detailed Charts Grid */}
        <section>
          <h2 className="text-lg font-semibold mb-4">자산별 상세 분석</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {selectedAssets.includes("gold") && (
              <AssetChart
                title="금 (GOLD)"
                icon={<DollarSign className="w-5 h-5" />}
                asset="gold"
                timeRange={timeRange}
              />
            )}
            {selectedAssets.includes("crypto") && (
              <AssetChart
                title="암호화폐 (BTC)"
                icon={<Bitcoin className="w-5 h-5" />}
                asset="crypto"
                timeRange={timeRange}
              />
            )}
            {selectedAssets.includes("forex") && (
              <AssetChart
                title="환율 (USD/KRW)"
                icon={<DollarSign className="w-5 h-5" />}
                asset="forex"
                timeRange={timeRange}
              />
            )}
            {selectedAssets.includes("real-estate") && (
              <AssetChart
                title="부동산 지수"
                icon={<Home className="w-5 h-5" />}
                asset="real-estate"
                timeRange={timeRange}
              />
            )}
          </div>
        </section>

        {/* Comparative Analysis */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-chart-3" />
            <h2 className="text-lg font-semibold">자산 비교 분석</h2>
            <span className="text-xs text-muted-foreground ml-2">다각도 비교 및 상세 분석</span>
          </div>
          <AssetComparison timeRange={timeRange} selectedAssets={selectedAssets} />
        </section>

        {/* AI Insights */}
        <section>
          <Card className="p-6 bg-accent/20 border-accent">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-chart-1/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-chart-1" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-2">AI 인사이트</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    <span>
                      환율이 지난 24시간 동안 <span className="text-success font-medium">+4.0%</span> 상승하며 가장 높은
                      변동률을 기록했습니다.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-chart-1 mt-0.5 flex-shrink-0" />
                    <span>금 가격이 안정적인 상승세를 보이고 있으며, 안전자산 선호도가 증가하고 있습니다.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowDownRight className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                    <span>
                      부동산 지수는 <span className="text-destructive font-medium">-1.23%</span> 하락하며 조정 국면에
                      진입했습니다.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <BarChart3 className="w-4 h-4 text-chart-2 mt-0.5 flex-shrink-0" />
                    <span>
                      암호화폐는 <span className="text-destructive font-medium">-0.87%</span> 소폭 하락했으나, 거래량은
                      여전히 높은 수준을 유지하고 있습니다.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-12">
        <div className="container mx-auto px-4 py-6">
          <p className="text-sm text-muted-foreground text-center">
            실시간 API 연동 완료 | TILT 종합 자산 시장 인사이트 플랫폼
          </p>
        </div>
      </footer>

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  )
}
