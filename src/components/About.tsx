import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const pillars = [
  {
    title: "Streaming & Real-Time",
    body: "Interfaces that render while the data is still arriving — incremental parsing, SSE, and partial hydration that make latency invisible.",
  },
  {
    title: "Performance",
    body: "Code splitting, SSR, render budgets, and profiling. Fast is a feature, and it is the one users notice first.",
  },
  {
    title: "Architecture",
    body: "Domain-split state, request-scoped data layers, and tenant isolation — structure that stays legible as the product grows.",
  },
  {
    title: "Ownership",
    body: "0→1 to production: scoping, building, integrating, shipping, and holding the pager afterwards.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          numeral="I"
          eyebrow="Lumos"
          house="gryffindor"
          title="The Practitioner"
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            {/* Illuminated first letter, as in an old manuscript */}
            <p className="font-serif text-2xl font-light leading-[1.6] text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.5rem] first-letter:leading-[0.8] first-letter:text-gold sm:text-[1.6rem]">
              {profile.summary}
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="hairline h-px flex-1" />
              <span className="label-mono text-faint">Est. 2023</span>
              <span className="hairline h-px flex-1" />
            </div>

            <p className="mt-10 text-[15px] leading-[1.9] text-muted">
              I work best where the frontend stops being a view layer and starts
              being a system: parsers that read half-written payloads, timelines
              measured in frames rather than pixels, billing flows that must
              never lose a transaction. Currently the sole frontend engineer on a
              multi-tenant AI platform at{" "}
              <span className="text-gold">Hypergro.ai</span>, where I have shipped
              everything from the ad-generation stream to the video editor to the
              checkout.
            </p>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line/40 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {pillars.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                delay={i * 90}
                className="bg-bg/70 p-7 transition-colors duration-500 hover:bg-bg-soft"
              >
                <div className="label-mono text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 font-title text-xl text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
