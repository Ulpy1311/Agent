import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
          404
        </span>
        <h1 className="font-display text-6xl lg:text-8xl tracking-tight mb-6">
          Not found
        </h1>
        <p className="text-muted-foreground mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-foreground hover:bg-foreground/90 text-background rounded-full"
        >
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </div>
  )
}
