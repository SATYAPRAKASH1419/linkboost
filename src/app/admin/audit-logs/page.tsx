import { AdminAuditLogsClient } from "@/features/admin/components/AdminAuditLogsClient";

export default function AdminAuditLogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
          Admin Audit Log
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Immutable record of moderation actions, plan changes, and account
          deletions.
        </p>
      </div>
      <AdminAuditLogsClient />
    </div>
  );
}
