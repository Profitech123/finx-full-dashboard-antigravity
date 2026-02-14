"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Rocket, User, DollarSign, Calendar, MapPin, Home } from 'lucide-react'

interface Lead {
  id: string
  name: string
  email: string
  phone: string
  source: string
  budget?: string
  location?: string
  propertyType?: string
}

interface ConvertLeadModalProps {
  lead: Lead
  isOpen: boolean
  onClose: () => void
  onConvert: (dealData: any) => void
}

export function ConvertLeadModal({ lead, isOpen, onClose, onConvert }: ConvertLeadModalProps) {
  const [formData, setFormData] = useState({
    dealTitle: `${lead.name} - ${lead.propertyType || 'Property'} Purchase`,
    estimatedLoanValue: lead.budget?.replace('AED ', '').replace('K', '000').replace('M', '000000') || '',
    expectedClosingDate: '',
    propertyType: lead.propertyType || '',
    propertyLocation: lead.location || '',
    loanPurpose: 'Purchase',
    priority: 'Medium',
    notes: `Converted from ${lead.source} lead. Initial budget: ${lead.budget || 'Not specified'}`
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const dealData = {
      id: `deal-${Date.now()}`,
      ...formData,
      leadId: lead.id,
      clientName: lead.name,
      clientEmail: lead.email,
      clientPhone: lead.phone,
      source: lead.source,
      stage: 'New Deal',
      createdAt: new Date().toISOString(),
      status: 'Active'
    }

    onConvert(dealData)
    setIsSubmitting(false)
  }

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Rocket className="h-5 w-5 text-blue-600" />
            Convert Lead to Deal
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Lead Information Summary */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
              <User className="h-4 w-4" />
              Lead Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="font-medium">Name:</span> {lead.name}
              </div>
              <div>
                <span className="font-medium">Source:</span> {lead.source}
              </div>
              <div>
                <span className="font-medium">Email:</span> {lead.email}
              </div>
              <div>
                <span className="font-medium">Phone:</span> {lead.phone}
              </div>
              {lead.budget && (
                <div>
                  <span className="font-medium">Budget:</span> {lead.budget}
                </div>
              )}
              {lead.location && (
                <div>
                  <span className="font-medium">Location:</span> {lead.location}
                </div>
              )}
            </div>
          </div>

          {/* Deal Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Deal Details
            </h3>

            <div className="space-y-2">
              <Label htmlFor="dealTitle">Deal Title *</Label>
              <Input
                id="dealTitle"
                value={formData.dealTitle}
                onChange={(e) => updateFormData('dealTitle', e.target.value)}
                placeholder="Ahmed Al-Mansouri - Apartment Purchase"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="estimatedLoanValue">Estimated Loan Value (AED) *</Label>
                <Input
                  id="estimatedLoanValue"
                  type="number"
                  value={formData.estimatedLoanValue}
                  onChange={(e) => updateFormData('estimatedLoanValue', e.target.value)}
                  placeholder="1200000"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expectedClosingDate">Expected Closing Date *</Label>
                <Input
                  id="expectedClosingDate"
                  type="date"
                  value={formData.expectedClosingDate}
                  onChange={(e) => updateFormData('expectedClosingDate', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="propertyType">Property Type</Label>
                <Select
                  value={formData.propertyType}
                  onValueChange={(value) => updateFormData('propertyType', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                    <SelectItem value="Villa">Villa</SelectItem>
                    <SelectItem value="Townhouse">Townhouse</SelectItem>
                    <SelectItem value="Penthouse">Penthouse</SelectItem>
                    <SelectItem value="Studio">Studio</SelectItem>
                    <SelectItem value="Office">Office</SelectItem>
                    <SelectItem value="Retail">Retail</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="propertyLocation">Property Location</Label>
                <Select
                  value={formData.propertyLocation}
                  onValueChange={(value) => updateFormData('propertyLocation', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dubai Marina">Dubai Marina</SelectItem>
                    <SelectItem value="Downtown Dubai">Downtown Dubai</SelectItem>
                    <SelectItem value="Business Bay">Business Bay</SelectItem>
                    <SelectItem value="JVC">Jumeirah Village Circle</SelectItem>
                    <SelectItem value="Dubai Hills">Dubai Hills</SelectItem>
                    <SelectItem value="Arabian Ranches">Arabian Ranches</SelectItem>
                    <SelectItem value="Palm Jumeirah">Palm Jumeirah</SelectItem>
                    <SelectItem value="DIFC">DIFC</SelectItem>
                    <SelectItem value="JLT">Jumeirah Lake Towers</SelectItem>
                    <SelectItem value="Al Barsha">Al Barsha</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="loanPurpose">Loan Purpose</Label>
                <Select
                  value={formData.loanPurpose}
                  onValueChange={(value) => updateFormData('loanPurpose', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Purchase">Purchase</SelectItem>
                    <SelectItem value="Refinance">Refinance</SelectItem>
                    <SelectItem value="Equity Release">Equity Release</SelectItem>
                    <SelectItem value="Construction">Construction</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => updateFormData('priority', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High - Urgent</SelectItem>
                    <SelectItem value="Medium">Medium - Standard</SelectItem>
                    <SelectItem value="Low">Low - No Rush</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Initial Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                placeholder="Add any initial notes about this deal..."
                rows={3}
              />
            </div>
          </div>

          {/* Quality Gate Warning */}
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="font-semibold text-yellow-800 mb-2">Quality Gate Reminder</h4>
            <p className="text-sm text-yellow-700">
              By converting this lead, you confirm that the client is genuinely interested in purchasing property 
              and has the financial capacity to proceed. This deal will appear in your active pipeline.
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
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating Deal...
                </>
              ) : (
                <>
                  <Rocket className="h-4 w-4 mr-2" />
                  Create Deal
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
