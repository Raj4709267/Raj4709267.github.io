"use client";

import { useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  /** The raw text placed on the clipboard. */
  value: string;
  /** Names the thing being copied, for the tooltip and screen readers. */
  label: string;
  /** "inverted" sits on the dark contact panel. */
  tone?: "default" | "inverted";
};

const tones = {
  default:
    "h-8 w-8 rounded-md border-line bg-surface hover:border-line-strong hover:text-ink",
  inverted:
    "h-11 w-11 rounded-full border-invert-ink/20 hover:border-invert-ink/50",
} as const;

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
  tone = "default",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (event: React.MouseEvent) => {
    event.preventDefault();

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
      className={`grid shrink-0 place-items-center border transition-colors ${tones[tone]} ${
        tone === "inverted"
          ? copied
            ? "text-invert-ink"
            : "text-invert-ink/70 hover:text-invert-ink"
          : copied
            ? "text-accent"
            : "text-faint"
      }`}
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
