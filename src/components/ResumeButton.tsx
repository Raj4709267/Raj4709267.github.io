"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

type Props = {
  /** Visual treatment of the trigger. */
  variant?: "outline" | "ghost";
  /** Which side the option menu unfurls towards. */
  placement?: "bottom" | "top";
  label?: string;
  className?: string;
};

const triggerStyles = {
  outline:
    "rounded-full border border-line-strong px-5 py-2.5 label-mono text-gold transition-all duration-300 hover:bg-gold hover:text-bg",
  ghost:
    "rounded-full border border-line-strong px-9 py-4 label-mono text-ink transition-colors duration-300 hover:border-gold hover:text-gold",
} as const;

export default function ResumeButton({
  variant = "outline",
  placement = "bottom",
  label = "Résumé",
  className = "",
}: Props) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Touch devices have no hover — close when tapping elsewhere.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const above = placement === "top";

  return (
    <div
      ref={wrapRef}
      className={`relative ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`${triggerStyles[variant]} inline-flex w-full items-center justify-center gap-2`}
      >
        {label}
        <svg
          viewBox="0 0 24 24"
          className={`h-3 w-3 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        role="menu"
        aria-label="Résumé options"
        className={`absolute left-1/2 z-50 w-52 -translate-x-1/2 transition-all duration-300 ${
          above ? "bottom-full pb-3" : "top-full pt-3"
        } ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : `pointer-events-none opacity-0 ${above ? "translate-y-2" : "-translate-y-2"}`
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-bg/95 p-1.5 shadow-2xl backdrop-blur-xl">
          <a
            role="menuitem"
            href={profile.resumeView}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors duration-300 hover:bg-gold/10"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-gold"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
              <circle cx="12" cy="12" r="2.6" />
            </svg>
            <span className="label-mono text-ink transition-colors duration-300 group-hover:text-gold">
              View
            </span>
          </a>

          <a
            role="menuitem"
            href={profile.resumeDownload}
            download
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors duration-300 hover:bg-gold/10"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-gold"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              aria-hidden="true"
            >
              <path d="M12 3v12" />
              <path d="M7 11l5 5 5-5" />
              <path d="M4 20h16" />
            </svg>
            <span className="label-mono text-ink transition-colors duration-300 group-hover:text-gold">
              Download
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
