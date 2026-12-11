// â”€â”€â”€ Buttons sub-panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

import { ColorPill } from "@/features/editor/components/EditorIcons";
import type {
  DesignState,
  DesignSetters,
  CornerIdx,
  ShadowStyle,
  ButtonStyle,
} from "@/features/editor/types";
import { getButtonShadowCss } from "@/features/editor/data/previewPalettes";
import {
  BUTTON_COLOR_COMBINATIONS,
  BUTTON_PRESETS,
  getContrastBadge,
  getContrastRatio,
  pickAccessibleTextColor,
} from "@/features/editor/data/themeUtils";

interface Props {
  state: DesignState;
  setters: DesignSetters;
}

const BTN_STYLES: { id: ButtonStyle; label: string; desc: string }[] = [
  { id: "filled", label: "Solid", desc: "Opaque block fill" },
  { id: "soft", label: "Glass", desc: "Translucent tint" },
  { id: "outline", label: "Outline", desc: "Crisp border stroke" },
];

const CORNERS: { idx: CornerIdx; label: string; rx: string }[] = [
  { idx: 0, label: "Sharp", rx: "4px" },
  { idx: 1, label: "Soft", rx: "8px" },
  { idx: 2, label: "Rounded", rx: "14px" },
  { idx: 3, label: "Pill", rx: "999px" },
];

const SHADOWS: { id: ShadowStyle; label: string }[] = [
  { id: "none", label: "None" },
  { id: "soft", label: "Soft" },
  { id: "strong", label: "Strong" },
  { id: "hard", label: "Hard" },
];

export function ButtonsPanel({ state, setters }: Props) {
  const activeCorner =
    CORNERS.find((c) => c.idx === state.cornerIdx) ?? CORNERS[2];
  const shadowColor = state.btnShadowColor || "#18181B";
  const btnContrast = getContrastBadge(
    getContrastRatio(state.btnTextColor, state.btnColor),
  );

  const livePreviewStyle: React.CSSProperties = {
    borderRadius: activeCorner.rx,
    boxShadow: getButtonShadowCss(state.btnShadow, shadowColor),
    backgroundColor:
      state.buttonStyle === "outline"
        ? "transparent"
        : state.buttonStyle === "soft"
          ? state.btnColor.startsWith("#") && state.btnColor.length === 7
            ? `${state.btnColor}B8`
            : state.btnColor
          : state.btnColor,
    ...(state.buttonStyle === "soft"
      ? { backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }
      : {}),
    color: state.btnTextColor,
    border:
      state.buttonStyle === "outline"
        ? `1.5px solid ${state.btnTextColor}`
        : state.btnShadow === "hard"
          ? `1.5px solid ${shadowColor}`
          : state.btnTextColor.startsWith("#") &&
              state.btnTextColor.length === 7
            ? `1px solid ${state.btnTextColor}1A`
            : "1px solid rgba(0,0,0,0.08)",
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-text-primary">Buttons</h3>
        <p className="text-xs text-text-muted mt-0.5">
          Customize button fill, corner roundness, elevation shadow, and colors.
        </p>
      </div>

      {/* Live interactive sample */}
      <div
        className="rounded-xl border border-border-subtle p-4 flex flex-col items-center justify-center gap-2"
        style={{ backgroundColor: state.bgColor }}
      >
        <button
          type="button"
          className="w-full max-w-[260px] flex items-center justify-between px-4 py-3 text-xs font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.99] cursor-pointer"
          style={livePreviewStyle}
        >
          <span>Tap or hover to test button</span>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </button>
      </div>

      {/* 1-Click Button Presets */}
      <div>
        <p className="text-xs font-semibold text-text-secondary mb-2">
          Quick presets
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {BUTTON_PRESETS.map((preset) => {
            const active =
              state.buttonStyle === preset.buttonStyle &&
              state.cornerIdx === preset.cornerIdx &&
              state.btnShadow === preset.btnShadow;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setters.setButtonStyle(preset.buttonStyle);
                  setters.setCornerIdx(preset.cornerIdx);
                  setters.setBtnShadow(preset.btnShadow);
                }}
                className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900"
                    : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-stone-600 dark:text-zinc-400 hover:border-rose-500 hover:text-stone-900 dark:hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Button style cards */}
      <div>
        <p className="text-xs font-semibold text-text-secondary mb-2.5">
          Fill style
        </p>
        <div className="grid grid-cols-3 gap-2">
          {BTN_STYLES.map((s) => {
            const active = state.buttonStyle === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setters.setButtonStyle(s.id)}
                className={`rounded-xl border p-2 text-left transition-all cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                    : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-stone-400"
                }`}
              >
                <div className="h-11 rounded-lg bg-surface-panel flex items-center justify-center mb-1.5">
                  <div
                    className="w-[74%] h-5.5 flex items-center justify-center"
                    style={{
                      borderRadius: activeCorner.rx,
                      backgroundColor:
                        s.id === "outline"
                          ? "transparent"
                          : s.id === "soft"
                            ? "rgba(90,90,90,0.16)"
                            : "#18181B",
                      border:
                        s.id === "outline" ? "1.5px solid #18181B" : "none",
                    }}
                  >
                    <div
                      className="h-1.5 w-[50%] rounded-full"
                      style={{
                        backgroundColor:
                          s.id === "outline"
                            ? "#18181B"
                            : "rgba(255,255,255,0.7)",
                      }}
                    />
                  </div>
                </div>
                <p className="text-xs font-semibold text-text-primary leading-tight">
                  {s.label}
                </p>
                <p className="text-[10px] text-text-muted mt-0.5">{s.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Corner roundness */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-xs font-semibold text-text-secondary">
            Corner roundness
          </p>
          <span className="text-[11px] text-text-muted">
            {activeCorner.label}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CORNERS.map((c) => {
            const active = state.cornerIdx === c.idx;
            return (
              <button
                key={c.idx}
                type="button"
                onClick={() => setters.setCornerIdx(c.idx)}
                className={`rounded-xl border p-2 flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                    : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-stone-600 dark:text-zinc-400 hover:border-stone-400"
                }`}
              >
                <span
                  className="w-6 h-4 border-t-2 border-l-2 border-current"
                  style={{ borderRadius: `${c.rx} 0 0 0` }}
                />
                <span className="text-[10.5px] font-medium">{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Button shadow */}
      <div>
        <p className="text-xs font-semibold text-text-secondary mb-2.5">
          Elevation shadow
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SHADOWS.map((s) => {
            const active = state.btnShadow === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setters.setBtnShadow(s.id)}
                className={`rounded-xl border p-2 flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white"
                    : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-stone-600 dark:text-zinc-400 hover:border-stone-400"
                }`}
              >
                <span
                  className="h-4 w-10 rounded-md border border-border-default bg-surface-card"
                  style={{ boxShadow: getButtonShadowCss(s.id, shadowColor) }}
                />
                <span className="text-[10.5px] font-medium">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Button colors */}
      <div className="rounded-xl border border-border-subtle bg-surface-panel/40 p-3.5 space-y-3">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-text-primary">
            Color combinations
          </p>
          <div className="flex flex-wrap gap-1.5">
            {BUTTON_COLOR_COMBINATIONS.map((combo) => {
              const active =
                state.btnColor.toUpperCase() === combo.btn.toUpperCase() &&
                state.btnTextColor.toUpperCase() ===
                  combo.btnText.toUpperCase() &&
                shadowColor.toUpperCase() === combo.shadow.toUpperCase();
              return (
                <button
                  key={combo.name}
                  type="button"
                  onClick={() => {
                    setters.setBtnColor(combo.btn);
                    setters.setBtnTextColor(combo.btnText);
                    setters.setBtnShadowColor?.(combo.shadow);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30 text-stone-900 dark:text-white font-semibold"
                      : "border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-stone-600 dark:text-zinc-400 hover:border-rose-500"
                  }`}
                >
                  <span className="flex -space-x-1">
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: combo.btn }}
                    />
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: combo.btnText }}
                    />
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: combo.shadow }}
                    />
                  </span>
                  <span>{combo.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
          <span className="text-xs font-semibold text-text-primary">
            Button fill color
          </span>
          <ColorPill
            hex={state.btnColor}
            label="Button color"
            onChange={setters.setBtnColor}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
          <span className="text-xs font-semibold text-text-primary">
            Button text color
          </span>
          <ColorPill
            hex={state.btnTextColor}
            label="Button text color"
            onChange={setters.setBtnTextColor}
          />
        </div>
        {state.btnShadow !== "none" && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
            <span className="text-xs font-semibold text-text-primary">
              Shadow color
            </span>
            <ColorPill
              hex={shadowColor}
              label="Shadow color"
              onChange={(c) => setters.setBtnShadowColor?.(c)}
            />
          </div>
        )}
        {state.buttonStyle === "filled" && (
          <div className="flex items-center justify-between pt-1 text-[11px]">
            <span className="text-text-muted">
              Contrast:{" "}
              <strong
                className={
                  btnContrast.tone === "good"
                    ? "text-emerald-700"
                    : btnContrast.tone === "warn"
                      ? "text-amber-700"
                      : "text-brand"
                }
              >
                {btnContrast.ratioText} ({btnContrast.label})
              </strong>
            </span>
            {btnContrast.tone === "poor" && (
              <button
                type="button"
                onClick={() =>
                  setters.setBtnTextColor(
                    pickAccessibleTextColor(state.btnColor),
                  )
                }
                className="font-semibold text-brand hover:underline"
              >
                Auto-fix
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
