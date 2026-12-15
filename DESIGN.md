# Design system: hashtagkaran.com

Mode: **Experience** (portfolio). The work leads, chrome recedes. Persuade on the hero and Shop.

## World
Calm editorial page. One off-white ground, ink type, a single electric-blue accent. Drama comes from
scale and one serif-italic phrase per heading, never from extra colours, cards or effects.

## Tokens (`src/app/globals.css`)
| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#fbfbf9` | Page ground everywhere except Contact band + footer |
| `--ink` | `#111111` | Text, primary button, Contact band |
| `--soft` | `#5c5c58` | Secondary text (6.4:1 on paper) |
| `--line` | `#e4e4df` | Hairline rules, image placeholders |
| `--blue` | `#2a2aff` | The only accent: italic heading phrase, hover, cursor, focus, selection |
| `--ease-out` | `cubic-bezier(0.23,1,0.32,1)` | All UI motion |

## Type
- Inter Tight (body + display). Display = 600, tracking -0.04em, line-height 0.95, `.display`.
- Instrument Serif italic, only as the `<em>` inside a `.display` heading (turns blue) or `.accent` for small asides.
- Body 17px, secondary 15px. Prose max ~65ch.

## Layout
- Container 1320px, gutters 20 / 32 / 48px.
- Sections: `py-24 md:py-36`, head = title left, note right.
- Lists over cards: rows separated by 1px `--line` rules.

## Motion (one authored moment per page)
- Cursor (mouse only): ink dot → blue disc on links → labelled disc (`data-cursor="View"`) →
  white difference lens over `[data-lens]` (hero headline).
- Hero/page titles rise in once on load; supporting text fades after.
- One marquee on home (speeds with scroll, pauses offscreen).
- Work list: project image floats beside the cursor.
- Everything off under `prefers-reduced-motion`.

## Don'ts
No second accent colour, no all-caps display, no eyebrow labels, no 01/02 numbering, no stat-tile rows,
no card grids for text, no glyphs as icons (use `fx/Star.tsx` or real SVG), no scroll-fade on every section.
