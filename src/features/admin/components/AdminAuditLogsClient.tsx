"use client";

import { useEffect, useState } from "react";
import type { AdminAuditLogRecord } from "@/types/admin";

export function AdminAuditLogsClient() {
  const [logs, setLogs] = useState<AdminAuditLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [warning, setWarning] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/audit-logs?limit=100")
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        setLogs(json.data ?? []);
        setWarning(json.warning ?? null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-4">
      {warning && (
        <div className="rounded-xl bg-sushi-warning-bg border border-border-subtle p-4 text-xs text-text-secondary">
          {warning} â€” Run{" "}
          <code className="font-mono">docs/sql/admin_schema.sql</code> in
          Supabase to enable audit logging.
        </div>
      )}

      <div className="rounded-2xl bg-surface-card border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-subtle text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Admin</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target</th>
                <th className="py-3 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-text-muted">
                    Loading audit logsâ€¦
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-text-muted">
                    No admin actions recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-surface-subtle/50">
                    <td className="py-3 px-4 text-xs text-text-secondary whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-xs text-text-primary">
                      {log.admin_email ?? log.admin_id}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-subtle font-mono text-xs text-text-primary">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-text-primary">
                      <span className="text-text-muted">
                        {log.target_type}:
                      </span>{" "}
                      <span className="font-mono">
                        {log.target_label ?? log.target_id}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-text-muted font-mono max-w-xs truncate">
                      {Object.keys(log.metadata ?? {}).length > 0
                        ? JSON.stringify(log.metadata)
                        : "â€”"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
