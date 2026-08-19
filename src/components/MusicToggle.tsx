"use client";

import { useEffect, useRef, useState } from "react";

const VOLUME = 0.5;
/** Skip the quiet intro — on first play and on every loop. */
const START = 3;

/**
 * Ambient theme music, playing by default on every visit. Browsers refuse to
 * autoplay audible media before the visitor has interacted with the page, so a
 * blocked play() is not an error — we arm the first gesture to start it.
 */
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = VOLUME;

    // Seeking is only honoured once the duration is known.
    const seek = () => {
      if (!started.current && audio.currentTime < START) {
        audio.currentTime = START;
      }
    };
    if (audio.readyState >= 1) seek();
    audio.addEventListener("loadedmetadata", seek);

    // Only these count as user activation — a scroll does not, so listening for
    // one would arm a gesture the browser still refuses to honour.
    const events = ["pointerdown", "touchend", "keydown", "click"] as const;
    let armed = false;

    const disarm = () => {
      if (!armed) return;
      armed = false;
      events.forEach((e) => document.removeEventListener(e, start, true));
    };

    const start = () => {
      audio.play().then(disarm, () => {
        /* still blocked — leave the gesture listeners armed */
      });
    };

    // Capture phase, so a handler that stops propagation can't swallow it.
    audio.play().catch(() => {
      armed = true;
      events.forEach((e) => document.addEventListener(e, start, true));
    });

    return () => {
      audio.removeEventListener("loadedmetadata", seek);
      disarm();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.volume = VOLUME;
      // Resume where it left off; only a fresh start jumps to START.
      audio.play().catch(() => {
        /* nothing to do — the browser declined */
      });
    } else {
      audio.pause();
    }
  };

  return (
    <>
      {/* No `loop` attribute: it would restart at 0 and never fire `ended`.
          The #t=3 fragment is a second line of defence on the start offset. */}
      <audio
        ref={audioRef}
        src="/Harry_Potter_Theme.mp3#t=3"
        preload="auto"
        onPlay={() => {
          setPlaying(true);
          const audio = audioRef.current;
          if (!audio || started.current) return;
          started.current = true;
          if (audio.currentTime < START) audio.currentTime = START;
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          const audio = audioRef.current;
          if (!audio) return;
          audio.currentTime = START;
          audio.play().catch(() => {
            /* nothing to do — the browser declined */
          });
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause theme music" : "Play theme music"}
        aria-pressed={playing}
        title={playing ? "Silencio" : "Sonorus"}
        className="group relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-gold transition-colors duration-300 hover:border-line-strong"
      >
        <span className="absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(circle,var(--gold),transparent_70%)]" />

        {playing ? (
          // Equalizer — bars keep time while the theme plays.
          <span
            className="relative flex h-[18px] items-end gap-[3px]"
            aria-hidden="true"
          >
            {[0, 160, 320, 80].map((delay, i) => (
              <span
                key={i}
                className="w-[2.5px] rounded-full bg-current animate-equalize"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </span>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="relative h-[18px] w-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5 6.5 9H3.5v6h3L11 19V5Z" />
            <path d="m16 9.5 4.5 5M20.5 9.5l-4.5 5" />
          </svg>
        )}
      </button>
    </>
  );
}
