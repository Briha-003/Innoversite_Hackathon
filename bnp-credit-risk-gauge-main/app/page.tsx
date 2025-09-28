"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Shield, TrendingUp, Zap, BarChart3, Users, Lock } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    // Check for signup success message
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.get("signup") === "success") {
      setSuccessMessage("Account created successfully! Please log in.")
    }
  }, [])

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter both username and password")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        // Store user data in localStorage for client-side access
        localStorage.setItem("user", JSON.stringify(data.user))
        window.location.href = "/dashboard"
      } else {
        setError(data.error || "Login failed")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemo = () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: "demo",
        username: "Demo",
        fullName: "Demo User",
        role: "Admin",
      }),
    )
    window.location.href = "/dashboard?demo=true"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-blue-800/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Credit Risk Gauge</h1>
                <p className="text-xs text-blue-200">BNP Paribas Innovation</p>
              </div>
            </div>
            <Badge variant="outline" className="border-green-500/30 text-green-400">
              <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
              System Online
            </Badge>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <div className="container mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-500/10 text-blue-300 border-blue-500/20">Next-Gen Risk Assessment</Badge>
                <h1 className="text-5xl font-bold text-white leading-tight">
                  Instant, Explainable
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                    {" "}
                    Credit Risk{" "}
                  </span>
                  Scoring
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed">
                  Transform your credit assessment process with AI-powered analysis, real-time risk evaluation, and
                  comprehensive portfolio insights.
                </p>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  <span className="text-sm text-slate-200">Instant Analysis</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <BarChart3 className="h-5 w-5 text-green-400" />
                  <span className="text-sm text-slate-200">23 Risk Factors</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <TrendingUp className="h-5 w-5 text-blue-400" />
                  <span className="text-sm text-slate-200">Portfolio Analytics</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50">
                  <Users className="h-5 w-5 text-purple-400" />
                  <span className="text-sm text-slate-200">Multi-User Access</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleDemo}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg"
                >
                  Try Demo Mode
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Right Column - Login Form */}
            <div className="flex justify-center">
              <Card className="w-full max-w-md bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="text-white">Access Platform</CardTitle>
                  <CardDescription className="text-slate-400">
                    Sign in to your Credit Risk Gauge account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {successMessage && (
                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
                      {successMessage}
                    </div>
                  )}

                  {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                      {error}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm text-slate-300">Username</label>
                    <Input
                      type="text"
                      placeholder="Admin"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-300">Password</label>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500"
                    />
                  </div>
                  <Button
                    onClick={handleLogin}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={isLoading}
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    {isLoading ? "Signing In..." : "Sign In"}
                  </Button>
                  <div className="text-center space-y-2">
                    <Button variant="link" className="text-blue-400 hover:text-blue-300">
                      Forgot password?
                    </Button>
                    <div className="text-slate-400 text-sm">
                      Don't have an account?{" "}
                      <Link href="/signup" className="text-blue-400 hover:text-blue-300">
                        Sign up
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom Section - Trust Indicators */}
        <div className="border-t border-slate-800/50 bg-slate-900/30 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-8">
            <div className="text-center space-y-4">
              <p className="text-slate-400 text-sm">Trusted by financial institutions worldwide</p>
              <div className="flex justify-center items-center gap-8 opacity-60">
                <div className="text-slate-500 font-semibold">BNP Paribas</div>
                <div className="text-slate-500 font-semibold">Enterprise Ready</div>
                <div className="text-slate-500 font-semibold">SOC 2 Compliant</div>
                <div className="text-slate-500 font-semibold">ISO 27001</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
