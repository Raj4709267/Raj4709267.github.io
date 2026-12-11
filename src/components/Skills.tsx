import { skills } from "@/lib/data";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Skills" title="Technical skills">
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((group) => (
          <section
            key={group.group}
            aria-label={group.group}
            className="reveal rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
          >
            <h3 className="text-base font-semibold tracking-tight text-ink">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-line bg-bg px-3 py-1.5 text-sm text-ink/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
