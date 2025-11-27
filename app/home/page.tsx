"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useApp } from "@/context/app-context"
import Navigation from "@/components/navigation"
import BottomNavigation from "@/components/bottom-navigation"
import PlantCard from "@/components/plant-card"
import QuickStats from "@/components/quick-stats"

export default function HomePage() {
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

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-12">
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-2">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{user.name}</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">Keep your plants healthy and thriving</p>
        </div>

        <QuickStats user={user} />

        <div className="mt-10 md:mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Your Plants</h2>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">
              {user.plants.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {user.plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6 md:p-8 border border-primary/20">
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">Plant Care Tip</h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Most indoor plants prefer indirect light and consistent moisture. Check your plants' soil daily and water
            when the top inch feels dry.
          </p>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}
