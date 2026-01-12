"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import {
  TrendingUp,
  BarChart3,
  Target,
  Sparkles,
  ArrowRight,
  Check,
  DollarSign,
  Bitcoin,
  Home,
  Globe,
} from "lucide-react"
import Image from "next/image"

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const router = useRouter()

  const steps = [
    {
      title: "종합 자산 시장 인사이트에 오신 것을 환영합니다",
      description: "여러 자산군을 한눈에 비교하고, 지금 어디에 돈이 몰리고 있는지 확인하세요",
      icon: <Sparkles className="w-12 h-12 text-chart-1" />,
      image: "abstract financial dashboard",
      features: ["실시간 자산 시장 데이터", "다양한 자산군 통합 비교", "AI 기반 인사이트 제공"],
    },
    {
      title: "4가지 주요 자산을 추적합니다",
      description: "금, 암호화폐, 환율, 부동산 시장을 실시간으로 모니터링",
      icon: <BarChart3 className="w-12 h-12 text-chart-2" />,
      image: "four asset types visualization",
      features: [
        { icon: <DollarSign className="w-6 h-6" />, name: "금 (GOLD)", desc: "안전자산의 대표" },
        { icon: <Bitcoin className="w-6 h-6" />, name: "암호화폐 (BTC)", desc: "디지털 자산" },
        { icon: <Globe className="w-6 h-6" />, name: "환율 (USD/KRW)", desc: "외환 시장" },
        { icon: <Home className="w-6 h-6" />, name: "부동산", desc: "실물 자산" },
      ],
    },
    {
      title: "강력한 분석 도구",
      description: "히트맵, 차트, 비교 분석으로 현명한 투자 결정을 내리세요",
      icon: <Target className="w-12 h-12 text-chart-3" />,
      image: "data visualization tools",
      features: [
        "실시간 시장 히트맵으로 핫 마켓 파악",
        "자산별 상세 차트와 트렌드 분석",
        "다각도 비교 분석 (막대, 레이더, 추세)",
      ],
    },
    {
      title: "시작할 준비가 되셨나요?",
      description: "지금 바로 시장 인사이트를 확인해보세요",
      icon: <TrendingUp className="w-12 h-12 text-chart-4" />,
      image: "ready to start trading",
      features: ["설치나 가입 필요 없음", "완전 무료 사용", "즉시 시작 가능"],
    },
  ]

  const currentStepData = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      localStorage.setItem("onboarding_completed", "true")
      router.push("/")
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleSkip = () => {
    localStorage.setItem("onboarding_completed", "true")
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image src="/tilt-logo.png" alt="TILT" width={150} height={50} className="h-12 w-auto" />
        </div>

        <Card className="p-8 md:p-12 shadow-2xl border-2">
          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full transition-all ${
                  index === currentStep ? "bg-chart-1" : index < currentStep ? "bg-chart-1/50" : "bg-muted"
                }`}
              />
            ))}
          </div>

          {/* Content */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">{currentStepData.icon}</div>
            <h1 className="text-3xl font-bold mb-3 text-balance">{currentStepData.title}</h1>
            <p className="text-muted-foreground text-lg text-balance">{currentStepData.description}</p>
          </div>

          {/* Image placeholder */}
          <div className="mb-8 rounded-lg overflow-hidden bg-gradient-to-br from-chart-1/20 to-chart-3/20 aspect-video flex items-center justify-center">
            <img
              src={`/.jpg?height=400&width=600&query=${encodeURIComponent(currentStepData.image)}`}
              alt={currentStepData.image}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Features */}
          <div className="space-y-3 mb-8">
            {currentStep === 1 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(currentStepData.features as Array<{ icon: React.ReactNode; name: string; desc: string }>).map(
                  (feature, index) => (
                    <Card key={index} className="p-4 bg-accent/30 border-accent flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-chart-1/20 flex items-center justify-center flex-shrink-0">
                        {feature.icon}
                      </div>
                      <div>
                        <div className="font-semibold">{feature.name}</div>
                        <div className="text-sm text-muted-foreground">{feature.desc}</div>
                      </div>
                    </Card>
                  ),
                )}
              </div>
            ) : (
              (currentStepData.features as string[]).map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-accent/30">
                  <div className="w-6 h-6 rounded-full bg-chart-1 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-between">
            <Button variant="ghost" onClick={handleSkip} size="lg">
              건너뛰기
            </Button>
            <Button onClick={handleNext} size="lg" className="min-w-[140px]">
              {isLastStep ? "시작하기" : "다음"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>

        {/* Step indicator */}
        <div className="text-center mt-6 text-sm text-muted-foreground">
          {currentStep + 1} / {steps.length}
        </div>
      </div>
    </div>
  )
}
