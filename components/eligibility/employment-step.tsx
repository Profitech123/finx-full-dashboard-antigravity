"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Info, Briefcase } from "lucide-react"

interface EmploymentStepProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: Record<string, string>
}

export function EmploymentStep({ formData, updateFormData, validationErrors }: EmploymentStepProps) {
  const employmentTypes = [
    { value: "salaried", label: "Salaried Employee" },
    { value: "self-employed", label: "Self-Employed" },
    { value: "business-owner", label: "Business Owner" },
    { value: "professional", label: "Professional (Doctor/Lawyer/Engineer)" },
  ]

  const companyCategories = [
    {
      value: "category-a",
      label: "Category A (Government/Large MNC)",
      minSalary: 15000,
      description: "Government entities, large multinational corporations",
    },
    {
      value: "category-b",
      label: "Category B (Listed Companies)",
      minSalary: 20000,
      description: "Publicly listed companies, established local companies",
    },
    {
      value: "category-c",
      label: "Category C (SME/Others)",
      minSalary: 25000,
      description: "Small to medium enterprises, other companies",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getMinSalaryForCategory = () => {
    const category = companyCategories.find((cat) => cat.value === formData.companyCategory)
    return category ? category.minSalary : 0
  }

  const calculateTotalIncome = () => {
    return (formData.monthlySalary || 0) + (formData.additionalIncome || 0)
  }

  const isSalaryBelowMinimum = () => {
    const minSalary = getMinSalaryForCategory()
    return minSalary > 0 && formData.monthlySalary < minSalary
  }

  return (
    <div className="space-y-6">
      {/* Info Box */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-medium text-blue-900">UAE Employment Categories</h4>
              <p className="text-sm text-blue-800">
                UAE banks categorize employers into different groups with varying minimum salary requirements.
                Government employees and large MNCs typically have the most favorable terms.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Fields */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="employment-type">
            Employment Type <span className="text-red-500">*</span>
          </Label>
          <Select value={formData.employmentType} onValueChange={(value) => updateFormData("employmentType", value)}>
            <SelectTrigger className={validationErrors.employmentType ? "border-red-500" : ""}>
              <SelectValue placeholder="Select employment type" />
            </SelectTrigger>
            <SelectContent>
              {employmentTypes.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.employmentType && <p className="text-sm text-red-500">{validationErrors.employmentType}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company-category">
            Company Category <span className="text-red-500">*</span>
          </Label>
          <Select value={formData.companyCategory} onValueChange={(value) => updateFormData("companyCategory", value)}>
            <SelectTrigger className={validationErrors.companyCategory ? "border-red-500" : ""}>
              <SelectValue placeholder="Select company category" />
            </SelectTrigger>
            <SelectContent>
              {companyCategories.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex flex-col">
                    <span>{option.label}</span>
                    <span className="text-xs text-muted-foreground">
                      Min. Salary: {formatCurrency(option.minSalary)}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {validationErrors.companyCategory && (
            <p className="text-sm text-red-500">{validationErrors.companyCategory}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="monthly-salary">
            Monthly Basic Salary (AED) <span className="text-red-500">*</span>
          </Label>
          <Input
            id="monthly-salary"
            type="number"
            min="0"
            value={formData.monthlySalary || ""}
            onChange={(e) => updateFormData("monthlySalary", Number(e.target.value))}
            placeholder="25000"
            className={validationErrors.monthlySalary || isSalaryBelowMinimum() ? "border-red-500" : ""}
          />
          {validationErrors.monthlySalary && <p className="text-sm text-red-500">{validationErrors.monthlySalary}</p>}
          {isSalaryBelowMinimum() && (
            <p className="text-sm text-red-500">
              Minimum salary for {formData.companyCategory?.replace("-", " ").toUpperCase()} is{" "}
              {formatCurrency(getMinSalaryForCategory())}
            </p>
          )}
          <p className="text-xs text-muted-foreground">Basic salary as per employment contract</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="additional-income">Additional Monthly Income (AED)</Label>
          <Input
            id="additional-income"
            type="number"
            min="0"
            value={formData.additionalIncome || ""}
            onChange={(e) => updateFormData("additionalIncome", Number(e.target.value))}
            placeholder="5000"
          />
          <p className="text-xs text-muted-foreground">
            Allowances, bonuses, rental income (banks typically consider 50-100%)
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="years-employer">
            Years with Current Employer <span className="text-red-500">*</span>
          </Label>
          <Input
            id="years-employer"
            type="number"
            step="0.5"
            min="0"
            value={formData.yearsWithEmployer || ""}
            onChange={(e) => updateFormData("yearsWithEmployer", Number(e.target.value))}
            placeholder="2.5"
            className={validationErrors.yearsWithEmployer ? "border-red-500" : ""}
          />
          {validationErrors.yearsWithEmployer && (
            <p className="text-sm text-red-500">{validationErrors.yearsWithEmployer}</p>
          )}
          <p className="text-xs text-muted-foreground">Minimum 6 months typically required</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="total-experience">Total Work Experience (Years)</Label>
          <Input
            id="total-experience"
            type="number"
            step="0.5"
            min="0"
            value={formData.totalExperience || ""}
            onChange={(e) => updateFormData("totalExperience", Number(e.target.value))}
            placeholder="5"
          />
          <p className="text-xs text-muted-foreground">Total professional experience</p>
        </div>
      </div>

      {/* Income Summary */}
      {(formData.monthlySalary || formData.additionalIncome) && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <Briefcase className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="space-y-3 w-full">
                <h4 className="font-medium text-green-900">Income Summary</h4>
                <div className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span>Basic Salary:</span>
                    <span className="font-medium">{formatCurrency(formData.monthlySalary || 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Additional Income:</span>
                    <span className="font-medium">{formatCurrency(formData.additionalIncome || 0)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-green-300">
                    <span className="font-medium">Total Monthly Income:</span>
                    <span className="font-bold">{formatCurrency(calculateTotalIncome())}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Company Category Info */}
      {formData.companyCategory && (
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <div className="h-5 w-5 rounded-full bg-gray-600 flex items-center justify-center mt-0.5">
                <span className="text-white text-xs">ℹ</span>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-gray-900">
                  {companyCategories.find((cat) => cat.value === formData.companyCategory)?.label}
                </h4>
                <p className="text-sm text-gray-700">
                  {companyCategories.find((cat) => cat.value === formData.companyCategory)?.description}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Minimum Salary Requirement:</strong> {formatCurrency(getMinSalaryForCategory())}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
