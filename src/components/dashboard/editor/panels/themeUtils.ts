import type {
  ButtonStyle,
  CornerIdx,
  PageThemeId,
  ShadowStyle,
  WallpaperPatternType,
  WallpaperStyle,
} from '../types';

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? null : [r, g, b];
  }
  if (clean.length !== 6) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b) ? null : [r, g, b];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(fgHex: string, bgHex: string): number | null {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  if (!fg || !bg) return null;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getContrastBadge(ratio: number | null): {
  label: string;
  ratioText: string;
  tone: 'good' | 'warn' | 'poor';
} {
  if (ratio === null) {
    return { label: 'Check', ratioText: '—', tone: 'warn' };
  }
  const ratioText = `${ratio.toFixed(1)}:1`;
  if (ratio >= 4.5) {
    return { label: ratio >= 7 ? 'AAA' : 'AA Pass', ratioText, tone: 'good' };
  }
  if (ratio >= 3) {
    return { label: 'AA Large', ratioText, tone: 'warn' };
  }
  return { label: 'Low', ratioText, tone: 'poor' };
}

export function pickAccessibleTextColor(bgHex: string): string {
  const rgb = hexToRgb(bgHex);
  if (!rgb) return '#18181B';
  return relativeLuminance(rgb) > 0.36 ? '#18181B' : '#FFFFFF';
}

export interface CuratedThemePreset {
  id: string;
  themeId: PageThemeId;
  name: string;
  tagline: string;
  mood: 'light' | 'dark' | 'bold';
  bg: string;
  btn: string;
  btnText: string;
  text: string;
  accent: string;
  wallpaperStyle: WallpaperStyle;
  buttonStyle: ButtonStyle;
  cornerIdx: CornerIdx;
  btnShadow: ShadowStyle;
  pageFont: string;
  altTitleFont: boolean;
}

export const CURATED_THEME_PRESETS: CuratedThemePreset[] = [
  {
    id: 'porcelain',
    themeId: 'porcelain',
    name: 'Porcelain',
    tagline: 'Warm editorial light',
    mood: 'light',
    bg: '#FAF8F5',
    btn: '#FFFFFF',
    btnText: '#18181B',
    text: '#18181B',
    accent: '#E23744',
    wallpaperStyle: 'fill',
    buttonStyle: 'filled',
    cornerIdx: 2,
    btnShadow: 'soft',
    pageFont: 'Inter',
    altTitleFont: false,
  },
  {
    id: 'matcha',
    themeId: 'porcelain',
    name: 'Matcha Studio',
    tagline: 'Calm sage & serif',
    mood: 'light',
    bg: '#EEF3ED',
    btn: '#FFFFFF',
    btnText: '#1C2E22',
    text: '#1C2E22',
    accent: '#2F6F4E',
    wallpaperStyle: 'blur',
    buttonStyle: 'filled',
    cornerIdx: 2,
    btnShadow: 'soft',
    pageFont: 'DM Sans',
    altTitleFont: true,
  },
  {
    id: 'blush',
    themeId: 'blush',
    name: 'Blush',
    tagline: 'Soft rose studio',
    mood: 'light',
    bg: '#FDEBED',
    btn: '#FFFFFF',
    btnText: '#5C0F1B',
    text: '#5C0F1B',
    accent: '#E23744',
    wallpaperStyle: 'blur',
    buttonStyle: 'filled',
    cornerIdx: 3,
    btnShadow: 'soft',
    pageFont: 'Nunito',
    altTitleFont: false,
  },
  {
    id: 'sand-brutal',
    themeId: 'porcelain',
    name: 'Sand Print',
    tagline: 'Crisp neo-editorial',
    mood: 'light',
    bg: '#F3EDE2',
    btn: '#FFFFFF',
    btnText: '#18181B',
    text: '#18181B',
    accent: '#18181B',
    wallpaperStyle: 'pattern',
    buttonStyle: 'filled',
    cornerIdx: 1,
    btnShadow: 'hard',
    pageFont: 'Space Mono',
    altTitleFont: false,
  },
  {
    id: 'ink',
    themeId: 'ink',
    name: 'Obsidian',
    tagline: 'Crisp dark monochrome',
    mood: 'dark',
    bg: '#18181B',
    btn: '#2B2B30',
    btnText: '#F4F4F5',
    text: '#F4F4F5',
    accent: '#E23744',
    wallpaperStyle: 'fill',
    buttonStyle: 'filled',
    cornerIdx: 2,
    btnShadow: 'none',
    pageFont: 'Inter',
    altTitleFont: false,
  },
  {
    id: 'midnight',
    themeId: 'ink',
    name: 'Midnight',
    tagline: 'Deep slate & glow',
    mood: 'dark',
    bg: '#0F172A',
    btn: '#1E293B',
    btnText: '#F8FAFC',
    text: '#F8FAFC',
    accent: '#38BDF8',
    wallpaperStyle: 'blur',
    buttonStyle: 'filled',
    cornerIdx: 3,
    btnShadow: 'soft',
    pageFont: 'DM Sans',
    altTitleFont: false,
  },
  {
    id: 'wine',
    themeId: 'wine',
    name: 'Wine',
    tagline: 'Deep velvet burgundy',
    mood: 'bold',
    bg: '#5C0F1B',
    btn: '#FDEBED',
    btnText: '#2A0A10',
    text: '#FDEBED',
    accent: '#E23744',
    wallpaperStyle: 'gradient',
    buttonStyle: 'filled',
    cornerIdx: 2,
    btnShadow: 'none',
    pageFont: 'Lora',
    altTitleFont: true,
  },
  {
    id: 'cranberry',
    themeId: 'cranberry',
    name: 'Cranberry',
    tagline: 'Bold creator statement',
    mood: 'bold',
    bg: '#E23744',
    btn: '#FFFFFF',
    btnText: '#5C0F1B',
    text: '#FFFFFF',
    accent: '#18181B',
    wallpaperStyle: 'gradient',
    buttonStyle: 'filled',
    cornerIdx: 3,
    btnShadow: 'strong',
    pageFont: 'DM Sans',
    altTitleFont: false,
  },
];

export const BUTTON_PRESETS: {
  id: string;
  label: string;
  buttonStyle: ButtonStyle;
  cornerIdx: CornerIdx;
  btnShadow: ShadowStyle;
}[] = [
  { id: 'clean-pill', label: 'Clean Pill', buttonStyle: 'filled', cornerIdx: 3, btnShadow: 'soft' },
  { id: 'soft-card', label: 'Soft Card', buttonStyle: 'filled', cornerIdx: 2, btnShadow: 'soft' },
  { id: 'neo-brutal', label: 'Neo-Brutal', buttonStyle: 'filled', cornerIdx: 1, btnShadow: 'hard' },
  { id: 'minimal-outline', label: 'Minimal Line', buttonStyle: 'outline', cornerIdx: 2, btnShadow: 'none' },
];

export const BUTTON_COLOR_COMBINATIONS: {
  name: string;
  btn: string;
  btnText: string;
  shadow: string;
}[] = [
  { name: 'Blush', btn: '#FDEBED', btnText: '#5C0F1B', shadow: '#5C0F1B' },
  { name: 'Amber', btn: '#FEF3C7', btnText: '#78350F', shadow: '#92400E' },
  { name: 'Sage', btn: '#E7F3EC', btnText: '#14452F', shadow: '#1B5E3F' },
  { name: 'Sky', btn: '#E0F2FE', btnText: '#0C4A6E', shadow: '#0369A1' },
  { name: 'Lavender', btn: '#F3E8FF', btnText: '#4C1D95', shadow: '#6D28D9' },
  { name: 'Peach', btn: '#FFEDD5', btnText: '#7C2D12', shadow: '#9A3412' },
  { name: 'Mint', btn: '#CCFBF1', btnText: '#134E4A', shadow: '#0F766E' },
  { name: 'Sand', btn: '#F5EFE6', btnText: '#3E2F23', shadow: '#5C4738' },
];

export const COLOR_HARMONIES: {
  name: string;
  bg: string;
  btn: string;
  btnText: string;
  shadow: string;
  text: string;
}[] = [
  { name: 'Porcelain', bg: '#FAF8F5', btn: '#FFFFFF', btnText: '#18181B', shadow: '#18181B', text: '#18181B' },
  { name: 'Blush', bg: '#FFF5F6', btn: '#FDEBED', btnText: '#5C0F1B', shadow: '#5C0F1B', text: '#5C0F1B' },
  { name: 'Amber', bg: '#FFFBEB', btn: '#FEF3C7', btnText: '#78350F', shadow: '#92400E', text: '#78350F' },
  { name: 'Sage', bg: '#F4F9F5', btn: '#E7F3EC', btnText: '#14452F', shadow: '#1B5E3F', text: '#14452F' },
  { name: 'Sky', bg: '#F0F9FF', btn: '#E0F2FE', btnText: '#0C4A6E', shadow: '#0369A1', text: '#0C4A6E' },
  { name: 'Lavender', bg: '#FAF5FF', btn: '#F3E8FF', btnText: '#4C1D95', shadow: '#6D28D9', text: '#4C1D95' },
  { name: 'Espresso', bg: '#231916', btn: '#3A2B26', btnText: '#FAF3EE', shadow: '#140E0C', text: '#FAF3EE' },
  { name: 'Midnight', bg: '#0F172A', btn: '#1E293B', btnText: '#F8FAFC', shadow: '#020617', text: '#F8FAFC' },
];

export const WALLPAPER_SWATCHES: { name: string; hex: string }[] = [
  { name: 'Porcelain', hex: '#FAF8F5' },
  { name: 'Sand', hex: '#F3EDE2' },
  { name: 'Blush', hex: '#FDEBED' },
  { name: 'Sage', hex: '#ECF3EE' },
  { name: 'Mist', hex: '#EFF4F8' },
  { name: 'Obsidian', hex: '#18181B' },
  { name: 'Wine', hex: '#5C0F1B' },
  { name: 'Midnight', hex: '#0F172A' },
  { name: 'Forest', hex: '#122B22' },
  { name: 'Cranberry', hex: '#E23744' },
];

export const GRADIENT_WALLPAPER_PRESETS: {
  name: string;
  start: string;
  end: string;
  angle: number;
}[] = [
  { name: 'Rose Quartz', start: '#FFF5F6', end: '#FDEBED', angle: 145 },
  { name: 'Sunset Peach', start: '#FFF7ED', end: '#FED7AA', angle: 145 },
  { name: 'Matcha Mist', start: '#F4F9F5', end: '#D1FAE5', angle: 145 },
  { name: 'Ocean Breeze', start: '#F0F9FF', end: '#BAE6FD', angle: 160 },
  { name: 'Lavender Cloud', start: '#FAF5FF', end: '#E9D5FF', angle: 145 },
  { name: 'Velvet Wine', start: '#5C0F1B', end: '#9F1239', angle: 145 },
  { name: 'Midnight Indigo', start: '#0F172A', end: '#312E81', angle: 145 },
  { name: 'Obsidian Ember', start: '#18181B', end: '#7F1D1D', angle: 155 },
];

export const AMBIENT_WALLPAPER_PRESETS: {
  name: string;
  base: string;
  orb1: string;
  orb2: string;
}[] = [
  { name: 'Blush Aura', base: '#FFF5F6', orb1: '#FB7185', orb2: '#FBBF24' },
  { name: 'Aurora', base: '#F0FDF4', orb1: '#34D399', orb2: '#38BDF8' },
  { name: 'Golden Hour', base: '#FFFBEB', orb1: '#F59E0B', orb2: '#FB7185' },
  { name: 'Lilac Haze', base: '#FAF5FF', orb1: '#A78BFA', orb2: '#F472B6' },
  { name: 'Neon Dusk', base: '#0F172A', orb1: '#6366F1', orb2: '#EC4899' },
  { name: 'Midnight Berry', base: '#18181B', orb1: '#E23744', orb2: '#F59E0B' },
];

export const PATTERN_OPTIONS: {
  id: WallpaperPatternType;
  label: string;
}[] = [
  { id: 'dots', label: 'Micro Dots' },
  { id: 'grid', label: 'Studio Grid' },
  { id: 'diagonal', label: 'Diagonal' },
  { id: 'checker', label: 'Checker' },
  { id: 'cross', label: 'Crosshatch' },
  { id: 'rings', label: 'Rings' },
];

export const FONT_METADATA: Record<string, { role: string; sample: string }> = {
  Inter: { role: 'Clean UI sans', sample: 'Sharp, modern, effortless to scan' },
  'DM Sans': { role: 'Geometric sans', sample: 'Friendly proportions with studio clarity' },
  'Playfair Display': { role: 'Editorial serif', sample: 'High-contrast magazine elegance' },
  'Space Mono': { role: 'Technical mono', sample: 'Crisp monospace for builders & devs' },
  Lora: { role: 'Warm book serif', sample: 'Balanced serif for writers & coaches' },
  Raleway: { role: 'Refined display', sample: 'Airy, fashion-forward letterforms' },
  Nunito: { role: 'Soft rounded', sample: 'Approachable, warm & conversational' },
};

export const FONT_PAIRING_PRESETS: {
  id: string;
  label: string;
  desc: string;
  pageFont: string;
  altTitleFont: boolean;
}[] = [
  {
    id: 'studio',
    label: 'Studio Clean',
    desc: 'Inter body + matching title',
    pageFont: 'Inter',
    altTitleFont: false,
  },
  {
    id: 'editorial',
    label: 'Editorial Serif',
    desc: 'DM Sans body + Playfair title',
    pageFont: 'DM Sans',
    altTitleFont: true,
  },
  {
    id: 'tech',
    label: 'Builder Mono',
    desc: 'Space Mono + clean contrast',
    pageFont: 'Space Mono',
    altTitleFont: false,
  },
  {
    id: 'journal',
    label: 'Warm Journal',
    desc: 'Lora serif + Playfair title',
    pageFont: 'Lora',
    altTitleFont: true,
  },
];
