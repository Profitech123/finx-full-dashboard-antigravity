"use client"

import { useState, useEffect, useCallback } from 'react'
import { X, Search, User, TrendingUp, BarChart3, Settings, FileText } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface SearchResult {
    id: string
    type: 'lead' | 'page' | 'action'
    title: string
    subtitle?: string
    url?: string
    icon: any
    action?: () => void
}

export function GlobalSearch() {
    const [isOpen, setIsOpen] = useState(false)
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<SearchResult[]>([])
    const [selectedIndex, setSelectedIndex] = useState(0)
    const router = useRouter()

    // Keyboard shortcut to open search (Cmd/Ctrl + K)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault()
                setIsOpen(true)
            }
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false)
                setQuery('')
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen])

    // Search functionality
    const performSearch = useCallback(async (searchQuery: string) => {
        if (!searchQuery.trim()) {
            setResults([])
            return
        }

        const lowerQuery = searchQuery.toLowerCase()

        // Quick navigation pages
        const pages: SearchResult[] = [
            {
                id: 'dashboard',
                type: 'page',
                title: 'Dashboard',
                subtitle: 'Overview and statistics',
                url: '/',
                icon: TrendingUp,
            },
            {
                id: 'executive',
                type: 'page',
                title: 'Executive Dashboard',
                subtitle: 'CEO view with KPIs',
                url: '/dashboard/executive',
                icon: BarChart3,
            },
            {
                id: 'my-work',
                type: 'page',
                title: 'My Work',
                subtitle: 'Your tasks and leads',
                url: '/dashboard/my-work',
                icon: User,
            },
            {
                id: 'leads',
                type: 'page',
                title: 'Leads',
                subtitle: 'All leads',
                url: '/contacts/leads',
                icon: User,
            },
            {
                id: 'reports',
                type: 'page',
                title: 'Analytics & Reports',
                subtitle: 'Business intelligence',
                url: '/reports',
                icon: BarChart3,
            },
            {
                id: 'settings',
                type: 'page',
                title: 'Settings',
                subtitle: 'Configure your CRM',
                url: '/settings',
                icon: Settings,
            },
        ]

        // Filter pages that match the query
        const matchingPages = pages.filter(
            page =>
                page.title.toLowerCase().includes(lowerQuery) ||
                page.subtitle?.toLowerCase().includes(lowerQuery)
        )

        // Search leads (simplified - in production, would call API)
        let leadResults: SearchResult[] = []

        try {
            const response = await fetch(`/api/leads?per_page=5&search=${encodeURIComponent(searchQuery)}`)
            const data = await response.json()

            if (data.success && data.data) {
                leadResults = data.data.map((lead: any) => ({
                    id: `lead-${lead.id}`,
                    type: 'lead' as const,
                    title: lead.name,
                    subtitle: `${lead.email || ''} • ${lead.phone || ''}`,
                    url: `/contacts/${lead.id}`,
                    icon: User,
                }))
            }
        } catch (error) {
            console.error('Search error:', error)
        }

        setResults([...matchingPages, ...leadResults])
    }, [])

    // Debounced search
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            performSearch(query)
        }, 200)

        return () => clearTimeout(timeoutId)
    }, [query, performSearch])

    // Handle keyboard navigation
    useEffect(() => {
        if (!isOpen) return

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault()
                setSelectedIndex(prev => (prev + 1) % results.length)
            } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setSelectedIndex(prev => (prev - 1 + results.length) % results.length)
            } else if (e.key === 'Enter' && results[selectedIndex]) {
                e.preventDefault()
                handleSelectResult(results[selectedIndex])
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen, results, selectedIndex])

    const handleSelectResult = (result: SearchResult) => {
        if (result.url) {
            router.push(result.url)
        } else if (result.action) {
            result.action()
        }
        setIsOpen(false)
        setQuery('')
        setSelectedIndex(0)
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => {
                    setIsOpen(false)
                    setQuery('')
                }}
            />

            {/* Search Modal */}
            <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-3 px-4 py-4 border-b">
                    <Search className="h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search leads, pages, or navigate..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        autoFocus
                        className="flex-1 outline-none text-lg"
                    />
                    <button
                        onClick={() => {
                            setIsOpen(false)
                            setQuery('')
                        }}
                        className="p-1 hover:bg-gray-100 rounded"
                    >
                        <X className="h-5 w-5 text-gray-400" />
                    </button>
                </div>

                {/* Results */}
                <div className="max-h-[60vh] overflow-y-auto">
                    {results.length === 0 && query.trim() === '' && (
                        <div className="p-8 text-center text-gray-500">
                            <Search className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                            <p className="text-sm">Start typing to search...</p>
                            <div className="mt-4 text-xs text-gray-400">
                                <p>Try searching for leads, pages, or actions</p>
                            </div>
                        </div>
                    )}

                    {results.length === 0 && query.trim() !== '' && (
                        <div className="p-8 text-center text-gray-500">
                            <Search className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                            <p className="text-sm">No results found for "{query}"</p>
                        </div>
                    )}

                    {results.length > 0 && (
                        <div className="py-2">
                            {results.map((result, index) => {
                                const Icon = result.icon
                                return (
                                    <button
                                        key={result.id}
                                        onClick={() => handleSelectResult(result)}
                                        onMouseEnter={() => setSelectedIndex(index)}
                                        className={`
                      w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                      ${index === selectedIndex ? 'bg-finx-blue-50' : 'hover:bg-gray-50'}
                    `}
                                    >
                                        <div
                                            className={`
                        p-2 rounded-lg
                        ${result.type === 'lead' ? 'bg-finx-green-100' : 'bg-finx-blue-100'}
                      `}
                                        >
                                            <Icon
                                                className={`
                          h-4 w-4
                          ${result.type === 'lead' ? 'text-finx-green-600' : 'text-finx-blue-600'}
                        `}
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-medium text-gray-900 truncate">
                                                {result.title}
                                            </div>
                                            {result.subtitle && (
                                                <div className="text-sm text-gray-500 truncate">
                                                    {result.subtitle}
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-xs text-gray-400 capitalize">
                                            {result.type}
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    )}
                </div>

                {/* Footer with keyboard shortcuts */}
                <div className="border-t px-4 py-3 bg-gray-50 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <kbd className="px-2 py-1 bg-white border rounded shadow-sm">↑↓</kbd>
                            <span>Navigate</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <kbd className="px-2 py-1 bg-white border rounded shadow-sm">Enter</kbd>
                            <span>Select</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <kbd className="px-2 py-1 bg-white border rounded shadow-sm">Esc</kbd>
                            <span>Close</span>
                        </div>
                    </div>
                    <div className="text-gray-400">
                        Press <kbd className="px-1.5 py-0.5 bg-white border rounded text-xs">⌘K</kbd> to open
                    </div>
                </div>
            </div>
        </div>
    )
}
