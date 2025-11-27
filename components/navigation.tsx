"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useApp } from "@/context/app-context"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const router = useRouter()
  const pathname = usePathname()
  const { user, setIsLoggedIn, setUser } = useApp()

  const isActive = (path: string) => pathname === path

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
    router.push("/login")
  }

  return (
    <nav className="bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-foreground">Greenly</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <Link href="/home">
            <Button
              variant="ghost"
              className={`${
                isActive("/home") ? "bg-primary/10 text-primary font-semibold" : "text-foreground hover:bg-secondary"
              }`}
            >
              Home
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button
              variant="ghost"
              className={`${
                isActive("/dashboard")
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              Dashboard
            </Button>
          </Link>
          <Link href="/user-dashboard">
            <Button
              variant="ghost"
              className={`${
                isActive("/user-dashboard")
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              Profile
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-sm text-muted-foreground">{user?.name}</span>
          <Button
            onClick={handleLogout}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </nav>
  )
}
