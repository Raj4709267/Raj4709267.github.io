# Raj Kumar Mahto · Portfolio

Personal site at [raj4709267.github.io](https://raj4709267.github.io), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**, exported as static HTML and deployed to GitHub Pages.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Structure

```
src/
  app/
    layout.tsx      Geist fonts via next/font, metadata, no-flash theme script
    page.tsx        section order + JSON-LD Person schema
    globals.css     light/dark colour tokens and a few base styles
    icon.svg        favicon
    robots.txt, sitemap.xml
  components/
    Header.tsx      floating nav with section highlight and mobile menu
    ThemeToggle.tsx light/dark switch (defaults to the system setting, saved in localStorage)
    Hero, About, Experience, Projects, Skills, Contact, Footer
    Section.tsx     shared section layout (label column + content)
    Icons.tsx       inline SVG icons
    CopyButton.tsx  copy-to-clipboard for the email address
  lib/
    data.ts         all page content
public/
  Raj_Kumar_Mahto_Resume.pdf
  projects/         project screenshots
```

## Editing content

Everything on the page comes from [`src/lib/data.ts`](src/lib/data.ts). Keep it in step with the résumé PDF in `public/`.

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `out/` to GitHub Pages.
