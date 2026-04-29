import Link from "next/link"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-muted/50">
      <aside className="w-64 border-r border-border bg-background hidden md:block">
        <div className="p-6">
          <Link href="/" className="text-xl font-bold tracking-tight">App Logo</Link>
        </div>
        <nav className="mt-6 px-4 space-y-1">
          <Link
            href="/overview"
            className="block px-4 py-2 text-sm font-medium rounded-md bg-accent text-accent-foreground"
          >
            Overview
          </Link>
          <Link
            href="#"
            className="block px-4 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Analytics
          </Link>
          <Link
            href="#"
            className="block px-4 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Settings
          </Link>
        </nav>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-8">
          <h2 className="text-sm font-medium text-muted-foreground">Dashboard / Overview</h2>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-muted border border-border" />
          </div>
        </header>
        <main className="p-8 flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
