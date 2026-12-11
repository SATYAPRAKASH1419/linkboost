"use client";

interface FileRow {
  name: string;
  type: "pdf" | "image";
  sizeMb: number;
  uploadedAt: string;
  linkedBlock?: string;
}

interface FileManagerTableProps {
  files: FileRow[];
}

function FileTypeIcon({ type }: { type: FileRow["type"] }) {
  if (type === "pdf") {
    return (
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand">
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-panel text-text-secondary">
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
        />
      </svg>
    </div>
  );
}

export function FileManagerTable({ files }: FileManagerTableProps) {
  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-panel text-text-muted">
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
            />
          </svg>
        </div>
        <p className="text-sm font-medium text-text-primary">No files yet</p>
        <p className="mt-1 text-xs text-text-muted">
          Upload a PDF to link it to a Gated PDF block on your page.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border-subtle">
            {["File", "Size", "Uploaded", "Linked block", ""].map((h) => (
              <th
                key={h}
                className="px-6 py-3 text-left text-xs font-medium text-text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {files.map((f) => (
            <tr key={f.name} className="group hover:bg-surface-panel/50">
              <td className="px-6 py-3">
                <div className="flex items-center gap-3">
                  <FileTypeIcon type={f.type} />
                  <span className="max-w-[200px] truncate font-medium text-text-primary">
                    {f.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-3 font-mono text-xs text-text-muted">
                {f.sizeMb.toFixed(1)} MB
              </td>
              <td className="px-6 py-3 text-xs text-text-muted">
                {f.uploadedAt}
              </td>
              <td className="px-6 py-3 text-xs text-text-secondary">
                {f.linkedBlock ?? <span className="text-text-subtle">—</span>}
              </td>
              <td className="px-6 py-3">
                <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    type="button"
                    className="rounded-md border border-border-subtle px-2.5 py-1 text-xs text-text-secondary hover:bg-surface-panel"
                  >
                    Copy URL
                  </button>
                  <button
                    type="button"
                    className="rounded-md border border-red-100 px-2.5 py-1 text-xs text-brand hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
