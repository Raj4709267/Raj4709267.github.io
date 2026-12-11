import Image from "next/image";
import { projects } from "@/lib/data";
import Section from "./Section";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Things I've built"
      intro="Full-stack and frontend projects from the Masai School program. My work at Hypergro is in private repositories, so it's covered under Experience."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title} className="reveal">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_12px_32px_-16px_rgb(0_0_0/0.25)]">
              <div className="relative aspect-16/10 overflow-hidden border-b border-line bg-subtle">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {project.note && (
                  <span className="absolute right-3 top-3 rounded-full bg-invert/85 px-2.5 py-1 text-[11px] font-medium text-invert-ink">
                    {project.note}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>

                <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex gap-2 pt-6">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-4 text-sm font-medium text-ink transition-colors hover:bg-subtle"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site`}
                    className="inline-flex h-9 items-center gap-1 rounded-full bg-invert px-4 text-sm font-medium text-invert-ink transition-opacity hover:opacity-85"
                  >
                    Live
                    <ArrowUpRightIcon />
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
