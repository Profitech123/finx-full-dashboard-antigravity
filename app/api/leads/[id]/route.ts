import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadLeadsData } from '@/lib/server/data-store'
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

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params

        // 🔒 SECURITY: Verify Authentication
        const session = await auth()
        if (!session || !session.user) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }

        const leadsData = loadLeadsData()
        const allLeads = leadsData.records

        // Find the lead
        const lead = allLeads.find((l: any) => getLeadId(l) === id)

        if (!lead) {
            return NextResponse.json(
                { success: false, error: 'Lead not found' },
                { status: 404 }
            )
        }

        // 🔒 SECURITY: Role-Based Data Filtering
        const isAdmin = session.user.role === 'admin'

        // Transform to FINX schema (consistent with /api/leads)
        const transformedLead = {
            id: getLeadId(lead),
            name: getLeadName(lead),
            // EMAIL: Mask if not admin
            email: isAdmin ? getLeadEmail(lead) : '***@***.***',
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
            // EMIRATES ID: Hide if not admin
            emiratesId: isAdmin ? lead['Emirates ID'] : null,
            comments: lead.Comments,
            rawData: isAdmin ? lead : undefined
        }

        return NextResponse.json({
            success: true,
            data: transformedLead
        })

    } catch (error) {
        console.error('Error loading lead details:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to load lead details' },
            { status: 500 }
        )
    }
}
