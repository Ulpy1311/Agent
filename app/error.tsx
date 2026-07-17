"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error)
    }
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
          Error
        </span>
        <h1 className="font-display text-5xl lg:text-6xl tracking-tight mb-6">
          Something went wrong.
        </h1>
        <p className="text-muted-foreground mb-8">
          An unexpected error occurred. Please try again, or come back later.
        </p>
        {error.digest && (
          <p className="font-mono text-xs text-muted-foreground mb-8">
            Reference: {error.digest}
          </p>
        )}
        <Button
          size="lg"
          onClick={() => unstable_retry()}
          className="bg-foreground hover:bg-foreground/90 text-background rounded-full"
        >
          Try again
        </Button>
      </div>
    </div>
  )
}
