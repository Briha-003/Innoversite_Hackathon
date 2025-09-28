"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, CheckCircle, FileText, Clock } from "lucide-react"

export function ComplianceSettings() {
  const [complianceSettings, setComplianceSettings] = useState({
    kycEnabled: true,
    amlScreening: true,
    sanctionsCheck: true,
    pepScreening: true,
    adverseMediaCheck: true,
    documentRetention: "7",
    auditTrail: true,
    dataEncryption: true,
    accessLogging: true,
    complianceReporting: true,
    regulatoryFramework: "basel-iii",
    riskAppetite: "moderate",
  })

  const complianceChecks = [
    { name: "KYC Verification", enabled: complianceSettings.kycEnabled, status: "active" },
    { name: "AML Screening", enabled: complianceSettings.amlScreening, status: "active" },
    { name: "Sanctions Check", enabled: complianceSettings.sanctionsCheck, status: "active" },
    { name: "PEP Screening", enabled: complianceSettings.pepScreening, status: "active" },
    { name: "Adverse Media Check", enabled: complianceSettings.adverseMediaCheck, status: "active" },
  ]

  const regulatoryFrameworks = [
    { value: "basel-iii", label: "Basel III" },
    { value: "ifrs-9", label: "IFRS 9" },
    { value: "ccar", label: "CCAR" },
    { value: "solvency-ii", label: "Solvency II" },
    { value: "mifid-ii", label: "MiFID II" },
  ]

  const handleSettingChange = (key: string, value: any) => {
    setComplianceSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Compliance Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-green-500" />
              <div>
                <div className="text-lg font-bold text-green-500">Compliant</div>
                <p className="text-sm text-muted-foreground">Overall Status</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-blue-500" />
              <div>
                <div className="text-lg font-bold text-foreground">5/5</div>
                <p className="text-sm text-muted-foreground">Active Checks</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-purple-500" />
              <div>
                <div className="text-lg font-bold text-foreground">12</div>
                <p className="text-sm text-muted-foreground">Policies</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-yellow-500" />
              <div>
                <div className="text-lg font-bold text-foreground">30d</div>
                <p className="text-sm text-muted-foreground">Last Audit</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Checks */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Compliance Checks</CardTitle>
          <p className="text-sm text-muted-foreground">Configure automated compliance verification processes</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {complianceChecks.map((check, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className={`h-5 w-5 ${check.enabled ? "text-green-500" : "text-gray-400"}`} />
                <div>
                  <p className="font-medium text-foreground">{check.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {check.enabled ? "Active and monitoring" : "Disabled"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  className={
                    check.enabled
                      ? "bg-green-500/10 text-green-500 border-green-500/20"
                      : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                  }
                >
                  {check.enabled ? "Active" : "Inactive"}
                </Badge>
                <Switch
                  checked={check.enabled}
                  onCheckedChange={(checked) => {
                    const settingKey = check.name
                      .toLowerCase()
                      .replace(/\s+/g, "")
                      .replace("verification", "enabled")
                      .replace("screening", "screening")
                      .replace("check", "check")
                    handleSettingChange(settingKey, checked)
                  }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Regulatory Framework */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Regulatory Framework</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="regulatoryFramework">Primary Framework</Label>
              <Select
                value={complianceSettings.regulatoryFramework}
                onValueChange={(value) => handleSettingChange("regulatoryFramework", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {regulatoryFrameworks.map((framework) => (
                    <SelectItem key={framework.value} value={framework.value}>
                      {framework.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="riskAppetite">Risk Appetite</Label>
              <Select
                value={complianceSettings.riskAppetite}
                onValueChange={(value) => handleSettingChange("riskAppetite", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="aggressive">Aggressive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Governance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Data Governance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="documentRetention">Document Retention Period (years)</Label>
            <Input
              id="documentRetention"
              type="number"
              value={complianceSettings.documentRetention}
              onChange={(e) => handleSettingChange("documentRetention", e.target.value)}
              min="1"
              max="20"
            />
            <p className="text-sm text-muted-foreground">
              Legal requirement for document retention varies by jurisdiction
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Audit Trail</Label>
                <p className="text-sm text-muted-foreground">Maintain detailed logs of all system activities</p>
              </div>
              <Switch
                checked={complianceSettings.auditTrail}
                onCheckedChange={(checked) => handleSettingChange("auditTrail", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Data Encryption</Label>
                <p className="text-sm text-muted-foreground">Encrypt sensitive data in transit and at rest</p>
              </div>
              <Switch
                checked={complianceSettings.dataEncryption}
                onCheckedChange={(checked) => handleSettingChange("dataEncryption", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Access Logging</Label>
                <p className="text-sm text-muted-foreground">Log all user access and data modifications</p>
              </div>
              <Switch
                checked={complianceSettings.accessLogging}
                onCheckedChange={(checked) => handleSettingChange("accessLogging", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Compliance Reporting</Label>
                <p className="text-sm text-muted-foreground">Generate automated compliance reports</p>
              </div>
              <Switch
                checked={complianceSettings.complianceReporting}
                onCheckedChange={(checked) => handleSettingChange("complianceReporting", checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Policy Management */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Policy Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Credit Policy</h4>
                <p className="text-sm text-muted-foreground mb-3">Last updated: Jan 1, 2024</p>
                <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Active</Badge>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Risk Management Policy</h4>
                <p className="text-sm text-muted-foreground mb-3">Last updated: Dec 15, 2023</p>
                <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Active</Badge>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Data Privacy Policy</h4>
                <p className="text-sm text-muted-foreground mb-3">Last updated: Nov 30, 2023</p>
                <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Review Due</Badge>
              </div>
            </div>
            <Button className="w-full bg-transparent" variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Manage All Policies
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
