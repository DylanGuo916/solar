"use client"

import { useState, useEffect } from "react"
import {
  Battery,
  BatteryCharging,
  Zap,
  Sun,
  ArrowRight,
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"
import { EnergyFlowDiagram } from "@/components/energy-flow-diagram"
import { StatCard } from "@/components/stat-card"
import { BatteryGauge } from "@/components/battery-gauge"
import { BottomNav } from "@/components/bottom-nav"

const INITIAL_DATA = {
  solarPower: 486,
  batteryPercent: 32,
  batteryVoltage: 51.4,
  batteryCurrent: 0.0,
  loadPower: 419,
  outputPower: 0.42,
  pvInputPower: 0.49,
  gridConnected: false,
  gridPower: 0,
}

function useSimulatedData() {
  const [data, setData] = useState(INITIAL_DATA)

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const solarFluctuation = Math.random() * 30 - 15
        const loadFluctuation = Math.random() * 20 - 10
        const newSolar = Math.max(0, Math.round(prev.solarPower + solarFluctuation))
        const newLoad = Math.max(100, Math.round(prev.loadPower + loadFluctuation))
        const newPvInput = Math.max(0, +(newSolar / 1000).toFixed(2))
        const newOutputPower = Math.max(0, +(newLoad / 1000).toFixed(2))
        const batteryDelta = (newSolar - newLoad) > 0 ? 0.1 : -0.05
        const newBattery = Math.min(100, Math.max(5, +(prev.batteryPercent + batteryDelta).toFixed(2)))
        const newVoltage = +(48 + (newBattery / 100) * 6).toFixed(2)
        const newCurrent = +(Math.abs(batteryDelta) * 10).toFixed(2)

        return {
          ...prev,
          solarPower: newSolar,
          loadPower: newLoad,
          batteryPercent: +newBattery.toFixed(2),
          batteryVoltage: newVoltage,
          batteryCurrent: newCurrent,
          pvInputPower: newPvInput,
          outputPower: newOutputPower,
        }
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return data
}

export default function SolarDashboard() {
  const data = useSimulatedData()

  return (
    <div className="min-h-screen bg-background pb-20">
      <DashboardHeader
        siteName="My Home"
        serialNumber="Q00212626844040925"
        online
      />

      <main className="mx-auto max-w-lg px-4 py-4">
        {/* Energy Flow Diagram */}
        <EnergyFlowDiagram
          solarPower={data.solarPower}
          batteryPercent={Math.round(data.batteryPercent)}
          loadPower={data.loadPower}
          gridConnected={data.gridConnected}
          gridPower={data.gridPower}
        />

        {/* Battery Gauge + Quick Stats */}
        <div className="mt-4 flex items-center gap-4 rounded-xl bg-card border border-border p-4">
          <BatteryGauge percent={Math.round(data.batteryPercent)} />
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Voltage</span>
              <span className="text-sm font-semibold text-foreground">
                {data.batteryVoltage}
                <span className="text-xs text-muted-foreground ml-0.5">V</span>
              </span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Current</span>
              <span className="text-sm font-semibold text-foreground">
                {data.batteryCurrent}
                <span className="text-xs text-muted-foreground ml-0.5">A</span>
              </span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Status</span>
              <span className="text-xs font-medium text-primary">
                {data.solarPower > data.loadPower ? "Charging" : "Discharging"}
              </span>
            </div>
          </div>
        </div>

        {/* Settings Link */}
        <button className="mt-4 flex w-full items-center justify-end gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80">
          Parameter Settings
          <ArrowRight className="h-3 w-3" />
        </button>

        {/* Stat Cards Grid */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <StatCard
            icon={<Battery className="h-4 w-4" />}
            value={data.batteryPercent.toFixed(2)}
            unit="%"
            label="Battery Capacity"
          />
          <StatCard
            icon={<BatteryCharging className="h-4 w-4" />}
            value={data.batteryCurrent.toFixed(2)}
            unit="A"
            label="Battery Current"
          />
          <StatCard
            icon={<Zap className="h-4 w-4" />}
            value={data.batteryVoltage.toFixed(2)}
            unit="V"
            label="Battery Voltage"
          />
          <StatCard
            icon={<Zap className="h-4 w-4" />}
            value={data.outputPower.toFixed(2)}
            unit="kW"
            label="Output Power"
          />
          <StatCard
            icon={<Sun className="h-4 w-4" />}
            value={data.pvInputPower.toFixed(2)}
            unit="kW"
            label="PV Input Power"
          />
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
