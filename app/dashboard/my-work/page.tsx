"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useMyWork } from "@/lib/api/my-work-hooks"
import {
    CheckCircle2,
    Clock,
    Flame,
    TrendingUp,
    Phone,
    Mail,
    Rocket,
    Calendar,
    MessageCircle,
    UserPlus,
    CheckSquare,
} from "lucide-react"
import { formatCurrency, formatRelativeTime } from "@/lib/utils/formatters"

export default function MyWorkDashboard() {
    const { tasks, performance, recentActivity, summary, isLoading, isError } = useMyWork()

    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Card className="p-6">
                    <p className="text-finx-red-600">Error loading your workspace</p>
                </Card>
            </div>
        )
    }

    const handleCall = (leadId: string) => {
        console.log('Calling lead:', leadId)
        // TODO: Implement call functionality
    }

    const handleEmail = (leadId: string) => {
        console.log('Emailing lead:', leadId)
        // TODO: Implement email functionality
    }

    const handleConvert = (leadId: string) => {
        console.log('Converting lead:', leadId)
        // TODO: Implement convert functionality
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Greeting Header */}
                <div className="bg-gradient-to-r from-finx-blue-600 to-finx-blue-700 rounded-lg p-6 text-white">
                    <h1 className="text-3xl font-bold mb-2">Good morning, Vanessa! 👋</h1>
                    <p className="text-blue-100">Here's what needs your attention today</p>
                </div>

                {/* Today's Goals Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CheckSquare className="h-5 w-5 text-finx-blue-600" />
                            Today's Goals
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="space-y-2">
                                <div className="h-6 w-full bg-gray-200 animate-pulse rounded" />
                                <div className="h-6 w-full bg-gray-200 animate-pulse rounded" />
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-4 h-4 rounded-full ${summary?.overdueCount ? 'bg-finx-red-500' : 'bg-gray-300'}`} />
                                        <span className="text-gray-900">
                                            Follow up with {summary?.overdueCount || 0} overdue leads
                                            {summary?.overdueCount && summary.overdueCount > 0 && (
                                                <span className="text-finx-red-600 font-semibold ml-1">
                                                    ({summary.overdueCount} overdue!)
                                                </span>
                                            )}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-4 h-4 rounded-full ${summary?.toConvertCount ? 'bg-finx-blue-500' : 'bg-gray-300'}`} />
                                        <span className="text-gray-900">
                                            Convert {summary?.toConvertCount || 0} qualified leads
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-4 h-4 rounded-full ${summary?.newTodayCount ? 'bg-finx-green-500' : 'bg-gray-300'}`} />
                                        <span className="text-gray-900">
                                            Review {summary?.newTodayCount || 0} new leads assigned today
                                        </span>
                                    </div>
                                </div>

                                {/* Performance Badge */}
                                <div className="mt-4 pt-4 border-t">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-700">
                                            My Performance This Month
                                        </span>
                                        <Badge className="bg-finx-blue-100 text-finx-blue-800">
                                            {performance?.conversionsThisMonth || 0} / {performance?.monthlyTarget || 10} conversions
                                        </Badge>
                                    </div>
                                    <Progress
                                        value={performance?.targetProgress || 0}
                                        className="h-2"
                                    />
                                    <p className="text-xs text-gray-600 mt-1">
                                        {performance?.targetProgress || 0}% of monthly target
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Priority Leads Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Overdue Follow-ups */}
                    <Card className="border-finx-red-200 bg-finx-red-50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-finx-red-900">
                                <Clock className="h-5 w-5" />
                                Overdue Follow-ups ({tasks?.overdueFollowups?.length || 0})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-3">
                                    {[1, 2].map(i => (
                                        <div key={i} className="h-20 bg-finx-red-100 animate-pulse rounded" />
                                    ))}
                                </div>
                            ) : tasks?.overdueFollowups && tasks.overdueFollowups.length > 0 ? (
                                <div className="space-y-3">
                                    {tasks.overdueFollowups.map((lead: any) => (
                                        <div
                                            key={lead.id}
                                            className="bg-white rounded-lg p-3 border border-finx-red-200"
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900">{lead.name}</h4>
                                                    <p className="text-sm text-finx-blue-600 font-medium">
                                                        {formatCurrency(lead.loanAmount)}
                                                    </p>
                                                </div>
                                                <Badge className="bg-finx-red-600 text-white">
                                                    {lead.daysSinceContact}d ago
                                                </Badge>
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleCall(lead.id)}
                                                    className="flex-1 text-xs"
                                                >
                                                    <Phone className="h-3 w-3 mr-1" />
                                                    Call
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleEmail(lead.id)}
                                                    className="flex-1 text-xs"
                                                >
                                                    <Mail className="h-3 w-3 mr-1" />
                                                    Email
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleConvert(lead.id)}
                                                    className="flex-1 bg-finx-blue-600 hover:bg-finx-blue-700 text-xs"
                                                >
                                                    <Rocket className="h-3 w-3 mr-1" />
                                                    Convert
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-finx-red-800 text-center py-4">
                                    🎉 No overdue follow-ups! Great job!
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* New Leads Today */}
                    <Card className="border-finx-green-200 bg-finx-green-50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-finx-green-900">
                                <Flame className="h-5 w-5" />
                                New Leads Today ({tasks?.todayLeads?.length || 0})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-3">
                                    {[1, 2].map(i => (
                                        <div key={i} className="h-20 bg-finx-green-100 animate-pulse rounded" />
                                    ))}
                                </div>
                            ) : tasks?.todayLeads && tasks.todayLeads.length > 0 ? (
                                <div className="space-y-3">
                                    {tasks.todayLeads.slice(0, 3).map((lead: any) => (
                                        <div
                                            key={lead.id}
                                            className="bg-white rounded-lg p-3 border border-finx-green-200"
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900">{lead.name}</h4>
                                                    <p className="text-sm text-finx-blue-600 font-medium">
                                                        {formatCurrency(lead.loanAmount)}
                                                    </p>
                                                </div>
                                                <Badge variant="outline" className="text-xs">
                                                    {lead.source}
                                                </Badge>
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleCall(lead.id)}
                                                    className="flex-1 bg-finx-green-600 hover:bg-finx-green-700 text-xs"
                                                >
                                                    <Phone className="h-3 w-3 mr-1" />
                                                    Call Now
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    {tasks.todayLeads.length > 3 && (
                                        <Button variant="outline" size="sm" className="w-full">
                                            View {tasks.todayLeads.length - 3} more
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                <p className="text-sm text-finx-green-800 text-center py-4">
                                    No new leads assigned yet today
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Activity Feed */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-finx-blue-600" />
                            Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="h-8 w-8 bg-gray-200 animate-pulse rounded-full" />
                                        <div className="flex-1 h-4 bg-gray-200 animate-pulse rounded" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {recentActivity?.map((activity: any, index: number) => {
                                    const icons: Record<string, any> = {
                                        conversion: CheckCircle2,
                                        assignment: UserPlus,
                                        comment: MessageCircle,
                                        follow_up: Phone,
                                    }
                                    const Icon = icons[activity.type] || Calendar

                                    const colors: Record<string, string> = {
                                        conversion: 'bg-finx-green-100 text-finx-green-700',
                                        assignment: 'bg-finx-blue-100 text-finx-blue-700',
                                        comment: 'bg-gray-100 text-gray-700',
                                        follow_up: 'bg-finx-amber-100 text-finx-amber-700',
                                    }

                                    return (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${colors[activity.type] || 'bg-gray-100'}`}>
                                                <Icon className="h-4 w-4" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-900">{activity.message}</p>
                                                <p className="text-xs text-gray-500">
                                                    {formatRelativeTime(activity.timestamp)}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
