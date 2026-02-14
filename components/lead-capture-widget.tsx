"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Plus, Activity } from "lucide-react"

const leadSources = [
  {
    name: "Bayut",
    icon: "🏠",
    status: "active",
    leads: 156,
    conversion: 23.5,
    integration: "API Connected",
    lastSync: "2 minutes ago",
  },
  {
    name: "Property Finder",
    icon: "🔍",
    status: "active",
    leads: 134,
    conversion: 19.8,
    integration: "API Connected",
    lastSync: "5 minutes ago",
  },
  {
    name: "Facebook Lead Ads",
    icon: "📘",
    status: "active",
    leads: 89,
    conversion: 15.2,
    integration: "API Connected",
    lastSync: "1 minute ago",
  },
  {
    name: "LinkedIn Lead Gen",
    icon: "💼",
    status: "active",
    leads: 67,
    conversion: 28.4,
    integration: "API Connected",
    lastSync: "3 minutes ago",
  },
  {
    name: "Website Forms",
    icon: "🌐",
    status: "active",
    leads: 45,
    conversion: 31.1,
    integration: "Webhook Active",
    lastSync: "Real-time",
  },
  {
    name: "WhatsApp Business",
    icon: "💬",
    status: "pending",
    leads: 23,
    conversion: 42.3,
    integration: "Setup Required",
    lastSync: "N/A",
  },
]

const recentCaptures = [
  {
    id: 1,
    name: "Ahmed Al-Mansouri",
    source: "Bayut",
    timestamp: "2 minutes ago",
    score: 85,
    status: "qualified",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    source: "Facebook",
    timestamp: "5 minutes ago",
    score: 92,
    status: "hot",
  },
  {
    id: 3,
    name: "Mohammed Hassan",
    source: "Property Finder",
    timestamp: "8 minutes ago",
    score: 78,
    status: "qualified",
  },
]

export function LeadCaptureWidget() {
  const [selectedSource, setSelectedSource] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-blue-600"
    if (score >= 40) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <Card className="bg-white shadow-sm border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Omni-Channel Lead Capture
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="sources" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="sources">Sources</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="sources" className="space-y-4">
            <div className="grid gap-4">
              {leadSources.map((source, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedSource(source.name)}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-2xl">{source.icon}</div>
                    <div>
                      <h4 className="font-semibold">{source.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{source.integration}</span>
                        <span>•</span>
                        <span>Last sync: {source.lastSync}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className={getStatusColor(source.status)}>
                        {source.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {source.leads} leads • {source.conversion}% conversion
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t">
              <Button className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add New Lead Source
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-4">
            <div className="space-y-3">
              {recentCaptures.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-sm font-semibold">
                        {lead.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <h5 className="font-medium">{lead.name}</h5>
                      <div className="text-sm text-muted-foreground">
                        {lead.source} • {lead.timestamp}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold ${getScoreColor(lead.score)}`}>Score: {lead.score}</div>
                    <Badge variant={lead.status === "hot" ? "destructive" : "default"} className="text-xs">
                      {lead.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">514</div>
                  <div className="text-sm text-muted-foreground">Today</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">1,247</div>
                  <div className="text-sm text-muted-foreground">This Week</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">4,892</div>
                  <div className="text-sm text-muted-foreground">This Month</div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Auto-Assignment Rules</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>UAE Nationals</span>
                    <span className="text-blue-600">Senior Advisor</span>
                  </div>
                  <div className="flex justify-between">
                    <span>High-value leads &gt;AED 1M</span>
                    <span className="text-blue-600">Team Lead</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Islamic Banking</span>
                    <span className="text-blue-600">Sharia Specialist</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">Lead Scoring Criteria</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Property Budget</span>
                    <span>30%</span>
                  </div>
                  <Progress value={30} className="h-1" />
                  <div className="flex justify-between text-sm">
                    <span>Income Level</span>
                    <span>25%</span>
                  </div>
                  <Progress value={25} className="h-1" />
                  <div className="flex justify-between text-sm">
                    <span>Engagement Level</span>
                    <span>20%</span>
                  </div>
                  <Progress value={20} className="h-1" />
                  <div className="flex justify-between text-sm">
                    <span>Timeline</span>
                    <span>15%</span>
                  </div>
                  <Progress value={15} className="h-1" />
                  <div className="flex justify-between text-sm">
                    <span>Source Quality</span>
                    <span>10%</span>
                  </div>
                  <Progress value={10} className="h-1" />
                </div>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <Settings className="h-4 w-4 mr-2" />
                Configure Advanced Settings
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
