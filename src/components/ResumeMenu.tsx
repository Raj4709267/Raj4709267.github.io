"use client";

import { useEffect, useId, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { ChevronDownIcon, DownloadIcon, EyeIcon } from "./Icons";

type Props = {
  label: string;
  /** Classes for the trigger button. */
  className?: string;
  /** Which edge of the trigger the menu lines up with. */
  align?: "left" | "right";
};

const downloadName = "Raj_Kumar_Mahto_Resume.pdf";

export default function ResumeMenu({ label, className = "", align = "right" }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item =
    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none";

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className={`inline-flex items-center gap-1.5 ${className}`}
      >
        {label}
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={menuId}
        role="menu"
        hidden={!open}
        className={`absolute top-full z-50 mt-2 min-w-48 rounded-xl border border-line bg-surface p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-12px_rgb(0_0_0/0.25)] ${
          align === "right" ? "right-0" : "left-0"
        }`}
      >
        <a
          role="menuitem"
          href={profile.resume}
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
          className={item}
        >
          <EyeIcon className="h-4 w-4 text-muted" />
          View resume
        </a>
        <a
          role="menuitem"
          href={profile.resume}
          download={downloadName}
          onClick={() => setOpen(false)}
          className={item}
        >
          <DownloadIcon className="h-4 w-4 text-muted" />
          Download PDF
        </a>
      </div>
    </div>
  );
}
