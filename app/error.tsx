"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle, RotateCcw } from "lucide-react"

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error)
    }, [error])

    return (
        <div className="flex h-[80vh] flex-col items-center justify-center space-y-4 text-center">
            <div className="rounded-full bg-red-100 p-4">
                <AlertCircle className="h-12 w-12 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-red-900">Something went wrong!</h2>
            <p className="text-lg text-muted-foreground max-w-sm mx-auto">
                We encountered an unexpected error. Our team has been notified.
            </p>

            {process.env.NODE_ENV === 'development' && (
                <div className="bg-muted p-4 rounded-md max-w-lg text-left overflow-auto max-h-48 text-xs font-mono mb-4 w-full">
                    <p className="font-bold mb-1">Error Details:</p>
                    {error.message}
                    {error.digest && <p className="mt-1 text-muted-foreground">Digest: {error.digest}</p>}
                </div>
            )}

            <div className="flex items-center gap-2 mt-4">
                <Button onClick={() => reset()} variant="default">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Try again
                </Button>
                <Button onClick={() => window.location.href = '/'} variant="outline">
                    Return Home
                </Button>
            </div>
        </div>
    )
}
