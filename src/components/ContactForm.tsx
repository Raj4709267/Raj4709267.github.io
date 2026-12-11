"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

const topics = ["Job opportunity", "Project question", "Something else"] as const;

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink placeholder:text-faint transition-colors hover:border-line-strong focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-soft";

/* GitHub Pages has no server to post to, so the form composes the email and
   hands it to the visitor's own mail app. */
export default function ContactForm() {
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0]);
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `${topic} · from ${name}`;
    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_24px_60px_-30px_rgb(0_0_0/0.5)] sm:p-7"
    >
      <fieldset>
        <legend className="text-sm font-medium text-ink">What&apos;s it about?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t}
              className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-bg has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent-soft"
            >
              <input
                type="radio"
                name="topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="contact-name" className="text-sm font-medium text-ink">
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Jane Doe"
          className={field}
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <label htmlFor="contact-message" className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          placeholder="Hi Raj, I'd like to talk about…"
          className={`${field} min-h-28 flex-1 resize-y`}
        />
      </div>

      <button
        type="submit"
        className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-bg transition-opacity hover:opacity-85"
      >
        Send message
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </button>

      <p aria-live="polite" className="mt-3 text-center text-xs leading-5 text-faint">
        {sent
          ? `Your email app should open with the message ready. If it didn't, write to ${profile.email}.`
          : "Opens your email app with the message filled in."}
      </p>
    </form>
  );
}
