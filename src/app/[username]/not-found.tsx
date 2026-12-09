import Link from "next/link";

export default function PublicProfileNotFound() {
  return (
    <main className="min-h-screen w-full bg-[#FAF8F5] text-[#18181B] flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-md space-y-5">
        <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-black/70">
          CrowdUp
        </span>
        <h1 className="text-3xl font-bold tracking-tight">
          This page doesn&apos;t exist yet
        </h1>
        <p className="text-sm text-black/65 leading-relaxed">
          The handle you visited hasn&apos;t been claimed or published yet. Want
          to make it yours?
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/signup"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#18181B] px-5 text-sm font-semibold text-white hover:bg-black/85 transition-colors"
          >
            Claim this handle
          </Link>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#18181B] hover:bg-black/5 transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
