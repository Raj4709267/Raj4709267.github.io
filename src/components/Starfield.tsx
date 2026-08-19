"use client";

import { useEffect, useRef } from "react";

type Mote = {
  x: number;
  y: number;
  r: number;
  drift: number;
  rise: number;
  phase: number;
  speed: number;
};

/**
 * A slow drift of golden motes — dust caught in candlelight rather than
 * literal stars. Fades out entirely in the parchment (Lumos) theme.
 */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let motes: Mote[] = [];
    let frame = 0;
    let raf = 0;

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(150, Math.round((width * height) / 11000));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.35 + 0.35,
        drift: (Math.random() - 0.5) * 0.16,
        rise: -(Math.random() * 0.16 + 0.03),
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.006,
      }));
    };

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        if (!reduced) {
          m.x += m.drift;
          m.y += m.rise;
          if (m.y < -4) m.y = height + 4;
          if (m.x < -4) m.x = width + 4;
          if (m.x > width + 4) m.x = -4;
        }

        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(m.phase + frame * m.speed));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 199, 122, ${(0.55 * twinkle).toFixed(3)})`;
        ctx.fill();

        if (m.r > 1.1) {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 175, 55, ${(0.05 * twinkle).toFixed(3)})`;
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    seed();
    draw();

    const onResize = () => seed();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[var(--star-opacity)] transition-opacity duration-700"
    />
  );
}
