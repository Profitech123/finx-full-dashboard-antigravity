"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"

interface FormData {
  fixedSalary: string
  allowance: string
  bonus: string
  otherIncome: string
  propertyValue: string
  downPayment: string
  loanDuration: string
}

interface BankOffer {
  id: string
  name: string
  logo: string
  rate: string
  badges: Array<{
    text: string
    color: string
    position: "left" | "right"
  }>
  rateType: string
  details: {
    rateTerm: string
    followOnRate: string
    maxLTV: string
    valuationFee: string
    bankProcessingFee: string
    partialSettlement: string
    earlySettlement: string
    lifeInsurance: string
    propertyInsurance: string
    acquisitionFeeFinance: string
  }
  monthlyPayment: string
  isRecommended?: boolean
}

interface BankOffersResultsProps {
  formData: FormData
  onBack: () => void
}

export function BankOffersResults({ formData, onBack }: BankOffersResultsProps) {
  const [selectedOffers, setSelectedOffers] = useState<string[]>([])

  const calculateMonthlyPayment = (loanAmount: number, rate: number, years: number): string => {
    const monthlyRate = rate / 100 / 12
    const numPayments = years * 12
    const monthlyPayment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
    return new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(monthlyPayment)
  }

  const loanAmount = Number.parseInt(formData.propertyValue || "0") - Number.parseInt(formData.downPayment || "0")
  const loanYears = Number.parseInt(formData.loanDuration || "25")

  const bankOffers: BankOffer[] = [
    {
      id: "emirates-nbd",
      name: "Emirates NBD",
      logo: "🏦",
      rate: "4.25",
      badges: [
        { text: "Recommended", color: "bg-blue-500", position: "left" },
        { text: "Best 2Y Fixed", color: "bg-yellow-500", position: "right" },
      ],
      rateType: "Option 1",
      details: {
        rateTerm: "2 years fixed",
        followOnRate: "EIBOR + 2.75%",
        maxLTV: "80%",
        valuationFee: "AED 2,625",
        bankProcessingFee: "1% (min AED 3,000)",
        partialSettlement: "Free after 2 years",
        earlySettlement: "1% of outstanding",
        lifeInsurance: "Optional",
        propertyInsurance: "Required",
        acquisitionFeeFinance: "Available",
      },
      monthlyPayment: calculateMonthlyPayment(loanAmount, 4.25, loanYears),
      isRecommended: true,
    },
    {
      id: "adcb",
      name: "ADCB",
      logo: "🏛️",
      rate: "3.99",
      badges: [{ text: "Best 3Y Fixed", color: "bg-yellow-500", position: "left" }],
      rateType: "Option 2",
      details: {
        rateTerm: "3 years fixed",
        followOnRate: "EIBOR + 2.50%",
        maxLTV: "80%",
        valuationFee: "AED 2,500",
        bankProcessingFee: "1% (min AED 2,500)",
        partialSettlement: "Free after 3 years",
        earlySettlement: "1% of outstanding",
        lifeInsurance: "Optional",
        propertyInsurance: "Required",
        acquisitionFeeFinance: "Available",
      },
      monthlyPayment: calculateMonthlyPayment(loanAmount, 3.99, loanYears),
    },
    {
      id: "rakbank",
      name: "RAKBank",
      logo: "🔴",
      rate: "3.94",
      badges: [{ text: "Best 2Y Fixed", color: "bg-yellow-500", position: "left" }],
      rateType: "Option 3",
      details: {
        rateTerm: "2 years fixed",
        followOnRate: "EIBOR + 2.85%",
        maxLTV: "75%",
        valuationFee: "AED 2,000",
        bankProcessingFee: "1% (min AED 2,000)",
        partialSettlement: "Free after 2 years",
        earlySettlement: "1% of outstanding",
        lifeInsurance: "Optional",
        propertyInsurance: "Required",
        acquisitionFeeFinance: "Available",
      },
      monthlyPayment: calculateMonthlyPayment(loanAmount, 3.94, loanYears),
    },
    {
      id: "standard-chartered",
      name: "Standard Chartered",
      logo: "🟢",
      rate: "4.39",
      badges: [{ text: "Recommended", color: "bg-blue-500", position: "left" }],
      rateType: "Option 4",
      details: {
        rateTerm: "Variable",
        followOnRate: "EIBOR + 2.95%",
        maxLTV: "80%",
        valuationFee: "AED 3,000",
        bankProcessingFee: "1% (min AED 3,500)",
        partialSettlement: "Free anytime",
        earlySettlement: "1% of outstanding",
        lifeInsurance: "Optional",
        propertyInsurance: "Required",
        acquisitionFeeFinance: "Available",
      },
      monthlyPayment: calculateMonthlyPayment(loanAmount, 4.39, loanYears),
      isRecommended: true,
    },
  ]

  const handleOfferSelection = (offerId: string, checked: boolean) => {
    if (checked) {
      setSelectedOffers((prev) => [...prev, offerId])
    } else {
      setSelectedOffers((prev) => prev.filter((id) => id !== offerId))
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Your Personalized Bank Offers</h1>
        <p className="text-gray-600">Based on your profile, here are the best mortgage offers from UAE banks</p>
      </div>

      {/* Bank Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {bankOffers.map((offer) => (
          <Card
            key={offer.id}
            className={`relative hover:shadow-lg transition-shadow rounded-xl ${
              offer.isRecommended ? "border-2 border-blue-200" : "border border-gray-200"
            }`}
          >
            {/* Badges */}
            {offer.badges.map((badge, index) => (
              <Badge
                key={index}
                className={`absolute -top-3 ${
                  badge.position === "left" ? "left-4" : "right-4"
                } ${badge.color} text-white px-3 py-1 text-xs font-medium rounded-full`}
              >
                {badge.text}
              </Badge>
            ))}

            <CardContent className="p-6 space-y-4">
              {/* Bank Header */}
              <div className="flex items-center gap-3">
                <span className="text-2xl">{offer.logo}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{offer.name}</h3>
                  <p className="text-sm text-gray-600">{offer.rateType}</p>
                </div>
              </div>

              {/* Rate Display */}
              <div className="text-center py-4">
                <div className="text-3xl font-bold text-gray-900">{offer.rate}%</div>
              </div>

              {/* Details Table */}
              <div className="space-y-1 text-xs">
                {Object.entries(offer.details).map(([key, value], index) => (
                  <div
                    key={key}
                    className={`flex justify-between py-2 px-2 ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } border-b border-gray-100 last:border-b-0`}
                  >
                    <span className="text-gray-600 capitalize">
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())
                        .replace("Bank Processing Fee", "Bank processing fee")}
                      :
                    </span>
                    <span className="font-medium text-gray-900 text-right">{value}</span>
                  </div>
                ))}
              </div>

              {/* Selection Checkbox */}
              <div className="border-t pt-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`select-${offer.id}`}
                    checked={selectedOffers.includes(offer.id)}
                    onCheckedChange={(checked) => handleOfferSelection(offer.id, checked as boolean)}
                    className="text-blue-500"
                  />
                  <label htmlFor={`select-${offer.id}`} className="text-sm font-medium text-blue-600">
                    Select as preferred
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">to be further validated with your Lenddoo advisor</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-xs text-gray-600">
          <strong>Disclaimer:</strong> All rates and terms are indicative and subject to change. Final approval and
          terms depend on bank assessment, credit history, and current market conditions. Processing fees and other
          charges may apply. This service is provided by Lenddoo LLC, licensed by the Central Bank of the UAE.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg"
          disabled={selectedOffers.length === 0}
        >
          Proceed with Selected Offers
        </Button>
        <Button
          onClick={onBack}
          variant="outline"
          className="px-8 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg bg-transparent"
        >
          Back to Application
        </Button>
      </div>
    </div>
  )
}
