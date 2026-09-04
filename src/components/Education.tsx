import { education } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          numeral="VI"
          eyebrow="Academia"
          house="gryffindor"
          title="Schooling"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {education.map((entry, index) => (
            <Reveal key={entry.school} delay={index * 100}>
              <SpotlightCard className="h-full rounded-2xl border border-line bg-bg/75 p-8 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-title text-2xl font-normal text-ink">
                      {entry.school}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{entry.program}</p>
                  </div>
                  <span className="label-mono shrink-0 text-gold/70">
                    {entry.period}
                  </span>
                </div>

                <div className="mt-7 flex items-center gap-3">
                  <span className="hairline h-px flex-1" />
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-gold/50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <path d="M12 3l9 5-9 5-9-5 9-5Z" />
                    <path d="M7 10.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3v-4.5" />
                  </svg>
                  <span className="hairline h-px flex-1" />
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
