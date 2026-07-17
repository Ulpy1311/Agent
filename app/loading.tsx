export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Loading
        </span>
      </div>
    </div>
  )
}
