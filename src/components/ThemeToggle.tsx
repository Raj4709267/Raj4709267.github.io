"use client";

import { useSyncExternalStore } from "react";

const KEY = "rkm-theme";

/**
 * Reads the theme straight off the <html> class list rather than mirroring it
 * into state — the no-flash script in <head> is the source of truth.
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("lumos");
const getServerSnapshot = () => false;

/** Nox (night) ⇄ Lumos (parchment). */
export default function ThemeToggle() {
  const lumos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !lumos;
    document.documentElement.classList.toggle("lumos", next);
    try {
      localStorage.setItem(KEY, next ? "lumos" : "nox");
    } catch {
      /* storage unavailable — the theme simply won't persist */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        lumos
          ? "Switch to night theme (Nox)"
          : "Switch to parchment theme (Lumos)"
      }
      title={lumos ? "Nox" : "Lumos"}
      className="group relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-gold transition-colors duration-300 hover:border-line-strong"
    >
      <span className="absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(circle,var(--gold),transparent_70%)]" />
      <svg
        viewBox="0 0 24 24"
        className="relative h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {lumos ? (
          <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="3.8" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
          </>
        )}
      </svg>
    </button>
  );
}
