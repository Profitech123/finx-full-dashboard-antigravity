"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, User, Building2, Phone, Mail, MapPin, Calendar, DollarSign, FileText, Clock, CheckCircle, AlertCircle, Edit, Save, X } from 'lucide-react'
import Link from "next/link"

// Mock deal data
const dealData = {
  id: "D-2024-001",
  clientName: "Ahmed Al-Mansouri",
  clientEmail: "ahmed.almansouri@email.com",
  clientPhone: "+971 55 987 6543",
  propertyAddress: "Downtown Dubai, Burj Khalifa District",
  loanAmount: 2500000,
  propertyValue: 3500000,
  loanToValue: 71.4,
  status: "Under Review",
  stage: "Documentation",
  progress: 65,
  createdDate: "2024-01-15",
  expectedClosing: "2024-03-15",
  assignedRM: "Abdul Mateen",
  assignedBank: "ENBD",
  rmEmail: "AbdulMAT@emiratesnbd.com",
  interestRate: 3.85,
  tenure: 25,
  monthlyPayment: 12750,
  notes: "Client is a UAE national working for ADNOC. Property is ready and all initial documents have been submitted."
}

// Bank RM data for dropdowns
const bankRMData: any[] = []

const uaeBanks = ["ADIB", "ADCB", "ENBD", "FAB", "HSBC", "Mashreq", "CBD", "RAKBANK", "NBF", "DIB", "SCB", "Al Hilal Bank"]

export default function DealDetailPage() {
  const params = useParams()
  const [isEditing, setIsEditing] = useState(false)
  const [selectedBank, setSelectedBank] = useState(dealData.assignedBank)
  const [selectedRM, setSelectedRM] = useState(dealData.assignedRM)
  const [rmEmail, setRmEmail] = useState(dealData.rmEmail)

  // Filter RMs based on selected bank
  const availableRMs = bankRMData.filter(rm => rm.bank === selectedBank)

  const handleBankChange = (bank: string) => {
    setSelectedBank(bank)
    setSelectedRM("") // Reset RM when bank changes
    setRmEmail("") // Reset email when bank changes
  }

  const handleRMChange = (rmName: string) => {
    setSelectedRM(rmName)
    const selectedRMData = bankRMData.find(rm => rm.name === rmName)
    if (selectedRMData) {
      setRmEmail(selectedRMData.email)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Review":
        return "bg-yellow-100 text-yellow-800"
      case "Approved":
        return "bg-green-100 text-green-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case "Documentation":
        return <FileText className="h-4 w-4" />
      case "Under Review":
        return <Clock className="h-4 w-4" />
      case "Approved":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/deals/active">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Deals
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Deal Details</h1>
            <p className="text-muted-foreground">Deal ID: {dealData.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={() => setIsEditing(false)}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Deal
            </Button>
          )}
        </div>
      </div>

      {/* Status and Progress */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deal Status</CardTitle>
            {getStageIcon(dealData.stage)}
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Badge variant="secondary" className={getStatusColor(dealData.status)}>
                {dealData.status}
              </Badge>
              <p className="text-sm text-muted-foreground">Stage: {dealData.stage}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progress</CardTitle>
            <span className="text-2xl font-bold">{dealData.progress}%</span>
          </CardHeader>
          <CardContent>
            <Progress value={dealData.progress} className="w-full" />
            <p className="text-sm text-muted-foreground mt-2">
              Expected closing: {new Date(dealData.expectedClosing).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loan Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              AED {dealData.loanAmount.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">
              LTV: {dealData.loanToValue}%
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Client Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Client Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  {isEditing ? (
                    <Input defaultValue={dealData.clientName} />
                  ) : (
                    <p className="text-sm">{dealData.clientName}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {isEditing ? (
                      <Input defaultValue={dealData.clientEmail} />
                    ) : (
                      <p className="text-sm">{dealData.clientEmail}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    {isEditing ? (
                      <Input defaultValue={dealData.clientPhone} />
                    ) : (
                      <p className="text-sm">{dealData.clientPhone}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Property Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Property Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Property Address</Label>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {isEditing ? (
                      <Input defaultValue={dealData.propertyAddress} />
                    ) : (
                      <p className="text-sm">{dealData.propertyAddress}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Property Value</Label>
                  <p className="text-sm font-medium">
                    AED {dealData.propertyValue.toLocaleString()}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Loan to Value Ratio</Label>
                  <p className="text-sm">{dealData.loanToValue}%</p>
                </div>
              </CardContent>
            </Card>

            {/* Bank & RM Assignment */}
            <Card>
              <CardHeader>
                <CardTitle>Bank & RM Assignment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Assigned Bank</Label>
                  {isEditing ? (
                    <Select value={selectedBank} onValueChange={handleBankChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select bank" />
                      </SelectTrigger>
                      <SelectContent>
                        {uaeBanks.map((bank) => (
                          <SelectItem key={bank} value={bank}>
                            {bank}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-sm">{selectedBank}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Assigned RM</Label>
                  {isEditing ? (
                    <Select value={selectedRM} onValueChange={handleRMChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select RM" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableRMs.map((rm) => (
                          <SelectItem key={rm.id} value={rm.name}>
                            {rm.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-sm">{selectedRM}</p>
                  )}
                </div>
                {rmEmail && (
                  <div className="space-y-2">
                    <Label>RM Contact</Label>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <p className="text-sm text-blue-600">{rmEmail}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Loan Details */}
            <Card>
              <CardHeader>
                <CardTitle>Loan Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Interest Rate</Label>
                    <p className="text-sm font-medium">{dealData.interestRate}%</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Tenure</Label>
                    <p className="text-sm">{dealData.tenure} years</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Monthly Payment</Label>
                  <p className="text-lg font-bold text-green-600">
                    AED {dealData.monthlyPayment.toLocaleString()}
                  </p>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Created Date</Label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm">
                      {new Date(dealData.createdDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notes Section */}
          <Card>
            <CardHeader>
              <CardTitle>Deal Notes</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea
                  defaultValue={dealData.notes}
                  placeholder="Add notes about this deal..."
                  className="min-h-[100px]"
                />
              ) : (
                <p className="text-sm text-muted-foreground">{dealData.notes}</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle>Document Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Document management interface would go here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card>
            <CardHeader>
              <CardTitle>Deal Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Timeline interface would go here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communications">
          <Card>
            <CardHeader>
              <CardTitle>Communications Log</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Communications interface would go here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
