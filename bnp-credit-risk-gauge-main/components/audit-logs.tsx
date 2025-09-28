"use client"

import { useState } from "react"
import { Clock, User, Activity, Filter, Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

export function AuditLogs() {
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const auditLogs = [
    {
      id: "1",
      timestamp: "2024-12-15T14:30:00Z",
      user: "john.doe@bnp.com",
      action: "Application Approved",
      resource: "Application #CR-2024-1205",
      details: "Risk score: 72%, approved by senior analyst",
      severity: "info",
      ipAddress: "192.168.1.100",
    },
    {
      id: "2",
      timestamp: "2024-12-15T13:45:00Z",
      user: "admin@bnp.com",
      action: "User Role Modified",
      resource: "User: jane.smith@bnp.com",
      details: "Role changed from Analyst to Senior Analyst",
      severity: "warning",
      ipAddress: "192.168.1.101",
    },
    {
      id: "3",
      timestamp: "2024-12-15T12:20:00Z",
      user: "system",
      action: "Bulk Upload Processed",
      resource: "Batch #BU-2024-1215",
      details: "150 applications processed successfully",
      severity: "info",
      ipAddress: "127.0.0.1",
    },
    {
      id: "4",
      timestamp: "2024-12-15T11:15:00Z",
      user: "jane.smith@bnp.com",
      action: "Risk Model Updated",
      resource: "Model: Credit Risk v2.1",
      details: "Updated risk thresholds and scoring parameters",
      severity: "high",
      ipAddress: "192.168.1.102",
    },
    {
      id: "5",
      timestamp: "2024-12-15T10:30:00Z",
      user: "mike.wilson@bnp.com",
      action: "Report Generated",
      resource: "Monthly Compliance Report",
      details: "Generated compliance report for November 2024",
      severity: "info",
      ipAddress: "192.168.1.103",
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "info":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getActionIcon = (action: string) => {
    if (action.includes("User") || action.includes("Role")) {
      return <User className="h-4 w-4" />
    }
    return <Activity className="h-4 w-4" />
  }

  const filteredLogs = auditLogs.filter((log) => {
    const matchesFilter = filter === "all" || log.severity === filter
    const matchesSearch =
      searchTerm === "" ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span>Audit Logs</span>
        </CardTitle>
        <CardDescription>System activity and user action logs</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex space-x-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search audit logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="warning">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Advanced
          </Button>
        </div>

        <div className="space-y-4">
          {filteredLogs.map((log) => (
            <div key={log.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  {getActionIcon(log.action)}
                  <div>
                    <h4 className="font-medium">{log.action}</h4>
                    <p className="text-sm text-muted-foreground">{log.resource}</p>
                  </div>
                </div>
                <Badge className={getSeverityColor(log.severity)}>{log.severity}</Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-3">{log.details}</p>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>{log.user}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(log.timestamp).toLocaleString()}</span>
                  </span>
                </div>
                <span>IP: {log.ipAddress}</span>
              </div>
            </div>
          ))}
        </div>

        {filteredLogs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No audit logs found</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
