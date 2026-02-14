"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, FileText, CheckCircle, AlertCircle, Clock, User } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "lead_created",
    title: "New lead added",
    description: "Sarah Al-Mansouri submitted mortgage inquiry",
    user: "System",
    timestamp: "2 minutes ago",
    icon: User,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    id: 2,
    type: "document_uploaded",
    title: "Documents received",
    description: "Ahmed Hassan uploaded salary certificate",
    user: "Ahmed Hassan",
    timestamp: "15 minutes ago",
    icon: FileText,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: 3,
    type: "bank_approval",
    title: "Bank approval received",
    description: "ADCB approved loan for Mohammed Ali - AED 850K",
    user: "ADCB System",
    timestamp: "1 hour ago",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: 4,
    type: "call_scheduled",
    title: "Call scheduled",
    description: "Follow-up call with Fatima Hassan at 3:00 PM",
    user: "Ahmed Hassan",
    timestamp: "2 hours ago",
    icon: Phone,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    id: 5,
    type: "rate_alert",
    title: "Rate change alert",
    description: "Emirates NBD reduced fixed 3Y rate to 4.25%",
    user: "Rate Monitor",
    timestamp: "3 hours ago",
    icon: AlertCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    id: 6,
    type: "email_sent",
    title: "Email sent",
    description: "Pre-approval letter sent to Omar Khalil",
    user: "Ahmed Hassan",
    timestamp: "4 hours ago",
    icon: Mail,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
]

export function RecentActivitiesWidget() {
  const getStatusBadge = (type: string) => {
    switch (type) {
      case "lead_created":
        return <Badge className="bg-blue-100 text-blue-800">New Lead</Badge>
      case "document_uploaded":
        return <Badge className="bg-green-100 text-green-800">Document</Badge>
      case "bank_approval":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "call_scheduled":
        return <Badge className="bg-purple-100 text-purple-800">Scheduled</Badge>
      case "rate_alert":
        return <Badge className="bg-orange-100 text-orange-800">Rate Alert</Badge>
      case "email_sent":
        return <Badge className="bg-blue-100 text-blue-800">Email</Badge>
      default:
        return <Badge variant="outline">Activity</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Activities</CardTitle>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className={`p-2 rounded-lg ${activity.bgColor} flex-shrink-0`}>
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-sm">{activity.title}</h4>
                  {getStatusBadge(activity.type)}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{activity.timestamp}</span>
                  <span>•</span>
                  <span>{activity.user}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
