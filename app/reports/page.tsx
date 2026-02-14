"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MetricCard } from "@/components/shared/metric-card"
import { useAnalytics } from "@/lib/api/analytics-hooks"
import { formatCurrency } from "@/lib/utils/formatters"
import {
    TrendingUp,
    Users,
    Target,
    DollarSign,
    BarChart3,
    PieChart,
    MapPin,
    Building2,
    Calendar,
    Award,
} from 'lucide-react'

export default function AnalyticsPage() {
    const { analytics, isLoading } = useAnalytics()

    if (isLoading || !analytics) {
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <div className="max-w-[1600px] mx-auto space-y-6">
                    <div className="animate-pulse space-y-6">
                        <div className="h-10 w-64 bg-gray-200 rounded" />
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-32 bg-gray-200 rounded" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const { overview, conversionFunnel, leadSources, propertyTypes, locations, monthlyTrends, teamPerformance } = analytics

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-[1600px] mx-auto p-6 space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
                    <p className="text-gray-600 mt-1">
                        Comprehensive business intelligence and performance metrics
                    </p>
                </div>

                {/* Key Metrics Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                        title="Total Pipeline"
                        value={formatCurrency(overview.totalPipelineValue)}
                        icon={DollarSign}
                        change={12}
                        trend="up"
                        variant="default"
                    />
                    <MetricCard
                        title="Qualified Pipeline"
                        value={formatCurrency(overview.qualifiedPipelineValue)}
                        icon={Target}
                        change={overview.totalLeads > 0 ? (overview.qualifiedLeads / overview.totalLeads) * 100 : 0}
                        changeLabel="qualified share"
                        variant="success"
                    />
                    <MetricCard
                        title="Avg Loan Amount"
                        value={formatCurrency(overview.avgLoanAmount)}
                        icon={BarChart3}
                        variant="warning"
                    />
                    <MetricCard
                        title="Conversion Rate"
                        value={`${overview.conversionRate}%`}
                        icon={TrendingUp}
                        change={Number(overview.conversionRate)}
                        changeLabel={`${overview.convertedLeads} conversions`}
                        variant="default"
                    />
                </div>

                {/* Conversion Funnel */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-finx-blue-600" />
                            Conversion Funnel
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {conversionFunnel.map((stage, index) => {
                                const percentage = typeof stage.percentage === 'string'
                                    ? parseFloat(stage.percentage)
                                    : stage.percentage

                                return (
                                    <div key={stage.stage}>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className={`
                          w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                          ${index === 0 ? 'bg-finx-blue-100 text-finx-blue-700' : ''}
                          ${index === 1 ? 'bg-finx-amber-100 text-finx-amber-700' : ''}
                          ${index === 2 ? 'bg-finx-green-100 text-finx-green-700' : ''}
                          ${index === 3 ? 'bg-finx-blue-100 text-finx-blue-700' : ''}
                        `}>
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900">{stage.stage}</div>
                                                    <div className="text-sm text-gray-600">
                                                        {stage.count.toLocaleString()} leads ({percentage}%)
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-gray-900">
                                                    {stage.count.toLocaleString()}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`
                          absolute left-0 top-0 h-full rounded-full transition-all duration-500
                          ${index === 0 ? 'bg-finx-blue-600' : ''}
                          ${index === 1 ? 'bg-finx-amber-500' : ''}
                          ${index === 2 ? 'bg-finx-green-500' : ''}
                          ${index === 3 ? 'bg-finx-blue-600' : ''}
                        `}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>

                                        {/* Drop-off indicator */}
                                        {index < conversionFunnel.length - 1 && (
                                            <div className="flex items-center gap-2 mt-2 ml-11 text-sm text-gray-500">
                                                <div className="text-finx-red-600 font-medium">
                                                    ↓ {(stage.count - conversionFunnel[index + 1].count).toLocaleString()} drop-off
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Lead Sources & Property Types */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Lead Sources */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <PieChart className="h-5 w-5 text-finx-blue-600" />
                                Lead Sources
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {leadSources.slice(0, 8).map((source, index) => (
                                    <div key={source.name}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="font-medium text-gray-700">{source.name}</span>
                                            <div className="text-right">
                                                <span className="font-semibold text-gray-900">
                                                    {source.count.toLocaleString()}
                                                </span>
                                                <span className="text-sm text-gray-500 ml-2">
                                                    ({source.percentage}%)
                                                </span>
                                            </div>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 ${index % 4 === 0 ? 'bg-finx-blue-500' :
                                                        index % 4 === 1 ? 'bg-finx-green-500' :
                                                            index % 4 === 2 ? 'bg-finx-amber-500' :
                                                                'bg-finx-blue-400'
                                                    }`}
                                                style={{ width: `${source.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Property Types */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building2 className="h-5 w-5 text-finx-blue-600" />
                                Property Types
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {propertyTypes.slice(0, 8).map((type, index) => (
                                    <div key={type.name}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="font-medium text-gray-700">{type.name}</span>
                                            <div className="text-right">
                                                <span className="font-semibold text-gray-900">
                                                    {type.count.toLocaleString()}
                                                </span>
                                                <span className="text-sm text-gray-500 ml-2">
                                                    ({type.percentage}%)
                                                </span>
                                            </div>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 ${index % 4 === 0 ? 'bg-finx-green-500' :
                                                        index % 4 === 1 ? 'bg-finx-blue-500' :
                                                            index % 4 === 2 ? 'bg-finx-amber-500' :
                                                                'bg-finx-green-400'
                                                    }`}
                                                style={{ width: `${type.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Top Locations */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-finx-blue-600" />
                            Top Locations
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            {locations.slice(0, 10).map((location, index) => (
                                <div key={location.name} className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-2xl font-bold text-finx-blue-600 mb-1">
                                        #{index + 1}
                                    </div>
                                    <div className="font-semibold text-gray-900 mb-1">
                                        {location.name}
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        {location.count.toLocaleString()} leads
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                        {location.percentage}% of total
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Monthly Trends */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-finx-blue-600" />
                            Monthly Trends (Last 12 Months)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left p-3 font-semibold text-gray-700">Month</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">New Leads</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Contacted</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Qualified</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Contact Rate</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {monthlyTrends.map((month) => {
                                        const contactRate = month.new > 0
                                            ? ((month.contacted / month.new) * 100).toFixed(1)
                                            : '0.0'

                                        return (
                                            <tr key={month.month} className="border-b hover:bg-gray-50">
                                                <td className="p-3 font-medium text-gray-900">
                                                    {new Date(month.month + '-01').toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </td>
                                                <td className="p-3 text-right font-semibold text-gray-900">
                                                    {month.new.toLocaleString()}
                                                </td>
                                                <td className="p-3 text-right text-finx-amber-600 font-medium">
                                                    {month.contacted.toLocaleString()}
                                                </td>
                                                <td className="p-3 text-right text-finx-green-600 font-medium">
                                                    {month.qualified.toLocaleString()}
                                                </td>
                                                <td className="p-3 text-right">
                                                    <span className={`
                            px-2 py-1 rounded-full text-xs font-semibold
                            ${parseFloat(contactRate) >= 50 ? 'bg-finx-green-100 text-finx-green-700' :
                                                            parseFloat(contactRate) >= 25 ? 'bg-finx-amber-100 text-finx-amber-700' :
                                                                'bg-finx-red-100 text-finx-red-700'}
                          `}>
                                                        {contactRate}%
                                                    </span>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Team Performance */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="h-5 w-5 text-finx-blue-600" />
                            Team Performance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left p-3 font-semibold text-gray-700">Team Member</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Assigned Leads</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Conversions</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Conversion Rate</th>
                                        <th className="text-right p-3 font-semibold text-gray-700">Pipeline Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {teamPerformance.map((member, index) => (
                                        <tr key={member.name} className="border-b hover:bg-gray-50">
                                            <td className="p-3">
                                                <div className="flex items-center gap-3">
                                                    <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                            ${index === 0 ? 'bg-finx-blue-100 text-finx-blue-700' : 'bg-gray-200 text-gray-700'}
                          `}>
                                                        {member.name.charAt(0)}
                                                    </div>
                                                    <span className="font-medium text-gray-900">{member.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-3 text-right font-semibold text-gray-900">
                                                {member.leads}
                                            </td>
                                            <td className="p-3 text-right text-finx-green-600 font-medium">
                                                {member.conversions}
                                            </td>
                                            <td className="p-3 text-right">
                                                <span className={`
                          px-2 py-1 rounded-full text-xs font-semibold
                          ${member.conversionRate >= 5 ? 'bg-finx-green-100 text-finx-green-700' :
                                                        member.conversionRate >= 2 ? 'bg-finx-amber-100 text-finx-amber-700' :
                                                            'bg-gray-100 text-gray-700'}
                        `}>
                                                    {member.conversionRate}%
                                                </span>
                                            </td>
                                            <td className="p-3 text-right font-semibold text-finx-blue-600">
                                                {formatCurrency(member.pipelineValue)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
