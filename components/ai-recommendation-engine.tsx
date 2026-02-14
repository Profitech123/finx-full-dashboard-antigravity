"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, Target, Lightbulb, CheckCircle } from "lucide-react"

const productRecommendations = [
  {
    id: 1,
    client: "Ahmed Al-Mansouri",
    clientProfile: {
      nationality: "UAE National",
      salary: 30000,
      employment: "Government",
      downPayment: 15,
      propertyValue: 850000,
      creditScore: 780,
    },
    recommendedProducts: [
      {
        bank: "ADCB",
        product: "UAE National Mortgage",
        interestRate: 2.99,
        loanToValue: 85,
        tenure: 25,
        monthlyPayment: 3245,
        approvalProbability: 96,
        features: ["No processing fees", "Flexible repayment", "Life insurance included"],
        pros: ["Lowest rate available", "UAE National benefits", "Quick approval"],
        cons: ["Fixed rate for 3 years only"],
        totalCost: 973500,
        savings: 45000,
      },
      {
        bank: "Emirates NBD",
        product: "Government Employee Scheme",
        interestRate: 3.15,
        loanToValue: 80,
        tenure: 25,
        monthlyPayment: 3156,
        approvalProbability: 94,
        features: ["Salary transfer required", "Free property valuation", "Flexible tenure"],
        pros: ["Established relationship", "Good customer service", "Flexible terms"],
        cons: ["Higher rate than ADCB", "Salary transfer mandatory"],
        totalCost: 946800,
        savings: 28000,
      },
      {
        bank: "FAB",
        product: "Premium Mortgage",
        interestRate: 3.25,
        loanToValue: 80,
        tenure: 25,
        monthlyPayment: 3198,
        approvalProbability: 91,
        features: ["Relationship banking", "Investment advisory", "Premium services"],
        pros: ["Comprehensive banking", "Investment opportunities", "Premium support"],
        cons: ["Higher rate", "Minimum relationship requirements"],
        totalCost: 959400,
        savings: 15000,
      },
    ],
    aiReasoning: [
      "UAE National status qualifies for preferential rates",
      "Government employment provides stability and faster approval",
      "High salary (AED 30K) exceeds minimum requirements significantly",
      "15% down payment is optimal for UAE National schemes",
      "Excellent credit score ensures best rate tiers",
    ],
    nextBestAction: "Schedule pre-approval with ADCB within 24 hours",
    confidence: 96,
  },
  {
    id: 2,
    client: "Sarah Johnson",
    clientProfile: {
      nationality: "British",
      salary: 22000,
      employment: "Private Sector",
      downPayment: 25,
      propertyValue: 1200000,
      creditScore: 720,
    },
    recommendedProducts: [
      {
        bank: "HSBC",
        product: "Expat Mortgage Plus",
        interestRate: 3.45,
        loanToValue: 75,
        tenure: 25,
        monthlyPayment: 4567,
        approvalProbability: 87,
        features: ["International banking", "Multi-currency options", "Global relationship"],
        pros: ["International expertise", "Flexible documentation", "Global support"],
        cons: ["Higher rates for expats", "Stricter documentation"],
        totalCost: 1370100,
        savings: 0,
      },
      {
        bank: "Emirates NBD",
        product: "Expat Advantage",
        interestRate: 3.65,
        loanToValue: 75,
        tenure: 25,
        monthlyPayment: 4689,
        approvalProbability: 84,
        features: ["Local expertise", "UAE focus", "Competitive rates"],
        pros: ["Local market knowledge", "Established presence", "Good service"],
        cons: ["Higher rate than HSBC", "Limited international services"],
        totalCost: 1406700,
        savings: -36600,
      },
    ],
    aiReasoning: [
      "British nationality requires expat-focused products",
      "25% down payment strengthens application significantly",
      "Salary meets requirements but limits options",
      "Private sector employment requires additional documentation",
      "Good credit score helps with approval odds",
    ],
    nextBestAction: "Prepare comprehensive documentation package for HSBC",
    confidence: 87,
  },
]

const nextBestActions = [
  {
    client: "Ahmed Al-Mansouri",
    currentStage: "Initial Inquiry",
    action: "Schedule Pre-approval Consultation",
    priority: "high",
    reasoning: "High conversion probability (94%) and time-sensitive property reservation",
    timeline: "Within 24 hours",
    expectedOutcome: "Pre-approval letter within 3 days",
    confidence: 94,
    alternativeActions: [
      "Send product comparison document",
      "Schedule property valuation",
      "Prepare documentation checklist",
    ],
  },
  {
    client: "Sarah Johnson",
    currentStage: "Documentation Review",
    action: "Request Updated Salary Certificate",
    priority: "medium",
    reasoning: "Current certificate expires in 10 days, bank requires recent document",
    timeline: "Within 48 hours",
    expectedOutcome: "Complete documentation package ready for submission",
    confidence: 78,
    alternativeActions: [
      "Proceed with current certificate",
      "Request employer letter",
      "Consider co-applicant addition",
    ],
  },
  {
    client: "Mohammed Hassan",
    currentStage: "Bank Review",
    action: "Follow up with Bank Relationship Manager",
    priority: "high",
    reasoning: "Application pending for 5 days, proactive follow-up needed",
    timeline: "Today",
    expectedOutcome: "Status update and next steps clarification",
    confidence: 82,
    alternativeActions: ["Submit to alternative bank", "Provide additional documentation", "Schedule client meeting"],
  },
]

const smartMatching = [
  {
    criteria: "UAE Nationals",
    matchedProducts: 12,
    topRecommendation: "ADCB UAE National Mortgage",
    averageRate: "2.99%",
    successRate: "96%",
    keyBenefits: ["Preferential rates", "Higher LTV", "Faster processing"],
  },
  {
    criteria: "High Net Worth",
    matchedProducts: 8,
    topRecommendation: "Emirates NBD Private Banking",
    averageRate: "3.25%",
    successRate: "91%",
    keyBenefits: ["Relationship banking", "Investment services", "Premium support"],
  },
  {
    criteria: "First Time Buyers",
    matchedProducts: 15,
    topRecommendation: "FAB First Home Mortgage",
    averageRate: "3.45%",
    successRate: "84%",
    keyBenefits: ["Lower down payment", "Flexible terms", "Educational support"],
  },
  {
    criteria: "Islamic Banking",
    matchedProducts: 9,
    topRecommendation: "DIB Home Finance",
    averageRate: "3.35%",
    successRate: "88%",
    keyBenefits: ["Sharia compliant", "Competitive rates", "Islamic principles"],
  },
]

export function AIRecommendationEngine() {
  const [selectedClient, setSelectedClient] = useState<number | null>(null)
  const [selectedAction, setSelectedAction] = useState<number | null>(null)

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600"
    if (confidence >= 80) return "text-blue-600"
    if (confidence >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="bg-white shadow-sm border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          AI Recommendation Engine
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="product-matching" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="product-matching">Smart Product Matching</TabsTrigger>
            <TabsTrigger value="next-actions">Next Best Actions</TabsTrigger>
            <TabsTrigger value="matching-criteria">Matching Criteria</TabsTrigger>
          </TabsList>

          <TabsContent value="product-matching" className="space-y-4">
            <div className="space-y-6">
              {productRecommendations.map((recommendation) => (
                <Card key={recommendation.id} className="border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{recommendation.client}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>{recommendation.clientProfile.nationality}</span>
                          <span>AED {recommendation.clientProfile.salary.toLocaleString()}/month</span>
                          <span>{recommendation.clientProfile.employment}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        <Brain className="h-3 w-3 mr-1" />
                        {recommendation.confidence}% confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* AI Reasoning */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                        <Lightbulb className="h-4 w-4" />
                        AI Analysis:
                      </h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        {recommendation.aiReasoning.map((reason, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Product Recommendations */}
                    <div className="space-y-4">
                      <h4 className="font-semibold">Recommended Products:</h4>
                      {recommendation.recommendedProducts.map((product, index) => (
                        <div
                          key={index}
                          className={`p-4 border rounded-lg ${index === 0 ? "border-green-300 bg-green-50" : ""}`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h5 className="font-semibold flex items-center gap-2">
                                {product.bank} - {product.product}
                                {index === 0 && (
                                  <Badge className="bg-green-100 text-green-800 text-xs">Best Match</Badge>
                                )}
                              </h5>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{product.interestRate}% interest</span>
                                <span>{product.loanToValue}% LTV</span>
                                <span>AED {product.monthlyPayment.toLocaleString()}/month</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className={`text-lg font-bold ${getConfidenceColor(product.approvalProbability)}`}>
                                {product.approvalProbability}%
                              </div>
                              <div className="text-xs text-muted-foreground">Approval Probability</div>
                            </div>
                          </div>

                          <div className="grid gap-4 md:grid-cols-3 text-sm">
                            <div>
                              <h6 className="font-medium mb-1">Features:</h6>
                              <ul className="space-y-1">
                                {product.features.map((feature, idx) => (
                                  <li key={idx} className="text-muted-foreground">
                                    • {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h6 className="font-medium mb-1 text-green-700">Pros:</h6>
                              <ul className="space-y-1">
                                {product.pros.map((pro, idx) => (
                                  <li key={idx} className="text-green-600">
                                    + {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h6 className="font-medium mb-1 text-red-700">Cons:</h6>
                              <ul className="space-y-1">
                                {product.cons.map((con, idx) => (
                                  <li key={idx} className="text-red-600">
                                    - {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-3 pt-3 border-t">
                            <div className="text-sm">
                              <span className="text-muted-foreground">Total Cost: </span>
                              <span className="font-semibold">AED {product.totalCost.toLocaleString()}</span>
                              {product.savings > 0 && (
                                <span className="text-green-600 ml-2">
                                  (Save AED {product.savings.toLocaleString()})
                                </span>
                              )}
                            </div>
                            <Button
                              size="sm"
                              variant={index === 0 ? "default" : "outline"}
                              className={index === 0 ? "" : "bg-transparent"}
                            >
                              {index === 0 ? "Select Best Option" : "Consider Alternative"}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Next Best Action */}
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Next Best Action:
                      </h4>
                      <p className="text-green-700 font-medium">{recommendation.nextBestAction}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1">Generate Proposal</Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Schedule Consultation
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Send Comparison
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="next-actions" className="space-y-4">
            <div className="space-y-4">
              {nextBestActions.map((action, index) => (
                <Card key={index} className="border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{action.client}</CardTitle>
                        <p className="text-sm text-muted-foreground">Current Stage: {action.currentStage}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className={getPriorityColor(action.priority)}>
                          {action.priority} priority
                        </Badge>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          {action.confidence}% confidence
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Recommended Action:
                      </h4>
                      <p className="text-blue-700 font-medium mb-2">{action.action}</p>
                      <div className="grid gap-2 md:grid-cols-2 text-sm text-blue-600">
                        <div>
                          <span className="font-medium">Timeline: </span>
                          {action.timeline}
                        </div>
                        <div>
                          <span className="font-medium">Expected Outcome: </span>
                          {action.expectedOutcome}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium mb-2">AI Reasoning:</h5>
                      <p className="text-sm text-muted-foreground">{action.reasoning}</p>
                    </div>

                    <div>
                      <h5 className="font-medium mb-2">Alternative Actions:</h5>
                      <div className="flex flex-wrap gap-2">
                        {action.alternativeActions.map((altAction, idx) => (
                          <Badge key={idx} variant="outline" className="bg-gray-50">
                            {altAction}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        Execute Action
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Schedule Later
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Choose Alternative
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="matching-criteria" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {smartMatching.map((criteria, index) => (
                <Card key={index} className="border">
                  <CardHeader>
                    <CardTitle className="text-lg">{criteria.criteria}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">{criteria.matchedProducts}</div>
                        <div className="text-sm text-muted-foreground">Products</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">{criteria.successRate}</div>
                        <div className="text-sm text-muted-foreground">Success Rate</div>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium mb-1">Top Recommendation:</h5>
                      <p className="text-sm font-semibold text-blue-700">{criteria.topRecommendation}</p>
                      <p className="text-sm text-muted-foreground">Average Rate: {criteria.averageRate}</p>
                    </div>

                    <div>
                      <h5 className="font-medium mb-2">Key Benefits:</h5>
                      <ul className="space-y-1">
                        {criteria.keyBenefits.map((benefit, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button size="sm" className="w-full">
                      View All Products
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border">
              <CardHeader>
                <CardTitle>AI Matching Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-3 text-center">
                    <div>
                      <div className="text-3xl font-bold text-blue-600">94.2%</div>
                      <div className="text-sm text-muted-foreground">Matching Accuracy</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-600">87.5%</div>
                      <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-purple-600">76%</div>
                      <div className="text-sm text-muted-foreground">Time Saved</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Product Matching Speed</span>
                      <div className="flex items-center gap-2">
                        <Progress value={95} className="w-20 h-2" />
                        <span className="text-sm font-medium">95%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Recommendation Relevance</span>
                      <div className="flex items-center gap-2">
                        <Progress value={92} className="w-20 h-2" />
                        <span className="text-sm font-medium">92%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Client Acceptance Rate</span>
                      <div className="flex items-center gap-2">
                        <Progress value={88} className="w-20 h-2" />
                        <span className="text-sm font-medium">88%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
