import Image from "next/image";
import { highlights, profile } from "@/lib/data";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const socials = [
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
];

const stack = ["React", "TypeScript", "Remix", "Node.js"];

export default function Hero() {
  return (
    <section id="top" className="relative -mt-[4.5rem] overflow-hidden pt-[4.5rem]">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />

      <div className="container-x relative pb-20 pt-14 sm:pb-28 sm:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <div className="flex animate-rise items-center gap-4">
              {/* Small avatar on phones and tablets; the large photo takes over on desktop. */}
              <Image
                src="/raj.jpg"
                alt=""
                width={64}
                height={64}
                priority
                className="h-14 w-14 rounded-full border border-line object-cover object-top lg:hidden"
              />
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to new roles · {profile.location}
              </p>
            </div>

            <h1 className="mt-7 animate-rise text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink [animation-delay:60ms] sm:text-6xl xl:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 animate-rise text-xl font-medium tracking-tight [animation-delay:120ms] sm:text-2xl">
              <span className="text-accent">Frontend Engineer</span>
              <span className="text-faint"> / </span>
              <span className="text-muted">Full-Stack Product Engineer</span>
            </p>

            <p className="mt-7 max-w-xl animate-rise text-base leading-7 text-muted [animation-delay:180ms] sm:text-lg sm:leading-8">
              I build web applications in React, TypeScript and Remix, most
              recently AI-powered SaaS products. For almost three years at{" "}
              <span className="font-medium text-ink">Hypergro.ai</span> I was the
              sole frontend engineer on a multi-tenant ad-creation platform,
              taking it from the first commit to 1k+ brands in production.
            </p>

            <div className="mt-10 flex animate-rise flex-wrap items-center gap-3 [animation-delay:240ms]">
              <a
                href="#contact"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-invert px-6 text-sm font-medium text-invert-ink transition-opacity hover:opacity-85"
              >
                Get in touch
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong bg-surface px-6 text-sm font-medium text-ink transition-colors hover:border-faint"
              >
                View resume
                <ArrowUpRightIcon />
              </a>
              <ul className="flex items-center gap-1 sm:ml-2">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      aria-label={label}
                      title={label}
                      className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-ink"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Photo card, desktop only. */}
          <figure className="relative mx-auto hidden w-full max-w-sm animate-rise [animation-delay:200ms] lg:block">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] border border-line bg-subtle"
            />
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]">
              <Image
                src="/raj.jpg"
                alt={`Photo of ${profile.name}`}
                width={460}
                height={460}
                priority
                sizes="384px"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="flex items-center justify-between gap-3 border-t border-line px-5 py-4">
                <span>
                  <span className="block text-sm font-semibold text-ink">{profile.name}</span>
                  <span className="block text-xs text-muted">SDE-2 · Hypergro.ai, 2023–2026</span>
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-soft text-accent">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
                  </svg>
                </span>
              </figcaption>
            </div>
            <ul
              aria-label="Main stack"
              className="absolute -left-8 top-8 flex flex-col gap-1.5 rounded-2xl border border-line bg-surface p-3 shadow-[0_12px_30px_-16px_rgb(0_0_0/0.3)]"
            >
              <li className="px-1 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">Stack</li>
              {stack.map((item) => (
                <li key={item} className="flex items-center gap-2 px-1 text-xs font-medium text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </figure>
        </div>

        <dl className="mt-16 grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line [animation-delay:300ms] lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="bg-surface p-5 sm:p-6">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  {item.value}
                </span>
                <span className="mt-2 block text-sm leading-5 text-muted">{item.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
