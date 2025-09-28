"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { BarChart3 } from "lucide-react"
import Link from "next/link"

interface UserData {
  id: string
  username: string
  fullName: string
  role: string
}

export function QuickActions() {
  const [user, setUser] = useState<UserData | null>(null)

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

  return (
    <div className="space-y-3">
      <Link href="https://bnp-credit-risk-gauge.vercel.app/analytics">
        <Button className="w-full justify-start gap-2 bg-transparent" variant="outline">
          <BarChart3 className="h-4 w-4" />
          View Analytics
        </Button>
      </Link>
    </div>
  )
}
