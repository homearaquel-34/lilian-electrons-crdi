# Design System — Lilian Electron's CRDI Calibration Services

## Visual Direction
Alternating cool ice-gray/white (`#EFF4F5` / `#FFFFFF`) and deep charcoal (`#161616` / `#0E0E0E`) sections with sharp rectilinear geometry (`0px` radius), wide extended ALL-CAPS automotive display typography, and electric cyan (`#00C8C8`) accents inspired by the *Tint Garage* automotive UI reference.

## Color Tokens
| Token | Value | Usage & Contrast |
|---|---|---|
| `--color-ice` | `#EFF4F5` | Hero canvas, Parts/Jobs showcase canvas |
| `--color-white` | `#FFFFFF` | About section, Booking section, elevated cards |
| `--color-charcoal` | `#161616` | Dark Services section & Completed Jobs cards |
| `--color-obsidian` | `#0E0E0E` | Footer anchor |
| `--color-cyan-signal` | `#00C8C8` | Primary CTA fill (`#0B1214` ink, ~10.5:1), dark-mode highlights (~9.8:1), accent rules |
| `--color-cyan-accessible` | `#007A7A` | Teal-cyan text/links on light surfaces (`>= 5.1:1` on `#EFF4F5` and `#FFFFFF`) |
| `--color-ink` | `#111517` | Primary text on light grounds |
| `--color-ink-muted` | `#48545A` | Secondary copy on light grounds (`>= 6.5:1`) |
| `--color-ink-light` | `#F4F7F8` | Primary text on dark grounds |
| `--color-ink-light-muted` | `#A6B4B8` | Secondary copy on dark grounds (`>= 8.3:1`) |

## Typography
- **Display:** `Michroma` (ALL-CAPS, `-0.02em` tracking, balanced headings)
- **Body & UI:** `Barlow` (400 / 500 / 600 / 700, 60–65ch measure)
- **Technical Specs / Part Codes / Photo Slot Paths:** `JetBrains Mono` with `tabular-nums`

## Component Language
- **Rectilinear Precision:** Sharp `0px` corners across buttons, cards, inputs, and photo frames.
- **PhotoFrame Placeholders:** Technical grid with cyan corner crosshairs, camera glyph, slot label, and target file path (`public/images/...`) that seamlessly switches to `<img>` once `image` is populated in `src/data/siteData.ts`.
- **Signature Dark Action:** `.btn-cyan-underline` outlined button with expanding bottom cyan rule on hover.
- **Browser Surfaces:** Themed `::selection`, `caret-color`, custom scrollbar, `focus-visible` ring, and `tabular-nums`.
