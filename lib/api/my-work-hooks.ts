import useSWR from 'swr'
import { fetcher } from './client'

// My Work dashboard hook
export function useMyWork(userId?: string) {
    const query = userId ? `?user_id=${userId}` : ''
    const { data, error, isLoading, mutate } = useSWR(
        `/api/my-work${query}`,
        fetcher,
        {
            refreshInterval: 30000, // Refresh every 30 seconds
            revalidateOnFocus: true,
        }
    )

    return {
        tasks: data?.tasks,
        performance: data?.performance,
        recentActivity: data?.recentActivity || [],
        summary: data?.summary,
        isLoading,
        isError: error,
        mutate,
    }
}
