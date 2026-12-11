import { experience } from "@/lib/data";
import Section from "./Section";
import { ArrowUpRightIcon } from "./Icons";

export default function Experience() {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Where I've worked">
      <ol className="relative space-y-14 border-l border-line pl-6 sm:pl-10">
        {experience.map((job, jobIndex) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-bg sm:-left-[47px] ${
                jobIndex === 0 ? "bg-accent" : "bg-line-strong"
              }`}
            />
            <article>
              <header className="reveal flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {job.url ? (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 hover:text-accent"
                      >
                        {job.company}
                        <ArrowUpRightIcon className="h-4 w-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <p className="mt-1 text-[15px] text-muted">
                    {job.role} · {job.location}
                  </p>
                </div>
                <p className="w-fit shrink-0 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
                  {job.period}
                </p>
              </header>

              <p className="mt-5 max-w-3xl text-base leading-7 text-ink/85">{job.summary}</p>

              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {job.points.map((point) => (
                  <li
                    key={point.lead}
                    className="reveal rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                  >
                    <h4 className="text-sm font-semibold text-ink">
                      {point.lead.replace(/\.$/, "")}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-muted">{point.body}</p>
                  </li>
                ))}
              </ul>

              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-subtle px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
