"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
    status: string
    variant?: "default" | "outline"
    size?: "sm" | "md" | "lg"
}

// Define colors for different statuses
const statusColors: Record<string, string> = {
    // Lead statuses
    "New": "bg-finx-blue-100 text-finx-blue-800 border-finx-blue-200",
    "Contacted": "bg-finx-amber-100 text-finx-amber-800 border-finx-amber-200",
    "Qualified": "bg-finx-green-100 text-finx-green-800 border-finx-green-200",
    "Unqualified": "bg-gray-100 text-gray-800 border-gray-200",

    // Deal statuses
    "Active": "bg-finx-blue-100 text-finx-blue-800 border-finx-blue-200",
    "Pending": "bg-finx-amber-100 text-finx-amber-800 border-finx-amber-200",
    "Approved": "bg-finx-green-100 text-finx-green-800 border-finx-green-200",
    "Rejected": "bg-finx-red-100 text-finx-red-800 border-finx-red-200",
    "Closed": "bg-gray-100 text-gray-800 border-gray-200",

    // Priority levels
    "High": "bg-finx-red-100 text-finx-red-800 border-finx-red-200",
    "Medium": "bg-finx-amber-100 text-finx-amber-800 border-finx-amber-200",
    "Low": "bg-gray-100 text-gray-800 border-gray-200",

    // Generic
    "Success": "bg-finx-green-100 text-finx-green-800 border-finx-green-200",
    "Warning": "bg-finx-amber-100 text-finx-amber-800 border-finx-amber-200",
    "Error": "bg-finx-red-100 text-finx-red-800 border-finx-red-200",
    "Info": "bg-finx-blue-100 text-finx-blue-800 border-finx-blue-200",
}

const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-base px-3 py-1.5",
}

export function StatusBadge({
    status,
    variant = "default",
    size = "md"
}: StatusBadgeProps) {
    const colorClass = statusColors[status] || "bg-gray-100 text-gray-800 border-gray-200"

    return (
        <Badge
            variant={variant}
            className={cn(
                "font-medium border",
                colorClass,
                sizeClasses[size]
            )}
        >
            {status}
        </Badge>
    )
}
