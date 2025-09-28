"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Send, Bot, User, TrendingUp, PieChartIcon, MessageCircle } from "lucide-react"

// Mock data for Industry Risk Distribution
const industryRiskData = [
  { name: "Technology", value: 35, risk: "Medium", color: "#3b82f6" },
  { name: "Healthcare", value: 20, risk: "Low", color: "#10b981" },
  { name: "Finance", value: 25, risk: "High", color: "#ef4444" },
  { name: "Energy", value: 15, risk: "Medium", color: "#f59e0b" },
  { name: "Consumer", value: 5, risk: "Low", color: "#8b5cf6" },
]

// Mock data for Time Series Analysis
const timeSeriesData = [
  { month: "Jan", avgRisk: 45, applications: 12, approved: 8 },
  { month: "Feb", avgRisk: 42, applications: 15, approved: 11 },
  { month: "Mar", avgRisk: 48, applications: 18, approved: 12 },
  { month: "Apr", avgRisk: 44, applications: 22, approved: 16 },
  { month: "May", avgRisk: 46, applications: 19, approved: 13 },
  { month: "Jun", avgRisk: 43, applications: 25, approved: 18 },
]

interface ChatMessage {
  id: string
  type: "user" | "bot"
  message: string
  timestamp: Date
}

export function AnalyticsDashboard() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "bot",
      message:
        "Hello! I'm your portfolio analytics assistant. Ask me anything about your credit risk portfolio, industry trends, or specific metrics.",
      timestamp: new Date(),
    },
  ])
  const [chatInput, setChatInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      message: chatInput,
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, userMessage])
    setChatInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(chatInput)
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        message: botResponse,
        timestamp: new Date(),
      }
      setChatMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()

    if (lowerQuery.includes("risk") && lowerQuery.includes("industry")) {
      return "Based on your current portfolio, Finance sector shows the highest risk at 25% of total applications, while Healthcare maintains the lowest risk profile at 20%. Technology sector represents your largest exposure at 35% with medium risk levels."
    }

    if (lowerQuery.includes("trend") || lowerQuery.includes("time")) {
      return "Your portfolio shows improving trends over the past 6 months. Average risk score decreased from 45 to 43, while approval rates increased from 67% to 72%. June had the highest application volume with 25 submissions."
    }

    if (lowerQuery.includes("approval") || lowerQuery.includes("rate")) {
      return "Current approval rate stands at 72% based on recent data. Technology and Healthcare sectors show the highest approval rates, while Finance sector requires more careful evaluation due to higher risk profiles."
    }

    if (lowerQuery.includes("recommendation") || lowerQuery.includes("suggest")) {
      return "I recommend focusing on Healthcare and Technology sectors for growth, as they show strong approval rates with manageable risk. Consider implementing stricter criteria for Finance sector applications to improve portfolio quality."
    }

    return "I can help you analyze portfolio performance, industry risk distributions, approval trends, and provide recommendations. Try asking about specific industries, risk trends, or approval rates."
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "Medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "High":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Portfolio Analytics</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-2 w-2 rounded-full bg-green-500"></div>
          <span>Real-time Data</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              <span className="text-sm font-medium text-muted-foreground">Avg Risk Score</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-foreground">43.2</span>
              <span className="text-sm text-green-500 ml-2">↓ 2.1%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium text-muted-foreground">Approval Rate</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-foreground">72%</span>
              <span className="text-sm text-green-500 ml-2">↑ 5.2%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-purple-500" />
              <span className="text-sm font-medium text-muted-foreground">Total Applications</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-foreground">111</span>
              <span className="text-sm text-blue-500 ml-2">+18 this month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              <span className="text-sm font-medium text-muted-foreground">Portfolio Value</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-foreground">$12.4M</span>
              <span className="text-sm text-green-500 ml-2">↑ 8.7%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Industry Risk Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Industry Risk Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={industryRiskData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {industryRiskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {industryRiskData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-foreground">{item.name}</span>
                  </div>
                  <Badge className={getRiskColor(item.risk)}>{item.risk} Risk</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Series Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Time Series Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeSeriesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="avgRisk" stroke="#ef4444" strokeWidth={2} name="Avg Risk Score" />
                  <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={2} name="Applications" />
                  <Line type="monotone" dataKey="approved" stroke="#10b981" strokeWidth={2} name="Approved" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Portfolio Analytics Chatbot */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Portfolio Analytics Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Chat Messages */}
            <div className="h-64 overflow-y-auto space-y-3 p-4 bg-muted/20 rounded-lg">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex gap-2 max-w-[80%] ${msg.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        msg.type === "user" ? "bg-blue-500 text-white" : "bg-green-500 text-white"
                      }`}
                    >
                      {msg.type === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div
                      className={`p-3 rounded-lg ${
                        msg.type === "user" ? "bg-blue-500 text-white" : "bg-card border border-border text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <span className="text-xs opacity-70">{msg.timestamp.toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="p-3 rounded-lg bg-card border border-border">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="flex gap-2">
              <Input
                placeholder="Ask about portfolio trends, risk analysis, or get recommendations..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} disabled={!chatInput.trim() || isTyping}>
                <Send className="h-4 w-4" />
              </Button>
            </div>

            {/* Quick Questions */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setChatInput("What are the current industry risk trends?")}
              >
                Industry Trends
              </Button>
              <Button variant="outline" size="sm" onClick={() => setChatInput("Show me approval rate analysis")}>
                Approval Rates
              </Button>
              <Button variant="outline" size="sm" onClick={() => setChatInput("Give me portfolio recommendations")}>
                Recommendations
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
