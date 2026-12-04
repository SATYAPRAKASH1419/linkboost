'use client';

import { useState } from 'react';
import { EditorPhonePreview, type EditorPhonePreviewProps } from './EditorPhonePreview';

type LayerDeviceMode = 'mobile' | 'tablet' | 'desktop';

interface EditorPreviewStageProps {
  pageUrl: string;
  topActions?: React.ReactNode;
  publicPageModalOpen: boolean;
  onPublicPageModalOpenChange: (open: boolean) => void;
  previewProps: Omit<EditorPhonePreviewProps, 'previewMode' | 'fullscreenDesktop'>;
}

export function EditorPreviewStage({
  pageUrl,
  topActions,
  publicPageModalOpen,
  onPublicPageModalOpenChange,
  previewProps,
}: EditorPreviewStageProps) {
  const [layerDevice, setLayerDevice] = useState<LayerDeviceMode>('mobile');
  return (
    <>
      {/* ── Right: Fixed Phone Preview Studio Stage ────────────────────── */}
      <div className="hidden lg:flex lg:h-full lg:flex-col lg:gap-3 lg:min-h-0">
        {topActions && <div className="shrink-0">{topActions}</div>}
        <aside className="flex flex-1 min-h-0 overflow-hidden flex-col items-center justify-center gap-2 rounded-3xl border border-border-subtle bg-surface-panel/70 px-4 py-3">
          <div className="flex items-center justify-center origin-center scale-[0.86] xl:scale-[0.94] 2xl:scale-100">
            <EditorPhonePreview {...previewProps} previewMode="mobile" />
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted shrink-0">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Saved locally</span>
          </div>
        </aside>
      </div>

      {/* ── Multi-Device Preview Layer (Mobile / Tab / Desktop) ──────── */}
      {publicPageModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Multi-device page preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) onPublicPageModalOpenChange(false);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onPublicPageModalOpenChange(false);
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/65 backdrop-blur-sm p-4 overscroll-contain"
        >
          <div className="mb-4 flex w-full max-w-[780px] flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-medium text-white/85 truncate max-w-[220px]">
              {pageUrl}
            </span>

            {/* Device Switcher: Mobile / Tab / Desktop */}
            <div
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md"
              role="radiogroup"
              aria-label="Preview device size"
            >
              {(
                [
                  { id: 'mobile', label: 'Mobile' },
                  { id: 'tablet', label: 'Tab' },
                  { id: 'desktop', label: 'Desktop' },
                ] as const
              ).map((device) => {
                const active = layerDevice === device.id;
                return (
                  <button
                    key={device.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setLayerDevice(device.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {device.id === 'mobile' && (
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="6" y="2" width="12" height="20" rx="2" />
                        <path d="M12 18h.01" />
                      </svg>
                    )}
                    {device.id === 'tablet' && (
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="4" y="2" width="16" height="20" rx="2" />
                        <path d="M12 18h.01" />
                      </svg>
                    )}
                    {device.id === 'desktop' && (
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <path d="M8 21h8M12 17v4" />
                      </svg>
                    )}
                    <span>{device.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onPublicPageModalOpenChange(false)}
              className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
            >
              Close
            </button>
          </div>

          <EditorPhonePreview
            {...previewProps}
            highlightedBlockId={undefined}
            previewMode={layerDevice}
            fullscreenDesktop={layerDevice === 'desktop'}
          />
        </div>
      )}
    </>
  );
}
