# Siddeshwar Jadhav — portfolio

Source for [siddeshwar-portfolio-site.vercel.app](https://siddeshwar-portfolio-site.vercel.app): a single-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also typechecks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate Next.js route types, then `tsc --noEmit` |

## Where things live

```
src/
  data/content.ts        every word and number on the page; edit copy here
  lib/motion.ts          durations, easings, staggers and springs (single source)
  lib/useReveal.ts       one shared IntersectionObserver for scroll reveals
  app/                   layout, page, metadata, OG image, sitemap, robots
  components/
    sections/            Hero, Projects, Experience, About, Skills, Contact
    diagrams/            RaceDemo (SeatWise) and CauseLineFlow (CauseLine)
    CommandPalette.tsx   Ctrl/⌘ K, loaded on first use
public/
  project-photos/        screenshots, posters and demo videos
  Siddeshwar-Jadhav-Resume.pdf
```

The order of the `nav` array in `content.ts` is the order of the page; section numbers are derived from it.

## Motion rules

- Change timing in `src/lib/motion.ts`. Framer Motion imports the values; CSS reads the same numbers as custom properties set on `<html>` in `layout.tsx`.
- Only `transform` and `opacity` are animated.
- Every hidden starting state sits behind `prefers-reduced-motion: no-preference`, and scroll reveals also require `scripting: enabled`, so the page is complete with reduced motion or without JavaScript.
- Use `m.*` from `framer-motion/m`, not `motion.*`. The animation engine is loaded as a separate chunk by `MotionProvider`.

## CI

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: lint, typecheck, build, then Lighthouse CI against the production build. Budgets are in `lighthouserc.json`: accessibility, best practices and SEO must stay at 95 or above and layout shift at 0.02 or below, or the build fails. Performance below 90 is reported as a warning, because shared CI runners are too noisy to gate on. Reports are uploaded as a build artifact.

## Demo videos

The MP4s in `public/project-photos` are 1080p H.264 at CRF 30. To add or replace one:

```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart output.mp4
```
