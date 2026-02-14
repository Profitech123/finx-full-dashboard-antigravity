"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Phone,
  Mail,
  MessageCircle,
  Lightbulb,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileText,
  CreditCard,
  Building,
  User,
  Send,
} from "lucide-react"
import { DealHealthGauge } from "@/components/deal-health-gauge"
import { DealStatusTracker } from "@/components/deal-status-tracker"
import { ProductMatcher } from "@/components/product-matcher"

const clientData = {
  name: "Ahmed Al-Mansouri",
  email: "ahmed.almansouri@email.com",
  phone: "+971 50 123 4567",
  dealHealth: 85,
  currentStage: "Docs Collected",
  financials: {
    monthlySalary: 28000,
    debtToBurdenRatio: 35,
    aecbScore: 750,
  },
}

const documents = [
  {
    id: 1,
    name: "Emirates ID",
    status: "verified",
    icon: User,
    details: "Expiry: 12/2026",
    aiExtracted: true,
  },
  {
    id: 2,
    name: "Salary Certificate",
    status: "verified",
    icon: FileText,
    details: "Salary: AED 28,000",
    aiExtracted: true,
  },
  {
    id: 3,
    name: "Bank Statement (3 Mos)",
    status: "needs-review",
    icon: CreditCard,
    details: "AI Alert: Stated salary does not fully match deposits. Please review.",
    aiExtracted: true,
    alert: true,
  },
  {
    id: 4,
    name: "Title Deed",
    status: "pending",
    icon: Building,
    details: "Awaiting Upload",
    aiExtracted: false,
  },
]

const communicationHistory = [
  {
    id: 1,
    type: "email",
    message: "Thank you for submitting your documents. We're reviewing them now...",
    time: "2 hours ago",
    icon: Mail,
  },
  {
    id: 2,
    type: "whatsapp",
    message: "Hi Ahmed! Just a quick update on your mortgage application...",
    time: "1 day ago",
    icon: MessageCircle,
  },
  {
    id: 3,
    type: "email",
    message: "Welcome to our mortgage advisory service. Here's what happens next...",
    time: "3 days ago",
    icon: Mail,
  },
]

export default function ClientDealView() {
  const [showProducts, setShowProducts] = useState(false)
  const [aiPrompt, setAiPrompt] = useState("")
  const [generatedMessage, setGeneratedMessage] = useState("")
  const [activeTab, setActiveTab] = useState("overview")

  const handleGenerateMessage = () => {
    // Simulate AI message generation
    setGeneratedMessage(`Dear Ahmed,

I hope this email finds you well. Regarding your mortgage application, I wanted to follow up on the title deed document that we're still waiting for.

As discussed, this is one of the final documents needed to complete your application package. Once we receive this, we'll be able to proceed with submitting your application to Dubai Islamic Bank, which shows a 92% approval probability for your profile.

Please let me know if you need any assistance with obtaining this document or if you have any questions.

Best regards,
[Your Name]`)
  }

  const getDocumentIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
      case "needs-review":
        return <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600" />
      case "pending":
        return <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
      default:
        return <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
    }
  }

  const getDocumentBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-xs">Verified</Badge>
      case "needs-review":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 text-xs">Needs Review</Badge>
      case "pending":
        return (
          <Badge variant="secondary" className="text-xs">
            Awaiting Upload
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary" className="text-xs">
            Unknown
          </Badge>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 truncate">{clientData.name}</h1>
            <p className="text-sm text-gray-500">Deal Health: {clientData.dealHealth}% Excellent</p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="p-2 bg-transparent">
              <Phone className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="outline" className="p-2 bg-transparent">
              <MessageCircle className="h-4 w-4 text-green-600" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className="lg:hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white border-b rounded-none h-12">
            <TabsTrigger value="overview" className="text-xs">
              Overview
            </TabsTrigger>
            <TabsTrigger value="documents" className="text-xs">
              Documents
            </TabsTrigger>
            <TabsTrigger value="tools" className="text-xs">
              AI Tools
            </TabsTrigger>
          </TabsList>

          {/* Mobile Overview Tab */}
          <TabsContent value="overview" className="p-4 space-y-4 mt-0">
            {/* Client Information Card */}
            <Card>
              <CardContent className="p-4">
                <h2 className="text-xl font-bold text-gray-900 mb-3">{clientData.name}</h2>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm truncate">{clientData.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{clientData.phone}</span>
                    <MessageCircle className="h-4 w-4 text-green-600 ml-1" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Deal Health */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Deal Health</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <DealHealthGauge value={clientData.dealHealth} />
              </CardContent>
            </Card>

            {/* Deal Status */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Deal Status</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <DealStatusTracker currentStage={clientData.currentStage} />
              </CardContent>
            </Card>

            {/* Key Financials */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Key Financials</CardTitle>
                <p className="text-xs text-gray-500">Extracted by AI</p>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Monthly Salary:</span>
                  <span className="font-semibold text-sm">
                    AED {clientData.financials.monthlySalary.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">DBR:</span>
                  <span className="font-semibold text-sm">{clientData.financials.debtToBurdenRatio}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">AECB Score:</span>
                  <span className="font-semibold text-sm">{clientData.financials.aecbScore}</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mobile Documents Tab */}
          <TabsContent value="documents" className="p-4 space-y-4 mt-0">
            {/* AI Next Best Action */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-blue-600" />
                  AI Next Best Action
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-blue-800 mb-3 text-sm">
                  <strong>AI Suggests:</strong> Client's documents are complete. The top match is with Dubai Islamic
                  Bank. Generate the application.
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-sm">Prepare DIB Application</Button>
              </CardContent>
            </Card>

            {/* Document Management */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Document Management</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="space-y-3">
                  {documents.map((doc) => (
                    <div key={doc.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="flex-shrink-0 mt-0.5">{getDocumentIcon(doc.status)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <doc.icon className="h-3 w-3 text-gray-500 flex-shrink-0" />
                          <span className="font-medium text-sm">{doc.name}</span>
                          {getDocumentBadge(doc.status)}
                        </div>
                        <p className={`text-xs ${doc.alert ? "text-orange-600" : "text-gray-600"} leading-relaxed`}>
                          {doc.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent text-sm">
                  Request Documents via Email/WhatsApp
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mobile AI Tools Tab */}
          <TabsContent value="tools" className="p-4 space-y-4 mt-0">
            {/* AI Product Matcher */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">AI Product Matcher</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <Button onClick={() => setShowProducts(!showProducts)} className="w-full mb-4 text-sm">
                  Find Top 3 Products
                </Button>
                {showProducts && <ProductMatcher />}
              </CardContent>
            </Card>

            {/* Communications Assistant */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">Communications Assistant</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-4">
                <div className="space-y-2">
                  <Textarea
                    placeholder="Prompt the AI to write a message... (e.g., 'Draft a follow-up email asking for the title deed')"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={3}
                    className="text-sm"
                  />
                  <Button onClick={handleGenerateMessage} disabled={!aiPrompt} className="w-full text-sm">
                    <Send className="h-4 w-4 mr-2" />
                    Generate Draft
                  </Button>
                </div>

                {generatedMessage && (
                  <div className="p-3 bg-gray-50 rounded-lg border">
                    <h4 className="font-medium mb-2 text-sm">Generated Message:</h4>
                    <div className="text-xs text-gray-700 whitespace-pre-line leading-relaxed">{generatedMessage}</div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="text-xs">
                        Use Message
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent text-xs">
                        Edit
                      </Button>
                    </div>
                  </div>
                )}

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3 text-sm">Recent Communications</h4>
                  <div className="space-y-2">
                    {communicationHistory.map((comm) => (
                      <div key={comm.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                        <comm.icon className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-700 line-clamp-2 leading-relaxed">{comm.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{comm.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Client & Deal Summary */}
            <div className="space-y-6">
              {/* Client Information */}
              <Card>
                <CardContent className="p-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">{clientData.name}</h1>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-600">
                      <Mail className="h-4 w-4" />
                      <span className="text-sm">{clientData.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <Phone className="h-4 w-4" />
                      <span className="text-sm">{clientData.phone}</span>
                      <MessageCircle className="h-4 w-4 text-green-600 ml-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Deal Health */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Deal Health</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <DealHealthGauge value={clientData.dealHealth} />
                </CardContent>
              </Card>

              {/* Deal Status Tracker */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Deal Status</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <DealStatusTracker currentStage={clientData.currentStage} />
                </CardContent>
              </Card>

              {/* Key Financials */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Key Financials</CardTitle>
                  <p className="text-sm text-gray-500">Extracted by AI</p>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Monthly Salary:</span>
                    <span className="font-semibold">AED {clientData.financials.monthlySalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Debt-to-Burden Ratio (DBR):</span>
                    <span className="font-semibold">{clientData.financials.debtToBurdenRatio}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">AECB Credit Score:</span>
                    <span className="font-semibold">{clientData.financials.aecbScore}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center Column: Action Center & Document Management */}
            <div className="space-y-6">
              {/* AI Next Best Action */}
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    AI Next Best Action
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-blue-800 mb-4">
                    <strong>AI Suggests:</strong> Client's documents are complete. The top match is with Dubai Islamic
                    Bank. Generate the application.
                  </p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Prepare DIB Application</Button>
                </CardContent>
              </Card>

              {/* Document Management */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Document Management</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-start gap-4 p-4 border rounded-lg">
                        <div className="flex-shrink-0 mt-1">{getDocumentIcon(doc.status)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <doc.icon className="h-4 w-4 text-gray-500" />
                            <span className="font-medium">{doc.name}</span>
                            {getDocumentBadge(doc.status)}
                          </div>
                          <p className={`text-sm ${doc.alert ? "text-orange-600" : "text-gray-600"}`}>{doc.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    Request Documents via Email/WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: AI Tools & Communication */}
            <div className="space-y-6">
              {/* AI Product Matcher */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">AI Product Matcher</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Button onClick={() => setShowProducts(!showProducts)} className="w-full mb-4">
                    Find Top 3 Products
                  </Button>
                  {showProducts && <ProductMatcher />}
                </CardContent>
              </Card>

              {/* Communications Assistant */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Communications Assistant</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Textarea
                      placeholder="Prompt the AI to write a message... (e.g., 'Draft a follow-up email asking for the title deed')"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      rows={3}
                    />
                    <Button onClick={handleGenerateMessage} disabled={!aiPrompt} className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Generate Draft
                    </Button>
                  </div>

                  {generatedMessage && (
                    <div className="p-4 bg-gray-50 rounded-lg border">
                      <h4 className="font-medium mb-2">Generated Message:</h4>
                      <div className="text-sm text-gray-700 whitespace-pre-line">{generatedMessage}</div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm">Use Message</Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Edit
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Recent Communications</h4>
                    <div className="space-y-3">
                      {communicationHistory.map((comm) => (
                        <div key={comm.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <comm.icon className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-700 line-clamp-2">{comm.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{comm.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
