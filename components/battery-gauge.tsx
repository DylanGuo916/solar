"use client"

interface BatteryGaugeProps {
  percent: number
}

export function BatteryGauge({ percent }: BatteryGaugeProps) {
  const clampedPercent = Math.min(100, Math.max(0, percent))
  const strokeDasharray = 2 * Math.PI * 44
  const strokeDashoffset = strokeDasharray - (clampedPercent / 100) * strokeDasharray

  const getColor = () => {
    if (clampedPercent <= 20) return "var(--color-destructive)"
    if (clampedPercent <= 50) return "var(--chart-3)"
    return "var(--color-primary)"
  }

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="100" height="100" viewBox="0 0 100 100" aria-label={`Battery at ${clampedPercent}%`}>
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="6"
        />
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke={getColor()}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 50 50)"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-foreground">{clampedPercent}%</span>
        <span className="text-[10px] text-muted-foreground">Battery</span>
      </div>
    </div>
  )
}
