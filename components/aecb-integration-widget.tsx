"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Search, AlertTriangle, CheckCircle, Clock, RefreshCw } from "lucide-react"

const aecbReports = [
  {
    id: 1,
    client: "Ahmed Al-Mansouri",
    emiratesId: "784-1985-1234567-8",
    requestDate: "2024-01-15",
    status: "completed",
    creditScore: 780,
    riskCategory: "Low Risk",
    reportType: "Individual Credit Report",
    validUntil: "2024-04-15",
    summary: {
      totalFacilities: 3,
      totalOutstanding: 125000,
      monthlyCommitments: 4500,
      paymentHistory: "Excellent",
      lastPaymentDelay: "None in 24 months",
    },
    facilities: [
      {
        bank: "Emirates NBD",
        type: "Personal Loan",
        amount: 50000,
        outstanding: 25000,
        status: "Active",
        paymentHistory: "Regular",
      },
      {
        bank: "ADCB",
        type: "Credit Card",
        amount: 15000,
        outstanding: 3500,
        status: "Active",
        paymentHistory: "Regular",
      },
      {
        bank: "FAB",
        type: "Auto Loan",
        amount: 80000,
        outstanding: 45000,
        status: "Active",
        paymentHistory: "Regular",
      },
    ],
    alerts: [],
  },
  {
    id: 2,
    client: "Sarah Johnson",
    emiratesId: "784-1988-7654321-2",
    requestDate: "2024-01-14",
    status: "completed",
    creditScore: 720,
    riskCategory: "Medium Risk",
    reportType: "Individual Credit Report",
    validUntil: "2024-04-14",
    summary: {
      totalFacilities: 2,
      totalOutstanding: 85000,
      monthlyCommitments: 3200,
      paymentHistory: "Good",
      lastPaymentDelay: "30 days - 6 months ago",
    },
    facilities: [
      {
        bank: "HSBC",
        type: "Personal Loan",
        amount: 75000,
        outstanding: 45000,
        status: "Active",
        paymentHistory: "1 Late Payment",
      },
      {
        bank: "Mashreq",
        type: "Credit Card",
        amount: 20000,
        outstanding: 8500,
        status: "Active",
        paymentHistory: "Regular",
      },
    ],
    alerts: [
      {
        type: "warning",
        message: "One late payment recorded 6 months ago",
      },
    ],
  },
  {
    id: 3,
    client: "Mohammed Hassan",
    emiratesId: "784-1990-9876543-1",
    requestDate: "2024-01-13",
    status: "pending",
    creditScore: null,
    riskCategory: null,
    reportType: "Individual Credit Report",
    validUntil: null,
    summary: null,
    facilities: [],
    alerts: [],
  },
]

const aecbStats = {
  totalQueries: 1247,
  completedToday: 23,
  averageScore: 742,
  highRiskClients: 12,
  pendingReports: 8,
}

export function AECBIntegrationWidget() {
  const [selectedReport, setSelectedReport] = useState<number | null>(null)
  const [isRequesting, setIsRequesting] = useState(false)

  const handleNewRequest = () => {
    setIsRequesting(true)
    setTimeout(() => {
      setIsRequesting(false)
    }, 3000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low Risk":
        return "text-green-600"
      case "Medium Risk":
        return "text-yellow-600"
      case "High Risk":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 750) return "text-green-600"
    if (score >= 650) return "text-blue-600"
    if (score >= 550) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <Card className="bg-white shadow-sm border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          AECB Credit Bureau Integration
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="reports" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="reports">Credit Reports</TabsTrigger>
            <TabsTrigger value="request">New Request</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="space-y-4">
            <div className="space-y-4">
              {aecbReports.map((report) => (
                <Card key={report.id} className="border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{report.client}</h4>
                        <p className="text-sm text-muted-foreground">ID: {report.emiratesId}</p>
                        <p className="text-sm text-muted-foreground">Requested: {report.requestDate}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className={getStatusColor(report.status)}>
                          {report.status}
                        </Badge>
                        {report.creditScore && (
                          <div className="mt-2">
                            <div className={`text-2xl font-bold ${getScoreColor(report.creditScore)}`}>
                              {report.creditScore}
                            </div>
                            <div className="text-sm text-muted-foreground">Credit Score</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {report.status === "completed" && report.summary && (
                      <>
                        {/* Risk Assessment */}
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h5 className="font-medium">Risk Category</h5>
                            <p className={`text-sm font-semibold ${getRiskColor(report.riskCategory!)}`}>
                              {report.riskCategory}
                            </p>
                          </div>
                          <div className="text-right">
                            <h5 className="font-medium">Valid Until</h5>
                            <p className="text-sm text-muted-foreground">{report.validUntil}</p>
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <h5 className="font-medium mb-2">Credit Summary</h5>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span>Total Facilities:</span>
                                <span className="font-medium">{report.summary.totalFacilities}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Outstanding:</span>
                                <span className="font-medium">
                                  AED {report.summary.totalOutstanding.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Monthly Commitments:</span>
                                <span className="font-medium">
                                  AED {report.summary.monthlyCommitments.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h5 className="font-medium mb-2">Payment History</h5>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span>Overall Rating:</span>
                                <span
                                  className={`font-medium ${
                                    report.summary.paymentHistory === "Excellent"
                                      ? "text-green-600"
                                      : report.summary.paymentHistory === "Good"
                                        ? "text-blue-600"
                                        : "text-yellow-600"
                                  }`}
                                >
                                  {report.summary.paymentHistory}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Last Delay:</span>
                                <span className="font-medium">{report.summary.lastPaymentDelay}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Facilities */}
                        <div>
                          <h5 className="font-medium mb-2">Active Facilities</h5>
                          <div className="space-y-2">
                            {report.facilities.map((facility, index) => (
                              <div key={index} className="flex items-center justify-between p-2 border rounded">
                                <div>
                                  <span className="font-medium">{facility.bank}</span>
                                  <span className="text-sm text-muted-foreground ml-2">({facility.type})</span>
                                </div>
                                <div className="text-right text-sm">
                                  <div>
                                    AED {facility.outstanding.toLocaleString()} / {facility.amount.toLocaleString()}
                                  </div>
                                  <div
                                    className={`text-xs ${
                                      facility.paymentHistory === "Regular" ? "text-green-600" : "text-yellow-600"
                                    }`}
                                  >
                                    {facility.paymentHistory}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Alerts */}
                        {report.alerts.length > 0 && (
                          <div className="space-y-2">
                            {report.alerts.map((alert, index) => (
                              <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <div className="flex items-center gap-2">
                                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                                  <span className="text-sm font-medium text-yellow-800">{alert.message}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    {report.status === "pending" && (
                      <div className="flex items-center justify-center p-8 text-center">
                        <div>
                          <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2 animate-pulse" />
                          <p className="text-sm text-muted-foreground">Report processing in progress...</p>
                          <p className="text-xs text-muted-foreground mt-1">Usually takes 2-5 minutes</p>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Search className="h-4 w-4 mr-1" />
                        View Full Report
                      </Button>
                      {report.status === "completed" && (
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Refresh Report
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="request" className="space-y-4">
            <Card className="border">
              <CardHeader>
                <CardTitle>Request New AECB Report</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Client Name</label>
                    <input type="text" className="w-full p-2 border rounded-md" placeholder="Enter client name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Emirates ID</label>
                    <input type="text" className="w-full p-2 border rounded-md" placeholder="784-YYYY-XXXXXXX-X" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Report Type</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Individual Credit Report</option>
                    <option>Commercial Credit Report</option>
                    <option>Enhanced Credit Report</option>
                  </select>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">Important Notes:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Client consent is required for credit report requests</li>
                    <li>• Reports are valid for 3 months from issue date</li>
                    <li>• Processing time: 2-5 minutes for individual reports</li>
                    <li>• Cost: AED 25 per individual report</li>
                  </ul>
                </div>

                {isRequesting && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Processing request...</span>
                      <span className="text-sm text-muted-foreground">Connecting to AECB</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                )}

                <Button onClick={handleNewRequest} disabled={isRequesting} className="w-full">
                  {isRequesting ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Request Credit Report
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border">
                <CardHeader>
                  <CardTitle>AECB Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{aecbStats.totalQueries}</div>
                      <div className="text-sm text-muted-foreground">Total Queries This Month</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-600">{aecbStats.completedToday}</div>
                        <div className="text-sm text-muted-foreground">Completed Today</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-600">{aecbStats.pendingReports}</div>
                        <div className="text-sm text-muted-foreground">Pending</div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{aecbStats.averageScore}</div>
                      <div className="text-sm text-muted-foreground">Average Credit Score</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader>
                  <CardTitle>Risk Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Low Risk (750+)</span>
                      <div className="flex items-center gap-2">
                        <Progress value={65} className="w-20 h-2" />
                        <span className="text-sm font-medium">65%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Medium Risk (650-749)</span>
                      <div className="flex items-center gap-2">
                        <Progress value={25} className="w-20 h-2" />
                        <span className="text-sm font-medium">25%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">High Risk (550-649)</span>
                      <div className="flex items-center gap-2">
                        <Progress value={8} className="w-20 h-2" />
                        <span className="text-sm font-medium">8%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Very High Risk (&lt;550)</span>
                      <div className="flex items-center gap-2">
                        <Progress value={2} className="w-20 h-2" />
                        <span className="text-sm font-medium">2%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border">
              <CardHeader>
                <CardTitle>Integration Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">99.8%</div>
                    <div className="text-sm text-muted-foreground">API Uptime</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">2.3s</div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">99.2%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">AECB Integration Status: Active</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">Last successful connection: 2 minutes ago</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
