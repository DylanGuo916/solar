"use client"

import type { ReactNode } from "react"

interface StatCardProps {
  icon: ReactNode
  value: string
  unit: string
  label: string
}

export function StatCard({ icon, value, unit, label }: StatCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-card border border-border p-4 transition-colors hover:border-primary/30">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-bold text-foreground tracking-tight">{value}</span>
          <span className="text-xs font-medium text-muted-foreground">{unit}</span>
        </div>
        <p className="text-xs text-muted-foreground truncate">{label}</p>
      </div>
    </div>
  )
}
