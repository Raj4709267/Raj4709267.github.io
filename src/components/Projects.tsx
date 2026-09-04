import Image from "next/image";
import { projects } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

/* Two links per card, styled the same — only the icon and label differ. */
const LINKS = [
  {
    key: "repo" as const,
    label: "Source",
    /* Octocat, trimmed to a single path. */
    path: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  },
  {
    key: "live" as const,
    label: "Live",
    /* Arrow leaving a box — the usual "opens elsewhere" mark. */
    path: "M14 4h6v6M20 4l-8.5 8.5M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          numeral="IV"
          eyebrow="Pensieve"
          house="slytherin"
          title="Earlier Conjurings"
          intro="Full-stack builds and faithful clones from before the day job — kept here the way memories are kept in a Pensieve, silver threads and all."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 3) * 90}>
              <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg/75 backdrop-blur-sm transition-colors duration-500 hover:bg-bg-soft">
                {/* The screenshot, framed like a portrait on a castle wall —
                    it pans slowly downward while the cursor is on the card. */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-soft">
                  <Image
                    src={project.image}
                    alt={`${project.title} — screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-[1.6s] ease-out group-hover:scale-105"
                  />
                  {/* Candlelight wash so the bright screenshots sit in the dark. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/85 via-bg/15 to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded border border-line-strong bg-bg/80 px-2 py-1 label-mono text-gold/80 backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-title text-xl font-normal leading-snug text-ink">
                      {project.title}
                    </h3>
                    <span className="shrink-0 font-serif text-lg italic text-faint transition-colors duration-500 group-hover:text-gold">
                      {project.spell}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-[1.8] text-muted">
                    {project.blurb}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-faint"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    {LINKS.map((link) => (
                      <a
                        key={link.key}
                        href={project[link.key]}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} — ${link.label}`}
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 label-mono text-gold transition-colors duration-300 hover:bg-gold/10"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5"
                          fill={link.key === "repo" ? "currentColor" : "none"}
                          stroke={link.key === "repo" ? "none" : "currentColor"}
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d={link.path} />
                        </svg>
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
