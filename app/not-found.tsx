import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileQuestion } from "lucide-react"

export default function NotFound() {
    return (
        <div className="flex h-[80vh] flex-col items-center justify-center space-y-4 text-center">
            <div className="rounded-full bg-muted p-4">
                <FileQuestion className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Page Not Found</h2>
            <p className="text-lg text-muted-foreground max-w-sm mx-auto">
                The page you are looking for doesn't exist or has been moved.
            </p>
            <div className="flex items-center gap-2 mt-4">
                <Button asChild variant="default">
                    <Link href="/">Go to Dashboard</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/help">Visit Help Center</Link>
                </Button>
            </div>
        </div>
    )
}
