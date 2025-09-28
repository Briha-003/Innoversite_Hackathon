"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, TrendingUp, TrendingDown, Building2, Globe, Upload, Plus, X } from "lucide-react"
import type { CreditRiskData } from "@/types/credit-risk"
import { db } from "@/lib/sqlite-db"

interface ClientListProps {
  onClientSelect: (client: CreditRiskData) => void
  onEvaluate: (client: CreditRiskData) => void
  isEvaluating: boolean
}

interface NewApplication {
  id: string
  companyName: string
  industry: string
  country: string
  email: string
  description: string
  loanAmount: number
  status: "pending" | "uploaded"
}

export function ClientList({ onClientSelect, onEvaluate, isEvaluating }: ClientListProps) {
  const [clients, setClients] = useState<CreditRiskData[]>([])
  const [filteredClients, setFilteredClients] = useState<CreditRiskData[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [applications, setApplications] = useState<any[]>([])
  const [newApplications, setNewApplications] = useState<NewApplication[]>([])

  // Form state for direct upload
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [uploadType, setUploadType] = useState<"manual" | "file">("manual")
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    country: "",
    email: "",
    description: "",
    loanAmount: "",
  })
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  useEffect(() => {
    const persistedApps = sessionStorage.getItem("newApplications")
    if (persistedApps) {
      try {
        const apps = JSON.parse(persistedApps)
        setNewApplications(apps)
      } catch (error) {
        console.error("Failed to load persisted applications:", error)
      }
    }
  }, [])

  useEffect(() => {
    if (newApplications.length > 0) {
      sessionStorage.setItem("newApplications", JSON.stringify(newApplications))
    } else {
      sessionStorage.removeItem("newApplications")
    }
  }, [newApplications])

  useEffect(() => {
    fetchClients()
    fetchApplications()
  }, [])

  useEffect(() => {
    const approvedApplications = applications.filter((app) => app.status === "approved")

    const newAppsAsClients = newApplications.map((app) => ({
      entity_id: app.id,
      entity_name: app.companyName,
      sector: app.industry,
      country: app.country,
      risk_bucket: "Not Assessed",
      implied_rating: "N/A",
      years_in_operation: "N/A",
      revenue_usd_m: (app.loanAmount / 1000000).toString(),
      revenue_cagr_3y_pct: "0",
      isNewApplication: true,
      isPreExisting: false,
    }))

    const allEntities = [
      ...clients.map((client) => ({ ...client, isPreExisting: true })),
      ...approvedApplications.map((app) => ({
        entity_id: app.id,
        entity_name: app.companyName,
        sector: app.industry,
        country: app.country,
        risk_bucket: app.riskScore
          ? app.riskScore <= 30
            ? "Low"
            : app.riskScore <= 70
              ? "Medium"
              : "High"
          : "Not Assessed",
        implied_rating: "N/A",
        years_in_operation: "N/A",
        revenue_usd_m: (app.loanAmount / 1000000).toString(),
        revenue_cagr_3y_pct: "0",
        isApplication: true,
        isPreExisting: false,
      })),
      ...newAppsAsClients,
    ]

    const filtered = allEntities.filter(
      (entity) =>
        entity.entity_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entity.sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entity.country.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredClients(filtered)
  }, [clients, applications, searchTerm, newApplications])

  const fetchClients = async () => {
    try {
      const response = await fetch("/api/clients")
      const data = await response.json()
      setClients(data)
    } catch (error) {
      console.error("Failed to fetch clients:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchApplications = async () => {
    try {
      const response = await fetch("/api/applications")
      const data = await response.json()
      setApplications(data.applications || [])
    } catch (error) {
      console.error("Failed to fetch applications:", error)
    }
  }

  const handleManualSubmit = () => {
    if (!formData.companyName || !formData.industry || !formData.country || !formData.email) {
      return
    }

    const newApp: NewApplication = {
      id: `new-${Date.now()}`,
      companyName: formData.companyName,
      industry: formData.industry,
      country: formData.country,
      email: formData.email,
      description: formData.description,
      loanAmount: Number.parseFloat(formData.loanAmount) || 0,
      status: "uploaded",
    }

    const datasetEntry = {
      entity_id: newApp.id,
      entity_name: newApp.companyName,
      sector: newApp.industry,
      country: newApp.country,
      risk_bucket: "Not Assessed",
      implied_rating: "N/A",
      years_in_operation: "N/A",
      revenue_usd_m: (newApp.loanAmount / 1000000).toString(),
      revenue_cagr_3y_pct: "0",
      ebitda_margin_pct: "NA",
      ebit_margin_pct: "NA",
      debt_to_equity: "NA",
      current_ratio: "NA",
      quick_ratio: "NA",
      interest_coverage: "NA",
      dscr: "NA",
      total_assets_usd_m: "NA",
      equity_usd_m: "NA",
      net_debt_usd_m: "NA",
      cash_usd_m: "NA",
      country_risk_0_100: "NA",
      industry_cyclicality: "NA",
      fx_revenue_pct: "NA",
      governance_score_0_100: "NA",
      auditor_tier: "NA",
      financials_audited: "NA",
      esg_controversies_3y: "NA",
      legal_disputes_open: "NA",
      ownership_type: "NA",
    }

    db.addToDataset(datasetEntry)
    setNewApplications((prev) => [...prev, newApp])
    setFormData({
      companyName: "",
      industry: "",
      country: "",
      email: "",
      description: "",
      loanAmount: "",
    })
    setShowUploadForm(false)
  }

  const handleFileUpload = async (file: File) => {
    try {
      let applications: any[] = []

      if (file.name.endsWith(".json")) {
        const text = await file.text()
        const data = JSON.parse(text)
        applications = Array.isArray(data) ? data : [data]
      } else if (file.name.endsWith(".csv")) {
        const text = await file.text()
        const lines = text.split("\n")
        const headers = lines[0].split(",").map((h) => h.trim())

        applications = lines
          .slice(1)
          .filter((line) => line.trim())
          .map((line) => {
            const values = line.split(",").map((v) => v.trim().replace(/"/g, ""))
            const app: any = {}
            headers.forEach((header, index) => {
              if (header === "loanAmount") {
                app[header] = Number.parseFloat(values[index]) || 0
              } else {
                app[header] = values[index] || ""
              }
            })
            return app
          })
      }

      const newApps: NewApplication[] = applications.map((app, index) => {
        const newApp = {
          id: `file-${Date.now()}-${index}`,
          companyName: app.companyName || app.entity_name || "",
          industry: app.industry || app.sector || "",
          country: app.country || "",
          email: app.email || "",
          description: app.description || "",
          loanAmount: app.loanAmount || 0,
          status: "uploaded" as const,
        }

        // Convert to dataset format and add missing columns as NA
        const datasetEntry = {
          entity_id: newApp.id,
          entity_name: newApp.companyName,
          sector: newApp.industry,
          country: newApp.country,
          risk_bucket: app.risk_bucket || "Not Assessed",
          implied_rating: app.implied_rating || "N/A",
          years_in_operation: app.years_in_operation || "NA",
          revenue_usd_m: app.revenue_usd_m || (newApp.loanAmount / 1000000).toString(),
          revenue_cagr_3y_pct: app.revenue_cagr_3y_pct || "NA",
          ebitda_margin_pct: app.ebitda_margin_pct || "NA",
          ebit_margin_pct: app.ebit_margin_pct || "NA",
          debt_to_equity: app.debt_to_equity || "NA",
          current_ratio: app.current_ratio || "NA",
          quick_ratio: app.quick_ratio || "NA",
          interest_coverage: app.interest_coverage || "NA",
          dscr: app.dscr || "NA",
          total_assets_usd_m: app.total_assets_usd_m || "NA",
          equity_usd_m: app.equity_usd_m || "NA",
          net_debt_usd_m: app.net_debt_usd_m || "NA",
          cash_usd_m: app.cash_usd_m || "NA",
          country_risk_0_100: app.country_risk_0_100 || "NA",
          industry_cyclicality: app.industry_cyclicality || "NA",
          fx_revenue_pct: app.fx_revenue_pct || "NA",
          governance_score_0_100: app.governance_score_0_100 || "NA",
          auditor_tier: app.auditor_tier || "NA",
          financials_audited: app.financials_audited || "NA",
          esg_controversies_3y: app.esg_controversies_3y || "NA",
          legal_disputes_open: app.legal_disputes_open || "NA",
          ownership_type: app.ownership_type || "NA",
        }

        db.addToDataset(datasetEntry)
        return newApp
      })

      setNewApplications((prev) => [...prev, ...newApps])
      setUploadedFile(null)
      setShowUploadForm(false)
    } catch (error) {
      console.error("Failed to process file:", error)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      handleFileUpload(file)
    }
  }

  const removeNewApplication = (id: string) => {
    setNewApplications((prev) => prev.filter((app) => app.id !== id))
  }

  const getRiskBadgeColor = (riskBucket: string) => {
    switch (riskBucket.toLowerCase()) {
      case "low":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value * 1000000)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-foreground">Client Portfolio</h2>
          <div className="h-10 w-80 bg-muted animate-pulse rounded-lg"></div>
        </div>
        <div className="grid gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Client Portfolio</h2>
          <p className="text-muted-foreground mt-1">
            {filteredClients.length} entities • Upload new applications and evaluate credit risk
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, sector, or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={() => setShowUploadForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Application
          </Button>
        </div>
      </div>

      {showUploadForm && (
        <Card className="border-2 border-blue-500/20 bg-blue-500/5">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Add New Application</span>
              <Button variant="ghost" size="sm" onClick={() => setShowUploadForm(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={uploadType} onValueChange={(value) => setUploadType(value as "manual" | "file")}>
              <TabsList className="grid w-full grid-cols-2 max-w-md mb-6">
                <TabsTrigger value="manual">Manual Entry</TabsTrigger>
                <TabsTrigger value="file">File Upload</TabsTrigger>
              </TabsList>

              <TabsContent value="manual" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Company Name *</Label>
                    <Input
                      value={formData.companyName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))}
                      placeholder="Enter company name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Industry *</Label>
                    <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, industry: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="energy">Energy</SelectItem>
                        <SelectItem value="industrials">Industrials</SelectItem>
                        <SelectItem value="consumer">Consumer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Country *</Label>
                    <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, country: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="singapore">Singapore</SelectItem>
                        <SelectItem value="indonesia">Indonesia</SelectItem>
                        <SelectItem value="malaysia">Malaysia</SelectItem>
                        <SelectItem value="thailand">Thailand</SelectItem>
                        <SelectItem value="philippines">Philippines</SelectItem>
                        <SelectItem value="vietnam">Vietnam</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="contact@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Loan Amount (USD)</Label>
                  <Input
                    type="number"
                    value={formData.loanAmount}
                    onChange={(e) => setFormData((prev) => ({ ...prev, loanAmount: e.target.value }))}
                    placeholder="500000"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Additional notes..."
                    rows={2}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowUploadForm(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleManualSubmit}>Add Application</Button>
                </div>
              </TabsContent>

              <TabsContent value="file" className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium text-foreground mb-2">Upload Applications File</p>
                  <p className="text-sm text-muted-foreground mb-4">Supports JSON, CSV, and Excel files</p>
                  <input
                    type="file"
                    accept=".json,.csv,.xlsx,.xls"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload-direct"
                  />
                  <Button asChild>
                    <label htmlFor="file-upload-direct" className="cursor-pointer">
                      Select File
                    </label>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {filteredClients.map((client) => (
          <Card key={client.entity_id} className="hover:bg-accent/50 transition-colors cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-foreground truncate">{client.entity_name}</h3>
                      <Badge className={getRiskBadgeColor(client.risk_bucket)}>{client.risk_bucket}</Badge>
                      <Badge variant="outline" className="text-xs">
                        {client.implied_rating}
                      </Badge>
                      {(client as any).isApplication && !client.isPreExisting && (
                        <Badge
                          variant="secondary"
                          className="text-xs bg-green-500/10 text-green-600 border-green-500/20"
                        >
                          Recently Approved
                        </Badge>
                      )}
                      {(client as any).isNewApplication && (
                        <Badge variant="secondary" className="text-xs bg-blue-500/10 text-blue-600 border-blue-500/20">
                          New Upload
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Globe className="h-4 w-4" />
                        <span>{client.country}</span>
                      </div>
                      <span>•</span>
                      <span className="capitalize">{client.sector}</span>
                      {client.years_in_operation !== "N/A" && (
                        <>
                          <span>•</span>
                          <span>{client.years_in_operation} years</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">
                      {formatCurrency(Number.parseFloat(client.revenue_usd_m))}
                    </div>
                    <div className="text-xs text-muted-foreground">Revenue</div>
                  </div>

                  <div className="text-right">
                    <div
                      className={`text-sm font-medium flex items-center gap-1 ${
                        Number.parseFloat(client.revenue_cagr_3y_pct) >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {Number.parseFloat(client.revenue_cagr_3y_pct) >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {Number.parseFloat(client.revenue_cagr_3y_pct).toFixed(1)}%
                    </div>
                    <div className="text-xs text-muted-foreground">3Y CAGR</div>
                  </div>

                  <div className="flex items-center gap-2">
                    {(client as any).isNewApplication && (
                      <Button variant="ghost" size="sm" onClick={() => removeNewApplication(client.entity_id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      onClick={() => onEvaluate(client)}
                      disabled={isEvaluating}
                      className="bg-primary hover:bg-primary/90"
                    >
                      {isEvaluating ? "Evaluating..." : "Evaluate"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
