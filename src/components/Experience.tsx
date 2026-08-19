import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      {/* Section wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px hairline"
      />

      <div className="container-x">
        <SectionHeading
          numeral="II"
          eyebrow="Chronicles"
          house="slytherin"
          title="Where I've Practised"
          intro="Three years of shipping — the roles, and what was actually built in them."
        />

        <div className="relative mt-16 max-w-5xl">
          {/* The timeline thread */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-linear-to-b from-gold/60 via-gold/25 to-transparent md:left-[9px]"
          />

          <div className="space-y-16">
            {experience.map((job, index) => (
              <Reveal key={job.company} delay={index * 100} className="relative pl-10 md:pl-14">
                {/* Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 grid h-4 w-4 place-items-center rounded-full border border-gold bg-bg md:h-5 md:w-5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="font-title text-3xl font-normal text-ink sm:text-4xl">
                      {job.company}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-gold">{job.role}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="label-mono text-muted">{job.period}</p>
                    <p className="mt-1.5 text-xs text-faint">{job.location}</p>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {job.summary}
                </p>

                <ul className="mt-7 max-w-3xl space-y-4">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1 w-1 shrink-0 rotate-45 bg-gold"
                      />
                      <p className="text-[14.5px] leading-[1.8] text-muted">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[11px] tracking-wide text-faint"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
