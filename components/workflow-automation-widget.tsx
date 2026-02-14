"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Zap, Settings, CheckCircle, Mail, MessageSquare, Calendar, Activity } from "lucide-react"

const workflows = [
  {
    id: 1,
    name: "New Lead Welcome Sequence",
    description: "Automated welcome emails and SMS for new leads",
    status: "active",
    triggers: 156,
    completions: 142,
    successRate: 91.0,
    steps: [
      { name: "Welcome Email", delay: "Immediate", type: "email" },
      { name: "Document Checklist SMS", delay: "1 hour", type: "sms" },
      { name: "Follow-up Call Reminder", delay: "24 hours", type: "task" },
      { name: "Application Status Email", delay: "3 days", type: "email" },
    ],
  },
  {
    id: 2,
    name: "Document Collection Automation",
    description: "Automated reminders for missing documents",
    status: "active",
    triggers: 89,
    completions: 76,
    successRate: 85.4,
    steps: [
      { name: "Document Request Email", delay: "Immediate", type: "email" },
      { name: "WhatsApp Reminder", delay: "2 days", type: "whatsapp" },
      { name: "Phone Call Task", delay: "5 days", type: "task" },
      { name: "Final Notice", delay: "7 days", type: "email" },
    ],
  },
  {
    id: 3,
    name: "Bank Application Process",
    description: "Automated bank submission and follow-up workflow",
    status: "active",
    triggers: 67,
    completions: 58,
    successRate: 86.6,
    steps: [
      { name: "Application Submission", delay: "Immediate", type: "api" },
      { name: "Confirmation Email", delay: "1 hour", type: "email" },
      { name: "Status Check", delay: "3 days", type: "api" },
      { name: "Update Client", delay: "3 days", type: "email" },
    ],
  },
  {
    id: 4,
    name: "Islamic Banking Consultation",
    description: "Specialized workflow for Sharia-compliant products",
    status: "draft",
    triggers: 0,
    completions: 0,
    successRate: 0,
    steps: [
      { name: "Sharia Consultation Booking", delay: "Immediate", type: "calendar" },
      { name: "Islamic Product Brochure", delay: "1 hour", type: "email" },
      { name: "Consultation Reminder", delay: "1 day", type: "sms" },
      { name: "Post-Consultation Follow-up", delay: "2 hours", type: "task" },
    ],
  },
]

const automationStats = {
  totalWorkflows: 12,
  activeWorkflows: 8,
  totalTriggers: 1247,
  avgSuccessRate: 87.2,
}

export function WorkflowAutomationWidget() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<number | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "paused":
        return "bg-yellow-100 text-yellow-800"
      case "draft":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStepIcon = (type: string) => {
    switch (type) {
      case "email":
        return <Mail className="h-4 w-4 text-blue-600" />
      case "sms":
        return <MessageSquare className="h-4 w-4 text-green-600" />
      case "whatsapp":
        return <MessageSquare className="h-4 w-4 text-green-600" />
      case "task":
        return <CheckCircle className="h-4 w-4 text-purple-600" />
      case "api":
        return <Zap className="h-4 w-4 text-orange-600" />
      case "calendar":
        return <Calendar className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <Card className="bg-white shadow-sm border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Workflow Automation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="workflows" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="workflows">Workflows</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="workflows" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {workflows.map((workflow) => (
                <Card key={workflow.id} className="border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{workflow.name}</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className={getStatusColor(workflow.status)}>
                          {workflow.status}
                        </Badge>
                        <Switch checked={workflow.status === "active"} />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{workflow.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-lg font-bold text-blue-600">{workflow.triggers}</div>
                        <div className="text-xs text-muted-foreground">Triggers</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-green-600">{workflow.completions}</div>
                        <div className="text-xs text-muted-foreground">Completed</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-purple-600">{workflow.successRate}%</div>
                        <div className="text-xs text-muted-foreground">Success</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h5 className="text-sm font-medium">Workflow Steps:</h5>
                      {workflow.steps.slice(0, 3).map((step, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          {getStepIcon(step.type)}
                          <span className="flex-1">{step.name}</span>
                          <span className="text-muted-foreground">{step.delay}</span>
                        </div>
                      ))}
                      {workflow.steps.length > 3 && (
                        <div className="text-sm text-muted-foreground">+{workflow.steps.length - 3} more steps</div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Settings className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Activity className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="pt-4 border-t">
              <Button className="w-full">
                <Zap className="h-4 w-4 mr-2" />
                Create New Workflow
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-lg">Automation Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">{automationStats.totalWorkflows}</div>
                        <div className="text-sm text-muted-foreground">Total Workflows</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">{automationStats.activeWorkflows}</div>
                        <div className="text-sm text-muted-foreground">Active</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-purple-600">{automationStats.totalTriggers}</div>
                        <div className="text-sm text-muted-foreground">Total Triggers</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">{automationStats.avgSuccessRate}%</div>
                        <div className="text-sm text-muted-foreground">Avg Success</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-lg">Top Performing Workflows</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {workflows
                      .filter((w) => w.status === "active")
                      .sort((a, b) => b.successRate - a.successRate)
                      .slice(0, 3)
                      .map((workflow, index) => (
                        <div key={workflow.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">
                              {index + 1}
                            </div>
                            <span className="text-sm font-medium">{workflow.name}</span>
                          </div>
                          <div className="text-sm font-bold text-green-600">{workflow.successRate}%</div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border">
              <CardHeader>
                <CardTitle className="text-lg">Workflow Efficiency Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Email Automation</span>
                    <div className="flex items-center gap-2">
                      <Progress value={92} className="w-20 h-2" />
                      <span className="text-sm font-medium">92%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">SMS Automation</span>
                    <div className="flex items-center gap-2">
                      <Progress value={88} className="w-20 h-2" />
                      <span className="text-sm font-medium">88%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Task Automation</span>
                    <div className="flex items-center gap-2">
                      <Progress value={85} className="w-20 h-2" />
                      <span className="text-sm font-medium">85%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">API Integration</span>
                    <div className="flex items-center gap-2">
                      <Progress value={95} className="w-20 h-2" />
                      <span className="text-sm font-medium">95%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="space-y-4">
              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-lg">Global Automation Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Enable Email Automation</h4>
                      <p className="text-sm text-muted-foreground">Automatically send emails based on triggers</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Enable SMS Automation</h4>
                      <p className="text-sm text-muted-foreground">Send automated SMS messages</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Enable WhatsApp Integration</h4>
                      <p className="text-sm text-muted-foreground">Send messages via WhatsApp Business API</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Auto-assign Tasks</h4>
                      <p className="text-sm text-muted-foreground">Automatically assign tasks to team members</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-lg">Business Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Working Hours</span>
                      <span className="text-sm font-medium">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Time Zone</span>
                      <span className="text-sm font-medium">UAE Standard Time (UTC+4)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Weekend</span>
                      <span className="text-sm font-medium">Friday - Saturday</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Ramadan Hours</span>
                      <span className="text-sm font-medium">10:00 AM - 3:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
