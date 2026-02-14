"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2 } from "lucide-react"

interface FormData {
  applicationIntent: string
  mortgageType: string
  loanDuration: string
  propertyValue: string
  downPayment: string
  propertyCompletion: string
  searchProgress: string
  propertyLocation: string
}

interface PropertyStepProps {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
  onNext: () => void
  onBack: () => void
  isLoading: boolean
}

export function PropertyStep({ formData, updateFormData, onNext, onBack, isLoading }: PropertyStepProps) {
  const handleSelectChange = (field: keyof FormData, value: string) => {
    updateFormData({ [field]: value })
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    updateFormData({ [field]: value })
  }

  const isFormValid = () => {
    return (
      formData.applicationIntent &&
      formData.mortgageType &&
      formData.loanDuration &&
      formData.propertyValue &&
      formData.downPayment
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Property & mortgage</h1>
        <p className="text-gray-600">
          Provide us with information about the property you're buying and the type of financing you need.
        </p>
      </div>

      {/* First Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Application Intent */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Application intent</Label>
          <Select
            value={formData.applicationIntent}
            onValueChange={(value) => handleSelectChange("applicationIntent", value)}
          >
            <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500">
              <SelectValue placeholder="Choose an option..." className="text-gray-500" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="property-purchase">Property Purchase</SelectItem>
              <SelectItem value="refinancing">Refinancing</SelectItem>
              <SelectItem value="equity-release">Equity Release</SelectItem>
              <SelectItem value="construction-finance">Construction Finance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Mortgage Type */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Mortgage type</Label>
          <Select value={formData.mortgageType} onValueChange={(value) => handleSelectChange("mortgageType", value)}>
            <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500">
              <SelectValue placeholder="Choose an option..." className="text-gray-500" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="conventional">Conventional</SelectItem>
              <SelectItem value="islamic">Islamic (Sharia-Compliant)</SelectItem>
              <SelectItem value="mixed">Mixed Portfolio</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Loan Duration */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Loan duration (years)</Label>
          <Select value={formData.loanDuration} onValueChange={(value) => handleSelectChange("loanDuration", value)}>
            <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500">
              <SelectValue placeholder="Choose an option..." className="text-gray-500" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="15">15 years</SelectItem>
              <SelectItem value="20">20 years</SelectItem>
              <SelectItem value="25">25 years</SelectItem>
              <SelectItem value="30">30 years</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Property Value */}
        <div className="space-y-2">
          <Label htmlFor="propertyValue" className="text-sm font-medium text-gray-700">
            Approximate property value (AED)
          </Label>
          <Input
            id="propertyValue"
            type="number"
            placeholder="E.g. 4,000,000"
            value={formData.propertyValue}
            onChange={(e) => handleInputChange("propertyValue", e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
          />
        </div>

        {/* Down Payment */}
        <div className="space-y-2">
          <Label htmlFor="downPayment" className="text-sm font-medium text-gray-700">
            Down payment (AED) - 0%
          </Label>
          <Input
            id="downPayment"
            type="number"
            placeholder="E.g. 4,000,000"
            value={formData.downPayment}
            onChange={(e) => handleInputChange("downPayment", e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Property Completion */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Property completion</Label>
          <Select
            value={formData.propertyCompletion}
            onValueChange={(value) => handleSelectChange("propertyCompletion", value)}
          >
            <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500">
              <SelectValue placeholder="Choose an option..." className="text-gray-500" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="ready">Ready Property</SelectItem>
              <SelectItem value="off-plan">Off-Plan</SelectItem>
              <SelectItem value="under-construction">Under Construction</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Search Progress */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">Search progress</Label>
          <Select
            value={formData.searchProgress}
            onValueChange={(value) => handleSelectChange("searchProgress", value)}
          >
            <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500">
              <SelectValue placeholder="Choose an option..." className="text-gray-500" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="just-started">Just Started</SelectItem>
              <SelectItem value="actively-looking">Actively Looking</SelectItem>
              <SelectItem value="offer-made">Offer Made</SelectItem>
              <SelectItem value="property-secured">Property Secured</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Property Location */}
        <div className="space-y-2">
          <Label htmlFor="propertyLocation" className="text-sm font-medium text-gray-700">
            Property location
          </Label>
          <Input
            id="propertyLocation"
            type="text"
            placeholder="Start typing..."
            value={formData.propertyLocation}
            onChange={(e) => handleInputChange("propertyLocation", e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          onClick={onBack}
          variant="outline"
          className="px-8 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg bg-transparent"
        >
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!isFormValid() || isLoading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Getting Bank Offers...
            </>
          ) : (
            "Get Bank Offers"
          )}
        </Button>
      </div>
    </div>
  )
}
