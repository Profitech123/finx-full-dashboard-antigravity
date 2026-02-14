"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { XCircle, AlertTriangle } from 'lucide-react'

interface Deal {
  id: string
  clientName: string
  loanValue: number
  propertyType: string
  location: string
}

interface MarkAsLostModalProps {
  deal: Deal
  isOpen: boolean
  onClose: () => void
  onConfirm: (lostData: any) => void
}

export function MarkAsLostModal({ deal, isOpen, onClose, onConfirm }: MarkAsLostModalProps) {
  const [formData, setFormData] = useState({
    reasonForLoss: '',
    detailedReason: '',
    notes: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const lossReasons = [
    "Rejected by Bank - Credit Score",
    "Rejected by Bank - Insufficient Income",
    "Rejected by Bank - Employment History",
    "Rejected by Bank - Property Valuation",
    "Rejected by Bank - Debt-to-Income Ratio",
    "Client Withdrew - Changed Mind",
    "Client Withdrew - Found Better Rate",
    "Client Withdrew - Personal Circumstances",
    "Lost to Competitor - Better Terms",
    "Lost to Competitor - Faster Processing",
    "Lost to Competitor - Relationship",
    "Property Deal Fell Through",
    "Documentation Issues - Client",
    "Documentation Issues - Property",
    "Visa/Residency Issues",
    "Salary Transfer Requirements",
    "Islamic Banking Requirements",
    "Other"
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const lostData = {
      ...formData,
      outcome: 'Lost',
      closedAt: new Date().toISOString(),
      finalLoanAmount: 0,
      commissionEarned: 0
    }

    onConfirm(lostData)
    setIsSubmitting(false)
  }

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const getReasonCategory = (reason: string) => {
    if (reason.startsWith("Rejected by Bank")) return "Bank Rejection"
    if (reason.startsWith("Client Withdrew")) return "Client Decision"
    if (reason.startsWith("Lost to Competitor")) return "Competition"
    if (reason.startsWith("Documentation")) return "Documentation"
    return "Other"
  }

  const getReasonColor = (reason: string) => {
    const category = getReasonCategory(reason)
    switch (category) {
      case "Bank Rejection": return "text-red-600"
      case "Client Decision": return "text-blue-600"
      case "Competition": return "text-orange-600"
      case "Documentation": return "text-yellow-600"
      default: return "text-gray-600"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl text-red-700">
            <XCircle className="h-5 w-5" />
            Log Reason for Loss
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Deal Summary */}
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h3 className="font-semibold text-red-800 mb-2">Deal Summary</h3>
            <div className="text-sm text-red-700 space-y-1">
              <div><span className="font-medium">Client:</span> {deal.clientName}</div>
              <div><span className="font-medium">Property:</span> {deal.propertyType} in {deal.location}</div>
              <div><span className="font-medium">Loan Value:</span> AED {deal.loanValue.toLocaleString()}</div>
            </div>
          </div>

          {/* Loss Details */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reasonForLoss">Primary Reason for Loss *</Label>
              <Select
                value={formData.reasonForLoss}
                onValueChange={(value) => updateFormData('reasonForLoss', value)}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select the main reason" />
                </SelectTrigger>
                <SelectContent>
                  {lossReasons.map((reason) => (
                    <SelectItem key={reason} value={reason}>
                      <div className="flex items-center gap-2">
                        <span className={getReasonColor(reason)}>●</span>
                        <span>{reason}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formData.reasonForLoss && (
                <div className="text-xs text-gray-600">
                  Category: <span className={getReasonColor(formData.reasonForLoss)}>
                    {getReasonCategory(formData.reasonForLoss)}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="detailedReason">Detailed Explanation</Label>
              <Textarea
                id="detailedReason"
                value={formData.detailedReason}
                onChange={(e) => updateFormData('detailedReason', e.target.value)}
                placeholder="Provide more specific details about why this deal was lost..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Learning Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                placeholder="What can we learn from this? How can we improve for next time?"
                rows={3}
              />
            </div>
          </div>

          {/* Learning Opportunity */}
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-yellow-800 text-sm">Learning Opportunity</h4>
                <p className="text-sm text-yellow-700 mt-1">
                  This data helps improve our success rate. Consider what could have been done 
                  differently and document it in the notes above.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !formData.reasonForLoss}
              className="bg-red-600 hover:bg-red-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Closing Deal...
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 mr-2" />
                  Confirm & Close Deal
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
