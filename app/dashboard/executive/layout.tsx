import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Executive Dashboard | FINX CRM",
    description: "Real-time business intelligence and performance metrics.",
}

export default function ExecutiveLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return children
}
