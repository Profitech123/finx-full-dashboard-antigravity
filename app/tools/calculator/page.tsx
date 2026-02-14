"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Calculator, DollarSign, Home, TrendingUp, Share, Download, AlertCircle, CheckCircle } from "lucide-react"

const bankRates = [
  { name: "ADCB", rate: 4.15, type: "Fixed 3Y" },
  { name: "Emirates NBD", rate: 4.25, type: "Fixed 3Y" },
  { name: "FAB", rate: 4.35, type: "Fixed 3Y" },
  { name: "DIB", rate: 4.2, type: "Islamic" },
  { name: "ADIB", rate: 4.3, type: "Islamic" },
]

export default function MortgageCalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(850000)
  const [downPayment, setDownPayment] = useState(25)
  const [loanTerm, setLoanTerm] = useState(25)
  const [interestRate, setInterestRate] = useState(4.25)
  const [monthlySalary, setMonthlySalary] = useState(25000)
  const [nationality, setNationality] = useState("uae-national")
  const [propertyType, setPropertyType] = useState("ready")

  const [monthlyPayment, setMonthlyPayment] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)
  const [totalPayment, setTotalPayment] = useState(0)
  const [affordabilityStatus, setAffordabilityStatus] = useState<"good" | "warning" | "poor">("good")
  const [dtiRatio, setDtiRatio] = useState(0)

  useEffect(() => {
    calculateMortgage()
  }, [loanAmount, downPayment, loanTerm, interestRate, monthlySalary, nationality])

  const calculateMortgage = () => {
    const principal = loanAmount * (1 - downPayment / 100)
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12

    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

    const totalPaid = monthly * numberOfPayments
    const totalInt = totalPaid - principal

    setMonthlyPayment(monthly)
    setTotalInterest(totalInt)
    setTotalPayment(totalPaid)

    // Calculate DTI ratio
    const dti = (monthly / monthlySalary) * 100
    setDtiRatio(dti)

    // Determine affordability based on UAE regulations
    const maxDTI = nationality === "uae-national" ? 50 : 40
    if (dti <= maxDTI * 0.7) {
      setAffordabilityStatus("good")
    } else if (dti <= maxDTI) {
      setAffordabilityStatus("warning")
    } else {
      setAffordabilityStatus("poor")
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getAffordabilityColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-600 bg-green-50 border-green-200"
      case "warning":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "poor":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getAffordabilityIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="h-4 w-4" />
      case "warning":
      case "poor":
        return <AlertCircle className="h-4 w-4" />
      default:
        return null
    }
  }

  const pieData = [
    { name: "Principal", value: loanAmount * (1 - downPayment / 100), color: "#3b82f6" },
    { name: "Interest", value: totalInterest, color: "#ef4444" },
  ]

  const comparisonData = bankRates.map((bank) => {
    const principal = loanAmount * (1 - downPayment / 100)
    const monthlyRate = bank.rate / 100 / 12
    const numberOfPayments = loanTerm * 12
    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

    return {
      bank: bank.name,
      rate: bank.rate,
      monthly: monthly,
      type: bank.type,
    }
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Calculator className="h-8 w-8" />
            Mortgage Calculator
          </h1>
          <p className="text-muted-foreground">Calculate mortgage payments and affordability for UAE properties</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Share className="mr-2 h-4 w-4" />
            Share with Client
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calculator Inputs */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Loan Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="loan-amount">Loan Amount (AED)</Label>
                <Input
                  id="loan-amount"
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                />
                <Slider
                  value={[loanAmount]}
                  onValueChange={(value) => setLoanAmount(value[0])}
                  max={5000000}
                  min={100000}
                  step={50000}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="down-payment">Down Payment (%)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="down-payment"
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-20"
                  />
                  <span className="text-sm text-muted-foreground">
                    = {formatCurrency(loanAmount * (downPayment / 100))}
                  </span>
                </div>
                <Slider
                  value={[downPayment]}
                  onValueChange={(value) => setDownPayment(value[0])}
                  max={50}
                  min={5}
                  step={5}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="loan-term">Loan Term (Years)</Label>
                <Select value={loanTerm.toString()} onValueChange={(value) => setLoanTerm(Number(value))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[5, 10, 15, 20, 25].map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year} years
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interest-rate">Interest Rate (%)</Label>
                <Input
                  id="interest-rate"
                  type="number"
                  step="0.01"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                />
                <div className="text-sm text-muted-foreground">
                  <p>Suggested rates from UAE banks:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {bankRates.slice(0, 3).map((bank) => (
                      <Button
                        key={bank.name}
                        variant="outline"
                        size="sm"
                        className="h-6 text-xs bg-transparent"
                        onClick={() => setInterestRate(bank.rate)}
                      >
                        {bank.name}: {bank.rate}%
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="monthly-salary">Monthly Salary (AED)</Label>
                <Input
                  id="monthly-salary"
                  type="number"
                  value={monthlySalary}
                  onChange={(e) => setMonthlySalary(Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <Select value={nationality} onValueChange={setNationality}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="uae-national">UAE National</SelectItem>
                    <SelectItem value="gcc-national">GCC National</SelectItem>
                    <SelectItem value="western-expat">Western Expat</SelectItem>
                    <SelectItem value="asian-expat">Asian Expat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="property-type">Property Type</Label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ready">Ready Property</SelectItem>
                    <SelectItem value="off-plan">Off-Plan</SelectItem>
                    <SelectItem value="investment">Investment Property</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Payment Summary */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Payment</CardTitle>
                <Home className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(monthlyPayment)}</div>
                <p className="text-xs text-muted-foreground">Principal & Interest</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Interest</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(totalInterest)}</div>
                <p className="text-xs text-muted-foreground">Over {loanTerm} years</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Payment</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(totalPayment)}</div>
                <p className="text-xs text-muted-foreground">Principal + Interest</p>
              </CardContent>
            </Card>
          </div>

          {/* Affordability Assessment */}
          <Card>
            <CardHeader>
              <CardTitle>Affordability Assessment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`p-4 rounded-lg border ${getAffordabilityColor(affordabilityStatus)}`}>
                <div className="flex items-center gap-2 mb-2">
                  {getAffordabilityIcon(affordabilityStatus)}
                  <span className="font-medium">
                    {affordabilityStatus === "good" && "Excellent Affordability"}
                    {affordabilityStatus === "warning" && "Moderate Affordability"}
                    {affordabilityStatus === "poor" && "Poor Affordability"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Debt-to-Income Ratio:</span>
                    <span className="font-medium ml-2">{dtiRatio.toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">UAE Max DTI:</span>
                    <span className="font-medium ml-2">{nationality === "uae-national" ? "50%" : "40%"}</span>
                  </div>
                </div>
                <p className="text-sm mt-2">
                  {affordabilityStatus === "good" && "This loan is well within your affordability range."}
                  {affordabilityStatus === "warning" && "This loan is at the upper limit of your affordability."}
                  {affordabilityStatus === "poor" && "This loan exceeds UAE banking regulations for your profile."}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Charts and Comparison */}
          <Tabs defaultValue="breakdown" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="breakdown">Payment Breakdown</TabsTrigger>
              <TabsTrigger value="comparison">Bank Comparison</TabsTrigger>
            </TabsList>

            <TabsContent value="breakdown">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <ChartContainer
                        config={{
                          principal: { label: "Principal", color: "#3b82f6" },
                          interest: { label: "Interest", color: "#ef4444" },
                        }}
                        className="h-[200px]"
                      >
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <ChartTooltip content={<ChartTooltipContent />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </ChartContainer>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span>Principal Amount</span>
                        </div>
                        <span className="font-medium">{formatCurrency(loanAmount * (1 - downPayment / 100))}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span>Total Interest</span>
                        </div>
                        <span className="font-medium">{formatCurrency(totalInterest)}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="font-medium">Down Payment</span>
                        <span className="font-medium">{formatCurrency(loanAmount * (downPayment / 100))}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Total Cost</span>
                        <span className="font-bold text-lg">
                          {formatCurrency(totalPayment + loanAmount * (downPayment / 100))}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comparison">
              <Card>
                <CardHeader>
                  <CardTitle>UAE Bank Rate Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Bank</TableHead>
                          <TableHead>Rate</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Monthly Payment</TableHead>
                          <TableHead>Difference</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {comparisonData.map((bank) => (
                          <TableRow key={bank.bank}>
                            <TableCell className="font-medium">{bank.bank}</TableCell>
                            <TableCell>{bank.rate}%</TableCell>
                            <TableCell>
                              <Badge variant="outline">{bank.type}</Badge>
                            </TableCell>
                            <TableCell>{formatCurrency(bank.monthly)}</TableCell>
                            <TableCell>
                              <span className={bank.monthly < monthlyPayment ? "text-green-600" : "text-red-600"}>
                                {bank.monthly < monthlyPayment ? "-" : "+"}
                                {formatCurrency(Math.abs(bank.monthly - monthlyPayment))}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
