"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Calendar, Building2 } from "lucide-react"
import { StatusBadge } from "./status-badge"
import { formatCurrency, formatDate } from "@/lib/utils/formatters"

export interface LeadCardProps {
    id: string
    name: string
    email: string
    phone: string
    source: string
    status: string
    createdDate: string
    loanAmount?: number
    location?: string
    propertyType?: string
    onCall?: (id: string) => void
    onEmail?: (id: string) => void
    onConvert?: (id: string) => void
    assignedTo?: string
    onView?: (id: string) => void
}

export function LeadCard({
    id,
    name,
    email,
    phone,
    source,
    status,
    createdDate,
    loanAmount,
    location,
    propertyType,
    onCall,
    onEmail,
    onConvert,
    assignedTo,
    onView,
}: LeadCardProps) {
    return (
        <Card className="border-border/70 bg-card/90 transition-shadow hover:shadow-[0_14px_30px_-20px_hsl(var(--foreground)/0.55)]">
            <CardContent className="p-4">
                {/* Header - Name and Status */}
                <div className="flex items-start justify-between mb-3">
                    <div>
                        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
                        {loanAmount && (
                            <p className="text-sm font-semibold text-primary">
                                {formatCurrency(loanAmount)}
                            </p>
                        )}
                    </div>
                    <StatusBadge status={status} size="sm" />
                </div>

                {/* Property Info */}
                {(propertyType || location) && (
                    <div className="mb-3 flex items-center gap-3 text-sm text-muted-foreground">
                        {propertyType && (
                            <div className="flex items-center gap-1">
                                <Building2 className="h-3.5 w-3.5" />
                                <span>{propertyType}</span>
                            </div>
                        )}
                        {location && (
                            <div className="flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" />
                                <span>{location}</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Contact Info */}
                <div className="space-y-1 mb-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-3.5 w-3.5" />
                        <span className="truncate">{email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-3.5 w-3.5" />
                        <span>{phone}</span>
                    </div>
                </div>

                {/* Assigned To - New Field */}
                {assignedTo && (
                    <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground/80">Manager:</span>
                        <span>{assignedTo}</span>
                    </div>
                )}

                {/* Metadata */}
                <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="text-xs">
                        {source}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formatDate(createdDate)}
                    </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                    {onView && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onView(id)}
                            className="flex-1"
                        >
                            View
                        </Button>
                    )}
                    {onCall && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onCall(id)}
                            className="flex-1"
                        >
                            <Phone className="h-3.5 w-3.5 mr-1" />
                            Call
                        </Button>
                    )}
                    {onConvert && (
                        <Button
                            size="sm"
                            onClick={() => onConvert(id)}
                            className="flex-1"
                        >
                            Convert
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
