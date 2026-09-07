# Pinnacle Associates

Production marketing site for **Pinnacle Associates** — civil engineering contractors in Dahod, Gujarat.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- shadcn/ui + GSAP
- react-hook-form + zod

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — ESLint
- `bash scripts/import-client-assets.sh` — import client photos/video from Downloads

## Routes

| Path | Page |
|------|------|
| `/` | Home — scroll hero, featured projects, teasers |
| `/about` | Company story, team, industrial strip |
| `/services` | Services grid |
| `/process` | Delivery process |
| `/projects` | Filterable portfolio index |
| `/projects/[slug]` | Project detail + gallery lightbox |
| `/contact` | Quote form, map, partner phones |

## Client assets

Run the import script after updating files in:

- `/Users/amici/Downloads/Pinnacle Data` — project folders, industrial shoots, 3D PDFs
- `/Users/amici/Downloads/Notions 3by2` — interior photography
- Partner photos and hero video paths are configured in `scripts/import-client-assets.sh`

Outputs:

- `public/images/projects/` — cover images + per-slug galleries
- `public/images/team/` — partner portraits
- `public/images/industrial/` — drone strip for About
- `public/images/about/` — about section photos
- `public/video/hero.mp4` — hero video (optional future use)
- `public/documents/` — 3D PDF links for project pages

## Images config

[lib/data/images.ts](lib/data/images.ts):

```ts
export const siteImages = {
  heroBackground: "/images/hero-bg.jpg", // replace with cliff when ready
  heroReveal: "/images/hero-reveal.jpg", // property expands on scroll
  aboutPrimary: "/images/about/about-primary.jpg",
  aboutSecondary: "/images/about/about-secondary.jpg",
};
```

Swap `hero-bg.jpg` only when the cliff photo is ready — `hero-reveal.jpg` can stay on the property shot.

## Projects data

Real project entries live in [lib/data/projects.ts](lib/data/projects.ts) with `slug`, `coverImage`, and `gallery[]` paths. Team and contact data:

- [lib/data/team.ts](lib/data/team.ts)
- [lib/site.ts](lib/site.ts) — Yusuf Corner address, partner phones

## Contact form

`POST /api/quote` validates with zod, rate-limits by IP (in-memory), sanitizes input, and logs the payload server-side. Wire an email provider for production delivery.

## Deploy

Build passes with `npm run build`. Deploy to Vercel or Netlify; set `siteConfig.url` in `lib/site.ts` to the production domain for sitemap/OG metadata.

## Design

Material palette and editorial layout in `app/globals.css`. Display type: uppercase Geist 800. Labels: `MetaLabel` (rust tick + mono uppercase).
