"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useApp } from "@/context/app-context"

export default function Home() {
  const { isLoggedIn } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    } else {
      router.push("/home")
    }
  }, [isLoggedIn, router])

  return null
}
