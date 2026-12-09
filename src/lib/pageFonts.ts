export const PAGE_FONT_CSS: Record<string, string> = {
  Inter: 'var(--font-inter), "Inter", sans-serif',
  "Plus Jakarta Sans":
    'var(--font-plus-jakarta), "Plus Jakarta Sans", sans-serif',
  "DM Sans": 'var(--font-dm-sans), "DM Sans", sans-serif',
  Outfit: 'var(--font-outfit), "Outfit", sans-serif',
  "Playfair Display":
    'var(--font-playfair), "Playfair Display", Georgia, serif',
  "JetBrains Mono": 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
  "Space Mono": 'var(--font-space-mono), "Space Mono", monospace',
  Lora: 'var(--font-lora), "Lora", Georgia, serif',
  Raleway: 'var(--font-raleway), "Raleway", sans-serif',
  Nunito: 'var(--font-nunito), "Nunito", sans-serif',
};

export function getPageFontFamily(fontName: string): string {
  return PAGE_FONT_CSS[fontName] ?? `'${fontName}', sans-serif`;
}
