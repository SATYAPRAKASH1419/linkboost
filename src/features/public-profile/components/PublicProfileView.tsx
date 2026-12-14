"use client";

import { useEffect, useState } from "react";
import { EditorPhonePreview } from "@/features/editor/components/EditorPhonePreview";
import type {
  AnnouncementSettings,
  HeaderBioSettings,
  QrCodeSettings,
} from "@/features/editor/types";
import {
  mergePageConfigDefaults,
  migratePageConfig,
  type PublicPageRenderData,
} from "@/lib/publicPageConfig";

interface PublicProfileViewProps {
  initialData: PublicPageRenderData;
}

export function PublicProfileView({ initialData }: PublicProfileViewProps) {
  const [data, setData] = useState<PublicPageRenderData>(initialData);

  // If DB doesn't have a saved `page_config` yet, hydrate any local editor edits
  // when the creator previews their public URL from the same browser.
  useEffect(() => {
    if (initialData.hasSavedConfig) return;

    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const pageRaw = window.localStorage.getItem(
          `crowdup:page-config:${initialData.username}`,
        );
        const headerRaw = window.localStorage.getItem(
          `crowdup:header-bio:${initialData.username}`,
        );
        const announcementRaw = window.localStorage.getItem(
          `crowdup:announcement:${initialData.username}`,
        );
        const qrRaw = window.localStorage.getItem(
          `crowdup:qr:${initialData.username}`,
        );

        if (!pageRaw && !headerRaw && !announcementRaw && !qrRaw) return;

        setData((prev) => {
          let next = prev;

          if (pageRaw) {
            const parsed = migratePageConfig(JSON.parse(pageRaw));
            if (parsed) {
              next = mergePageConfigDefaults(next, parsed);
            }
          }

          if (headerRaw && !pageRaw) {
            next = mergePageConfigDefaults(next, {
              headerBio: JSON.parse(headerRaw) as HeaderBioSettings,
            });
          }

          if (announcementRaw && !pageRaw) {
            next = mergePageConfigDefaults(next, {
              announcement: JSON.parse(announcementRaw) as AnnouncementSettings,
            });
          }

          if (qrRaw && !pageRaw) {
            next = mergePageConfigDefaults(next, {
              qrSettings: JSON.parse(qrRaw) as QrCodeSettings,
            });
          }

          return next;
        });
      } catch {
        // Ignore malformed localStorage entries
      }
    });

    return () => {
      cancelled = true;
    };
  }, [initialData]);

  return <EditorPhonePreview pageData={data} publicPage />;
}
