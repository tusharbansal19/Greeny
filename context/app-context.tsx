"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface Plant {
  id: string
  name: string
  type: "apple" | "pear" | "rose"
  image: string
  health: number
  humidity: number
  temperature: number
  soilMoisture: number
  lightLevel: number
  lastWatered: string
  nextWatering: string
  location: string
}

export interface User {
  id: string
  name: string
  email: string
  plants: Plant[]
}

interface AppContextType {
  user: User | null
  setUser: (user: User | null) => void
  isLoggedIn: boolean
  setIsLoggedIn: (value: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// Dummy data
const DUMMY_PLANTS: Plant[] = [
  {
    id: "1",
    name: "Apple Tree",
    type: "apple",
    image: "/apple-tree-in-pot.jpg",
    health: 85,
    humidity: 65,
    temperature: 22,
    soilMoisture: 70,
    lightLevel: 8000,
    lastWatered: "2 hours ago",
    nextWatering: "Tomorrow at 8 AM",
    location: "Garden",
  },
  {
    id: "2",
    name: "Pear Plant",
    type: "pear",
    image: "/pear-plant.jpg",
    health: 92,
    humidity: 72,
    temperature: 23,
    soilMoisture: 75,
    lightLevel: 9000,
    lastWatered: "1 hour ago",
    nextWatering: "In 2 days",
    location: "Balcony",
  },
  {
    id: "3",
    name: "Beautiful Rose",
    type: "rose",
    image: "/single-red-rose.png",
    health: 78,
    humidity: 58,
    temperature: 21,
    soilMoisture: 65,
    lightLevel: 7500,
    lastWatered: "4 hours ago",
    nextWatering: "In 1 day",
    location: "Windowsill",
  },
]

const DUMMY_USER: User = {
  id: "user-001",
  name: "Tushar Bansal",
  email: "tushar.bansal@example.com",
  plants: DUMMY_PLANTS,
}

export { DUMMY_USER }

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return <AppContext.Provider value={{ user, setUser, isLoggedIn, setIsLoggedIn }}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within AppProvider")
  }
  return context
}
