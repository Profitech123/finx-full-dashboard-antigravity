"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Line, LineChart } from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Building,
  MapPin,
  Calculator,
  Home,
  Building2,
  Percent,
  Calendar,
} from "lucide-react"

// Mock Data
const emiratesData = [
  {
    name: "Dubai",
    avgPrice: 3500000,
    priceChange: 12.5,
    rentalYield: 6.8,
    offPlanProjects: 45,
    marketTrend: "up",
    popularAreas: ["Dubai Marina", "Downtown Dubai", "Palm Jumeirah"],
  },
  {
    name: "Abu Dhabi",
    avgPrice: 2800000,
    priceChange: 5.2,
    rentalYield: 7.1,
    offPlanProjects: 12,
    marketTrend: "up",
    popularAreas: ["Yas Island", "Saadiyat Island", "Al Reem Island"],
  },
  {
    name: "Sharjah",
    avgPrice: 1200000,
    priceChange: 8.4,
    rentalYield: 5.9,
    offPlanProjects: 8,
    marketTrend: "up",
    popularAreas: ["Aljada", "Mamsha", "University City"],
  },
  {
    name: "Ras Al Khaimah",
    avgPrice: 1800000,
    priceChange: 15.3,
    rentalYield: 8.2,
    offPlanProjects: 5,
    marketTrend: "up",
    popularAreas: ["Al Marjan Island", "Mina Al Arab"],
  },
  {
    name: "Ajman",
    avgPrice: 800000,
    priceChange: 3.1,
    rentalYield: 9.5,
    offPlanProjects: 3,
    marketTrend: "stable",
    popularAreas: ["Al Zorah", "Ajman Corniche"],
  },
]

const dubaiAreasData = [
  {
    area: "Dubai Marina",
    avgPrice: 2200000,
    priceChange: 8.5,
    rentalYield: 7.2,
    investmentGrade: "A+",
    completionRate: 98,
    propertyTypes: ["Apartments", "Penthouses"],
    amenities: ["Metro", "Beach", "Mall", "Restaurants"],
  },
  {
    area: "Downtown Dubai",
    avgPrice: 4500000,
    priceChange: 14.2,
    rentalYield: 6.5,
    investmentGrade: "A",
    completionRate: 95,
    propertyTypes: ["Apartments", "Luxury Suites"],
    amenities: ["Burj Khalifa", "Dubai Mall", "Opera"],
  },
  {
    area: "Jumeirah Village Circle",
    avgPrice: 1100000,
    priceChange: 18.5,
    rentalYield: 8.8,
    investmentGrade: "A",
    completionRate: 85,
    propertyTypes: ["Apartments", "Townhouses", "Villas"],
    amenities: ["Parks", "Schools", "Community Mall"],
  },
  {
    area: "Palm Jumeirah",
    avgPrice: 8500000,
    priceChange: 22.1,
    rentalYield: 4.5,
    investmentGrade: "A+",
    completionRate: 100,
    propertyTypes: ["Villas", "Luxury Apartments"],
    amenities: ["Private Beach", "Atlantis", "Nakheel Mall"],
  },
  {
    area: "Business Bay",
    avgPrice: 1900000,
    priceChange: 11.3,
    rentalYield: 7.5,
    investmentGrade: "B+",
    completionRate: 90,
    propertyTypes: ["Apartments", "Offices"],
    amenities: ["Canal", "Metro", "Restaurants"],
  },
]

const priceHistoryData = [
  { month: "Jan", dubai: 3100000, abudhabi: 2600000, sharjah: 1100000 },
  { month: "Feb", dubai: 3150000, abudhabi: 2620000, sharjah: 1120000 },
  { month: "Mar", dubai: 3200000, abudhabi: 2650000, sharjah: 1130000 },
  { month: "Apr", dubai: 3280000, abudhabi: 2680000, sharjah: 1150000 },
  { month: "May", dubai: 3350000, abudhabi: 2700000, sharjah: 1160000 },
  { month: "Jun", dubai: 3400000, abudhabi: 2720000, sharjah: 1180000 },
  { month: "Jul", dubai: 3420000, abudhabi: 2750000, sharjah: 1190000 },
  { month: "Aug", dubai: 3500000, abudhabi: 2800000, sharjah: 1200000 },
]

export default function PropertyMarketPage() {
  const [selectedEmirate, setSelectedEmirate] = useState("Dubai")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const [rentalYieldInputs, setRentalYieldInputs] = useState({
    propertyValue: "",
    monthlyRent: "",
    annualExpenses: "",
  })
  const [calculatedYield, setCalculatedYield] = useState<number | null>(null)

  const selectedEmirateData = emiratesData.find((e) => e.name === selectedEmirate)

  // In a real app, we would filter areas based on emirate. 
  // For this demo, we verify if selected emirate is Dubai to show Dubai areas, otherwise empty or generic.
  const selectedAreaData = selectedEmirate === "Dubai" ? dubaiAreasData : []

  const calculateRentalYield = () => {
    const { propertyValue, monthlyRent, annualExpenses } = rentalYieldInputs
    if (!propertyValue || !monthlyRent) return

    const annualRent = Number.parseFloat(monthlyRent) * 12
    const expenses = Number.parseFloat(annualExpenses) || 0
    const netAnnualRent = annualRent - expenses
    const rentalYieldResult = (netAnnualRent / Number.parseFloat(propertyValue)) * 100

    setCalculatedYield(rentalYieldResult)
  }

  const getInvestmentGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
        return "bg-green-100 text-green-800"
      case "A":
        return "bg-blue-100 text-blue-800"
      case "B+":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">UAE Property Market Intelligence</h1>
          <p className="text-muted-foreground">Real-time market data and investment insights</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            DLD Connected
          </Badge>
          <Badge variant="outline" className="bg-green-50 text-green-700">
            Live Data
          </Badge>
        </div>
      </div>

      {/* Emirates Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {emiratesData.map((emirate) => (
          <Card
            key={emirate.name}
            className={`bg-white shadow-sm border-0 cursor-pointer transition-all hover:shadow-md ${selectedEmirate === emirate.name ? "ring-2 ring-blue-500" : ""
              }`}
            onClick={() => setSelectedEmirate(emirate.name)}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center justify-between">
                {emirate.name}
                {emirate.marketTrend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-2xl font-bold">AED {(emirate.avgPrice / 1000000).toFixed(1)}M</div>
              <div className="flex items-center gap-2 text-sm">
                <span className={`font-medium ${emirate.priceChange > 0 ? "text-green-600" : "text-red-600"}`}>
                  {emirate.priceChange > 0 ? "+" : ""}
                  {emirate.priceChange}%
                </span>
                <span className="text-muted-foreground">YoY</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Rental Yield:</span>
                <span className="font-medium">{emirate.rentalYield}%</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="market-overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="market-overview">Market Overview</TabsTrigger>
          <TabsTrigger value="area-analysis">Area Analysis</TabsTrigger>
          <TabsTrigger value="yield-calculator">Yield Calculator</TabsTrigger>
          <TabsTrigger value="off-plan-tracker">Off-Plan Tracker</TabsTrigger>
        </TabsList>

        {/* Market Overview */}
        <TabsContent value="market-overview">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Price Trends - Major Emirates</CardTitle>
              </CardHeader>
              <CardContent>
                {isMounted ? (
                  <ChartContainer
                    config={{
                      dubai: { label: "Dubai", color: "#3b82f6" },
                      abudhabi: { label: "Abu Dhabi", color: "#10b981" },
                      sharjah: { label: "Sharjah", color: "#f59e0b" },
                    }}
                    className="h-[300px] w-full"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={priceHistoryData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                        <YAxis
                          stroke="#64748b"
                          fontSize={12}
                          tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="dubai" stroke="#3b82f6" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="abudhabi" stroke="#10b981" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="sharjah" stroke="#f59e0b" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                ) : (
                  <div className="h-[300px] w-full flex items-center justify-center bg-gray-50 rounded-lg">
                    <p className="text-muted-foreground">Loading chart details...</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Market Insights - {selectedEmirate}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedEmirateData && (
                  <>
                    <div className="grid gap-4">
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Home className="h-4 w-4 text-blue-600" />
                          <span className="font-medium">Average Property Price</span>
                        </div>
                        <span className="text-lg font-bold text-blue-600">
                          AED {selectedEmirateData.avgPrice.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Percent className="h-4 w-4 text-green-600" />
                          <span className="font-medium">Average Rental Yield</span>
                        </div>
                        <span className="text-lg font-bold text-green-600">{selectedEmirateData.rentalYield}%</span>
                      </div>

                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-purple-600" />
                          <span className="font-medium">Off-Plan Projects</span>
                        </div>
                        <span className="text-lg font-bold text-purple-600">{selectedEmirateData.offPlanProjects}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-3">Popular Areas</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedEmirateData.popularAreas.map((area, index) => (
                          <Badge key={index} variant="outline" className="bg-gray-50">
                            <MapPin className="h-3 w-3 mr-1" />
                            {area}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Area Analysis */}
        <TabsContent value="area-analysis">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle>Dubai Areas - Detailed Analysis</CardTitle>
              <p className="text-muted-foreground">Investment potential and market performance by area</p>
            </CardHeader>
            <CardContent>
              {selectedAreaData.length > 0 ? (
                <div className="grid gap-6">
                  {selectedAreaData.map((area, index) => (
                    <div key={index} className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold">{area.area}</h3>
                          <div className="flex items-center gap-4 mt-1">
                            <Badge className={getInvestmentGradeColor(area.investmentGrade)}>
                              Grade {area.investmentGrade}
                            </Badge>
                            <span className="text-sm text-muted-foreground">{area.completionRate}% completion rate</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">AED {(area.avgPrice / 1000000).toFixed(1)}M</div>
                          <div className="flex items-center gap-1">
                            {area.priceChange > 0 ? (
                              <TrendingUp className="h-4 w-4 text-green-500" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500" />
                            )}
                            <span
                              className={`text-sm font-medium ${area.priceChange > 0 ? "text-green-600" : "text-red-600"
                                }`}
                            >
                              {area.priceChange > 0 ? "+" : ""}
                              {area.priceChange}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-3">
                        <div>
                          <h4 className="font-medium mb-2">Investment Metrics</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Rental Yield:</span>
                              <span className="font-medium text-green-600">{area.rentalYield}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Price Change:</span>
                              <span className={`font-medium ${area.priceChange > 0 ? "text-green-600" : "text-red-600"}`}>
                                {area.priceChange > 0 ? "+" : ""}
                                {area.priceChange}%
                              </span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Property Types</h4>
                          <div className="flex flex-wrap gap-1">
                            {area.propertyTypes.map((type, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {type}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Key Amenities</h4>
                          <div className="flex flex-wrap gap-1">
                            {area.amenities.slice(0, 3).map((amenity, i) => (
                              <Badge key={i} variant="outline" className="text-xs bg-blue-50 text-blue-700">
                                {amenity}
                              </Badge>
                            ))}
                            {area.amenities.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{area.amenities.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <p className="text-muted-foreground">Select 'Dubai' from the Emirates list to view detailed area analysis.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Yield Calculator */}
        <TabsContent value="yield-calculator">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Rental Yield Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Property Value (AED)</label>
                  <input
                    type="number"
                    placeholder="1,500,000"
                    className="w-full p-3 border rounded-lg"
                    value={rentalYieldInputs.propertyValue}
                    onChange={(e) =>
                      setRentalYieldInputs({
                        ...rentalYieldInputs,
                        propertyValue: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Monthly Rent (AED)</label>
                  <input
                    type="number"
                    placeholder="8,000"
                    className="w-full p-3 border rounded-lg"
                    value={rentalYieldInputs.monthlyRent}
                    onChange={(e) =>
                      setRentalYieldInputs({
                        ...rentalYieldInputs,
                        monthlyRent: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Annual Expenses (AED) - Optional</label>
                  <input
                    type="number"
                    placeholder="15,000"
                    className="w-full p-3 border rounded-lg"
                    value={rentalYieldInputs.annualExpenses}
                    onChange={(e) =>
                      setRentalYieldInputs({
                        ...rentalYieldInputs,
                        annualExpenses: e.target.value,
                      })
                    }
                  />
                  <p className="text-xs text-muted-foreground">Include maintenance, management fees, insurance, etc.</p>
                </div>

                <Button onClick={calculateRentalYield} className="w-full">
                  Calculate Rental Yield
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Calculation Result</CardTitle>
              </CardHeader>
              <CardContent>
                {calculatedYield !== null ? (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600 mb-2">{calculatedYield.toFixed(2)}%</div>
                      <p className="text-muted-foreground">Annual Rental Yield</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Annual Rental Income:</span>
                        <span className="font-medium">
                          AED {(Number.parseFloat(rentalYieldInputs.monthlyRent || "0") * 12).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Annual Expenses:</span>
                        <span className="font-medium">
                          AED {Number.parseFloat(rentalYieldInputs.annualExpenses || "0").toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm border-t pt-2">
                        <span>Net Annual Income:</span>
                        <span className="font-medium text-green-600">
                          AED{" "}
                          {(
                            Number.parseFloat(rentalYieldInputs.monthlyRent || "0") * 12 -
                            Number.parseFloat(rentalYieldInputs.annualExpenses || "0")
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`p-4 rounded-lg ${calculatedYield >= 6
                        ? "bg-green-50 border border-green-200"
                        : calculatedYield >= 4
                          ? "bg-yellow-50 border border-yellow-200"
                          : "bg-red-50 border border-red-200"
                        }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {calculatedYield >= 6 ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : calculatedYield >= 4 ? (
                          <TrendingUp className="h-4 w-4 text-yellow-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                        <span
                          className={`font-medium ${calculatedYield >= 6
                            ? "text-green-800"
                            : calculatedYield >= 4
                              ? "text-yellow-800"
                              : "text-red-800"
                            }`}
                        >
                          {calculatedYield >= 6
                            ? "Excellent Yield"
                            : calculatedYield >= 4
                              ? "Good Yield"
                              : "Below Average Yield"}
                        </span>
                      </div>
                      <p
                        className={`text-sm ${calculatedYield >= 6
                          ? "text-green-700"
                          : calculatedYield >= 4
                            ? "text-yellow-700"
                            : "text-red-700"
                          }`}
                      >
                        {calculatedYield >= 6
                          ? "This property offers excellent rental returns above UAE market average."
                          : calculatedYield >= 4
                            ? "This property offers decent rental returns in line with market expectations."
                            : "This property offers below-average rental returns. Consider negotiating price or exploring other options."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Enter property details to calculate rental yield</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Off-Plan Tracker */}
        <TabsContent value="off-plan-tracker">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Off-Plan Project Tracker
              </CardTitle>
              <p className="text-muted-foreground">Monitor construction progress and completion dates</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  {
                    name: "Creek Harbour Tower",
                    developer: "Emaar Properties",
                    location: "Dubai Creek Harbour",
                    completionDate: "Q4 2025",
                    progress: 65,
                    totalUnits: 450,
                    availableUnits: 89,
                    priceRange: "AED 1.2M - 3.8M",
                    status: "On Track",
                  },
                  {
                    name: "Sobha Hartland II",
                    developer: "Sobha Realty",
                    location: "Mohammed Bin Rashid City",
                    completionDate: "Q2 2026",
                    progress: 35,
                    totalUnits: 320,
                    availableUnits: 156,
                    priceRange: "AED 1.8M - 5.2M",
                    status: "On Track",
                  },
                  {
                    name: "Azizi Venice",
                    developer: "Azizi Developments",
                    location: "Dubai South",
                    completionDate: "Q1 2025",
                    progress: 85,
                    totalUnits: 280,
                    availableUnits: 23,
                    priceRange: "AED 650K - 1.9M",
                    status: "Ahead of Schedule",
                  },
                  {
                    name: "Damac Hills 2",
                    developer: "DAMAC Properties",
                    location: "Dubailand",
                    completionDate: "Q3 2025",
                    progress: 45,
                    totalUnits: 520,
                    availableUnits: 287,
                    priceRange: "AED 890K - 2.8M",
                    status: "Delayed",
                  },
                ].map((project, index) => (
                  <div key={index} className="p-6 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold">{project.name}</h3>
                        <p className="text-muted-foreground">
                          {project.developer} • {project.location}
                        </p>
                      </div>
                      <Badge
                        className={
                          project.status === "On Track"
                            ? "bg-green-100 text-green-800"
                            : project.status === "Ahead of Schedule"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold">{project.progress}%</div>
                        <div className="text-sm text-muted-foreground">Completion</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold">{project.availableUnits}</div>
                        <div className="text-sm text-muted-foreground">Available Units</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold">{project.completionDate}</div>
                        <div className="text-sm text-muted-foreground">Expected Completion</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-lg font-bold">{project.priceRange}</div>
                        <div className="text-sm text-muted-foreground">Price Range</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Construction Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${project.status === "Delayed"
                            ? "bg-red-500"
                            : project.status === "Ahead of Schedule"
                              ? "bg-blue-500"
                              : "bg-green-500"
                            }`}
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Visit
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        View Floor Plans
                      </Button>
                      <Button size="sm">Get Quote</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

