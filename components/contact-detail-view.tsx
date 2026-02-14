"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MessageSquare, Calculator, Edit, Save, X, AlertTriangle, MapPin, Calendar, Building2, DollarSign, Home, User, Briefcase } from 'lucide-react'

// Mock data for Patrick Bou Chedid
const contactData = {
  id: 1,
  firstName: "Patrick",
  lastName: "Bou Chedid",
  email: "patrick.bou@email.com",
  mobile: "+971 50 123 4567",
  nationality: "Lebanon",
  yearOfBirth: "1987",
  employmentStatus: "I am employed",
  residencyStatus: "UAE Resident",
  fixedSalary: 36000,
  allowance: 10000,
  bonus: 20000,
  totalCreditCardLimit: 50000,
  totalRepayments: 20000,
  applicationIntent: "New property purchase",
  mortgageType: "Best rate",
  searchProgress: "Made an Offer",
  propertyType: "Villa",
  propertyCompletion: "Ready",
  propertyLocation: "Dubai Marina",
  budget: 1400000,
  downpayment: 280000,
  mouExpiryDate: "2025-07-14",
  salaryTransfer: true,
}

export default function ContactDetailView() {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(contactData)

  // Calculate derived values
  const totalIncome = formData.fixedSalary + formData.allowance + formData.bonus
  const loanAmount = formData.budget - formData.downpayment
  const downpaymentPercentage = ((formData.downpayment / formData.budget) * 100).toFixed(0)
  const dbr = ((formData.totalRepayments / totalIncome) * 100).toFixed(0)

  const handleSave = () => {
    // Here you would typically save to your backend
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData(contactData)
    setIsEditing(false)
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {formData.firstName} {formData.lastName}
          </h1>
          <p className="text-muted-foreground">Client Profile & Deal Overview</p>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center gap-4">
        <Button className="flex-1">
          <Phone className="h-4 w-4 mr-2" />
          Call
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          <Mail className="h-4 w-4 mr-2" />
          Email
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          <MessageSquare className="h-4 w-4 mr-2" />
          WhatsApp
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          <Calculator className="h-4 w-4 mr-2" />
          Simulation
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column - Contact & Financial Profile */}
        <div className="space-y-6">
          {/* Personal Details */}
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  {isEditing ? (
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.firstName}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  {isEditing ? (
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.lastName}</div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                {isEditing ? (
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded">{formData.email}</div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                {isEditing ? (
                  <Input
                    id="mobile"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded">{formData.mobile}</div>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="nationality">Nationality</Label>
                  {isEditing ? (
                    <Select
                      value={formData.nationality}
                      onValueChange={(value) => setFormData({ ...formData, nationality: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="UAE">UAE</SelectItem>
                        <SelectItem value="Lebanon">Lebanon</SelectItem>
                        <SelectItem value="Egypt">Egypt</SelectItem>
                        <SelectItem value="Jordan">Jordan</SelectItem>
                        <SelectItem value="India">India</SelectItem>
                        <SelectItem value="Pakistan">Pakistan</SelectItem>
                        <SelectItem value="Philippines">Philippines</SelectItem>
                        <SelectItem value="UK">United Kingdom</SelectItem>
                        <SelectItem value="USA">United States</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.nationality}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="yearOfBirth">Year of Birth</Label>
                  {isEditing ? (
                    <Input
                      id="yearOfBirth"
                      value={formData.yearOfBirth}
                      onChange={(e) => setFormData({ ...formData, yearOfBirth: e.target.value })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.yearOfBirth}</div>
                  )}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="employmentStatus">Employment Status</Label>
                  {isEditing ? (
                    <Select
                      value={formData.employmentStatus}
                      onValueChange={(value) => setFormData({ ...formData, employmentStatus: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="I am employed">I am employed</SelectItem>
                        <SelectItem value="Self-employed">Self-employed</SelectItem>
                        <SelectItem value="Business owner">Business owner</SelectItem>
                        <SelectItem value="Retired">Retired</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.employmentStatus}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="residencyStatus">Residency Status</Label>
                  {isEditing ? (
                    <Select
                      value={formData.residencyStatus}
                      onValueChange={(value) => setFormData({ ...formData, residencyStatus: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="UAE Resident">UAE Resident</SelectItem>
                        <SelectItem value="UAE National">UAE National</SelectItem>
                        <SelectItem value="Non-Resident">Non-Resident</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.residencyStatus}</div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Profile */}
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Financial Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="fixedSalary">Fixed Salary (Monthly)</Label>
                  {isEditing ? (
                    <Input
                      id="fixedSalary"
                      type="number"
                      value={formData.fixedSalary}
                      onChange={(e) => setFormData({ ...formData, fixedSalary: parseInt(e.target.value) || 0 })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">AED {formData.fixedSalary.toLocaleString()}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allowance">Allowance (Monthly)</Label>
                  {isEditing ? (
                    <Input
                      id="allowance"
                      type="number"
                      value={formData.allowance}
                      onChange={(e) => setFormData({ ...formData, allowance: parseInt(e.target.value) || 0 })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">AED {formData.allowance.toLocaleString()}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bonus">Bonus (Monthly)</Label>
                  {isEditing ? (
                    <Input
                      id="bonus"
                      type="number"
                      value={formData.bonus}
                      onChange={(e) => setFormData({ ...formData, bonus: parseInt(e.target.value) || 0 })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">AED {formData.bonus.toLocaleString()}</div>
                  )}
                </div>
              </div>

              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Total Monthly Income:</span>
                  <span className="text-lg font-bold text-blue-600">AED {totalIncome.toLocaleString()}</span>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="creditCardLimit">Total Credit Card Limit</Label>
                  {isEditing ? (
                    <Input
                      id="creditCardLimit"
                      type="number"
                      value={formData.totalCreditCardLimit}
                      onChange={(e) => setFormData({ ...formData, totalCreditCardLimit: parseInt(e.target.value) || 0 })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">AED {formData.totalCreditCardLimit.toLocaleString()}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="totalRepayments">Total Repayments (Monthly)</Label>
                  {isEditing ? (
                    <Input
                      id="totalRepayments"
                      type="number"
                      value={formData.totalRepayments}
                      onChange={(e) => setFormData({ ...formData, totalRepayments: parseInt(e.target.value) || 0 })}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">AED {formData.totalRepayments.toLocaleString()}</div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Eligibility Summary */}
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Eligibility Summary (Calculated)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Max Loan Amount</Label>
                  <div className="p-2 bg-gray-50 rounded font-medium">AED {loanAmount.toLocaleString()}</div>
                </div>
                <div className="space-y-2">
                  <Label>Max Term</Label>
                  <div className="p-2 bg-gray-50 rounded font-medium">25 Years</div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>DBR (Debt-to-Burden Ratio)</Label>
                <div className={`p-3 rounded-lg flex items-center gap-2 ${parseInt(dbr) > 50 ? 'bg-red-50' : 'bg-green-50'}`}>
                  {parseInt(dbr) > 50 && <AlertTriangle className="h-4 w-4 text-red-600" />}
                  <span className={`font-bold text-lg ${parseInt(dbr) > 50 ? 'text-red-600' : 'text-green-600'}`}>
                    {dbr}%
                  </span>
                  {parseInt(dbr) > 50 && (
                    <span className="text-sm text-red-600 ml-2">High DBR - May affect approval</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Project & Deal Information */}
        <div className="space-y-6">
          {/* Active Deal Details */}
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Active Deal Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="applicationIntent">Application Intent</Label>
                  {isEditing ? (
                    <Select
                      value={formData.applicationIntent}
                      onValueChange={(value) => setFormData({ ...formData, applicationIntent: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New property purchase">New property purchase</SelectItem>
                        <SelectItem value="Refinancing">Refinancing</SelectItem>
                        <SelectItem value="Equity release">Equity release</SelectItem>
                        <SelectItem value="Buy-to-let">Buy-to-let</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.applicationIntent}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mortgageType">Mortgage Type</Label>
                  {isEditing ? (
                    <Select
                      value={formData.mortgageType}
                      onValueChange={(value) => setFormData({ ...formData, mortgageType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Best rate">Best rate</SelectItem>
                        <SelectItem value="Islamic">Islamic</SelectItem>
                        <SelectItem value="Fixed rate">Fixed rate</SelectItem>
                        <SelectItem value="Variable rate">Variable rate</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.mortgageType}</div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="searchProgress">Search Progress</Label>
                {isEditing ? (
                  <Select
                    value={formData.searchProgress}
                    onValueChange={(value) => setFormData({ ...formData, searchProgress: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Just started looking">Just started looking</SelectItem>
                      <SelectItem value="Actively searching">Actively searching</SelectItem>
                      <SelectItem value="Made an Offer">Made an Offer</SelectItem>
                      <SelectItem value="Offer accepted">Offer accepted</SelectItem>
                      <SelectItem value="Under contract">Under contract</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="p-2 bg-gray-50 rounded">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {formData.searchProgress}
                    </Badge>
                  </div>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="propertyType">Property Type</Label>
                  {isEditing ? (
                    <Select
                      value={formData.propertyType}
                      onValueChange={(value) => setFormData({ ...formData, propertyType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Apartment">Apartment</SelectItem>
                        <SelectItem value="Villa">Villa</SelectItem>
                        <SelectItem value="Townhouse">Townhouse</SelectItem>
                        <SelectItem value="Penthouse">Penthouse</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.propertyType}</div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="propertyCompletion">Property Completion</Label>
                  {isEditing ? (
                    <Select
                      value={formData.propertyCompletion}
                      onValueChange={(value) => setFormData({ ...formData, propertyCompletion: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ready">Ready</SelectItem>
                        <SelectItem value="Off-plan">Off-plan</SelectItem>
                        <SelectItem value="Under construction">Under construction</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-2 bg-gray-50 rounded">{formData.propertyCompletion}</div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="propertyLocation">Property Location</Label>
                {isEditing ? (
                  <Input
                    id="propertyLocation"
                    value={formData.propertyLocation}
                    onChange={(e) => setFormData({ ...formData, propertyLocation: e.target.value })}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {formData.propertyLocation}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="mouExpiryDate">MoU Expiry Date</Label>
                {isEditing ? (
                  <Input
                    id="mouExpiryDate"
                    type="date"
                    value={formData.mouExpiryDate}
                    onChange={(e) => setFormData({ ...formData, mouExpiryDate: e.target.value })}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    {new Date(formData.mouExpiryDate).toLocaleDateString()}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Budget & Downpayment */}
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Budget & Downpayment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget (AED)</Label>
                {isEditing ? (
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: parseInt(e.target.value) || 0 })}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded font-medium">AED {formData.budget.toLocaleString()}</div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="downpayment">Downpayment (AED)</Label>
                {isEditing ? (
                  <Input
                    id="downpayment"
                    type="number"
                    value={formData.downpayment}
                    onChange={(e) => setFormData({ ...formData, downpayment: parseInt(e.target.value) || 0 })}
                  />
                ) : (
                  <div className="p-2 bg-gray-50 rounded font-medium">AED {formData.downpayment.toLocaleString()}</div>
                )}
              </div>

              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Downpayment Percentage:</span>
                  <span className="text-lg font-bold text-blue-600">{downpaymentPercentage}%</span>
                </div>
              </div>

              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Loan Amount Required:</span>
                  <span className="text-lg font-bold text-green-600">AED {loanAmount.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Transfer Status */}
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Banking Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <div className="font-medium">Salary Transfer Status</div>
                  <div className="text-sm text-muted-foreground">
                    Willing to transfer salary for better rates
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {formData.salaryTransfer ? "Yes" : "No"}
                </Badge>
              </div>
              
              {formData.salaryTransfer && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-sm text-green-700">
                    ✓ Eligible for salary transfer rates (typically 0.25-0.50% lower)
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
