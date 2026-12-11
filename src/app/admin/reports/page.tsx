import { AdminReportsClient } from "@/features/admin/components/AdminReportsClient";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
          Abuse Reports
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Review flagged creator pages and suspend or dismiss reports with audit
          tracking.
        </p>
      </div>
      <AdminReportsClient />
    </div>
  );
}
