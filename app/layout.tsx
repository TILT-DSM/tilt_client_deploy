import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "종합 자산 시장 인사이트 | 지금 어디에 돈이 몰리고 있는가?",
  description: "금, 주식, 암호화폐, 부동산, 환율 등 여러 자산군을 통합 비교·분석하는 실시간 대시보드",
  keywords: ["자산 분석", "시장 인사이트", "투자", "금융 대시보드", "자산 비교"],
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
