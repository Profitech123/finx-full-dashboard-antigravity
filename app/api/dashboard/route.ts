import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadInteractionsData, loadLeadsData } from '@/lib/server/data-store'
import {
    getLeadCreatedDate,
    getLeadLoanAmount,
    getLeadName,
    getLeadOutcome,
    getLeadPropertyValue,
    getLeadSource,
    getLeadStatus,
} from '@/lib/server/lead-utils'

export const dynamic = 'force-dynamic'

function parseDate(value: unknown): Date | null {
    if (!value) return null
    const parsed = new Date(String(value))
    if (Number.isNaN(parsed.getTime())) return null
    return parsed
}

export async function GET() {
    try {
        // 🔒 SECURITY: Verify Authentication
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }
        // Read synchronized leads and latest interactions snapshot.
        const leadsData = loadLeadsData().records
        const interactionsData = loadInteractionsData().records

        // Calculate dashboard statistics
        const totalLeads = leadsData.length
        const newLeads = leadsData.filter((l: any) => getLeadStatus(l) === 'New').length
        const contactedLeads = leadsData.filter((l: any) => getLeadStatus(l) === 'Contacted').length
        const qualifiedLeads = leadsData.filter((l: any) => getLeadStatus(l) === 'Qualified').length
        const unqualifiedLeads = leadsData.filter((l: any) => getLeadStatus(l) === 'Unqualified').length
        const wonDeals = leadsData.filter((l: any) => getLeadOutcome(l) === 'won').length
        const lostDeals = leadsData.filter((l: any) => getLeadOutcome(l) === 'lost').length
        const activeDeals = leadsData.filter((l: any) => getLeadOutcome(l) === 'active').length
        const closedDeals = wonDeals + lostDeals

        // Calculate total loan amounts
        const totalLoanAmount = leadsData.reduce((sum: number, lead: any) => {
            return sum + getLeadLoanAmount(lead)
        }, 0)

        const totalPropertyValue = leadsData.reduce((sum: number, lead: any) => {
            return sum + getLeadPropertyValue(lead)
        }, 0)

        // Recent activities from interactions
        const recentActivities = interactionsData
            .map((interaction: any) => ({
                id: interaction._id,
                type: interaction.Type || 'Note',
                description: interaction.Interaction
                    ? `${String(interaction.Interaction).substring(0, 100)}...`
                    : 'No description',
                timestamp: interaction['Created Date'],
                user: interaction['Created By'],
                sortTs: parseDate(interaction['Created Date'])?.getTime() ?? 0,
            }))
            .sort((a, b) => b.sortTs - a.sortTs)
            .slice(0, 10)
            .map(({ sortTs, ...activity }) => activity)

        // Lead sources breakdown
        const leadSources: Record<string, number> = {}
        leadsData.forEach((lead: any) => {
            const source = getLeadSource(lead) || 'Unknown'
            leadSources[source] = (leadSources[source] || 0) + 1
        })

        // Monthly trends (group by month)
        const monthlyData: Record<string, number> = {}
        leadsData.forEach((lead: any) => {
            const createdDate = parseDate(getLeadCreatedDate(lead))
            if (!createdDate) return

            const month = `${createdDate.getFullYear()}-${String(createdDate.getMonth() + 1).padStart(2, '0')}`
            monthlyData[month] = (monthlyData[month] || 0) + 1
        })

        // Recent leads feed
        const recentLeads = leadsData
            .map((lead: any) => ({
                id: String(lead._id || lead.id || ''),
                name: getLeadName(lead),
                source: getLeadSource(lead),
                status: getLeadStatus(lead),
                loanAmount: getLeadLoanAmount(lead),
                createdDate: getLeadCreatedDate(lead),
                sortTs: parseDate(getLeadCreatedDate(lead))?.getTime() ?? 0,
            }))
            .sort((a, b) => b.sortTs - a.sortTs)
            .slice(0, 10)
            .map(({ sortTs, ...lead }) => lead)

        return NextResponse.json({
            success: true,
            stats: {
                totalLeads,
                newLeads,
                contactedLeads,
                qualifiedLeads,
                unqualifiedLeads,
                activeDeals,
                closedDeals,
                wonDeals,
                lostDeals,
                totalLoanAmount,
                totalPropertyValue,
                conversionRate: closedDeals > 0 ? ((wonDeals / closedDeals) * 100).toFixed(2) : 0,
                averageLoanSize: totalLeads > 0 ? (totalLoanAmount / totalLeads).toFixed(0) : 0
            },
            recentLeads,
            recentActivities,
            leadSources,
            monthlyTrends: Object.entries(monthlyData)
                .sort(([a], [b]) => a.localeCompare(b))
                .slice(-12) // Last 12 months
                .map(([month, count]) => ({ month, count }))
        })
    } catch (error) {
        console.error('Error loading dashboard data:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to load dashboard data' },
            { status: 500 }
        )
    }
}
