"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Info } from "lucide-react"

interface PersonalInfoStepProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: Record<string, string>
}

export function PersonalInfoStep({ formData, updateFormData, validationErrors }: PersonalInfoStepProps) {
  const nationalityOptions = [
    { value: "uae-national", label: "UAE National", maxLTV: 85, maxDTI: 50 },
    { value: "gcc-national", label: "GCC National", maxLTV: 80, maxDTI: 45 },
    { value: "western-expat", label: "Western Expat", maxLTV: 80, maxDTI: 40 },
    { value: "asian-expat", label: "Asian Expat", maxLTV: 75, maxDTI: 40 },
    { value: "other", label: "Other Nationality", maxLTV: 75, maxDTI: 35 },
  ]

  const visaStatusOptions = [
    { value: "resident-visa", label: "UAE Resident Visa" },
    { value: "visit-visa", label: "Visit Visa" },
    { value: "investor-visa", label: "Investor Visa" },
    { value: "golden-visa", label: "Golden Visa" },
  ]

  const maritalStatusOptions = [
    { value: "single", label: "Single" },
    { value: "married", label: "Married" },
    { value: "divorced", label: "Divorced" },
    { value: "widowed", label: "Widowed" },
  ]

  return (
    <div className="space-y-6">
      {/* Info Box */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900">UAE Mortgage Basics</h4>
              <p className="text-sm text-blue-800">
                Your nationality significantly impacts your mortgage eligibility in the UAE. UAE nationals enjoy the
                highest loan-to-value ratios and debt-to-income limits, while expats have varying limits based on their
                nationality and visa status.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Fields */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nationality">
            Nationality <span className="text-red-500">*</span>
          </Label>
          <Select value={formData.nationality} onValueChange={(value) => updateFormData("nationality", value)}>
            <SelectTrigger className={validationErrors.nationality ? "border-red-500" : ""}>
              <SelectValue placeholder="Select your nationality" />
            </SelectTrigger>
            <SelectContent>
              {nationalityOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center justify-between w-full">
                    <span>{option.label}</span>
                    <div className="ml-4 text-xs text-muted-foreground">
                      LTV: {option.maxLTV}% | DTI: {option.maxDTI}%
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.nationality && <p className="text-sm text-red-500">{validationErrors.nationality}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="visa-status">
            Visa Status <span className="text-red-500">*</span>
          </Label>
          <Select value={formData.visaStatus} onValueChange={(value) => updateFormData("visaStatus", value)}>
            <SelectTrigger className={validationErrors.visaStatus ? "border-red-500" : ""}>
              <SelectValue placeholder="Select your visa status" />
            </SelectTrigger>
            <SelectContent>
              {visaStatusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.visaStatus && <p className="text-sm text-red-500">{validationErrors.visaStatus}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">
            Age <span className="text-red-500">*</span>
          </Label>
          <Input
            id="age"
            type="number"
            min="21"
            max="65"
            value={formData.age || ""}
            onChange={(e) => updateFormData("age", Number(e.target.value))}
            placeholder="Enter your age"
            className={validationErrors.age ? "border-red-500" : ""}
          />
          {validationErrors.age && <p className="text-sm text-red-500">{validationErrors.age}</p>}
          <p className="text-xs text-muted-foreground">Must be between 21 and 65 years</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="marital-status">Marital Status</Label>
          <Select value={formData.maritalStatus} onValueChange={(value) => updateFormData("maritalStatus", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select marital status" />
            </SelectTrigger>
            <SelectContent>
              {maritalStatusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="years-uae">
            Years in UAE <span className="text-red-500">*</span>
          </Label>
          <Input
            id="years-uae"
            type="number"
            step="0.5"
            min="0"
            value={formData.yearsInUAE || ""}
            onChange={(e) => updateFormData("yearsInUAE", Number(e.target.value))}
            placeholder="e.g., 3.5"
            className={validationErrors.yearsInUAE ? "border-red-500" : ""}
          />
          {validationErrors.yearsInUAE && <p className="text-sm text-red-500">{validationErrors.yearsInUAE}</p>}
        </div>

        {formData.visaStatus && formData.visaStatus !== "golden-visa" && (
          <div className="space-y-2">
            <Label htmlFor="visa-expiry">
              Visa Expiry Date <span className="text-red-500">*</span>
            </Label>
            <Input
              id="visa-expiry"
              type="date"
              value={formData.visaExpiryDate}
              onChange={(e) => updateFormData("visaExpiryDate", e.target.value)}
              className={validationErrors.visaExpiryDate ? "border-red-500" : ""}
            />
            {validationErrors.visaExpiryDate && (
              <p className="text-sm text-red-500">{validationErrors.visaExpiryDate}</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
