"use client"

import { useState } from "react"
import { AlertTriangle, Bell, Mail, MessageSquare, Smartphone, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function NotificationSettings() {
  const [notificationSettings, setNotificationSettings] = useState({
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
    slackEnabled: true,
    highRiskAlerts: true,
    applicationUpdates: true,
    systemMaintenance: true,
    complianceAlerts: true,
    dailyReports: false,
    weeklyReports: true,
    monthlyReports: true,
    emailFrequency: "immediate",
    smsFrequency: "critical",
    quietHours: true,
    quietStart: "22:00",
    quietEnd: "08:00",
  })

  const notificationTypes = [
    {
      id: "high-risk",
      title: "High Risk Applications",
      description: "Notifications when applications exceed risk thresholds",
      icon: AlertTriangle,
      color: "text-red-500",
      enabled: notificationSettings.highRiskAlerts,
    },
    {
      id: "application-updates",
      title: "Application Updates",
      description: "Status changes and processing updates",
      icon: Bell,
      color: "text-blue-500",
      enabled: notificationSettings.applicationUpdates,
    },
    {
      id: "system-maintenance",
      title: "System Maintenance",
      description: "Scheduled maintenance and system updates",
      icon: Clock,
      color: "text-yellow-500",
      enabled: notificationSettings.systemMaintenance,
    },
    {
      id: "compliance-alerts",
      title: "Compliance Alerts",
      description: "Regulatory and compliance notifications",
      icon: AlertTriangle,
      color: "text-orange-500",
      enabled: notificationSettings.complianceAlerts,
    },
  ]

  const channels = [
    {
      id: "email",
      title: "Email Notifications",
      description: "Receive notifications via email",
      icon: Mail,
      enabled: notificationSettings.emailEnabled,
    },
    {
      id: "sms",
      title: "SMS Notifications",
      description: "Receive critical alerts via SMS",
      icon: Smartphone,
      enabled: notificationSettings.smsEnabled,
    },
    {
      id: "push",
      title: "Push Notifications",
      description: "Browser and mobile push notifications",
      icon: Bell,
      enabled: notificationSettings.pushEnabled,
    },
    {
      id: "slack",
      title: "Slack Integration",
      description: "Send notifications to Slack channels",
      icon: MessageSquare,
      enabled: notificationSettings.slackEnabled,
    },
  ]

  const handleSettingChange = (key: string, value: boolean | string) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <div className="space-y-6">
      {/* Notification Channels */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>Configure how you want to receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {channels.map((channel) => {
            const Icon = channel.icon
            return (
              <div key={channel.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium">{channel.title}</h4>
                    <p className="text-sm text-muted-foreground">{channel.description}</p>
                  </div>
                </div>
                <Switch
                  checked={channel.enabled}
                  onCheckedChange={(checked) => handleSettingChange(`${channel.id}Enabled`, checked)}
                />
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Notification Types */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
          <CardDescription>Choose which types of notifications you want to receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notificationTypes.map((type) => {
            const Icon = type.icon
            return (
              <div key={type.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className={`h-5 w-5 ${type.color}`} />
                  <div>
                    <h4 className="font-medium">{type.title}</h4>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </div>
                </div>
                <Switch
                  checked={type.enabled}
                  onCheckedChange={(checked) => handleSettingChange(type.id.replace("-", "") + "Alerts", checked)}
                />
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Frequency Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Frequency Settings</CardTitle>
          <CardDescription>Control how often you receive different types of notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email-frequency">Email Frequency</Label>
              <Select
                value={notificationSettings.emailFrequency}
                onValueChange={(value) => handleSettingChange("emailFrequency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="hourly">Hourly Digest</SelectItem>
                  <SelectItem value="daily">Daily Digest</SelectItem>
                  <SelectItem value="weekly">Weekly Digest</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sms-frequency">SMS Frequency</Label>
              <Select
                value={notificationSettings.smsFrequency}
                onValueChange={(value) => handleSettingChange("smsFrequency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">Critical Only</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="all">All Notifications</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quiet Hours */}
      <Card>
        <CardHeader>
          <CardTitle>Quiet Hours</CardTitle>
          <CardDescription>Set quiet hours to avoid non-critical notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Enable Quiet Hours</h4>
              <p className="text-sm text-muted-foreground">
                Suppress non-critical notifications during specified hours
              </p>
            </div>
            <Switch
              checked={notificationSettings.quietHours}
              onCheckedChange={(checked) => handleSettingChange("quietHours", checked)}
            />
          </div>
          {notificationSettings.quietHours && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quiet-start">Start Time</Label>
                <Input
                  id="quiet-start"
                  type="time"
                  value={notificationSettings.quietStart}
                  onChange={(e) => handleSettingChange("quietStart", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quiet-end">End Time</Label>
                <Input
                  id="quiet-end"
                  type="time"
                  value={notificationSettings.quietEnd}
                  onChange={(e) => handleSettingChange("quietEnd", e.target.value)}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button>Save Notification Settings</Button>
      </div>
    </div>
  )
}
