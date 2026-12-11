"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Eye,
  LayoutGrid,
  MousePointerClick,
  Palette,
  QrCode,
  TrendingUp,
  UserCircle2,
  Users,
} from "lucide-react";
import {
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  ExternalLinkIcon,
} from "@/components/common/DashboardIcons";
import { EditorPhonePreview } from "@/features/editor/components/EditorPhonePreview";
import type { PublicPageRenderData } from "@/lib/publicPageConfig";
import { ROUTES } from "@/constants/routes";
import { RANGE_METRICS, SOURCE_PRESETS } from "@/constants/config";
import { STRINGS } from "@/constants/strings";

interface DashboardHomeProps {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string | null;
  plan: "free" | "creator" | "pro";
  blockCount: number;
  socialCount: number;
  hasLeadMagnet: boolean;
  hasSavedConfig: boolean;
  pageData: PublicPageRenderData;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return STRINGS.greetingMorning;
  if (hour < 17) return STRINGS.greetingAfternoon;
  return STRINGS.greetingEvening;
}

export function DashboardHome({
  username,
  displayName,
  bio,
  avatarUrl,
  plan,
  blockCount,
  socialCount,
  hasLeadMagnet,
  hasSavedConfig,
  pageData,
}: DashboardHomeProps) {
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const [selectedTag, setSelectedTag] = useState("ig-reel");
  const [customTag, setCustomTag] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [sharedOnce, setSharedOnce] = useState(false);

  const [greeting, setGreeting] = useState<string>(STRINGS.welcomeBackText);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setGreeting(getGreeting());
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const nameToShow = displayName || username || "Creator";
  const pagePath = username ? `crowdup.bio/${username}` : "crowdup.bio";
  const fullPageUrl = `https://${pagePath}`;

  const activeTag = (customTag.trim() || selectedTag)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "");
  const taggedUrl = activeTag ? `${fullPageUrl}?src=${activeTag}` : fullPageUrl;

  const isLive = hasSavedConfig || blockCount > 0;
  const activeStats = RANGE_METRICS[range];
  const hasAnyStats =
    activeStats.views !== "0" ||
    activeStats.clicks !== "0" ||
    activeStats.leads !== "0";

  const checklist = [
    {
      id: "blocks",
      title: STRINGS.checklistBlocksTitle,
      detail: STRINGS.checklistBlocksDetail,
      href: ROUTES.dashboard.editor,
      completed: blockCount > 0,
    },
    {
      id: "customize",
      title: STRINGS.checklistCustomizeTitle,
      detail: STRINGS.checklistCustomizeDetail,
      href: ROUTES.dashboard.editorThemes,
      completed: hasSavedConfig || Boolean(bio.trim()) || Boolean(avatarUrl),
    },
    {
      id: "lead-magnet",
      title: STRINGS.checklistLeadMagnetTitle,
      detail: STRINGS.checklistLeadMagnetDetail,
      href: ROUTES.dashboard.editor,
      completed: hasLeadMagnet,
    },
    {
      id: "share",
      title: STRINGS.checklistShareTitle,
      detail: STRINGS.checklistShareDetail,
      href: ROUTES.dashboard.editorShare,
      completed: sharedOnce || isLive,
    },
  ];

  const completedCount = checklist.filter((item) => item.completed).length;

  async function copyText(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (key === "header" || key === "builder") {
        setSharedOnce(true);
      }
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="space-y-7 pb-4">
      {/* Greeting + Quick URL Bar */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-text-primary truncate">
              {greeting}, {nameToShow}
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-card px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isLive ? "bg-emerald-500" : "bg-text-subtle"
                }`}
              />
              {isLive ? STRINGS.liveText : STRINGS.draftText} · {plan}
            </span>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            {STRINGS.dashboardHomeSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => copyText(fullPageUrl, "header")}
            disabled={!username}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border-default bg-surface-card px-3.5 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel disabled:opacity-50"
            title={STRINGS.copyPageLinkTitle}
          >
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="font-mono text-[11px]">{pagePath}</span>
            {copiedKey === "header" ? (
              <CheckIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <CopyIcon className="w-3.5 h-3.5 text-text-muted" />
            )}
          </button>

          {username && (
            <Link
              href={`/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-medium text-text-primary transition-colors hover:bg-surface-panel"
            >
              <span>{STRINGS.previewText}</span>
              <ExternalLinkIcon className="w-3.5 h-3.5 text-text-muted" />
            </Link>
          )}
        </div>
      </header>

      {/* Hero Row: 2/5 Phone Mockup Card + Setup Checklist */}
      <div className="grid gap-6 lg:grid-cols-[336px_1fr] items-start">
        {/* 2/5 Phone Mockup Card */}
        <div className="rounded-2xl border border-border-subtle bg-surface-card p-5 flex flex-col justify-between gap-4">
          <div className="relative h-[272px] overflow-hidden rounded-xl border border-border-subtle studio-desk-light pt-4">
            <div className="pointer-events-none select-none flex justify-center">
              <div className="origin-top scale-[0.76]">
                <EditorPhonePreview
                  username={pageData.username}
                  displayName={pageData.headerBio.displayName}
                  bio={pageData.headerBio.bio}
                  avatarUrl={pageData.headerBio.avatarUrl}
                  avatarTransform={pageData.headerBio.avatarTransform}
                  headerLayout={pageData.headerBio.headerLayout}
                  frameShape={pageData.headerBio.frameShape}
                  headerBannerColor={pageData.headerBio.headerBannerColor}
                  announcement={pageData.announcement}
                  showHandle={pageData.headerBio.showHandle}
                  showHeader={pageData.headerBio.showHeader}
                  showAvatar={pageData.headerBio.showAvatar}
                  showDisplayName={pageData.headerBio.showDisplayName}
                  showBio={pageData.headerBio.showBio}
                  showDetails={pageData.headerBio.showDetails}
                  avatarSize={pageData.headerBio.avatarSize}
                  avatarShape={pageData.headerBio.avatarShape}
                  avatarBorder={pageData.headerBio.avatarBorder}
                  avatarBorderWidth={pageData.headerBio.avatarBorderWidth}
                  titleStyle={pageData.headerBio.titleStyle}
                  titleLogoUrl={pageData.headerBio.titleLogoUrl}
                  titleLogoAlt={pageData.headerBio.titleLogoAlt}
                  showTitleLogo={pageData.headerBio.showTitleLogo}
                  titleLogoWidth={pageData.headerBio.titleLogoWidth}
                  titleLogoAlign={pageData.headerBio.titleLogoAlign}
                  altTitleFont={pageData.headerBio.altTitleFont}
                  customTitleColor={pageData.headerBio.titleColor}
                  details={pageData.headerBio.details}
                  themeId={pageData.themeId}
                  wallpaperStyle={pageData.wallpaperStyle}
                  wallpaperImageUrl={pageData.wallpaperImageUrl}
                  wallpaperVideoUrl={pageData.wallpaperVideoUrl}
                  wallpaperTransform={pageData.wallpaperTransform}
                  wallpaperOptions={pageData.wallpaperOptions}
                  buttonStyle={pageData.buttonStyle}
                  cornerStyle={pageData.cornerStyle}
                  cornerIdx={pageData.cornerIdx}
                  btnShadow={pageData.btnShadow}
                  btnShadowColor={pageData.btnShadowColor}
                  blocks={pageData.blocks}
                  socials={pageData.socials}
                  customBgColor={pageData.customBgColor}
                  customBtnColor={pageData.customBtnColor}
                  customBtnTextColor={pageData.customBtnTextColor}
                  customPageTextColor={pageData.customPageTextColor}
                  customPageFont={pageData.customPageFont}
                  qrSettings={pageData.qrSettings}
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f3f1ec] via-[#f3f1ec]/80 dark:from-[#111113] dark:via-[#111113]/80 to-transparent"
            />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={ROUTES.dashboard.editor}
              className="inline-flex h-9 flex-1 items-center justify-center rounded-xl bg-[#161514] dark:bg-white px-4 text-xs font-semibold text-white dark:text-[#161514] transition-colors hover:bg-rose-600 dark:hover:bg-rose-500 dark:hover:text-white"
            >
              {STRINGS.openInStudioCta}
            </Link>
            <Link
              href={ROUTES.dashboard.editorShare}
              title={STRINGS.openQrShareCardTitle}
              aria-label={STRINGS.openQrShareCardTitle}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-default bg-surface-panel text-text-primary transition-colors hover:bg-surface-subtle"
            >
              <QrCode className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Setup Checklist or Page Ready Snapshot */}
        {completedCount === checklist.length ? (
          <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
                  {STRINGS.pageReadyTitle}
                </h2>
                <p className="mt-0.5 text-xs text-text-muted">
                  {STRINGS.pageReadySubtitle}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <span className="rounded-lg border border-border-subtle bg-surface-panel px-2.5 py-1 font-mono-tabular">
                  {blockCount} {blockCount === 1 ? "block" : "blocks"}
                </span>
                <span className="rounded-lg border border-border-subtle bg-surface-panel px-2.5 py-1 font-mono-tabular">
                  {socialCount} {socialCount === 1 ? "social" : "socials"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                href={ROUTES.dashboard.editor}
                className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/70 p-3.5 transition-colors hover:border-border-default hover:bg-surface-panel"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                    <LayoutGrid className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text-primary">
                      {STRINGS.manageBlocksTitle}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {STRINGS.manageBlocksSubtitle}
                    </p>
                  </div>
                </div>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-text-subtle" />
              </Link>

              <Link
                href={ROUTES.dashboard.editorHeader}
                className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/70 p-3.5 transition-colors hover:border-border-default hover:bg-surface-panel"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-900/5 dark:bg-white/10 text-text-primary">
                    <UserCircle2 className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text-primary">
                      {STRINGS.identityBioTitle}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {STRINGS.identityBioSubtitle}
                    </p>
                  </div>
                </div>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-text-subtle" />
              </Link>

              <Link
                href={ROUTES.dashboard.editorThemes}
                className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/70 p-3.5 transition-colors hover:border-border-default hover:bg-surface-panel"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-900/5 dark:bg-white/10 text-text-primary">
                    <Palette className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text-primary">
                      {STRINGS.appearanceTitle}
                    </p>
                    <p className="text-[11px] text-text-muted truncate capitalize">
                      {pageData.themeId} theme
                    </p>
                  </div>
                </div>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-text-subtle" />
              </Link>

              <Link
                href={ROUTES.dashboard.editorShare}
                className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/70 p-3.5 transition-colors hover:border-border-default hover:bg-surface-panel"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-900/5 dark:bg-white/10 text-text-primary">
                    <QrCode className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text-primary">
                      {STRINGS.shareCardQrTitle}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {STRINGS.shareCardQrSubtitle}
                    </p>
                  </div>
                </div>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-text-subtle" />
              </Link>
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
                  {STRINGS.checklistTitle}
                </h2>
                <p className="mt-0.5 text-xs text-text-muted">
                  {STRINGS.checklistSubtitle}
                </p>
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-text-secondary shrink-0">
                {completedCount}/4
              </span>
            </div>

            <progress
              className="lb-progress mt-3.5 h-1.5 w-full block"
              value={completedCount}
              max={4}
              aria-label={STRINGS.checklistProgressAria}
            />

            <ol className="mt-4 divide-y divide-border-subtle">
              {checklist.map((step, index) => (
                <li key={step.id}>
                  <Link
                    href={step.href}
                    className="flex items-center justify-between gap-3 py-3 -mx-2 px-2 rounded-lg transition-colors hover:bg-surface-panel"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {step.completed ? (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-default bg-surface-panel font-mono text-[11px] font-medium text-text-secondary">
                          {index + 1}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${
                            step.completed
                              ? "text-text-muted line-through"
                              : "text-text-primary"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-xs text-text-muted truncate">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                    <ChevronRightIcon className="w-4 h-4 shrink-0 text-text-subtle" />
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {/* Analytics Summary */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-base font-semibold tracking-tight text-text-primary">
              {STRINGS.analyticsRangePrefix}{" "}
              {range === "7d"
                ? STRINGS.analyticsRange7d
                : STRINGS.analyticsRange30d}
            </h2>
            <div className="inline-flex rounded-lg border border-border-subtle bg-surface-panel p-0.5">
              {(["7d", "30d"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                    range === r
                      ? "bg-surface-card text-text-primary shadow-2xs"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!hasAnyStats && (
              <span className="hidden sm:inline-flex items-center rounded-full border border-border-subtle bg-surface-panel px-2.5 py-0.5 text-[11px] text-text-muted">
                {STRINGS.startTrackingBadge}
              </span>
            )}
            <Link
              href={ROUTES.dashboard.analytics}
              className="inline-flex items-center gap-1 text-xs font-medium text-text-muted transition-colors hover:text-text-primary"
            >
              <span>{STRINGS.viewFullAnalytics}</span>
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Link
            href={ROUTES.dashboard.analytics}
            className="rounded-xl border border-border-subtle bg-surface-card p-5 transition-colors hover:border-border-default"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-text-muted">
                {STRINGS.pageViewsLabel}
              </p>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
                <Eye className="w-3.5 h-3.5" />
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight tabular-nums text-text-primary">
              {activeStats.views}
            </p>
            <p className="mt-1 text-[11px] text-text-muted">
              {STRINGS.pageViewsDetail}
            </p>
          </Link>

          <Link
            href={ROUTES.dashboard.analytics}
            className="rounded-xl border border-border-subtle bg-surface-card p-5 transition-colors hover:border-border-default"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-text-muted">
                {STRINGS.linkClicksLabel}
              </p>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
                <MousePointerClick className="w-3.5 h-3.5" />
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight tabular-nums text-text-primary">
              {activeStats.clicks}
            </p>
            <p className="mt-1 text-[11px] text-text-muted">
              {STRINGS.linkClicksDetail}
            </p>
          </Link>

          <Link
            href={ROUTES.dashboard.analytics}
            className="rounded-xl border border-border-subtle bg-surface-card p-5 transition-colors hover:border-border-default"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-text-muted">
                {STRINGS.clickRateLabel}
              </p>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
                <TrendingUp className="w-3.5 h-3.5" />
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight tabular-nums text-text-primary">
              {activeStats.ctr}
            </p>
            <p className="mt-1 text-[11px] text-text-muted">
              {STRINGS.clickRateDetail}
            </p>
          </Link>

          <Link
            href={ROUTES.dashboard.leads}
            className="rounded-xl border border-border-subtle bg-surface-card p-5 transition-colors hover:border-border-default"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-text-muted">
                {STRINGS.leadsCapturedLabel}
              </p>
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-panel text-text-muted">
                <Users className="w-3.5 h-3.5" />
              </span>
            </div>
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight tabular-nums text-text-primary">
              {activeStats.leads}
            </p>
            <p className="mt-1 text-[11px] text-text-muted">
              {STRINGS.leadsCapturedDetail}
            </p>
          </Link>
        </div>
      </section>

      {/* Compact Tracked Link Builder */}
      <section className="rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-sm font-semibold tracking-tight text-text-primary">
              {STRINGS.sourceTaggerTitle}
            </h2>
            <p className="mt-0.5 text-xs text-text-muted">
              {STRINGS.sourceTaggerSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {SOURCE_PRESETS.map((preset) => {
              const isSelected = !customTag && selectedTag === preset.tag;
              return (
                <button
                  key={preset.tag}
                  type="button"
                  onClick={() => {
                    setSelectedTag(preset.tag);
                    setCustomTag("");
                  }}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#161514] dark:bg-white text-white dark:text-[#161514]"
                      : "border border-border-subtle bg-surface-panel text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            <input
              id="custom-source-tag"
              type="text"
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              placeholder={STRINGS.customTagPlaceholder}
              aria-label={STRINGS.customTagAria}
              className="h-8 w-36 rounded-md border border-border-default bg-surface-input px-2.5 font-mono text-xs text-text-primary placeholder:text-text-subtle focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border-subtle bg-surface-panel px-3.5 py-2.5">
          <p className="truncate font-mono text-xs text-text-secondary">
            {taggedUrl}
          </p>
          <button
            type="button"
            onClick={() => copyText(taggedUrl, "builder")}
            disabled={!username}
            className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border-default bg-surface-card px-3 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-subtle disabled:opacity-50"
          >
            {copiedKey === "builder" ? (
              <>
                <CheckIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400">
                  {STRINGS.copiedText}
                </span>
              </>
            ) : (
              <>
                <CopyIcon className="w-3.5 h-3.5 text-text-muted" />
                <span>{STRINGS.copyLinkText}</span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
