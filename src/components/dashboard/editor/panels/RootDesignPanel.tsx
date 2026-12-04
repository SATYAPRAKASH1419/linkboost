// ─── Left category rail for the split-pane Theme studio ───────────────────────

import { THEME_CURATED } from '../types';
import type { DesignPanel, DesignState, DesignSetters } from '../types';

interface Props {
  activePanel: DesignPanel;
  state: DesignState;
  setters: DesignSetters;
}

export function RootDesignPanel({ activePanel, state, setters }: Props) {
  const themeObj =
    THEME_CURATED.find((t) => t.id === state.selectedTheme) ?? THEME_CURATED[0];

  const items: {
    id: DesignPanel;
    label: string;
    meta?: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'theme',
      label: 'Themes',
      meta: themeObj.name,
      icon: (
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/10 relative overflow-hidden"
          style={{ backgroundColor: themeObj.bg }}
        >
          <span
            className="absolute inset-x-1 bottom-1 h-1.5 rounded-xs"
            style={{ backgroundColor: themeObj.btn }}
          />
        </span>
      ),
    },
    {
      id: 'wallpaper',
      label: 'Wallpaper',
      meta: state.wallpaperStyle.charAt(0).toUpperCase() + state.wallpaperStyle.slice(1),
      icon: (
        <span
          className="h-7 w-7 shrink-0 rounded-lg border border-black/10"
          style={{ backgroundColor: state.bgColor }}
        />
      ),
    },
    {
      id: 'buttons',
      label: 'Buttons',
      meta: `${state.buttonStyle === 'filled' ? 'Solid' : state.buttonStyle === 'soft' ? 'Glass' : 'Outline'}${
        state.btnShadow !== 'none' ? ` · ${state.btnShadow}` : ''
      }`,
      icon: (
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-black/10"
          style={{ backgroundColor: state.btnColor }}
        >
          <span
            className="h-1.5 w-4 rounded-xs"
            style={{ backgroundColor: state.btnTextColor }}
          />
        </span>
      ),
    },
    {
      id: 'text',
      label: 'Typography',
      meta: state.pageFont,
      icon: (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-panel">
          <span className="text-xs font-serif font-bold text-text-primary leading-none">
            Aa
          </span>
        </span>
      ),
    },
    {
      id: 'colors',
      label: 'Colors',
      meta: '5 tokens',
      icon: (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-panel gap-0.5">
          {[state.bgColor, state.btnColor, state.pageTextColor].map((c, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full border border-black/10"
              style={{ backgroundColor: c }}
            />
          ))}
        </span>
      ),
    },
  ];

  return (
    <nav
      aria-label="Theme customization categories"
      className="flex xl:flex-col gap-1 overflow-x-auto pb-2 xl:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => {
        const isActive = activePanel === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setters.setDesignPanel(item.id)}
            className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors shrink-0 xl:w-full ${
              isActive
                ? 'bg-surface-subtle text-text-primary shadow-2xs'
                : 'text-text-secondary hover:bg-surface-panel/60 hover:text-text-primary'
            }`}
          >
            {item.icon}
            <div className="min-w-0 flex-1">
              <p className={`text-xs leading-tight whitespace-nowrap xl:whitespace-normal ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </p>
              {item.meta && (
                <p className="hidden xl:block truncate text-[11px] text-text-muted mt-0.5">
                  {item.meta}
                </p>
              )}
            </div>
          </button>
        );
      })}
    </nav>
  );
}
