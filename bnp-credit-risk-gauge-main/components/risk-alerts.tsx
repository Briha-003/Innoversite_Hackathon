"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingUp, Clock } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "high-risk",
    title: "High Risk Application",
    description: "ENT045 flagged for sanctions exposure",
    time: "2 min ago",
    severity: "high",
  },
  {
    id: 2,
    type: "trend",
    title: "Risk Trend Alert",
    description: "15% increase in medium risk applications",
    time: "1 hour ago",
    severity: "medium",
  },
  {
    id: 3,
    type: "processing",
    title: "Processing Delay",
    description: "3 applications pending review >24h",
    time: "3 hours ago",
    severity: "low",
  },
]

export function RiskAlerts() {
  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <Card key={alert.id} className="p-3">
          <CardContent className="p-0">
            <div className="flex items-start gap-3">
              <div className="mt-1">
                {alert.type === "high-risk" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                {alert.type === "trend" && <TrendingUp className="h-4 w-4 text-yellow-500" />}
                {alert.type === "processing" && <Clock className="h-4 w-4 text-blue-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-foreground">{alert.title}</p>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      alert.severity === "high"
                        ? "border-red-500/20 text-red-500"
                        : alert.severity === "medium"
                          ? "border-yellow-500/20 text-yellow-500"
                          : "border-blue-500/20 text-blue-500"
                    }`}
                  >
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{alert.description}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
