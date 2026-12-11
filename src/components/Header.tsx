"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import ResumeMenu from "./ResumeMenu";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the nav link for the section in the middle of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape or when the viewport grows past it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-5xl rounded-2xl border border-line bg-surface/90 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] supports-[backdrop-filter]:bg-surface/80 supports-[backdrop-filter]:backdrop-blur-md">
        <div className="flex h-14 items-center justify-between pl-4 pr-2">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-invert text-[11px] font-semibold tracking-tight text-invert-ink">
              RM
            </span>
            <span className="text-sm font-semibold tracking-tight text-ink">
              {profile.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "true" : undefined}
                    className="rounded-full px-3 py-1.5 text-muted transition-colors hover:text-ink aria-[current]:bg-subtle aria-[current]:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <div className="ml-1 hidden sm:block">
              <ResumeMenu
                label="Resume"
                className="rounded-full bg-invert px-4 py-1.5 text-sm font-medium text-invert-ink transition-opacity hover:opacity-85"
              />
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-subtle md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Primary"
          hidden={!open}
          className="border-t border-line md:hidden"
        >
          <ul className="flex flex-col p-2 text-[15px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-muted hover:bg-subtle hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-1 border-t border-line pt-1">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 font-medium text-ink hover:bg-subtle"
              >
                View resume
              </a>
            </li>
            <li>
              <a
                href={profile.resume}
                download="Raj_Kumar_Mahto_Resume.pdf"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 font-medium text-ink hover:bg-subtle"
              >
                Download resume (PDF)
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
