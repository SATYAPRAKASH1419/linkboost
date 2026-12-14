import type { AnnouncementSettings } from "@/features/editor/types";

/**
 * Returns whether an announcement should currently be displayed based on its
 * enabled flag and optional schedule window.
 */
export function isAnnouncementActiveNow(
  announcement: AnnouncementSettings,
  now: Date = new Date(),
): boolean {
  if (!announcement.enabled) return false;
  if (!announcement.scheduleEnabled) return true;

  if (announcement.startsAt) {
    const start = new Date(announcement.startsAt);
    if (!Number.isNaN(start.getTime()) && now < start) return false;
  }
  if (announcement.endsAt) {
    const end = new Date(announcement.endsAt);
    if (!Number.isNaN(end.getTime()) && now > end) return false;
  }
  return true;
}
