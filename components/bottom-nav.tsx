"use client"

import { Zap, BarChart3, Clock, Settings, Home } from "lucide-react"
import { useState } from "react"

const navItems = [
  { icon: Zap, label: "Monitor" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Clock, label: "History" },
  { icon: Settings, label: "Settings" },
  { icon: Home, label: "Home" },
]

export function BottomNav() {
  const [active, setActive] = useState(0)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md" aria-label="Main navigation">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-2">
        {navItems.map((item, index) => {
          const isActive = active === index
          return (
            <button
              key={item.label}
              onClick={() => setActive(index)}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : ""}`} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
