"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import { Home, AlertTriangle, Info } from "lucide-react"

interface PropertyStepProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: Record<string, string>
}

export function PropertyStep({ formData, updateFormData, validationErrors }: PropertyStepProps) {
  const propertyTypes = [
    { value: "apartment", label: "Apartment" },
    { value: "villa", label: "Villa" },
    { value: "townhouse", label: "Townhouse" },
    { value: "off-plan", label: "Off-Plan Property" },
    { value: "commercial", label: "Commercial" },
  ]

  const emirates = [
    { value: "dubai", label: "Dubai" },
    { value: "abu-dhabi", label: "Abu Dhabi" },
    { value: "sharjah", label: "Sharjah" },
    { value: "ajman", label: "Ajman" },
    { value: "ras-al-khaimah", label: "Ras Al Khaimah" },
    { value: "fujairah", label: "Fujairah" },
    { value: "umm-al-quwain", label: "Umm Al Quwain" },
  ]

  const bankingPreferences = [
    { value: "conventional", label: "Conventional Banking" },
    { value: "islamic", label: "Islamic Banking (Sharia-Compliant)" },
    { value: "no-preference", label: "No Preference" },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  // Calculate LTV and minimum down payment based on UAE regulations
  const calculateLTVAndDownPayment = () => {
    if (!formData.propertyValue) return { ltv: 0, minDownPayment: 0, downPaymentPercentage: 0 }

    const isOffPlan = formData.propertyType === "off-plan"
    const propertyValue = formData.propertyValue

    let maxLTV = 80 // Default for expats

    // Off-plan properties have 50% LTV cap regardless of nationality
    if (isOffPlan) {
      maxLTV = 50
    } else if (propertyValue > 5000000) {
      // Properties above 5M AED
      maxLTV = formData.nationality === "uae-national" ? 70 : 65
    } else {
      // Standard properties under 5M AED
      const ltvLimits = {
        "uae-national": 85,
        "gcc-national": 80,
        "western-expat": 80,
        "asian-expat": 80,
        other: 80,
      }
      maxLTV = ltvLimits[formData.nationality as keyof typeof ltvLimits] || 80
    }

    const minDownPayment = propertyValue * ((100 - maxLTV) / 100)
    const currentDownPaymentPercentage = formData.downPayment
      ? ((formData.downPayment / propertyValue) * 100).toFixed(1)
      : "0"

    return {
      ltv: maxLTV,
      minDownPayment,
      downPaymentPercentage: currentDownPaymentPercentage,
    }
  }

  const { ltv, minDownPayment, downPaymentPercentage } = calculateLTVAndDownPayment()

  return (
    <div className="space-y-6">
      {/* UAE Property Market Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900">UAE Property Finance Rules</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• UAE Nationals: Up to 85% LTV for properties under AED 5M</li>
                <li>• Expats: Up to 80% LTV for properties under AED 5M</li>
                <li>• Off-Plan Properties: Maximum 50% LTV regardless of nationality</li>
                <li>• Properties above AED 5M: Reduced LTV limits apply</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Fields */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="property-value">
            Property Value (AED) <span className="text-red-500">*</span>
          </Label>
          <Input
            id="property-value"
            type="number"
            min="100000"
            value={formData.propertyValue || ""}
            onChange={(e) => updateFormData("propertyValue", Number(e.target.value))}
            placeholder="1000000"
            className={validationErrors.propertyValue ? "border-red-500" : ""}
          />
          {validationErrors.propertyValue && <p className="text-sm text-red-500">{validationErrors.propertyValue}</p>}
          <p className="text-xs text-muted-foreground">Minimum value: AED 100,000</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="property-type">
            Property Type <span className="text-red-500">*</span>
          </Label>
          <Select value={formData.propertyType} onValueChange={(value) => updateFormData("propertyType", value)}>
            <SelectTrigger className={validationErrors.propertyType ? "border-red-500" : ""}>
              <SelectValue placeholder="Select property type" />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                  {option.value === "off-plan" && <span className="ml-2 text-xs text-orange-600">(50% LTV Max)</span>}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.propertyType && <p className="text-sm text-red-500">{validationErrors.propertyType}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="emirate">
            Emirate <span className="text-red-500">*</span>
          </Label>
          <Select value={formData.emirate} onValueChange={(value) => updateFormData("emirate", value)}>
            <SelectTrigger className={validationErrors.emirate ? "border-red-500" : ""}>
              <SelectValue placeholder="Select emirate" />
            </SelectTrigger>
            <SelectContent>
              {emirates.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.emirate && <p className="text-sm text-red-500">{validationErrors.emirate}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="banking-preference">
            Banking Preference <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.bankingPreference}
            onValueChange={(value) => updateFormData("bankingPreference", value)}
          >
            <SelectTrigger className={validationErrors.bankingPreference ? "border-red-500" : ""}>
              <SelectValue placeholder="Select banking preference" />
            </SelectTrigger>
            <SelectContent>
              {bankingPreferences.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.bankingPreference && (
            <p className="text-sm text-red-500">{validationErrors.bankingPreference}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="first-time-buyer"
              checked={formData.firstTimeBuyer}
              onCheckedChange={(checked) => updateFormData("firstTimeBuyer", checked)}
            />
            <Label
              htmlFor="first-time-buyer"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              I am a first-time home buyer in the UAE
            </Label>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            First-time buyers may be eligible for special rates and programs
          </p>
        </div>
      </div>

      {/* Off-Plan Warning */}
      {formData.propertyType === "off-plan" && (
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
              <div className="space-y-2">
                <h4 className="font-medium text-orange-900">Off-Plan Property Selected</h4>
                <p className="text-sm text-orange-800">
                  Off-plan properties have a maximum LTV of 50% regardless of nationality. This means you'll need a
                  minimum 50% down payment. Additional documentation including developer NOC and construction timeline
                  will be required.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Property Finance Summary */}
      {formData.propertyValue && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <Home className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="space-y-3 w-full">
                <h4 className="font-medium text-green-900">UAE Property Finance Summary</h4>
                <div className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span>Property Value:</span>
                    <span className="font-medium">{formatCurrency(formData.propertyValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Maximum LTV Allowed:</span>
                    <span className="font-medium">{ltv}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Min. Required Down Payment:</span>
                    <span className="font-bold text-green-700">{formatCurrency(minDownPayment)}</span>
                  </div>
                  {formData.downPayment && (
                    <>
                      <div className="flex justify-between">
                        <span>Your Down Payment:</span>
                        <span className="font-medium">
                          {formatCurrency(formData.downPayment)} ({downPaymentPercentage}%)
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-green-300">
                        <span className="font-medium">Loan Amount Required:</span>
                        <span className="font-bold">
                          {formatCurrency(formData.propertyValue - formData.downPayment)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Islamic Banking Info */}
      {formData.bankingPreference === "islamic" && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <div className="h-5 w-5 rounded-full bg-purple-600 flex items-center justify-center mt-0.5">
                <span className="text-white text-xs">☪</span>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-purple-900">Islamic Banking Selected</h4>
                <p className="text-sm text-purple-800">
                  Your mortgage will be structured according to Sharia principles. Common Islamic mortgage products
                  include Ijara (lease), Murabaha (cost-plus), and Diminishing Musharaka (joint ownership). Islamic
                  banks in the UAE include DIB, ADIB, Emirates Islamic, and Sharjah Islamic Bank.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
