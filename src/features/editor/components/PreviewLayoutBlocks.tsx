"use client";

import type { CSSProperties, ReactNode } from "react";
import type { PreviewBlock } from "@/features/editor/components/EditorPhonePreview";
import { BlockKindIcon } from "@/features/editor/components/BlockKindIcon";

interface PreviewLayoutBlockProps {
  block: PreviewBlock;
  layout: string;
  blockStyle: CSSProperties;
  highlightClass: string;
  radiusClass: string;
  blockHref: string | null;
  wrapBlock: (node: ReactNode) => ReactNode;
}

export function renderLayoutBlock({
  block,
  layout,
  blockStyle,
  highlightClass,
  radiusClass,
  blockHref,
  wrapBlock,
}: PreviewLayoutBlockProps): ReactNode {
  if (layout === "youtube") {
    return wrapBlock(
      <div
        key={blockHref ? undefined : block.id}
        className={`w-full overflow-hidden border-[1.5px] transition-all rounded-[14px] ${highlightClass}`}
        style={blockStyle}
      >
        <div className="relative aspect-video w-full bg-black/20 flex items-center justify-center overflow-hidden">
          {block.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={block.thumbnailUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-linear-to-br from-black/15 to-black/35" />
          )}
          {block.type === "link" ? (
            <span className="absolute flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white shadow-sm">
              <svg
                className="w-3.5 h-3.5 translate-x-[0.5px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          ) : (
            <span className="absolute bottom-2 right-2 rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white">
              {block.price?.trim() || "â‚¹499"}
            </span>
          )}
        </div>
        <div className="px-3 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold leading-tight">
              {block.title}
            </p>
            <p className="truncate text-[10px] opacity-70 mt-0.5">
              {block.subtitle}
            </p>
          </div>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="shrink-0 opacity-75"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </div>
      </div>,
    );
  }

  if (layout === "featured") {
    return wrapBlock(
      <div
        key={blockHref ? undefined : block.id}
        className={`w-full flex items-center gap-2.5 p-2 border-[1.5px] transition-all rounded-[14px] ${highlightClass}`}
        style={blockStyle}
      >
        <div className="h-11 w-11 shrink-0 rounded-[9px] bg-black/15 overflow-hidden flex items-center justify-center">
          {block.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={block.thumbnailUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : block.kind ? (
            <BlockKindIcon kind={block.kind} size="sm" />
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-65"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-semibold leading-tight">
            {block.title}
          </p>
          <p className="truncate text-[10px] opacity-75 mt-0.5">
            {block.subtitle}
          </p>
        </div>
        {block.type === "product_card" ? (
          <div className="shrink-0 flex items-center gap-1">
            {typeof block.meta?.comparePrice === "string" &&
              block.meta.comparePrice.trim() && (
                <span className="text-[9.5px] line-through opacity-55">
                  {block.meta.comparePrice}
                </span>
              )}
            <span className="rounded-full bg-black/15 px-2 py-0.5 text-[10px] font-bold">
              {block.price?.trim() || "â‚¹499"}
            </span>
          </div>
        ) : (
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="shrink-0 opacity-75 mr-1"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        )}
      </div>,
    );
  }

  if (layout === "poster") {
    return wrapBlock(
      <div
        key={blockHref ? undefined : block.id}
        className={`relative w-full aspect-16/10 overflow-hidden rounded-[14px] border-[1.5px] flex items-end transition-all ${highlightClass}`}
        style={blockStyle}
      >
        {block.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={block.thumbnailUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-black/10 to-black/30" />
        )}
        <div className="relative z-10 w-full bg-linear-to-t from-black/80 via-black/45 to-transparent px-3 pt-6 pb-2.5 text-white flex items-center justify-between gap-2">
          <span className="truncate text-[12px] font-semibold">
            {block.title}
          </span>
          {block.type === "product_card" && (
            <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur-xs">
              {block.price?.trim() || "â‚¹499"}
            </span>
          )}
        </div>
      </div>,
    );
  }

  return wrapBlock(
    <div
      key={blockHref ? undefined : block.id}
      className={`w-full flex items-center justify-between gap-2 px-[14px] py-[12px] border-[1.5px] text-[12.5px] font-semibold transition-all ${radiusClass} ${highlightClass}`}
      style={blockStyle}
    >
      <div className="flex items-center gap-2 min-w-0">
        {block.thumbnailUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={block.thumbnailUrl}
            alt=""
            className="h-6 w-6 shrink-0 rounded-md object-cover outline-1 -outline-offset-1 outline-black/10"
          />
        )}
        <span className="truncate">{block.title}</span>
      </div>
      {block.type === "product_card" ? (
        <span className="shrink-0 rounded-full bg-black/15 px-2 py-0.5 text-[10px] font-bold">
          {block.price?.trim() || "â‚¹499"}
        </span>
      ) : (
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="shrink-0 opacity-75"
        >
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      )}
    </div>,
  );
}
