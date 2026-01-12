"use client"

import { Button } from "@/components/ui/button"
import { DollarSign, Bitcoin, Home, Banknote } from "lucide-react"

interface AssetSelectorProps {
  selected: string[]
  onChange: (selected: string[]) => void
}

const assets = [
  { id: "gold", label: "금", icon: DollarSign },
  { id: "crypto", label: "암호화폐", icon: Bitcoin },
  { id: "real-estate", label: "부동산", icon: Home },
  { id: "forex", label: "환율", icon: Banknote },
]

export function AssetSelector({ selected, onChange }: AssetSelectorProps) {
  const toggleAsset = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id))
    } else {
      onChange([...selected, id])
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {assets.map((asset) => {
        const Icon = asset.icon
        const isSelected = selected.includes(asset.id)

        return (
          <Button
            key={asset.id}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => toggleAsset(asset.id)}
            className="gap-2"
          >
            <Icon className="w-4 h-4" />
            {asset.label}
          </Button>
        )
      })}
    </div>
  )
}
