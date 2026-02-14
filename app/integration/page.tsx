"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  MessageSquare,
  Calendar,
  Mail,
  FileText,
  CreditCard,
  Shield,
  Zap,
  Settings,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react"

const integrations = [
  {
    id: 1,
    name: "WhatsApp Business",
    description: "Connect with clients via WhatsApp for instant communication",
    icon: MessageSquare,
    status: "connected",
    category: "Communication",
    features: ["Message Templates", "Automated Responses", "Media Sharing"],
    setupProgress: 100,
  },
  {
    id: 2,
    name: "Google Calendar",
    description: "Sync appointments and meetings with your calendar",
    icon: Calendar,
    status: "connected",
    category: "Productivity",
    features: ["Two-way Sync", "Meeting Reminders", "Availability Tracking"],
    setupProgress: 100,
  },
  {
    id: 3,
    name: "Emirates NBD API",
    description: "Direct integration with Emirates NBD for loan processing",
    icon: CreditCard,
    status: "pending",
    category: "Banking",
    features: ["Loan Applications", "Status Updates", "Document Upload"],
    setupProgress: 65,
  },
  {
    id: 4,
    name: "ADCB Connect",
    description: "Abu Dhabi Commercial Bank integration for mortgage services",
    icon: CreditCard,
    status: "available",
    category: "Banking",
    features: ["Pre-approval Process", "Rate Calculator", "Application Tracking"],
    setupProgress: 0,
  },
  {
    id: 5,
    name: "Dubai Land Department",
    description: "Access property records and transaction history",
    icon: FileText,
    status: "connected",
    category: "Government",
    features: ["Property Verification", "Ownership History", "Valuation Data"],
    setupProgress: 100,
  },
  {
    id: 6,
    name: "Outlook Email",
    description: "Sync emails and manage client communications",
    icon: Mail,
    status: "available",
    category: "Communication",
    features: ["Email Sync", "Template Management", "Auto-filing"],
    setupProgress: 0,
  },
]

export default function IntegrationPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "available":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "available":
        return <AlertCircle className="h-4 w-4 text-gray-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const connectedCount = integrations.filter((i) => i.status === "connected").length
  const totalCount = integrations.length

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground">Connect your CRM with external services and APIs</p>
        </div>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          Manage Settings
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connected Services</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{connectedCount}</div>
            <p className="text-xs text-muted-foreground">out of {totalCount} available</p>
            <Progress value={(connectedCount / totalCount) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Calls Today</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">+12% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">99.9%</div>
            <p className="text-xs text-muted-foreground">All systems operational</p>
          </CardContent>
        </Card>
      </div>

      {/* Integration Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card key={integration.id} className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                    <integration.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {integration.category}
                    </Badge>
                  </div>
                </div>
                {getStatusIcon(integration.status)}
              </div>
              <CardDescription className="text-sm">{integration.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className={getStatusColor(integration.status)}>
                  {integration.status.charAt(0).toUpperCase() + integration.status.slice(1)}
                </Badge>
                <Switch checked={integration.status === "connected"} disabled={integration.status === "pending"} />
              </div>

              {integration.setupProgress > 0 && integration.setupProgress < 100 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Setup Progress</span>
                    <span>{integration.setupProgress}%</span>
                  </div>
                  <Progress value={integration.setupProgress} />
                </div>
              )}

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Features:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {integration.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button className="w-full" variant={integration.status === "connected" ? "outline" : "default"} size="sm">
                {integration.status === "connected"
                  ? "Configure"
                  : integration.status === "pending"
                    ? "Complete Setup"
                    : "Connect"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
