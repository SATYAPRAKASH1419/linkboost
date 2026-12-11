"use client";

import type { CSSProperties, ReactNode } from "react";
import type { PreviewBlock } from "@/features/editor/components/EditorPhonePreview";
import { BlockKindIcon } from "@/features/editor/components/BlockKindIcon";

interface PreviewSpecialBlockProps {
  block: PreviewBlock;
  blockStyle: CSSProperties;
  highlightClass: string;
  blockHref: string | null;
  publicPage: boolean;
  isSubmitted: boolean;
  onMarkSubmitted: (id: string) => void;
  wrapBlock: (node: ReactNode) => ReactNode;
}

export function renderSpecialBlock({
  block,
  blockStyle,
  highlightClass,
  blockHref,
  publicPage,
  isSubmitted,
  onMarkSubmitted,
  wrapBlock,
}: PreviewSpecialBlockProps): ReactNode | null {
  if (block.kind === "text_note") {
    const body =
      typeof block.meta?.body === "string" ? block.meta.body : block.subtitle;
    const alignClass =
      block.meta?.align === "center" ? "text-center" : "text-left";
    return (
      <div
        key={block.id}
        className={`w-full rounded-[14px] border-[1.5px] px-3.5 py-3 transition-all ${alignClass} ${highlightClass}`}
        style={blockStyle}
      >
        <p className="text-[12px] font-semibold leading-snug">{block.title}</p>
        {body && (
          <p className="mt-1 text-[10.5px] leading-relaxed opacity-80 whitespace-pre-line">
            {body}
          </p>
        )}
      </div>
    );
  }

  if (block.kind === "image_gallery") {
    const images = Array.isArray(block.meta?.galleryImages)
      ? block.meta.galleryImages
      : [];
    const isStrip = block.meta?.galleryLayout === "strip";
    return (
      <div
        key={block.id}
        className={`w-full rounded-[14px] border-[1.5px] p-2.5 space-y-2 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold leading-tight">
              {block.title}
            </p>
            {block.subtitle && (
              <p className="truncate text-[10px] opacity-70 mt-0.5">
                {block.subtitle}
              </p>
            )}
          </div>
          <span className="shrink-0 text-[9.5px] font-semibold opacity-65">
            {images.length} photos
          </span>
        </div>
        {images.length > 0 ? (
          <div
            className={
              isStrip
                ? "flex gap-1.5 overflow-x-auto pb-0.5"
                : "grid grid-cols-2 gap-1.5"
            }
          >
            {images.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${src}-${i}`}
                src={src}
                alt=""
                className={`rounded-lg object-cover ${isStrip ? "h-20 w-24 shrink-0" : "aspect-square w-full"}`}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-black/10 py-4 text-center text-[10px] opacity-65">
            Add images to preview gallery
          </div>
        )}
      </div>
    );
  }

  if (block.kind === "email_signup" || block.kind === "contact_form") {
    const placeholder =
      typeof block.meta?.inputPlaceholder === "string"
        ? block.meta.inputPlaceholder
        : "Enter your email";
    const submitLabel =
      typeof block.meta?.submitLabel === "string" &&
      block.meta.submitLabel.trim()
        ? block.meta.submitLabel
        : block.kind === "email_signup"
          ? "Subscribe"
          : "Send message";
    const fields = Array.isArray(block.meta?.fields) ? block.meta.fields : [];

    return (
      <div
        key={block.id}
        className={`w-full rounded-[14px] border-[1.5px] p-3 space-y-2 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div>
          <p className="text-[12px] font-semibold leading-tight">
            {block.title}
          </p>
          {block.subtitle && (
            <p className="text-[10px] opacity-75 mt-0.5">{block.subtitle}</p>
          )}
        </div>
        {isSubmitted ? (
          <div className="rounded-lg bg-black/10 px-2.5 py-2 text-center text-[10.5px] font-semibold">
            Thanks! Your response has been recorded.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (publicPage) onMarkSubmitted(block.id);
            }}
            className="space-y-1.5"
          >
            {block.kind === "email_signup" ? (
              <input
                type="email"
                required={publicPage}
                placeholder={placeholder}
                className="h-8 w-full rounded-lg border border-current/20 bg-black/5 px-2.5 text-[11px] placeholder:opacity-60 focus:outline-none"
              />
            ) : (
              <div className="flex flex-wrap gap-1">
                {(fields.length > 0
                  ? fields
                  : ["Name", "Email", "Message"]
                ).map((f) => (
                  <span
                    key={f}
                    className="rounded-md border border-current/20 bg-black/5 px-2 py-1 text-[9.5px] opacity-80"
                  >
                    {f}
                  </span>
                ))}
              </div>
            )}
            <button
              type={publicPage ? "submit" : "button"}
              className="h-8 w-full rounded-lg bg-current/15 hover:bg-current/20 text-[11px] font-semibold transition-colors"
            >
              {submitLabel}
            </button>
          </form>
        )}
      </div>
    );
  }

  if (block.kind === "reviews") {
    const rating =
      typeof block.meta?.rating === "string" ? block.meta.rating : "4.9";
    const reviewCount =
      typeof block.meta?.reviewCount === "string" ? block.meta.reviewCount : "";
    const quote = typeof block.meta?.quote === "string" ? block.meta.quote : "";
    return wrapBlock(
      <div
        key={blockHref ? undefined : block.id}
        className={`w-full rounded-[14px] border-[1.5px] p-3 space-y-1.5 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[12px] font-semibold">{block.title}</p>
          <span className="shrink-0 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold">
            {rating} â˜…
          </span>
        </div>
        {quote && (
          <p className="text-[10.5px] italic opacity-80 line-clamp-2">
            &ldquo;{quote}&rdquo;
          </p>
        )}
        {reviewCount && (
          <p className="text-[9.5px] opacity-65">{reviewCount}</p>
        )}
      </div>,
    );
  }

  if (block.kind === "discount_code") {
    const code =
      typeof block.meta?.code === "string" ? block.meta.code.trim() : "CODE";
    const discountValue =
      typeof block.meta?.discountValue === "string"
        ? block.meta.discountValue.trim()
        : "";
    return wrapBlock(
      <div
        key={blockHref ? undefined : block.id}
        className={`w-full flex items-center justify-between gap-2.5 rounded-[14px] border-[1.5px] p-2.5 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <BlockKindIcon kind="discount_code" size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold leading-tight">
              {block.title}
            </p>
            <p className="truncate text-[10px] opacity-75 mt-0.5">
              {discountValue || block.subtitle}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-dashed border-current/40 bg-black/10 px-2 py-1 font-mono text-[10px] font-bold tracking-wider">
          {code}
        </span>
      </div>,
    );
  }

  if (block.kind === "faqs") {
    const pairs = [
      { q: block.meta?.q1, a: block.meta?.a1 },
      { q: block.meta?.q2, a: block.meta?.a2 },
    ].filter(
      (p): p is { q: string; a: string } =>
        typeof p.q === "string" &&
        Boolean(p.q.trim()) &&
        typeof p.a === "string" &&
        Boolean(p.a.trim()),
    );

    return (
      <div
        key={block.id}
        className={`w-full rounded-[14px] border-[1.5px] p-3 space-y-2 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div className="flex items-center gap-2">
          <BlockKindIcon kind="faqs" size="sm" />
          <p className="text-[12px] font-semibold leading-tight">
            {block.title}
          </p>
        </div>
        {pairs.length > 0 && (
          <div className="space-y-1.5 pt-0.5">
            {pairs.map((item, idx) => (
              <div key={idx} className="rounded-lg bg-black/8 px-2.5 py-2">
                <p className="text-[10.5px] font-semibold leading-snug">
                  {item.q}
                </p>
                <p className="mt-0.5 text-[10px] opacity-75 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (block.kind === "contact_details") {
    const email =
      typeof block.meta?.email === "string" ? block.meta.email.trim() : "";
    const phone =
      typeof block.meta?.phone === "string" ? block.meta.phone.trim() : "";
    const address =
      typeof block.meta?.address === "string" ? block.meta.address.trim() : "";
    return (
      <div
        key={block.id}
        className={`w-full rounded-[14px] border-[1.5px] p-3 space-y-1.5 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div className="flex items-center gap-2">
          <BlockKindIcon kind="contact_details" size="sm" />
          <p className="text-[12px] font-semibold leading-tight">
            {block.title}
          </p>
        </div>
        <div className="space-y-0.5 pl-10 text-[10px] opacity-80">
          {email && <p className="truncate">{email}</p>}
          {phone && <p className="truncate">{phone}</p>}
          {address && <p className="truncate">{address}</p>}
        </div>
      </div>
    );
  }

  if (block.kind === "event" || block.kind === "tour_dates") {
    const eventDate =
      typeof block.meta?.eventDate === "string" ? block.meta.eventDate : "";
    const venue = typeof block.meta?.venue === "string" ? block.meta.venue : "";
    const ctaLabel =
      typeof block.meta?.ctaLabel === "string" && block.meta.ctaLabel.trim()
        ? block.meta.ctaLabel
        : "RSVP";
    return wrapBlock(
      <div
        key={blockHref ? undefined : block.id}
        className={`w-full flex items-center justify-between gap-2.5 rounded-[14px] border-[1.5px] p-2.5 transition-all ${highlightClass}`}
        style={blockStyle}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <BlockKindIcon kind={block.kind} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold leading-tight">
              {block.title}
            </p>
            <p className="truncate text-[10px] opacity-75 mt-0.5">
              {[eventDate, venue].filter(Boolean).join(" Â· ") ||
                block.subtitle}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-black/15 px-2.5 py-1 text-[10px] font-bold">
          {ctaLabel}
        </span>
      </div>,
    );
  }

  return null;
}
