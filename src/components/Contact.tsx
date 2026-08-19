import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import ResumeButton from "./ResumeButton";

const channels = [
  { label: "Email", value: profile.email, href: profile.gmail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "LinkedIn", value: "in/rajkumarmahto", href: profile.linkedin },
  { label: "GitHub", value: "@Raj4709267", href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/7 blur-3xl"
      />

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label-mono text-gold/80">VI · Owl Post</p>

          <h2 className="mt-6 font-display text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-[1.15] tracking-[0.02em] text-ink">
            Let&apos;s build something
            <span className="gilded block">worth remembering.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-[15px] leading-[1.85] text-muted">
            Open to frontend roles where the interface is the hard part —
            streaming, real-time, editors, and platforms that need architecture
            rather than pages. The owl is always awake.
          </p>

          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <a
              href={profile.gmail}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-full bg-gold px-9 py-4 label-mono text-bg transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="relative z-10">Write to Me</span>
              <span className="absolute inset-0 -translate-x-full bg-gold-soft transition-transform duration-500 group-hover:translate-x-0" />
            </a>
            <ResumeButton variant="ghost" />
          </div>
        </Reveal>

        <div className="mx-auto mt-20 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-line bg-line/40 sm:grid-cols-2">
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 80}>
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex h-full flex-col bg-bg/70 p-7 transition-colors duration-500 hover:bg-bg-soft"
              >
                <span className="label-mono text-faint">{channel.label}</span>
                <span className="mt-3 break-all text-[15px] text-ink transition-colors duration-300 group-hover:text-gold">
                  {channel.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
