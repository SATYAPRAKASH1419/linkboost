'use client';

import { useState } from 'react';
import { SettingsSection } from '../shared/SettingsSection';
import { SettingsRow } from '../shared/SettingsRow';

interface NotificationItem {
  id: string;
  label: string;
  description: string;
  defaultOn: boolean;
}

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'new_lead',
    label: 'New lead submitted',
    description: 'Email when someone fills a capture block on your page.',
    defaultOn: true,
  },
  {
    id: 'new_order',
    label: 'New order / booking',
    description: 'Email when a buyer completes a purchase through your link.',
    defaultOn: true,
  },
  {
    id: 'delivery_failure',
    label: 'Delivery failures',
    description: 'Alert when a gated PDF or digital product fails to send.',
    defaultOn: true,
  },
];

export function NotificationsSection() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, n.defaultOn]))
  );

  function toggle(id: string) {
    setPrefs((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <SettingsSection
      title="Email Notifications"
      description="Choose which events send you an email."
    >
      {NOTIFICATIONS.map((n) => (
        <SettingsRow key={n.id} label={n.label} description={n.description}>
          <button
            type="button"
            role="switch"
            aria-checked={prefs[n.id]}
            onClick={() => toggle(n.id)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${prefs[n.id] ? 'bg-brand' : 'bg-border-default'}`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform ${prefs[n.id] ? 'translate-x-4' : 'translate-x-0.5'}`}
            />
          </button>
        </SettingsRow>
      ))}
    </SettingsSection>
  );
}
