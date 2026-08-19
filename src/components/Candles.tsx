/**
 * The floating candles of the Great Hall — a fixed layer of suspended tapers
 * that bob and flicker behind the whole page. Values are hand-placed rather
 * than random so the server and client render identically.
 *
 * `depth` pushes a candle back: smaller, dimmer, blurrier.
 */
type Candle = {
  left: number; // %
  top: number; // %
  height: number; // px, the wax body
  depth: 0 | 1 | 2;
  bob: number; // seconds
  delay: number; // seconds
};

const CANDLES: Candle[] = [
  { left: 4, top: 12, height: 62, depth: 0, bob: 8.5, delay: 0 },
  { left: 11, top: 44, height: 40, depth: 2, bob: 11, delay: -3.2 },
  { left: 8, top: 72, height: 52, depth: 1, bob: 9.5, delay: -6 },
  { left: 17, top: 22, height: 34, depth: 2, bob: 12, delay: -1.4 },
  { left: 21, top: 62, height: 58, depth: 1, bob: 10, delay: -8 },
  { left: 27, top: 8, height: 46, depth: 1, bob: 9, delay: -4.5 },
  { left: 31, top: 84, height: 36, depth: 2, bob: 11.5, delay: -2 },
  { left: 38, top: 30, height: 30, depth: 2, bob: 13, delay: -7.3 },
  { left: 44, top: 66, height: 44, depth: 1, bob: 8.8, delay: -5 },
  { left: 49, top: 14, height: 56, depth: 0, bob: 10.5, delay: -9 },
  { left: 55, top: 48, height: 32, depth: 2, bob: 12.5, delay: -1 },
  { left: 61, top: 78, height: 48, depth: 1, bob: 9.2, delay: -6.6 },
  { left: 66, top: 24, height: 38, depth: 2, bob: 11.8, delay: -3.9 },
  { left: 72, top: 56, height: 60, depth: 0, bob: 8.2, delay: -7.7 },
  { left: 78, top: 10, height: 42, depth: 1, bob: 10.8, delay: -2.6 },
  { left: 83, top: 74, height: 34, depth: 2, bob: 12.2, delay: -5.4 },
  { left: 88, top: 36, height: 54, depth: 1, bob: 9.7, delay: -8.5 },
  { left: 93, top: 66, height: 40, depth: 2, bob: 11.2, delay: -0.8 },
  { left: 96, top: 18, height: 46, depth: 1, bob: 10.2, delay: -4.1 },
  { left: 35, top: 50, height: 26, depth: 2, bob: 13.5, delay: -6.9 },
];

const DEPTH = {
  0: { scale: 1, opacity: 0.72, blur: 0 },
  1: { scale: 0.75, opacity: 0.6, blur: 0.6 },
  2: { scale: 0.5, opacity: 0.38, blur: 1.6 },
} as const;

function Candle({ candle, index }: { candle: Candle; index: number }) {
  const { scale, opacity, blur } = DEPTH[candle.depth];
  const width = Math.round(candle.height * 0.16);

  return (
    <div
      className="absolute"
      style={{
        left: `${candle.left}%`,
        top: `${candle.top}%`,
        opacity,
        filter: blur ? `blur(${blur}px)` : undefined,
        transform: `scale(${scale})`,
        animation: `candle-bob ${candle.bob}s ease-in-out ${candle.delay}s infinite`,
      }}
    >
      {/* Halo of light thrown by the flame */}
      <span
        className="absolute left-1/2 -translate-x-1/2 rounded-full"
        style={{
          top: -candle.height * 0.55,
          width: candle.height * 1.5,
          height: candle.height * 1.5,
          marginLeft: 0,
          transform: "translateX(-50%)",
          background:
            "radial-gradient(circle, rgb(255 200 90 / 0.30) 0%, rgb(212 175 55 / 0.11) 38%, transparent 70%)",
          animation: `halo-pulse ${3 + (index % 4) * 0.6}s ease-in-out ${candle.delay}s infinite`,
        }}
      />

      {/* Flame */}
      <span
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: -width * 2.4,
          width: width * 1.15,
          height: width * 2.6,
          borderRadius: "50% 50% 45% 45% / 62% 62% 38% 38%",
          background:
            "radial-gradient(ellipse at 50% 72%, #fffdf3 0%, #ffe9a8 26%, #f6c445 52%, #e08a1e 76%, rgb(224 138 30 / 0) 100%)",
          boxShadow: "0 0 10px 2px rgb(255 190 80 / 0.55)",
          transformOrigin: "50% 90%",
          animation: `flame-dance ${1.6 + (index % 5) * 0.28}s ease-in-out ${candle.delay}s infinite`,
        }}
      />

      {/* Wick */}
      <span
        className="absolute left-1/2 -translate-x-1/2 bg-[#3a2c18]"
        style={{ top: -width * 0.5, width: 1, height: width * 0.55 }}
      />

      {/* Wax body, with the drip at its lip */}
      <span
        className="block"
        style={{
          width,
          height: candle.height,
          borderRadius: `${width * 0.35}px ${width * 0.35}px 2px 2px`,
          background:
            "linear-gradient(to right, #6d6250 0%, #cfc4ab 22%, #f4eddd 45%, #d8cdb4 70%, #7d7260 100%)",
          boxShadow: "0 0 14px 1px rgb(212 175 55 / 0.18)",
        }}
      />
    </div>
  );
}

export default function Candles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[var(--candle-opacity)] transition-opacity duration-700"
    >
      {CANDLES.map((candle, i) => (
        <Candle key={`${candle.left}-${candle.top}`} candle={candle} index={i} />
      ))}
    </div>
  );
}
