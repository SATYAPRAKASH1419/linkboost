"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/dashboard/shell/DashboardIcons";

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterDropdownProps {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const activeOption = options.find((opt) => opt.value === value);
  const isFiltered = value !== "all";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors ${
          isFiltered
            ? "border-ink bg-ink text-white"
            : "border-border-default bg-surface-card text-text-primary hover:bg-surface-panel"
        }`}
      >
        <span>
          {isFiltered && activeOption
            ? `${label}: ${activeOption.label}`
            : label}
        </span>
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 z-20 mt-1.5 min-w-[180px] rounded-xl border border-border-subtle bg-surface-card p-1.5 shadow-lg">
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs transition-colors ${
                  selected
                    ? "bg-surface-panel font-semibold text-text-primary"
                    : "text-text-secondary hover:bg-surface-panel/70 hover:text-text-primary"
                }`}
              >
                <span>{option.label}</span>
                {selected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
