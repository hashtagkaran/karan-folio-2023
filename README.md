# hashtagkaran.com

The new portfolio, repositioned around Karan as a founder and creator. Content is
ported from the 2023 React site (kept in `legacy/` for reference) and the May 2024
resume. Vercel builds the Next.js app at the repo root (`vercel.json` sets the
framework).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Next.js 16 (App Router, TypeScript, Tailwind CSS 4, Cache Components on).

## Where things live

| Path | What |
| --- | --- |
| `src/content/` | All personal content as typed data. Edit copy here, not in pages. |
| `src/content/profile.ts` | Name, headline, bio, stats, SEO |
| `src/content/ventures.ts` | 2MP Club, JavaScriptCode, Figma plugin/assets, Dodie.in, icon pack |
| `src/content/projects.ts` | Case studies (`/work/[slug]`) |
| `src/content/experience.ts` | Roles, education, skills |
| `src/content/socials.ts` | Social links and newsletter |
| `src/components/` | Header, Footer, Hero, Section bands, Shop, cards and lists |
| `src/components/fx/` | Motion: custom cursor + trail, marquee strips, magnetic hover, tilt, reveal, count-up, hover image list, spinning badge |
| `src/content/shop.ts` | Products for the shop. Add items here and the Shop band switches from "dropping soon" to a product grid |
| `src/app/` | Pages: `/`, `/work`, `/work/[slug]`, `/about`, `/contact` |
| `src/app/globals.css` | Colour tokens (blue, orange, ink, paper), cursor and animation CSS |
| `public/img/` | Images copied from the old site |

See `CONTENT.md` for everything that was extracted, and the gaps still to fill.

## Design notes

- Type: Anton (display) + Inter Tight (body), via `next/font`.
- Palette: electric blue `#2a2aff`, orange `#ff5a1f`, ink, white.
- All motion is off for `prefers-reduced-motion`; the custom cursor only runs on mouse devices.

## Photography (Pexels)

Photos are shown straight from Pexels' image servers; nothing is downloaded.

- **Add or reorder photos:** edit `src/content/photos.ts`. Paste the photo's Pexels page link
  (`https://www.pexels.com/photo/...-12345678/`) and a short description. That's it.
- **Optional, automatic:** put photos in a Pexels collection, get a key at https://www.pexels.com/api/,
  and set `PEXELS_API_KEY` (and `PEXELS_COLLECTION_ID`) in `.env.local`. The site then pulls that
  collection (cached for an hour) and falls back to the list if anything fails.
