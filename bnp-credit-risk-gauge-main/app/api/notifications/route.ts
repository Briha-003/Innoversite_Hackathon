import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const notifications = [
      {
        id: "1",
        type: "risk_alert",
        severity: "high",
        title: "High Risk Application Detected",
        message: "Application #CR-2024-1247 has been flagged with a risk score of 9.2/10",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionRequired: true,
        metadata: {
          applicationId: "CR-2024-1247",
          riskScore: 9.2,
          primaryRiskFactor: "Debt-to-Income Ratio",
        },
      },
      {
        id: "2",
        type: "compliance_alert",
        severity: "medium",
        title: "KYC Documentation Missing",
        message: "12 applications are missing required KYC documentation",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionRequired: true,
        metadata: {
          affectedApplications: 12,
          documentType: "KYC",
        },
      },
      {
        id: "3",
        type: "system_alert",
        severity: "low",
        title: "System Maintenance Scheduled",
        message: "Scheduled maintenance window: Dec 20, 2024 2:00 AM - 4:00 AM EST",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        read: true,
        actionRequired: false,
        metadata: {
          maintenanceStart: "2024-12-20T07:00:00Z",
          maintenanceEnd: "2024-12-20T09:00:00Z",
        },
      },
      {
        id: "4",
        type: "performance_alert",
        severity: "medium",
        title: "Processing Time Increase",
        message: "Average application processing time has increased by 15% this week",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        read: false,
        actionRequired: false,
        metadata: {
          currentAverage: 2.3,
          previousAverage: 2.0,
          percentageIncrease: 15,
        },
      },
      {
        id: "5",
        type: "report_ready",
        severity: "info",
        title: "Weekly Compliance Report Ready",
        message: "Your scheduled compliance report has been generated and is ready for download",
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        read: true,
        actionRequired: false,
        metadata: {
          reportId: "comp_2024_w50",
          reportType: "compliance-audit",
        },
      },
    ]

    return NextResponse.json({ success: true, notifications })
  } catch (error) {
    console.error("Notifications fetch error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch notifications" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { notificationId, action } = await request.json()

    console.log(`[v0] Notification action: ${action} for notification ${notificationId}`)

    return NextResponse.json({
      success: true,
      message: `Notification ${action} successfully`,
    })
  } catch (error) {
    console.error("Notification action error:", error)
    return NextResponse.json({ success: false, error: "Failed to update notification" }, { status: 500 })
  }
}
