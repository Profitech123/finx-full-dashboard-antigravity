import { Metadata } from "next"

export const metadata: Metadata = {
    title: "My Work | FINX CRM",
    description: "Daily task management and lead prioritization for advisors.",
}

export default function MyWorkLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return children
}
