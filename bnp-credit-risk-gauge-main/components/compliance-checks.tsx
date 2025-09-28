"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, XCircle, Clock } from "lucide-react"

const complianceChecks = [
  {
    id: 1,
    category: "KYC Verification",
    checks: [
      { name: "Identity Verification", status: "passed", details: "Government ID verified" },
      { name: "Address Verification", status: "passed", details: "Utility bill confirmed" },
      { name: "Business Registration", status: "passed", details: "Company registration verified" },
    ],
  },
  {
    id: 2,
    category: "AML Screening",
    checks: [
      { name: "Sanctions List Check", status: "passed", details: "No matches found" },
      { name: "PEP Screening", status: "warning", details: "Potential match requires review" },
      { name: "Adverse Media Check", status: "passed", details: "No negative news found" },
    ],
  },
  {
    id: 3,
    category: "Financial Compliance",
    checks: [
      { name: "Credit Bureau Check", status: "passed", details: "Good credit standing" },
      { name: "Financial Statements", status: "passed", details: "Audited statements provided" },
      { name: "Tax Compliance", status: "pending", details: "Awaiting tax clearance certificate" },
    ],
  },
  {
    id: 4,
    category: "Regulatory Requirements",
    checks: [
      { name: "Industry Licensing", status: "passed", details: "Valid operating license" },
      { name: "Environmental Compliance", status: "passed", details: "Environmental clearance obtained" },
      { name: "Data Protection", status: "failed", details: "GDPR compliance documentation missing" },
    ],
  },
]

export function ComplianceChecks() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "passed":
        return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Passed</Badge>
      case "warning":
        return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Warning</Badge>
      case "failed":
        return <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Failed</Badge>
      case "pending":
        return <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">Pending</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {complianceChecks.map((category) => (
        <Card key={category.id}>
          <CardHeader>
            <CardTitle className="text-lg">{category.category}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {category.checks.map((check, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(check.status)}
                    <div>
                      <p className="font-medium text-foreground">{check.name}</p>
                      <p className="text-sm text-muted-foreground">{check.details}</p>
                    </div>
                  </div>
                  {getStatusBadge(check.status)}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
