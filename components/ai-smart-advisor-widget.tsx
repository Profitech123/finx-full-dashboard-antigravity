"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, MessageSquare, Target, TrendingUp, Lightbulb, Send, Copy, ThumbsUp, ThumbsDown } from "lucide-react"

const smartRecommendations = [
  {
    id: 1,
    client: "Ahmed Al-Mansouri",
    type: "product-match",
    priority: "high",
    confidence: 94,
    title: "Perfect Product Match Found",
    description:
      "Based on client's UAE National status, AED 25,000 salary, and 15% down payment, ADCB's UAE National program offers the best terms.",
    recommendation: "ADCB UAE National Mortgage - 2.99% fixed for 3 years, up to 85% LTV",
    potentialSavings: "AED 45,000 over loan term",
    nextAction: "Schedule pre-approval consultation within 24 hours",
    reasoning: [
      "Client qualifies for UAE National preferential rates",
      "Salary meets minimum requirement with 67% buffer",
      "Property value aligns with ADCB's sweet spot",
      "Current market timing favors this product",
    ],
  },
  {
    id: 2,
    client: "Sarah Johnson",
    type: "risk-mitigation",
    priority: "medium",
    confidence: 87,
    title: "Application Risk Detected",
    description:
      "Client's debt-to-income ratio is approaching the 40% limit. Proactive action needed to strengthen application.",
    recommendation: "Suggest debt consolidation or co-applicant addition",
    potentialSavings: "Prevents potential rejection",
    nextAction: "Schedule financial restructuring consultation",
    reasoning: [
      "DTI currently at 38%, close to 40% limit",
      "Recent credit card increase detected",
      "Income stability confirmed but tight margins",
      "Early intervention can prevent rejection",
    ],
  },
  {
    id: 3,
    client: "Mohammed Hassan",
    type: "timing-optimization",
    priority: "low",
    confidence: 76,
    title: "Optimal Timing Opportunity",
    description: "Client's visa renewal and salary increase align perfectly with application timing for better terms.",
    recommendation: "Wait 2 weeks for salary increase, then apply with Emirates NBD",
    potentialSavings: "AED 23,000 over loan term",
    nextAction: "Set reminder for optimal application timing",
    reasoning: [
      "Salary increase effective next month (+15%)",
      "Visa renewal removes uncertainty",
      "Emirates NBD currently offering promotional rates",
      "Market conditions favor waiting strategy",
    ],
  },
]

const communicationTemplates = [
  {
    id: 1,
    type: "follow-up",
    title: "Document Request Follow-up",
    prompt: "Draft a polite follow-up email requesting missing bank statements",
    generated: `Dear Ahmed,

I hope this email finds you well. I wanted to follow up on your mortgage application and kindly request the outstanding documents to keep your application moving forward smoothly.

We're still waiting for:
• Last 3 months' bank statements
• Updated salary certificate

These documents are crucial for your pre-approval process. Once received, we can proceed with submitting your application to our preferred lenders.

Please let me know if you need any assistance or have questions about the required documents.

Best regards,
[Your Name]`,
    sentiment: "professional",
    tone: "polite",
  },
  {
    id: 2,
    type: "congratulations",
    title: "Pre-approval Congratulations",
    prompt: "Generate a congratulatory message for successful pre-approval",
    generated: `🎉 Congratulations Ahmed!

Great news! Your mortgage pre-approval has been successfully processed.

✅ Pre-approved amount: AED 850,000
✅ Interest rate: 2.99% (3-year fixed)
✅ Validity: 60 days

Next steps:
1. Property selection and valuation
2. Final documentation review
3. Bank submission for final approval

I'm here to guide you through each step. Let's schedule a call to discuss your property search strategy.

Best regards,
[Your Name]`,
    sentiment: "positive",
    tone: "celebratory",
  },
]

const sentimentAnalysis = [
  {
    client: "Ahmed Al-Mansouri",
    lastMessage: "I'm getting worried about the timeline. My property reservation expires next week.",
    sentiment: "anxious",
    confidence: 92,
    suggestedResponse: "Acknowledge concern, provide specific timeline, offer daily updates",
    urgency: "high",
  },
  {
    client: "Sarah Johnson",
    lastMessage: "Thank you for the detailed explanation. I feel much more confident now.",
    sentiment: "positive",
    confidence: 89,
    suggestedResponse: "Reinforce confidence, suggest next steps, maintain momentum",
    urgency: "low",
  },
  {
    client: "Mohammed Hassan",
    lastMessage: "I need to understand the Islamic banking options better.",
    sentiment: "curious",
    confidence: 85,
    suggestedResponse: "Provide educational content, schedule Sharia consultation",
    urgency: "medium",
  },
]

export function AISmartAdvisorWidget() {
  const [selectedRecommendation, setSelectedRecommendation] = useState<number | null>(null)
  const [communicationPrompt, setCommunicationPrompt] = useState("")
  const [generatedContent, setGeneratedContent] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateContent = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedContent(`Dear [Client Name],

I hope this message finds you well. Based on your recent inquiry about ${communicationPrompt.toLowerCase()}, I wanted to provide you with some helpful information.

[AI-generated content would appear here based on the specific prompt and client context]

Please don't hesitate to reach out if you have any questions or would like to schedule a consultation.

Best regards,
[Your Name]`)
      setIsGenerating(false)
    }, 2000)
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

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600"
      case "anxious":
        return "text-red-600"
      case "curious":
        return "text-blue-600"
      case "neutral":
        return "text-gray-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-blue-600" />
            AI Smart Advisor Toolkit
          </h2>
          <p className="text-muted-foreground">Intelligent recommendations and automated assistance</p>
        </div>
        <Badge className="bg-blue-100 text-blue-800">AI Powered</Badge>
      </div>

      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recommendations">Smart Recommendations</TabsTrigger>
          <TabsTrigger value="communications">AI Communications</TabsTrigger>
          <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
          <TabsTrigger value="insights">Predictive Insights</TabsTrigger>
        </TabsList>

        {/* Smart Recommendations Tab */}
        <TabsContent value="recommendations" className="space-y-6">
          <div className="grid gap-6">
            {smartRecommendations.map((rec) => (
              <Card key={rec.id} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Target className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{rec.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">Client: {rec.client}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className={getPriorityColor(rec.priority)}>
                        {rec.priority} priority
                      </Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {rec.confidence}% confidence
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{rec.description}</p>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">AI Recommendation:</h4>
                    <p className="text-blue-700">{rec.recommendation}</p>
                    {rec.potentialSavings && (
                      <p className="text-sm text-blue-600 mt-2">💰 Potential savings: {rec.potentialSavings}</p>
                    )}
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">Next Best Action:</h4>
                    <p className="text-green-700">{rec.nextAction}</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">AI Reasoning:</h4>
                    <ul className="space-y-1">
                      {rec.reasoning.map((reason, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Lightbulb className="h-3 w-3 text-yellow-500" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      Accept Recommendation
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Schedule Action
                    </Button>
                    <Button size="sm" variant="ghost">
                      <ThumbsUp className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <ThumbsDown className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* AI Communications Tab */}
        <TabsContent value="communications" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Communication Generator */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  AI Communication Generator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Describe what you need:</label>
                  <Textarea
                    placeholder="e.g., Draft a follow-up email for missing documents, Create a congratulatory message for loan approval..."
                    value={communicationPrompt}
                    onChange={(e) => setCommunicationPrompt(e.target.value)}
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleGenerateContent}
                  disabled={!communicationPrompt || isGenerating}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <Brain className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Generate Content
                    </>
                  )}
                </Button>

                {generatedContent && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Generated Content:</label>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Copy className="h-4 w-4 mr-1" />
                        Copy
                      </Button>
                    </div>
                    <Textarea
                      value={generatedContent}
                      onChange={(e) => setGeneratedContent(e.target.value)}
                      rows={8}
                      className="font-mono text-sm"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        Good
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <ThumbsDown className="h-4 w-4 mr-1" />
                        Needs Work
                      </Button>
                      <Button size="sm">Use Content</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pre-generated Templates */}
            <Card>
              <CardHeader>
                <CardTitle>AI-Generated Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {communicationTemplates.map((template) => (
                    <div key={template.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{template.title}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {template.sentiment}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {template.tone}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{template.prompt}</p>
                      <div className="bg-gray-50 p-3 rounded text-sm font-mono max-h-32 overflow-y-auto">
                        {template.generated}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Copy className="h-4 w-4 mr-1" />
                          Copy
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Edit
                        </Button>
                        <Button size="sm">Use Template</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Sentiment Analysis Tab */}
        <TabsContent value="sentiment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Client Sentiment Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sentimentAnalysis.map((analysis, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{analysis.client}</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={`${getSentimentColor(analysis.sentiment)} border-current`}>
                          {analysis.sentiment}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {analysis.confidence}% confidence
                        </Badge>
                        <Badge
                          variant="secondary"
                          className={
                            analysis.urgency === "high"
                              ? "bg-red-100 text-red-800"
                              : analysis.urgency === "medium"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }
                        >
                          {analysis.urgency} urgency
                        </Badge>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-3 rounded mb-3">
                      <p className="text-sm italic">"{analysis.lastMessage}"</p>
                    </div>

                    <div className="p-3 bg-blue-50 rounded border border-blue-200">
                      <h5 className="font-medium text-blue-800 mb-1">AI Suggested Response Strategy:</h5>
                      <p className="text-sm text-blue-700">{analysis.suggestedResponse}</p>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button size="sm">Generate Response</Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Schedule Call
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Mark as Handled
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Predictive Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Deal Success Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <h4 className="font-medium">Ahmed Al-Mansouri</h4>
                      <p className="text-sm text-muted-foreground">Villa - AED 850K</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">94%</div>
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <h4 className="font-medium">Sarah Johnson</h4>
                      <p className="text-sm text-muted-foreground">Apartment - AED 1.2M</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">88%</div>
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <h4 className="font-medium">Mohammed Hassan</h4>
                      <p className="text-sm text-muted-foreground">Townhouse - AED 750K</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">65%</div>
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Market Trend Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 border border-green-200 rounded">
                    <h4 className="font-medium text-green-800">Interest Rate Forecast</h4>
                    <p className="text-sm text-green-700">Rates expected to remain stable for next 3 months</p>
                    <div className="text-xs text-green-600 mt-1">Confidence: 87%</div>
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                    <h4 className="font-medium text-blue-800">Property Market</h4>
                    <p className="text-sm text-blue-700">Dubai property prices showing 2-3% growth trend</p>
                    <div className="text-xs text-blue-600 mt-1">Confidence: 82%</div>
                  </div>

                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <h4 className="font-medium text-yellow-800">Lender Appetite</h4>
                    <p className="text-sm text-yellow-700">Banks increasing focus on UAE nationals</p>
                    <div className="text-xs text-yellow-600 mt-1">Confidence: 91%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
