"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2 } from "lucide-react"

const products = [
  {
    id: 1,
    bank: "Emirates NBD",
    product: "Home Saver Plus",
    rate: "5.15% fixed for 2 years",
    approvalProbability: 92,
    logo: Building2,
  },
  {
    id: 2,
    bank: "Dubai Islamic Bank",
    product: "Islamic Home Finance",
    rate: "4.99% fixed for 3 years",
    approvalProbability: 89,
    logo: Building2,
  },
  {
    id: 3,
    bank: "ADCB",
    product: "UAE National Mortgage",
    rate: "4.85% fixed for 2 years",
    approvalProbability: 87,
    logo: Building2,
  },
]

export function ProductMatcher() {
  const getApprovalColor = (probability: number) => {
    if (probability >= 90) return "text-green-600"
    if (probability >= 80) return "text-blue-600"
    if (probability >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getProgressColor = (probability: number) => {
    if (probability >= 90) return "bg-green-600"
    if (probability >= 80) return "bg-blue-600"
    if (probability >= 70) return "bg-yellow-600"
    return "bg-red-600"
  }

  return (
    <div className="space-y-3">
      {products.map((product, index) => (
        <Card key={product.id} className={`border ${index === 0 ? "border-blue-300 bg-blue-50" : ""}`}>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1.5 sm:p-2 bg-gray-100 rounded-lg">
                <product.logo className="h-4 w-4 sm:h-6 sm:w-6 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-xs sm:text-sm">{product.bank}</h4>
                  {index === 0 && (
                    <Badge className="bg-blue-100 text-blue-800 text-xs hover:bg-blue-100">Best Match</Badge>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">{product.product}</p>
                <p className="text-xs sm:text-sm font-medium text-gray-900 mb-2 sm:mb-3">{product.rate}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-gray-600">Approval Probability:</span>
                    <span className={`font-bold text-xs sm:text-sm ${getApprovalColor(product.approvalProbability)}`}>
                      {product.approvalProbability}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                    <div
                      className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${getProgressColor(product.approvalProbability)}`}
                      style={{ width: `${product.approvalProbability}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
