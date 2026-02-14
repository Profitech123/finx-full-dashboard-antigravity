import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getLeadsDataMeta, loadLeadsData } from '@/lib/server/data-store'
import {
    getLeadApplicationStatus,
    getLeadAssignedTo,
    getLeadCancelationReason,
    getLeadCreatedDate,
    getLeadDaysToClose,
    getLeadEmail,
    getLeadId,
    getLeadLoanAmount,
    getLeadModifiedDate,
    getLeadName,
    getLeadOutcome,
    getLeadPayoutAed,
    getLeadPhone,
    getLeadPropertyValue,
    getLeadSource,
    getLeadStatus,
} from '@/lib/server/lead-utils'

function toDateKey(value: unknown): string | null {
    const raw = String(value || '').trim()
    if (!raw) return null

    const isoMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})/)
    if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`

    const dmyMatch = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)
    if (dmyMatch) {
        const day = dmyMatch[1].padStart(2, '0')
        const month = dmyMatch[2].padStart(2, '0')
        const year = dmyMatch[3]
        return `${year}-${month}-${day}`
    }

    const parsed = new Date(raw)
    if (Number.isNaN(parsed.getTime())) return null

    const year = parsed.getFullYear()
    const month = String(parsed.getMonth() + 1).padStart(2, '0')
    const day = String(parsed.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)

        // 🔒 SECURITY: Verify Authentication
        const session = await auth()
        if (!session || !session.user) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }

        const page = parseInt(searchParams.get('page') || '1')
        const perPage = parseInt(searchParams.get('per_page') || '20')
        const status = searchParams.get('status')
        const source = searchParams.get('source')
        const pipeline = searchParams.get('pipeline') // active | closed
        const outcome = searchParams.get('outcome') // active | won | lost
        const search = searchParams.get('search')
        const createdOn = searchParams.get('created_on') // YYYY-MM-DD
        const createdFrom = searchParams.get('created_from') // YYYY-MM-DD
        const createdTo = searchParams.get('created_to') // YYYY-MM-DD

        // Load leads from synced cache first, then latest local snapshot.
        const leadsData = loadLeadsData()
        const allLeads = leadsData.records

        // Filter by status if provided
        let filteredLeads = allLeads
        if (status) {
            filteredLeads = allLeads.filter((lead: any) =>
                getLeadStatus(lead).toLowerCase().includes(status.toLowerCase())
            )
        }

        // Filter by source if provided
        if (source) {
            filteredLeads = filteredLeads.filter((lead: any) =>
                getLeadSource(lead).toLowerCase().includes(source.toLowerCase())
            )
        }

        // Filter by explicit outcome if provided
        if (outcome) {
            filteredLeads = filteredLeads.filter((lead: any) =>
                getLeadOutcome(lead) === outcome.toLowerCase()
            )
        }

        // Filter by pipeline view
        if (pipeline === 'active') {
            filteredLeads = filteredLeads.filter((lead: any) => getLeadOutcome(lead) === 'active')
        } else if (pipeline === 'closed') {
            filteredLeads = filteredLeads.filter((lead: any) => {
                const derivedOutcome = getLeadOutcome(lead)
                return derivedOutcome === 'won' || derivedOutcome === 'lost'
            })
        }

        // Filter by search query if provided
        if (search) {
                const searchLower = search.toLowerCase()
            filteredLeads = filteredLeads.filter((lead: any) => {
                const name = getLeadName(lead).toLowerCase()
                const email = getLeadEmail(lead).toLowerCase()
                const phone = getLeadPhone(lead).toLowerCase()

                return name.includes(searchLower) ||
                    email.includes(searchLower) ||
                    phone.includes(searchLower)
            })
        }

        // Filter by created date
        if (createdOn) {
            filteredLeads = filteredLeads.filter((lead: any) =>
                toDateKey(getLeadCreatedDate(lead)) === createdOn
            )
        } else if (createdFrom || createdTo) {
            filteredLeads = filteredLeads.filter((lead: any) => {
                const key = toDateKey(getLeadCreatedDate(lead))
                if (!key) return false
                if (createdFrom && key < createdFrom) return false
                if (createdTo && key > createdTo) return false
                return true
            })
        }

        // Calculate pagination
        const total = filteredLeads.length
        const startIndex = (page - 1) * perPage
        const endIndex = startIndex + perPage
        const paginatedLeads = filteredLeads.slice(startIndex, endIndex)

        // Aggregated summary for current filtered dataset (before pagination)
        const wonCount = filteredLeads.filter((lead: any) => getLeadOutcome(lead) === 'won').length
        const lostCount = filteredLeads.filter((lead: any) => getLeadOutcome(lead) === 'lost').length
        const activeCount = filteredLeads.filter((lead: any) => getLeadOutcome(lead) === 'active').length

        const totalLoanAmount = filteredLeads.reduce((sum: number, lead: any) => sum + getLeadLoanAmount(lead), 0)
        const totalPayoutAed = filteredLeads.reduce((sum: number, lead: any) => sum + getLeadPayoutAed(lead), 0)

        const closedLeadDays = filteredLeads
            .map((lead: any) => getLeadDaysToClose(lead))
            .filter((days: number | null): days is number => days !== null)

        const avgDaysToClose = closedLeadDays.length > 0
            ? Math.round(closedLeadDays.reduce((sum, days) => sum + days, 0) / closedLeadDays.length)
            : 0

        const winRate = wonCount + lostCount > 0
            ? Number(((wonCount / (wonCount + lostCount)) * 100).toFixed(1))
            : 0

        // 🔒 SECURITY: Role-Based Data Filtering
        // Only Admins (CEO) see full PII. Agents see redacted info.
        const isAdmin = session.user.role === 'admin'

        // Transform to FINX schema
        const transformedLeads = paginatedLeads.map((lead: any) => ({
            id: getLeadId(lead),
            name: getLeadName(lead),
            // EMAIL: Mask if not admin
            email: isAdmin ? getLeadEmail(lead) : '***@***.***', // Simple masking for demo
            // PHONE: Mask if not admin
            phone: isAdmin ? getLeadPhone(lead) : '+971 50 *** ****',
            status: getLeadStatus(lead),
            source: getLeadSource(lead),
            assignedTo: getLeadAssignedTo(lead),
            loanAmount: getLeadLoanAmount(lead),
            propertyValue: getLeadPropertyValue(lead),
            applicationStatus: getLeadApplicationStatus(lead),
            outcome: getLeadOutcome(lead),
            cancelationReason: getLeadCancelationReason(lead),
            payoutAed: getLeadPayoutAed(lead),
            daysToClose: getLeadDaysToClose(lead),
            nationality: lead.Nationality,
            // SALARY: Hide if not admin
            salary: isAdmin ? lead['Salarysalary (round to closest 1k)'] : null,
            createdDate: getLeadCreatedDate(lead),
            modifiedDate: getLeadModifiedDate(lead),
            lastContact: lead['Last Contact'],
            preApprovalAmount: lead['Pre-approval amount'],
            // EMIRATES ID: Hide if not admin (Critical PII)
            emiratesId: isAdmin ? lead['Emirates ID'] : null,
            comments: lead.Comments,
            rawData: isAdmin ? lead : undefined // Hide raw data for non-admins
        }))

        return NextResponse.json({
            success: true,
            data: transformedLeads,
            pagination: {
                page,
                perPage,
                total,
                totalPages: Math.ceil(total / perPage)
            },
            summary: {
                total,
                outcomes: {
                    active: activeCount,
                    won: wonCount,
                    lost: lostCount,
                },
                winRate,
                totalLoanAmount,
                totalPayoutAed,
                avgDaysToClose,
            },
            meta: getLeadsDataMeta(leadsData),
        })
    } catch (error) {
        console.error('Error loading leads data:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to load leads data' },
            { status: 500 }
        )
    }
}
