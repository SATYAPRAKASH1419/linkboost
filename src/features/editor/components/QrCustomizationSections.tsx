"use client";

import {
  DEFAULT_QR_SETTINGS,
  QR_STYLE_PRESETS,
} from "@/features/editor/data/qrConstants";
import type {
  QrBadgeStyle,
  QrCodeSettings,
  QrEyeStyle,
  QrModuleStyle,
  QrShineEffect,
  QrShineTint,
} from "@/features/editor/types";
import { QrCodeSvg } from "@/features/editor/components/QrCodeSvg";
import {
  ColorRow,
  OptionGroup,
  ToggleRow,
} from "@/features/editor/components/QrControlsPrimitives";

interface QrCustomizationSectionsProps {
  qrSettings: QrCodeSettings;
  fullUrl: string;
  initialChar: string;
  scanState: "checking" | "ok" | "warn" | "unavailable";
  onChange: (patch: Partial<QrCodeSettings>) => void;
}

export function QrCustomizationSections({
  qrSettings,
  fullUrl,
  initialChar,
  scanState,
  onChange,
}: QrCustomizationSectionsProps) {
  return (
    <>
      {/* QR Style Presets */}
      <div className="space-y-3 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
        <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200">
          Signature QR styles
        </p>
        <div className="grid grid-cols-3 gap-2">
          {QR_STYLE_PRESETS.map((preset) => {
            const active = qrSettings.style === preset.id;
            const thumbSettings: QrCodeSettings = {
              ...DEFAULT_QR_SETTINGS,
              ...preset.settings,
              style: preset.id,
            };
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  onChange({ ...preset.settings, style: preset.id })
                }
                className={`group relative p-2 rounded-xl border text-center transition-all cursor-pointer ${
                  active
                    ? "border-rose-600 bg-rose-50/70 dark:bg-rose-950/30"
                    : "border-stone-200 dark:border-zinc-800 hover:border-stone-400"
                }`}
              >
                <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-stone-100 dark:bg-zinc-900 p-1 mb-1.5">
                  <QrCodeSvg
                    settings={thumbSettings}
                    url={fullUrl}
                    initialChar={initialChar}
                    still
                    ariaLabel={`${preset.name} QR preset`}
                  />
                  {preset.pro && (
                    <span className="absolute top-1 right-1 rounded-full bg-rose-600 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white">
                      Pro
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-stone-800 dark:text-zinc-200 leading-tight">
                  {preset.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Caption */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-stone-700 dark:text-zinc-300">
              Card caption
            </label>
            <span className="font-mono text-[11px] text-stone-400">
              {qrSettings.caption.length}/32
            </span>
          </div>
          <input
            type="text"
            maxLength={32}
            value={qrSettings.caption}
            onChange={(e) => onChange({ caption: e.target.value })}
            placeholder="Scan to open my page"
            className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-rose-600"
          />
        </div>

        {/* Live Scan Check */}
        {scanState !== "unavailable" && (
          <div
            className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium ${
              scanState === "warn"
                ? "border border-dashed border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 text-stone-800 dark:text-stone-200"
                : "border border-stone-200/80 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900/60 text-stone-700 dark:text-zinc-300"
            }`}
          >
            <span
              className={`h-2 w-2 shrink-0 ${
                scanState === "ok"
                  ? "rounded-full bg-emerald-500"
                  : scanState === "warn"
                    ? "rotate-45 rounded-[2px] border-2 border-rose-500"
                    : "rounded-full border-2 border-stone-400 animate-pulse"
              }`}
              aria-hidden="true"
            />
            <span>
              {scanState === "checking"
                ? "Checking scanâ€¦"
                : scanState === "ok"
                  ? "Scan check passed"
                  : "May not scan. Try stronger contrast or a fuller shape."}
            </span>
          </div>
        )}
      </div>

      {/* Shape Controls */}
      <div className="space-y-3.5 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
        <OptionGroup<QrModuleStyle>
          label="Dots"
          value={qrSettings.moduleStyle}
          options={[
            { id: "square", label: "Square" },
            { id: "rounded", label: "Round" },
            { id: "dots", label: "Dots" },
            { id: "diamond", label: "Diamond" },
          ]}
          onSelect={(moduleStyle) => onChange({ moduleStyle, style: "custom" })}
        />
        <OptionGroup<QrEyeStyle>
          label="Corners"
          value={qrSettings.eyeStyle}
          options={[
            { id: "square", label: "Square" },
            { id: "rounded", label: "Round" },
            { id: "circle", label: "Circle" },
          ]}
          onSelect={(eyeStyle) => onChange({ eyeStyle, style: "custom" })}
        />
        <OptionGroup<QrBadgeStyle>
          label="Centre"
          value={qrSettings.badge}
          options={[
            { id: "none", label: "None" },
            { id: "initial", label: "Initial" },
            { id: "mark", label: "CrowdUp" },
          ]}
          onSelect={(badge) => onChange({ badge, style: "custom" })}
        />
      </div>

      {/* Shine Controls */}
      <div className="space-y-3.5 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
        <OptionGroup<QrShineEffect>
          label="Foil shine effect"
          value={qrSettings.shine}
          options={[
            { id: "off", label: "Off" },
            { id: "sweep", label: "Sweep" },
            { id: "sparkle", label: "Sparkle" },
          ]}
          onSelect={(shine) => onChange({ shine })}
        />
        {qrSettings.shine !== "off" && (
          <div className="space-y-3 pt-1">
            <label className="block space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-stone-700 dark:text-zinc-300">
                  Strength
                </span>
                <span className="font-mono text-[11px] text-stone-400">
                  {qrSettings.shineStrength}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={qrSettings.shineStrength}
                onChange={(e) =>
                  onChange({ shineStrength: Number(e.target.value) })
                }
                className="w-full accent-rose-600 cursor-pointer"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-stone-700 dark:text-zinc-300">
                  Speed
                </span>
                <span className="font-mono text-[11px] text-stone-400">
                  {qrSettings.shineSpeed}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={qrSettings.shineSpeed}
                onChange={(e) =>
                  onChange({ shineSpeed: Number(e.target.value) })
                }
                className="w-full accent-rose-600 cursor-pointer"
              />
            </label>
            <OptionGroup<QrShineTint>
              label="Tint"
              value={qrSettings.shineTint}
              options={[
                { id: "white", label: "White" },
                { id: "gold", label: "Gold" },
                { id: "prism", label: "Prism" },
              ]}
              onSelect={(shineTint) => onChange({ shineTint })}
            />
          </div>
        )}
      </div>

      {/* Colour Controls */}
      <div className="space-y-3 pb-5 border-b border-stone-200/80 dark:border-zinc-800">
        <p className="text-xs font-semibold text-stone-800 dark:text-zinc-200">
          Colors
        </p>
        <ColorRow
          label="Foreground"
          value={qrSettings.fgColor}
          onChange={(fgColor) => onChange({ fgColor, style: "custom" })}
        />
        <ToggleRow
          label="Gradient"
          checked={qrSettings.gradient}
          onToggle={() =>
            onChange({ gradient: !qrSettings.gradient, style: "custom" })
          }
        />
        {qrSettings.gradient && (
          <ColorRow
            label="Second colour"
            value={qrSettings.fgColor2}
            onChange={(fgColor2) => onChange({ fgColor2, style: "custom" })}
          />
        )}
        <ToggleRow
          label="Colourful corners"
          checked={qrSettings.colorfulCorners}
          onToggle={() =>
            onChange({
              colorfulCorners: !qrSettings.colorfulCorners,
              style: "custom",
            })
          }
        />
        <ColorRow
          label="Background"
          value={qrSettings.bgColor}
          onChange={(bgColor) => onChange({ bgColor, style: "custom" })}
        />
      </div>
    </>
  );
}
