"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useApp } from "@/context/app-context"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function DashboardPage() {
  const { isLoggedIn, user } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  // Generate random readings data
  const generateChartData = () => {
    return Array.from({ length: 12 }, (_, i) => ({
      week: `Week ${i + 1}`,
      avgHealth: Math.floor(Math.random() * 30) + 70,
      avgMoisture: Math.floor(Math.random() * 20) + 60,
      avgHumidity: Math.floor(Math.random() * 25) + 55,
    }))
  }

  const chartData = generateChartData()

  // Calculate average metrics across all plants
  const avgHealth = Math.round(user.plants.reduce((sum, p) => sum + p.health, 0) / user.plants.length)
  const avgHumidity = Math.round(user.plants.reduce((sum, p) => sum + p.humidity, 0) / user.plants.length)
  const avgMoisture = Math.round(user.plants.reduce((sum, p) => sum + p.soilMoisture, 0) / user.plants.length)
  const avgTemp = (user.plants.reduce((sum, p) => sum + p.temperature, 0) / user.plants.length).toFixed(1)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Plant Health Dashboard</h1>
          <p className="text-muted-foreground">Overview of all your plants</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-primary/20">
            <p className="text-sm font-medium text-muted-foreground">Average Health</p>
            <p className="text-4xl font-bold text-primary mt-3">{avgHealth}%</p>
            <p className="text-xs text-muted-foreground mt-2">All plants</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-primary/20">
            <p className="text-sm font-medium text-muted-foreground">Humidity</p>
            <p className="text-4xl font-bold text-blue-600 mt-3">{avgHumidity}%</p>
            <p className="text-xs text-muted-foreground mt-2">Current average</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-primary/20">
            <p className="text-sm font-medium text-muted-foreground">Soil Moisture</p>
            <p className="text-4xl font-bold text-purple-600 mt-3">{avgMoisture}%</p>
            <p className="text-xs text-muted-foreground mt-2">Current average</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-primary/20">
            <p className="text-sm font-medium text-muted-foreground">Temperature</p>
            <p className="text-4xl font-bold text-red-600 mt-3">{avgTemp}°C</p>
            <p className="text-xs text-muted-foreground mt-2">Current average</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Health Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="avgHealth"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorHealth)"
                  name="Avg Health"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Moisture vs Humidity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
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
                  dataKey="avgMoisture"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 3 }}
                  name="Soil Moisture"
                />
                <Line
                  type="monotone"
                  dataKey="avgHumidity"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: "#f59e0b", r: 3 }}
                  name="Humidity"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Plant Stats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Plant Statistics</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Plant</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Health</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Humidity</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Moisture</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Temperature</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Location</th>
                </tr>
              </thead>
              <tbody>
                {user.plants.map((plant) => (
                  <tr key={plant.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="py-3 px-4 font-medium text-foreground">{plant.name}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary transition-all" style={{ width: `${plant.health}%` }} />
                        </div>
                        <span className="text-sm font-medium text-foreground">{plant.health}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-foreground">{plant.humidity}%</td>
                    <td className="py-3 px-4 text-foreground">{plant.soilMoisture}%</td>
                    <td className="py-3 px-4 text-foreground">{plant.temperature}°C</td>
                    <td className="py-3 px-4 text-muted-foreground">{plant.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  )
}
