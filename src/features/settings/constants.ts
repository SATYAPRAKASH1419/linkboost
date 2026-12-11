export type BillingPlanId = "free" | "creator" | "pro";
export type BillingCycle = "monthly" | "annual";
export type PaymentMethodId = "upi" | "card";

export interface BillingPlan {
  id: BillingPlanId;
  name: string;
  tagline: string;
  monthlyPriceInr: number;
  annualMonthlyInr: number;
  recommended?: boolean;
  trialDays?: number;
  ctaLabel: string;
  featuresHeading: string;
  features: readonly string[];
}

export const BILLING_PLANS: readonly BillingPlan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Everything you need to launch your CrowdUp page.",
    monthlyPriceInr: 0,
    annualMonthlyInr: 0,
    ctaLabel: "Current plan",
    featuresHeading: "Included on Free:",
    features: [
      "Unlimited links & classic blocks",
      "Curated Studio themes & fonts",
      "Basic 7-day click summary",
      "QR Share Card with CrowdUp mark",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    tagline: "Custom branding, gated PDFs, and zero-fee UPI offers.",
    monthlyPriceInr: 499,
    annualMonthlyInr: 399,
    recommended: true,
    trialDays: 7,
    ctaLabel: "Try free for 7 days",
    featuresHeading: "Everything in Free, plus:",
    features: [
      "Remove CrowdUp footer branding",
      "Custom wallpapers, video & spotlight ticker",
      "Gated PDFs & unlimited lead capture",
      "Sell digital products & 1:1 calls with 0% fee",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Full attribution, pixels, and priority creator tools.",
    monthlyPriceInr: 999,
    annualMonthlyInr: 799,
    trialDays: 7,
    ctaLabel: "Try free for 7 days",
    featuresHeading: "Everything in Creator, plus:",
    features: [
      "All-time Growth & Profile Analytics",
      "Meta Pixel & Google Analytics 4",
      "Segmented CSV exports & ?src= funnels",
      "Priority support & early feature access",
    ],
  },
];

export const BILLING_COPY = {
  selectPlan: {
    title: "Find the plan for you",
    subtitle: "Start with a 7-day free trial on paid plans. Cancel anytime.",
    recommendedBadge: "Recommended",
    annualSaveBadge: "Save 20%",
  },
  checkout: {
    backToPlans: "Back to plans",
    trialHeadingPrefix: "Start a free",
    trialHeadingSuffix: "trial",
    trialBullets: [
      "Free 7-day trial, cancel any time",
      "We'll email you 2 days before trial ends",
      "After the trial ends, you'll be charged automatically",
    ],
    billingCycleHeading: "Billing cycle",
    paymentHeading: "Payment method",
    summaryHeading: "Summary",
    couponToggle: "Add coupon code",
    couponPlaceholder: "Enter code (e.g. CREATOR20)",
    couponApply: "Apply",
    dueTodayLabel: "Due today",
    startTrialCta: "Start 7-day free trial",
    disclaimer:
      "Renews automatically after your trial unless cancelled in Workspace Settings.",
  },
} as const;

export function getBillingPlan(id: BillingPlanId): BillingPlan {
  return BILLING_PLANS.find((p) => p.id === id) ?? BILLING_PLANS[1];
}
