"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface IncomeData {
  fixedSalary: string
  allowance: string
  bonus: string
  other: string
  totalCreditCards: string
  totalRepaymentLoans: string
}

export function IncomeLiabilityForm() {
  const [formData, setFormData] = useState<IncomeData>({
    fixedSalary: "",
    allowance: "",
    bonus: "",
    other: "",
    totalCreditCards: "",
    totalRepaymentLoans: "",
  })

  const handleInputChange = (field: keyof IncomeData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="bg-white p-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Income & Liability</h1>
        <p className="text-gray-600">
          Provide us with information about the property you're buying or the type of financing you need.
        </p>
      </div>

      {/* Monthly Income Section */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly income</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Fixed Salary - Highlighted */}
          <div>
            <Label htmlFor="fixedSalary" className="text-sm font-medium text-gray-700 mb-2 block">
              Fixed Salary
            </Label>
            <Input
              id="fixedSalary"
              type="text"
              value={formData.fixedSalary}
              onChange={(e) => handleInputChange("fixedSalary", e.target.value)}
              placeholder="E.g. 40,000"
              className="w-full px-4 py-3 border-2 border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors duration-200"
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
              placeholder="E.g. 10,000"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 hover:border-gray-300 transition-colors duration-200"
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
              placeholder="E.g. 12,000"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 hover:border-gray-300 transition-colors duration-200"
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
              placeholder="E.g. 12,000"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 hover:border-gray-300 transition-colors duration-200"
            />
          </div>
        </div>
      </div>

      {/* Monthly Liabilities Section */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Liabilities</h2>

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
              placeholder="E.g. 100,000"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 hover:border-gray-300 transition-colors duration-200"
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
              placeholder="E.g. 12,000"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 hover:border-gray-300 transition-colors duration-200"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
