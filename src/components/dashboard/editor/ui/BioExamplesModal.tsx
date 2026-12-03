'use client';

import { useEffect, useState } from 'react';
import { BIO_TEMPLATE_CATEGORIES } from '../data/bioTemplates';

interface BioExamplesModalProps {
  onClose: () => void;
  onSelect: (bio: string) => void;
}

export function BioExamplesModal({ onClose, onSelect }: BioExamplesModalProps) {
  const [activeCategory, setActiveCategory] = useState(BIO_TEMPLATE_CATEGORIES[0].id);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const current =
    BIO_TEMPLATE_CATEGORIES.find((c) => c.id === activeCategory) ??
    BIO_TEMPLATE_CATEGORIES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bio examples and inspiration"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overscroll-contain overflow-y-auto"
    >
      <div className="w-full max-w-lg rounded-2xl border border-border-default bg-surface-card p-5 shadow-xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-text-primary">Bio examples</h3>
            <p className="text-xs text-text-muted mt-0.5">
              Pick a starting template and customize it to match your voice.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bio examples"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-surface-panel hover:text-text-primary"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Bio categories">
          {BIO_TEMPLATE_CATEGORIES.map((cat) => {
            const active = cat.id === current.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                  active
                    ? 'border-ink bg-ink text-white'
                    : 'border-border-subtle bg-surface-panel text-text-secondary hover:border-border-default hover:text-text-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
          {current.examples.map((example, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onSelect(example);
                onClose();
              }}
              className="group flex w-full items-start justify-between gap-3 rounded-xl border border-border-subtle bg-surface-panel/40 p-3 text-left transition-all hover:border-ink hover:bg-surface-card"
            >
              <div className="space-y-1">
                <p className="text-xs text-text-primary leading-relaxed">{example}</p>
                <p className="font-mono text-[10px] text-text-subtle">
                  {example.length}/160 chars
                </p>
              </div>
              <span className="shrink-0 rounded-lg border border-border-default bg-surface-card px-2.5 py-1 text-[11px] font-semibold text-text-primary group-hover:bg-ink group-hover:text-white group-hover:border-ink transition-colors">
                Use
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
