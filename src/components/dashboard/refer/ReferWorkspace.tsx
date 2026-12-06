"use client";

import { useState } from "react";
import {
  Award,
  Check,
  Copy,
  Crown,
  Gift,
  Link2,
  Lock,
  MousePointerClick,
  Palette,
  Rocket,
  Share2,
  Star,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";
import { QrCodeSvg } from "@/components/dashboard/editor/qr/QrCodeSvg";
import { DEFAULT_QR_SETTINGS } from "@/components/dashboard/editor/types";
import {
  REFER_COPY,
  REFERRAL_STEPS,
  REFERRAL_TIERS,
  SAMPLE_REFERRAL_ACTIVITY,
  SAMPLE_REFERRAL_STATS,
} from "@/lib/constants/refer";

const IS_DEV = process.env.NODE_ENV !== "production";

interface ReferWorkspaceProps {
  username: string;
}

const STEP_ICONS = [Link2, Rocket, Trophy] as const;
const TIER_ICONS = [Award, Star, Palette, Crown] as const;

export function ReferWorkspace({ username }: ReferWorkspaceProps) {
  const [copiedKey, setCopiedKey] = useState<"link" | "ig" | null>(null);
  const [sampleMode, setSampleMode] = useState(false);

  const showSample = IS_DEV && sampleMode;
  const refCode = username || "creator";
  const referralUrl = `https://crowdup.bio/signup?ref=${refCode}`;
  const shareText = `I'm building my bio page on CrowdUp. Join with my link for a 14-day Creator trial:`;

  const stats = showSample
    ? SAMPLE_REFERRAL_STATS
    : { clicks: 0, signups: 0, published: 0, rewardsEarned: 0 };

  const activity = showSample ? SAMPLE_REFERRAL_ACTIVITY : [];
  const maxGoal = REFERRAL_TIERS[REFERRAL_TIERS.length - 1].target;
  const nextTier = REFERRAL_TIERS.find((t) => t.target > stats.published);
  const progressPct = Math.min(
    100,
    Math.round((stats.published / maxGoal) * 100),
  );

  async function copyReferralLink(key: "link" | "ig") {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  const encodedUrl = encodeURIComponent(referralUrl);
  const encodedMsg = encodeURIComponent(shareText);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
            <Gift className="w-5 h-5" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-xl font-semibold tracking-tight text-text-primary">
                {REFER_COPY.title}
              </h1>
              <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                {REFER_COPY.badge}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-text-muted">
              {REFER_COPY.subtitle}
            </p>
          </div>
        </div>

        {IS_DEV && (
          <button
            type="button"
            onClick={() => setSampleMode((prev) => !prev)}
            aria-pressed={sampleMode}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              sampleMode
                ? "border-brand/40 bg-brand-muted text-brand"
                : "border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                sampleMode ? "bg-brand" : "bg-text-subtle"
              }`}
            />
            {sampleMode ? "Viewing sample data" : "Preview sample data"}
          </button>
        )}
      </div>

      {/* Hero Banner */}
      <section className="relative rounded-2xl border border-border-subtle overflow-hidden px-6 pb-6 pt-28 sm:pt-36 min-h-[290px] sm:min-h-[320px] flex items-end justify-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Creators%20Sharing%20a%20Glowing%20Gift.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#141213]/92 via-[#141213]/55 to-transparent"
        />

        <div className="relative z-10 max-w-xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-[#141213]/65 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-rose-200">
            <Gift className="w-3.5 h-3.5 text-rose-400" />
            <span>{REFER_COPY.badge}</span>
          </span>
          <h2 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-tight leading-tight text-white drop-shadow-xs">
            Invite creators. Earn rewards when they publish.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-stone-200/95 leading-relaxed">
            Share your personal invite link with fellow creators. Once a friend
            publishes their CrowdUp page, you both unlock rewards.
          </p>
        </div>
      </section>

      {/* Link + Real Scannable QR Split */}
      <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <div className="grid gap-6 md:grid-cols-[1fr_148px] items-center">
          <div className="min-w-0 space-y-3">
            <div>
              <h2 className="font-display text-base font-semibold text-text-primary">
                {REFER_COPY.linkTitle}
              </h2>
              <p className="mt-0.5 text-xs text-text-muted">
                {REFER_COPY.linkSubtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <code className="flex-1 min-w-0 truncate rounded-xl border border-border-subtle bg-surface-panel px-3.5 py-2.5 font-mono text-xs text-text-primary">
                {referralUrl}
              </code>
              <button
                type="button"
                onClick={() => copyReferralLink("link")}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#161514] dark:bg-white px-4 text-xs font-semibold text-white dark:text-[#161514] transition-colors hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white cursor-pointer"
              >
                {copiedKey === "link" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
                    <span>{REFER_COPY.copiedLink}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{REFER_COPY.copyLink}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-medium text-text-muted">
                Share on
              </span>
              <a
                href={`https://wa.me/?text=${encodedMsg}%20${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-subtle bg-surface-panel px-3 text-xs font-medium text-text-primary hover:border-border-default transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => copyReferralLink("ig")}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-subtle bg-surface-panel px-3 text-xs font-medium text-text-primary hover:border-border-default transition-colors cursor-pointer"
              >
                <span className="h-2 w-2 rounded-full bg-pink-500" />
                <span>{copiedKey === "ig" ? "Link copied" : "Instagram"}</span>
              </button>
              <a
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-subtle bg-surface-panel px-3 text-xs font-medium text-text-primary hover:border-border-default transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                <span>Telegram</span>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodedMsg}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-subtle bg-surface-panel px-3 text-xs font-medium text-text-primary hover:border-border-default transition-colors"
              >
                <Share2 className="w-3 h-3 text-text-muted" />
                <span>X</span>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border-subtle bg-surface-panel px-3 text-xs font-medium text-text-primary hover:border-border-default transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="mx-auto w-[148px] rounded-2xl border border-border-subtle bg-white p-2.5 text-center shadow-2xs">
            <QrCodeSvg
              settings={{
                ...DEFAULT_QR_SETTINGS,
                fgColor: "#161514",
                bgColor: "#FFFFFF",
              }}
              url={referralUrl}
              initialChar={refCode.charAt(0).toUpperCase()}
              still
              className="w-full h-auto"
              ariaLabel="Referral invite QR code"
            />
            <p className="mt-1.5 text-[11px] font-semibold text-stone-700">
              {REFER_COPY.qrCaption}
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-text-primary">
          {REFER_COPY.howItWorksTitle}
        </h2>
        <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
          {REFERRAL_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-panel/60 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/12 text-rose-600 dark:text-rose-400">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-text-primary">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[11px] text-text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Card Stats Strip */}
      <section
        className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
        aria-label="Referral stats"
      >
        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <div className="flex items-center justify-between text-text-muted">
            <span className="text-xs font-medium">Link clicks</span>
            <MousePointerClick className="w-3.5 h-3.5" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-text-primary tabular-nums">
            {stats.clicks}
          </p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <div className="flex items-center justify-between text-text-muted">
            <span className="text-xs font-medium">Signups</span>
            <UserPlus className="w-3.5 h-3.5" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-text-primary tabular-nums">
            {stats.signups}
          </p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <div className="flex items-center justify-between text-text-muted">
            <span className="text-xs font-medium">Published pages</span>
            <Users className="w-3.5 h-3.5" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-text-primary tabular-nums">
            {stats.published}
          </p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
          <div className="flex items-center justify-between text-text-muted">
            <span className="text-xs font-medium">Rewards earned</span>
            <Trophy className="w-3.5 h-3.5" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-text-primary tabular-nums">
            {stats.rewardsEarned}
          </p>
        </div>
      </section>

      {/* Milestones Progress */}
      <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-text-primary">
            {REFER_COPY.milestonesTitle}
          </h2>
          <span className="text-xs text-text-muted">
            {nextTier
              ? `${stats.published} of ${nextTier.target} to ${nextTier.title}`
              : "All milestones unlocked"}
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={stats.published}
          aria-valuemin={0}
          aria-valuemax={maxGoal}
          className="h-2 w-full rounded-full bg-surface-panel overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-500 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {REFERRAL_TIERS.map((tier, idx) => {
            const unlocked = stats.published >= tier.target;
            const TierIcon = unlocked ? TIER_ICONS[idx] : Lock;
            return (
              <div
                key={tier.id}
                className={`rounded-xl border p-3.5 text-center transition-colors ${
                  unlocked
                    ? "border-amber-500/50 bg-amber-500/[0.08]"
                    : "border-dashed border-border-default bg-surface-panel/40 opacity-75"
                }`}
              >
                <span
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg ${
                    unlocked
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      : "bg-surface-panel text-text-muted"
                  }`}
                >
                  <TierIcon className="w-4 h-4" />
                </span>
                <p className="mt-2 text-xs font-semibold text-text-primary">
                  {tier.reward}
                </p>
                <p className="mt-0.5 text-[11px] text-text-muted">
                  {tier.target} {tier.target === 1 ? "referral" : "referrals"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Referral Activity */}
      <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <h2 className="font-display text-base font-semibold text-text-primary">
          {REFER_COPY.activityTitle}
        </h2>

        {activity.length > 0 ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-y border-border-subtle bg-surface-panel/60 text-[11px] uppercase tracking-wider text-text-muted">
                  <th className="px-3 py-2.5 font-medium">Creator</th>
                  <th className="px-3 py-2.5 font-medium">Status</th>
                  <th className="px-3 py-2.5 text-right font-medium">Reward</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {activity.map((row) => (
                  <tr key={row.id}>
                    <td className="px-3 py-3 font-medium text-text-primary">
                      {row.name}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          row.status === "rewarded"
                            ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                            : row.status === "published"
                              ? "bg-amber-500/12 text-amber-600 dark:text-amber-400"
                              : "bg-surface-panel text-text-muted"
                        }`}
                      >
                        {row.statusLabel}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right text-text-muted">
                      {row.rewardText}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-border-default bg-surface-panel/50 p-8 text-center">
            <p className="text-sm font-medium text-text-primary">
              {REFER_COPY.emptyTitle}
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs text-text-muted">
              {REFER_COPY.emptyDetail}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
