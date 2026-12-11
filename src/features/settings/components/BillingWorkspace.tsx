"use client";

import { useState } from "react";
import { ArrowLeft, Check, CreditCard, Lock, Smartphone } from "lucide-react";
import {
  BILLING_COPY,
  BILLING_PLANS,
  getBillingPlan,
  type BillingCycle,
  type BillingPlanId,
  type PaymentMethodId,
} from "@/features/settings/constants";
import { formatINR as formatInr } from "@/lib/format";

interface BillingWorkspaceProps {
  currentPlan: BillingPlanId;
}

export function BillingWorkspace({ currentPlan }: BillingWorkspaceProps) {
  const [step, setStep] = useState<"plans" | "checkout">("plans");
  const [selectedPlanId, setSelectedPlanId] =
    useState<BillingPlanId>("creator");
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("upi");
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [trialStarted, setTrialStarted] = useState(false);

  const selectedPlan = getBillingPlan(selectedPlanId);
  const monthlyRate =
    cycle === "annual"
      ? selectedPlan.annualMonthlyInr
      : selectedPlan.monthlyPriceInr;
  const billedTotal = cycle === "annual" ? monthlyRate * 12 : monthlyRate;
  const discountFactor = appliedCoupon ? 0.8 : 1;
  const finalTotal = Math.round(billedTotal * discountFactor);

  const [trialEndDate] = useState(() =>
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  );

  function handleSelectPlan(planId: BillingPlanId) {
    if (planId === currentPlan) return;
    setSelectedPlanId(planId);
    setTrialStarted(false);
    setStep("checkout");
  }

  function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = couponCode.trim().toUpperCase();
    if (!cleaned) return;
    setAppliedCoupon(cleaned);
  }

  if (step === "plans") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
              {BILLING_COPY.selectPlan.title}
            </h2>
            <p className="mt-1 text-xs text-text-muted">
              {BILLING_COPY.selectPlan.subtitle}
            </p>
          </div>

          {/* Monthly / Annual Cycle Switch */}
          <div className="inline-flex self-start rounded-xl border border-border-subtle bg-surface-panel p-1 text-xs">
            <button
              type="button"
              onClick={() => setCycle("monthly")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                cycle === "monthly"
                  ? "bg-surface-card text-text-primary shadow-2xs"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setCycle("annual")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                cycle === "annual"
                  ? "bg-surface-card text-text-primary shadow-2xs"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              <span>Annual</span>
              <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {BILLING_COPY.selectPlan.annualSaveBadge}
              </span>
            </button>
          </div>
        </div>

        {/* 3-Column Plan Cards */}
        <div className="grid gap-5 md:grid-cols-3 items-stretch">
          {BILLING_PLANS.map((plan) => {
            const isCurrent = plan.id === currentPlan;
            const displayMonthly =
              cycle === "annual" ? plan.annualMonthlyInr : plan.monthlyPriceInr;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-colors ${
                  plan.recommended
                    ? "border-rose-500/60 bg-rose-500/[0.04] dark:bg-rose-500/[0.06] shadow-sm"
                    : "border-border-subtle bg-surface-card"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-rose-600 px-3 py-0.5 text-[11px] font-semibold text-white whitespace-nowrap shadow-xs">
                    {BILLING_COPY.selectPlan.recommendedBadge}
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-text-primary">
                      {plan.name}
                    </h3>
                    {isCurrent && (
                      <span className="rounded-full border border-border-subtle bg-surface-panel px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                        Active
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-text-muted">{plan.tagline}</p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-bold tracking-tight text-text-primary tabular-nums">
                      {formatInr(displayMonthly)}
                    </span>
                    <span className="text-xs text-text-muted">/mo</span>
                  </div>
                  <p className="mt-1 text-[11px] text-text-muted">
                    {plan.monthlyPriceInr === 0
                      ? "Free forever"
                      : cycle === "annual"
                        ? `Billed annually (${formatInr(plan.annualMonthlyInr * 12)}/yr), or ${formatInr(plan.monthlyPriceInr)} monthly`
                        : `Billed monthly, or ${formatInr(plan.annualMonthlyInr)}/mo annually`}
                  </p>

                  <button
                    type="button"
                    disabled={isCurrent}
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`mt-5 w-full h-10 rounded-full text-xs font-semibold transition-colors ${
                      isCurrent
                        ? "border border-border-default bg-surface-panel text-text-muted cursor-default"
                        : plan.recommended
                          ? "bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                          : "bg-[#161514] dark:bg-white text-white dark:text-[#161514] hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white cursor-pointer"
                    }`}
                  >
                    {isCurrent ? "Current plan" : plan.ctaLabel}
                  </button>
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <p className="text-[11px] font-semibold text-text-primary">
                    {plan.featuresHeading}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-text-secondary"
                      >
                        <Check className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Ã¢â€â‚¬Ã¢â€â‚¬ Step 2: 2-Column Checkout Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setStep("plans")}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{BILLING_COPY.checkout.backToPlans}</span>
      </button>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px] items-start">
        {/* Left: Trial Header + Billing Cycle + Payment Method */}
        <div className="space-y-4">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-text-primary">
              {BILLING_COPY.checkout.trialHeadingPrefix} {selectedPlan.name}{" "}
              {BILLING_COPY.checkout.trialHeadingSuffix}
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {BILLING_COPY.checkout.trialBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-[11px] text-text-muted"
                >
                  <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Billing Cycle Cards */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-text-primary">
              {BILLING_COPY.checkout.billingCycleHeading}
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCycle("monthly")}
                className={`rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                  cycle === "monthly"
                    ? "border-rose-600 bg-rose-500/[0.04]"
                    : "border-border-subtle bg-surface-card hover:border-border-default"
                }`}
              >
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-xl font-bold text-text-primary tabular-nums">
                    {formatInr(selectedPlan.monthlyPriceInr)}
                  </span>
                  <span className="text-xs text-text-muted">/mo</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-text-primary">
                  Monthly
                </p>
                <p className="mt-0.5 text-[11px] text-text-muted">
                  {formatInr(selectedPlan.monthlyPriceInr)}/month after trial
                </p>
              </button>

              <button
                type="button"
                onClick={() => setCycle("annual")}
                className={`relative rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                  cycle === "annual"
                    ? "border-rose-600 bg-rose-500/[0.04]"
                    : "border-border-subtle bg-surface-card hover:border-border-default"
                }`}
              >
                <span className="absolute top-3 right-3 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                  {BILLING_COPY.selectPlan.annualSaveBadge}
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-xl font-bold text-text-primary tabular-nums">
                    {formatInr(selectedPlan.annualMonthlyInr)}
                  </span>
                  <span className="text-xs text-text-muted">/mo</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-text-primary">
                  Annual
                </p>
                <p className="mt-0.5 text-[11px] text-text-muted">
                  {formatInr(selectedPlan.annualMonthlyInr * 12)}/year after
                  trial
                </p>
              </button>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-text-primary">
              {BILLING_COPY.checkout.paymentHeading}
            </h3>
            <div className="rounded-2xl border border-border-subtle bg-surface-card p-4 space-y-3">
              <div className="inline-flex rounded-xl border border-border-subtle bg-surface-panel p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("upi")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    paymentMethod === "upi"
                      ? "bg-surface-card text-text-primary shadow-2xs"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>UPI</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    paymentMethod === "card"
                      ? "bg-surface-card text-text-primary shadow-2xs"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Card</span>
                </button>
              </div>

              {paymentMethod === "upi" ? (
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-text-secondary">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="h-9 w-full rounded-xl border border-border-default bg-surface-panel px-3 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-rose-600 focus:outline-none"
                  />
                  <p className="text-[11px] text-text-muted">
                    Ã¢â€šÂ¹0 charged today. Autopay mandate activates after
                    7-day trial.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Card number"
                    aria-label="Card number"
                    className="h-9 w-full rounded-xl border border-border-default bg-surface-panel px-3 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-rose-600 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM / YY"
                      aria-label="Expiration date"
                      className="h-9 w-full rounded-xl border border-border-default bg-surface-panel px-3 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-rose-600 focus:outline-none"
                    />
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="CVC"
                      aria-label="Security code"
                      className="h-9 w-full rounded-xl border border-border-default bg-surface-panel px-3 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-rose-600 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sticky Summary Card */}
        <aside className="rounded-2xl border border-border-subtle bg-surface-card p-4 sm:p-5 space-y-3 lg:sticky lg:top-6">
          <h3 className="font-display text-base font-bold text-text-primary">
            {BILLING_COPY.checkout.summaryHeading}
          </h3>

          <div className="flex items-start justify-between gap-3 text-xs">
            <div>
              <p className="font-semibold text-text-primary">
                CrowdUp {selectedPlan.name}
              </p>
              <p className="text-[11px] text-text-muted capitalize">
                {cycle} billing
              </p>
            </div>
            <div className="text-right">
              <p className="line-through text-text-subtle tabular-nums">
                {formatInr(billedTotal)}
              </p>
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                Free for 7 days
              </p>
            </div>
          </div>

          {!showCoupon ? (
            <button
              type="button"
              onClick={() => setShowCoupon(true)}
              className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              {BILLING_COPY.checkout.couponToggle}
            </button>
          ) : (
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder={BILLING_COPY.checkout.couponPlaceholder}
                className="h-8 flex-1 rounded-lg border border-border-default bg-surface-panel px-2.5 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-rose-600 focus:outline-none"
              />
              <button
                type="submit"
                className="h-8 rounded-lg border border-border-default bg-surface-panel px-3 text-xs font-medium text-text-primary hover:bg-surface-subtle cursor-pointer"
              >
                {BILLING_COPY.checkout.couponApply}
              </button>
            </form>
          )}

          {appliedCoupon && (
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
              Coupon <code className="font-mono">{appliedCoupon}</code> applied
              (20% off after trial)
            </p>
          )}

          <div className="border-t border-border-subtle pt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between text-text-muted">
              <span>Due on {trialEndDate}</span>
              <span className="font-mono tabular-nums text-text-primary">
                {formatInr(finalTotal)}/{cycle === "annual" ? "yr" : "mo"}
              </span>
            </div>
            <div className="flex items-center justify-between font-semibold text-text-primary text-sm">
              <span>{BILLING_COPY.checkout.dueTodayLabel}</span>
              <span className="font-mono tabular-nums">Ã¢â€šÂ¹0.00</span>
            </div>
          </div>

          <p className="text-[11px] text-text-muted leading-relaxed">
            {BILLING_COPY.checkout.disclaimer}
          </p>

          <button
            type="button"
            onClick={() => setTrialStarted(true)}
            className="w-full h-10 rounded-full bg-[#161514] dark:bg-white text-white dark:text-[#161514] hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>
              {trialStarted
                ? "Checkout ready (gateway pending)"
                : BILLING_COPY.checkout.startTrialCta}
            </span>
          </button>

          {trialStarted && (
            <p className="text-[11px] text-center text-text-muted">
              Payment gateway integration (Razorpay / Stripe) will activate this
              7-day trial.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
