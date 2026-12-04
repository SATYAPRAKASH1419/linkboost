'use client';

interface EditorActionButtonsProps {
  publishStatus: 'idle' | 'publishing' | 'published' | 'error';
  onOpenPreview: () => void;
  onPublish: () => void;
}

export function EditorActionButtons({
  publishStatus,
  onOpenPreview,
  onPublish,
}: EditorActionButtonsProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {publishStatus === 'error' && (
        <span className="rounded-full bg-blush px-2.5 py-0.5 text-[11px] font-medium text-brand">
          Publish failed — saved locally
        </span>
      )}
      <button
        type="button"
        onClick={onOpenPreview}
        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border-default bg-surface-card px-3.5 text-xs font-semibold text-text-primary transition-all hover:bg-surface-panel active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <svg className="w-3.5 h-3.5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <span>Preview</span>
      </button>

      <button
        type="button"
        onClick={onPublish}
        disabled={publishStatus === 'publishing'}
        className="inline-flex h-9 items-center gap-2 rounded-xl bg-ink px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-ink-soft active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {publishStatus === 'published' ? (
          <>
            <svg className="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span>Published</span>
          </>
        ) : publishStatus === 'publishing' ? (
          <span>Publishing...</span>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span>Publish</span>
          </>
        )}
      </button>
    </div>
  );
}
