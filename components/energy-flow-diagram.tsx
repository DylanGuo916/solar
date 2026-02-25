"use client"

import { Sun, Battery, Home, Zap } from "lucide-react"

interface EnergyFlowProps {
  solarPower: number
  batteryPercent: number
  loadPower: number
  gridConnected: boolean
  gridPower: number
}

function AnimatedFlowLine({
  x1,
  y1,
  x2,
  y2,
  active,
  reverse = false,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  active: boolean
  reverse?: boolean
}) {
  const dx = x2 - x1
  const dy = y2 - y1
  const length = Math.sqrt(dx * dx + dy * dy)

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={active ? "var(--color-primary)" : "var(--color-border)"}
        strokeWidth="2"
        strokeDasharray={active ? "6 4" : "4 4"}
        opacity={active ? 0.8 : 0.3}
      >
        {active && (
          <animate
            attributeName="stroke-dashoffset"
            from={reverse ? "0" : String(length)}
            to={reverse ? String(length) : "0"}
            dur="2s"
            repeatCount="indefinite"
          />
        )}
      </line>
      {active && (
        <>
          <circle r="3" fill="var(--color-primary)">
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              path={`M${reverse ? x2 : x1},${reverse ? y2 : y1} L${reverse ? x1 : x2},${reverse ? y1 : y2}`}
            />
          </circle>
          <circle r="3" fill="var(--color-primary)" opacity="0.4">
            <animateMotion
              dur="2s"
              repeatCount="indefinite"
              begin="1s"
              path={`M${reverse ? x2 : x1},${reverse ? y2 : y1} L${reverse ? x1 : x2},${reverse ? y1 : y2}`}
            />
          </circle>
        </>
      )}
    </g>
  )
}

export function EnergyFlowDiagram({
  solarPower,
  batteryPercent,
  loadPower,
  gridConnected,
  gridPower,
}: EnergyFlowProps) {
  const solarActive = solarPower > 0
  const loadActive = loadPower > 0
  const gridActive = gridConnected && gridPower > 0

  return (
    <div className="relative w-full rounded-xl bg-card border border-border p-6">
      <svg viewBox="0 0 360 280" className="w-full h-auto" aria-label="Energy flow diagram showing power distribution between solar, battery, grid, and home">
        {/* Flow lines */}
        <AnimatedFlowLine x1={90} y1={60} x2={180} y2={140} active={solarActive} />
        <AnimatedFlowLine x1={270} y1={60} x2={180} y2={140} active={gridActive} />
        <AnimatedFlowLine x1={180} y1={140} x2={90} y2={230} active={batteryPercent < 100 && solarActive} />
        <AnimatedFlowLine x1={180} y1={140} x2={270} y2={230} active={loadActive} />

        {/* Solar Panel Node */}
        <g className="cursor-pointer">
          <circle cx={90} cy={60} r={36} fill="var(--color-secondary)" stroke="var(--color-primary)" strokeWidth={solarActive ? 2 : 1} opacity={solarActive ? 1 : 0.5} />
          <foreignObject x={66} y={36} width={48} height={48}>
            <div className="flex items-center justify-center h-full">
              <Sun className="w-6 h-6 text-primary" />
            </div>
          </foreignObject>
          <text x={90} y={112} textAnchor="middle" fill="var(--color-foreground)" fontSize="13" fontWeight="600">
            Solar
          </text>
          <text x={90} y={128} textAnchor="middle" fill="var(--color-primary)" fontSize="12" fontWeight="700">
            {solarPower}W
          </text>
        </g>

        {/* Grid Node */}
        <g className="cursor-pointer">
          <circle cx={270} cy={60} r={36} fill="var(--color-secondary)" stroke={gridConnected ? "var(--color-primary)" : "var(--color-border)"} strokeWidth={gridActive ? 2 : 1} opacity={gridConnected ? 1 : 0.4} />
          <foreignObject x={246} y={36} width={48} height={48}>
            <div className="flex items-center justify-center h-full">
              <Zap className={`w-6 h-6 ${gridConnected ? "text-primary" : "text-muted-foreground"}`} />
            </div>
          </foreignObject>
          <text x={270} y={112} textAnchor="middle" fill="var(--color-foreground)" fontSize="13" fontWeight="600">
            Grid
          </text>
          <text x={270} y={128} textAnchor="middle" fill={gridConnected ? "var(--color-primary)" : "var(--color-muted-foreground)"} fontSize="12" fontWeight="700">
            {gridConnected ? `${gridPower}W` : "Offline"}
          </text>
        </g>

        {/* Center Inverter Node */}
        <g>
          <rect x={152} y={112} width={56} height={56} rx={12} fill="var(--color-primary)" opacity="0.15" stroke="var(--color-primary)" strokeWidth="1.5" />
          <text x={180} y={144} textAnchor="middle" fill="var(--color-primary)" fontSize="11" fontWeight="700">
            INV
          </text>
        </g>

        {/* Battery Node */}
        <g className="cursor-pointer">
          <circle cx={90} cy={230} r={36} fill="var(--color-secondary)" stroke="var(--color-primary)" strokeWidth="2" />
          <foreignObject x={66} y={206} width={48} height={48}>
            <div className="flex items-center justify-center h-full">
              <Battery className="w-6 h-6 text-primary" />
            </div>
          </foreignObject>
          <text x={90} y={52} textAnchor="middle" fill="var(--color-foreground)" fontSize="13" fontWeight="600" transform="translate(0, 224)">
            Battery
          </text>
          <text x={90} y={68} textAnchor="middle" fill="var(--color-primary)" fontSize="12" fontWeight="700" transform="translate(0, 224)">
            {batteryPercent}%
          </text>
        </g>

        {/* Load Node */}
        <g className="cursor-pointer">
          <circle cx={270} cy={230} r={36} fill="var(--color-secondary)" stroke={loadActive ? "var(--color-primary)" : "var(--color-border)"} strokeWidth={loadActive ? 2 : 1} />
          <foreignObject x={246} y={206} width={48} height={48}>
            <div className="flex items-center justify-center h-full">
              <Home className={`w-6 h-6 ${loadActive ? "text-primary" : "text-muted-foreground"}`} />
            </div>
          </foreignObject>
          <text x={270} y={52} textAnchor="middle" fill="var(--color-foreground)" fontSize="13" fontWeight="600" transform="translate(0, 224)">
            Load
          </text>
          <text x={270} y={68} textAnchor="middle" fill="var(--color-primary)" fontSize="12" fontWeight="700" transform="translate(0, 224)">
            {loadPower}W
          </text>
        </g>
      </svg>
    </div>
  )
}
