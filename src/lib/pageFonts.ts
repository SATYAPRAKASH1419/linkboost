export const PAGE_FONT_CSS: Record<string, string> = {
  Inter: 'var(--font-inter), "Inter", sans-serif',
  'DM Sans': 'var(--font-dm-sans), "DM Sans", sans-serif',
  'Playfair Display': 'var(--font-playfair), "Playfair Display", Georgia, serif',
  'Space Mono': 'var(--font-space-mono), "Space Mono", monospace',
  Lora: 'var(--font-lora), "Lora", Georgia, serif',
  Raleway: 'var(--font-raleway), "Raleway", sans-serif',
  Nunito: 'var(--font-nunito), "Nunito", sans-serif',
};

export function getPageFontFamily(fontName: string): string {
  return PAGE_FONT_CSS[fontName] ?? `'${fontName}', sans-serif`;
}
