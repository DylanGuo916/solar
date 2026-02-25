"use client"

import { ChevronLeft, Settings, MoreHorizontal, Copy, Check } from "lucide-react"
import { useState } from "react"

interface DashboardHeaderProps {
  siteName: string
  serialNumber: string
  online: boolean
}

export function DashboardHeader({ siteName, serialNumber, online }: DashboardHeaderProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(serialNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground" aria-label="Go back">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <h1 className="text-base font-semibold text-foreground">{siteName}</h1>
          <span
            className={`h-2 w-2 rounded-full ${online ? "bg-primary animate-pulse" : "bg-destructive"}`}
            aria-label={online ? "Online" : "Offline"}
          />
        </div>
        <div className="flex items-center gap-1">
          <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground" aria-label="Settings">
            <Settings className="h-4 w-4" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground" aria-label="More options">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 pb-3">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Copy serial number"
        >
          <span className="font-mono">SN: {serialNumber}</span>
          {copied ? (
            <Check className="h-3 w-3 text-primary" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </button>
        <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
          Inverter
        </span>
      </div>
    </header>
  )
}
