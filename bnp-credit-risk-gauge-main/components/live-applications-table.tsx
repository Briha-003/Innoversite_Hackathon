"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Eye, RefreshCw, Check, X, UserPlus } from "lucide-react"
import { useRouter } from "next/navigation"

interface Application {
  id: string
  companyName: string
  industry: string
  country: string
  email: string
  description: string
  loanAmount: number
  submittedAt: string
  status: "pending" | "under_review" | "approved" | "rejected" | "declined"
  riskScore?: number
  documents: string[]
  assignedAnalyst?: string
  declinedAt?: string
}

interface Analyst {
  id: string
  name: string
  username: string
  role: string
}

interface LiveApplicationsTableProps {
  showAll?: boolean
  userRole?: string // Added user role prop for access control
}

export function LiveApplicationsTable({ showAll = false, userRole = "Viewer" }: LiveApplicationsTableProps) {
  const [applications, setApplications] = useState<Application[]>([])
  const [analysts, setAnalysts] = useState<Analyst[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null)
  const [showAnalystDialog, setShowAnalystDialog] = useState<string | null>(null)
  const [selectedAnalyst, setSelectedAnalyst] = useState<string>("")
  const router = useRouter()

  useEffect(() => {
    fetchApplications()
    fetchAnalysts()
  }, [])

  const fetchApplications = async () => {
    setIsRefreshing(true)
    try {
      const response = await fetch("/api/applications")
      const data = await response.json()
      let apps = data.applications || []

      if (!showAll) {
        apps = apps.slice(0, 5)
      }

      setApplications(apps)
    } catch (error) {
      console.error("Failed to fetch applications:", error)
    } finally {
      setIsRefreshing(false)
      setLoading(false)
    }
  }

  const fetchAnalysts = async () => {
    try {
      const response = await fetch("/api/applications/status")
      const data = await response.json()
      setAnalysts(data.analysts || [])
    } catch (error) {
      console.error("Failed to fetch analysts:", error)
    }
  }

  const handleRefresh = async () => {
    await fetchApplications()
  }

  const updateApplicationStatus = async (applicationId: string, newStatus: "approved" | "rejected" | "declined") => {
    if (newStatus === "approved") {
      setShowAnalystDialog(applicationId)
      return
    }

    setUpdatingStatus(applicationId)
    try {
      const response = await fetch("/api/applications/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId,
          status: newStatus === "rejected" ? "declined" : newStatus,
        }),
      })

      if (response.ok) {
        // Update local state
        setApplications((prev) =>
          prev.map((app) =>
            app.id === applicationId
              ? {
                  ...app,
                  status: newStatus === "rejected" ? "declined" : newStatus,
                  declinedAt: newStatus === "rejected" ? new Date().toISOString() : app.declinedAt,
                }
              : app,
          ),
        )
      }
    } catch (error) {
      console.error("Failed to update status:", error)
    } finally {
      setUpdatingStatus(null)
    }
  }

  const handleApprovalWithAnalyst = async () => {
    if (!showAnalystDialog || !selectedAnalyst) return

    setUpdatingStatus(showAnalystDialog)
    try {
      const analyst = analysts.find((a) => a.id === selectedAnalyst)
      const response = await fetch("/api/applications/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: showAnalystDialog,
          status: "approved",
          assignedAnalyst: analyst?.name || selectedAnalyst,
        }),
      })

      if (response.ok) {
        // Update local state
        setApplications((prev) =>
          prev.map((app) =>
            app.id === showAnalystDialog
              ? { ...app, status: "approved", assignedAnalyst: analyst?.name || selectedAnalyst }
              : app,
          ),
        )
        setShowAnalystDialog(null)
        setSelectedAnalyst("")
      }
    } catch (error) {
      console.error("Failed to approve application:", error)
    } finally {
      setUpdatingStatus(null)
    }
  }

  const handleEvaluate = (application: Application) => {
    router.push(`/evaluate/${application.id}`)
  }

  const getRiskBadgeColor = (riskScore?: number) => {
    if (!riskScore) return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    if (riskScore <= 30) return "bg-green-500/10 text-green-500 border-green-500/20"
    if (riskScore <= 70) return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
    return "bg-red-500/10 text-red-500 border-red-500/20"
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "under_review":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "rejected":
      case "declined":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(amount)
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Live Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-muted animate-pulse rounded-lg"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-medium">{showAll ? "All Applications" : "Live Applications"}</CardTitle>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Company</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Industry</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Risk</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{app.companyName}</p>
                        <p className="text-xs text-muted-foreground">
                          {app.id} • {app.country}
                          {app.assignedAnalyst && <span className="ml-2 text-blue-600">• {app.assignedAnalyst}</span>}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-sm text-foreground capitalize">{app.industry}</span>
                    </td>
                    <td className="py-3 px-2">
                      {app.riskScore ? (
                        <Badge className={getRiskBadgeColor(app.riskScore)}>
                          {app.riskScore <= 30 ? "Low" : app.riskScore <= 70 ? "Medium" : "High"}
                        </Badge>
                      ) : (
                        <Badge className={getRiskBadgeColor()}>Not Assessed</Badge>
                      )}
                    </td>
                    <td className="py-3 px-2">
                      <Badge className={getStatusBadgeColor(app.status)}>
                        {app.status.replace("_", " ").toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-sm font-medium text-foreground">{formatCurrency(app.loanAmount)}</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleEvaluate(app)}>
                          <Eye className="h-4 w-4" />
                        </Button>

                        {userRole === "Admin" && app.status === "under_review" && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateApplicationStatus(app.id, "approved")}
                              disabled={updatingStatus === app.id}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateApplicationStatus(app.id, "rejected")}
                              disabled={updatingStatus === app.id}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!showAnalystDialog} onOpenChange={() => setShowAnalystDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Analyst</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Select an analyst to assign to this approved application:</p>
            <Select value={selectedAnalyst} onValueChange={setSelectedAnalyst}>
              <SelectTrigger>
                <SelectValue placeholder="Select an analyst" />
              </SelectTrigger>
              <SelectContent>
                {analysts.map((analyst) => (
                  <SelectItem key={analyst.id} value={analyst.id}>
                    {analyst.name} ({analyst.role})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAnalystDialog(null)}>
                Cancel
              </Button>
              <Button
                onClick={handleApprovalWithAnalyst}
                disabled={!selectedAnalyst || updatingStatus === showAnalystDialog}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Assign & Approve
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
