"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ASSETS } from "@/lib/constants/assetConstants";

interface PillItem {
  id: number;
  label: string;
  x: string;
  d: string;
  w: string;
  r: string;
}

const PILL_LABELS = [
  "Shop",
  "Book a call",
  "New video",
  "Free eBook",
  "Join newsletter",
  "UPI \u2713",
  "My links",
  "Watch now",
  "Templates",
  "Say hi",
];

export function PublicProfileNotFoundView() {
  const router = useRouter();
  const [pills, setPills] = useState<PillItem[]>([]);
  const [handleInput, setHandleInput] = useState("");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setPills(
        Array.from({ length: 26 }, (_, i) => ({
          id: i,
          label: PILL_LABELS[i % PILL_LABELS.length],
          x: `${(Math.random() * 88 + 2).toFixed(2)}vw`,
          d: `${(2.4 + Math.random() * 2).toFixed(2)}s`,
          w: `${(Math.random() * 1.2).toFixed(2)}s`,
          r: `${(Math.random() * 80 - 40).toFixed(1)}deg`,
        })),
      );
    });
    const clearTimer = window.setTimeout(() => setPills([]), 6000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(clearTimer);
    };
  }, []);

  const handleFindSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = handleInput
      .trim()
      .replace(/^@/, "")
      .replace(/[^\w.-]/g, "");
    if (cleaned) {
      router.push(`/${encodeURIComponent(cleaned)}`);
    }
  };

  return (
    <div className="cu404-root cu404-fixed">
      <header className="cu404-header">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white no-underline"
          aria-label="CrowdUp home"
        >
          <img
            src={ASSETS.brand.symbolWhite}
            alt=""
            className="h-7 w-7"
          />
          <span className="font-display text-xl font-extrabold tracking-tight">
            CROWDUP
          </span>
        </Link>
        <span className="font-mono text-[13px] opacity-85">Error 404</span>
      </header>

      <main className="cu404-stage">
        <div className="cu404-big" role="img" aria-label="404">
          <span>4</span>
          <div className="cu404-ring">
            <div className="cu404-half">
              <svg viewBox="0 0 200 200">
                <path d="M100 30A70 70 0 0 0 100 170" />
              </svg>
            </div>
            <div className="cu404-half">
              <svg viewBox="0 0 200 200">
                <path d="M100 30A70 70 0 0 1 100 170" />
              </svg>
            </div>
          </div>
          <span>4</span>
        </div>

        <h1 className="cu404-title">This page doesn&apos;t exist yet.</h1>
        <p className="cu404-sub">
          The handle you visited hasn&apos;t been claimed or published yet. Want
          to make it yours?
        </p>

        <div className="cu404-actions">
          <Link className="cu404-btn cu404-btn-primary" href="/">
            Take me home
          </Link>
          <Link className="cu404-btn cu404-btn-ghost" href="/signup">
            Claim your own link
          </Link>
        </div>

        <form
          className="cu404-form"
          onSubmit={handleFindSubmit}
          aria-label="Find a creator"
        >
          <label htmlFor="cu-find-handle">crowdup.bio/</label>
          <input
            id="cu-find-handle"
            name="h"
            value={handleInput}
            onChange={(e) => setHandleInput(e.target.value)}
            placeholder="username"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          <button type="submit">Go</button>
        </form>
      </main>

      <footer className="cu404-footer">
        <span>Share once. Grow everywhere.</span>
      </footer>

      {pills.map((p) => (
        <div
          key={p.id}
          className="cu404-pill"
          style={
            {
              "--x": p.x,
              "--d": p.d,
              "--w": p.w,
              "--r": p.r,
            } as React.CSSProperties
          }
        >
          {p.label}
        </div>
      ))}
    </div>
  );
}
