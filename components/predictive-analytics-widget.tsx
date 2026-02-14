"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Target, Brain, AlertTriangle, CheckCircle, Clock } from "lucide-react"

const leadScoring = [
  {
    id: 1,
    name: "Ahmed Al-Mansouri",
    source: "Bayut",
    conversionProbability: 94,
    factors: {
      demographics: 95,
      engagement: 92,
      financial: 96,
      timing: 89,
      source: 88,
    },
    keyIndicators: [
      { factor: "UAE National", impact: "positive", weight: "high" },
      { factor: "High salary (AED 30K)", impact: "positive", weight: "high" },
      { factor: "Quick response time", impact: "positive", weight: "medium" },
      { factor: "Property budget realistic", impact: "positive", weight: "high" },
      { factor: "Previous mortgage experience", impact: "positive", weight: "medium" },
    ],
    recommendation: "High priority - Schedule immediate consultation",
    confidence: 94,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    source: "Facebook Lead Ads",
    conversionProbability: 78,
    factors: {
      demographics: 82,
      engagement: 75,
      financial: 85,
      timing: 70,
      source: 65,
    },
    keyIndicators: [
      { factor: "Western expat", impact: "positive", weight: "medium" },
      { factor: "Good salary (AED 22K)", impact: "positive", weight: "medium" },
      { factor: "Delayed responses", impact: "negative", weight: "low" },
      { factor: "Islamic banking interest", impact: "positive", weight: "medium" },
      { factor: "First-time buyer", impact: "neutral", weight: "low" },
    ],
    recommendation: "Medium priority - Follow up within 48 hours",
    confidence: 78,
  },
  {
    id: 3,
    name: "Mohammed Hassan",
    source: "Property Finder",
    conversionProbability: 56,
    factors: {
      demographics: 65,
      engagement: 45,
      financial: 60,
      timing: 50,
      source: 70,
    },
    keyIndicators: [
      { factor: "Self-employed", impact: "negative", weight: "high" },
      { factor: "Variable income", impact: "negative", weight: "medium" },
      { factor: "Low engagement", impact: "negative", weight: "medium" },
      { factor: "Urgent timeline", impact: "positive", weight: "low" },
      { factor: "Referral potential", impact: "positive", weight: "low" },
    ],
    recommendation: "Low priority - Nurture with automated sequence",
    confidence: 56,
  },
]

const dealHealthScores = [
  {
    id: 1,
    client: "Ahmed Al-Mansouri",
    property: "Villa - Dubai Hills",
    loanAmount: "AED 850,000",
    healthScore: 92,
    stage: "Documentation",
    riskFactors: [],
    positiveFactors: [
      "All documents submitted on time",
      "Strong financial profile",
      "Pre-approval obtained",
      "Property valuation completed",
    ],
    nextMilestone: "Bank submission",
    estimatedCompletion: "7 days",
    confidence: 92,
  },
  {
    id: 2,
    client: "Sarah Johnson",
    property: "Apartment - Dubai Marina",
    loanAmount: "AED 1,200,000",
    healthScore: 75,
    stage: "Bank Review",
    riskFactors: ["Salary certificate approaching expiry", "Bank processing delays"],
    positiveFactors: ["Strong credit history", "Stable employment", "Good debt-to-income ratio"],
    nextMilestone: "Final approval",
    estimatedCompletion: "12 days",
    confidence: 75,
  },
  {
    id: 3,
    client: "Mohammed Hassan",
    property: "Townhouse - Arabian Ranches",
    loanAmount: "AED 750,000",
    healthScore: 45,
    stage: "Pre-approval",
    riskFactors: [
      "Missing bank statements",
      "Self-employment documentation incomplete",
      "Property reservation expiring soon",
    ],
    positiveFactors: ["Good down payment", "Property in good location"],
    nextMilestone: "Document completion",
    estimatedCompletion: "Delayed",
    confidence: 45,
  },
]

const marketPredictions = [
  {
    metric: "Interest Rates",
    current: "4.25%",
    predicted: "4.15%",
    timeframe: "Next 3 months",
    confidence: 87,
    trend: "down",
    impact: "Positive for new applications",
  },
  {
    metric: "Property Prices",
    current: "AED 1,250/sqft",
    predicted: "AED 1,285/sqft",
    timeframe: "Next 6 months",
    confidence: 82,
    trend: "up",
    impact: "Buyers should act quickly",
  },
  {
    metric: "Loan Approval Rates",
    current: "78%",
    predicted: "82%",
    timeframe: "Next quarter",
    confidence: 91,
    trend: "up",
    impact: "Better approval chances",
  },
  {
    metric: "Processing Times",
    current: "18 days",
    predicted: "15 days",
    timeframe: "Next 2 months",
    confidence: 76,
    trend: "down",
    impact: "Faster completions expected",
  },
]

export function PredictiveAnalyticsWidget() {
  const [selectedLead, setSelectedLead] = useState<number | null>(null)
  const [selectedDeal, setSelectedDeal] = useState<number | null>(null)

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-blue-600"
    if (score >= 40) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-100"
    if (score >= 60) return "bg-blue-100"
    if (score >= 40) return "bg-yellow-100"
    return "bg-red-100"
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "positive":
        return "text-green-600"
      case "negative":
        return "text-red-600"
      case "neutral":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? "↗️" : trend === "down" ? "↘️" : "➡️"
  }

  return (
    <Card className="bg-white shadow-sm border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Predictive Analytics & Scoring
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="lead-scoring" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="lead-scoring">Lead Scoring</TabsTrigger>
            <TabsTrigger value="deal-health">Deal Health</TabsTrigger>
            <TabsTrigger value="market-trends">Market Predictions</TabsTrigger>
          </TabsList>

          <TabsContent value="lead-scoring" className="space-y-4">
            <div className="space-y-4">
              {leadScoring.map((lead) => (
                <Card key={lead.id} className="border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${getScoreBgColor(lead.conversionProbability)}`}
                        >
                          <span className={`text-lg font-bold ${getScoreColor(lead.conversionProbability)}`}>
                            {lead.conversionProbability}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{lead.name}</h4>
                          <p className="text-sm text-muted-foreground">Source: {lead.source}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        {lead.confidence}% confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Scoring Factors */}
                    <div>
                      <h5 className="font-medium mb-2">Scoring Factors:</h5>
                      <div className="grid grid-cols-5 gap-2 text-sm">
                        {Object.entries(lead.factors).map(([factor, score]) => (
                          <div key={factor} className="text-center">
                            <div className={`text-lg font-bold ${getScoreColor(score as number)}`}>{score}</div>
                            <div className="text-xs text-muted-foreground capitalize">{factor}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Indicators */}
                    <div>
                      <h5 className="font-medium mb-2">Key Indicators:</h5>
                      <div className="space-y-1">
                        {lead.keyIndicators.map((indicator, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span>{indicator.factor}</span>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant="outline"
                                className={`text-xs ${
                                  indicator.weight === "high"
                                    ? "border-red-200 text-red-700"
                                    : indicator.weight === "medium"
                                      ? "border-yellow-200 text-yellow-700"
                                      : "border-gray-200 text-gray-700"
                                }`}
                              >
                                {indicator.weight}
                              </Badge>
                              <span className={`font-medium ${getImpactColor(indicator.impact)}`}>
                                {indicator.impact === "positive" ? "+" : indicator.impact === "negative" ? "-" : "="}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Recommendation */}
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-blue-800 mb-1">AI Recommendation:</h5>
                      <p className="text-sm text-blue-700">{lead.recommendation}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        Accept Recommendation
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Schedule Follow-up
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="deal-health" className="space-y-4">
            <div className="space-y-4">
              {dealHealthScores.map((deal) => (
                <Card key={deal.id} className="border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${getScoreBgColor(deal.healthScore)}`}
                        >
                          <span className={`text-lg font-bold ${getScoreColor(deal.healthScore)}`}>
                            {deal.healthScore}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{deal.client}</h4>
                          <p className="text-sm text-muted-foreground">{deal.property}</p>
                          <p className="text-sm font-medium">{deal.loanAmount}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="mb-1">
                          {deal.stage}
                        </Badge>
                        <div className="text-sm text-muted-foreground">{deal.confidence}% confidence</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Risk Factors */}
                    {deal.riskFactors.length > 0 && (
                      <div>
                        <h5 className="font-medium mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          Risk Factors:
                        </h5>
                        <ul className="space-y-1">
                          {deal.riskFactors.map((risk, index) => (
                            <li key={index} className="text-sm text-red-600 flex items-center gap-2">
                              <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                              {risk}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Positive Factors */}
                    <div>
                      <h5 className="font-medium mb-2 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Positive Factors:
                      </h5>
                      <ul className="space-y-1">
                        {deal.positiveFactors.map((factor, index) => (
                          <li key={index} className="text-sm text-green-600 flex items-center gap-2">
                            <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Next Milestone */}
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-medium flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            Next Milestone:
                          </h5>
                          <p className="text-sm text-muted-foreground">{deal.nextMilestone}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm">
                            <Clock className="h-4 w-4" />
                            {deal.estimatedCompletion}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Update Status
                      </Button>
                      {deal.healthScore < 60 && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 bg-transparent text-red-600 border-red-200"
                        >
                          Intervention Required
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="market-trends" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {marketPredictions.map((prediction, index) => (
                <Card key={index} className="border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{prediction.metric}</CardTitle>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getTrendIcon(prediction.trend)}</span>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          {prediction.confidence}% confidence
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Current</div>
                        <div className="text-xl font-bold">{prediction.current}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Predicted</div>
                        <div
                          className={`text-xl font-bold ${
                            prediction.trend === "up"
                              ? "text-green-600"
                              : prediction.trend === "down"
                                ? "text-red-600"
                                : "text-gray-600"
                          }`}
                        >
                          {prediction.predicted}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-muted-foreground">Timeframe</div>
                      <div className="font-medium">{prediction.timeframe}</div>
                    </div>

                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-blue-800 mb-1">Market Impact:</h5>
                      <p className="text-sm text-blue-700">{prediction.impact}</p>
                    </div>

                    <Progress value={prediction.confidence} className="h-2" />
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border">
              <CardHeader>
                <CardTitle>AI Market Analysis Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">Favorable Conditions</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Interest rates expected to decrease slightly</li>
                      <li>• Loan approval rates improving</li>
                      <li>• Processing times getting faster</li>
                      <li>• Strong demand for UAE properties</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-2">Market Opportunities</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Property prices rising - buyers should act quickly</li>
                      <li>• Banks becoming more competitive with rates</li>
                      <li>• New government initiatives supporting homebuyers</li>
                      <li>• Increased foreign investment in UAE real estate</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">Strategic Recommendations</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Focus on UAE national clients for best conversion</li>
                      <li>• Promote fixed-rate products before rates change</li>
                      <li>• Expedite applications to benefit from current conditions</li>
                      <li>• Target Dubai and Abu Dhabi markets for highest demand</li>
                    </ul>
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
