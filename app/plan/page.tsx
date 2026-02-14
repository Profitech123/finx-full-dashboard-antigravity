"use client"

import { useState } from "react"
import { Building, Calculator, CreditCard, FileText } from "lucide-react"
import { Card } from "@/components/ui/card"
import { IncomeStep } from "@/components/plan/income-step"
import { PropertyStep } from "@/components/plan/property-step"
import { BankOffersResults } from "@/components/plan/bank-offers-results"

interface FormData {
  // Income data
  fixedSalary: string
  allowance: string
  bonus: string
  otherIncome: string
  totalCreditCards: string
  totalLoans: string

  // Property data
  applicationIntent: string
  mortgageType: string
  loanDuration: string
  propertyValue: string
  downPayment: string
  propertyCompletion: string
  searchProgress: string
  propertyLocation: string
}

const initialFormData: FormData = {
  fixedSalary: "",
  allowance: "",
  bonus: "",
  otherIncome: "",
  totalCreditCards: "",
  totalLoans: "",
  applicationIntent: "",
  mortgageType: "",
  loanDuration: "",
  propertyValue: "",
  downPayment: "",
  propertyCompletion: "",
  searchProgress: "",
  propertyLocation: "",
}

export default function PlanPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isLoading, setIsLoading] = useState(false)

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const handleNext = async () => {
    if (currentStep === 2) {
      setIsLoading(true)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setIsLoading(false)
    }
    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
  }

  const navigationTabs = [
    { id: 1, name: "Dashboard", icon: Building, active: true, indicator: null },
    { id: 2, name: "Project", icon: Calculator, active: false, indicator: "blue" },
    { id: 3, name: "Bank offers", icon: CreditCard, active: false, indicator: "gray" },
    { id: 4, name: "Simulation", icon: FileText, active: false, indicator: "gray" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-blue-500">PLan</span>
            </div>

            {/* Navigation Tabs */}
            <div className="hidden md:flex items-center gap-8">
              {navigationTabs.map((tab) => (
                <div key={tab.id} className="relative flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${tab.active ? "bg-gray-800 text-white" : "text-gray-600"}`}>
                    <tab.icon className="w-4 h-4" />
                  </div>
                  <span className={`text-sm font-medium ${tab.active ? "text-gray-900" : "text-gray-600"}`}>
                    {tab.name}
                  </span>
                  {tab.indicator === "blue" && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                  {tab.indicator === "gray" && <div className="w-2 h-2 bg-gray-300 rounded-full"></div>}
                </div>
              ))}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-900">Patrick Bou Chedid</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {currentStep === 1 && <IncomeStep formData={formData} updateFormData={updateFormData} onNext={handleNext} />}

          {currentStep === 2 && (
            <PropertyStep
              formData={formData}
              updateFormData={updateFormData}
              onNext={handleNext}
              onBack={handleBack}
              isLoading={isLoading}
            />
          )}

          {currentStep === 3 && <BankOffersResults formData={formData} onBack={handleBack} />}
        </Card>
      </main>
    </div>
  )
}
