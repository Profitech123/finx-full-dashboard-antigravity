"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, X, Check, CheckCheck, Trash2, Settings } from "lucide-react"

interface NotificationDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const notifications = [
  {
    id: 1,
    title: "New Lead Assigned",
    message: "Sarah Ahmed has been assigned to you for follow-up",
    type: "assignment",
    timestamp: "5 minutes ago",
    read: false,
    priority: "high",
  },
  {
    id: 2,
    title: "Document Uploaded",
    message: "Mohammed Ali uploaded salary certificate",
    type: "document",
    timestamp: "15 minutes ago",
    read: false,
    priority: "medium",
  },
  {
    id: 3,
    title: "Meeting Reminder",
    message: "Bank meeting with ADCB in 30 minutes",
    type: "reminder",
    timestamp: "30 minutes ago",
    read: false,
    priority: "high",
  },
  {
    id: 4,
    title: "Application Approved",
    message: "Fatima Hassan's mortgage application has been approved",
    type: "approval",
    timestamp: "2 hours ago",
    read: true,
    priority: "medium",
  },
  {
    id: 5,
    title: "Payment Overdue",
    message: "Client payment for processing fee is overdue",
    type: "payment",
    timestamp: "4 hours ago",
    read: true,
    priority: "high",
  },
]

export function NotificationDrawer({ isOpen, onClose }: NotificationDrawerProps) {
  if (!isOpen) return null

  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "assignment":
        return "👤"
      case "document":
        return "📄"
      case "reminder":
        return "⏰"
      case "approval":
        return "✅"
      case "payment":
        return "💰"
      default:
        return "ℹ️"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/20" onClick={onClose}>
      <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl border-l" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Notifications</h2>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="bg-red-100 text-red-800">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between p-4 border-b">
            <Button variant="outline" size="sm">
              <CheckCheck className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
            <Button variant="outline" size="sm">
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            <Tabs defaultValue="all" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-3 mx-4 mt-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="unread">Unread</TabsTrigger>
                <TabsTrigger value="important">Important</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="flex-1 mt-4">
                <ScrollArea className="h-full px-4">
                  <div className="space-y-3">
                    {notifications.map((notification) => (
                      <Card
                        key={notification.id}
                        className={`cursor-pointer transition-colors hover:bg-gray-50 ${!notification.read ? "border-blue-200 bg-blue-50/30" : ""}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h4
                                  className={`text-sm font-medium ${!notification.read ? "text-gray-900" : "text-gray-600"}`}
                                >
                                  {notification.title}
                                </h4>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                                    {notification.priority}
                                  </Badge>
                                  {!notification.read && (
                                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                      <Check className="h-3 w-3" />
                                    </Button>
                                  )}
                                </div>
                              </div>
                              <p className={`text-sm mt-1 ${!notification.read ? "text-gray-700" : "text-gray-500"}`}>
                                {notification.message}
                              </p>
                              <p className="text-xs text-muted-foreground mt-2">{notification.timestamp}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="unread" className="flex-1 mt-4">
                <ScrollArea className="h-full px-4">
                  <div className="space-y-3">
                    {notifications
                      .filter((n) => !n.read)
                      .map((notification) => (
                        <Card
                          key={notification.id}
                          className="cursor-pointer transition-colors hover:bg-gray-50 border-blue-200 bg-blue-50/30"
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h4 className="text-sm font-medium text-gray-900">{notification.title}</h4>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                                      {notification.priority}
                                    </Badge>
                                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                      <Check className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                                <p className="text-sm mt-1 text-gray-700">{notification.message}</p>
                                <p className="text-xs text-muted-foreground mt-2">{notification.timestamp}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="important" className="flex-1 mt-4">
                <ScrollArea className="h-full px-4">
                  <div className="space-y-3">
                    {notifications
                      .filter((n) => n.priority === "high")
                      .map((notification) => (
                        <Card
                          key={notification.id}
                          className={`cursor-pointer transition-colors hover:bg-gray-50 ${!notification.read ? "border-blue-200 bg-blue-50/30" : ""}`}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h4
                                    className={`text-sm font-medium ${!notification.read ? "text-gray-900" : "text-gray-600"}`}
                                  >
                                    {notification.title}
                                  </h4>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                                      {notification.priority}
                                    </Badge>
                                    {!notification.read && (
                                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                        <Check className="h-3 w-3" />
                                      </Button>
                                    )}
                                  </div>
                                </div>
                                <p className={`text-sm mt-1 ${!notification.read ? "text-gray-700" : "text-gray-500"}`}>
                                  {notification.message}
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">{notification.timestamp}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
