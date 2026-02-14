import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Login | FINX CRM",
    description: "Secure access for FINX Mortgage Advisors",
}

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return children
}
