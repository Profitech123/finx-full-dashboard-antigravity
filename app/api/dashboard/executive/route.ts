import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadInteractionsData, loadLeadsData } from '@/lib/server/data-store'
import {
    getLeadCreatedDate,
    getLeadId,
    getLeadLoanAmount,
    getLeadModifiedDate,
    getLeadName,
    getLeadOutcome,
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

function pctChange(current: number, previous: number): number {
    if (previous <= 0) return current > 0 ? 100 : 0
    return Number((((current - previous) / previous) * 100).toFixed(1))
}

function toLeadId(interaction: Record<string, any>): string {
    return String(interaction['Lead ID'] || interaction['Lead'] || '').trim()
}

export async function GET() {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }

        if (session.user?.role !== 'admin') {
            return NextResponse.json({ success: false, error: 'Forbidden: Admin Access Only' }, { status: 403 })
        }

        const leadsData = loadLeadsData().records
        const interactionsData = loadInteractionsData().records

        const now = new Date()
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)
        const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000)

        const totalLeads = leadsData.length
        const pipelineValue = leadsData.reduce((sum: number, lead: any) => sum + getLeadLoanAmount(lead), 0)

        const wonDeals = leadsData.filter((lead: any) => getLeadOutcome(lead) === 'won')
        const lostDeals = leadsData.filter((lead: any) => getLeadOutcome(lead) === 'lost')
        const activeDeals = leadsData.filter((lead: any) => getLeadOutcome(lead) === 'active')
        const closedDealsCount = wonDeals.length + lostDeals.length
        const winRate = closedDealsCount > 0 ? (wonDeals.length / closedDealsCount) * 100 : 0

        const createdWithin = (lead: any, start: Date, end?: Date) => {
            const created = parseDate(getLeadCreatedDate(lead))
            if (!created) return false
            if (end) return created >= start && created < end
            return created >= start
        }

        const modifiedWithin = (lead: any, start: Date, end?: Date) => {
            const modified = parseDate(getLeadModifiedDate(lead))
            if (!modified) return false
            if (end) return modified >= start && modified < end
            return modified >= start
        }

        const newLeadsLast30Days = leadsData.filter((lead: any) => createdWithin(lead, thirtyDaysAgo)).length
        const previousNewLeads = leadsData.filter((lead: any) => createdWithin(lead, sixtyDaysAgo, thirtyDaysAgo)).length

        const pipelineLast30 = leadsData
            .filter((lead: any) => createdWithin(lead, thirtyDaysAgo))
            .reduce((sum: number, lead: any) => sum + getLeadLoanAmount(lead), 0)
        const previousPipeline = leadsData
            .filter((lead: any) => createdWithin(lead, sixtyDaysAgo, thirtyDaysAgo))
            .reduce((sum: number, lead: any) => sum + getLeadLoanAmount(lead), 0)

        const wonLast30 = wonDeals.filter((lead: any) => modifiedWithin(lead, thirtyDaysAgo)).length
        const wonPrevious30 = wonDeals.filter((lead: any) => modifiedWithin(lead, sixtyDaysAgo, thirtyDaysAgo)).length
        const lostLast30 = lostDeals.filter((lead: any) => modifiedWithin(lead, thirtyDaysAgo)).length
        const lostPrevious30 = lostDeals.filter((lead: any) => modifiedWithin(lead, sixtyDaysAgo, thirtyDaysAgo)).length
        const winRateLast30 = wonLast30 + lostLast30 > 0 ? (wonLast30 / (wonLast30 + lostLast30)) * 100 : 0
        const winRatePrevious30 = wonPrevious30 + lostPrevious30 > 0 ? (wonPrevious30 / (wonPrevious30 + lostPrevious30)) * 100 : 0

        const totalLeadsLast30 = leadsData.filter((lead: any) => createdWithin(lead, thirtyDaysAgo)).length
        const totalLeadsPrevious30 = leadsData.filter((lead: any) => createdWithin(lead, sixtyDaysAgo, thirtyDaysAgo)).length

        // Interaction index for no-contact / overdue checks.
        const interactedLeadIds = new Set<string>()
        const latestInteractionByLead = new Map<string, Date>()

        for (const interaction of interactionsData) {
            const leadId = toLeadId(interaction)
            if (!leadId) continue
            interactedLeadIds.add(leadId)

            const created = parseDate(interaction['Created Date'])
            if (!created) continue

            const existing = latestInteractionByLead.get(leadId)
            if (!existing || created > existing) {
                latestInteractionByLead.set(leadId, created)
            }
        }

        const highValueNoContact = activeDeals.filter((lead: any) => {
            if (getLeadLoanAmount(lead) < 1000000) return false
            return !interactedLeadIds.has(getLeadId(lead))
        }).length

        const overdueFollowups = activeDeals.filter((lead: any) => {
            const leadId = getLeadId(lead)
            const created = parseDate(getLeadCreatedDate(lead))
            if (!created || created >= threeDaysAgo) return false

            const lastInteraction = latestInteractionByLead.get(leadId)
            return !lastInteraction || lastInteraction < threeDaysAgo
        }).length

        const hotLeads = activeDeals.filter((lead: any) => {
            const created = parseDate(getLeadCreatedDate(lead))
            const amount = getLeadLoanAmount(lead)
            return !!created && created >= sevenDaysAgo && amount >= 500000
        })

        const leadSources: Record<string, number> = {}
        leadsData.forEach((lead: any) => {
            const source = getLeadSource(lead) || 'Unknown'
            leadSources[source] = (leadSources[source] || 0) + 1
        })

        const leadSourcesArray = Object.entries(leadSources)
            .map(([source, count]) => ({
                source,
                count,
                percentage: ((count as number / Math.max(totalLeads, 1)) * 100).toFixed(1),
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5)

        const contactedCount = leadsData.filter((lead: any) => getLeadStatus(lead) !== 'New').length
        const qualifiedCount = leadsData.filter((lead: any) => getLeadStatus(lead) === 'Qualified').length

        return NextResponse.json({
            success: true,
            kpis: {
                pipelineValue: {
                    value: pipelineValue,
                    formatted: `AED ${(pipelineValue / 1000000).toFixed(1)}M`,
                    change: pctChange(pipelineLast30, previousPipeline),
                },
                conversionRate: {
                    value: Number(winRate.toFixed(1)),
                    formatted: `${winRate.toFixed(1)}%`,
                    change: Number((winRateLast30 - winRatePrevious30).toFixed(1)),
                },
                newLeads30Days: {
                    value: newLeadsLast30Days,
                    formatted: newLeadsLast30Days.toLocaleString(),
                    change: pctChange(newLeadsLast30Days, previousNewLeads),
                },
                totalLeads: {
                    value: totalLeads,
                    formatted: totalLeads.toLocaleString(),
                    change: pctChange(totalLeadsLast30, totalLeadsPrevious30),
                },
            },
            exceptions: {
                requiresAttention: highValueNoContact + overdueFollowups,
                hotLeads: hotLeads.length,
                details: {
                    highValueNoContact,
                    overdueFollowups,
                },
            },
            insights: {
                leadSources: leadSourcesArray,
                conversionFunnel: [
                    { stage: 'Total Leads', count: totalLeads },
                    { stage: 'Contacted', count: contactedCount },
                    { stage: 'Qualified', count: qualifiedCount },
                    { stage: 'Converted', count: wonDeals.length },
                ],
            },
            hotLeads: hotLeads.slice(0, 5).map((lead: any) => ({
                id: getLeadId(lead),
                name: getLeadName(lead),
                loanAmount: getLeadLoanAmount(lead),
                createdDate: getLeadCreatedDate(lead),
                source: getLeadSource(lead),
            })),
        })
    } catch (error: any) {
        console.error('Executive dashboard API error:', error)
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        )
    }
}
