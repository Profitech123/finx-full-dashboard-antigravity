"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calculator, Shield, FileText, AlertTriangle, CheckCircle, Info } from "lucide-react"

const nationalityRequirements = {
  "UAE National": {
    maxDTI: 50,
    minSalary: 15000,
    requiredDocs: ["Emirates ID", "Salary Certificate", "Bank Statements (3 months)"],
    processingTime: "7-14 days",
    specialBenefits: ["Government housing schemes", "Preferential rates", "Lower down payment options"],
  },
  "GCC National": {
    maxDTI: 45,
    minSalary: 20000,
    requiredDocs: ["Passport", "Visa", "Salary Certificate", "Bank Statements (6 months)", "NOC from Employer"],
    processingTime: "14-21 days",
    specialBenefits: ["GCC resident benefits", "Reduced documentation"],
  },
  "Western Expat": {
    maxDTI: 40,
    minSalary: 25000,
    requiredDocs: [
      "Passport",
      "Residence Visa",
      "Salary Certificate",
      "Bank Statements (6 months)",
      "NOC from Employer",
      "Home Country Bank Statement",
    ],
    processingTime: "21-30 days",
    specialBenefits: ["Higher loan amounts", "Flexible terms"],
  },
  "Asian Expat": {
    maxDTI: 40,
    minSalary: 20000,
    requiredDocs: [
      "Passport",
      "Residence Visa",
      "Salary Certificate",
      "Bank Statements (6 months)",
      "NOC from Employer",
      "Home Country Reference",
    ],
    processingTime: "21-35 days",
    specialBenefits: ["Competitive rates", "Community banking programs"],
  },
}

const islamicProducts = [
  {
    name: "Ijara (Lease)",
    description: "Bank purchases property and leases to client with option to buy",
    minDownPayment: "20%",
    maxTenure: "25 years",
    profitRate: "3.49% - 4.99%",
    suitableFor: "First-time buyers, Investment properties",
  },
  {
    name: "Murabaha (Cost Plus)",
    description: "Bank purchases property and sells to client at agreed profit margin",
    minDownPayment: "25%",
    maxTenure: "25 years",
    profitRate: "3.25% - 4.75%",
    suitableFor: "Ready properties, Quick processing",
  },
  {
    name: "Diminishing Musharaka",
    description: "Joint ownership with gradual transfer to client",
    minDownPayment: "20%",
    maxTenure: "25 years",
    profitRate: "3.75% - 5.25%",
    suitableFor: "High-value properties, Long-term investment",
  },
]

export default function CompliancePage() {
  const [selectedNationality, setSelectedNationality] = useState("")
  const [salary, setSalary] = useState("")
  const [monthlyCommitments, setMonthlyCommitments] = useState("")
  const [visaExpiry, setVisaExpiry] = useState("")
  const [dtiResult, setDtiResult] = useState<number | null>(null)
  const [complianceStatus, setComplianceStatus] = useState<"compliant" | "non-compliant" | null>(null)

  const calculateDTI = () => {
    if (!salary || !monthlyCommitments || !selectedNationality) return

    const monthlySalary = Number.parseFloat(salary)
    const commitments = Number.parseFloat(monthlyCommitments)
    const dti = (commitments / monthlySalary) * 100
    const maxAllowed =
      nationalityRequirements[selectedNationality as keyof typeof nationalityRequirements]?.maxDTI || 40

    setDtiResult(dti)
    setComplianceStatus(dti <= maxAllowed ? "compliant" : "non-compliant")
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">UAE Regulatory Compliance</h1>
          <p className="text-muted-foreground">Central Bank compliance tools and Islamic banking products</p>
        </div>
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          <Shield className="h-4 w-4 mr-2" />
          CBUAE Compliant
        </Badge>
      </div>

      <Tabs defaultValue="dti-calculator" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dti-calculator">DTI Calculator</TabsTrigger>
          <TabsTrigger value="nationality-matrix">Nationality Matrix</TabsTrigger>
          <TabsTrigger value="islamic-banking">Islamic Banking</TabsTrigger>
          <TabsTrigger value="visa-tracking">Visa Tracking</TabsTrigger>
        </TabsList>

        {/* DTI Calculator */}
        <TabsContent value="dti-calculator">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Debt-to-Income Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nationality">Client Nationality</Label>
                    <Select value={selectedNationality} onValueChange={setSelectedNationality}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select nationality" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(nationalityRequirements).map((nationality) => (
                          <SelectItem key={nationality} value={nationality}>
                            {nationality}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="salary">Monthly Salary (AED)</Label>
                    <Input
                      id="salary"
                      type="number"
                      placeholder="25,000"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="commitments">Monthly Commitments (AED)</Label>
                    <Input
                      id="commitments"
                      type="number"
                      placeholder="8,000"
                      value={monthlyCommitments}
                      onChange={(e) => setMonthlyCommitments(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="visa-expiry">Visa Expiry Date</Label>
                    <Input
                      id="visa-expiry"
                      type="date"
                      value={visaExpiry}
                      onChange={(e) => setVisaExpiry(e.target.value)}
                    />
                  </div>

                  <Button onClick={calculateDTI} className="w-full">
                    Calculate DTI Compliance
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Compliance Result</CardTitle>
              </CardHeader>
              <CardContent>
                {dtiResult !== null && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">{dtiResult.toFixed(1)}%</div>
                      <p className="text-muted-foreground">Current DTI Ratio</p>
                    </div>

                    <div
                      className={`p-4 rounded-lg border ${
                        complianceStatus === "compliant" ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {complianceStatus === "compliant" ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                        )}
                        <span
                          className={`font-medium ${
                            complianceStatus === "compliant" ? "text-green-800" : "text-red-800"
                          }`}
                        >
                          {complianceStatus === "compliant" ? "CBUAE Compliant" : "Non-Compliant"}
                        </span>
                      </div>
                      <p className={`text-sm ${complianceStatus === "compliant" ? "text-green-700" : "text-red-700"}`}>
                        {complianceStatus === "compliant"
                          ? "Client meets UAE Central Bank DTI requirements"
                          : `Exceeds maximum DTI of ${nationalityRequirements[selectedNationality as keyof typeof nationalityRequirements]?.maxDTI}% for ${selectedNationality}`}
                      </p>
                    </div>

                    {selectedNationality && (
                      <div className="space-y-3">
                        <h4 className="font-medium">Requirements for {selectedNationality}</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Max DTI Ratio:</span>
                            <span className="font-medium">
                              {
                                nationalityRequirements[selectedNationality as keyof typeof nationalityRequirements]
                                  ?.maxDTI
                              }
                              %
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Min Salary:</span>
                            <span className="font-medium">
                              AED{" "}
                              {nationalityRequirements[
                                selectedNationality as keyof typeof nationalityRequirements
                              ]?.minSalary.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Processing Time:</span>
                            <span className="font-medium">
                              {
                                nationalityRequirements[selectedNationality as keyof typeof nationalityRequirements]
                                  ?.processingTime
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Nationality Matrix */}
        <TabsContent value="nationality-matrix">
          <div className="grid gap-6">
            {Object.entries(nationalityRequirements).map(([nationality, requirements]) => (
              <Card key={nationality} className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {nationality}
                    <Badge variant="outline">Max DTI: {requirements.maxDTI}%</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-3">
                    <div>
                      <h4 className="font-medium mb-2">Required Documents</h4>
                      <ul className="space-y-1 text-sm">
                        {requirements.requiredDocs.map((doc, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <FileText className="h-3 w-3 text-muted-foreground" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Key Requirements</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Min Salary:</span>
                          <span className="font-medium">AED {requirements.minSalary.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Processing:</span>
                          <span className="font-medium">{requirements.processingTime}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Special Benefits</h4>
                      <ul className="space-y-1 text-sm">
                        {requirements.specialBenefits.map((benefit, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Islamic Banking */}
        <TabsContent value="islamic-banking">
          <div className="grid gap-6">
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center">
                    <span className="text-white text-sm">☪</span>
                  </div>
                  Sharia-Compliant Mortgage Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All Islamic banking products are certified by our Sharia Advisory Board and comply with UAE Islamic
                  Banking regulations.
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-3">
              {islamicProducts.map((product, index) => (
                <Card key={index} className="bg-white shadow-sm border-0">
                  <CardHeader>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{product.description}</p>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Min Down Payment:</span>
                        <span className="font-medium">{product.minDownPayment}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Max Tenure:</span>
                        <span className="font-medium">{product.maxTenure}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Profit Rate:</span>
                        <span className="font-medium text-green-600">{product.profitRate}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground">
                        <strong>Suitable for:</strong> {product.suitableFor}
                      </p>
                    </div>

                    <Button variant="outline" className="w-full bg-transparent">
                      Get Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Visa Tracking */}
        <TabsContent value="visa-tracking">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Visa Status Impact on Mortgage Eligibility
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-medium">Residence Visa Requirements</h4>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">2+ Years Remaining</span>
                        <Badge className="bg-green-100 text-green-800">Eligible</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Full mortgage eligibility with standard terms</p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">1-2 Years Remaining</span>
                        <Badge className="bg-yellow-100 text-yellow-800">Conditional</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Eligible with visa renewal guarantee from employer
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Less than 1 Year</span>
                        <Badge className="bg-red-100 text-red-800">Restricted</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Limited eligibility, higher down payment required</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Visit Visa Considerations</h4>
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <span className="font-medium text-amber-800">Visit Visa Limitations</span>
                    </div>
                    <ul className="text-sm text-amber-700 space-y-1">
                      <li>• Mortgage not available on visit visa</li>
                      <li>• Must convert to residence visa first</li>
                      <li>• Minimum 6 months residence required</li>
                      <li>• Employment visa mandatory for approval</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">Golden Visa Benefits</h5>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• 10-year visa validity</li>
                        <li>• Enhanced loan amounts</li>
                        <li>• Preferential interest rates</li>
                        <li>• Expedited processing</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
