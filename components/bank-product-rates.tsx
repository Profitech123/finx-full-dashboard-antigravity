"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calculator, TrendingDown, Star, Building2 } from 'lucide-react'

interface BankRate {
  bank: string
  logo: string
  conventionalRate: number
  salaryTransferRate: number
  islamicRate?: number
  minSalary: number
  maxLTV: number
  processingFee: number
  features: string[]
}

const bankRates: BankRate[] = [
  {
    bank: "Emirates NBD",
    logo: "🏦",
    conventionalRate: 3.49,
    salaryTransferRate: 3.24,
    islamicRate: 3.75,
    minSalary: 15000,
    maxLTV: 80,
    processingFee: 1,
    features: ["First-time buyer discount", "Salary transfer benefits", "Quick approval"],
  },
  {
    bank: "ADCB",
    logo: "🏛️",
    conventionalRate: 3.25,
    salaryTransferRate: 2.99,
    islamicRate: 3.65,
    minSalary: 20000,
    maxLTV: 85,
    processingFee: 1,
    features: ["Government employee benefits", "Islamic banking expertise", "Premium service"],
  },
  {
    bank: "First Abu Dhabi Bank",
    logo: "🏢",
    conventionalRate: 3.35,
    salaryTransferRate: 3.10,
    islamicRate: 3.85,
    minSalary: 25000,
    maxLTV: 80,
    processingFee: 1,
    features: ["Premium banking clients", "High-value properties", "Relationship banking"],
  },
  {
    bank: "HSBC UAE",
    logo: "🌐",
    conventionalRate: 3.99,
    salaryTransferRate: 3.49,
    minSalary: 30000,
    maxLTV: 75,
    processingFee: 1,
    features: ["International banking", "Expat specialists", "Global network"],
  },
  {
    bank: "Mashreq Bank",
    logo: "🏪",
    conventionalRate: 3.75,
    salaryTransferRate: 3.25,
    islamicRate: 4.15,
    minSalary: 18000,
    maxLTV: 80,
    processingFee: 1,
    features: ["SME employee benefits", "Quick processing", "Flexible terms"],
  },
]

interface BankProductRatesProps {
  clientSalary?: number
  loanAmount?: number
  salaryTransfer?: boolean
}

export default function BankProductRates({ 
  clientSalary = 66000, 
  loanAmount = 1120000,
  salaryTransfer = true 
}: BankProductRatesProps) {
  const [showIslamicOnly, setShowIslamicOnly] = useState(false)
  const [clientWillTransfer, setClientWillTransfer] = useState(salaryTransfer)

  const filteredBanks = showIslamicOnly 
    ? bankRates.filter(bank => bank.islamicRate) 
    : bankRates

  const calculateMonthlySavings = (standardRate: number, transferRate: number) => {
    const monthlyPaymentStandard = (loanAmount * (standardRate / 100 / 12)) / (1 - Math.pow(1 + (standardRate / 100 / 12), -300))
    const monthlyPaymentTransfer = (loanAmount * (transferRate / 100 / 12)) / (1 - Math.pow(1 + (transferRate / 100 / 12), -300))
    return monthlyPaymentStandard - monthlyPaymentTransfer
  }

  const calculateTotalSavings = (standardRate: number, transferRate: number) => {
    return calculateMonthlySavings(standardRate, transferRate) * 300 // 25 years
  }

  const getApplicableRate = (bank: BankRate) => {
    if (showIslamicOnly && bank.islamicRate) {
      return bank.islamicRate
    }
    return clientWillTransfer ? bank.salaryTransferRate : bank.conventionalRate
  }

  const isEligible = (bank: BankRate) => {
    return clientSalary >= bank.minSalary
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">UAE Bank Product Rates</h3>
          <p className="text-sm text-muted-foreground">
            Comparing rates for AED {loanAmount.toLocaleString()} loan amount
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Switch 
              id="salary-transfer" 
              checked={clientWillTransfer} 
              onCheckedChange={setClientWillTransfer} 
            />
            <label htmlFor="salary-transfer" className="text-sm font-medium">
              Salary Transfer
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch 
              id="islamic-mode" 
              checked={showIslamicOnly} 
              onCheckedChange={setShowIslamicOnly} 
            />
            <label htmlFor="islamic-mode" className="text-sm font-medium">
              Islamic Only
            </label>
          </div>
        </div>
      </div>

      {/* Salary Transfer Benefits Card */}
      {clientWillTransfer && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-800">Salary Transfer Benefits Active</span>
            </div>
            <p className="text-sm text-green-700">
              Client is eligible for salary transfer rates, typically 0.25-0.50% lower than standard rates.
              This can save significant amounts over the loan term.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Rates Comparison Table */}
      <Card className="bg-white shadow-sm border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Rate Comparison
            <Badge variant="outline" className="bg-blue-50 text-blue-700 ml-2">
              Live Rates
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bank</TableHead>
                <TableHead>Applicable Rate</TableHead>
                {!showIslamicOnly && clientWillTransfer && <TableHead>Standard Rate</TableHead>}
                {!showIslamicOnly && clientWillTransfer && <TableHead>Monthly Savings</TableHead>}
                <TableHead>Min Salary</TableHead>
                <TableHead>Max LTV</TableHead>
                <TableHead>Eligibility</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBanks.map((bank) => {
                const applicableRate = getApplicableRate(bank)
                const eligible = isEligible(bank)
                const monthlySavings = clientWillTransfer && !showIslamicOnly 
                  ? calculateMonthlySavings(bank.conventionalRate, bank.salaryTransferRate)
                  : 0

                return (
                  <TableRow key={bank.bank} className={eligible ? "hover:bg-gray-50" : "opacity-60"}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{bank.logo}</span>
                        <div>
                          <div className="font-medium">{bank.bank}</div>
                          <div className="text-xs text-muted-foreground">
                            {bank.features.slice(0, 2).join(" • ")}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-lg ${
                          clientWillTransfer && !showIslamicOnly ? 'text-green-600' : 'text-blue-600'
                        }`}>
                          {applicableRate.toFixed(2)}%
                        </span>
                        {clientWillTransfer && !showIslamicOnly && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                            Transfer Rate
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    {!showIslamicOnly && clientWillTransfer && (
                      <TableCell>
                        <span className="text-gray-500 line-through">
                          {bank.conventionalRate.toFixed(2)}%
                        </span>
                      </TableCell>
                    )}
                    {!showIslamicOnly && clientWillTransfer && (
                      <TableCell>
                        <div className="text-green-600 font-medium">
                          AED {Math.round(monthlySavings).toLocaleString()}/mo
                        </div>
                        <div className="text-xs text-muted-foreground">
                          AED {Math.round(calculateTotalSavings(bank.conventionalRate, bank.salaryTransferRate)).toLocaleString()} total
                        </div>
                      </TableCell>
                    )}
                    <TableCell>
                      <span className={clientSalary >= bank.minSalary ? "text-green-600" : "text-red-600"}>
                        AED {bank.minSalary.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell>{bank.maxLTV}%</TableCell>
                    <TableCell>
                      {eligible ? (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          ✓ Eligible
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-red-100 text-red-800">
                          ✗ Not Eligible
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Best Rate Recommendation */}
      {filteredBanks.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-blue-800">Best Rate Recommendation</span>
            </div>
            {(() => {
              const eligibleBanks = filteredBanks.filter(isEligible)
              if (eligibleBanks.length === 0) {
                return (
                  <p className="text-sm text-red-700">
                    Client doesn't meet minimum salary requirements for any banks. 
                    Consider increasing income documentation or exploring alternative options.
                  </p>
                )
              }
              
              const bestBank = eligibleBanks.reduce((best, current) => 
                getApplicableRate(current) < getApplicableRate(best) ? current : best
              )
              
              const bestRate = getApplicableRate(bestBank)
              
              return (
                <div className="space-y-2">
                  <p className="text-sm text-blue-700">
                    <strong>{bestBank.bank}</strong> offers the best rate at <strong>{bestRate.toFixed(2)}%</strong>
                    {clientWillTransfer && !showIslamicOnly && (
                      <span> (with salary transfer)</span>
                    )}
                  </p>
                  {clientWillTransfer && !showIslamicOnly && (
                    <p className="text-xs text-blue-600">
                      Monthly savings vs standard rate: AED {Math.round(calculateMonthlySavings(bestBank.conventionalRate, bestBank.salaryTransferRate)).toLocaleString()}
                    </p>
                  )}
                </div>
              )
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
