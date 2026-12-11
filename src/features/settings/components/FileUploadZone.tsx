"use client";

import { useRef } from "react";

interface FileUploadZoneProps {
  onUpload?: (file: File) => void;
}

export function FileUploadZone({ onUpload }: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.type !== "application/pdf") {
      alert("Only PDF files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be under 10 MB.");
      return;
    }
    onUpload?.(file);
  }

  return (
    <div
      className="mx-6 my-4 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border-default bg-surface-panel px-6 py-10 transition-colors hover:border-brand hover:bg-surface-card"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFiles(e.dataTransfer.files);
      }}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-card text-text-muted">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-text-primary">
          Drop a PDF here, or{" "}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="text-brand underline-offset-2 hover:underline"
          >
            browse
          </button>
        </p>
        <p className="mt-0.5 text-xs text-text-muted">PDF only · max 10 MB</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
