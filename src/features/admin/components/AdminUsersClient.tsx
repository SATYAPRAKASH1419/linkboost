"use client";

import { useCallback, useEffect, useState } from "react";
import type { AdminUserRecord, UserPlan } from "@/types/admin";

export function AdminUsersClient({
  initialStatus = "all",
}: {
  initialStatus?: string;
}) {
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [planFilter, setPlanFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Suspend modal state
  const [suspendTarget, setSuspendTarget] = useState<AdminUserRecord | null>(
    null,
  );
  const [suspendReason, setSuspendReason] = useState("");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
        status: statusFilter,
        plan: planFilter,
      });
      if (search.trim()) params.set("search", search.trim());

      const res = await fetch(`/api/admin/users?${params.toString()}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Failed to load users");
      }
      setUsers(json.data ?? []);
      setTotal(json.pagination?.total ?? 0);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, planFilter, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchUsers();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  async function handlePlanChange(userId: string, plan: UserPlan) {
    setBusyId(userId);
    try {
      const res = await fetch(`/api/admin/users/${userId}/plan`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Failed to update plan");
      }
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, plan } : u)),
      );
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to update plan");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSuspendSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!suspendTarget || suspendReason.trim().length < 3) return;
    setBusyId(suspendTarget.id);
    try {
      const res = await fetch(`/api/admin/pages/${suspendTarget.id}/suspend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: suspendReason.trim() }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Failed to suspend page");
      }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === suspendTarget.id
            ? {
                ...u,
                status: "suspended",
                suspended_reason: suspendReason.trim(),
                suspended_at: new Date().toISOString(),
              }
            : u,
        ),
      );
      setSuspendTarget(null);
      setSuspendReason("");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to suspend page");
    } finally {
      setBusyId(null);
    }
  }

  async function handleUnsuspend(user: AdminUserRecord) {
    setBusyId(user.id);
    try {
      const res = await fetch(`/api/admin/pages/${user.id}/unsuspend`, {
        method: "POST",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Failed to unsuspend page");
      }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id
            ? {
                ...u,
                status: "active",
                suspended_reason: null,
                suspended_at: null,
              }
            : u,
        ),
      );
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to unsuspend page");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteUser(user: AdminUserRecord) {
    const confirmed = window.confirm(
      `Permanently delete @${user.username || user.email}? This removes their auth account and profile.`,
    );
    if (!confirmed) return;

    setBusyId(user.id);
    try {
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || "Failed to delete user");
      }
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setTotal((t) => Math.max(0, t - 1));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete user");
    } finally {
      setBusyId(null);
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / 20));

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-surface-card border border-border-subtle rounded-2xl p-4">
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          placeholder="Search username, name, email, or categoryâ€¦"
          className="flex-1 min-w-0 px-3.5 py-2 rounded-lg bg-surface-input border border-border-default text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand"
        />

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
            className="px-3 py-2 rounded-lg bg-surface-input border border-border-default text-sm text-text-primary"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            value={planFilter}
            onChange={(e) => {
              setPage(1);
              setPlanFilter(e.target.value);
            }}
            className="px-3 py-2 rounded-lg bg-surface-input border border-border-default text-sm text-text-primary"
          >
            <option value="all">All plans</option>
            <option value="free">Free</option>
            <option value="creator">Creator</option>
            <option value="pro">Pro</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-sushi-error-bg border border-border-subtle p-4 text-sm text-sushi-error">
          {error}
        </div>
      )}

      <div className="rounded-2xl bg-surface-card border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-subtle text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <th className="py-3 px-4">Creator</th>
                <th className="py-3 px-4">Page</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Content</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-text-muted">
                    Loading creatorsâ€¦
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-text-muted">
                    No creators match your current filters.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const isBusy = busyId === user.id;
                  return (
                    <tr key={user.id} className="hover:bg-surface-subtle/50">
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-text-primary">
                          {user.display_name || user.username || "Unnamed"}
                          {user.role === "admin" && (
                            <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-brand-light text-brand uppercase">
                              Admin
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-text-muted">
                          {user.email || "â€”"}
                        </div>
                        {user.category && (
                          <div className="text-[11px] text-text-secondary mt-0.5">
                            {user.category}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        {user.username ? (
                          <a
                            href={`/${user.username}`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs text-brand hover:underline"
                          >
                            /{user.username}
                          </a>
                        ) : (
                          <span className="text-xs text-text-muted">
                            Not claimed
                          </span>
                        )}
                        <div className="text-[11px] text-text-muted mt-0.5">
                          {user.onboarding_completed
                            ? "Onboarded"
                            : "Onboarding pending"}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          aria-label={`Plan for ${user.username || user.email}`}
                          value={user.plan}
                          disabled={isBusy}
                          onChange={(e) =>
                            void handlePlanChange(
                              user.id,
                              e.target.value as UserPlan,
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-surface-input border border-border-default text-xs font-medium text-text-primary disabled:opacity-50"
                        >
                          <option value="free">Free</option>
                          <option value="creator">Creator</option>
                          <option value="pro">Pro</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4">
                        {user.status === "suspended" ? (
                          <div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-sushi-error-bg text-sushi-error">
                              Suspended
                            </span>
                            {user.suspended_reason && (
                              <p
                                className="text-[11px] text-text-muted mt-1 max-w-[180px] truncate"
                                title={user.suspended_reason}
                              >
                                {user.suspended_reason}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-sushi-success-bg text-sushi-success">
                            Active
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-xs text-text-secondary tabular-nums">
                        {user.social_links_count} links Â·{" "}
                        {user.store_items_count} items
                      </td>

                      <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                        {user.status === "suspended" ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUnsuspend(user)}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-sushi-success-bg text-sushi-success hover:opacity-90 disabled:opacity-50 cursor-pointer"
                          >
                            Unsuspend
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy || user.role === "admin"}
                            onClick={() => {
                              setSuspendTarget(user);
                              setSuspendReason("");
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-sushi-warning-bg text-sushi-warning hover:opacity-90 disabled:opacity-40 cursor-pointer"
                          >
                            Suspend
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={isBusy || user.role === "admin"}
                          onClick={() => void handleDeleteUser(user)}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-sushi-error-bg text-sushi-error hover:opacity-90 disabled:opacity-40 cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-border-subtle flex items-center justify-between text-xs text-text-secondary">
          <span>
            Showing {users.length} of {total} creators
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-2.5 py-1 rounded border border-border-default disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <span>
              Page {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1 rounded border border-border-default disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {suspendTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
          <form
            onSubmit={handleSuspendSubmit}
            className="max-w-md w-full rounded-2xl bg-surface-card border border-border-subtle p-6 space-y-4 shadow-lg"
          >
            <h2 className="text-lg font-semibold text-text-primary">
              Suspend @{suspendTarget.username || suspendTarget.email}
            </h2>
            <p className="text-xs text-text-secondary">
              Suspending this page immediately blocks public visitors from
              viewing{" "}
              <span className="font-mono">/{suspendTarget.username}</span> and
              records an entry in the audit log.
            </p>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-primary block">
                Suspension reason
              </label>
              <textarea
                required
                minLength={3}
                rows={3}
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                placeholder="e.g., Phishing links, spam lead capture, or impersonation"
                className="w-full px-3 py-2 rounded-lg bg-surface-input border border-border-default text-sm text-text-primary focus:outline-none focus:border-brand"
              />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSuspendTarget(null)}
                className="px-3.5 py-2 rounded-lg border border-border-default text-xs font-medium text-text-secondary hover:text-text-primary cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  busyId === suspendTarget.id || suspendReason.trim().length < 3
                }
                className="px-3.5 py-2 rounded-lg bg-sushi-error text-white text-xs font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                Confirm Suspend
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
