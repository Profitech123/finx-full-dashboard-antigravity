"use client"

import { useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLeads } from "@/lib/api/hooks"
import { formatCurrency, formatDate } from "@/lib/utils/formatters"
import { Calendar, CheckCircle, Download, Search, XCircle } from "lucide-react"

function OutcomeBadge({ outcome }: { outcome?: "active" | "won" | "lost" }) {
  if (outcome === "won") {
    return (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
        <CheckCircle className="mr-1 h-3 w-3" /> Won
      </Badge>
    )
  }

  return (
    <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
      <XCircle className="mr-1 h-3 w-3" /> Lost
    </Badge>
  )
}

export default function ClosedDealsPage() {
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [outcomeFilter, setOutcomeFilter] = useState<"all" | "won" | "lost">("all")
  const [sourceFilter, setSourceFilter] = useState<string>("all")

  const { leads, pagination, summary, isLoading } = useLeads({
    page,
    per_page: 50,
    pipeline: "closed",
    outcome: outcomeFilter === "all" ? undefined : outcomeFilter,
    source: sourceFilter === "all" ? undefined : sourceFilter,
    search: searchTerm || undefined,
  })

  const closedDeals = leads || []

  const uniqueSources = useMemo(() => {
    return [...new Set(closedDeals.map((deal) => deal.source).filter(Boolean))].sort()
  }, [closedDeals])

  const totalClosed = summary?.outcomes ? summary.outcomes.won + summary.outcomes.lost : closedDeals.length

  const getDisplayDate = (modifiedDate?: string, createdDate?: string) => {
    const candidate = modifiedDate || createdDate
    if (!candidate) return "-"
    const parsed = new Date(candidate)
    if (Number.isNaN(parsed.getTime())) return "-"
    return formatDate(candidate)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl p-4 md:p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Closed Deals</h1>
          <p className="mt-1 text-gray-600">Historical record of won and lost mortgage outcomes</p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-5">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{totalClosed.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Total Closed</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{summary?.outcomes?.won ?? 0}</div>
              <div className="text-sm text-gray-600">Won</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{summary?.outcomes?.lost ?? 0}</div>
              <div className="text-sm text-gray-600">Lost</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{summary?.winRate?.toFixed(1) ?? "0.0"}%</div>
              <div className="text-sm text-gray-600">Win Rate</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{summary?.avgDaysToClose ?? 0}</div>
              <div className="text-sm text-gray-600">Avg Days to Close</div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search by client, email, phone..."
                    value={searchTerm}
                    onChange={(e) => {
                      setPage(1)
                      setSearchTerm(e.target.value)
                    }}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Select
                  value={outcomeFilter}
                  onValueChange={(value: "all" | "won" | "lost") => {
                    setPage(1)
                    setOutcomeFilter(value)
                  }}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Outcome" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Outcomes</SelectItem>
                    <SelectItem value="won">Won Only</SelectItem>
                    <SelectItem value="lost">Lost Only</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={sourceFilter}
                  onValueChange={(value) => {
                    setPage(1)
                    setSourceFilter(value)
                  }}
                >
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    {uniqueSources.map((source) => (
                      <SelectItem key={source} value={source}>
                        {source}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button variant="outline" className="bg-transparent">
                  <Download className="mr-2 h-4 w-4" /> Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Closed Deals ({pagination?.total?.toLocaleString() ?? 0})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="p-4 text-left font-semibold text-gray-700">Client</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Outcome</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Loan Amount</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Payout</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Close Date</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Days to Close</th>
                    <th className="p-4 text-left font-semibold text-gray-700">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={7} className="h-24 text-center text-gray-500">Loading closed deals...</td>
                    </tr>
                  ) : closedDeals.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="h-24 text-center text-gray-500">No closed deals found.</td>
                    </tr>
                  ) : (
                    closedDeals.map((deal) => (
                      <tr key={deal.id} className="border-b hover:bg-gray-50">
                        <td className="p-4">
                          <div className="font-semibold text-gray-900">{deal.name}</div>
                          <div className="text-xs text-gray-500">{deal.email || deal.phone}</div>
                          {deal.cancelationReason && (
                            <div className="mt-1 max-w-56 truncate text-xs text-red-600" title={deal.cancelationReason}>
                              {deal.cancelationReason}
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <OutcomeBadge outcome={deal.outcome} />
                        </td>
                        <td className="p-4 font-medium text-gray-900">{formatCurrency(deal.loanAmount || 0)}</td>
                        <td className="p-4 font-medium text-gray-900">{formatCurrency(deal.payoutAed || 0)}</td>
                        <td className="p-4 text-gray-600">
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="h-3 w-3" />
                            {getDisplayDate(deal.modifiedDate, deal.createdDate)}
                          </div>
                        </td>
                        <td className="p-4 text-gray-600">{deal.daysToClose ?? "-"}</td>
                        <td className="p-4 text-gray-600">{deal.source}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {pagination && pagination.totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Page {pagination.page} of {pagination.totalPages}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={pagination.page === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={pagination.page === pagination.totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
