"use client"

import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Droplet, Thermometer, Wind } from "lucide-react"
import type { Plant } from "@/context/app-context"

interface PlantCardProps {
  plant: Plant
}

export default function PlantCard({ plant }: PlantCardProps) {
  const router = useRouter()

  const getHealthColor = (health: number) => {
    if (health >= 80) return "from-green-400 to-green-600"
    if (health >= 60) return "from-yellow-400 to-yellow-600"
    return "from-red-400 to-red-600"
  }

  return (
    <Card
      className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={() => router.push(`/plant/${plant.id}`)}
    >
      <div className="relative h-40 sm:h-48 overflow-hidden bg-secondary">
        <img
          src={plant.image || "/placeholder.svg"}
          alt={plant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
          <span className="text-xs font-semibold text-foreground">{plant.health}%</span>
        </div>
      </div>

      <div className="p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{plant.name}</h3>
        <p className="text-xs md:text-sm text-muted-foreground mb-4">{plant.location}</p>

        <div className="mb-5">
          <div className="flex justify-between items-center mb-2">
            <p className="text-xs font-semibold text-muted-foreground">Health Status</p>
            <span className="text-xs md:text-sm font-bold text-primary">{plant.health}%</span>
          </div>
          <div className="w-full h-3 md:h-4 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${getHealthColor(plant.health)} transition-all duration-500`}
              style={{ width: `${plant.health}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-5">
          <div className="bg-secondary rounded-lg p-3 text-center hover:bg-secondary/80 transition-colors">
            <Droplet className="w-4 h-4 md:w-5 md:h-5 mx-auto text-primary mb-1" />
            <p className="text-xs text-muted-foreground">Moisture</p>
            <p className="text-sm md:text-base font-bold text-foreground">{plant.soilMoisture}%</p>
          </div>
          <div className="bg-secondary rounded-lg p-3 text-center hover:bg-secondary/80 transition-colors">
            <Thermometer className="w-4 h-4 md:w-5 md:h-5 mx-auto text-orange-500 mb-1" />
            <p className="text-xs text-muted-foreground">Temp</p>
            <p className="text-sm md:text-base font-bold text-foreground">{plant.temperature}°C</p>
          </div>
          <div className="bg-secondary rounded-lg p-3 text-center hover:bg-secondary/80 transition-colors">
            <Wind className="w-4 h-4 md:w-5 md:h-5 mx-auto text-blue-500 mb-1" />
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-sm md:text-base font-bold text-foreground">{plant.humidity}%</p>
          </div>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 text-sm md:text-base"
          onClick={(e) => {
            e.stopPropagation()
            router.push(`/plant/${plant.id}`)
          }}
        >
          View Details
        </Button>
      </div>
    </Card>
  )
}
