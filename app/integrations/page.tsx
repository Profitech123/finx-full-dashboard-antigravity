"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Search, Plug, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react"

const integrations = [
    {
        id: "whatsapp",
        name: "WhatsApp Business",
        description: "Connect with clients directly via WhatsApp for faster communication.",
        category: "Communication",
        status: "connected",
        logo: "💬",
    },
    {
        id: "outlook",
        name: "Microsoft Outlook",
        description: "Sync your emails and calendar events automatically.",
        category: "Productivity",
        status: "connected",
        logo: "📧",
    },
    {
        id: "dld",
        name: "Dubai Land Department",
        description: "Access official property data and transaction history.",
        category: "Government",
        status: "connected",
        logo: "🏛️",
    },
    {
        id: "aecb",
        name: "Al Etihad Credit Bureau",
        description: "Fetch credit reports for mortgage pre-approval checks.",
        category: "Finance",
        status: "disconnected",
        logo: "💳",
    },
    {
        id: "fcm",
        name: "Firebase Cloud Messaging",
        description: "Send push notifications to mobile app users.",
        category: "Developer",
        status: "disconnected",
        logo: "🔥",
    },
    {
        id: "zapier",
        name: "Zapier",
        description: "Automate workflows by connecting to 5000+ apps.",
        category: "Automation",
        status: "disconnected",
        logo: "⚡",
    },
]

export default function IntegrationsPage() {
    return (
        <div className="flex-1 space-y-6 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
                    <p className="text-muted-foreground">Manage your connections with third-party services</p>
                </div>
                <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search integrations..." className="pl-8" />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {integrations.map((integration) => (
                    <Card key={integration.id} className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="text-4xl mb-4">{integration.logo}</div>
                                <Badge variant={integration.status === "connected" ? "default" : "outline"} className={integration.status === "connected" ? "bg-green-600 hover:bg-green-700" : ""}>
                                    {integration.status === "connected" ? "Connected" : "Available"}
                                </Badge>
                            </div>
                            <CardTitle>{integration.name}</CardTitle>
                            <CardDescription className="line-clamp-2">{integration.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="text-sm text-muted-foreground">
                                Category: <span className="font-medium text-foreground">{integration.category}</span>
                            </div>
                        </CardContent>
                        <CardFooter className="pt-2">
                            {integration.status === "connected" ? (
                                <Button variant="outline" className="w-full">
                                    Configure
                                </Button>
                            ) : (
                                <Button className="w-full">
                                    Connect <ExternalLink className="ml-2 h-4 w-4" />
                                </Button>
                            )}
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
