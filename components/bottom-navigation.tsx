"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, BarChart3, User, LogOut } from "lucide-react"
import { useApp } from "@/context/app-context"
import { useRouter } from "next/navigation"

export default function BottomNavigation() {
  const pathname = usePathname()
  const router = useRouter()
  const { setIsLoggedIn, setUser } = useApp()

  const isActive = (path: string) => pathname === path

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
    router.push("/login")
  }

  // Hide bottom nav on login/signup pages
  if (pathname === "/login" || pathname === "/signup") {
    return null
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-border z-50">
      <div className="flex items-center justify-around">
        <Link href="/home" className="flex-1">
          <button
            className={`flex flex-col items-center justify-center py-3 px-4 w-full transition-colors ${
              isActive("/home") ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">Home</span>
          </button>
        </Link>

        <Link href="/dashboard" className="flex-1">
          <button
            className={`flex flex-col items-center justify-center py-3 px-4 w-full transition-colors ${
              isActive("/dashboard") ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <BarChart3 className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">Dashboard</span>
          </button>
        </Link>

        <Link href="/user-dashboard" className="flex-1">
          <button
            className={`flex flex-col items-center justify-center py-3 px-4 w-full transition-colors ${
              isActive("/user-dashboard") ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">Profile</span>
          </button>
        </Link>

        <button
          onClick={handleLogout}
          className="flex-1 flex flex-col items-center justify-center py-3 px-4 w-full transition-colors text-muted-foreground hover:text-destructive"
        >
          <LogOut className="w-6 h-6" />
          <span className="text-xs mt-1 font-medium">Logout</span>
        </button>
      </div>
    </nav>
  )
}
