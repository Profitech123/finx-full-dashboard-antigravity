"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileText, CheckCircle, AlertTriangle, Eye, Download, Zap, Brain, Plus } from "lucide-react"

const documentTypes = [
  { name: "Emirates ID", required: true, aiSupported: true },
  { name: "Passport", required: true, aiSupported: true },
  { name: "Visa", required: true, aiSupported: true },
  { name: "Salary Certificate", required: true, aiSupported: true },
  { name: "Bank Statements", required: true, aiSupported: true },
  { name: "NOC from Employer", required: true, aiSupported: false },
  { name: "Property Documents", required: false, aiSupported: true },
  { name: "Insurance Documents", required: false, aiSupported: false },
]

const processedDocuments = [
  {
    id: 1,
    name: "Emirates_ID_Ahmed_AlMansouri.pdf",
    type: "Emirates ID",
    client: "Ahmed Al-Mansouri",
    uploadDate: "2024-01-15",
    status: "processed",
    aiAccuracy: 98.5,
    extractedData: {
      fullName: "Ahmed Mohammed Al-Mansouri",
      idNumber: "784-1985-1234567-8",
      nationality: "United Arab Emirates",
      dateOfBirth: "1985-03-15",
      expiryDate: "2029-03-15",
      issueDate: "2019-03-15",
    },
    validationResults: {
      nameMatch: true,
      expiryValid: true,
      formatValid: true,
      qualityGood: true,
    },
    alerts: [],
  },
  {
    id: 2,
    name: "Salary_Certificate_Ahmed.pdf",
    type: "Salary Certificate",
    client: "Ahmed Al-Mansouri",
    uploadDate: "2024-01-14",
    status: "processed",
    aiAccuracy: 96.2,
    extractedData: {
      employeeName: "Ahmed Mohammed Al-Mansouri",
      employerName: "Emirates NBD Bank",
      position: "Senior Manager",
      basicSalary: "25000",
      allowances: "5000",
      totalSalary: "30000",
      issueDate: "2024-01-10",
      currency: "AED",
    },
    validationResults: {
      nameMatch: true,
      salaryReasonable: true,
      formatValid: true,
      recentIssue: true,
    },
    alerts: [
      {
        type: "warning",
        message: "Salary certificate is 5 days old. Consider requesting updated version for submission.",
      },
    ],
  },
  {
    id: 3,
    name: "Bank_Statement_Dec2023.pdf",
    type: "Bank Statements",
    client: "Ahmed Al-Mansouri",
    uploadDate: "2024-01-13",
    status: "processed",
    aiAccuracy: 94.8,
    extractedData: {
      accountHolder: "Ahmed Mohammed Al-Mansouri",
      accountNumber: "****1234",
      bankName: "Emirates NBD",
      statementPeriod: "December 2023",
      openingBalance: "15420.50",
      closingBalance: "18750.30",
      averageBalance: "17085.40",
      salaryCredits: "30000.00",
    },
    validationResults: {
      nameMatch: true,
      salaryConsistent: true,
      sufficientBalance: true,
      noBouncedCheques: true,
    },
    alerts: [
      {
        type: "info",
        message: "Salary credit matches salary certificate. Good consistency detected.",
      },
    ],
  },
  {
    id: 4,
    name: "Passport_Sarah_Johnson.pdf",
    type: "Passport",
    client: "Sarah Johnson",
    uploadDate: "2024-01-12",
    status: "processed",
    aiAccuracy: 97.1,
    extractedData: {
      fullName: "Sarah Elizabeth Johnson",
      passportNumber: "123456789",
      nationality: "British",
      dateOfBirth: "1988-07-22",
      expiryDate: "2028-05-15",
      issueDate: "2018-05-15",
    },
    validationResults: {
      nameMatch: true,
      expiryValid: true,
      formatValid: true,
      qualityGood: true,
    },
    alerts: [
      {
        type: "warning",
        message: "Passport expires in 4 years. Ensure visa validity for loan term.",
      },
    ],
  },
]

const aiProcessingStats = {
  totalProcessed: 1247,
  accuracyRate: 96.8,
  timesSaved: 78.5,
  errorsDetected: 23,
  todayProcessed: 47,
}

const validationRules = [
  {
    rule: "Name Consistency Check",
    description: "Verifies name matches across all documents",
    enabled: true,
    accuracy: 98.2,
  },
  {
    rule: "Date Validation",
    description: "Checks document expiry dates and issue dates",
    enabled: true,
    accuracy: 99.1,
  },
  {
    rule: "Salary Consistency",
    description: "Cross-references salary certificate with bank statements",
    enabled: true,
    accuracy: 94.7,
  },
  {
    rule: "Document Quality Check",
    description: "Ensures documents are clear and readable",
    enabled: true,
    accuracy: 97.3,
  },
  {
    rule: "Format Validation",
    description: "Validates official document formats and stamps",
    enabled: true,
    accuracy: 95.8,
  },
]

export function IntelligentDocumentProcessor() {
  const [selectedDocument, setSelectedDocument] = useState<number | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files.length > 0) {
      setIsProcessing(true)
      setUploadProgress(0)

      // Simulate upload and processing
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsProcessing(false)
            return 100
          }
          return prev + 10
        })
      }, 200)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processed":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "error":
        return "bg-red-100 text-red-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case "error":
        return "border-red-200 bg-red-50 text-red-800"
      case "warning":
        return "border-yellow-200 bg-yellow-50 text-yellow-800"
      case "info":
        return "border-blue-200 bg-blue-50 text-blue-800"
      default:
        return "border-gray-200 bg-gray-50 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-blue-600" />
            Intelligent Document Processing
          </h2>
          <p className="text-muted-foreground">AI-powered document extraction and validation</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-800">{aiProcessingStats.accuracyRate}% Accuracy</Badge>
          <Badge className="bg-blue-100 text-blue-800">{aiProcessingStats.todayProcessed} Processed Today</Badge>
        </div>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="upload">Upload & Process</TabsTrigger>
          <TabsTrigger value="processed">Processed Documents</TabsTrigger>
          <TabsTrigger value="validation">Validation Rules</TabsTrigger>
          <TabsTrigger value="analytics">AI Analytics</TabsTrigger>
        </TabsList>

        {/* Upload & Process Tab */}
        <TabsContent value="upload" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Upload Area */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Document Upload
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Upload Documents</h3>
                  <p className="text-muted-foreground mb-4">Drag and drop files here, or click to select</p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button className="cursor-pointer">Select Files</Button>
                  </label>
                  <p className="text-xs text-muted-foreground mt-2">Supports PDF, JPG, PNG (Max 10MB per file)</p>
                </div>

                {isProcessing && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Processing...</span>
                      <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-2" />
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <Brain className="h-4 w-4 animate-pulse" />
                      AI is extracting and validating data...
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Document Checklist */}
            <Card>
              <CardHeader>
                <CardTitle>Document Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documentTypes.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${doc.required ? "bg-red-100" : "bg-gray-100"}`}>
                          {doc.required && <div className="w-2 h-2 bg-red-500 rounded-full mx-auto mt-1"></div>}
                        </div>
                        <span className="font-medium">{doc.name}</span>
                        {doc.aiSupported && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 text-xs">
                            <Brain className="h-3 w-3 mr-1" />
                            AI
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {doc.required && (
                          <Badge variant="secondary" className="bg-red-100 text-red-800 text-xs">
                            Required
                          </Badge>
                        )}
                        <CheckCircle className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-1">AI Processing Benefits:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Automatic data extraction (98.5% accuracy)</li>
                    <li>• Cross-document validation</li>
                    <li>• Expiry date monitoring</li>
                    <li>• Quality assessment</li>
                    <li>• Instant error detection</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Processed Documents Tab */}
        <TabsContent value="processed" className="space-y-6">
          <div className="grid gap-4">
            {processedDocuments.map((doc) => (
              <Card key={doc.id} className="border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{doc.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{doc.client}</span>
                          <span>•</span>
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>Uploaded {doc.uploadDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className={getStatusColor(doc.status)}>
                        {doc.status}
                      </Badge>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        <Brain className="h-3 w-3 mr-1" />
                        {doc.aiAccuracy}%
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Alerts */}
                  {doc.alerts.length > 0 && (
                    <div className="space-y-2">
                      {doc.alerts.map((alert, index) => (
                        <div key={index} className={`p-3 rounded-lg border ${getAlertColor(alert.type)}`}>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" />
                            <span className="text-sm font-medium">{alert.message}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Extracted Data */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h5 className="font-semibold mb-2">Extracted Data:</h5>
                      <div className="space-y-1 text-sm">
                        {Object.entries(doc.extractedData).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}:
                            </span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-2">Validation Results:</h5>
                      <div className="space-y-1">
                        {Object.entries(doc.validationResults).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}:
                            </span>
                            <div className="flex items-center gap-1">
                              {value ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="h-4 w-4 text-red-600" />
                              )}
                              <span className={value ? "text-green-600" : "text-red-600"}>
                                {value ? "Pass" : "Fail"}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Eye className="h-4 w-4 mr-1" />
                      View Document
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Download className="h-4 w-4 mr-1" />
                      Download Data
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Zap className="h-4 w-4 mr-1" />
                      Reprocess
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Validation Rules Tab */}
        <TabsContent value="validation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                AI Validation Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {validationRules.map((rule, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{rule.rule}</h4>
                      <p className="text-sm text-muted-foreground">{rule.description}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{rule.accuracy}%</div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Enabled</span>
                        <div
                          className={`w-10 h-6 rounded-full ${rule.enabled ? "bg-green-500" : "bg-gray-300"} relative`}
                        >
                          <div
                            className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${rule.enabled ? "translate-x-5" : "translate-x-1"}`}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Custom Validation Rules</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Create custom validation rules specific to UAE mortgage requirements
                </p>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Custom Rule
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Processing Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{aiProcessingStats.totalProcessed}</div>
                    <div className="text-sm text-muted-foreground">Total Documents Processed</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-600">{aiProcessingStats.accuracyRate}%</div>
                      <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600">{aiProcessingStats.timesSaved}%</div>
                      <div className="text-sm text-muted-foreground">Time Saved</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{aiProcessingStats.errorsDetected}</div>
                      <div className="text-sm text-muted-foreground">Errors Detected</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">{aiProcessingStats.todayProcessed}</div>
                      <div className="text-sm text-muted-foreground">Today's Count</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Document Type Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Emirates ID</span>
                    <div className="flex items-center gap-2">
                      <Progress value={98.5} className="w-20 h-2" />
                      <span className="text-sm font-medium">98.5%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Salary Certificate</span>
                    <div className="flex items-center gap-2">
                      <Progress value={96.2} className="w-20 h-2" />
                      <span className="text-sm font-medium">96.2%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Bank Statements</span>
                    <div className="flex items-center gap-2">
                      <Progress value={94.8} className="w-20 h-2" />
                      <span className="text-sm font-medium">94.8%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Passport</span>
                    <div className="flex items-center gap-2">
                      <Progress value={97.1} className="w-20 h-2" />
                      <span className="text-sm font-medium">97.1%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Visa Documents</span>
                    <div className="flex items-center gap-2">
                      <Progress value={95.3} className="w-20 h-2" />
                      <span className="text-sm font-medium">95.3%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>AI Learning Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2">Recent Improvements</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Emirates ID processing accuracy improved by 2.3%</li>
                    <li>• New validation rule for salary consistency added</li>
                    <li>• Enhanced OCR for handwritten signatures</li>
                    <li>• Improved Arabic text recognition</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">Training Data</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm text-blue-700">
                    <div>
                      <span>Documents Trained On:</span>
                      <span className="font-medium ml-2">15,247</span>
                    </div>
                    <div>
                      <span>Validation Samples:</span>
                      <span className="font-medium ml-2">3,891</span>
                    </div>
                    <div>
                      <span>Model Version:</span>
                      <span className="font-medium ml-2">v2.3.1</span>
                    </div>
                    <div>
                      <span>Last Updated:</span>
                      <span className="font-medium ml-2">2 days ago</span>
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
