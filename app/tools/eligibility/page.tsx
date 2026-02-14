"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, ArrowLeft, ArrowRight, Calculator, Loader2 } from "lucide-react"
import { PersonalInfoStep } from "@/components/eligibility/personal-info-step"
import { EmploymentStep } from "@/components/eligibility/employment-step"
import { FinancialStep } from "@/components/eligibility/financial-step"
import { PropertyStep } from "@/components/eligibility/property-step"
import { EligibilityResults } from "@/components/eligibility/eligibility-results"

interface FormData {
  // Personal Info
  nationality: string
  visaStatus: string
  age: number
  maritalStatus: string
  yearsInUAE: number
  visaExpiryDate: string

  // Employment
  employmentType: string
  companyCategory: string
  monthlySalary: number
  additionalIncome: number
  yearsWithEmployer: number

  // Financial
  existingLoans: number
  creditCardLimits: number
  monthlyExpenses: number
  downPayment: number

  // Property
  propertyValue: number
  propertyType: string
  emirate: string
  bankingPreference: string
  firstTimeBuyer: boolean
}

const initialFormData: FormData = {
  nationality: "",
  visaStatus: "",
  age: 0,
  maritalStatus: "",
  yearsInUAE: 0,
  visaExpiryDate: "",
  employmentType: "",
  companyCategory: "",
  monthlySalary: 0,
  additionalIncome: 0,
  yearsWithEmployer: 0,
  existingLoans: 0,
  creditCardLimits: 0,
  monthlyExpenses: 0,
  downPayment: 0,
  propertyValue: 0,
  propertyType: "",
  emirate: "",
  bankingPreference: "",
  firstTimeBuyer: false,
}

const steps = [
  { id: 1, title: "Personal Info", description: "Basic information and nationality" },
  { id: 2, title: "Employment", description: "Work details and income" },
  { id: 3, title: "Financial", description: "Existing commitments and savings" },
  { id: 4, title: "Property", description: "Property details and preferences" },
]

export default function EligibilityCheckerPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isCalculating, setIsCalculating] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.nationality) errors.nationality = "Nationality is required"
        if (!formData.visaStatus) errors.visaStatus = "Visa status is required"
        if (!formData.age || formData.age < 21 || formData.age > 65) {
          errors.age = "Age must be between 21 and 65"
        }
        if (!formData.yearsInUAE) errors.yearsInUAE = "Years in UAE is required"
        if (formData.visaStatus !== "golden-visa" && !formData.visaExpiryDate) {
          errors.visaExpiryDate = "Visa expiry date is required"
        }
        break

      case 2:
        if (!formData.employmentType) errors.employmentType = "Employment type is required"
        if (!formData.companyCategory) errors.companyCategory = "Company category is required"
        if (!formData.monthlySalary) errors.monthlySalary = "Monthly salary is required"
        if (!formData.yearsWithEmployer) errors.yearsWithEmployer = "Years with employer is required"

        // Salary validation based on company category
        const minSalaries = {
          "category-a": 15000,
          "category-b": 20000,
          "category-c": 25000,
        }
        const minSalary = minSalaries[formData.companyCategory as keyof typeof minSalaries]
        if (minSalary && formData.monthlySalary < minSalary) {
          errors.monthlySalary = `Minimum salary for ${formData.companyCategory.replace("-", " ").toUpperCase()} is AED ${minSalary.toLocaleString()}`
        }
        break

      case 3:
        if (!formData.downPayment) errors.downPayment = "Down payment amount is required"
        break

      case 4:
        if (!formData.propertyValue || formData.propertyValue < 100000) {
          errors.propertyValue = "Property value must be at least AED 100,000"
        }
        if (!formData.propertyType) errors.propertyType = "Property type is required"
        if (!formData.emirate) errors.emirate = "Emirate is required"
        if (!formData.bankingPreference) errors.bankingPreference = "Banking preference is required"
        break
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1)
      } else {
        handleCalculateEligibility()
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleCalculateEligibility = async () => {
    setIsCalculating(true)
    // Simulate calculation delay
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsCalculating(false)
    setShowResults(true)
  }

  const handleReset = () => {
    setFormData(initialFormData)
    setCurrentStep(1)
    setShowResults(false)
    setValidationErrors({})
  }

  const progressPercentage = (currentStep / 4) * 100

  if (showResults) {
    return <EligibilityResults formData={formData} onReset={handleReset} />
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Calculator className="h-8 w-8" />
            UAE Mortgage Eligibility Checker
          </h1>
          <p className="text-muted-foreground">Check your mortgage eligibility based on UAE banking regulations</p>
        </div>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Step {currentStep} of 4</span>
              <span className="text-sm text-muted-foreground">{Math.round(progressPercentage)}% Complete</span>
            </div>
            <Progress value={progressPercentage} className="w-full" />

            {/* Step Indicators */}
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                        step.id < currentStep
                          ? "bg-blue-600 border-blue-600 text-white"
                          : step.id === currentStep
                            ? "border-blue-600 text-blue-600 bg-white"
                            : "border-gray-300 text-gray-400 bg-white"
                      }`}
                    >
                      {step.id < currentStep ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <span className="text-sm font-medium">{step.id}</span>
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <div className="text-sm font-medium">{step.title}</div>
                      <div className="text-xs text-muted-foreground hidden sm:block">{step.description}</div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${step.id < currentStep ? "bg-blue-600" : "bg-gray-300"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Steps */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].title}</CardTitle>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <PersonalInfoStep formData={formData} updateFormData={updateFormData} validationErrors={validationErrors} />
          )}
          {currentStep === 2 && (
            <EmploymentStep formData={formData} updateFormData={updateFormData} validationErrors={validationErrors} />
          )}
          {currentStep === 3 && (
            <FinancialStep formData={formData} updateFormData={updateFormData} validationErrors={validationErrors} />
          )}
          {currentStep === 4 && (
            <PropertyStep formData={formData} updateFormData={updateFormData} validationErrors={validationErrors} />
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1} className="bg-transparent">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        <Button onClick={handleNext} disabled={isCalculating}>
          {isCalculating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Calculating...
            </>
          ) : currentStep === 4 ? (
            <>
              <Calculator className="mr-2 h-4 w-4" />
              Check Eligibility
            </>
          ) : (
            <>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
