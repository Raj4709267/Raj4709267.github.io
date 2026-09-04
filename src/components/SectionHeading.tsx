import Reveal from "./Reveal";

export type House = "gryffindor" | "slytherin" | "ravenclaw" | "hufflepuff";

/** Deep, desaturated dyes — banner cloth, not costume satin. */
const CLOTH: Record<House, string> = {
  gryffindor: "#6b1512",
  slytherin: "#0f3529",
  ravenclaw: "#122a52",
  hufflepuff: "#3d2a05",
};

/* Timing sets for the four fabric animations. Cloth in a draught never
   settles into a shared rhythm, so each banner draws one of these and the
   durations are mutually off-beat — nothing lines up again for minutes. The
   negative delays start every layer mid-cycle. */
const WEAVES = [
  { sway: "9.4s", hem: "6.7s", folds: "6.5s", swell: "11s", offset: 0 },
  { sway: "11.3s", hem: "8.1s", folds: "7.9s", swell: "13.4s", offset: -2.6 },
  { sway: "8.2s", hem: "5.9s", folds: "5.6s", swell: "9.7s", offset: -4.1 },
  { sway: "12.6s", hem: "7.4s", folds: "8.8s", swell: "12.1s", offset: -1.3 },
  { sway: "10.1s", hem: "9.2s", folds: "6.9s", swell: "14.8s", offset: -5.7 },
];

/** Stable per-section index — `house` repeats across sections, titles do not. */
function weaveFor(key: string) {
  let hash = 0;
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return WEAVES[hash % WEAVES.length];
}

type SectionHeadingProps = {
  numeral: string;
  eyebrow: string;
  title: string;
  house: House;
  intro?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  numeral,
  eyebrow,
  title,
  house,
  intro,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  const weave = weaveFor(`${numeral}-${title}`);

  return (
    <Reveal className={centered ? "text-center" : ""}>
      <div
        className={`flex max-w-full ${centered ? "justify-center" : "justify-start"}`}
      >
        <div className="relative inline-block max-w-full">
          {/* The rod the banner hangs from, with its two rings. The overhang
              stays inside the container gutter so it can't cause overflow. */}
          <span
            aria-hidden="true"
            className="cloth-rod absolute -top-1 left-1/2 h-[5px] w-[calc(100%+2rem)] -translate-x-1/2 rounded-full"
          />
          <span
            aria-hidden="true"
            className="absolute -top-[3px] left-5 h-3 w-3 rounded-full border border-gold/70 sm:left-6"
          />
          <span
            aria-hidden="true"
            className="absolute -top-[3px] right-5 h-3 w-3 rounded-full border border-gold/70 sm:right-6"
          />

          {/* The cloth */}
          <div
            className="cloth px-5 pt-6 pb-12 sm:px-14 sm:pt-7 sm:pb-14"
            style={
              {
                "--cloth": CLOTH[house],
                "--sway-dur": weave.sway,
                "--hem-dur": weave.hem,
                "--folds-dur": weave.folds,
                "--swell-dur": weave.swell,
                "--sway-delay": `${weave.offset}s`,
                "--hem-delay": `${weave.offset * 0.7}s`,
                "--folds-delay": `${weave.offset * 1.4}s`,
                "--swell-delay": `${weave.offset * 0.4}s`,
              } as React.CSSProperties
            }
          >
            <p className="label-mono text-center text-gold-soft/75">
              {numeral} · {eyebrow}
            </p>
            <h2 className="gilded mt-3 text-balance text-center font-title text-[clamp(1.15rem,4.4vw,2.25rem)] font-bold tracking-[0.06em]">
              {title}
            </h2>
            <span
              aria-hidden="true"
              className="mx-auto mt-4 block h-1.5 w-1.5 rotate-45 bg-gold/60"
            />
          </div>
        </div>
      </div>

      {intro ? (
        <p
          className={`mt-10 max-w-2xl text-[15px] leading-relaxed text-muted ${
            centered ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
