"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DollarSign,
  Calendar,
  TrendingUp,
  AlertTriangle,
  FileText,
  Share,
  Download,
  RotateCcw,
  CheckCircle,
  Award,
  Building,
  XCircle,
} from "lucide-react"

interface EligibilityResultsProps {
  formData: any
  onReset: () => void
}

export function EligibilityResults({ formData, onReset }: EligibilityResultsProps) {
  // Calculate eligibility based on UAE Central Bank regulations
  const calculateEligibility = () => {
    const totalIncome = formData.monthlySalary + (formData.additionalIncome || 0)
    const creditCardObligation = (formData.creditCardLimits || 0) * 0.05
    const totalCommitments = (formData.existingLoans || 0) + creditCardObligation + (formData.monthlyExpenses || 0)

    // UAE Central Bank DBR limit is 50% for all residents
    const maxDBR = 50

    // LTV limits based on nationality and property type (UAE Central Bank regulations)
    const getLTVLimit = () => {
      const isOffPlan = formData.propertyType === "off-plan"
      const propertyValue = formData.propertyValue || 0

      // Off-plan properties have 50% LTV cap regardless of nationality
      if (isOffPlan) return 50

      // Property value above 5M AED has different rules
      if (propertyValue > 5000000) {
        return formData.nationality === "uae-national" ? 70 : 65
      }

      // Standard LTV limits for properties under 5M AED
      const ltvLimits = {
        "uae-national": 85,
        "gcc-national": 80,
        "western-expat": 80,
        "asian-expat": 80,
        other: 80,
      }

      return ltvLimits[formData.nationality as keyof typeof ltvLimits] || 80
    }

    const maxLTV = getLTVLimit()
    const minDownPayment = formData.propertyValue * ((100 - maxLTV) / 100)

    // Calculate DBR
    const currentDBR = (totalCommitments / totalIncome) * 100

    // Calculate available income for mortgage
    const availableIncome = totalIncome - totalCommitments
    const maxMortgagePayment = totalIncome * (maxDBR / 100) - totalCommitments

    // Maximum loan amount based on income (using 4.5% rate, 25 years)
    const monthlyRate = 0.045 / 12
    const numberOfPayments = 25 * 12
    const maxLoanByIncome =
      maxMortgagePayment > 0
        ? (maxMortgagePayment * (Math.pow(1 + monthlyRate, numberOfPayments) - 1)) /
          (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))
        : 0

    // Maximum loan amount based on property value and LTV
    const maxLoanByProperty = formData.propertyValue * (maxLTV / 100)

    // Final loan amount is the minimum of both constraints
    const maxLoanAmount = Math.min(maxLoanByIncome, maxLoanByProperty, formData.propertyValue - formData.downPayment)

    // Calculate monthly payment for the loan amount
    const monthlyPayment =
      maxLoanAmount > 0
        ? (maxLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
          (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
        : 0

    // Calculate final DBR with new mortgage
    const finalDBR = ((totalCommitments + monthlyPayment) / totalIncome) * 100

    // Determine eligibility status
    let isEligible = true
    const warnings = []
    const criticalIssues = []

    // Critical failure conditions (UAE Central Bank hard rules)
    if (finalDBR > maxDBR) {
      isEligible = false
      criticalIssues.push(`Exceeds CBUAE 50% DBR limit (Current: ${finalDBR.toFixed(1)}%)`)
    }

    if (formData.downPayment < minDownPayment) {
      isEligible = false
      criticalIssues.push(`Insufficient down payment (Min. required: ${formatCurrency(minDownPayment)})`)
    }

    // Warning conditions
    if (formData.yearsInUAE < 2) {
      warnings.push("Less than 2 years UAE residence may affect approval")
    }

    if (formData.yearsWithEmployer < 1) {
      warnings.push("Less than 1 year with current employer may require additional documentation")
    }

    if (formData.age > 55) {
      warnings.push("Age over 55 may affect loan tenure options")
    }

    if (formData.visaStatus === "visit-visa") {
      warnings.push("Visit visa holders typically not eligible for UAE mortgages")
      isEligible = false
    }

    // Calculate eligibility score
    let score = isEligible ? 85 : 25
    if (warnings.length > 0) score -= warnings.length * 10
    if (finalDBR > 40) score -= 10
    if (formData.yearsInUAE >= 5) score += 10
    if (formData.nationality === "uae-national") score += 5

    return {
      score: Math.max(0, Math.min(100, score)),
      maxLoanAmount,
      monthlyPayment,
      currentDBR,
      finalDBR,
      maxDBR,
      maxLTV,
      minDownPayment,
      isEligible,
      warnings,
      criticalIssues,
      availableIncome,
    }
  }

  const results = calculateEligibility()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (isEligible: boolean) => {
    return isEligible ? "text-green-600" : "text-red-600"
  }

  const getStatusBgColor = (isEligible: boolean) => {
    return isEligible ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
  }

  const getDBRColor = (dbr: number) => {
    if (dbr > 50) return "text-red-600"
    if (dbr > 40) return "text-yellow-600"
    return "text-green-600"
  }

  const bankRecommendations = [
    { name: "Emirates NBD", rate: 4.15, monthly: results.monthlyPayment * 0.98, rank: 1 },
    { name: "ADCB", rate: 4.25, monthly: results.monthlyPayment * 1.02, rank: 2 },
    { name: "FAB", rate: 4.35, monthly: results.monthlyPayment * 1.05, rank: 3 },
    { name: "DIB", rate: 4.2, monthly: results.monthlyPayment * 1.0, rank: 4, islamic: true },
    { name: "ADIB", rate: 4.3, monthly: results.monthlyPayment * 1.03, rank: 5, islamic: true },
  ].filter((bank) => {
    // Filter Islamic banks if conventional banking is preferred
    if (formData.bankingPreference === "conventional" && bank.islamic) return false
    // Filter conventional banks if Islamic banking is preferred
    if (formData.bankingPreference === "islamic" && !bank.islamic) return false
    return true
  })

  const requiredDocuments = [
    "Emirates ID / Passport Copy",
    "Salary Certificate",
    "Bank Statements (6 months)",
    "NOC from Employer",
    "Property Documents",
    "Down Payment Proof",
    ...(formData.bankingPreference === "islamic" ? ["Sharia Compliance Declaration"] : []),
    ...(formData.propertyType === "off-plan" ? ["Developer NOC", "Construction Timeline"] : []),
  ]

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">UAE Mortgage Eligibility Results</h1>
          <p className="text-muted-foreground">Assessment based on UAE Central Bank regulations</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="bg-transparent">
            <Share className="mr-2 h-4 w-4" />
            Share Results
          </Button>
          <Button variant="outline" className="bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
          <Button onClick={onReset}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Check Another Profile
          </Button>
        </div>
      </div>

      {/* Eligibility Status */}
      <Card className={getStatusBgColor(results.isEligible)}>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                {results.isEligible ? (
                  <CheckCircle className="h-16 w-16 text-green-600" />
                ) : (
                  <XCircle className="h-16 w-16 text-red-600" />
                )}
              </div>
              <h3 className={`text-2xl font-bold ${getStatusColor(results.isEligible)}`}>
                {results.isEligible ? "ELIGIBLE" : "INELIGIBLE"}
              </h3>
              <p className="text-muted-foreground mt-2">
                {results.isEligible
                  ? "You meet UAE Central Bank requirements for mortgage approval"
                  : "Your application does not meet current UAE banking regulations"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Critical Issues */}
      {results.criticalIssues.length > 0 && (
        <Card className="bg-red-50 border-red-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800">Critical Issues - UAE Central Bank Violations</h4>
                <ul className="text-sm text-red-700 mt-1 space-y-1">
                  {results.criticalIssues.map((issue, index) => (
                    <li key={index}>• {issue}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Max Loan Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(results.maxLoanAmount)}</div>
            <p className="text-xs text-muted-foreground">Based on CBUAE regulations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Payment</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(results.monthlyPayment)}</div>
            <p className="text-xs text-muted-foreground">At 4.5% interest, 25 years</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">DBR Ratio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getDBRColor(results.finalDBR)}`}>{results.finalDBR.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">CBUAE Limit: 50%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">LTV Ratio</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{results.maxLTV}%</div>
            <p className="text-xs text-muted-foreground">Min. Down Payment: {formatCurrency(results.minDownPayment)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Warnings */}
      {results.warnings.length > 0 && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800">Additional Considerations</h4>
                <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                  {results.warnings.map((warning, index) => (
                    <li key={index}>• {warning}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* UAE-Specific Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <div className="h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center mt-0.5">
              <span className="text-white text-xs">🇦🇪</span>
            </div>
            <div>
              <h4 className="font-medium text-blue-900">UAE Market Context</h4>
              <div className="text-sm text-blue-800 mt-1 space-y-1">
                <p>
                  • <strong>Nationality:</strong> {formData.nationality?.replace("-", " ").toUpperCase()} - LTV Cap:{" "}
                  {results.maxLTV}%
                </p>
                <p>
                  • <strong>Property Type:</strong> {formData.propertyType?.replace("-", " ").toUpperCase()}
                </p>
                <p>
                  • <strong>Banking Preference:</strong> {formData.bankingPreference?.replace("-", " ").toUpperCase()}
                </p>
                {formData.propertyType === "off-plan" && (
                  <p>
                    • <strong>Off-Plan Property:</strong> 50% LTV cap applies regardless of nationality
                  </p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bank Recommendations */}
      {results.isEligible && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Recommended UAE Banks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Bank</TableHead>
                    <TableHead>Est. Rate</TableHead>
                    <TableHead>Monthly Payment</TableHead>
                    <TableHead>Type</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bankRecommendations.map((bank) => (
                    <TableRow key={bank.name}>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            bank.rank === 1
                              ? "bg-green-100 text-green-800 border-green-300"
                              : bank.rank === 2
                                ? "bg-blue-100 text-blue-800 border-blue-300"
                                : "bg-gray-100 text-gray-800 border-gray-300"
                          }
                        >
                          {bank.rank === 1 && <Award className="h-3 w-3 mr-1" />}#{bank.rank}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{bank.name}</TableCell>
                      <TableCell>{bank.rate}%</TableCell>
                      <TableCell>{formatCurrency(bank.monthly)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={bank.islamic ? "bg-purple-100 text-purple-800" : ""}>
                          {bank.islamic ? "Islamic" : "Conventional"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Required Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Required Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {requiredDocuments.map((doc, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm">{doc}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
