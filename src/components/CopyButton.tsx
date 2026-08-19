"use client";

import { useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  /** The raw text placed on the clipboard. */
  value: string;
  /** Names the thing being copied, for the tooltip and screen readers. */
  label: string;
  className?: string;
};

/** Falls back to a hidden textarea where the async clipboard API is blocked. */
async function writeToClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const scratch = document.createElement("textarea");
    scratch.value = value;
    scratch.setAttribute("readonly", "");
    scratch.style.position = "fixed";
    scratch.style.opacity = "0";
    document.body.appendChild(scratch);
    scratch.select();
    const ok = document.execCommand?.("copy") ?? false;
    document.body.removeChild(scratch);
    return ok;
  }
}

export default function CopyButton({
  value,
  label,
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (event: React.MouseEvent) => {
    // The whole card is a link — keep the click from navigating.
    event.preventDefault();
    event.stopPropagation();

    if (!(await writeToClipboard(value))) return;

    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? "Copied" : `Copy ${label}`}
      className={`grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-faint opacity-70 transition-all duration-300 hover:border-line-strong hover:text-gold hover:opacity-100 focus-visible:opacity-100 ${
        copied ? "border-line-strong text-gold opacity-100" : ""
      } ${className}`}
    >
      <span aria-live="polite" className="sr-only">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
      <svg
        viewBox="0 0 24 24"
        className="h-[15px] w-[15px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {copied ? (
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        ) : (
          <>
            <rect x="9" y="9" width="11" height="11" rx="2.5" />
            <path d="M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h8.5A1.5 1.5 0 0 1 15 5v.5" />
          </>
        )}
      </svg>
    </button>
  );
}
