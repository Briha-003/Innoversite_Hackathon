"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { ClientList } from "@/components/client-list"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardMetrics } from "@/components/dashboard-metrics"
import { PortfolioChart } from "@/components/portfolio-chart"
import { RiskAlerts } from "@/components/risk-alerts"
import { QuickActions } from "@/components/quick-actions"
import { ClientDetailView } from "@/components/client-detail-view"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import type { CreditRiskData } from "@/types/credit-risk"

interface UserData {
  id: string
  username: string
  fullName: string
  role: string
}

export default function DashboardPage() {
  const searchParams = useSearchParams()
  const isDemo = searchParams?.get("demo") === "true"
  const initialView = (searchParams?.get("view") as "overview" | "clients" | "analytics") || "overview"

  const [selectedClient, setSelectedClient] = useState<CreditRiskData | null>(null)
  const [evaluation, setEvaluation] = useState<any>(null)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [view, setView] = useState<"overview" | "clients" | "analytics">(initialView)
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

  const handleClientSelect = (client: CreditRiskData) => {
    setSelectedClient(client)
    setEvaluation(null)
    setView("clients")
  }

  const handleEvaluate = async (client: CreditRiskData) => {
    setIsEvaluating(true)
    try {
      const response = await fetch("/api/evaluate-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client),
      })
      const result = await response.json()
      setEvaluation(result)
      setSelectedClient(client)
    } catch (error) {
      console.error("Evaluation failed:", error)
    } finally {
      setIsEvaluating(false)
    }
  }

  const handleBack = () => {
    setSelectedClient(null)
    setEvaluation(null)
  }

  const userRole = user?.role || (isDemo ? "Admin" : "Viewer")

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader isDemo={isDemo} currentView={view} onViewChange={setView} />

      <div className="container mx-auto px-6 py-8">
        {view === "overview" && (
          <div className="space-y-8">
            <DashboardMetrics />
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">Portfolio Overview</h2>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-sm bg-blue-500/10 text-blue-500 rounded-md border border-blue-500/20">
                      7D
                    </button>
                    <button className="px-3 py-1 text-sm bg-card text-muted-foreground rounded-md border border-border">
                      30D
                    </button>
                    <button className="px-3 py-1 text-sm bg-card text-muted-foreground rounded-md border border-border">
                      90D
                    </button>
                  </div>
                </div>
                <PortfolioChart />
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Risk Alerts</h3>
                  <RiskAlerts />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Quick Actions</h3>
                  <QuickActions />
                </div>
              </div>
            </div>
          </div>
        )}

        {view === "clients" && (
          <>
            {!selectedClient ? (
              <ClientList onClientSelect={handleClientSelect} onEvaluate={handleEvaluate} isEvaluating={isEvaluating} />
            ) : (
              <ClientDetailView
                client={selectedClient}
                evaluation={evaluation}
                onBack={handleBack}
                isEvaluating={isEvaluating}
              />
            )}
          </>
        )}

        {view === "analytics" && <AnalyticsDashboard />}
      </div>
    </div>
  )
}
