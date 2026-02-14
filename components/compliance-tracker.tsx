"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, AlertTriangle, CheckCircle, Clock, FileText, Building } from "lucide-react"

const complianceChecks = [
  {
    id: 1,
    category: "UAE Central Bank Regulations",
    checks: [
      {
        name: "Debt-to-Income Ratio Compliance",
        status: "compliant",
        description: "Maximum 50% DTI for UAE nationals, 40% for expats",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "Loan-to-Value Ratio Limits",
        status: "compliant",
        description: "Maximum 85% LTV for UAE nationals, 75% for expats",
        lastCheck: "2024-01-15",
        violations: 2,
        totalChecked: 89,
      },
      {
        name: "Minimum Income Requirements",
        status: "compliant",
        description: "AED 15,000 for UAE nationals, AED 20,000 for expats",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "Property Valuation Standards",
        status: "warning",
        description: "Independent valuation required for all properties",
        lastCheck: "2024-01-14",
        violations: 1,
        totalChecked: 89,
      },
    ],
  },
  {
    id: 2,
    category: "Anti-Money Laundering (AML)",
    checks: [
      {
        name: "Customer Due Diligence (CDD)",
        status: "compliant",
        description: "Enhanced due diligence for high-risk customers",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "Source of Funds Verification",
        status: "compliant",
        description: "Documentation of legitimate income sources",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "Suspicious Activity Monitoring",
        status: "compliant",
        description: "Automated monitoring for unusual transactions",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "PEP Screening",
        status: "compliant",
        description: "Politically Exposed Person screening",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
    ],
  },
  {
    id: 3,
    category: "Data Protection & Privacy",
    checks: [
      {
        name: "UAE Data Protection Law",
        status: "compliant",
        description: "Personal data processing compliance",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "Client Consent Management",
        status: "compliant",
        description: "Explicit consent for data processing",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
      {
        name: "Data Retention Policies",
        status: "warning",
        description: "7-year retention for financial records",
        lastCheck: "2024-01-13",
        violations: 3,
        totalChecked: 89,
      },
      {
        name: "Cross-Border Data Transfer",
        status: "compliant",
        description: "Compliance with international data transfer rules",
        lastCheck: "2024-01-15",
        violations: 0,
        totalChecked: 89,
      },
    ],
  },
]

const auditTrail = [
  {
    id: 1,
    timestamp: "2024-01-15 14:30:25",
    user: "Sarah Ahmed",
    action: "Document Upload",
    details: "Emirates ID uploaded for Ahmed Al-Mansouri",
    category: "Document Management",
    riskLevel: "low",
    ipAddress: "192.168.1.100",
  },
  {
    id: 2,
    timestamp: "2024-01-15 14:25:12",
    user: "Mohammed Ali",
    action: "Credit Report Request",
    details: "AECB report requested for Sarah Johnson",
    category: "Credit Assessment",
    riskLevel: "medium",
    ipAddress: "192.168.1.101",
  },
  {
    id: 3,
    timestamp: "2024-01-15 14:20:45",
    user: "Fatima Hassan",
    action: "Loan Application Submission",
    details: "Application submitted to Emirates NBD for Mohammed Hassan",
    category: "Application Processing",
    riskLevel: "high",
    ipAddress: "192.168.1.102",
  },
  {
    id: 4,
    timestamp: "2024-01-15 14:15:33",
    user: "Ahmed Khalil",
    action: "Client Data Update",
    details: "Salary information updated for Aisha Al-Zahra",
    category: "Data Management",
    riskLevel: "medium",
    ipAddress: "192.168.1.103",
  },
  {
    id: 5,
    timestamp: "2024-01-15 14:10:18",
    user: "System",
    action: "Automated Compliance Check",
    details: "DTI ratio validation completed for 15 applications",
    category: "Compliance",
    riskLevel: "low",
    ipAddress: "System",
  },
]

const complianceMetrics = {
  overallScore: 94.2,
  totalChecks: 267,
  passedChecks: 251,
  warningChecks: 14,
  failedChecks: 2,
  lastAudit: "2024-01-10",
  nextAudit: "2024-04-10",
}

export function ComplianceTracker() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "compliant":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "non-compliant":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "compliant":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "non-compliant":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "high":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" />
            Compliance Management & Audit Trail
          </h2>
          <p className="text-muted-foreground">UAE regulatory compliance monitoring and audit tracking</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-800">{complianceMetrics.overallScore}% Compliant</Badge>
          <Badge variant="outline">Last Audit: {complianceMetrics.lastAudit}</Badge>
        </div>
      </div>

      <Tabs defaultValue="compliance" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="compliance">Compliance Checks</TabsTrigger>
          <TabsTrigger value="audit-trail">Audit Trail</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Compliance Checks Tab */}
        <TabsContent value="compliance" className="space-y-6">
          <div className="space-y-6">
            {complianceChecks.map((category) => (
              <Card key={category.id} className="border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.checks.map((check, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(check.status)}
                          <div>
                            <h4 className="font-semibold">{check.name}</h4>
                            <p className="text-sm text-muted-foreground">{check.description}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                              <span>Last Check: {check.lastCheck}</span>
                              <span>Checked: {check.totalChecked} applications</span>
                              {check.violations > 0 && (
                                <span className="text-red-600">Violations: {check.violations}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary" className={getStatusColor(check.status)}>
                            {check.status}
                          </Badge>
                          <div className="mt-2">
                            <Progress
                              value={((check.totalChecked - check.violations) / check.totalChecked) * 100}
                              className="w-20 h-2"
                            />
                            <div className="text-xs text-muted-foreground mt-1">
                              {Math.round(((check.totalChecked - check.violations) / check.totalChecked) * 100)}% Pass
                              Rate
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Audit Trail Tab */}
        <TabsContent value="audit-trail" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                System Audit Trail
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditTrail.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{entry.action}</h4>
                          <Badge variant="outline" className="text-xs">
                            {entry.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{entry.details}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                          <span>User: {entry.user}</span>
                          <span>IP: {entry.ipAddress}</span>
                          <span className={getRiskColor(entry.riskLevel)}>Risk: {entry.riskLevel}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">{entry.timestamp}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-center">
                <Button variant="outline" className="bg-transparent">
                  Load More Entries
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Metrics Tab */}
        <TabsContent value="metrics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Compliance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600">{complianceMetrics.overallScore}%</div>
                    <div className="text-sm text-muted-foreground">Overall Compliance Score</div>
                    <Progress value={complianceMetrics.overallScore} className="mt-2 h-2" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-600">{complianceMetrics.passedChecks}</div>
                      <div className="text-sm text-muted-foreground">Passed</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-600">{complianceMetrics.warningChecks}</div>
                      <div className="text-sm text-muted-foreground">Warnings</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">{complianceMetrics.failedChecks}</div>
                      <div className="text-sm text-muted-foreground">Failed</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Audit Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <h4 className="font-semibold text-green-800">Last Audit</h4>
                      <p className="text-sm text-green-700">{complianceMetrics.lastAudit}</p>
                    </div>
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <h4 className="font-semibold text-blue-800">Next Audit</h4>
                      <p className="text-sm text-blue-700">{complianceMetrics.nextAudit}</p>
                    </div>
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Audit Preparation</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Documentation Review</span>
                        <span className="text-green-600">✓ Complete</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Process Validation</span>
                        <span className="text-green-600">✓ Complete</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Staff Training Records</span>
                        <span className="text-yellow-600">⚠ In Progress</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>System Security Review</span>
                        <span className="text-gray-600">⏳ Pending</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">UAE Central Bank Compliance</span>
                  <div className="flex items-center gap-2">
                    <Progress value={96} className="w-20 h-2" />
                    <span className="text-sm font-medium">96%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">AML Compliance</span>
                  <div className="flex items-center gap-2">
                    <Progress value={100} className="w-20 h-2" />
                    <span className="text-sm font-medium">100%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Data Protection</span>
                  <div className="flex items-center gap-2">
                    <Progress value={92} className="w-20 h-2" />
                    <span className="text-sm font-medium">92%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Documentation Standards</span>
                  <div className="flex items-center gap-2">
                    <Progress value={98} className="w-20 h-2" />
                    <span className="text-sm font-medium">98%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Generate Compliance Report</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Report Type</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Monthly Compliance Summary</option>
                    <option>Audit Trail Report</option>
                    <option>Risk Assessment Report</option>
                    <option>Regulatory Filing Report</option>
                  </select>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">From Date</label>
                    <input type="date" className="w-full p-2 border rounded-md" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">To Date</label>
                    <input type="date" className="w-full p-2 border rounded-md" />
                  </div>
                </div>

                <Button className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Monthly Compliance - December 2023</h4>
                      <p className="text-sm text-muted-foreground">Generated on 2024-01-05</p>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Download
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Audit Trail - Q4 2023</h4>
                      <p className="text-sm text-muted-foreground">Generated on 2024-01-02</p>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Download
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Risk Assessment - December 2023</h4>
                      <p className="text-sm text-muted-foreground">Generated on 2023-12-28</p>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Regulatory Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">UAE Central Bank Circular No. 123/2024</h4>
                  <p className="text-sm text-blue-700 mb-2">
                    Updated guidelines for mortgage lending to expatriate customers
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blue-600">Effective: March 1, 2024</span>
                    <Button size="sm" variant="outline" className="bg-transparent border-blue-300">
                      Review Changes
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-800 mb-2">AML/CFT Regulation Update</h4>
                  <p className="text-sm text-yellow-700 mb-2">
                    Enhanced customer due diligence requirements for high-risk customers
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-yellow-600">Effective: February 15, 2024</span>
                    <Button size="sm" variant="outline" className="bg-transparent border-yellow-300">
                      Review Changes
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2">Data Protection Law Amendment</h4>
                  <p className="text-sm text-green-700 mb-2">
                    Updated consent requirements for personal data processing
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-green-600">Implemented: January 1, 2024</span>
                    <Button size="sm" variant="outline" className="bg-transparent border-green-300">
                      View Compliance
                    </Button>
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
