"use client"

import { MetricCard } from "@/components/shared/metric-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useExecutiveDashboard } from "@/lib/api/executive-hooks"
import {
    TrendingUp,
    TrendingDown,
    Users,
    Target,
    DollarSign,
    AlertCircle,
    Flame,
    ArrowRight,
    BarChart3,
    PieChart
} from "lucide-react"
import { formatCurrency, formatRelativeTime } from "@/lib/utils/formatters"

export default function ExecutiveDashboard() {
    const { kpis, exceptions, insights, hotLeads, isLoading, isError } = useExecutiveDashboard()

    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Card className="p-6">
                    <p className="text-finx-red-600">Error loading executive dashboard</p>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Executive Overview</h1>
                        <p className="text-gray-600 mt-1">Strategic insights and key performance metrics</p>
                    </div>
                    <Button variant="outline" className="gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Full Report
                    </Button>
                </div>

                {/* KPI Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                        title="Pipeline Value"
                        value={kpis?.pipelineValue?.formatted || 'Loading...'}
                        change={kpis?.pipelineValue?.change}
                        icon={DollarSign}
                        variant="default"
                        isLoading={isLoading}
                    />

                    <MetricCard
                        title="Conversion Rate"
                        value={kpis?.conversionRate?.formatted || 'Loading...'}
                        change={kpis?.conversionRate?.change}
                        icon={Target}
                        variant="success"
                        isLoading={isLoading}
                    />

                    <MetricCard
                        title="New Leads (30d)"
                        value={kpis?.newLeads30Days?.formatted || 'Loading...'}
                        change={kpis?.newLeads30Days?.change}
                        icon={Users}
                        variant="default"
                        isLoading={isLoading}
                    />

                    <MetricCard
                        title="Total Leads"
                        value={kpis?.totalLeads?.formatted || 'Loading...'}
                        change={kpis?.totalLeads?.change}
                        icon={TrendingUp}
                        variant="success"
                        isLoading={isLoading}
                    />
                </div>

                {/* Exception Reporting Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Requires Attention */}
                    <Card className="border-finx-amber-200 bg-finx-amber-50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-finx-amber-900">
                                <AlertCircle className="h-5 w-5" />
                                Requires Attention
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-2">
                                    <div className="h-6 w-32 bg-finx-amber-100 animate-pulse rounded" />
                                    <div className="h-4 w-48 bg-finx-amber-100 animate-pulse rounded" />
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="text-3xl font-bold text-finx-amber-900">
                                        {exceptions?.requiresAttention || 0}
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center justify-between">
                                            <span className="text-finx-amber-800">High-value leads with no contact</span>
                                            <Badge className="bg-finx-amber-600 text-white">
                                                {exceptions?.details?.highValueNoContact || 0}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-finx-amber-800">Overdue follow-ups</span>
                                            <Badge className="bg-finx-amber-600 text-white">
                                                {exceptions?.details?.overdueFollowups || 0}
                                            </Badge>
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="w-full bg-finx-amber-600 hover:bg-finx-amber-700 mt-2"
                                    >
                                        View Details <ArrowRight className="h-3 w-3 ml-1" />
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Hot Leads */}
                    <Card className="border-finx-red-200 bg-finx-red-50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-finx-red-900">
                                <Flame className="h-5 w-5" />
                                Hot Leads
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-2">
                                    <div className="h-6 w-32 bg-finx-red-100 animate-pulse rounded" />
                                    <div className="h-4 w-48 bg-finx-red-100 animate-pulse rounded" />
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="text-3xl font-bold text-finx-red-900">
                                        {exceptions?.hotLeads || 0}
                                    </div>
                                    <p className="text-sm text-finx-red-800">
                                        High-value leads from last 7 days requiring immediate attention
                                    </p>
                                    <Button
                                        size="sm"
                                        className="w-full bg-finx-red-600 hover:bg-finx-red-700 mt-2"
                                    >
                                        Assign Now <ArrowRight className="h-3 w-3 ml-1" />
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Insights Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Lead Sources */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <PieChart className="h-5 w-5 text-finx-blue-600" />
                                Lead Sources (Last 30 Days)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-center justify-between">
                                            <div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
                                            <div className="h-4 w-16 bg-gray-200 animate-pulse rounded" />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {insights?.leadSources?.map((source: any, index: number) => {
                                        const colors = [
                                            'bg-finx-blue-500',
                                            'bg-finx-green-500',
                                            'bg-finx-amber-500',
                                            'bg-gray-400',
                                            'bg-gray-300',
                                        ]
                                        return (
                                            <div key={index} className="space-y-1">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="font-medium text-gray-900">{source.source}</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-gray-600">{source.count.toLocaleString()}</span>
                                                        <span className="text-finx-blue-600 font-semibold">{source.percentage}%</span>
                                                    </div>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full ${colors[index]}`}
                                                        style={{ width: `${source.percentage}%` }}
                                                    />
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Conversion Funnel */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingDown className="h-5 w-5 text-finx-blue-600" />
                                Conversion Funnel
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="h-4 w-20 bg-gray-200 animate-pulse rounded" />
                                            <div className="flex-1 h-8 bg-gray-200 animate-pulse rounded" />
                                            <div className="h-4 w-16 bg-gray-200 animate-pulse rounded" />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {insights?.conversionFunnel?.map((stage: any, index: number) => {
                                        const maxCount = insights.conversionFunnel[0].count
                                        const percentage = ((stage.count / maxCount) * 100).toFixed(0)
                                        const widthPercent = Math.max(10, parseFloat(percentage)) // Minimum 10% width for visibility

                                        return (
                                            <div key={index} className="space-y-1">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="font-medium text-gray-700">{stage.stage}</span>
                                                    <span className="text-gray-900 font-semibold">{stage.count.toLocaleString()}</span>
                                                </div>
                                                <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
                                                    <div
                                                        className="h-8 bg-gradient-to-r from-finx-blue-400 to-finx-blue-600 rounded-full flex items-center justify-end px-3 text-white text-xs font-semibold transition-all duration-500"
                                                        style={{ width: `${widthPercent}%` }}
                                                    >
                                                        {percentage}%
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Hot Leads Table */}
                {hotLeads && hotLeads.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Priority Leads</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="text-left p-3 font-semibold text-gray-700">Lead Name</th>
                                            <th className="text-left p-3 font-semibold text-gray-700">Loan Amount</th>
                                            <th className="text-left p-3 font-semibold text-gray-700">Source</th>
                                            <th className="text-left p-3 font-semibold text-gray-700">Created</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {hotLeads.map((lead: any) => (
                                            <tr key={lead.id} className="border-b hover:bg-gray-50">
                                                <td className="p-3 font-medium text-gray-900">{lead.name}</td>
                                                <td className="p-3 text-finx-blue-600 font-semibold">
                                                    {formatCurrency(lead.loanAmount)}
                                                </td>
                                                <td className="p-3 text-gray-600">{lead.source}</td>
                                                <td className="p-3 text-gray-600 text-sm">
                                                    {formatRelativeTime(lead.createdDate)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}
