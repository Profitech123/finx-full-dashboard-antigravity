"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Download, Loader2 } from "lucide-react"
import { exportToCSV } from "@/lib/utils/csv-exporter"
import { useToast } from "@/hooks/use-toast"

interface ExportButtonProps {
    data: any[]
    filename?: string
    apiEndpoint?: string
    currentFilters?: Record<string, any>
}

export function ExportButton({
    data,
    filename = "export",
    apiEndpoint,
    currentFilters = {}
}: ExportButtonProps) {
    const { toast } = useToast()
    const [isExporting, setIsExporting] = useState(false)

    const handleExportCurrent = () => {
        exportToCSV(data, `${filename}_view`)
        toast({
            title: "Export started",
            description: `Downloading ${data.length} records...`,
        })
    }

    const handleExportAll = async () => {
        if (!apiEndpoint) return

        setIsExporting(true)
        try {
            // Construct query params from current filters
            const params = new URLSearchParams()
            Object.entries(currentFilters).forEach(([key, value]) => {
                if (value && value !== 'all') {
                    params.append(key, String(value))
                }
            })

            // Request all data (large page size)
            params.append('per_page', '100000')
            params.append('page', '1')

            toast({
                title: "Preparing export...",
                description: "Fetching all records. This may take a moment.",
            })

            const response = await fetch(`${apiEndpoint}?${params.toString()}`)
            const result = await response.json()

            if (!result.success) {
                throw new Error(result.error || 'Export failed')
            }

            const allData = result.data
            exportToCSV(allData, `${filename}_all`)

            toast({
                title: "Export complete",
                description: `Downloaded ${allData.length} records.`,
            })
        } catch (error) {
            console.error('Export error:', error)
            toast({
                variant: "destructive",
                title: "Export failed",
                description: "Could not fetch all records. Please try again.",
            })
        } finally {
            setIsExporting(false)
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" disabled={isExporting}>
                    {isExporting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Download className="mr-2 h-4 w-4" />
                    )}
                    {isExporting ? "Exporting..." : "Export"}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleExportCurrent}>
                    Export Current View ({data.length})
                </DropdownMenuItem>
                {apiEndpoint && (
                    <DropdownMenuItem onClick={handleExportAll}>
                        Export All Matching
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
