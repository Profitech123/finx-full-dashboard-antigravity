"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUp, ArrowDown, Minus, LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCardProps {
    title: string
    value: string | number
    change?: number  // Percentage change (positive or negative)
    changeLabel?: string  // e.g., "vs last month"
    icon?: LucideIcon
    trend?: "up" | "down" | "neutral"
    variant?: "default" | "success" | "warning" | "danger"
    isLoading?: boolean
}

export function MetricCard({
    title,
    value,
    change,
    changeLabel = "vs last month",
    icon: Icon,
    trend,
    variant = "default",
    isLoading = false,
}: MetricCardProps) {
    // Determine trend from change if not explicitly set
    const effectiveTrend = trend || (change && change > 0 ? "up" : change && change < 0 ? "down" : "neutral")

    // Colors based on variant
    const variantColors = {
        default: "text-primary",
        success: "text-emerald-600",
        warning: "text-amber-600",
        danger: "text-rose-600",
    }

    const trendColors = {
        up: "text-emerald-700 bg-emerald-50",
        down: "text-rose-700 bg-rose-50",
        neutral: "text-muted-foreground bg-muted",
    }

    const TrendIcon = effectiveTrend === "up" ? ArrowUp : effectiveTrend === "down" ? ArrowDown : Minus

    if (isLoading) {
        return (
            <Card className="border-border/65 bg-card/92">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                    {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="h-8 w-32 animate-pulse rounded bg-muted" />
                        <div className="h-4 w-24 animate-pulse rounded bg-muted/70" />
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="border-border/70 bg-card/92">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                {Icon && (
                    <div className="rounded-lg border border-border/60 bg-background/80 p-1.5 shadow-sm">
                        <Icon className={cn("h-4 w-4", variantColors[variant])} />
                    </div>
                )}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold tracking-tight text-foreground">{value}</div>
                {change !== undefined && (
                    <div className="flex items-center gap-1 mt-1">
                        <span className={cn(
                            "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium",
                            trendColors[effectiveTrend]
                        )}>
                            <TrendIcon className="h-3 w-3" />
                            {Math.abs(change)}%
                        </span>
                        <span className="text-xs text-muted-foreground">{changeLabel}</span>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
