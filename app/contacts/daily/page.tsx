"use client"

import { useMemo, useState } from "react"
import { useLeads } from "@/lib/api/hooks"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { StatusBadge } from "@/components/shared/status-badge"
import { RefreshCw, Search } from "lucide-react"
import { formatCurrency } from "@/lib/utils/formatters"

function getTodayDateKey() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export default function DailyLeadsPage() {
  const { toast } = useToast()
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey())
  const [isSyncing, setIsSyncing] = useState(false)

  const { leads, pagination, meta, isLoading, mutate } = useLeads({
    page,
    per_page: 50,
    created_on: selectedDate,
    search: searchTerm || undefined,
  })

  const totalLeadsForDay = pagination?.total ?? leads.length

  const dateLabel = useMemo(() => {
    const parsed = new Date(selectedDate)
    if (Number.isNaN(parsed.getTime())) return selectedDate
    return parsed.toLocaleDateString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }, [selectedDate])

  const handleSyncNow = async () => {
    setIsSyncing(true)
    try {
      const response = await fetch("/api/leads/sync", { method: "POST" })
      const payload = await response.json()

      if (!response.ok || !payload.success) {
        throw new Error(payload.error || "Failed to update leads")
      }

      await mutate()
      toast({
        title: "Daily leads updated",
        description: `Fetched ${payload.meta?.totalRecords ?? 0} leads from API`,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update failed",
        description: error instanceof Error ? error.message : "Unable to sync now",
      })
    } finally {
      setIsSyncing(false)
    }
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1500px] space-y-6 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Daily Leads</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {totalLeadsForDay.toLocaleString()} leads on {dateLabel}
            </p>
            {meta?.updatedAt && (
              <p className="mt-1 text-xs text-muted-foreground">
                Last update: {new Date(meta.updatedAt).toLocaleString()}
              </p>
            )}
          </div>
          <Button onClick={handleSyncNow} disabled={isSyncing}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isSyncing ? "animate-spin" : ""}`} />
            {isSyncing ? "Updating..." : "Update Now"}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 md:flex-row">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value || getTodayDateKey())
                  setPage(1)
                }}
                className="md:w-56"
              />
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search name, email, phone..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    setPage(1)
                  }}
                  className="pl-9"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Leads ({totalLeadsForDay.toLocaleString()})</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/40">
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Lead</th>
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Contact</th>
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Source</th>
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Loan Amount</th>
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Status</th>
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-sm text-muted-foreground">
                        Loading daily leads...
                      </td>
                    </tr>
                  ) : leads.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-sm text-muted-foreground">
                        No leads found for this date.
                      </td>
                    </tr>
                  ) : (
                    leads.map((lead) => (
                      <tr key={lead.id} className="border-b border-border/60">
                        <td className="p-4">
                          <div className="font-semibold text-foreground">{lead.name}</div>
                          <div className="text-xs text-muted-foreground">{lead.assignedTo || "Unassigned"}</div>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          <div>{lead.email}</div>
                          <div>{lead.phone}</div>
                        </td>
                        <td className="p-4 text-sm text-foreground">{lead.source}</td>
                        <td className="p-4 text-sm font-medium text-foreground">{formatCurrency(lead.loanAmount || 0)}</td>
                        <td className="p-4">
                          <StatusBadge status={lead.status} />
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">{lead.createdDate || "-"}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Page {pagination.page} of {pagination.totalPages}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={pagination.page <= 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((prev) => Math.min(pagination.totalPages, prev + 1))}
                disabled={pagination.page >= pagination.totalPages}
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
