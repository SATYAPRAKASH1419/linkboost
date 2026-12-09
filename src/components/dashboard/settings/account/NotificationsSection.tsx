"use client";

import { useEffect, useState } from "react";
import { SettingsSection } from "../shared/SettingsSection";
import { SettingsRow } from "../shared/SettingsRow";

interface NotificationItem {
  id: string;
  label: string;
  description: string;
  defaultOn: boolean;
}

const STORAGE_KEY = "crowdup:notification-prefs";

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "new_lead",
    label: "New lead submitted",
    description: "Email when someone fills a capture block on your page.",
    defaultOn: true,
  },
  {
    id: "new_order",
    label: "New order / booking",
    description: "Email when a buyer completes a purchase through your link.",
    defaultOn: true,
  },
  {
    id: "delivery_failure",
    label: "Delivery failures",
    description: "Alert when a gated PDF or digital product fails to send.",
    defaultOn: true,
  },
];

const DEFAULT_PREFS = Object.fromEntries(
  NOTIFICATIONS.map((n) => [n.id, n.defaultOn]),
);

export function NotificationsSection() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>(DEFAULT_PREFS);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, boolean>;
          setPrefs((prev) => ({ ...prev, ...parsed }));
        }
      } catch {
        // Ignore malformed storage
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function toggle(id: string) {
    setPrefs((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1600);
      return next;
    });
  }

  return (
    <SettingsSection
      title="Email Notifications"
      description="Choose which events send you an email."
      action={
        savedNotice ? (
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            Saved
          </span>
        ) : null
      }
    >
      {NOTIFICATIONS.map((n) => (
        <SettingsRow key={n.id} label={n.label} description={n.description}>
          <button
            type="button"
            role="switch"
            aria-checked={prefs[n.id]}
            onClick={() => toggle(n.id)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${prefs[n.id] ? "bg-brand" : "bg-border-default"}`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform ${prefs[n.id] ? "translate-x-4" : "translate-x-0.5"}`}
            />
          </button>
        </SettingsRow>
      ))}
    </SettingsSection>
  );
}
