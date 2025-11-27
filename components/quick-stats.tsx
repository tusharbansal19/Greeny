"use client"

import { Leaf, Droplet, AlertCircle, TrendingUp } from "lucide-react"
import type { User } from "@/context/app-context"

interface QuickStatsProps {
  user: User
}

export default function QuickStats({ user }: QuickStatsProps) {
  const totalPlants = user.plants.length
  const avgHealth = Math.round(user.plants.reduce((sum, p) => sum + p.health, 0) / totalPlants)
  const needsWatering = user.plants.filter((p) => p.soilMoisture < 40).length
  const healthyPlants = user.plants.filter((p) => p.health >= 80).length

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {/* Total Plants */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 md:p-6 border border-primary/20">
        <div className="flex items-center justify-between mb-2">
          <Leaf className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          <span className="text-2xl md:text-3xl font-bold text-primary">{totalPlants}</span>
        </div>
        <p className="text-xs md:text-sm text-muted-foreground font-medium">Total Plants</p>
      </div>

      {/* Average Health */}
      <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-4 md:p-6 border border-accent/20">
        <div className="flex items-center justify-between mb-2">
          <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-accent" />
          <span className="text-2xl md:text-3xl font-bold text-accent">{avgHealth}%</span>
        </div>
        <p className="text-xs md:text-sm text-muted-foreground font-medium">Avg Health</p>
      </div>

      {/* Needs Watering */}
      <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg p-4 md:p-6 border border-blue-200">
        <div className="flex items-center justify-between mb-2">
          <Droplet className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
          <span className="text-2xl md:text-3xl font-bold text-blue-600">{needsWatering}</span>
        </div>
        <p className="text-xs md:text-sm text-blue-700 font-medium">Needs Water</p>
      </div>

      {/* Healthy Plants */}
      <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-lg p-4 md:p-6 border border-green-200">
        <div className="flex items-center justify-between mb-2">
          <AlertCircle className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
          <span className="text-2xl md:text-3xl font-bold text-green-600">{healthyPlants}</span>
        </div>
        <p className="text-xs md:text-sm text-green-700 font-medium">Healthy</p>
      </div>
    </div>
  )
}
