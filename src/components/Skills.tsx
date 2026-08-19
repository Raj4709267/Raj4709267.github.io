import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const marqueeItems = skills.flatMap((group) => group.items);

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          numeral="IV"
          eyebrow="Grimoire"
          house="hufflepuff"
          title="The Toolkit"
          intro="What I reach for, grouped by where it lives in the stack."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {skills.map((group, index) => (
            <Reveal key={group.house} delay={index * 90}>
              <SpotlightCard className="h-full rounded-2xl border border-line bg-bg/75 p-8 backdrop-blur-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-title text-2xl font-normal text-ink">
                    {group.house}
                  </h3>
                  <span className="label-mono text-gold/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-2 font-serif text-sm italic text-faint">
                  {group.motto}
                </p>

                <div className="mt-6 h-px hairline" />

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-bg/50 px-3.5 py-1.5 text-[13px] text-muted transition-colors duration-300 hover:border-line-strong hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Ambient marquee of the full toolkit */}
      <div
        className="relative mt-20 flex overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex shrink-0 animate-marquee gap-10 pr-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="label-mono shrink-0 text-faint"
            >
              <span className="mr-10 text-gold/40">✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
