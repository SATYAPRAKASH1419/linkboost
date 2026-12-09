"use client";

import { useCallback, useEffect, useState } from "react";
import type { AbuseReportRecord, ReportStatus } from "@/lib/admin/types";

export function AdminReportsClient() {
  const [reports, setReports] = useState<AbuseReportRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | ReportStatus>(
    "open",
  );
  const [loading, setLoading] = useState(true);
  const [warning, setWarning] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadReports = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/reports?status=${statusFilter}`);
      const json = await res.json();
      setReports(json.data ?? []);
      setWarning(json.warning ?? null);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/admin/reports?status=${statusFilter}`)
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        setReports(json.data ?? []);
        setWarning(json.warning ?? null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [statusFilter]);

  async function handleAction(
    report: AbuseReportRecord,
    nextStatus: ReportStatus,
    suspendTarget = false,
  ) {
    setBusyId(report.id);
    try {
      const res = await fetch("/api/admin/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: report.id,
          status: nextStatus,
          suspendTarget,
          suspendReason: suspendTarget
            ? `Abuse report (${report.reason})`
            : undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Failed to update report");
      }
      await loadReports();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to update report");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        {(["open", "resolved", "dismissed", "all"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
              statusFilter === tab
                ? "bg-brand text-white"
                : "bg-surface-card border border-border-subtle text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {warning && (
        <div className="rounded-xl bg-sushi-warning-bg border border-border-subtle p-4 text-xs text-text-secondary">
          {warning} — Run{" "}
          <code className="font-mono">docs/sql/admin_schema.sql</code> in
          Supabase to enable abuse reports.
        </div>
      )}

      <div className="rounded-2xl bg-surface-card border border-border-subtle divide-y divide-border-subtle">
        {loading ? (
          <div className="p-8 text-center text-sm text-text-muted">
            Loading reports…
          </div>
        ) : reports.length === 0 ? (
          <div className="p-8 text-center text-sm text-text-muted">
            No {statusFilter === "all" ? "" : statusFilter} abuse reports found.
          </div>
        ) : (
          reports.map((report) => {
            const isBusy = busyId === report.id;
            return (
              <div
                key={report.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={`/${report.target_username}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm font-semibold text-brand hover:underline"
                    >
                      /{report.target_username}
                    </a>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${
                        report.status === "open"
                          ? "bg-sushi-warning-bg text-sushi-warning"
                          : report.status === "resolved"
                            ? "bg-sushi-success-bg text-sushi-success"
                            : "bg-surface-subtle text-text-muted"
                      }`}
                    >
                      {report.status}
                    </span>
                    <span className="text-xs text-text-muted">
                      {new Date(report.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-text-primary">
                    {report.reason}
                  </p>
                  {report.details && (
                    <p className="text-xs text-text-secondary">
                      {report.details}
                    </p>
                  )}
                  {report.reporter_email && (
                    <p className="text-[11px] text-text-muted">
                      Reported by: {report.reporter_email}
                    </p>
                  )}
                </div>

                {report.status === "open" && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        void handleAction(report, "resolved", true)
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-sushi-error text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      Suspend &amp; Resolve
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        void handleAction(report, "resolved", false)
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-sushi-success-bg text-sushi-success hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      Resolve
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        void handleAction(report, "dismissed", false)
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border border-border-default text-text-secondary hover:text-text-primary disabled:opacity-50 cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
