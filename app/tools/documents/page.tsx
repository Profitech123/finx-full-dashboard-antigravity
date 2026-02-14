"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileText, Briefcase, Globe, Building } from "lucide-react"

const checklists = {
    salaried: [
        { id: "jid", label: "Passport, Visa & Emirates ID Copy", required: true },
        { id: "salary_cert", label: "Salary Certificate (Addressed to Bank)", required: true },
        { id: "payslips", label: "Last 3 Months Pay Slips", required: true },
        { id: "bank_stmts", label: "Last 6 Months Personal Bank Statements", required: true },
        { id: "liability", label: "Liability Letter (if applicable)", required: false },
        { id: "rental", label: "Tenancy Contract (if applicable)", required: false },
    ],
    self_employed: [
        { id: "jid_self", label: "Passport, Visa & Emirates ID Copy", required: true },
        { id: "trade_license", label: "Trade License Copy (min 3 years)", required: true },
        { id: "moa", label: "MOA / Power of Attorney", required: true },
        { id: "audit", label: "Audited Financials (Last 2 Years)", required: false },
        { id: "comp_bank", label: "Last 6 Months Company Bank Statements", required: true },
        { id: "pers_bank", label: "Last 6 Months Personal Bank Statements", required: true },
        { id: "vat", label: "VAT Certificate & Returns (Last 4 Quarters)", required: true },
    ],
    non_resident: [
        { id: "pp_nr", label: "Passport Copy", required: true },
        { id: "bank_nr", label: "Last 6 Months Bank Statements (Home Country)", required: true },
        { id: "credit_report", label: "Credit Bureau Report (Home Country)", required: true },
        { id: "employment", label: "Proof of Employment / Business Ownership", required: true },
        { id: "salary_nr", label: "Salary Certificate / Tax Returns", required: true },
    ]
}

export default function DocumentsChecklistPage() {
    return (
        <div className="flex-1 space-y-6 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Document Checklist</h1>
                    <p className="text-muted-foreground">Requirements for mortgage pre-approval</p>
                </div>
            </div>

            <Tabs defaultValue="salaried" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 max-w-2xl">
                    <TabsTrigger value="salaried" className="gap-2">
                        <Briefcase className="h-4 w-4" />
                        Salaried
                    </TabsTrigger>
                    <TabsTrigger value="self_employed" className="gap-2">
                        <Building className="h-4 w-4" />
                        Self-Employed
                    </TabsTrigger>
                    <TabsTrigger value="non_resident" className="gap-2">
                        <Globe className="h-4 w-4" />
                        Non-Resident
                    </TabsTrigger>
                </TabsList>

                {Object.entries(checklists).map(([key, items]) => (
                    <TabsContent key={key} value={key}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="capitalize">{key.replace('_', '-')} Applicant Requirements</CardTitle>
                                <CardDescription>Ensure all documents are clear and valid</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ScrollArea className="h-[400px] pr-4">
                                    <div className="space-y-4">
                                        {items.map((item) => (
                                            <div key={item.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                                                <Checkbox id={item.id} className="mt-1" />
                                                <div className="grid gap-1.5 leading-none">
                                                    <label
                                                        htmlFor={item.id}
                                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                    >
                                                        {item.label}
                                                    </label>
                                                    {item.required && (
                                                        <p className="text-xs text-muted-foreground text-orange-600 font-medium">
                                                            Required
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                        </Card>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    )
}
