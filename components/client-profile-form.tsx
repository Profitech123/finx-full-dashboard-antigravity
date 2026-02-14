"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Briefcase, FileText, Globe, DollarSign, Shield, Languages, Clock, AlertTriangle, CheckCircle, CreditCard, Building2 } from 'lucide-react'

const nationalityCategories = {
  "UAE National": {
    category: "Category A+",
    requiredDocs: [
      "Emirates ID (Front & Back)",
      "Family Book",
      "Salary Certificate",
      "Bank Statements (3 months)",
      "Passport Copy",
    ],
    benefits: [
      "50% DTI ratio allowed",
      "Government housing schemes eligible",
      "Preferential interest rates",
      "Faster processing (7-14 days)",
      "Lower down payment options",
    ],
    minSalary: 15000,
    maxLTV: 85,
    specialConsiderations: [
      "Military personnel get additional benefits",
      "Government employees have streamlined process",
    ],
  },
  "GCC National": {
    category: "Category A",
    requiredDocs: [
      "Passport with UAE entry stamp",
      "Residence Visa",
      "Salary Certificate with MOL attestation",
      "Bank Statements (6 months)",
      "NOC from Employer",
      "Home country ID",
    ],
    benefits: [
      "45% DTI ratio allowed",
      "GCC resident privileges",
      "Reduced documentation",
      "Cross-border banking facilities",
    ],
    minSalary: 20000,
    maxLTV: 80,
    specialConsiderations: ["GCC unified credit bureau access", "Simplified KYC process"],
  },
  "Western Expat": {
    category: "Category A",
    requiredDocs: [
      "Passport with UAE visa",
      "Residence Visa (min 2 years validity)",
      "Salary Certificate with MOL attestation",
      "Bank Statements (6 months UAE + 3 months home country)",
      "NOC from Employer",
      "Home country credit report",
      "Educational certificates",
    ],
    benefits: ["40% DTI ratio", "Higher loan amounts", "Flexible repayment terms", "International banking support"],
    minSalary: 25000,
    maxLTV: 75,
    specialConsiderations: ["Home country income can be considered", "International credit history evaluated"],
  },
  "Asian Expat": {
    category: "Category B",
    requiredDocs: [
      "Passport with UAE visa",
      "Residence Visa (min 2 years validity)",
      "Salary Certificate with MOL attestation",
      "Bank Statements (6 months UAE)",
      "NOC from Employer",
      "Home country bank reference",
      "Educational certificates",
      "Employment contract",
    ],
    benefits: ["40% DTI ratio", "Community banking programs", "Competitive interest rates", "Flexible documentation"],
    minSalary: 20000,
    maxLTV: 75,
    specialConsiderations: ["Community-specific banking products", "Language support available"],
  },
}

const employmentCategories = {
  "Category A - Government/Large Corporate": {
    description: "Government entities, multinational corporations, listed companies",
    benefits: ["Fastest approval process", "Best interest rates", "Higher loan amounts", "Minimal documentation"],
    examples: [
      "UAE Government entities",
      "ADNOC, Emirates, Etisalat",
      "Banks and financial institutions",
      "Listed companies on DFM/ADX",
    ],
    processingTime: "7-14 days",
    additionalBenefits: "Salary advance facilities, end-of-service benefit consideration",
  },
  "Category B - Listed Companies": {
    description: "Publicly listed companies and well-established firms",
    benefits: ["Standard approval process", "Competitive rates", "Good loan terms", "Standard documentation"],
    examples: ["Listed companies", "Established MNCs", "Reputable local companies", "Professional service firms"],
    processingTime: "14-21 days",
    additionalBenefits: "Standard terms with some flexibility",
  },
  "Category C - SMEs": {
    description: "Small and medium enterprises, startups, freelancers",
    benefits: [
      "Flexible documentation",
      "Customized solutions",
      "Relationship-based banking",
      "Growth-oriented products",
    ],
    examples: [
      "SMEs and startups",
      "Freelancers with trade license",
      "Small trading companies",
      "Professional consultants",
    ],
    processingTime: "21-35 days",
    additionalBenefits: "Additional documentation may be required, co-guarantor options",
  },
}

const languages = [
  { code: "en", name: "English", rtl: false },
  { code: "ar", name: "العربية", rtl: true },
  { code: "hi", name: "हिन्दी", rtl: false },
  { code: "ur", name: "اردو", rtl: true },
  { code: "tl", name: "Filipino", rtl: false },
  { code: "fr", name: "Français", rtl: false },
  { code: "ru", name: "Русский", rtl: false },
]

interface ClientProfileFormProps {
  onSave?: (profile: any) => void
  initialData?: any
}

export function ClientProfileForm({ onSave, initialData }: ClientProfileFormProps) {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: initialData?.firstName || "",
    lastName: initialData?.lastName || "",
    nationality: initialData?.nationality || "",
    passportNumber: initialData?.passportNumber || "",
    emiratesId: initialData?.emiratesId || "",
    dateOfBirth: initialData?.dateOfBirth || "",
    gender: initialData?.gender || "",
    maritalStatus: initialData?.maritalStatus || "",

    // Visa & Residency
    visaType: initialData?.visaType || "",
    visaExpiryDate: initialData?.visaExpiryDate || "",
    residencyYears: initialData?.residencyYears || "",

    // Employment
    employerName: initialData?.employerName || "",
    employmentCategory: initialData?.employmentCategory || "",
    jobTitle: initialData?.jobTitle || "",
    monthlySalary: initialData?.monthlySalary || "",
    employmentStartDate: initialData?.employmentStartDate || "",
    probationPeriod: initialData?.probationPeriod || false,
    probationEndDate: initialData?.probationEndDate || "",
    endOfServiceBenefit: initialData?.endOfServiceBenefit || "",

    // Critical UAE Banking Feature - Salary Transfer
    salaryTransferToLender: initialData?.salaryTransferToLender || false,
    currentBankForSalary: initialData?.currentBankForSalary || "",

    // Preferences
    preferredLanguage: initialData?.preferredLanguage || "en",
    advisorGenderPreference: initialData?.advisorGenderPreference || "no-preference",
    communicationPreference: initialData?.communicationPreference || "email",

    // Banking
    existingBankRelationship: initialData?.existingBankRelationship || "",
    islamicBankingPreference: initialData?.islamicBankingPreference || false,

    // Additional Information
    monthlyCommitments: initialData?.monthlyCommitments || "",
    dependents: initialData?.dependents || "",
    notes: initialData?.notes || "",
  })

  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [currentTab, setCurrentTab] = useState("personal")

  const selectedNationalityData = nationalityCategories[formData.nationality as keyof typeof nationalityCategories]
  const selectedEmploymentData = employmentCategories[formData.employmentCategory as keyof typeof employmentCategories]

  const validateForm = () => {
    const errors: string[] = []

    if (!formData.firstName) errors.push("First name is required")
    if (!formData.lastName) errors.push("Last name is required")
    if (!formData.nationality) errors.push("Nationality is required")
    if (!formData.monthlySalary) errors.push("Monthly salary is required")
    if (!formData.employerName) errors.push("Employer name is required")

    if (formData.nationality !== "UAE National" && !formData.visaExpiryDate) {
      errors.push("Visa expiry date is required for non-UAE nationals")
    }

    if (formData.probationPeriod && !formData.probationEndDate) {
      errors.push("Probation end date is required when in probation period")
    }

    setValidationErrors(errors)
    return errors.length === 0
  }

  const handleSave = () => {
    if (validateForm()) {
      onSave?.(formData)
    }
  }

  const calculateDTI = () => {
    if (!formData.monthlySalary || !formData.monthlyCommitments) return null
    const dti = (Number.parseFloat(formData.monthlyCommitments) / Number.parseFloat(formData.monthlySalary)) * 100
    return dti.toFixed(1)
  }

  const getDTIStatus = () => {
    const dti = calculateDTI()
    if (!dti || !selectedNationalityData) return null

    const maxAllowed =
      selectedNationalityData.minSalary === 15000 ? 50 : selectedNationalityData.minSalary === 20000 ? 45 : 40

    return Number.parseFloat(dti) <= maxAllowed ? "compliant" : "non-compliant"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Client Profile</h2>
          <p className="text-muted-foreground">Comprehensive client information and requirements</p>
        </div>
        <div className="flex items-center gap-2">
          {selectedNationalityData && (
            <Badge className="bg-blue-100 text-blue-800">{selectedNationalityData.category}</Badge>
          )}
          {getDTIStatus() && (
            <Badge
              className={getDTIStatus() === "compliant" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
            >
              DTI: {getDTIStatus() === "compliant" ? "Compliant" : "Non-Compliant"}
            </Badge>
          )}
          {formData.salaryTransferToLender && (
            <Badge className="bg-green-100 text-green-800">
              <CreditCard className="h-3 w-3 mr-1" />
              Salary Transfer
            </Badge>
          )}
        </div>
      </div>

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <span className="font-medium text-red-800">Please fix the following errors:</span>
            </div>
            <ul className="text-sm text-red-700 space-y-1">
              {validationErrors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
        </TabsList>

        {/* Personal Information */}
        <TabsContent value="personal">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Ahmed"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Al-Mansouri"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nationality">Nationality *</Label>
                  <Select
                    value={formData.nationality}
                    onValueChange={(value) => setFormData({ ...formData, nationality: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select nationality" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(nationalityCategories).map((nationality) => (
                        <SelectItem key={nationality} value={nationality}>
                          {nationality}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="passportNumber">Passport Number</Label>
                  <Input
                    id="passportNumber"
                    value={formData.passportNumber}
                    onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
                    placeholder="A1234567"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emiratesId">Emirates ID</Label>
                  <Input
                    id="emiratesId"
                    value={formData.emiratesId}
                    onChange={(e) => setFormData({ ...formData, emiratesId: e.target.value })}
                    placeholder="784-1234-1234567-1"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <Select
                    value={formData.maritalStatus}
                    onValueChange={(value) => setFormData({ ...formData, maritalStatus: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="divorced">Divorced</SelectItem>
                      <SelectItem value="widowed">Widowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {formData.nationality !== "UAE National" && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Visa & Residency Information
                  </h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="visaType">Visa Type</Label>
                      <Select
                        value={formData.visaType}
                        onValueChange={(value) => setFormData({ ...formData, visaType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select visa type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="employment">Employment Visa</SelectItem>
                          <SelectItem value="investor">Investor Visa</SelectItem>
                          <SelectItem value="golden">Golden Visa</SelectItem>
                          <SelectItem value="family">Family Visa</SelectItem>
                          <SelectItem value="visit">Visit Visa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="visaExpiryDate">Visa Expiry Date *</Label>
                      <Input
                        id="visaExpiryDate"
                        type="date"
                        value={formData.visaExpiryDate}
                        onChange={(e) => setFormData({ ...formData, visaExpiryDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="residencyYears">Years in UAE</Label>
                    <Input
                      id="residencyYears"
                      type="number"
                      value={formData.residencyYears}
                      onChange={(e) => setFormData({ ...formData, residencyYears: e.target.value })}
                      placeholder="5"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Employment Information */}
        <TabsContent value="employment">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Employment Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="employerName">Employer Name *</Label>
                  <Input
                    id="employerName"
                    value={formData.employerName}
                    onChange={(e) => setFormData({ ...formData, employerName: e.target.value })}
                    placeholder="Emirates NBD"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employmentCategory">Employment Category</Label>
                  <Select
                    value={formData.employmentCategory}
                    onValueChange={(value) => setFormData({ ...formData, employmentCategory: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(employmentCategories).map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    placeholder="Senior Manager"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlySalary">Monthly Salary (AED) *</Label>
                  <Input
                    id="monthlySalary"
                    type="number"
                    value={formData.monthlySalary}
                    onChange={(e) => setFormData({ ...formData, monthlySalary: e.target.value })}
                    placeholder="25000"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="employmentStartDate">Employment Start Date</Label>
                  <Input
                    id="employmentStartDate"
                    type="date"
                    value={formData.employmentStartDate}
                    onChange={(e) => setFormData({ ...formData, employmentStartDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endOfServiceBenefit">End of Service Benefit (AED)</Label>
                  <Input
                    id="endOfServiceBenefit"
                    type="number"
                    value={formData.endOfServiceBenefit}
                    onChange={(e) => setFormData({ ...formData, endOfServiceBenefit: e.target.value })}
                    placeholder="150000"
                  />
                </div>
              </div>

              <div className="space-y-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center justify-between">
                  <Label htmlFor="probationPeriod" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Currently in Probation Period
                  </Label>
                  <Switch
                    id="probationPeriod"
                    checked={formData.probationPeriod}
                    onCheckedChange={(checked) => setFormData({ ...formData, probationPeriod: checked })}
                  />
                </div>
                {formData.probationPeriod && (
                  <div className="space-y-2">
                    <Label htmlFor="probationEndDate">Probation End Date *</Label>
                    <Input
                      id="probationEndDate"
                      type="date"
                      value={formData.probationEndDate}
                      onChange={(e) => setFormData({ ...formData, probationEndDate: e.target.value })}
                    />
                    <p className="text-sm text-yellow-700">
                      Note: Probation period may affect mortgage eligibility and terms
                    </p>
                  </div>
                )}
              </div>

              {selectedEmploymentData && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium mb-2">{selectedEmploymentData.description}</h4>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h5 className="font-medium text-sm mb-2">Benefits:</h5>
                      <ul className="text-sm space-y-1">
                        {selectedEmploymentData.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm mb-2">Processing Time:</h5>
                      <p className="text-sm text-green-700">{selectedEmploymentData.processingTime}</p>
                      <h5 className="font-medium text-sm mb-2 mt-3">Additional Benefits:</h5>
                      <p className="text-sm text-green-700">{selectedEmploymentData.additionalBenefits}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Information */}
        <TabsContent value="financial">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Financial Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Critical UAE Feature - Salary Transfer */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    <Label htmlFor="salaryTransferToLender" className="font-semibold text-blue-800">
                      Salary Transfer to Lender?
                    </Label>
                  </div>
                  <Switch
                    id="salaryTransferToLender"
                    checked={formData.salaryTransferToLender}
                    onCheckedChange={(checked) => setFormData({ ...formData, salaryTransferToLender: checked })}
                  />
                </div>
                <p className="text-sm text-blue-700 mb-3">
                  <strong>Critical for UAE mortgages:</strong> Salary transfer typically reduces interest rates by 0.25-0.50%
                </p>
                
                {!formData.salaryTransferToLender && (
                  <div className="space-y-2">
                    <Label htmlFor="currentBankForSalary">Current Bank for Salary</Label>
                    <Select
                      value={formData.currentBankForSalary}
                      onValueChange={(value) => setFormData({ ...formData, currentBankForSalary: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select current bank" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emirates-nbd">Emirates NBD</SelectItem>
                        <SelectItem value="adcb">ADCB</SelectItem>
                        <SelectItem value="fab">FAB</SelectItem>
                        <SelectItem value="hsbc">HSBC</SelectItem>
                        <SelectItem value="mashreq">Mashreq</SelectItem>
                        <SelectItem value="rakbank">RAKBank</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="monthlyCommitments">Monthly Commitments (AED)</Label>
                  <Input
                    id="monthlyCommitments"
                    type="number"
                    value={formData.monthlyCommitments}
                    onChange={(e) => setFormData({ ...formData, monthlyCommitments: e.target.value })}
                    placeholder="8000"
                  />
                  <p className="text-xs text-muted-foreground">
                    Include all loans, credit cards, and other monthly obligations
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dependents">Number of Dependents</Label>
                  <Input
                    id="dependents"
                    type="number"
                    value={formData.dependents}
                    onChange={(e) => setFormData({ ...formData, dependents: e.target.value })}
                    placeholder="2"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="existingBankRelationship">Existing Bank Relationship</Label>
                <Select
                  value={formData.existingBankRelationship}
                  onValueChange={(value) => setFormData({ ...formData, existingBankRelationship: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emirates-nbd">Emirates NBD</SelectItem>
                    <SelectItem value="adcb">ADCB</SelectItem>
                    <SelectItem value="fab">FAB</SelectItem>
                    <SelectItem value="hsbc">HSBC</SelectItem>
                    <SelectItem value="mashreq">Mashreq</SelectItem>
                    <SelectItem value="rakbank">RAKBank</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="none">No existing relationship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center">
                    <span className="text-white text-sm">☪</span>
                  </div>
                  <Label htmlFor="islamicBankingPreference">Islamic Banking Preference</Label>
                </div>
                <Switch
                  id="islamicBankingPreference"
                  checked={formData.islamicBankingPreference}
                  onCheckedChange={(checked) => setFormData({ ...formData, islamicBankingPreference: checked })}
                />
              </div>

              {/* DTI Calculation */}
              {formData.monthlySalary && formData.monthlyCommitments && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium mb-3">Debt-to-Income Analysis</h4>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{calculateDTI()}%</div>
                      <div className="text-sm text-muted-foreground">Current DTI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">
                        {selectedNationalityData
                          ? selectedNationalityData.minSalary === 15000
                            ? "50%"
                            : selectedNationalityData.minSalary === 20000
                              ? "45%"
                              : "40%"
                          : "N/A"}
                      </div>
                      <div className="text-sm text-muted-foreground">Max Allowed</div>
                    </div>
                    <div className="text-center">
                      <div
                        className={`text-2xl font-bold ${getDTIStatus() === "compliant" ? "text-green-600" : "text-red-600"}`}
                      >
                        {getDTIStatus() === "compliant" ? "✓" : "✗"}
                      </div>
                      <div className="text-sm text-muted-foreground">Status</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences */}
        <TabsContent value="preferences">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="h-5 w-5" />
                Client Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="preferredLanguage">Preferred Language</Label>
                  <Select
                    value={formData.preferredLanguage}
                    onValueChange={(value) => setFormData({ ...formData, preferredLanguage: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          {lang.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="advisorGenderPreference">Advisor Gender Preference</Label>
                  <Select
                    value={formData.advisorGenderPreference}
                    onValueChange={(value) => setFormData({ ...formData, advisorGenderPreference: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no-preference">No Preference</SelectItem>
                      <SelectItem value="male">Male Advisor</SelectItem>
                      <SelectItem value="female">Female Advisor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="communicationPreference">Communication Preference</Label>
                <Select
                  value={formData.communicationPreference}
                  onValueChange={(value) => setFormData({ ...formData, communicationPreference: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="phone">Phone Call</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="in-person">In-Person Meeting</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any special requirements or notes about the client..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Requirements Summary */}
        <TabsContent value="requirements">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Document Requirements & Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedNationalityData && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Required Documents</h3>
                    <Badge className="bg-blue-100 text-blue-800">{selectedNationalityData.category}</Badge>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium mb-3">Document Checklist</h4>
                      <ul className="space-y-2">
                        {selectedNationalityData.requiredDocs.map((doc, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">Benefits & Privileges</h4>
                      <ul className="space-y-2">
                        {selectedNationalityData.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <Shield className="h-4 w-4 text-blue-600" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Key Requirements</h4>
                    <div className="grid gap-2 md:grid-cols-3 text-sm">
                      <div className="flex justify-between">
                        <span>Min Salary:</span>
                        <span className="font-medium">AED {selectedNationalityData.minSalary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Max LTV:</span>
                        <span className="font-medium">{selectedNationalityData.maxLTV}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Max DTI:</span>
                        <span className="font-medium">
                          {selectedNationalityData.minSalary === 15000
                            ? "50%"
                            : selectedNationalityData.minSalary === 20000
                              ? "45%"
                              : "40%"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedNationalityData.specialConsiderations.length > 0 && (
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-medium mb-2">Special Considerations</h4>
                      <ul className="space-y-1 text-sm">
                        {selectedNationalityData.specialConsiderations.map((consideration, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <AlertTriangle className="h-3 w-3 text-yellow-600" />
                            {consideration}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4">
        <Button variant="outline" className="bg-transparent">
          Save as Draft
        </Button>
        <Button onClick={handleSave}>Save Client Profile</Button>
      </div>
    </div>
  )
}
