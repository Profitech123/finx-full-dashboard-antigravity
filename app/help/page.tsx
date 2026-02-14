"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Mail, Phone, ExternalLink, FileText, Video } from "lucide-react"

export default function HelpPage() {
    return (
        <div className="flex-1 space-y-6 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Help Center</h1>
                    <p className="text-muted-foreground">Find answers and support for FINX CRM</p>
                </div>
            </div>

            {/* Support Search */}
            <div className="relative max-w-xl mx-auto mb-8">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                    placeholder="Search for help (e.g., 'How to convert lead', 'Email settings')..."
                    className="pl-10 h-12 text-lg shadow-sm"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Contact Support */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Phone className="h-5 w-5 text-primary" />
                            Contact Support
                        </CardTitle>
                        <CardDescription>Direct line to IT assistance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm font-medium">support@finx.ae</span>
                            </div>
                            <Button variant="ghost" size="sm" className="h-8">Copy</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm font-medium">+971 4 123 4567</span>
                            </div>
                            <Button variant="ghost" size="sm" className="h-8">Call</Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            Available Sunday - Thursday, 9:00 AM - 6:00 PM
                        </p>
                    </CardContent>
                </Card>

                {/* Quick Resources */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            Resources
                        </CardTitle>
                        <CardDescription>Guides and documentation</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start" asChild>
                            <a href="#">
                                <FileText className="mr-2 h-4 w-4" />
                                User Guide (PDF)
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-start" asChild>
                            <a href="#">
                                <Video className="mr-2 h-4 w-4" />
                                Video Tutorials
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-start" asChild>
                            <a href="#">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                FINX Knowledge Base
                            </a>
                        </Button>
                    </CardContent>
                </Card>

                {/* System Status */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            System Status
                        </CardTitle>
                        <CardDescription>Current operational status</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span>CRM Core</span>
                            <span className="text-green-600 font-medium">Operational</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span>Email Services</span>
                            <span className="text-green-600 font-medium">Operational</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span>Lenddoo API</span>
                            <span className="text-green-600 font-medium">Operational</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span>DLD Integration</span>
                            <span className="text-yellow-600 font-medium">Maintenance</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* FAQs */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>How do I reset my password?</AccordionTrigger>
                        <AccordionContent>
                            Go to the login page and click "Forgot Password". Enter your registered email address, and you will receive a reset link. If you don't receive it within 5 minutes, please check your spam folder or contact support.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Why can't I see all leads?</AccordionTrigger>
                        <AccordionContent>
                            Access to leads is role-based. If you are an Agent, you can only view leads assigned to you. If you believe there is an error, please contact your team manager to check your assignment settings.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>How do I clear the browser cache for the CRM?</AccordionTrigger>
                        <AccordionContent>
                            If you are experiencing display issues, try clearing your cache. On Chrome, press Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac), select "Cached images and files", and click "Clear data". Then refresh the page.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>How often is the property market data updated?</AccordionTrigger>
                        <AccordionContent>
                            Market data in the "Property Market" tool is updated daily at 8:00 AM from the Dubai Land Department open data API. Live listings are updated in real-time.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
    )
}
