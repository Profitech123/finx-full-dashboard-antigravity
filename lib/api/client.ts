import useSWR from 'swr'

// API base configuration
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || ''

// Generic fetcher for SWR
export const fetcher = async (url: string) => {
    const res = await fetch(url)

    if (!res.ok) {
        const error: any = new Error('API request failed')
        error.status = res.status
        throw error
    }

    return res.json()
}

// API client with methods
export const apiClient = {
    // GET request
    get: async (endpoint: string, params?: Record<string, any>) => {
        const url = new URL(`${API_BASE}${endpoint}`, window.location.origin)
        if (params) {
            Object.keys(params).forEach(key => {
                if (params[key] !== undefined && params[key] !== null) {
                    url.searchParams.append(key, params[key].toString())
                }
            })
        }
        return fetcher(url.toString())
    },

    // POST request
    post: async (endpoint: string, data?: any) => {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })

        if (!res.ok) throw new Error('POST request failed')
        return res.json()
    },

    // PUT request
    put: async (endpoint: string, data?: any) => {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })

        if (!res.ok) throw new Error('PUT request failed')
        return res.json()
    },

    // DELETE request
    delete: async (endpoint: string) => {
        const res = await fetch(`${API_BASE}${endpoint}`, { method: 'DELETE' })
        if (!res.ok) throw new Error('DELETE request failed')
        return res.json()
    },
}

// Build query string from filters
export function buildQuery(params: Record<string, any>): string {
    const query = new URLSearchParams()
    Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
            query.append(key, params[key].toString())
        }
    })
    return query.toString()
}
