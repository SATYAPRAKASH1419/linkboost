"use client";

import type { PreviewSocial } from "@/features/editor/components/EditorPhonePreview";
import { sanitizeExternalUrl } from "@/features/editor/data/previewPalettes";

interface PreviewSocialsRowProps {
  socials: PreviewSocial[];
  publicPage: boolean;
}

export function PreviewSocialsRow({
  socials,
  publicPage,
}: PreviewSocialsRowProps) {
  if (socials.length === 0) return null;

  return (
    <div className="mt-3 mb-3.5 flex items-center justify-center gap-2.5">
      {socials.map((s) => {
        const socialHref = publicPage ? sanitizeExternalUrl(s.url) : null;
        const iconEl = (
          <>
            {s.id === "instagram" && (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            )}
            {s.id === "youtube" && (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 7l8 5-8 5z" />
              </svg>
            )}
            {s.id === "x" && (
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            )}
            {s.id === "website" && (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            )}
          </>
        );

        if (socialHref) {
          return (
            <a
              key={s.id}
              href={socialHref}
              target="_blank"
              rel="noopener noreferrer"
              title={s.label}
              aria-label={s.label}
              className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-current opacity-70 hover:opacity-100 hover:scale-105 transition-all"
            >
              {iconEl}
            </a>
          );
        }

        return (
          <span
            key={s.id}
            title={s.label}
            className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-current opacity-55"
          >
            {iconEl}
          </span>
        );
      })}
    </div>
  );
}
