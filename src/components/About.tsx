import { education, focusAreas } from "@/lib/data";
import Section from "./Section";

/* One icon and tint per focus area, in the same order as `focusAreas`. */
const looks = [
  {
    tint: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    path: "M4 6h16M4 12h10M4 18h6M17 15l3 3-3 3",
  },
  {
    tint: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    path: "M3 5h18v11H3zM8 20h8M12 16v4M7 9h4M7 12h7",
  },
  {
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    path: "M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5",
  },
  {
    tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    path: "M20 6 9 17l-5-5",
  },
] as const;

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="What I work on">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="reveal space-y-5 text-base leading-7 text-muted sm:text-[17px] sm:leading-8">
          <p>
            Most of my work has been on the parts of a product where the
            frontend carries real logic: rendering model output while it is
            still streaming, keeping a video timeline accurate to the frame, and
            letting someone retry a payment that failed halfway without losing
            their place.
          </p>
          <p>
            I prefer owning a feature end to end, from the data layer and API
            integration to the UI and how it behaves in production. I put shared
            groundwork in early, like a typed data layer, a component system and
            error boundaries, so new features stay quick to build. At Hypergro I
            also mentored three interns.
          </p>
          <p>
            I came to software from a commerce degree, through Masai
            School&apos;s full-stack program, and started out building
            rule-driven form UIs as an intern at Zimyo.
          </p>

          <div className="pt-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
              Education
            </h3>
            <ul className="mt-4 space-y-3">
              {education.map((item) => (
                <li key={item.school} className="flex items-baseline justify-between gap-4 text-sm">
                  <span>
                    <span className="font-medium text-ink">{item.school}</span>
                    <span className="block text-muted">{item.program}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-faint">{item.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="grid gap-4 self-start sm:grid-cols-2">
          {focusAreas.map((area, i) => (
            <li
              key={area.title}
              className="reveal rounded-2xl border border-line bg-surface p-6 transition-shadow duration-300 hover:border-line-strong hover:shadow-[0_12px_30px_-18px_rgb(0_0_0/0.25)]"
            >
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${looks[i].tint}`}>
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={looks[i].path} />
                </svg>
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{area.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
