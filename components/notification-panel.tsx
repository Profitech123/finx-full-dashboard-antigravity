"use client"

import { Bell, X, CheckCircle, AlertCircle, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface NotificationPanelProps {
  onClose: () => void
}

const notifications = [
  {
    id: 1,
    type: "success",
    title: "Deal Approved",
    message: "Sarah Ahmed's mortgage application has been approved by Emirates NBD",
    time: "5 minutes ago",
    read: false,
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 2,
    type: "warning",
    title: "Document Required",
    message: "Mohammed Ali needs to submit updated bank statements",
    time: "1 hour ago",
    read: false,
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 3,
    type: "info",
    title: "Meeting Reminder",
    message: "Property valuation meeting with Omar Khalil at 3:00 PM",
    time: "2 hours ago",
    read: true,
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

export function NotificationPanel({ onClose }: NotificationPanelProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "info":
        return <Clock className="h-4 w-4 text-blue-600" />
      default:
        return <Bell className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="absolute top-full right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-lg border z-50">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold">Notifications</h3>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-4 border-b last:border-b-0 hover:bg-gray-50 ${!notification.read ? "bg-blue-50/50" : ""}`}
          >
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={notification.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {getIcon(notification.type)}
                  <h4 className="font-medium text-sm truncate">{notification.title}</h4>
                  {!notification.read && <Badge className="h-2 w-2 rounded-full p-0 bg-blue-600" />}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <Button variant="outline" className="w-full bg-transparent" size="sm">
          View All Notifications
        </Button>
      </div>
    </div>
  )
}
