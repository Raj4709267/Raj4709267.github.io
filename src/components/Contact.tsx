import { profile } from "@/lib/data";
import CopyButton from "./CopyButton";
import ContactForm from "./ContactForm";
import LocalTime from "./LocalTime";
import { ArrowUpRightIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const links = [
  { label: "LinkedIn", value: profile.linkedinHandle, href: profile.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", value: profile.githubHandle, href: profile.github, Icon: GitHubIcon },
  { label: "Resume", value: "PDF, 1 page", href: profile.resume, Icon: FileIcon },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="reveal relative overflow-hidden rounded-3xl bg-invert px-5 py-12 text-invert-ink sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_60%_70%_at_0%_0%,#000_30%,transparent_100%)]"
          />

          <div className="relative grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="flex min-w-0 flex-col">
              <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-60">
                05 · Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
              >
                Have a role in mind?
                <span className="block opacity-50">Let&apos;s talk.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 opacity-70">
                I&apos;m open to frontend and full-stack product roles. Send a
                message below, or email me directly.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={`Email ${profile.email}`}
                  className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-invert-ink px-5 text-sm font-medium text-invert transition-opacity hover:opacity-90 sm:flex-none sm:justify-start"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate sm:hidden">Email me</span>
                  <span className="hidden truncate sm:inline">{profile.email}</span>
                </a>
                <CopyButton value={profile.email} label="email address" tone="inverted" />
              </div>

              <p className="mt-6 flex flex-col gap-1 text-sm opacity-60 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
                <span>{profile.location}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>
                  <LocalTime /> local time (IST, UTC+5:30)
                </span>
              </p>

              <ul className="mt-10 divide-y divide-invert-ink/15 border-y border-invert-ink/15">
                {links.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-invert-ink/15 transition-colors group-hover:border-invert-ink/40">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-xs opacity-60">{label}</span>
                          <span className="block text-[15px] font-medium">{value}</span>
                        </span>
                      </span>
                      <ArrowUpRightIcon className="h-5 w-5 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
