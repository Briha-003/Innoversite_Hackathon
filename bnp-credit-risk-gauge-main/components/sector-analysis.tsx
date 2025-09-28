"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

interface SectorAnalysisProps {
  timeRange: string
}

const sectorData = [
  { sector: "Technology", applications: 245, avgRisk: 58, volume: 45.2, color: "#3b82f6" },
  { sector: "Healthcare", applications: 189, avgRisk: 62, volume: 38.7, color: "#10b981" },
  { sector: "Finance", applications: 156, avgRisk: 71, volume: 52.1, color: "#f59e0b" },
  { sector: "Energy", applications: 134, avgRisk: 75, volume: 67.3, color: "#ef4444" },
  { sector: "Industrials", applications: 298, avgRisk: 65, volume: 41.8, color: "#8b5cf6" },
  { sector: "Consumer", applications: 225, avgRisk: 59, volume: 29.4, color: "#06b6d4" },
]

const riskTrendBySector = [
  { month: "Jan", Technology: 55, Healthcare: 60, Finance: 68, Energy: 72, Industrials: 62, Consumer: 57 },
  { month: "Feb", Technology: 57, Healthcare: 61, Finance: 70, Energy: 74, Industrials: 64, Consumer: 58 },
  { month: "Mar", Technology: 58, Healthcare: 62, Finance: 71, Energy: 75, Industrials: 65, Consumer: 59 },
]

export function SectorAnalysis({ timeRange }: SectorAnalysisProps) {
  const getRiskColor = (risk: number) => {
    if (risk <= 60) return "text-green-500"
    if (risk <= 70) return "text-yellow-500"
    return "text-red-500"
  }

  const getRiskBadge = (risk: number) => {
    if (risk <= 60) return "bg-green-500/10 text-green-500 border-green-500/20"
    if (risk <= 70) return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
    return "bg-red-500/10 text-red-500 border-red-500/20"
  }

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sector Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="applications"
                    label={({ sector, percent }) => `${sector} ${(percent * 100).toFixed(0)}%`}
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Risk Trends by Sector</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskTrendBySector}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="Technology" fill="#3b82f6" />
                  <Bar dataKey="Healthcare" fill="#10b981" />
                  <Bar dataKey="Finance" fill="#f59e0b" />
                  <Bar dataKey="Energy" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Sector Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sectorData.map((sector, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="h-4 w-4 rounded-full" style={{ backgroundColor: sector.color }}></div>
                  <div>
                    <p className="font-medium text-foreground">{sector.sector}</p>
                    <p className="text-sm text-muted-foreground">
                      {sector.applications} applications • ${sector.volume}M volume
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Avg Risk</p>
                    <p className={`text-lg font-bold ${getRiskColor(sector.avgRisk)}`}>{sector.avgRisk}</p>
                  </div>
                  <Badge className={getRiskBadge(sector.avgRisk)}>
                    {sector.avgRisk <= 60 ? "Low" : sector.avgRisk <= 70 ? "Medium" : "High"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
