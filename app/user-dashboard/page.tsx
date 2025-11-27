"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useApp } from "@/context/app-context"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function UserDashboardPage() {
  const { isLoggedIn, user, setIsLoggedIn, setUser } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">User Profile</h1>
          <p className="text-muted-foreground">Manage your account settings</p>
        </div>

        {/* Profile Info Card */}
        <Card className="p-8 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8 pb-8 border-b border-border">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
              <p className="text-sm text-muted-foreground mt-2">Member ID: {user.id}</p>
            </div>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-secondary rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Total Plants</p>
              <p className="text-3xl font-bold text-foreground mt-2">{user.plants.length}</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Average Health</p>
              <p className="text-3xl font-bold text-primary mt-2">
                {Math.round(user.plants.reduce((sum, p) => sum + p.health, 0) / user.plants.length)}%
              </p>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <p className="text-sm font-medium text-muted-foreground">Member Since</p>
              <p className="text-lg font-bold text-foreground mt-2">2024</p>
            </div>
          </div>
        </Card>

        {/* Edit Profile Section */}
        <Card className="p-8 mb-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Edit Profile</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <Input type="text" value={user.name} disabled className="w-full bg-secondary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <Input type="email" value={user.email} disabled className="w-full bg-secondary" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground italic">* Demo mode: Profile fields are read-only</p>
          </form>
        </Card>

        {/* Plants Overview */}
        <Card className="p-8 mb-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Your Plants</h3>
          <div className="space-y-4">
            {user.plants.map((plant) => (
              <div
                key={plant.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div>
                  <p className="font-semibold text-foreground">{plant.name}</p>
                  <p className="text-sm text-muted-foreground">{plant.location}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Health</p>
                    <p className="font-bold text-primary">{plant.health}%</p>
                  </div>
                  <Button
                    onClick={() => router.push(`/plant/${plant.id}`)}
                    variant="outline"
                    className="text-primary border-primary hover:bg-primary/10"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="p-8 border-red-200 bg-red-50">
          <h3 className="text-xl font-bold text-red-700 mb-4">Account</h3>
          <p className="text-muted-foreground mb-6">Sign out of your account</p>
          <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white font-semibold">
            Sign Out
          </Button>
        </Card>
      </main>
    </div>
  )
}
