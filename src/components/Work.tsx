import { works } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function Work() {
  return (
    <section id="work" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          numeral="III"
          eyebrow="Artefacts"
          house="ravenclaw"
          title="Selected Work"
          intro="Six things I built and owned — the streaming pipeline, the editor, the platform, and the plumbing that keeps them running."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line/40 md:grid-cols-2 xl:grid-cols-3">
          {works.map((work, index) => (
            <Reveal key={work.title} delay={(index % 3) * 90}>
              <SpotlightCard className="group flex h-full flex-col bg-bg/70 p-8 transition-colors duration-500 hover:bg-bg-soft">
                <div className="flex items-start justify-between gap-4">
                  <span className="label-mono text-gold/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-lg italic text-faint transition-colors duration-500 group-hover:text-gold">
                    {work.spell}
                  </span>
                </div>

                <h3 className="mt-6 font-title text-2xl font-normal leading-snug text-ink">
                  {work.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.8] text-muted">
                  {work.blurb}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {work.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-[13px] leading-relaxed text-faint"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-[3px] w-[3px] shrink-0 rotate-45 bg-gold/70"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-faint"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
