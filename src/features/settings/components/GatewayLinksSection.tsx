"use client";

import { useState } from "react";
import { SettingsSection } from "./SettingsPrimitives";

interface Gateway {
  id: string;
  label: string;
  hint: string;
  placeholder: string;
  flag: string;
}

const GATEWAYS: Gateway[] = [
  {
    id: "razorpay",
    label: "Razorpay",
    hint: "rzp.io/l/Ã¢â‚¬Â¦",
    placeholder: "https://rzp.io/l/your-link",
    flag: "Ã°Å¸â€¡Â®Ã°Å¸â€¡Â³",
  },
  {
    id: "instamojo",
    label: "Instamojo",
    hint: "imjo.in/Ã¢â‚¬Â¦",
    placeholder: "https://imjo.in/your-link",
    flag: "Ã°Å¸â€¡Â®Ã°Å¸â€¡Â³",
  },
  {
    id: "cashfree",
    label: "Cashfree",
    hint: "payments.cashfree.com/Ã¢â‚¬Â¦",
    placeholder: "https://payments.cashfree.com/forms/your-link",
    flag: "Ã°Å¸â€¡Â®Ã°Å¸â€¡Â³",
  },
  {
    id: "stripe",
    label: "Stripe",
    hint: "buy.stripe.com/Ã¢â‚¬Â¦",
    placeholder: "https://buy.stripe.com/your-link",
    flag: "Ã°Å¸Å’Â",
  },
  {
    id: "paypal",
    label: "PayPal",
    hint: "paypal.me/Ã¢â‚¬Â¦",
    placeholder: "https://paypal.me/yourname",
    flag: "Ã°Å¸Å’Â",
  },
  {
    id: "gumroad",
    label: "Gumroad",
    hint: "gumroad.com/l/Ã¢â‚¬Â¦",
    placeholder: "https://gumroad.com/l/your-product",
    flag: "Ã°Å¸Å’Â",
  },
];

export function GatewayLinksSection() {
  const [links, setLinks] = useState<Record<string, string>>(
    Object.fromEntries(GATEWAYS.map((g) => [g.id, ""])),
  );
  const [active, setActive] = useState<Record<string, boolean>>(
    Object.fromEntries(GATEWAYS.map((g) => [g.id, false])),
  );

  function setLink(id: string, val: string) {
    setLinks((prev) => ({ ...prev, [id]: val }));
    if (val) setActive((prev) => ({ ...prev, [id]: true }));
  }

  function toggleActive(id: string) {
    setActive((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <SettingsSection
      title="External Checkout Links"
      description="Paste your payment gateway checkout URL. Buyers pay you directly Ã¢â‚¬â€ 0% commission."
    >
      <div className="divide-y divide-border-subtle">
        {GATEWAYS.map((gw) => (
          <div key={gw.id} className="px-6 py-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-base">{gw.flag}</span>
                <span className="text-sm font-medium text-text-primary">
                  {gw.label}
                </span>
                <span className="font-mono text-xs text-text-subtle">
                  {gw.hint}
                </span>
              </div>
              {/* Active toggle Ã¢â‚¬â€ only show when a URL is entered */}
              {links[gw.id] && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={active[gw.id]}
                  onClick={() => toggleActive(gw.id)}
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${active[gw.id] ? "bg-brand" : "bg-border-default"}`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform ${active[gw.id] ? "translate-x-4" : "translate-x-0.5"}`}
                  />
                </button>
              )}
            </div>
            <input
              type="url"
              value={links[gw.id]}
              onChange={(e) => setLink(gw.id, e.target.value)}
              placeholder={gw.placeholder}
              className="mt-2.5 w-full rounded-lg border border-border-default bg-surface-panel px-3 py-2 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
        ))}
      </div>
      <div className="flex justify-end px-6 py-4">
        <button
          type="button"
          className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Save all links
        </button>
      </div>
    </SettingsSection>
  );
}
