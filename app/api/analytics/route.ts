import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadLeadsData } from '@/lib/server/data-store'
import {
    getLeadAssignedTo,
    getLeadCreatedDate,
    getLeadLoanAmount,
    getLeadOutcome,
    getLeadSource,
    getLeadStatus,
} from '@/lib/server/lead-utils'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }
        // Read synchronized leads data (same source as /api/leads)
        const allLeads = loadLeadsData().records

        // Calculate conversion funnel
        const totalLeads = allLeads.length
        const contactedLeads = allLeads.filter((l: any) =>
            getLeadStatus(l) !== 'New'
        ).length
        const qualifiedLeads = allLeads.filter((l: any) =>
            getLeadStatus(l) === 'Qualified' || getLeadOutcome(l) === 'won'
        ).length
        const convertedLeads = allLeads.filter((l: any) => getLeadOutcome(l) === 'won').length

        // Lead source breakdown
        const sourceBreakdown = allLeads.reduce((acc: any, lead: any) => {
            const source = getLeadSource(lead) || 'Unknown'
            acc[source] = (acc[source] || 0) + 1
            return acc
        }, {})

        const leadSources = Object.entries(sourceBreakdown).map(([name, count]) => ({
            name,
            count: count as number,
            percentage: ((count as number / totalLeads) * 100).toFixed(1)
        })).sort((a, b) => b.count - a.count)

        // Property type analysis
        const propertyTypes = allLeads.reduce((acc: any, lead: any) => {
            const type = lead['Property Type'] || 'Unknown'
            acc[type] = (acc[type] || 0) + 1
            return acc
        }, {})

        const propertyTypeData = Object.entries(propertyTypes).map(([name, count]) => ({
            name,
            count: count as number,
            percentage: ((count as number / totalLeads) * 100).toFixed(1)
        })).sort((a, b) => b.count - a.count).slice(0, 10)

        // Location analysis (top 10 cities)
        const locations = allLeads.reduce((acc: any, lead: any) => {
            const city = lead.City || lead.Emirate || 'Unknown'
            acc[city] = (acc[city] || 0) + 1
            return acc
        }, {})

        const locationData = Object.entries(locations).map(([name, count]) => ({
            name,
            count: count as number,
            percentage: ((count as number / totalLeads) * 100).toFixed(1)
        })).sort((a, b) => b.count - a.count).slice(0, 10)

        // Calculate average loan amount
        const leadsWithAmount = allLeads.filter((l: any) => getLeadLoanAmount(l) > 0)
        const avgLoanAmount = leadsWithAmount.length > 0
            ? leadsWithAmount.reduce((sum: number, l: any) => sum + getLeadLoanAmount(l), 0) / leadsWithAmount.length
            : 0

        // Total pipeline value
        const totalPipelineValue = allLeads.reduce((sum: number, l: any) =>
            sum + getLeadLoanAmount(l), 0
        )

        // Qualified pipeline value
        const qualifiedPipelineValue = allLeads
            .filter((l: any) => getLeadStatus(l) === 'Qualified' || getLeadOutcome(l) === 'won')
            .reduce((sum: number, l: any) => sum + getLeadLoanAmount(l), 0)

        // Monthly trends (last 12 months)
        const monthlyData = allLeads.reduce((acc: any, lead: any) => {
            const date = new Date(getLeadCreatedDate(lead))
            if (isNaN(date.getTime())) return acc

            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

            if (!acc[monthKey]) {
                acc[monthKey] = { new: 0, contacted: 0, qualified: 0 }
            }

            acc[monthKey].new++
            if (getLeadStatus(lead) !== 'New') {
                acc[monthKey].contacted++
            }
            if (getLeadStatus(lead) === 'Qualified' || getLeadOutcome(lead) === 'won') {
                acc[monthKey].qualified++
            }

            return acc
        }, {})

        const monthlyTrends = Object.entries(monthlyData)
            .map(([month, data]: [string, any]) => ({
                month,
                ...data
            }))
            .sort((a, b) => a.month.localeCompare(b.month))
            .slice(-12) // Last 12 months

        // Team performance (based on actual CRM Loan Specialist assignments)
        const teamData = allLeads.reduce((acc: any, lead: any) => {
            const specialist = getLeadAssignedTo(lead)
            if (!acc[specialist]) {
                acc[specialist] = { leads: 0, conversions: 0, pipelineValue: 0 }
            }
            acc[specialist].leads++
            if (getLeadOutcome(lead) === 'won') {
                acc[specialist].conversions++
            }
            acc[specialist].pipelineValue += getLeadLoanAmount(lead)
            return acc
        }, {})

        const teamPerformance = Object.entries(teamData)
            .map(([name, data]: [string, any]) => ({
                name,
                leads: data.leads,
                conversions: data.conversions,
                conversionRate: data.leads > 0 ? ((data.conversions / data.leads) * 100).toFixed(1) : '0',
                pipelineValue: data.pipelineValue
            }))
            .sort((a, b) => b.pipelineValue - a.pipelineValue)
            .slice(0, 10) // Top 10 performers

        return NextResponse.json({
            success: true,
            data: {
                overview: {
                    totalLeads,
                    contactedLeads,
                    qualifiedLeads,
                    convertedLeads,
                    contactRate: totalLeads > 0 ? ((contactedLeads / totalLeads) * 100).toFixed(1) : '0',
                    qualificationRate: totalLeads > 0 ? ((qualifiedLeads / totalLeads) * 100).toFixed(1) : '0',
                    conversionRate: totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0',
                    avgLoanAmount: Math.round(avgLoanAmount),
                    totalPipelineValue: Math.round(totalPipelineValue),
                    qualifiedPipelineValue: Math.round(qualifiedPipelineValue),
                },
                conversionFunnel: [
                    { stage: 'Total Leads', count: totalLeads, percentage: 100 },
                    {
                        stage: 'Contacted',
                        count: contactedLeads,
                        percentage: totalLeads > 0 ? ((contactedLeads / totalLeads) * 100).toFixed(1) : '0'
                    },
                    {
                        stage: 'Qualified',
                        count: qualifiedLeads,
                        percentage: totalLeads > 0 ? ((qualifiedLeads / totalLeads) * 100).toFixed(1) : '0'
                    },
                    {
                        stage: 'Converted',
                        count: convertedLeads,
                        percentage: totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0'
                    },
                ],
                leadSources,
                propertyTypes: propertyTypeData,
                locations: locationData,
                monthlyTrends,
                teamPerformance,
            }
        })

    } catch (error) {
        console.error('Analytics API Error:', error)
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch analytics data',
                details: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        )
    }
}
