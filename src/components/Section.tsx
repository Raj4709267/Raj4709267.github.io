import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
};

export default function Section({ id, index, eyebrow, title, intro, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="py-20 sm:py-28">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-xs text-faint">
            <span className="text-accent">{index}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span className="uppercase tracking-[0.16em]">{eyebrow}</span>
          </p>
          <h2
            id={headingId}
            className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {title}
          </h2>
          {intro && <div className="mt-4 text-base leading-7 text-muted">{intro}</div>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
