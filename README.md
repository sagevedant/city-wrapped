# City Wrapped — The OYO Edition · CheckIn 2027

A fan-made, city-by-city Wrapped built **only** from Ritesh Agarwal's (@riteshagar) 18-post `#Checkin2027` thread, published on **December 31, 2026** between 1:38 pm and 7:00 pm IST.

No older posts, no outside stats, no invented figures. Every story slide links back to the exact post it came from.

## What's inside

- **25 stories**: 18 city cards and 7 global briefing cards
  - India (12): Pune, Varanasi, Goa, Puri, Shillong, Shimla, Manali, Rayagada, Munnar, Kodaikanal, Ahmedabad, Mumbai
  - Around the world (6): Bristol, Pattaya, Bangkok, Bali, Dallas, Houston
  - Global briefings (7): The Big Picture, Sunday Effect, Germany, The Neighbours, Cupid vs Cricket, The UK → US, Netherlands
- **145 slides**: cover, stat, note, quote, bars, receipt and share slides
- **Deep links** at `/c/:slug` for every story (e.g. `/c/pune`, `/c/rayagada`)
- **Share cards**: canvas-generated 4:5 recap card per story, downloadable and shareable to X
- **Receipts**: every slide opens the exact X post, timestamp, and engagement snapshot
- **Scope labels**: `CITY STAT`, `INDIA-WIDE`, `COUNTRY-WIDE`, `COMPANY-WIDE`, `X POST METRIC`

## The source thread

All 18 posts are stored in `src/data/sources.ts` with their full text, post URL, IST timestamp, and a metrics snapshot retrieved at **7:14 pm IST on December 31, 2026**.

- Thread root: <https://x.com/riteshagar/status/2138547770126750025>
- Note: post likes/reposts/replies and view counts move over time. All business figures are quoted as Ritesh stated them on December 31, 2026.
- Where the thread gives a comparison but no exact number, the card says so — no number is estimated or filled in.

## Run locally

```bash
npm install
npm run dev
```

Dev server: <http://localhost:5173>

```bash
npm run build
npm run preview
```

## Stack

- React 19 + TypeScript + Vite 8
- React Router 7 (client routes, with `vercel.json` rewrite for static hosting)
- Hand-built CSS (`src/styles/`), no UI framework
- Canvas 2D API for the share card (`src/lib/share.ts`)
- Fonts: Bricolage Grotesque, DM Sans, Instrument Serif, DM Mono (bundled locally via Fontsource)

## Project layout

```
src/
  data/
    types.ts       # City, Slide, Source types
    sources.ts     # the 18 Dec 31, 2026 tweets + metrics snapshot
    cities.ts      # all 25 stories and their slides
  components/
    Hub.tsx        # landing page, filters, receipt wall
    StoryPlayer.tsx
    SlideView.tsx  # cover, stat, note, quote, bars, receipt, share renderers
    Overlays.tsx   # source drawer + share modal
    Motif.tsx      # 21 hand-drawn SVG motifs
    ...
  lib/
    share.ts       # canvas recap card + X share helpers
  styles/
public/
  og.png           # 1200×630 social preview
  favicon.svg
```

## Deploy

Any static host works. For Vercel:

```bash
npx vercel --prod
```

The included `vercel.json` rewrites all routes to `index.html` so deep links such as `/c/pune` work on refresh, and sets immutable caching for hashed assets.

## Disclaimer

Unofficial fan project. Not affiliated with OYO, PRISM, or Ritesh Agarwal. All figures are quoted from @riteshagar's public `#Checkin2027` posts on X, all published December 31, 2026. Post metrics are a point-in-time snapshot from that day.
