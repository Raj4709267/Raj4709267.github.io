import { profile } from "@/lib/data";
import Crest from "./Crest";

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-12">
      <div className="container-x flex flex-col items-center gap-7 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-4">
          <Crest className="h-11 w-9 text-gold/70" />
          <div>
            <p className="font-title text-lg text-ink">{profile.name}</p>
            <p className="label-mono mt-1 text-faint">
              {profile.role} · {profile.location}
            </p>
          </div>
        </div>

        <p className="max-w-xs font-serif text-sm italic leading-relaxed text-faint">
          &ldquo;It does not do to dwell on dreams and forget to live.&rdquo;
          <span className="mt-1 block not-italic label-mono">
            — built with Next.js
          </span>
        </p>

        <p className="label-mono text-faint">
          © {new Date().getFullYear()} · All rights reserved
        </p>
      </div>
    </footer>
  );
}
