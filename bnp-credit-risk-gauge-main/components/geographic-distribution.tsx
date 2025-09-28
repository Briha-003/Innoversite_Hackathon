"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, TrendingUp, TrendingDown } from "lucide-react"

interface GeographicDistributionProps {
  timeRange: string
}

const geographicData = [
  {
    country: "Singapore",
    applications: 342,
    avgRisk: 58,
    volume: 78.5,
    trend: "up",
    change: 12.3,
    flag: "🇸🇬",
  },
  {
    country: "Indonesia",
    applications: 298,
    avgRisk: 65,
    volume: 65.2,
    trend: "up",
    change: 8.7,
    flag: "🇮🇩",
  },
  {
    country: "Malaysia",
    applications: 187,
    avgRisk: 62,
    volume: 42.1,
    trend: "down",
    change: -3.2,
    flag: "🇲🇾",
  },
  {
    country: "Thailand",
    applications: 156,
    avgRisk: 68,
    volume: 38.7,
    trend: "up",
    change: 15.6,
    flag: "🇹🇭",
  },
  {
    country: "Philippines",
    applications: 134,
    avgRisk: 71,
    volume: 29.4,
    trend: "up",
    change: 6.8,
    flag: "🇵🇭",
  },
  {
    country: "Vietnam",
    applications: 130,
    avgRisk: 69,
    volume: 31.2,
    trend: "down",
    change: -1.4,
    flag: "🇻🇳",
  },
]

const riskByRegion = [
  { region: "Southeast Asia", avgRisk: 64, applications: 1247, volume: 285.1 },
  { region: "East Asia", avgRisk: 59, applications: 89, volume: 45.7 },
  { region: "South Asia", avgRisk: 72, applications: 45, volume: 18.3 },
]

export function GeographicDistribution({ timeRange }: GeographicDistributionProps) {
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
      <div className="grid lg:grid-cols-3 gap-6">
        {riskByRegion.map((region, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-blue-500" />
                <h3 className="font-medium text-foreground">{region.region}</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Risk Score</span>
                  <span className={`text-lg font-bold ${getRiskColor(region.avgRisk)}`}>{region.avgRisk}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Applications</span>
                  <span className="text-sm font-medium">{region.applications.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Volume</span>
                  <span className="text-sm font-medium">${region.volume}M</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Country-wise Analysis</CardTitle>
          <p className="text-sm text-muted-foreground">Risk assessment and application volume by country</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {geographicData.map((country, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{country.flag}</span>
                  <div>
                    <p className="font-medium text-foreground">{country.country}</p>
                    <p className="text-sm text-muted-foreground">
                      {country.applications} applications • ${country.volume}M volume
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Risk Score</p>
                    <p className={`text-lg font-bold ${getRiskColor(country.avgRisk)}`}>{country.avgRisk}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {country.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm ${country.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                      {country.trend === "up" ? "+" : ""}
                      {country.change}%
                    </span>
                  </div>
                  <Badge className={getRiskBadge(country.avgRisk)}>
                    {country.avgRisk <= 60 ? "Low" : country.avgRisk <= 70 ? "Medium" : "High"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Geographic Risk Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {geographicData.map((country, index) => (
              <div key={index} className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{country.country}</span>
                  <span className="text-lg">{country.flag}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Risk Level</span>
                    <span className={getRiskColor(country.avgRisk)}>{country.avgRisk}</span>
                  </div>
                  <Progress value={country.avgRisk} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
