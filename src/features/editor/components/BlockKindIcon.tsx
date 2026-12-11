"use client";

import type { BlockCategory, BlockKind } from "@/features/editor/types";

export function CategoryIcon({
  category,
  className = "w-4 h-4",
}: {
  category: BlockCategory;
  className?: string;
}) {
  switch (category) {
    case "suggested":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
      );
    case "commerce":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 9l2-5h14l2 5" />
          <path d="M3 9v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" />
          <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
        </svg>
      );
    case "social":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    case "media":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <polygon points="10 8 16 12 10 16 10 8" />
        </svg>
      );
    case "contact":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <circle cx="12" cy="10" r="3" />
          <path d="M7 18a5 5 0 0 1 10 0" />
        </svg>
      );
    case "events":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="M8 14h.01M12 14h.01M16 14h.01" />
        </svg>
      );
    case "text":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 8h10M7 12h10M7 16h6" />
        </svg>
      );
    case "all":
    default:
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="5" cy="12" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="19" cy="12" r="1.8" />
        </svg>
      );
  }
}

export function BlockKindIcon({
  kind,
  size = "md",
}: {
  kind: BlockKind;
  size?: "sm" | "md";
}) {
  const box = size === "sm" ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-full";
  const icon = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  switch (kind) {
    case "coaching":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#F3E8FF] text-[#4C1D95] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
            <path d="M9 15l2 2 4-4" />
          </svg>
        </span>
      );
    case "digital_product":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#FF5B00] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
            <path d="M12 11v6m0 0-2-2m2 2 2-2" />
          </svg>
        </span>
      );
    case "course":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#F3E8FF] text-[#4C1D95] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </span>
      );
    case "bundle":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#7C3AED] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
          </svg>
        </span>
      );
    case "affiliate_product":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#D2E823] text-[#18181B] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
            <circle cx="7.5" cy="7.5" r="1" fill="currentColor" />
          </svg>
        </span>
      );
    case "discount_code":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#FF3B5C] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
            <path d="M7.5 7.5h.01" />
          </svg>
        </span>
      );
    case "instagram":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-linear-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle
              cx="17.5"
              cy="6.5"
              r="1"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </span>
      );
    case "tiktok":
    case "tiktok_profile":
    case "tiktok_video":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#09090B] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
          </svg>
        </span>
      );
    case "x_post":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#09090B] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </span>
      );
    case "threads":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#18181B] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12c0-4.4-3.1-7.5-7-7.5S5 7.6 5 12s3.1 7.5 7 7.5c2 0 3.8-.6 5-1.8" />
            <path d="M15.5 11.5c0-2.2-1.5-3.5-3.5-3.5s-3.5 1.3-3.5 3.5S10 15 12 15c2.2 0 3.5-1.2 3.5-3.5Z" />
            <path d="M15.5 11.5v1.5c0 1.4.9 2.2 2 2.2 1 0 1.5-.8 1.5-3.2" />
          </svg>
        </span>
      );
    case "reviews":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#E7E5E4] text-[#44403C] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <polygon points="12 7 13.3 9.7 16.3 10.1 14.1 12.2 14.6 15.2 12 13.8 9.4 15.2 9.9 12.2 7.7 10.1 10.7 9.7" />
          </svg>
        </span>
      );
    case "facebook":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#1877F2] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
          </svg>
        </span>
      );
    case "linkedin":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#0A66C2] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
          </svg>
        </span>
      );
    case "discord":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#5865F2] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02ZM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12Zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12Z" />
          </svg>
        </span>
      );
    case "telegram":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#229ED9] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
        </span>
      );
    case "video":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#D2E823] text-[#18181B] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <polygon
              points="10 9 15 12 10 15 10 9"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </span>
      );
    case "youtube":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#FF0000] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z" />
          </svg>
        </span>
      );
    case "vimeo":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#E0F2FE] text-[#0284C7] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M22 7.42c-.09 2.02-1.5 4.79-4.24 8.31C14.94 19.39 12.56 21.2 10.6 21.2c-1.21 0-2.23-1.12-3.07-3.35-.56-2.05-1.12-4.1-1.68-6.15-.62-2.23-1.29-3.35-2-3.35-.16 0-.7.33-1.63.98L1.25 8.07c1.02-.9 2.03-1.8 3.01-2.69 1.36-1.18 2.38-1.8 3.06-1.86 1.61-.15 2.6.95 2.97 3.31.4 2.52.68 4.09.84 4.71.46 2.11.98 3.16 1.54 3.16.43 0 1.09-.69 1.96-2.06.87-1.37 1.33-2.42 1.39-3.13.12-1.18-.34-1.77-1.39-1.77-.5 0-1.01.11-1.54.34 1.02-3.35 2.97-4.97 5.84-4.87 2.13.06 3.14 1.44 3.07 4.21z" />
          </svg>
        </span>
      );
    case "spotify":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#1DB954] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.59 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.21c3.82-.87 7.1-.5 9.73 1.11.29.18.38.56.21.85zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.8-2.13-9.98-1.17a.78.78 0 1 1-.45-1.49c3.64-1.1 8.17-.57 11.24 1.32.36.22.48.7.26 1.08zm.11-2.83C14.69 8.95 9.37 8.77 6.29 9.7a.94.94 0 1 1-.54-1.8c3.54-1.07 9.42-.86 13.14 1.35a.94.94 0 0 1-.97 1.62z" />
          </svg>
        </span>
      );
    case "apple_podcasts":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-linear-to-b from-[#D946EF] to-[#7E22CE] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="11" r="2.2" fill="currentColor" />
            <path d="M9.5 19.5 10.5 14h3l1 5.5z" fill="currentColor" />
            <path d="M6.34 16.66a8 8 0 1 1 11.32 0" />
            <path d="M8.82 14.18a4.5 4.5 0 1 1 6.36 0" />
          </svg>
        </span>
      );
    case "pdf_display":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#FB923C] text-[#18181B] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M8 15h8M8 18h5" />
          </svg>
        </span>
      );
    case "image_gallery":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#93C5FD] text-[#1E3A8A] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </span>
      );
    case "messaging":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#09090B] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
        </span>
      );
    case "contact_form":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#ECFDF5] text-[#047857] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 9h8M8 13h5" />
          </svg>
        </span>
      );
    case "email_signup":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#FEF3C7] text-[#B45309] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </span>
      );
    case "contact_details":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#86198F] text-white shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9" cy="10" r="2" />
            <path d="M6 16a3 3 0 0 1 6 0M15 9h3M15 13h3" />
          </svg>
        </span>
      );
    case "faqs":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#D4AF37] text-[#18181B] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
        </span>
      );
    case "google_maps":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#ECFDF5] text-[#059669] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </span>
      );
    case "calendly":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#DBEAFE] text-[#006BFF] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
            <circle cx="12" cy="15" r="2.2" />
          </svg>
        </span>
      );
    case "event":
    case "tour_dates":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#FEE2E2] text-[#B91C1C] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
            <path d="M8 14h.01M12 14h.01M16 14h.01" />
          </svg>
        </span>
      );
    case "header":
    case "text_note":
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#F4F4F5] text-[#18181B] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h12M4 18h8" />
          </svg>
        </span>
      );
    case "link":
    default:
      return (
        <span
          className={`inline-flex ${box} items-center justify-center bg-[#F4F4F5] text-[#18181B] shrink-0`}
        >
          <svg
            className={icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
            <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
          </svg>
        </span>
      );
  }
}
