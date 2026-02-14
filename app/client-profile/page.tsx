"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp, Wand2, Save, Edit, X } from "lucide-react"

interface ClientData {
  firstName: string
  lastName: string
  email: string
  mobile: string
  nationality: string
  yearOfBirth: string
  residencyStatus: string
  fixedSalary: string
  guaranteedAllowance: string
  averageBonus: string
  financeRepayments: string
  creditCardLimits: string
  applicationStage: string
  propertyType: string
  propertyBudget: string
  downpayment: string
}

export default function ClientProfile() {
  const [isEditMode, setIsEditMode] = useState(false)

  const [clientData, setClientData] = useState<ClientData>({
    firstName: "Patrick",
    lastName: "Bou Chedid",
    email: "patrick.bouchedid@example.com",
    mobile: "50 123 4567",
    nationality: "Lebanon",
    yearOfBirth: "1987",
    residencyStatus: "UAE Resident",
    fixedSalary: "35000",
    guaranteedAllowance: "5000",
    averageBonus: "2000",
    financeRepayments: "8000",
    creditCardLimits: "40000",
    applicationStage: "Initial Inquiry",
    propertyType: "Apartment",
    propertyBudget: "1000000",
    downpayment: "200000",
  })

  // Store original data for cancel functionality
  const [originalData, setOriginalData] = useState<ClientData>(clientData)

  const [openSections, setOpenSections] = useState({
    personal: true,
    financial: true,
    property: true,
  })

  // Real-time calculations
  const [calculations, setCalculations] = useState({
    maxLoanTerm: 25,
    totalQualifyingIncome: 0,
    debtToBurdenRatio: 0,
    maxLoanEligibility: 0,
    downpaymentPercentage: 0,
    eligibilityStatus: "ELIGIBLE",
    minDownpayment: 0,
    ltvRatio: 80,
  })

  useEffect(() => {
    const fixedSalary = Number.parseFloat(clientData.fixedSalary) || 0
    const guaranteedAllowance = Number.parseFloat(clientData.guaranteedAllowance) || 0
    const averageBonus = Number.parseFloat(clientData.averageBonus) || 0
    const financeRepayments = Number.parseFloat(clientData.financeRepayments) || 0
    const creditCardLimits = Number.parseFloat(clientData.creditCardLimits) || 0
    const propertyBudget = Number.parseFloat(clientData.propertyBudget) || 0
    const downpayment = Number.parseFloat(clientData.downpayment) || 0

    // Calculate qualifying income (100% Fixed + 100% Allowance + 50% Bonus)
    const totalQualifyingIncome = fixedSalary + guaranteedAllowance + averageBonus * 0.5

    // Calculate total monthly liabilities (Finance repayments + 5% of credit card limits)
    const totalLiabilities = financeRepayments + creditCardLimits * 0.05

    // Calculate DBR
    const debtToBurdenRatio = totalQualifyingIncome > 0 ? (totalLiabilities / totalQualifyingIncome) * 100 : 0

    // Calculate max loan eligibility (simplified calculation)
    const maxLoanEligibility = totalQualifyingIncome * 0.5 * 12 * 25 // 50% DBR, 25 years

    // Calculate downpayment percentage
    const downpaymentPercentage = propertyBudget > 0 ? (downpayment / propertyBudget) * 100 : 0

    // Calculate max loan term based on age
    const currentYear = new Date().getFullYear()
    const birthYear = Number.parseInt(clientData.yearOfBirth) || currentYear - 30
    const age = currentYear - birthYear
    const maxLoanTerm = Math.min(25, Math.max(5, 65 - age))

    // Determine LTV ratio based on UAE Central Bank regulations
    let ltvRatio = 80 // Default for expats
    if (clientData.residencyStatus === "UAE National") {
      ltvRatio = propertyBudget > 5000000 ? 70 : 85 // 85% for first property under 5M, 70% for above 5M
    } else if (clientData.residencyStatus === "UAE Resident") {
      ltvRatio = propertyBudget > 5000000 ? 65 : 80 // 80% for first property under 5M, 65% for above 5M
    }

    // Special case for off-plan properties
    if (clientData.propertyType === "Off-Plan") {
      ltvRatio = 50 // Off-plan properties are capped at 50% LTV regardless of nationality
    }

    // Calculate minimum downpayment based on LTV
    const minDownpayment = propertyBudget * ((100 - ltvRatio) / 100)

    // Determine eligibility status
    let eligibilityStatus = "ELIGIBLE"
    if (debtToBurdenRatio > 50) eligibilityStatus = "INELIGIBLE: EXCEEDS CBUAE 50% DBR LIMIT"
    else if (age > 60) eligibilityStatus = "AGE LIMIT CONCERN"
    else if (totalQualifyingIncome < 15000) eligibilityStatus = "BELOW MINIMUM INCOME"
    else if (downpayment < minDownpayment) eligibilityStatus = "INSUFFICIENT DOWNPAYMENT"

    setCalculations({
      maxLoanTerm,
      totalQualifyingIncome,
      debtToBurdenRatio,
      maxLoanEligibility,
      downpaymentPercentage,
      eligibilityStatus,
      minDownpayment,
      ltvRatio,
    })
  }, [clientData])

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const updateClientData = (field: keyof ClientData, value: string) => {
    if (isEditMode) {
      setClientData((prev) => ({
        ...prev,
        [field]: value,
      }))
    }
  }

  const handleEdit = () => {
    setOriginalData(clientData) // Store current data as backup
    setIsEditMode(true)
  }

  const handleSave = () => {
    setOriginalData(clientData) // Update the backup with new data
    setIsEditMode(false)
  }

  const handleCancel = () => {
    setClientData(originalData) // Restore original data
    setIsEditMode(false)
  }

  const handleScanDocuments = () => {
    if (isEditMode) {
      // Simulate document scanning with AI
      setClientData((prev) => ({
        ...prev,
        fixedSalary: "38000",
        guaranteedAllowance: "6000",
        averageBonus: "3000",
        financeRepayments: "7500",
        creditCardLimits: "35000",
      }))
    }
  }

  const getDBRColor = () => {
    if (calculations.debtToBurdenRatio <= 40) return "bg-green-500"
    if (calculations.debtToBurdenRatio <= 50) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getStatusColor = () => {
    if (calculations.eligibilityStatus === "ELIGIBLE") {
      return "bg-green-600 text-white"
    } else if (calculations.eligibilityStatus.includes("INELIGIBLE")) {
      return "bg-red-600 text-white"
    } else {
      return "bg-yellow-600 text-white"
    }
  }

  const inputClassName = isEditMode ? "bg-white border-gray-300" : "bg-gray-100 border-gray-200 cursor-not-allowed"

  const selectClassName = isEditMode ? "" : "pointer-events-none"

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto p-4 md:p-6 pb-20">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Client Profile</h1>
            <p className="text-gray-600 mt-1">Unified mortgage client assessment with real-time calculations</p>
          </div>

          {/* Edit/Save/Cancel Buttons */}
          <div className="flex items-center gap-3">
            {!isEditMode ? (
              <Button onClick={handleEdit} size="lg" className="px-6">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            ) : (
              <>
                <Button variant="outline" onClick={handleCancel} size="lg" className="px-6 bg-transparent">
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={handleSave} size="lg" className="px-6">
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Client Data Input */}
          <div className="space-y-4">
            {/* Personal Details Section */}
            <Card>
              <Collapsible open={openSections.personal} onOpenChange={() => toggleSection("personal")}>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <CardTitle className="flex items-center justify-between">
                      <span>Personal Details</span>
                      {openSections.personal ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </CardTitle>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={clientData.firstName}
                          onChange={(e) => updateClientData("firstName", e.target.value)}
                          className={inputClassName}
                          readOnly={!isEditMode}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={clientData.lastName}
                          onChange={(e) => updateClientData("lastName", e.target.value)}
                          className={inputClassName}
                          readOnly={!isEditMode}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={clientData.email}
                        onChange={(e) => updateClientData("email", e.target.value)}
                        placeholder="patrick@example.com"
                        className={inputClassName}
                        readOnly={!isEditMode}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number</Label>
                      <div className="flex">
                        <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-gray-50">
                          <span className="text-2xl mr-2">🇦🇪</span>
                          <span className="text-sm text-gray-600">+971</span>
                        </div>
                        <Input
                          id="mobile"
                          value={clientData.mobile}
                          onChange={(e) => updateClientData("mobile", e.target.value)}
                          placeholder="50 123 4567"
                          className={`rounded-l-none ${inputClassName}`}
                          readOnly={!isEditMode}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nationality">Nationality</Label>
                        <Select
                          value={clientData.nationality}
                          onValueChange={(value) => updateClientData("nationality", value)}
                          disabled={!isEditMode}
                        >
                          <SelectTrigger className={`${inputClassName} ${selectClassName}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="UAE">UAE</SelectItem>
                            <SelectItem value="Lebanon">Lebanon</SelectItem>
                            <SelectItem value="Egypt">Egypt</SelectItem>
                            <SelectItem value="India">India</SelectItem>
                            <SelectItem value="Pakistan">Pakistan</SelectItem>
                            <SelectItem value="Philippines">Philippines</SelectItem>
                            <SelectItem value="UK">United Kingdom</SelectItem>
                            <SelectItem value="USA">United States</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="yearOfBirth">Year of Birth</Label>
                        <Select
                          value={clientData.yearOfBirth}
                          onValueChange={(value) => updateClientData("yearOfBirth", value)}
                          disabled={!isEditMode}
                        >
                          <SelectTrigger className={`${inputClassName} ${selectClassName}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 50 }, (_, i) => {
                              const year = new Date().getFullYear() - 20 - i
                              return (
                                <SelectItem key={year} value={year.toString()}>
                                  {year}
                                </SelectItem>
                              )
                            })}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="residencyStatus">Residency Status</Label>
                      <Select
                        value={clientData.residencyStatus}
                        onValueChange={(value) => updateClientData("residencyStatus", value)}
                        disabled={!isEditMode}
                      >
                        <SelectTrigger className={`${inputClassName} ${selectClassName}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UAE National">UAE National</SelectItem>
                          <SelectItem value="UAE Resident">UAE Resident</SelectItem>
                          <SelectItem value="Non-Resident">Non-Resident</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>

            {/* Financial Profile Section */}
            <Card>
              <Collapsible open={openSections.financial} onOpenChange={() => toggleSection("financial")}>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <CardTitle className="flex items-center justify-between">
                      <span>Financial Profile</span>
                      <div className="flex items-center gap-2">
                        {isEditMode && (
                          <Button variant="outline" size="sm" onClick={handleScanDocuments} className="bg-transparent">
                            <Wand2 className="h-4 w-4 mr-2" />
                            Scan Documents
                          </Button>
                        )}
                        {openSections.financial ? (
                          <ChevronUp className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-500" />
                        )}
                      </div>
                    </CardTitle>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="space-y-6">
                    {/* Monthly Income */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Monthly Income (AED)</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="fixedSalary">Fixed Salary</Label>
                          <Input
                            id="fixedSalary"
                            type="number"
                            value={clientData.fixedSalary}
                            onChange={(e) => updateClientData("fixedSalary", e.target.value)}
                            placeholder="35,000"
                            className={inputClassName}
                            readOnly={!isEditMode}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="guaranteedAllowance">Guaranteed Allowance</Label>
                          <Input
                            id="guaranteedAllowance"
                            type="number"
                            value={clientData.guaranteedAllowance}
                            onChange={(e) => updateClientData("guaranteedAllowance", e.target.value)}
                            placeholder="5,000"
                            className={inputClassName}
                            readOnly={!isEditMode}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="averageBonus">Average Bonus</Label>
                          <Input
                            id="averageBonus"
                            type="number"
                            value={clientData.averageBonus}
                            onChange={(e) => updateClientData("averageBonus", e.target.value)}
                            placeholder="2,000"
                            className={inputClassName}
                            readOnly={!isEditMode}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Monthly Liabilities */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Monthly Liabilities (AED)</h4>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="financeRepayments">Finance/Loan Repayments</Label>
                          <Input
                            id="financeRepayments"
                            type="number"
                            value={clientData.financeRepayments}
                            onChange={(e) => updateClientData("financeRepayments", e.target.value)}
                            placeholder="8,000"
                            className={inputClassName}
                            readOnly={!isEditMode}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="creditCardLimits">Total Credit Card Limits</Label>
                          <Input
                            id="creditCardLimits"
                            type="number"
                            value={clientData.creditCardLimits}
                            onChange={(e) => updateClientData("creditCardLimits", e.target.value)}
                            placeholder="40,000"
                            className={inputClassName}
                            readOnly={!isEditMode}
                          />
                          <p className="text-xs text-gray-500">5% of limit will be calculated as monthly liability</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>

            {/* Property & Loan Details Section */}
            <Card>
              <Collapsible open={openSections.property} onOpenChange={() => toggleSection("property")}>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <CardTitle className="flex items-center justify-between">
                      <span>Property & Loan Details</span>
                      {openSections.property ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </CardTitle>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="applicationStage">Application Stage</Label>
                        <Select
                          value={clientData.applicationStage}
                          onValueChange={(value) => updateClientData("applicationStage", value)}
                          disabled={!isEditMode}
                        >
                          <SelectTrigger className={`${inputClassName} ${selectClassName}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Initial Inquiry">Initial Inquiry</SelectItem>
                            <SelectItem value="Searching">Searching</SelectItem>
                            <SelectItem value="Offer Made">Offer Made</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="propertyType">Property Type</Label>
                        <Select
                          value={clientData.propertyType}
                          onValueChange={(value) => updateClientData("propertyType", value)}
                          disabled={!isEditMode}
                        >
                          <SelectTrigger className={`${inputClassName} ${selectClassName}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Apartment">Apartment</SelectItem>
                            <SelectItem value="Villa">Villa</SelectItem>
                            <SelectItem value="Off-Plan">Off-Plan</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="propertyBudget">Property Budget (AED)</Label>
                      <Input
                        id="propertyBudget"
                        type="number"
                        value={clientData.propertyBudget}
                        onChange={(e) => updateClientData("propertyBudget", e.target.value)}
                        placeholder="1,000,000"
                        className={inputClassName}
                        readOnly={!isEditMode}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="downpayment">Downpayment (AED)</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          id="downpayment"
                          type="number"
                          value={clientData.downpayment}
                          onChange={(e) => updateClientData("downpayment", e.target.value)}
                          placeholder="200,000"
                          className={`flex-1 ${inputClassName}`}
                          readOnly={!isEditMode}
                        />
                        <span className="text-gray-500 font-medium min-w-[60px]">
                          {calculations.downpaymentPercentage.toFixed(1)}%
                        </span>
                      </div>
                      <p className="text-xs text-blue-600 font-medium">
                        Min. Required: AED {calculations.minDownpayment.toLocaleString()} ({100 - calculations.ltvRatio}
                        % of property value)
                      </p>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          </div>

          {/* Right Column - Live Eligibility Summary */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <Card className="bg-gray-50 border-2">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-center">Live Eligibility Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Max Loan Term */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">{calculations.maxLoanTerm}</div>
                  <div className="text-lg font-semibold text-gray-700">Years</div>
                  <div className="text-sm text-gray-500">Based on client's age</div>
                </div>

                {/* Total Qualifying Income */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">
                    AED {calculations.totalQualifyingIncome.toLocaleString()}
                  </div>
                  <div className="text-lg font-semibold text-gray-700">Per Month</div>
                  <div className="text-sm text-gray-500">100% Fixed + 100% Allowance + 50% Bonus</div>
                </div>

                {/* Debt-to-Burden Ratio */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">{calculations.debtToBurdenRatio.toFixed(1)}%</div>
                  <div className="text-lg font-semibold text-gray-700">Debt-to-Burden Ratio</div>
                  <div className="mt-3">
                    <Progress value={Math.min(calculations.debtToBurdenRatio, 100)} className="h-3" />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0%</span>
                      <span>50% (Max)</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>

                {/* LTV Information */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">{calculations.ltvRatio}%</div>
                  <div className="text-lg font-semibold text-gray-700">Max LTV Ratio</div>
                  <div className="text-sm text-gray-500">
                    {clientData.residencyStatus === "UAE National" ? "UAE National Rate" : "Expat Rate"}
                  </div>
                </div>

                {/* Maximum Loan Eligibility */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">
                    AED {calculations.maxLoanEligibility.toLocaleString()}
                  </div>
                  <div className="text-lg font-semibold text-gray-700">Estimated Max Loan</div>
                </div>

                {/* Final Status */}
                <div className="text-center pt-4">
                  <Badge className={`text-lg px-6 py-2 font-bold ${getStatusColor()}`}>
                    {calculations.eligibilityStatus}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
