"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2600;

type RoleCyclerProps = {
  roles: readonly string[];
  className?: string;
};

/** Cycles through the titles, one at a time, on a fixed cadence. */
export default function RoleCycler({ roles, className = "" }: RoleCyclerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length < 2) return;
    const id = setInterval(
      () => setIndex((current) => (current + 1) % roles.length),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className={`inline-grid ${className}`}>
      {/* Screen readers get the full list once; the cycling copy is decorative
          so the swap never announces itself mid-read. */}
      <span className="sr-only">{roles.join(" · ")}</span>

      {/* Every title shares one grid cell, so the widest sets the width and
          the divider beside it stays put as the titles swap. */}
      {roles.map((role, i) => (
        <span
          key={role}
          aria-hidden
          className="col-start-1 row-start-1 whitespace-nowrap transition-[opacity,transform] duration-500 ease-out"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? "none" : "translateY(0.3em)",
          }}
        >
          {role}
        </span>
      ))}
    </span>
  );
}
