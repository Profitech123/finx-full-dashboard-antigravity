"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, DollarSign, Building2, Calendar } from 'lucide-react'

interface Deal {
  id: string
  clientName: string
  loanValue: number
  propertyType: string
  location: string
}

interface MarkAsWonModalProps {
  deal: Deal
  isOpen: boolean
  onClose: () => void
  onConfirm: (wonData: any) => void
}

export function MarkAsWonModal({ deal, isOpen, onClose, onConfirm }: MarkAsWonModalProps) {
  const [formData, setFormData] = useState({
    finalLoanAmount: deal.loanValue.toString(),
    commissionEarned: Math.round(deal.loanValue * 0.0075).toString(), // 0.75% default
    lender: '',
    actualClosingDate: new Date().toISOString().split('T')[0],
    commissionRate: '0.75',
    notes: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const uaeBanks = [
    "Emirates NBD",
    "ADCB (Abu Dhabi Commercial Bank)",
    "FAB (First Abu Dhabi Bank)",
    "Dubai Islamic Bank",
    "HSBC UAE",
    "Mashreq Bank",
    "RAKBank",
    "ENBD Islamic",
    "ADIB (Abu Dhabi Islamic Bank)",
    "CBD (Commercial Bank of Dubai)",
    "Union National Bank",
    "Sharjah Islamic Bank"
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const wonData = {
      ...formData,
      outcome: 'Won',
      finalLoanAmount: parseFloat(formData.finalLoanAmount),
      commissionEarned: parseFloat(formData.commissionEarned),
      commissionRate: parseFloat(formData.commissionRate),
      closedAt: new Date().toISOString()
    }

    onConfirm(wonData)
    setIsSubmitting(false)
  }

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value }
      
      // Auto-calculate commission when loan amount or rate changes
      if (field === 'finalLoanAmount' || field === 'commissionRate') {
        const loanAmount = parseFloat(field === 'finalLoanAmount' ? value : updated.finalLoanAmount) || 0
        const rate = parseFloat(field === 'commissionRate' ? value : updated.commissionRate) || 0
        updated.commissionEarned = Math.round(loanAmount * (rate / 100)).toString()
      }
      
      return updated
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl text-green-700">
            <CheckCircle className="h-5 w-5" />
            Confirm Deal Won
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Deal Summary */}
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-800 mb-2">Deal Summary</h3>
            <div className="text-sm text-green-700 space-y-1">
              <div><span className="font-medium">Client:</span> {deal.clientName}</div>
              <div><span className="font-medium">Property:</span> {deal.propertyType} in {deal.location}</div>
              <div><span className="font-medium">Original Loan Value:</span> AED {deal.loanValue.toLocaleString()}</div>
            </div>
          </div>

          {/* Final Deal Details */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="finalLoanAmount">Final Loan Amount (AED) *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="finalLoanAmount"
                  type="number"
                  value={formData.finalLoanAmount}
                  onChange={(e) => updateFormData('finalLoanAmount', e.target.value)}
                  className="pl-10"
                  placeholder="1200000"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="lender">Lender *</Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10" />
                <Select
                  value={formData.lender}
                  onValueChange={(value) => updateFormData('lender', value)}
                  required
                >
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Select the lender" />
                  </SelectTrigger>
                  <SelectContent>
                    {uaeBanks.map((bank) => (
                      <SelectItem key={bank} value={bank}>
                        {bank}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="actualClosingDate">Actual Closing Date *</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="actualClosingDate"
                  type="date"
                  value={formData.actualClosingDate}
                  onChange={(e) => updateFormData('actualClosingDate', e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                <Input
                  id="commissionRate"
                  type="number"
                  step="0.01"
                  value={formData.commissionRate}
                  onChange={(e) => updateFormData('commissionRate', e.target.value)}
                  placeholder="0.75"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="commissionEarned">Commission Earned (AED) *</Label>
                <Input
                  id="commissionEarned"
                  type="number"
                  value={formData.commissionEarned}
                  onChange={(e) => updateFormData('commissionEarned', e.target.value)}
                  placeholder="9000"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Success Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                placeholder="Any additional notes about this successful deal..."
                rows={3}
              />
            </div>
          </div>

          {/* Success Message */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-700">
              <strong>Congratulations!</strong> This deal will be moved to your Closed Deals ledger 
              and removed from the active pipeline. Commission tracking will be updated automatically.
            </p>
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
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Closing Deal...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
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
