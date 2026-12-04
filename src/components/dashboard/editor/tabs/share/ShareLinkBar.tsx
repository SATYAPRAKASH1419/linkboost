'use client';

interface ShareLinkBarProps {
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
}

export function ShareLinkBar({
  onDownloadPng,
  onDownloadSvg,
}: ShareLinkBarProps) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onDownloadPng}
          className="py-2 rounded-xl border border-stone-200 dark:border-zinc-800 hover:border-rose-500 text-xs font-medium text-stone-700 dark:text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          Export QR (.png)
        </button>
        <button
          type="button"
          onClick={onDownloadSvg}
          className="py-2 rounded-xl border border-stone-200 dark:border-zinc-800 hover:border-rose-500 text-xs font-medium text-stone-700 dark:text-zinc-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          Export vector (.svg)
        </button>
      </div>
    </div>
  );
}
