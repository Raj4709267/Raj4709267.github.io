import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile, site } from "@/lib/data";

/* Geist is self-hosted from the `geist` package (next/font/local), so the build
   never downloads fonts from Google. */

const title = `${profile.name} · Frontend Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: profile.description,
  keywords: [
    "Raj Kumar Mahto",
    "Frontend Engineer",
    "Full-Stack Engineer",
    "React",
    "Next.js",
    "Remix",
    "TypeScript",
    "Remotion",
    "AI streaming UI",
  ],
  authors: [{ name: profile.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.description,
    url: "/",
    siteName: profile.name,
    type: "profile",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title,
    description: profile.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

/* Apply the saved or system theme before first paint, so there is no flash. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
