"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, TrendingDown, RefreshCw, ExternalLink } from "lucide-react"

const bankRates = [
  {
    id: 1,
    name: "Emirates NBD",
    logo: "🏦",
    fixed3Y: 4.25,
    fixed5Y: 4.45,
    variable: 3.99,
    islamic: 4.35,
    change3Y: 0.05,
    change5Y: -0.1,
    changeVariable: 0.15,
    lastUpdated: "2 hours ago",
    isBestRate: false,
  },
  {
    id: 2,
    name: "ADCB",
    logo: "🏛️",
    fixed3Y: 4.15,
    fixed5Y: 4.35,
    variable: 3.89,
    islamic: 4.25,
    change3Y: -0.05,
    change5Y: 0.0,
    changeVariable: 0.1,
    lastUpdated: "1 hour ago",
    isBestRate: true,
  },
  {
    id: 3,
    name: "FAB",
    logo: "🏢",
    fixed3Y: 4.35,
    fixed5Y: 4.55,
    variable: 4.09,
    islamic: 4.45,
    change3Y: 0.1,
    change5Y: 0.05,
    changeVariable: 0.2,
    lastUpdated: "3 hours ago",
    isBestRate: false,
  },
  {
    id: 4,
    name: "DIB",
    logo: "🕌",
    fixed3Y: 4.2,
    fixed5Y: 4.4,
    variable: 3.95,
    islamic: 4.15,
    change3Y: 0.0,
    change5Y: -0.05,
    changeVariable: 0.05,
    lastUpdated: "1 hour ago",
    isBestRate: false,
  },
  {
    id: 5,
    name: "ADIB",
    logo: "🌙",
    fixed3Y: 4.3,
    fixed5Y: 4.5,
    variable: 4.05,
    islamic: 4.1,
    change3Y: 0.05,
    change5Y: 0.1,
    changeVariable: 0.15,
    lastUpdated: "30 min ago",
    isBestRate: false,
  },
]

export function UAEBankRatesWidget() {
  const [rateType, setRateType] = useState<"conventional" | "islamic">("conventional")
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const handleRefresh = () => {
    setLastRefresh(new Date())
    // In a real app, this would trigger an API call
  }

  const getRateChangeIcon = (change: number) => {
    if (change > 0) {
      return <TrendingUp className="h-3 w-3 text-red-500" />
    } else if (change < 0) {
      return <TrendingDown className="h-3 w-3 text-green-500" />
    }
    return null
  }

  const getRateChangeColor = (change: number) => {
    if (change > 0) return "text-red-500"
    if (change < 0) return "text-green-500"
    return "text-muted-foreground"
  }

  const getBestRate = (rateKey: keyof (typeof bankRates)[0]) => {
    if (typeof bankRates[0][rateKey] !== "number") return null
    return Math.min(...bankRates.map((bank) => bank[rateKey] as number))
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            UAE Bank Rates
            <Badge variant="outline" className="bg-green-50 text-green-700">
              Live
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4 mr-1" />
              View All
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">Last updated: {lastRefresh.toLocaleTimeString()}</p>
      </CardHeader>
      <CardContent>
        <Tabs value={rateType} onValueChange={(value) => setRateType(value as "conventional" | "islamic")}>
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="conventional">Conventional</TabsTrigger>
            <TabsTrigger value="islamic">Islamic</TabsTrigger>
          </TabsList>

          <TabsContent value="conventional">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bank</TableHead>
                    <TableHead className="text-center">Fixed 3Y</TableHead>
                    <TableHead className="text-center">Fixed 5Y</TableHead>
                    <TableHead className="text-center">Variable</TableHead>
                    <TableHead className="text-center">Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bankRates.map((bank) => (
                    <TableRow key={bank.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{bank.logo}</span>
                          <span className="font-medium">{bank.name}</span>
                          {bank.isBestRate && <Badge className="bg-green-100 text-green-800 text-xs">Best</Badge>}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className={bank.fixed3Y === getBestRate("fixed3Y") ? "font-bold text-green-600" : ""}>
                            {bank.fixed3Y}%
                          </span>
                          {getRateChangeIcon(bank.change3Y)}
                          <span className={`text-xs ${getRateChangeColor(bank.change3Y)}`}>
                            {bank.change3Y > 0 ? "+" : ""}
                            {bank.change3Y}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className={bank.fixed5Y === getBestRate("fixed5Y") ? "font-bold text-green-600" : ""}>
                            {bank.fixed5Y}%
                          </span>
                          {getRateChangeIcon(bank.change5Y)}
                          <span className={`text-xs ${getRateChangeColor(bank.change5Y)}`}>
                            {bank.change5Y > 0 ? "+" : ""}
                            {bank.change5Y}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className={bank.variable === getBestRate("variable") ? "font-bold text-green-600" : ""}>
                            {bank.variable}%
                          </span>
                          {getRateChangeIcon(bank.changeVariable)}
                          <span className={`text-xs ${getRateChangeColor(bank.changeVariable)}`}>
                            {bank.changeVariable > 0 ? "+" : ""}
                            {bank.changeVariable}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-xs text-muted-foreground">{bank.lastUpdated}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="islamic">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bank</TableHead>
                    <TableHead className="text-center">Islamic Rate</TableHead>
                    <TableHead className="text-center">Product Type</TableHead>
                    <TableHead className="text-center">Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bankRates
                    .filter((bank) => bank.islamic)
                    .map((bank) => (
                      <TableRow key={bank.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{bank.logo}</span>
                            <span className="font-medium">{bank.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className={bank.islamic === getBestRate("islamic") ? "font-bold text-green-600" : ""}>
                            {bank.islamic}%
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            Murabaha
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center text-xs text-muted-foreground">{bank.lastUpdated}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
