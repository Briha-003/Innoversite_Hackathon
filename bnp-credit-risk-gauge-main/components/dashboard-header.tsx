"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Moon, Sun, BarChart3, Users, Home } from "lucide-react"
import { useRouter } from "next/navigation"

interface DashboardHeaderProps {
  isDemo?: boolean
  currentView: string
  onViewChange: (view: "overview" | "clients" | "analytics") => void
}

interface UserData {
  id: string
  username: string
  fullName: string
  role: string
}

export function DashboardHeader({ isDemo, currentView, onViewChange }: DashboardHeaderProps) {
  const [isDark, setIsDark] = useState(true)
  const [user, setUser] = useState<UserData | null>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error("Failed to parse user data:", error)
      }
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      localStorage.removeItem("user")
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
      // Force logout anyway
      localStorage.removeItem("user")
      router.push("/")
    }
  }

  const isAdmin = user?.role === "Admin" || isDemo

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Navigation */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Credit Risk Gauge</h1>
                {isDemo && (
                  <Badge variant="secondary" className="text-xs">
                    Demo Mode
                  </Badge>
                )}
                {user && !isDemo && (
                  <p className="text-xs text-muted-foreground">
                    {user.fullName} ({user.role})
                  </p>
                )}
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Button
                variant={currentView === "overview" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onViewChange("overview")}
                className="gap-2"
              >
                <Home className="h-4 w-4" />
                Overview
              </Button>
              <Button
                variant={currentView === "clients" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onViewChange("clients")}
                className="gap-2"
              >
                <Users className="h-4 w-4" />
                Clients
              </Button>
              <Button
                variant={currentView === "analytics" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onViewChange("analytics")}
                className="gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Analytics
              </Button>
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Status Indicator */}
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span>System Online</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
