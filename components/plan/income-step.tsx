"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FormData {
  fixedSalary: string
  allowance: string
  bonus: string
  otherIncome: string
  totalCreditCards: string
  totalLoans: string
}

interface IncomeStepProps {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
  onNext: () => void
}

export function IncomeStep({ formData, updateFormData, onNext }: IncomeStepProps) {
  const handleInputChange = (field: keyof FormData, value: string) => {
    updateFormData({ [field]: value })
  }

  const isFormValid = () => {
    return formData.fixedSalary.trim() !== ""
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Income & Liability</h1>
        <p className="text-gray-600">
          Provide us with information about the property you're buying or the type of financing you need.
        </p>
      </div>

      {/* Monthly Income Section */}
      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-gray-900">Monthly income</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Fixed Salary - Highlighted */}
          <div className="space-y-2">
            <Label htmlFor="fixedSalary" className="text-sm font-medium text-gray-700">
              Fixed Salary
            </Label>
            <Input
              id="fixedSalary"
              type="number"
              placeholder="E.g. 40,000"
              value={formData.fixedSalary}
              onChange={(e) => handleInputChange("fixedSalary", e.target.value)}
              className="px-4 py-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
            />
          </div>

          {/* Allowance */}
          <div className="space-y-2">
            <Label htmlFor="allowance" className="text-sm font-medium text-gray-700">
              Allowance
            </Label>
            <Input
              id="allowance"
              type="number"
              placeholder="E.g. 10,000"
              value={formData.allowance}
              onChange={(e) => handleInputChange("allowance", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
            />
          </div>

          {/* Bonus */}
          <div className="space-y-2">
            <Label htmlFor="bonus" className="text-sm font-medium text-gray-700">
              Bonus
            </Label>
            <Input
              id="bonus"
              type="number"
              placeholder="E.g. 12,000"
              value={formData.bonus}
              onChange={(e) => handleInputChange("bonus", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
            />
          </div>

          {/* Other */}
          <div className="space-y-2">
            <Label htmlFor="otherIncome" className="text-sm font-medium text-gray-700">
              Other
            </Label>
            <Input
              id="otherIncome"
              type="number"
              placeholder="E.g. 12,000"
              value={formData.otherIncome}
              onChange={(e) => handleInputChange("otherIncome", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Monthly Liabilities Section */}
      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-gray-900">Monthly Liabilities</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Total Credit Cards */}
          <div className="space-y-2">
            <Label htmlFor="totalCreditCards" className="text-sm font-medium text-gray-700">
              Total credit cards
            </Label>
            <Input
              id="totalCreditCards"
              type="number"
              placeholder="E.g. 100,000"
              value={formData.totalCreditCards}
              onChange={(e) => handleInputChange("totalCreditCards", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
            />
          </div>

          {/* Total Repayment */}
          <div className="space-y-2">
            <Label htmlFor="totalLoans" className="text-sm font-medium text-gray-700">
              Total repayment (loans)
            </Label>
            <Input
              id="totalLoans"
              type="number"
              placeholder="E.g. 12,000"
              value={formData.totalLoans}
              onChange={(e) => handleInputChange("totalLoans", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 placeholder:text-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={onNext}
          disabled={!isFormValid()}
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded-lg"
        >
          Next
        </Button>
      </div>
    </div>
  )
}
