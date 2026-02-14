"use client"

import { useParams, useRouter } from "next/navigation"
import { useLead } from "@/lib/api/hooks"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Phone, Mail, User, Building2, MapPin, Calendar } from "lucide-react"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatCurrency, formatDate } from "@/lib/utils/formatters"

export default function LeadDetailPage() {
    const params = useParams()
    const router = useRouter()
    const id = params?.id as string
    const { lead, isLoading, isError } = useLead(id)

    if (isLoading) {
        return (
            <div className="p-8 flex justify-center">
                <div className="animate-pulse text-gray-500">Loading lead details...</div>
            </div>
        )
    }

    if (isError || !lead) {
        return (
            <div className="p-8">
                <div className="text-red-500 mb-4">Failed to load lead details</div>
                <Button onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Leads
                </Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                    </Button>
                    <div className="flex-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">{lead.name}</h1>
                            <StatusBadge status={lead.status} />
                        </div>
                        <p className="text-gray-500 text-sm mt-1">ID: {lead.id}</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <Phone className="h-4 w-4 mr-2" />
                            Call
                        </Button>
                        <Button variant="outline">
                            <Mail className="h-4 w-4 mr-2" />
                            Email
                        </Button>
                        <Button className="bg-finx-blue-600 hover:bg-finx-blue-700">
                            Convert to Deal
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Main Info */}
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Lead Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Email</label>
                                    <p className="text-gray-900">{lead.email}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Phone</label>
                                    <p className="text-gray-900">{lead.phone}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Source</label>
                                    <Badge variant="outline" className="mt-1">{lead.source}</Badge>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Created Date</label>
                                    <div className="flex items-center gap-1 mt-1 text-gray-900">
                                        <Calendar className="h-3.5 w-3.5 text-gray-400" />
                                        {formatDate(lead.createdDate)}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Assigned To</label>
                                    <div className="flex items-center gap-1 mt-1 font-medium text-finx-blue-600">
                                        <User className="h-3.5 w-3.5" />
                                        {lead.assignedTo || "Unassigned"}
                                    </div>
                                </div>
                                {(lead.loanAmount !== undefined && lead.loanAmount !== null) && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Loan Amount</label>
                                        <p className="text-lg font-semibold text-green-600">
                                            {formatCurrency(lead.loanAmount)}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Metadata / Sidebar */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Property Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {lead.rawData?.["Property Type"] && (
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Property Type</label>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Building2 className="h-4 w-4 text-gray-400" />
                                        <span>{lead.rawData["Property Type"]}</span>
                                    </div>
                                </div>
                            )}
                            {(lead.rawData?.City || lead.rawData?.Emirate) && (
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Location</label>
                                    <div className="flex items-center gap-2 mt-1">
                                        <MapPin className="h-4 w-4 text-gray-400" />
                                        <span>{lead.rawData?.City || lead.rawData?.Emirate}</span>
                                    </div>
                                </div>
                            )}
                            {lead.rawData?.Nationality && (
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Nationality</label>
                                    <p className="mt-1">{lead.rawData.Nationality}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
