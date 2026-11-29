# Portfolio — Bartosz Rezmer

A bilingual portfolio site: case studies of the systems I build for an accessibility-audit company and its clients. Most of that code is closed-source, so the site shows what can be shown — context, decisions, numbers and screenshots.

**Live:** [portfolio.brezit.pl](https://portfolio.brezit.pl)

![Home page: header, intro and the project index](public/preview.webp)

## Why it looks like this

A portfolio for someone whose work sits behind a login is a writing problem before it is a design problem. So every project page follows the same shape — starting point, what I built, outcome — and leads with numbers instead of a feature list. Screenshots carry captions, because a screenshot without one asks the reader to guess what they are looking at. Where a product has a demo version, the screenshots come from it, with sample data instead of client data, and the page says so above the gallery.

## Stack

- **Next.js 16** (App Router, Turbopack) and **React 19**
- **TypeScript**
- **Tailwind CSS 4** — the design system lives as custom properties in `src/app/globals.css`
- Five production dependencies in total. The gallery and the full-screen image viewer are written from scratch, without a lightbox library.

Every page is statically generated: two languages × four projects, plus the two index pages. Each one has its own canonical URL and a link-preview image (LinkedIn, messengers), also generated at build time from the same content as the page.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open `http://localhost:3000` — `/` redirects to `/pl`.

Other scripts: `npm run build` (production build), `npm run start` (serve that build), `npm run lint`.

The build renders the link-preview images and downloads the fonts for them from Google Fonts. If it fails with `fetch failed` / `ETIMEDOUT` there, Node gave up connecting after its default 250 ms per attempt (a slow connection, or a network without IPv6). Build with a longer attempt timeout: `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=2000 npm run build`.

### Environment

One variable, and it is optional:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, metadata and link-preview images | `https://portfolio.brezit.pl` |

Nothing else is needed. There is no database, no API and no CMS.

## Structure

```
src/
  app/
    [locale]/
      layout.tsx              # fonts, <html lang>, metadata, canonical URL
      opengraph-image.tsx     # link-preview image for the home page
      page.tsx                # home: header + project index
      project/[id]/
        page.tsx              # case study: metrics, body, gallery
        opengraph-image.tsx   # link-preview image for a project
    globals.css               # design tokens
  components/
    gallery.tsx               # thumbnail grid + full-screen viewer
    locale-switch.tsx         # language switch
    og-card.tsx               # layout of the link-preview images (1200×630)
  data/
    portfolio.ts              # <- all content; the only file to edit
  lib/
    site.ts                   # site URL (NEXT_PUBLIC_SITE_URL)
public/
  projects/<project>/*.webp   # screenshots
  cv.pdf, cv-en.pdf, avatar.jpg
```

## Adding a project

Append an object to the `projects` array in `src/data/portfolio.ts`. Nothing outside that file changes — the index entry, the case-study page and the static route all follow from it.

The fields worth filling in deliberately:

- `metrics` — numbers, not feature descriptions. They carry the weight on the index and at the top of the case study.
- `body` — markdown, in this order: starting point → what I built → outcome.
- `images[].caption` — printed under the screenshot and reused as its alt text. The first image is also used in the link-preview image.
- `imagesNote` — a line above the gallery, e.g. that the screenshots come from a demo version with sample data.
- `liveIsOpen` — `true` only when the link can be clicked and used without logging in. That promotes the button on the page.

## Two languages, one file

The language is a path segment (`/pl`, `/en`) rather than browser state, so any URL can be sent to someone directly and both versions are indexable.

Both translations sit in the same file, and the type enforces it:

```ts
export type L = Record<Locale, string>;
```

A missing translation is a type error, so it cannot ship unnoticed.

## Design system

Warm paper instead of white, deep ink, a single terracotta accent. Newsreader for headings, IBM Plex Sans for body text, IBM Plex Mono for metadata — all loaded with the `latin-ext` subset so Polish diacritics do not fall back to a system font.

Colours and type are defined once, in `@theme` in `globals.css`. Changing the accent across the whole site is one line.

## Accessibility

Written by someone who builds accessibility-audit software, so:

- The image viewer is keyboard-operable — `Esc` closes it, arrow keys move between images
- A visible focus outline on interactive elements, via a global `:focus-visible` rule
- Animation is disabled under `prefers-reduced-motion`
- Image alt text comes from the captions

## Deployment

Deployed on Vercel from this repository: push to the default branch and it builds. Nothing to configure beyond the optional variable above.

---

Ta sama treść po polsku: [README.pl.md](README.pl.md)
