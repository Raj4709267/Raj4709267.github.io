"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { navLinks, profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import Crest from "./Crest";
import ResumeButton from "./ResumeButton";
import MusicToggle from "./MusicToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — back to top`}
        >
          <span className="relative block">
            {/* The Sorting Hat, perched on the crest — it tips when you hover.
                The box crops the image's dangling straps to the hat itself. */}
            <span className="pointer-events-none absolute -left-1.5 -top-[19px] z-10 h-[26px] w-11 origin-bottom overflow-hidden transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-6">
              <Image
                src="/sorting-hat.png"
                alt=""
                width={176}
                height={176}
                priority
                className="h-full w-full -rotate-12 object-cover object-top drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
              />
            </span>
            <Crest className="h-9 w-8 text-gold transition-transform duration-500 group-hover:scale-105" />
          </span>
          <span className="hidden font-display text-lg tracking-wide text-ink sm:block">
            Raj Kumar <span className="text-gold">Mahto</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Sections">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-active={active === link.href}
              className="link-quill label-mono text-muted transition-colors duration-300 hover:text-ink data-[active=true]:text-gold"
            >
              <span className="mr-1.5 text-gold/50">{link.numeral}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MusicToggle />
          <ThemeToggle />
          <ResumeButton className="hidden sm:block" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-gold lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className="h-px origin-left bg-gold transition-transform duration-150"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <div
        className={`fixed inset-x-0 top-20 z-40 origin-top border-b border-line bg-bg/95 backdrop-blur-xl transition-all duration-400 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <nav className="container-x flex flex-col py-4" aria-label="Sections">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line/60 py-4 font-title text-2xl text-ink last:border-0"
            >
              <span className="label-mono text-gold/60">{link.numeral}</span>
              {link.label}
            </a>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={profile.resumeView}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-full border border-line-strong py-3 text-center label-mono text-gold"
            >
              View Résumé
            </a>
            <a
              href={profile.resumeDownload}
              download
              onClick={() => setOpen(false)}
              className="rounded-full border border-line-strong py-3 text-center label-mono text-gold"
            >
              Download
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
