import useSWR from 'swr'
import { fetcher } from './client'

// Executive dashboard hook
export function useExecutiveDashboard() {
    const { data, error, isLoading, mutate } = useSWR(
        '/api/dashboard/executive',
        fetcher,
        {
            refreshInterval: 60000, // Refresh every minute
            revalidateOnFocus: true,
        }
    )

    return {
        kpis: data?.kpis,
        exceptions: data?.exceptions,
        insights: data?.insights,
        hotLeads: data?.hotLeads || [],
        isLoading,
        isError: error,
        mutate,
    }
}
