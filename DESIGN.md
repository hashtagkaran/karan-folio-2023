# Design system: hashtagkaran.com

Mode: **Experience** (portfolio). The work leads, chrome recedes. Persuade on the hero and Shop.

## World (v4, Dec 2026)
Editorial type on three grounds: warm bone, ink and volt lime. Sections alternate grounds for
contrast; the italic serif phrase in each heading is the accent. No blue.

## Tokens (`src/app/globals.css`)
| Token | Value | Use |
| --- | --- | --- |
| `--bone` | `#f2efe8` | Default ground |
| `--ink` | `#0e0e0d` | Text on bone; `tone-dark` sections, Connect, footer |
| `--lime` | `#d4fa3c` | Accent: highlighter under heading `<em>` on bone, `<em>` text on ink, `tone-lime` (Shop), tape, hovers, cursor |
| `--surface/--text/--soft/--line/--em/--hl/--ui` | per tone | Semantic tokens; `.tone-dark` / `.tone-lime` redefine them |
| `--ease-out` | `cubic-bezier(0.23,1,0.32,1)` | All UI motion |

Section tone: `<Section tone="light|dark|lime">`. Home order: bone hero, crossed tapes, bone About,
ink Work, bone Ventures, ink Photography, lime Shop, ink Connect.

## Type
- Inter Tight (body + display). Display = 600, tracking -0.04em, line-height 0.95, `.display`.
- Instrument Serif italic, only as the `<em>` inside a `.display` heading (turns blue) or `.accent` for small asides.
- Body 17px, secondary 15px. Prose max ~65ch.

## Layout
- Container 1320px, gutters 20 / 32 / 48px.
- Sections: `py-24 md:py-36`, head = title left, note right.
- Lists over cards: rows separated by 1px `--line` rules.

## Motion
- `html.motion` is set before paint unless reduced motion is on; all scroll motion hangs off it.
- `[data-rv]` elements get `data-in` when they scroll into view (`fx/Reveal.tsx`):
  `.mask` slides a heading up, `.up` rises rows/tiles staggered by `--i`, the `<em>` highlighter draws in.
- Ink/lime sections are `.sheet`: scale up from 0.93 with rounded top as they enter (CSS scroll timeline).
- Hero drifts up and fades as you scroll away (`.hero-out`).
- Crossed tapes under the hero (`fx/Tapes.tsx`): two marquees, opposite tilt and direction.
- Header takes the ground under it (`fx/HeaderTone.tsx`).
- Cursor: difference dot; lime disc on links; labelled disc; lens over the hero headline.
- Hovers: lime sweep behind Venture rows, lime title in Work list, highlighter on card titles,
  portrait goes from greyscale to colour and its lime frame shifts.

## Don'ts
No blue, no fourth colour, no lime text on bone (fails contrast: use the highlighter), no all-caps display,
no eyebrow labels, no 01/02 numbering, no stat-tile rows, no card grids for text, no glyphs as icons.
