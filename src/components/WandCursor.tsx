"use client";

import { useEffect, useRef, useState } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  warm: number; // 0 = pale gold, 1 = amber
};

type Sigil = { id: number; x: number; y: number };

const TRAIL_EVERY_PX = 9;
const BURST_COUNT = 30;
const MAX_SIGILS = 4;

/**
 * Replaces the pointer with a wand: the tip tracks the cursor, sparks trail
 * behind it, and a click casts a burst plus a blooming rune sigil.
 *
 * Stands down entirely on touch devices and when reduced motion is requested,
 * leaving the native cursor in place.
 */
export default function WandCursor() {
  const wandRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sigils, setSigils] = useState<Sigil[]>([]);
  const sigilId = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const wand = wandRef.current;
    const canvas = canvasRef.current;
    if (!wand || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("wand-active");

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer position (target) and the wand's eased position.
    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let wx = px;
    let wy = py;
    let tilt = 0;
    let sinceTrail = 0;
    let visible = false;

    const sparks: Spark[] = [];

    const addSpark = (
      x: number,
      y: number,
      speed: number,
      size: number,
      life: number,
    ) => {
      const angle = Math.random() * Math.PI * 2;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed * (0.4 + Math.random()),
        vy: Math.sin(angle) * speed * (0.4 + Math.random()) - speed * 0.25,
        life,
        max: life,
        size,
        warm: Math.random(),
      });
    };

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - px;
      const dy = e.clientY - py;
      px = e.clientX;
      py = e.clientY;

      if (!visible) {
        visible = true;
        wx = px;
        wy = py;
        wand.style.opacity = "1";
      }

      // Trail motes, spaced by distance travelled rather than by frame.
      sinceTrail += Math.hypot(dx, dy);
      if (sinceTrail > TRAIL_EVERY_PX) {
        sinceTrail = 0;
        addSpark(px, py, 0.35, 1.3 + Math.random(), 40 + Math.random() * 25);
      }
    };

    const onDown = (e: PointerEvent) => {
      // Burst of sparks
      for (let i = 0; i < BURST_COUNT; i += 1) {
        addSpark(e.clientX, e.clientY, 3.4, 1.2 + Math.random() * 1.8, 34 + Math.random() * 30);
      }
      // Flick the wand
      wand.style.transition = "transform 90ms ease-out";
      wand.dataset.cast = "true";
      window.setTimeout(() => {
        wand.style.transition = "";
        delete wand.dataset.cast;
      }, 180);

      // Bloom a rune sigil
      sigilId.current += 1;
      const sigil = { id: sigilId.current, x: e.clientX, y: e.clientY };
      setSigils((prev) => [...prev, sigil].slice(-MAX_SIGILS));
      window.setTimeout(() => {
        setSigils((prev) => prev.filter((s) => s.id !== sigil.id));
      }, 1000);
    };

    const onLeave = () => {
      visible = false;
      wand.style.opacity = "0";
    };

    let raf = 0;
    const tick = () => {
      // Ease the wand toward the pointer; the lag is what makes it feel held.
      const prevX = wx;
      wx += (px - wx) * 0.28;
      wy += (py - wy) * 0.28;

      const targetTilt = Math.max(-14, Math.min(14, (wx - prevX) * 1.4));
      tilt += (targetTilt - tilt) * 0.12;
      const cast = wand.dataset.cast === "true";
      wand.style.transform = `translate3d(${wx}px, ${wy}px, 0) rotate(${
        tilt + (cast ? -18 : 0)
      }deg) scale(${cast ? 1.12 : 1})`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life -= 1;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy = s.vy * 0.94 + 0.035; // a little gravity, so embers settle
        const t = s.life / s.max;

        const r = 255;
        const g = Math.round(215 - s.warm * 60);
        const b = Math.round(140 - s.warm * 110);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * t, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${(0.85 * t).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * t * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${(0.08 * t).toFixed(3)})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("wand-active");
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95]"
      />

      {/* The wand itself — tip anchored at the pointer */}
      <div
        ref={wandRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0"
        style={{ willChange: "transform" }}
      >
        <svg
          width="76"
          height="76"
          viewBox="0 0 76 76"
          fill="none"
          style={{ marginLeft: -7, marginTop: -7 }}
        >
          <defs>
            <linearGradient id="wand-wood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6b4b2a" />
              <stop offset="35%" stopColor="#4a3016" />
              <stop offset="60%" stopColor="#2e1c0c" />
              <stop offset="100%" stopColor="#171008" />
            </linearGradient>
            <linearGradient id="wand-grip" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a281a" />
              <stop offset="100%" stopColor="#120c06" />
            </linearGradient>
            <radialGradient id="wand-tip">
              <stop offset="0%" stopColor="#fffdf0" stopOpacity="1" />
              <stop offset="35%" stopColor="#ffe9a3" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#d4af37" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Shaft: tip at (7,7), handle down-right */}
          <path
            d="M7 7 L9.6 5.6 L54 50.5 L50.8 53.8 Z"
            fill="url(#wand-wood)"
          />
          {/* Handle */}
          <path
            d="M50.8 53.8 L54 50.5 L67 63.8 A4.6 4.6 0 0 1 63.6 67.2 Z"
            fill="url(#wand-grip)"
          />
          {/* Binding rings */}
          <path d="M49 49.2 L52.4 45.8 L54.6 48 L51.2 51.4 Z" fill="#8a6a16" opacity="0.85" />
          <path d="M60 60.2 L63.4 56.8 L64.8 58.2 L61.4 61.6 Z" fill="#8a6a16" opacity="0.5" />
          {/* Highlight along the shaft */}
          <path d="M9 6.8 L10 6.2 L53 49.4 L52 50.2 Z" fill="#c39a5f" opacity="0.45" />

          {/* Lit tip */}
          <circle cx="7" cy="7" r="13" fill="url(#wand-tip)" className="animate-flicker" />
          <circle cx="7" cy="7" r="2.1" fill="#fffdf2" />
        </svg>
      </div>

      {/* Rune sigils cast on click */}
      {sigils.map((sigil) => (
        <svg
          key={sigil.id}
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="animate-sigil pointer-events-none fixed z-[98] h-32 w-32"
          style={{ left: sigil.x, top: sigil.y }}
        >
          <g
            fill="none"
            stroke="#e8cf87"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="60" cy="60" r="52" opacity="0.5" />
            <circle cx="60" cy="60" r="42" opacity="0.8" strokeDasharray="5 7" />
            <circle cx="60" cy="60" r="26" opacity="0.6" />
            {/* Two interlocked triangles — a cast rune */}
            <path d="M60 20 L94 78 L26 78 Z" opacity="0.85" />
            <path d="M60 100 L26 42 L94 42 Z" opacity="0.85" />
            {/* Radiating ticks */}
            <path
              d="M60 4v10M60 106v10M4 60h10M106 60h10M20 20l7 7M93 93l7 7M100 20l-7 7M27 93l-7 7"
              opacity="0.7"
            />
          </g>
        </svg>
      ))}
    </>
  );
}
