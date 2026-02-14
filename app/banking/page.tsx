"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Building2, TrendingDown, Phone, Mail, Star, DollarSign, Clock, CheckCircle } from "lucide-react"

const uaeBanks = [
  {
    id: 1,
    name: "Emirates NBD",
    logo: "🏦",
    type: "Local",
    islamicAvailable: true,
    conventionalRate: "3.49%",
    islamicRate: "3.75%",
    minSalary: 15000,
    maxLTV: 80,
    processingTime: "7-14 days",
    relationshipManager: {
      name: "Ahmed Al-Mansouri",
      phone: "+971 4 316 0316",
      email: "ahmed.almansouri@emiratesnbd.com",
    },
    requirements: {
      uaeNational: ["Emirates ID", "Salary Certificate"],
      expat: ["Passport", "Visa", "Salary Certificate", "Bank Statements"],
    },
    commission: "0.75%",
    status: "active",
    rating: 4.8,
    specialOffers: ["First-time buyer discount", "Salary transfer benefits"],
  },
  {
    id: 2,
    name: "Abu Dhabi Commercial Bank",
    logo: "🏛️",
    type: "Local",
    islamicAvailable: true,
    conventionalRate: "3.25%",
    islamicRate: "3.65%",
    minSalary: 20000,
    maxLTV: 85,
    processingTime: "10-15 days",
    relationshipManager: {
      name: "Fatima Al-Zahra",
      phone: "+971 2 696 2222",
      email: "fatima.alzahra@adcb.com",
    },
    requirements: {
      uaeNational: ["Emirates ID", "Salary Certificate"],
      expat: ["Passport", "Visa", "Salary Certificate", "Bank Statements", "NOC"],
    },
    commission: "0.80%",
    status: "active",
    rating: 4.6,
    specialOffers: ["Government employee benefits", "Islamic banking expertise"],
  },
  {
    id: 3,
    name: "First Abu Dhabi Bank",
    logo: "🏢",
    type: "Local",
    islamicAvailable: true,
    conventionalRate: "3.35%",
    islamicRate: "3.85%",
    minSalary: 25000,
    maxLTV: 80,
    processingTime: "14-21 days",
    relationshipManager: {
      name: "Omar Khalil",
      phone: "+971 2 311 4444",
      email: "omar.khalil@fab.ae",
    },
    requirements: {
      uaeNational: ["Emirates ID", "Salary Certificate"],
      expat: ["Passport", "Visa", "Salary Certificate", "Bank Statements", "NOC", "Home Country Reference"],
    },
    commission: "0.70%",
    status: "active",
    rating: 4.7,
    specialOffers: ["Premium banking clients", "High-value properties"],
  },
  {
    id: 4,
    name: "HSBC UAE",
    logo: "🌐",
    type: "International",
    islamicAvailable: false,
    conventionalRate: "3.99%",
    islamicRate: "N/A",
    minSalary: 30000,
    maxLTV: 75,
    processingTime: "21-30 days",
    relationshipManager: {
      name: "Sarah Johnson",
      phone: "+971 4 423 3333",
      email: "sarah.johnson@hsbc.ae",
    },
    requirements: {
      uaeNational: ["Emirates ID", "Salary Certificate", "Bank Statements"],
      expat: ["Passport", "Visa", "Salary Certificate", "Bank Statements", "NOC", "Home Country Bank Reference"],
    },
    commission: "0.65%",
    status: "active",
    rating: 4.4,
    specialOffers: ["International banking", "Expat specialists"],
  },
  {
    id: 5,
    name: "Mashreq Bank",
    logo: "🏪",
    type: "Local",
    islamicAvailable: true,
    conventionalRate: "3.75%",
    islamicRate: "4.15%",
    minSalary: 18000,
    maxLTV: 80,
    processingTime: "10-18 days",
    relationshipManager: {
      name: "Layla Mohammed",
      phone: "+971 4 424 4444",
      email: "layla.mohammed@mashreqbank.com",
    },
    requirements: {
      uaeNational: ["Emirates ID", "Salary Certificate"],
      expat: ["Passport", "Visa", "Salary Certificate", "Bank Statements", "NOC"],
    },
    commission: "0.85%",
    status: "active",
    rating: 4.3,
    specialOffers: ["SME employee benefits", "Quick processing"],
  },
  {
    id: 6,
    name: "RAK Bank",
    logo: "🏔️",
    type: "Local",
    islamicAvailable: true,
    conventionalRate: "4.25%",
    islamicRate: "4.65%",
    minSalary: 15000,
    maxLTV: 80,
    processingTime: "14-21 days",
    relationshipManager: {
      name: "Khalid Abdullah",
      phone: "+971 7 206 2222",
      email: "khalid.abdullah@rakbank.ae",
    },
    requirements: {
      uaeNational: ["Emirates ID", "Salary Certificate"],
      expat: ["Passport", "Visa", "Salary Certificate", "Bank Statements", "NOC"],
    },
    commission: "0.90%",
    status: "active",
    rating: 4.1,
    specialOffers: ["Northern Emirates focus", "Competitive rates"],
  },
]

export default function BankingPage() {
  const [showIslamicOnly, setShowIslamicOnly] = useState(false)
  const [selectedBank, setSelectedBank] = useState<(typeof uaeBanks)[0] | null>(null)

  const filteredBanks = showIslamicOnly ? uaeBanks.filter((bank) => bank.islamicAvailable) : uaeBanks

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
      />
    ))
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">UAE Banking Ecosystem</h1>
          <p className="text-muted-foreground">Comprehensive bank partnerships and rate comparison</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Switch id="islamic-mode" checked={showIslamicOnly} onCheckedChange={setShowIslamicOnly} />
            <label htmlFor="islamic-mode" className="text-sm font-medium">
              Islamic Banking Only
            </label>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Bank Partners</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uaeBanks.filter((b) => b.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">Out of {uaeBanks.length} total banks</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Conventional Rate</CardTitle>
            <TrendingDown className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">3.25%</div>
            <p className="text-xs text-muted-foreground">ADCB - Starting rate</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Islamic Rate</CardTitle>
            <TrendingDown className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">3.65%</div>
            <p className="text-xs text-muted-foreground">ADCB - Islamic product</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Commission</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.76%</div>
            <p className="text-xs text-muted-foreground">Across all partners</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="comparison" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparison">Rate Comparison</TabsTrigger>
          <TabsTrigger value="requirements">Requirements Matrix</TabsTrigger>
          <TabsTrigger value="relationships">Relationship Managers</TabsTrigger>
        </TabsList>

        {/* Rate Comparison */}
        <TabsContent value="comparison">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle>Interest Rate Comparison</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-blue-50 text-blue-700">
                  Live Rates
                </Badge>
                <span className="text-sm text-muted-foreground">Updated: Today, 2:30 PM</span>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bank</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Conventional Rate</TableHead>
                    <TableHead>Islamic Rate</TableHead>
                    <TableHead>Min Salary</TableHead>
                    <TableHead>Max LTV</TableHead>
                    <TableHead>Processing Time</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBanks.map((bank) => (
                    <TableRow key={bank.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{bank.logo}</span>
                          <div>
                            <div className="font-medium">{bank.name}</div>
                            <div className="text-sm text-muted-foreground">{bank.type}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{bank.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-blue-600">{bank.conventionalRate}</span>
                      </TableCell>
                      <TableCell>
                        <span className={`font-medium ${bank.islamicAvailable ? "text-green-600" : "text-gray-400"}`}>
                          {bank.islamicAvailable ? bank.islamicRate : "N/A"}
                        </span>
                      </TableCell>
                      <TableCell>AED {bank.minSalary.toLocaleString()}</TableCell>
                      <TableCell>{bank.maxLTV}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          {bank.processingTime}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-green-600">{bank.commission}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {getRatingStars(bank.rating)}
                          <span className="text-sm ml-1">{bank.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(bank.status)}>
                          {bank.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Requirements Matrix */}
        <TabsContent value="requirements">
          <div className="grid gap-6">
            {filteredBanks.map((bank) => (
              <Card key={bank.id} className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="text-2xl">{bank.logo}</span>
                    {bank.name}
                    {bank.islamicAvailable && <Badge className="bg-green-100 text-green-800">Islamic Available</Badge>}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium mb-3">UAE National Requirements</h4>
                      <ul className="space-y-2">
                        {bank.requirements.uaeNational.map((req, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Expat Requirements</h4>
                      <ul className="space-y-2">
                        {bank.requirements.expat.map((req, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {bank.specialOffers.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-medium mb-2">Special Offers</h4>
                      <div className="flex flex-wrap gap-2">
                        {bank.specialOffers.map((offer, index) => (
                          <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700">
                            {offer}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Relationship Managers */}
        <TabsContent value="relationships">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBanks.map((bank) => (
              <Card key={bank.id} className="bg-white shadow-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="text-xl">{bank.logo}</span>
                    <div>
                      <div className="text-base">{bank.name}</div>
                      <div className="text-sm font-normal text-muted-foreground">Relationship Manager</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-lg mx-auto mb-2">
                      {bank.relationshipManager.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <h3 className="font-medium">{bank.relationshipManager.name}</h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{bank.relationshipManager.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm truncate">{bank.relationshipManager.email}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Commission Rate:</span>
                      <span className="font-medium text-green-600">{bank.commission}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Processing Time:</span>
                      <span className="font-medium">{bank.processingTime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Rating:</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className="font-medium">{bank.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
