"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Info, DollarSign } from "lucide-react"

interface FinancialStepProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: Record<string, string>
}

export function FinancialStep({ formData, updateFormData, validationErrors }: FinancialStepProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const calculateCreditCardObligation = () => {
    return formData.creditCardLimits * 0.05 // 5% of total credit card limits
  }

  const calculateTotalMonthlyCommitments = () => {
    return (formData.existingLoans || 0) + calculateCreditCardObligation() + (formData.monthlyExpenses || 0)
  }

  return (
    <div className="space-y-6">
      {/* Info Box */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900">UAE Mortgage Guidelines</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• UAE Nationals: Up to 50% debt-to-income ratio allowed</li>
                <li>• Expats: Up to 40% debt-to-income ratio allowed</li>
                <li>• Credit cards counted at 5% of total limit as monthly obligation</li>
                <li>• Minimum down payment: 15-25% depending on nationality and property type</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Fields */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="existing-loans">Existing Loan EMIs (AED/month)</Label>
          <Input
            id="existing-loans"
            type="number"
            min="0"
            value={formData.existingLoans || ""}
            onChange={(e) => updateFormData("existingLoans", Number(e.target.value))}
            placeholder="3000"
          />
          <p className="text-xs text-muted-foreground">Personal loans, car loans, other mortgages</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="credit-card-limits">Total Credit Card Limits (AED)</Label>
          <Input
            id="credit-card-limits"
            type="number"
            min="0"
            value={formData.creditCardLimits || ""}
            onChange={(e) => updateFormData("creditCardLimits", Number(e.target.value))}
            placeholder="50000"
          />
          <p className="text-xs text-muted-foreground">
            Monthly obligation: {formatCurrency(calculateCreditCardObligation())} (5% of limit)
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthly-expenses">Monthly Expenses (AED)</Label>
          <Input
            id="monthly-expenses"
            type="number"
            min="0"
            value={formData.monthlyExpenses || ""}
            onChange={(e) => updateFormData("monthlyExpenses", Number(e.target.value))}
            placeholder="8000"
          />
          <p className="text-xs text-muted-foreground">Living expenses, utilities, school fees, etc.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="down-payment">
            Available Down Payment (AED) <span className="text-red-500">*</span>
          </Label>
          <Input
            id="down-payment"
            type="number"
            min="0"
            value={formData.downPayment || ""}
            onChange={(e) => updateFormData("downPayment", Number(e.target.value))}
            placeholder="200000"
            className={validationErrors.downPayment ? "border-red-500" : ""}
          />
          {validationErrors.downPayment && <p className="text-sm text-red-500">{validationErrors.downPayment}</p>}
          <p className="text-xs text-muted-foreground">Cash available for property down payment</p>
        </div>
      </div>

      {/* Financial Summary */}
      {(formData.existingLoans || formData.creditCardLimits || formData.monthlyExpenses) && (
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <DollarSign className="h-5 w-5 text-gray-600 mt-0.5" />
              <div className="space-y-3 w-full">
                <h4 className="font-medium text-gray-900">Monthly Commitments Summary</h4>
                <div className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span>Existing Loan EMIs:</span>
                    <span className="font-medium">{formatCurrency(formData.existingLoans || 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Credit Card Obligations (5%):</span>
                    <span className="font-medium">{formatCurrency(calculateCreditCardObligation())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Expenses:</span>
                    <span className="font-medium">{formatCurrency(formData.monthlyExpenses || 0)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-300">
                    <span className="font-medium">Total Monthly Commitments:</span>
                    <span className="font-bold">{formatCurrency(calculateTotalMonthlyCommitments())}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
