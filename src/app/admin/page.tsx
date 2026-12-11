import { AdminOverviewClient } from "@/features/admin/components/AdminOverviewClient";

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
          Platform Overview
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Monitor creator signups, page moderation status, plans, and open abuse
          reports.
        </p>
      </div>
      <AdminOverviewClient />
    </div>
  );
}
