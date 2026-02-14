import useSWR from 'swr'
import { fetcher } from './client'

export interface AnalyticsData {
    overview: {
        totalLeads: number
        contactedLeads: number
        qualifiedLeads: number
        convertedLeads: number
        contactRate: string
        qualificationRate: string
        conversionRate: string
        avgLoanAmount: number
        totalPipelineValue: number
        qualifiedPipelineValue: number
    }
    conversionFunnel: Array<{
        stage: string
        count: number
        percentage: number | string
    }>
    leadSources: Array<{
        name: string
        count: number
        percentage: string
    }>
    propertyTypes: Array<{
        name: string
        count: number
        percentage: string
    }>
    locations: Array<{
        name: string
        count: number
        percentage: string
    }>
    monthlyTrends: Array<{
        month: string
        new: number
        contacted: number
        qualified: number
    }>
    teamPerformance: Array<{
        name: string
        leads: number
        conversions: number
        conversionRate: number
        pipelineValue: number
    }>
}

export function useAnalytics() {
    const { data, error, isLoading } = useSWR<{ success: boolean; data: AnalyticsData }>(
        '/api/analytics',
        fetcher,
        {
            refreshInterval: 300000, // Refresh every 5 minutes (analytics don't need to be as real-time)
            revalidateOnFocus: false, // Don't revalidate on window focus for analytics
        }
    )

    return {
        analytics: data?.data,
        isLoading,
        isError: error,
    }
}
