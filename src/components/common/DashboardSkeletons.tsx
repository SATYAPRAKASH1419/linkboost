import { CrowdUpSkeletonOverlay } from "@/components/ui/CrowdUpLoader";

export function DashboardShellSkeleton() {
  return (
    <CrowdUpSkeletonOverlay size={52}>
      <div className="min-h-screen bg-surface-panel flex">
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border-subtle bg-surface-card p-4 gap-4">
          <div className="h-8 w-28 rounded-lg bg-surface-panel animate-pulse" />
          <div className="space-y-2 pt-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-full rounded-xl bg-surface-panel animate-pulse"
              />
            ))}
          </div>
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 border-b border-border-subtle bg-surface-card px-6 flex items-center justify-between">
            <div className="h-5 w-32 rounded-md bg-surface-panel animate-pulse" />
            <div className="h-8 w-8 rounded-full bg-surface-panel animate-pulse" />
          </header>
          <main className="p-6">
            <DashboardHomeSkeleton showLoader={false} />
          </main>
        </div>
      </div>
    </CrowdUpSkeletonOverlay>
  );
}

export function DashboardHomeSkeleton({
  showLoader = true,
}: {
  showLoader?: boolean;
}) {
  const skeleton = (
    <div className="space-y-6 animate-pulse">
      <div className="h-28 rounded-2xl border border-border-subtle bg-surface-card" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-2xl border border-border-subtle bg-surface-card"
          />
        ))}
      </div>
      <div className="h-64 rounded-2xl border border-border-subtle bg-surface-card" />
    </div>
  );

  if (!showLoader) return skeleton;
  return <CrowdUpSkeletonOverlay size={48}>{skeleton}</CrowdUpSkeletonOverlay>;
}

export function EditorWorkspaceSkeleton() {
  return (
    <CrowdUpSkeletonOverlay size={52}>
      <div className="h-dvh w-screen flex flex-col bg-[#F3F1EC] dark:bg-[#111113] overflow-hidden animate-pulse">
        {/* Studio Header Skeleton */}
        <header className="min-h-14 sm:h-14 shrink-0 px-4 sm:px-5 lg:px-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 sm:gap-x-6 lg:gap-x-8 bg-white/90 dark:bg-[#17171A]/90 border-b border-stone-200/80 dark:border-zinc-800">
          <div className="order-1 h-13 sm:h-auto flex items-center">
            <div className="h-6 sm:h-7 w-28 rounded-lg bg-stone-200/80 dark:bg-zinc-800" />
          </div>
          <div className="order-3 sm:order-2 w-full sm:w-auto -mx-4 px-4 sm:mx-0 sm:px-0 py-2.5 sm:py-0 border-t sm:border-t-0 border-stone-200/70 dark:border-zinc-800/80 flex items-center justify-between sm:justify-center gap-4 sm:gap-5 lg:gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-4 w-14 rounded-md bg-stone-200/80 dark:bg-zinc-800"
              />
            ))}
          </div>
          <div className="order-2 sm:order-3 flex items-center gap-2">
            <div className="lg:hidden h-8 w-16 rounded-xl bg-stone-200/80 dark:bg-zinc-800" />
            <div className="h-8 w-24 rounded-xl bg-stone-300/80 dark:bg-zinc-700" />
          </div>
        </header>

        {/* Main Studio Workspace Skeleton */}
        <div className="flex-1 min-h-0 flex relative overflow-hidden">
          {/* Center Canvas Desk Skeleton */}
          <main className="hidden lg:flex flex-1 min-w-0 relative items-center justify-center overflow-hidden studio-desk-light">
            {/* Left Floating Tool Rail Skeleton */}
            <div className="absolute left-5 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 p-1.5 rounded-2xl bg-white/95 dark:bg-[#18181B]/95 border border-stone-200/80 dark:border-zinc-800">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-xl bg-stone-200/70 dark:bg-zinc-800"
                />
              ))}
            </div>

            {/* Center Device Mockup Skeleton */}
            <div className="w-[260px] h-[min(540px,calc(100vh-140px))] rounded-[40px] bg-white/80 dark:bg-[#18181B] border border-stone-200/80 dark:border-zinc-800 p-5 flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-stone-200/80 dark:bg-zinc-800 mt-4" />
              <div className="h-4 w-28 rounded-md bg-stone-200/80 dark:bg-zinc-800" />
              <div className="h-3 w-40 rounded-md bg-stone-200/60 dark:bg-zinc-800/70" />
              <div className="w-full space-y-2.5 mt-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-11 w-full rounded-2xl bg-stone-200/70 dark:bg-zinc-800"
                  />
                ))}
              </div>
            </div>

            {/* Bottom Floating Bar Skeleton */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 h-11 w-[420px] rounded-2xl bg-white/95 dark:bg-[#18181B]/95 border border-stone-200/80 dark:border-zinc-800" />
          </main>

          {/* Right Inspector Panel Skeleton */}
          <aside className="w-full lg:w-[400px] shrink-0 bg-white dark:bg-[#17171A] border-l border-stone-200/80 dark:border-zinc-800 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="h-6 w-32 rounded-lg bg-stone-200/80 dark:bg-zinc-800" />
              <div className="h-8 w-24 rounded-xl bg-stone-200/80 dark:bg-zinc-800" />
            </div>
            <div className="h-10 w-full rounded-xl bg-stone-100 dark:bg-zinc-900" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-20 w-full rounded-2xl bg-stone-100/90 dark:bg-zinc-900 border border-stone-200/60 dark:border-zinc-800"
                />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </CrowdUpSkeletonOverlay>
  );
}
