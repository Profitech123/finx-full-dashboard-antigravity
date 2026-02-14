"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface IncomeData {
  fixedSalary: string
  allowance: string
  bonus: string
  other: string
  totalCreditCards: string
  totalRepaymentLoans: string
}

interface EnhancedIncomeFormProps {
  onSubmit?: (data: IncomeData) => void
  initialData?: Partial<IncomeData>
}

export function EnhancedIncomeForm({ onSubmit, initialData }: EnhancedIncomeFormProps) {
  const [formData, setFormData] = useState<IncomeData>({
    fixedSalary: initialData?.fixedSalary || "",
    allowance: initialData?.allowance || "",
    bonus: initialData?.bonus || "",
    other: initialData?.other || "",
    totalCreditCards: initialData?.totalCreditCards || "",
    totalRepaymentLoans: initialData?.totalRepaymentLoans || "",
  })

  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleInputChange = (field: keyof IncomeData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
  }

  const isFormValid = () => {
    return formData.fixedSalary.trim() !== ""
  }

  const calculateTotalIncome = () => {
    const fixed = Number.parseFloat(formData.fixedSalary) || 0
    const allowance = Number.parseFloat(formData.allowance) || 0
    const bonus = Number.parseFloat(formData.bonus) || 0
    const other = Number.parseFloat(formData.other) || 0
    return fixed + allowance + bonus + other
  }

  const calculateTotalLiabilities = () => {
    const creditCards = Number.parseFloat(formData.totalCreditCards) || 0
    const loans = Number.parseFloat(formData.totalRepaymentLoans) || 0
    return creditCards + loans
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Income & Liability</h1>
        <p className="text-gray-600">
          Provide us with information about the property you're buying or the type of financing you need.
        </p>
      </div>

      {/* Monthly Income Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Monthly income</h2>
          {calculateTotalIncome() > 0 && (
            <div className="text-sm text-blue-600 font-medium">
              Total: AED {calculateTotalIncome().toLocaleString()}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Fixed Salary - Highlighted */}
          <div>
            <Label htmlFor="fixedSalary" className="text-sm font-medium text-gray-700 mb-2 block">
              Fixed Salary *
            </Label>
            <Input
              id="fixedSalary"
              type="text"
              value={formData.fixedSalary}
              onChange={(e) => handleInputChange("fixedSalary", e.target.value)}
              onFocus={() => setFocusedField("fixedSalary")}
              onBlur={() => setFocusedField(null)}
              placeholder="E.g. 40,000"
              className={`w-full px-4 py-3 border-2 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none transition-colors duration-200 ${
                focusedField === "fixedSalary" ? "border-blue-500" : "border-blue-300"
              }`}
              required
            />
          </div>

          {/* Allowance */}
          <div>
            <Label htmlFor="allowance" className="text-sm font-medium text-gray-700 mb-2 block">
              Allowance
            </Label>
            <Input
              id="allowance"
              type="text"
              value={formData.allowance}
              onChange={(e) => handleInputChange("allowance", e.target.value)}
              onFocus={() => setFocusedField("allowance")}
              onBlur={() => setFocusedField(null)}
              placeholder="E.g. 10,000"
              className={`w-full px-4 py-3 border rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none transition-colors duration-200 ${
                focusedField === "allowance" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
              }`}
            />
          </div>

          {/* Bonus */}
          <div>
            <Label htmlFor="bonus" className="text-sm font-medium text-gray-700 mb-2 block">
              Bonus
            </Label>
            <Input
              id="bonus"
              type="text"
              value={formData.bonus}
              onChange={(e) => handleInputChange("bonus", e.target.value)}
              onFocus={() => setFocusedField("bonus")}
              onBlur={() => setFocusedField(null)}
              placeholder="E.g. 12,000"
              className={`w-full px-4 py-3 border rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none transition-colors duration-200 ${
                focusedField === "bonus" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
              }`}
            />
          </div>

          {/* Other */}
          <div>
            <Label htmlFor="other" className="text-sm font-medium text-gray-700 mb-2 block">
              Other
            </Label>
            <Input
              id="other"
              type="text"
              value={formData.other}
              onChange={(e) => handleInputChange("other", e.target.value)}
              onFocus={() => setFocusedField("other")}
              onBlur={() => setFocusedField(null)}
              placeholder="E.g. 12,000"
              className={`w-full px-4 py-3 border rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none transition-colors duration-200 ${
                focusedField === "other" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Monthly Liabilities Section */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Monthly Liabilities</h2>
          {calculateTotalLiabilities() > 0 && (
            <div className="text-sm text-red-600 font-medium">
              Total: AED {calculateTotalLiabilities().toLocaleString()}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Total Credit Cards */}
          <div>
            <Label htmlFor="totalCreditCards" className="text-sm font-medium text-gray-700 mb-2 block">
              Total credit cards
            </Label>
            <Input
              id="totalCreditCards"
              type="text"
              value={formData.totalCreditCards}
              onChange={(e) => handleInputChange("totalCreditCards", e.target.value)}
              onFocus={() => setFocusedField("totalCreditCards")}
              onBlur={() => setFocusedField(null)}
              placeholder="E.g. 100,000"
              className={`w-full px-4 py-3 border rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none transition-colors duration-200 ${
                focusedField === "totalCreditCards" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
              }`}
            />
          </div>

          {/* Total Repayment (Loans) */}
          <div>
            <Label htmlFor="totalRepaymentLoans" className="text-sm font-medium text-gray-700 mb-2 block">
              Total repayment (loans)
            </Label>
            <Input
              id="totalRepaymentLoans"
              type="text"
              value={formData.totalRepaymentLoans}
              onChange={(e) => handleInputChange("totalRepaymentLoans", e.target.value)}
              onFocus={() => setFocusedField("totalRepaymentLoans")}
              onBlur={() => setFocusedField(null)}
              placeholder="E.g. 12,000"
              className={`w-full px-4 py-3 border rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none transition-colors duration-200 ${
                focusedField === "totalRepaymentLoans" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Summary Section */}
      {(calculateTotalIncome() > 0 || calculateTotalLiabilities() > 0) && (
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Total Monthly Income:</span>
              <div className="font-medium text-green-600">AED {calculateTotalIncome().toLocaleString()}</div>
            </div>
            <div>
              <span className="text-gray-600">Total Monthly Liabilities:</span>
              <div className="font-medium text-red-600">AED {calculateTotalLiabilities().toLocaleString()}</div>
            </div>
            <div>
              <span className="text-gray-600">Net Monthly Income:</span>
              <div className="font-medium text-blue-600">
                AED {(calculateTotalIncome() - calculateTotalLiabilities()).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submit Button */}
      {onSubmit && (
        <div className="flex justify-end mt-8">
          <Button
            type="submit"
            disabled={!isFormValid()}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </Button>
        </div>
      )}
    </form>
  )
}
