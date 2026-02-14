"use client"

import { useState } from "react"
import { Bell, Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Mock data - replace with API call later
const INITIAL_NOTIFICATIONS = [
    {
        id: 1,
        title: "New Lead Assigned",
        message: "Sarah Ahmed has been assigned to you",
        time: "5m ago",
        read: false,
        type: "assignment"
    },
    {
        id: 2,
        title: "Deal Approved",
        message: "Emirates NBD approved Sarah's mortgage",
        time: "1h ago",
        read: false,
        type: "approval"
    },
    {
        id: 3,
        title: "Meeting Reminder",
        message: "Team sync at 3:00 PM",
        time: "2h ago",
        read: true,
        type: "reminder"
    }
]

export function NotificationsDropdown() {
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
    const unreadCount = notifications.filter(n => !n.read).length
    const [isOpen, setIsOpen] = useState(false)

    const markAsRead = (id: number) => {
        setNotifications(prev => prev.map(n =>
            n.id === id ? { ...n, read: true } : n
        ))
    }

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    }

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-xl border border-transparent hover:border-border/70">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    {unreadCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-finx-red-500 text-[10px] font-bold text-white shadow-sm">
                            {unreadCount}
                        </span>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0 rounded-2xl border-border/70 bg-card/92 shadow-lg backdrop-blur-md">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <h3 className="font-semibold text-sm">Notifications</h3>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto px-2 py-1 text-xs text-finx-blue-600 hover:text-finx-blue-700"
                            onClick={markAllRead}
                        >
                            Mark all read
                        </Button>
                    )}
                </div>

                <ScrollArea className="max-h-[300px]">
                    {notifications.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            No notifications
                        </div>
                    ) : (
                        <div className="py-2">
                            {notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={cn(
                                        "relative flex gap-3 px-4 py-3 hover:bg-muted/50 transition-colors cursor-pointer",
                                        !notification.read && "bg-finx-blue-50/50"
                                    )}
                                    onClick={() => markAsRead(notification.id)}
                                >
                                    <div className={cn(
                                        "mt-1 h-2 w-2 rounded-full shrink-0",
                                        !notification.read ? "bg-finx-blue-500" : "bg-transparent"
                                    )} />
                                    <div className="flex-1 space-y-1">
                                        <p className={cn("text-sm font-medium leading-none", !notification.read && "text-foreground")}>
                                            {notification.title}
                                        </p>
                                        <p className="text-xs text-muted-foreground line-clamp-2">
                                            {notification.message}
                                        </p>
                                        <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground">
                                            <Clock className="h-3 w-3" />
                                            {notification.time}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </ScrollArea>

                <div className="p-2 border-t text-center">
                    <Button variant="ghost" size="sm" className="w-full text-xs h-8">
                        View all notifications
                    </Button>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
