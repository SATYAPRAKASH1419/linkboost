import { Suspense } from "react";
import { CrowdUpLoadingScreen } from "@/components/ui/CrowdUpLoader";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminSession } from "@/server/services/adminService";
import { AdminShell } from "@/features/admin/components/AdminShell";

async function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  await connection();
  const { user, isAdmin } = await getAdminSession();

  if (!user) {
    redirect("/login?next=/admin");
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-panel p-4">
        <div className="max-w-md w-full rounded-2xl bg-surface-card border border-border-subtle p-6 space-y-4 shadow-sm">
          <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-sushi-error-bg text-sushi-error">
            403 Â· Forbidden
          </div>
          <h1 className="text-xl font-semibold text-text-primary">
            Admin access required
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            Your account (
            <span className="font-mono text-xs">{user.email}</span>) does not
            have admin privileges. To grant access, set{" "}
            <code className="px-1.5 py-0.5 rounded bg-surface-subtle text-xs font-mono">
              role = &apos;admin&apos;
            </code>{" "}
            on your row in <code className="font-mono text-xs">profiles</code>{" "}
            or add your email to{" "}
            <code className="font-mono text-xs">ADMIN_EMAILS</code>.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-hover transition-colors"
            >
              Go to Dashboard
            </Link>
            <form action="/api/auth/signout" method="post">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg border border-border-default text-sm font-medium text-text-secondary hover:text-text-primary cursor-pointer"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return <AdminShell admin={user}>{children}</AdminShell>;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <CrowdUpLoadingScreen
          size={64}
          caption="Loading admin consoleâ€¦"
          className="min-h-screen bg-surface-panel"
        />
      }
    >
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
