import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadInteractionsData, loadLeadsData } from '@/lib/server/data-store'
import {
    getLeadAssignedTo,
    getLeadCreatedDate,
    getLeadEmail,
    getLeadId,
    getLeadLoanAmount,
    getLeadModifiedDate,
    getLeadName,
    getLeadOutcome,
    getLeadPhone,
    getLeadSource,
    getLeadStatus,
} from '@/lib/server/lead-utils'

function parseDate(value: unknown): Date | null {
    if (!value) return null
    const parsed = new Date(String(value))
    if (Number.isNaN(parsed.getTime())) return null
    return parsed
}

function normalize(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export async function GET(request: NextRequest) {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }
        const requestedUserId = request.nextUrl.searchParams.get('user_id') || ''
        const assigneeHint = requestedUserId || session.user?.name || ''
        const normalizedAssigneeHint = normalize(assigneeHint)

        // Load synchronized leads and latest interactions data.
        const leadsData = loadLeadsData().records
        const interactionsData = loadInteractionsData().records

        const today = new Date()
        const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
        const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1)
        const threeDaysAgo = new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000)

        const leadsWithAssignee = leadsData.filter((lead: any) => getLeadAssignedTo(lead) && getLeadAssignedTo(lead) !== 'Unassigned')
        const matchedLeads = normalizedAssigneeHint
            ? leadsWithAssignee.filter((lead: any) =>
                normalize(getLeadAssignedTo(lead)).includes(normalizedAssigneeHint)
            )
            : []
        const myLeads = matchedLeads.length > 0 ? matchedLeads : leadsWithAssignee.slice(0, 200)
        const myLeadIds = new Set(myLeads.map((lead: any) => getLeadId(lead)))

        const relevantInteractions = interactionsData.filter((int: any) => {
            const leadId = String(int['Lead ID'] || int['Lead'] || '')
            return myLeadIds.has(leadId)
        })

        const latestInteractionByLead = new Map<string, Date>()
        for (const interaction of relevantInteractions) {
            const leadId = String(interaction['Lead ID'] || interaction['Lead'] || '')
            if (!leadId) continue

            const created = parseDate(interaction['Created Date'])
            if (!created) continue

            const existing = latestInteractionByLead.get(leadId)
            if (!existing || created > existing) {
                latestInteractionByLead.set(leadId, created)
            }
        }

        // Overdue follow-ups: active leads older than 3 days with no recent interaction.
        const overdueLeads = myLeads.filter((lead: any) => {
            if (getLeadOutcome(lead) !== 'active') return false
            const createdDate = parseDate(getLeadCreatedDate(lead))
            if (!createdDate || createdDate >= threeDaysAgo) return false

            const lastInteraction = latestInteractionByLead.get(getLeadId(lead))
            return !lastInteraction || lastInteraction < threeDaysAgo
        }).slice(0, 5)

        // Today's new leads for this assignee.
        const todayLeads = myLeads.filter((lead: any) => {
            const createdDate = parseDate(getLeadCreatedDate(lead))
            return !!createdDate && createdDate >= todayStart
        }).slice(0, 10)

        // Leads ready to convert.
        const toConvert = myLeads.filter((lead: any) => {
            if (getLeadOutcome(lead) !== 'active') return false
            const status = getLeadStatus(lead)
            return status === 'Qualified' || (status === 'Contacted' && getLeadLoanAmount(lead) >= 300000)
        }).slice(0, 5)

        // Conversion performance for this month.
        const myConversions = myLeads.filter((lead: any) => {
            if (getLeadOutcome(lead) !== 'won') return false
            const modifiedDate = parseDate(getLeadModifiedDate(lead))
            return !!modifiedDate && modifiedDate >= thisMonth
        }).length

        const monthlyTarget = 10
        const targetProgress = Math.min(100, (myConversions / monthlyTarget) * 100)

        const recentActivity = (relevantInteractions.length > 0 ? relevantInteractions : interactionsData)
            .map((int: any) => {
                const leadId = String(int['Lead ID'] || int['Lead'] || '')
                const lead = myLeads.find((item: any) => getLeadId(item) === leadId)
                const interactionText = String(int.Interaction || '').trim()

                return {
                    type: String(int.Type || 'note').toLowerCase(),
                    message: lead
                        ? `${String(int.Type || 'Note')}: ${interactionText.slice(0, 90)} (${getLeadName(lead)})`
                        : `${String(int.Type || 'Note')}: ${interactionText.slice(0, 90)}`,
                    timestamp: parseDate(int['Created Date'])?.toISOString() || new Date().toISOString(),
                    sortTs: parseDate(int['Created Date'])?.getTime() || 0,
                }
            })
            .sort((a, b) => b.sortTs - a.sortTs)
            .slice(0, 10)
            .map(({ sortTs, ...activity }) => activity)

        return NextResponse.json({
            success: true,
            tasks: {
                overdueFollowups: overdueLeads.map((lead: any) => ({
                    id: getLeadId(lead),
                    name: getLeadName(lead),
                    loanAmount: getLeadLoanAmount(lead),
                    phone: getLeadPhone(lead),
                    email: getLeadEmail(lead),
                    createdDate: getLeadCreatedDate(lead),
                    daysSinceContact: Math.floor((today.getTime() - new Date(getLeadCreatedDate(lead)).getTime()) / (24 * 60 * 60 * 1000)),
                })),
                todayLeads: todayLeads.map((lead: any) => ({
                    id: getLeadId(lead),
                    name: getLeadName(lead),
                    loanAmount: getLeadLoanAmount(lead),
                    source: getLeadSource(lead),
                    createdDate: getLeadCreatedDate(lead),
                })),
                toConvert: toConvert.map((lead: any) => ({
                    id: getLeadId(lead),
                    name: getLeadName(lead),
                    loanAmount: getLeadLoanAmount(lead),
                    propertyType: lead['Property Type'],
                })),
            },
            performance: {
                conversionsThisMonth: myConversions,
                monthlyTarget,
                targetProgress: Math.round(targetProgress),
            },
            recentActivity,
            summary: {
                totalAssigned: myLeads.length,
                overdueCount: overdueLeads.length,
                newTodayCount: todayLeads.length,
                toConvertCount: toConvert.length,
            }
        })
    } catch (error: any) {
        console.error('My Work API error:', error)
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        )
    }
}
