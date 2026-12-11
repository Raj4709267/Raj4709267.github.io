"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

// Re-read every 15 seconds; the snapshot is a string that only changes once a
// minute, so React re-renders at most that often.
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};
const getTime = () => format.format(new Date());

/** Current time in Bengaluru. Rendered client-side only, since the static HTML is built ahead of time. */
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, () => null);
  return <span suppressHydrationWarning>{time ?? "IST"}</span>;
}
