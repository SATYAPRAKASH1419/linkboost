/**
 * Centralized brand domain, URL builders, support emails, and localStorage keys.
 */

export const SITE_DOMAIN = "crowdup.bio";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE_DOMAIN}`;

export const SITE_EMAILS = {
  hello: `hello@${SITE_DOMAIN}`,
  support: `support@${SITE_DOMAIN}`,
  partners: `partners@${SITE_DOMAIN}`,
  press: `press@${SITE_DOMAIN}`,
} as const;

export function getPublicProfilePath(username: string): string {
  const clean = username.trim().replace(/^@+/, "");
  return `/${clean}`;
}

export function getPublicProfileDisplayUrl(username: string): string {
  const clean = username.trim().replace(/^@+/, "");
  return clean ? `${SITE_DOMAIN}/${clean}` : `${SITE_DOMAIN}/yourname`;
}

export function getPublicProfileUrl(username: string, origin?: string): string {
  const clean = username.trim().replace(/^@+/, "");
  const base = (origin || SITE_URL).replace(/\/+$/, "");
  return clean ? `${base}/${clean}` : base;
}

export const STORAGE_KEYS = {
  theme: "crowdup-theme",
  pageConfig: (username: string) => `crowdup:page-config:${username}`,
  headerBio: (username: string) => `crowdup:header-bio:${username}`,
  announcement: (username: string) => `crowdup:announcement:${username}`,
  qr: (username: string) => `crowdup:qr:${username}`,
  notifications: (username: string) => `crowdup:notifications:${username}`,
} as const;
