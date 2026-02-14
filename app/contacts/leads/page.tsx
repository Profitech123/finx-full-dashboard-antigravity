"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LeadCard } from "@/components/shared/lead-card"
import { StatusBadge } from "@/components/shared/status-badge"

import { ExportButton } from "@/components/shared/export-button"
import { useLeads } from "@/lib/api/hooks"
import { useToast } from "@/hooks/use-toast"
import {
  Search,
  LayoutGrid,
  LayoutList,
  Plus,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Building2,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw,
} from 'lucide-react'
import { formatCurrency, formatDate } from "@/lib/utils/formatters"

import { useRouter } from "next/navigation"

export default function LeadsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [view, setView] = useState<'card' | 'list'>('card')
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sourceFilter, setSourceFilter] = useState<string>("all")
  const [page, setPage] = useState(1)
  const [isSyncing, setIsSyncing] = useState(false)

  // Fetch leads using SWR hook
  const { leads, pagination, meta, isLoading, mutate } = useLeads({
    page,
    per_page: 24,
    status: statusFilter !== 'all' ? statusFilter : undefined,
    source: sourceFilter !== 'all' ? sourceFilter : undefined,
    search: searchTerm || undefined,
  })

  // Filter leads locally for search
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = !searchTerm ||
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm)

    return matchesSearch
  })

  const handleCall = (id: string) => {
    console.log('Calling lead:', id)
    // TODO: Implement call functionality
  }

  const handleEmail = (id: string) => {
    console.log('Emailing lead:', id)
    // TODO: Implement email functionality
  }

  const handleConvert = (id: string) => {
    console.log('Converting lead:', id)
    // TODO: Implement convert functionality
  }

  const handleView = (id: string) => {
    router.push(`/contacts/leads/${id}`)
  }

  const handleUpdateFromApi = async () => {
    setIsSyncing(true)
    try {
      const response = await fetch('/api/leads/sync', { method: 'POST' })
      const payload = await response.json()

      if (!response.ok || !payload.success) {
        throw new Error(payload.error || 'Failed to update leads from API')
      }

      await mutate()

      toast({
        title: 'Leads updated',
        description: `Fetched ${payload.meta?.totalRecords ?? 0} leads from upstream API`,
      })
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Update failed',
        description: error instanceof Error ? error.message : 'Failed to update leads',
      })
    } finally {
      setIsSyncing(false)
    }
  }

  // Quick filter counts
  const statusCounts = {
    new: leads.filter(l => l.status === 'New').length,
    contacted: leads.filter(l => l.status === 'Contacted').length,
    qualified: leads.filter(l => l.status === 'Qualified').length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
            <p className="text-gray-600 mt-1">
              {pagination?.total?.toLocaleString() || 0} total leads
            </p>
            {meta?.updatedAt && (
              <p className="text-xs text-gray-500 mt-1">
                Last data update: {new Date(meta.updatedAt).toLocaleString()}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleUpdateFromApi} disabled={isSyncing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? "animate-spin" : ""}`} />
              {isSyncing ? "Updating..." : "Update From API"}
            </Button>
            <ExportButton
              data={filteredLeads}
              filename="leads_data"
              apiEndpoint="/api/leads"
              currentFilters={{
                status: statusFilter,
                source: sourceFilter,
                search: searchTerm
              }}
            />
            <Button className="bg-finx-blue-600 hover:bg-finx-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              New Lead
            </Button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search leads by name, email, or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full lg:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="New">New</SelectItem>
                  <SelectItem value="Contacted">Contacted</SelectItem>
                  <SelectItem value="Qualified">Qualified</SelectItem>
                  <SelectItem value="Unqualified">Unqualified</SelectItem>
                </SelectContent>
              </Select>

              {/* Source Filter */}
              <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="w-full lg:w-[180px]">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="Website">Website</SelectItem>
                  <SelectItem value="API">API</SelectItem>
                  <SelectItem value="Referral">Referral</SelectItem>
                </SelectContent>
              </Select>

              {/* View Toggle */}
              <div className="flex gap-1 border rounded-lg p-1">
                <Button
                  variant={view === 'card' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setView('card')}
                  className={view === 'card' ? 'bg-finx-blue-600' : ''}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant={view === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setView('list')}
                  className={view === 'list' ? 'bg-finx-blue-600' : ''}
                >
                  <LayoutList className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex gap-2 mt-4 flex-wrap">
              <Badge
                variant={statusFilter === 'all' ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-gray-100"
                onClick={() => setStatusFilter('all')}
              >
                All
              </Badge>
              <Badge
                variant={statusFilter === 'New' ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-finx-blue-50"
                onClick={() => setStatusFilter('New')}
              >
                New ({statusCounts.new})
              </Badge>
              <Badge
                variant={statusFilter === 'Contacted' ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-finx-amber-50"
                onClick={() => setStatusFilter('Contacted')}
              >
                Contacted ({statusCounts.contacted})
              </Badge>
              <Badge
                variant={statusFilter === 'Qualified' ? 'default' : 'outline'}
                className="cursor-pointer hover:bg-finx-green-50"
                onClick={() => setStatusFilter('Qualified')}
              >
                Qualified ({statusCounts.qualified})
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="h-6 w-3/4 bg-gray-200 animate-pulse rounded" />
                    <div className="h-4 w-1/2 bg-gray-200 animate-pulse rounded" />
                    <div className="h-4 w-2/3 bg-gray-200 animate-pulse rounded" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Card View */}
        {!isLoading && view === 'card' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                id={lead.id}
                name={lead.name}
                email={lead.email}
                phone={lead.phone}
                source={lead.source}
                status={lead.status}
                createdDate={lead.createdDate}
                loanAmount={lead.loanAmount}
                location={lead.rawData?.City || lead.rawData?.Emirate}
                propertyType={lead.rawData?.['Property Type']}
                onCall={handleCall}
                onEmail={handleEmail}
                onConvert={handleConvert}
                onView={handleView}
                assignedTo={lead.assignedTo}
              />
            ))}
          </div>
        )}

        {/* List View */}
        {!isLoading && view === 'list' && (
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left p-4 font-semibold text-gray-700">Lead</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Contact</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Property</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Source</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Manager</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Date</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                      <th className="text-left p-4 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <div>
                            <div className="font-semibold text-gray-900">{lead.name}</div>
                            {lead.loanAmount && (
                              <div className="text-sm font-medium text-finx-blue-600">
                                {formatCurrency(lead.loanAmount)}
                              </div>
                            )}
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-1 text-gray-600">
                              <Mail className="h-3 w-3" />
                              <span className="truncate max-w-[200px]">{lead.email}</span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-600">
                              <Phone className="h-3 w-3" />
                              <span>{lead.phone}</span>
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="space-y-1 text-sm">
                            {lead.rawData?.['Property Type'] && (
                              <div className="flex items-center gap-1 text-gray-700">
                                <Building2 className="h-3 w-3" />
                                {lead.rawData['Property Type']}
                              </div>
                            )}
                            {(lead.rawData?.City || lead.rawData?.Emirate) && (
                              <div className="flex items-center gap-1 text-gray-600">
                                <MapPin className="h-3 w-3" />
                                {lead.rawData.City || lead.rawData.Emirate}
                              </div>
                            )}
                          </div>
                        </td>

                        <td className="p-4">
                          <Badge variant="outline" className="text-xs">
                            {lead.source}
                          </Badge>
                        </td>

                        <td className="p-4">
                          {lead.assignedTo ? (
                            <div className="flex items-center gap-2">
                              <div className="h-6 w-6 rounded-full bg-finx-blue-100 flex items-center justify-center text-xs font-medium text-finx-blue-700">
                                {lead.assignedTo.charAt(0)}
                              </div>
                              <span className="text-sm text-gray-700">{lead.assignedTo}</span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400 italic">Unassigned</span>
                          )}
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Calendar className="h-3 w-3" />
                            {formatDate(lead.createdDate)}
                          </div>
                        </td>

                        <td className="p-4">
                          <StatusBadge status={lead.status} size="sm" />
                        </td>

                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleView(lead.id)}
                            >
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCall(lead.id)}
                            >
                              <Phone className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEmail(lead.id)}
                            >
                              <Mail className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleConvert(lead.id)}
                              className="bg-finx-blue-600 hover:bg-finx-blue-700"
                            >
                              Convert
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {!isLoading && filteredLeads.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No leads found</h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </CardContent>
          </Card>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Page {pagination.page} of {pagination.totalPages}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={pagination.page === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
                disabled={pagination.page === pagination.totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
