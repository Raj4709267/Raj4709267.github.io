import Image from "next/image";
import { profile, stats } from "@/lib/data";
import Starfield from "./Starfield";
import Crest from "./Crest";
import RoleCycler from "./RoleCycler";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-24"
    >
      <Starfield />

      <div className="container-x relative z-10 py-16">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p
              className="label-mono flex items-center gap-3 text-gold animate-drift-in"
              style={{ animationDelay: "80ms" }}
            >
              <span className="h-px w-10 bg-gold/60" />
              {profile.location} · Available for work
            </p>

            <h1
              className="mt-7 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-[0.02em] animate-drift-in"
              style={{ animationDelay: "180ms" }}
            >
              <span className="block text-ink">Raj Kumar</span>
              <span className="gilded block">Mahto</span>
            </h1>

            <div
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 animate-drift-in"
              style={{ animationDelay: "300ms" }}
            >
              <RoleCycler
                roles={profile.roles}
                className="font-title text-2xl text-ink sm:text-3xl"
              />
              <span className="hidden h-4 w-px bg-line-strong sm:block" />
              <span className="label-mono text-muted">
                {profile.title} @ {profile.company}
              </span>
            </div>

            <p
              className="mt-7 max-w-xl text-[15px] leading-[1.85] text-muted animate-drift-in sm:text-base"
              style={{ animationDelay: "400ms" }}
            >
              {profile.tagline} Three years spent on streaming interfaces,
              frame-accurate editors, and architecture that holds up under
              production load — owning products from the first commit to the
              last deploy.
            </p>

            <div
              className="mt-10 flex flex-wrap items-center gap-4 animate-drift-in"
              style={{ animationDelay: "520ms" }}
            >
              <a
                href="#work"
                className="group relative overflow-hidden rounded-full bg-gold px-8 py-3.5 label-mono text-bg transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="relative z-10">View Selected Work</span>
                <span className="absolute inset-0 -translate-x-full bg-gold-soft transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <a
                href="#contact"
                className="rounded-full border border-line-strong px-8 py-3.5 label-mono text-ink transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                Send an Owl
              </a>
            </div>

            {/* Specialisations */}
            <div
              className="mt-12 flex flex-wrap gap-2 animate-drift-in"
              style={{ animationDelay: "620ms" }}
            >
              {profile.incantations.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-surface px-4 py-2 text-xs tracking-wide text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Crest medallion */}
          <div
            className="relative hidden justify-self-center lg:block animate-drift-in"
            style={{ animationDelay: "700ms" }}
          >
            <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative grid h-72 w-72 place-items-center rounded-full border border-line">
              <div className="absolute inset-6 rounded-full border border-line/60" />
              <div className="absolute inset-0 animate-flicker rounded-full [background:conic-gradient(from_180deg,transparent,var(--glow),transparent_60%)]" />
              <span className="relative block">
                {/* The Sorting Hat crowning the crest. The box crops the
                    image's dangling straps down to the hat itself. */}
                <span className="pointer-events-none absolute -left-[27px] -top-[87px] z-10 h-[106px] w-[198px] overflow-hidden">
                  <Image
                    src="/sorting-hat.png"
                    alt=""
                    width={396}
                    height={396}
                    priority
                    className="h-full w-full -rotate-12 object-cover object-top drop-shadow-[0_6px_18px_rgba(0,0,0,0.5)]"
                  />
                </span>
                <Crest className="relative h-40 w-36 text-gold" />
              </span>
            </div>
          </div>
        </div>

        {/* Stat ledger */}
        <div
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line/50 animate-drift-in sm:grid-cols-4"
          style={{ animationDelay: "800ms" }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-bg/70 px-6 py-7 text-center">
              <div className="font-title text-4xl font-normal text-gold">
                {stat.value}
              </div>
              <div className="mt-2 label-mono text-faint">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-faint transition-colors hover:text-gold md:flex"
      >
        <span className="label-mono">Scroll</span>
        <span className="h-10 w-px bg-linear-to-b from-gold to-transparent" />
      </a>
    </section>
  );
}
