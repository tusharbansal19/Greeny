"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useApp } from "@/context/app-context"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export default function PlantDetailPage() {
  const { isLoggedIn, user } = useApp()
  const router = useRouter()
  const params = useParams()
  const plantId = params.id as string

  const plant = user?.plants.find((p) => p.id === plantId)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
    if (!plant) {
      router.push("/home")
    }
  }, [isLoggedIn, router, plant])

  if (!plant) {
    return null
  }

  // Sample chart data
  const healthData = [
    { day: "Mon", health: 75 },
    { day: "Tue", health: 78 },
    { day: "Wed", health: 82 },
    { day: "Thu", health: 80 },
    { day: "Fri", health: 85 },
    { day: "Sat", health: 88 },
    { day: "Sun", health: 85 },
  ]

  const moistureData = [
    { day: "Mon", moisture: 60 },
    { day: "Tue", moisture: 65 },
    { day: "Wed", moisture: 70 },
    { day: "Thu", moisture: 68 },
    { day: "Fri", moisture: 72 },
    { day: "Sat", moisture: 75 },
    { day: "Sun", moisture: 70 },
  ]

  const environmentData = [
    { name: "Humidity", value: plant.humidity, fill: "#22c55e" },
    { name: "Temperature", value: plant.temperature, fill: "#16a34a" },
    { name: "Light", value: Math.floor(plant.lightLevel / 100), fill: "#4ade80" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Button
          onClick={() => router.back()}
          variant="outline"
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          ← Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Plant Image & Info */}
          <Card className="lg:col-span-1 p-6 flex flex-col">
            <img
              src={plant.image || "/placeholder.svg"}
              alt={plant.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <h1 className="text-2xl font-bold text-foreground mb-2">{plant.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all" style={{ width: `${plant.health}%` }} />
              </div>
              <span className="text-lg font-semibold text-primary">{plant.health}%</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">Health Status</p>

            <div className="space-y-3 flex-1">
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="font-semibold text-foreground">{plant.location}</p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Last Watered</p>
                <p className="font-semibold text-foreground">{plant.lastWatered}</p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Next Watering</p>
                <p className="font-semibold text-foreground">{plant.nextWatering}</p>
              </div>
            </div>
          </Card>

          {/* Metrics Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
                <p className="text-xs text-blue-600 font-semibold">Humidity</p>
                <p className="text-3xl font-bold text-blue-700 mt-2">{plant.humidity}%</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-red-50 to-red-100">
                <p className="text-xs text-red-600 font-semibold">Temperature</p>
                <p className="text-3xl font-bold text-red-700 mt-2">{plant.temperature}°C</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100">
                <p className="text-xs text-yellow-600 font-semibold">Light Level</p>
                <p className="text-3xl font-bold text-yellow-700 mt-2">{plant.lightLevel} lux</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
                <p className="text-xs text-purple-600 font-semibold">Soil Moisture</p>
                <p className="text-3xl font-bold text-purple-700 mt-2">{plant.soilMoisture}%</p>
              </Card>
            </div>

            {/* Environment Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Environment Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={environmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {environmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Plant Health Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={healthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="health"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: "#22c55e", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Soil Moisture Levels</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={moistureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="moisture" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </main>
    </div>
  )
}
