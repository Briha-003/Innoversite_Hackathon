"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Settings, Shield, Database, FileText } from "lucide-react"
import Link from "next/link"
import { SystemConfiguration } from "@/components/system-configuration"
import { RiskModelSettings } from "@/components/risk-model-settings"
import { ComplianceSettings } from "@/components/compliance-settings"
import { AuditLogs } from "@/components/audit-logs"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("system")

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="w-full sm:w-auto">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">System Settings</h1>
              <p className="text-muted-foreground text-sm sm:text-base">
                Configure system parameters and compliance settings
              </p>
            </div>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-1">
            <TabsTrigger value="system" className="flex items-center gap-2 text-xs sm:text-sm">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">System</span>
            </TabsTrigger>
            <TabsTrigger value="risk-model" className="flex items-center gap-2 text-xs sm:text-sm">
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Risk Model</span>
            </TabsTrigger>
            <TabsTrigger value="compliance" className="flex items-center gap-2 text-xs sm:text-sm">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Compliance</span>
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center gap-2 text-xs sm:text-sm">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Audit Logs</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="system">
            <SystemConfiguration />
          </TabsContent>

          <TabsContent value="risk-model">
            <RiskModelSettings />
          </TabsContent>

          <TabsContent value="compliance">
            <ComplianceSettings />
          </TabsContent>

          <TabsContent value="audit">
            <AuditLogs />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
