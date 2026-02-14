"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Activity, Users, FileText, TrendingUp } from "lucide-react"
import { useDashboard, useLeads } from "@/lib/api/hooks"
import { MetricCard } from "@/components/shared/metric-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatCurrency, formatRelativeTime } from "@/lib/utils/formatters"

export default function DashboardLive() {
    // Use unified hooks
    const { stats, recentActivities, isLoading: isStatsLoading } = useDashboard()
    const { leads: recentLeads, isLoading: isLeadsLoading } = useLeads({ per_page: 5 })

    const isLoading = isStatsLoading || isLeadsLoading

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="flex-1 space-y-6 p-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Live Operations Center</h1>
                    <p className="text-muted-foreground">Real-time data stream from FINX CRM</p>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700 animate-pulse">
                    <Activity className="h-3 w-3 mr-1" />
                    Live Connection
                </Badge>
            </div>

            {/* Stats Grid using MetricCard */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                    title="Total Leads"
                    value={stats?.totalLeads.toLocaleString() || "0"}
                    icon={Users}
                    variant="default"
                    trend="up"
                />
                <MetricCard
                    title="New Leads"
                    value={stats?.newLeads.toLocaleString() || "0"}
                    icon={FileText}
                    variant="default"
                    trend="neutral"
                />
                <MetricCard
                    title="Active Deals"
                    value={stats?.activeDeals.toLocaleString() || "0"}
                    icon={Activity}
                    variant="default"
                    trend="up"
                />
                <MetricCard
                    title="Conversion Rate"
                    value={`${stats?.conversionRate || 0}%`}
                    icon={TrendingUp}
                    variant="success"
                    trend="up"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Recent Leads */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Incoming Leads</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentLeads?.map((lead) => (
                                <div key={lead.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xs">
                                            {lead.name.slice(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{lead.name}</p>
                                            <p className="text-xs text-muted-foreground">{lead.source}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <StatusBadge status={lead.status} size="sm" />
                                        <p className="text-xs font-semibold text-muted-foreground mt-1">
                                            {formatCurrency(lead.loanAmount)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activities */}
                <Card>
                    <CardHeader>
                        <CardTitle>System Stream</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivities?.map((activity, idx) => (
                                <div key={activity.id || idx} className="flex gap-3 text-sm">
                                    <div className="flex flex-col items-center">
                                        <div className="h-2 w-2 rounded-full bg-blue-500 mt-1.5" />
                                        <div className="w-px h-full bg-border mt-1" />
                                    </div>
                                    <div className="pb-3 last:pb-0">
                                        <p className="text-foreground font-medium">{activity.title || "System Activity"}</p>
                                        <p className="text-muted-foreground text-xs">{activity.description}</p>
                                        <p className="text-[10px] text-muted-foreground mt-1 bg-muted inline-block px-1.5 py-0.5 rounded">
                                            {formatRelativeTime(activity.timestamp)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {!recentActivities?.length && (
                                <p className="text-sm text-muted-foreground">No recent activities found.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
