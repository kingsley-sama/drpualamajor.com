# Dr. Paul Amajor — website

Next.js (App Router, TypeScript) port of the Claude artifact "Dr. Paul Amajor website redesign"
(the v2 "black" design).

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Layout

- `app/` — routes: `/`, `/about`, `/speaking`, `/coaching`, `/media` (Ministry), `/foundation`,
  `/insights`, `/insights/[id]`, `/contact`. `app/globals.css` pulls in the design tokens and holds
  the v2 dark-palette overrides, keyframes and hover helpers.
- `components/ds/` — the design system (Button, Input, Dialog, ArticleCard, Icon …), ported from the
  artifact's `_ds` bundle. Icons are inlined lucide paths.
- `components/site/` — site chrome and page-level pieces: header + drawer, footer, newsletter,
  hero/section tabs, the foundation carousel, forms, and `SiteProvider`, which owns the video
  player, the donate dialog and toasts.
- `lib/content.ts` — all copy and data (articles, videos, logos, topics, FAQ, nav).
- `styles/` — design tokens; `public/assets`, `public/fonts` — images, partner logos and webfonts.
- `legacy/` — the original artifact export, kept for reference (`.dc.html` files, `_ds`, `support.js`,
  `image-slot.js`, screenshots, uploads). Not part of the build.

## Notes on the port

- The artifact was a single-page app driven by a `page` state value; it is now real routes, so each
  page has its own URL, metadata and prerendered HTML. The Ministry page lives at `/media`, matching
  the original page id.
- Dialogs, toasts and the video player are global (`SiteProvider`), so any page can open them.
- Forms (booking, coaching, contact, newsletter) validate and show their confirmation states
  client-side, exactly as the artifact did — nothing is sent anywhere yet. Wire them to a
  route handler or form service before launch.
- Some photos still load from `https://drpaulamajor.com` and won't show offline.
- The editor-only `image-slot` elements became plain `<img>` tags using the sources the artifact declared.
