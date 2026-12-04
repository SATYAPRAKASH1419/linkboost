export function DashboardShellSkeleton() {
  return (
    <div className="min-h-screen bg-surface-panel flex">
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border-subtle bg-surface-card p-4 gap-4">
        <div className="h-8 w-28 rounded-lg bg-surface-panel animate-pulse" />
        <div className="space-y-2 pt-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-9 w-full rounded-xl bg-surface-panel animate-pulse" />
          ))}
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border-subtle bg-surface-card px-6 flex items-center justify-between">
          <div className="h-5 w-32 rounded-md bg-surface-panel animate-pulse" />
          <div className="h-8 w-8 rounded-full bg-surface-panel animate-pulse" />
        </header>
        <main className="p-6">
          <DashboardHomeSkeleton />
        </main>
      </div>
    </div>
  );
}

export function DashboardHomeSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-28 rounded-2xl border border-border-subtle bg-surface-card" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl border border-border-subtle bg-surface-card" />
        ))}
      </div>
      <div className="h-64 rounded-2xl border border-border-subtle bg-surface-card" />
    </div>
  );
}

export function EditorWorkspaceSkeleton() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px] animate-pulse">
      <div className="space-y-4">
        <div className="h-12 w-56 rounded-xl bg-surface-card border border-border-subtle" />
        <div className="h-36 rounded-2xl bg-surface-card border border-border-subtle" />
        <div className="h-64 rounded-2xl bg-surface-card border border-border-subtle" />
      </div>
      <div className="hidden lg:flex justify-center pt-4">
        <div className="w-[260px] h-[520px] rounded-[40px] bg-surface-card border border-border-subtle" />
      </div>
    </div>
  );
}
