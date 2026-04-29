export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50 p-6">
      <div className="w-full max-w-sm space-y-8 bg-background p-8 rounded-xl shadow-lg border border-border">
        {children}
      </div>
    </div>
  )
}
