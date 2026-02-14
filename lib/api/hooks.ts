import useSWR from 'swr'
import { fetcher, buildQuery } from './client'

// TypeScript interfaces
export interface Lead {
    id: string
    name: string
    email: string
    phone: string
    source: string
    createdDate: string
    modifiedDate?: string
    status: 'New' | 'Contacted' | 'Qualified' | 'Unqualified'
    loanAmount?: number
    assignedTo?: string
    rawData?: Record<string, any>
    comments?: string
    applicationStatus?: string
    outcome?: 'active' | 'won' | 'lost'
    cancelationReason?: string
    payoutAed?: number
    daysToClose?: number | null
}

export interface LeadFilters {
    page?: number
    per_page?: number
    status?: string
    source?: string
    search?: string
    assigned_to?: string
    pipeline?: 'active' | 'closed'
    outcome?: 'active' | 'won' | 'lost'
    created_on?: string
    created_from?: string
    created_to?: string
}

export interface PaginationInfo {
    page: number
    perPage: number
    total: number
    totalPages: number
}

export interface LeadsMeta {
    source: 'cache' | 'snapshot' | 'none'
    sourceFile: string | null
    updatedAt: string | null
    lastSyncedAt: string | null
    upstreamUrl: string
}

export interface LeadsSummary {
    total: number
    outcomes: {
        active: number
        won: number
        lost: number
    }
    winRate: number
    totalLoanAmount: number
    totalPayoutAed: number
    avgDaysToClose: number
}

// Custom hook for leads
export function useLeads(filters?: LeadFilters) {
    const query = filters ? buildQuery(filters) : ''
    const { data, error, isLoading, mutate } = useSWR(
        `/api/leads${query ? `?${query}` : ''}`,
        fetcher,
        {
            refreshInterval: 30000, // Auto-refresh every 30 seconds
            revalidateOnFocus: true,
            dedupingInterval: 5000,
        }
    )

    return {
        leads: (data?.data || []) as Lead[],
        pagination: data?.pagination as PaginationInfo,
        summary: data?.summary as LeadsSummary | undefined,
        meta: data?.meta as LeadsMeta | undefined,
        isLoading,
        isError: error,
        mutate, // For manual revalidation
    }
}

// Custom hook for dashboard data
export function useDashboard() {
    const { data, error, isLoading, mutate } = useSWR(
        '/api/dashboard',
        fetcher,
        {
            refreshInterval: 60000, // Refresh every minute
            revalidateOnFocus: true,
        }
    )

    return {
        stats: data?.stats,
        recentLeads: data?.recentLeads || [],
        recentActivity: data?.recentActivity || [],
        isLoading,
        isError: error,
        mutate,
    }
}

// Custom hook for interactions
export function useInteractions(leadId?: string) {
    const query = leadId ? `?lead_id=${leadId}` : ''
    const { data, error, isLoading } = useSWR(
        `/api/interactions${query}`,
        fetcher,
        {
            refreshInterval: 30000,
        }
    )

    return {
        interactions: data?.data || [],
        isLoading,
        isError: error,
    }
}

// Hook for single lead (for detail pages)
export function useLead(id: string) {
    const { data, error, isLoading, mutate } = useSWR(
        id ? `/api/leads/${id}` : null,
        fetcher
    )

    return {
        lead: data?.data as Lead,
        isLoading,
        isError: error,
        mutate,
    }
}
