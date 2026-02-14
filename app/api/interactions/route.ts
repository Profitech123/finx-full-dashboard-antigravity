import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { loadInteractionsData } from '@/lib/server/data-store'

export async function GET(request: Request) {
    try {
        const session = await auth()
        if (!session) {
            return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
        }
        const { searchParams } = new URL(request.url)
        const leadId = searchParams.get('lead_id')
        const page = parseInt(searchParams.get('page') || '1')
        const perPage = parseInt(searchParams.get('per_page') || '20')

        // Read latest interactions data
        const allInteractions = loadInteractionsData().records

        // Filter by lead ID if provided
        let filteredInteractions = allInteractions
        if (leadId) {
            filteredInteractions = allInteractions.filter((interaction: any) =>
                interaction['Lead'] === leadId || interaction['Lead ID'] === leadId
            )
        }

        // Calculate pagination
        const total = filteredInteractions.length
        const startIndex = (page - 1) * perPage
        const endIndex = startIndex + perPage
        const paginatedInteractions = filteredInteractions.slice(startIndex, endIndex)

        // Transform to FINX schema
        const transformedInteractions = paginatedInteractions.map((interaction: any) => ({
            id: interaction._id,
            leadId: interaction['Lead'] || interaction['Lead ID'],
            type: interaction.Type || 'Note',
            interaction: interaction.Interaction,
            createdBy: interaction['Created By'],
            createdDate: interaction['Created Date'],
            modifiedDate: interaction['Modified Date'],
            rawData: interaction
        }))

        return NextResponse.json({
            success: true,
            data: transformedInteractions,
            pagination: {
                page,
                perPage,
                total,
                totalPages: Math.ceil(total / perPage)
            }
        })
    } catch (error) {
        console.error('Error loading interactions data:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to load interactions data' },
            { status: 500 }
        )
    }
}
