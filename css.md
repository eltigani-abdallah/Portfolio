# css.md — CSS Styling Instructions

## Your Job
Style the portfolio site defined in `index.html`. Create a single file: `style.css`.
All visual design lives here — no inline styles, no JavaScript-driven styles.
Read the design brief before starting. The aesthetic is: colorful, chaotic energy,
dark background, bold typography, game dev personality. Loud but not messy.

---

## File Structure
Organize `style.css` in this exact order, with a comment header for each section:

1. Fonts (Google Fonts import)
2. CSS Variables
3. Reset & Base
4. Navigation
5. Hero
6. Projects
7. Contact
8. Utilities

---

## Comment Style
Use this format for every section header:

```css
/* ========================
   SECTION NAME
======================== */
```

---

## 1. Fonts
Import from Google Fonts at the very top of the file.
Use these three font roles:
- **Display** (headings, hero name): something chunky, bold, and loud. Good options: Bebas Neue, Archivo Black, Black Han Sans
- **Mono** (tags, labels, small technical text): a monospace font. Good options: JetBrains Mono, Space Mono, Fira Code
- **Body** (paragraphs, descriptions): a clean, readable sans-serif. Good options: DM Sans, Figtree, Plus Jakarta Sans

Pick one from each category. Do not use Inter, Roboto, or Arial.

---

## 2. CSS Variables
Define all design tokens in `:root` so the whole look can be changed in one place.
Include variables for:

```css
:root {
  /* Colors */
  --color-bg: /* very dark, near-black — not pure #000 */;
  --color-surface: /* slightly lighter than bg, for cards */;
  --color-text: /* off-white, not pure #fff */;
  --color-text-muted: /* dimmer version of text, for descriptions */;

  --color-accent-1: /* vivid accent — electric yellow or hot pink */;
  --color-accent-2: /* vivid accent — cyan or orange */;
  --color-accent-3: /* a third accent used sparingly */;

  --color-border: /* subtle border color, low contrast */;

  /* Typography */
  --font-display: /* display font name with fallback */;
  --font-mono: /* mono font name with fallback */;
  --font-body: /* body font name with fallback */;

  /* Spacing */
  --space-sm: 0.75rem;
  --space-md: 1.5rem;
  --space-lg: 3rem;
  --space-xl: 6rem;

  /* Border radius */
  --radius: 4px;
}
```

Choose accent colors that are vivid and work on a dark background.
Don't use all three accents equally — pick one as dominant, one as secondary, one as a rare pop.

---

## 3. Reset & Base
- Apply `box-sizing: border-box` to everything
- Remove default margin and padding from `body`
- Set `background-color` to `var(--color-bg)` on `body`
- Set `color` to `var(--color-text)` on `body`
- Set `font-family` to `var(--font-body)` on `body`
- Set `line-height: 1.6` on `body`
- Make images `max-width: 100%`
- Remove underlines from all `<a>` tags by default; set color to inherit

---

## 4. Navigation
- Fixed to the top of the page (`position: fixed`)
- Full width, sits above all content
- Flexbox row: name on the left, links on the right
- Padding: `var(--space-sm)` top/bottom, `var(--space-lg)` left/right
- Background: semi-transparent version of `--color-bg` with `backdrop-filter: blur()`
- A thin bottom border using `--color-border`
- Nav name: use `--font-display`, larger than the nav links
- Nav links: use `--font-mono`, small, uppercase, spaced out with `letter-spacing`
- Nav links hover state: color changes to `--color-accent-1`
- Add a transition on the hover color change

---

## 5. Hero
- Full viewport height: `min-height: 100vh`
- Center the name both horizontally and vertically using flexbox
- The `<h1>` (person's name) should be enormous — start at `clamp(5rem, 15vw, 14rem)`
- Font: `var(--font-display)`
- The name should have a dramatic text treatment: either a thick text stroke,
  a mix of filled and outlined letters, or a bold color. Pick one and commit to it.
- Add a subtle entrance animation: the name fades in and slides up slightly on page load
  (use a CSS `@keyframes` animation, not JavaScript)
- Add `padding-top` equal to the nav height so content isn't hidden behind the fixed nav

---

## 6. Projects
- Padding: `var(--space-xl)` top/bottom, `var(--space-lg)` left/right
- Section `<h2>`: use `--font-display`, large, with `--color-accent-1` or `--color-accent-2`
- The `.projects-grid`: CSS Grid, 3 columns on desktop, 1 column on mobile
  - Use `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`
  - Gap: `var(--space-md)`
- Each `.project-card`:
  - Background: `var(--color-surface)`
  - Border: `1px solid var(--color-border)`
  - Border radius: `var(--radius)`
  - Padding: `var(--space-md)`
  - A left border accent: `border-left: 4px solid var(--color-accent-1)`
  - On hover: card lifts slightly with `transform: translateY(-4px)` and border-left color changes to `--color-accent-2`
  - Add a transition on hover (transform + border-color)
- `.project-title`: `--font-display`, medium-large size
- `.project-tags`: `--font-mono`, small, `--color-accent-2`, `--color-text-muted` as fallback
- `.project-description`: `--font-body`, `--color-text-muted`
- `.project-link`: styled as a small pill/tag button
  - Border: `1px solid var(--color-accent-1)`
  - Color: `--color-accent-1`
  - Padding: `0.25rem 0.75rem`
  - Border radius: `var(--radius)`
  - Font: `--font-mono`, small
  - Hover: background fills with `--color-accent-1`, text flips to `--color-bg`
  - Add a transition on hover

---

## 7. Contact
- Padding: `var(--space-xl)` top/bottom, `var(--space-lg)` left/right
- A top border using `--color-border` to visually separate from projects
- Section `<h2>`: `--font-display`, large
- Short paragraph: `--font-body`, `--color-text-muted`
- `.contact-links`: flexbox row, gap `var(--space-md)`, wraps on mobile
- Each link in `.contact-links`:
  - `--font-mono`, small, uppercase, `letter-spacing`
  - Color: `--color-text`
  - On hover: color changes to `--color-accent-1`
  - Add a transition on hover

---

## 8. Utilities
Add one utility rule: a `max-width` container to keep content from stretching too wide
on large screens:

```css
.container {
  max-width: 1100px;
  margin: 0 auto;
}
```

Note: wrap each section's inner content in a `<div class="container">` in the HTML
if it isn't already — but do NOT modify the HTML file. Just define the utility class here
and flag in a comment that the HTML may need updating.

---

## Responsive Design
Add a media query at the bottom of the file for screens under 768px:
- Nav links: hide them (display: none) to keep the nav clean on mobile for now
- Hero `<h1>`: font size scales down naturally via `clamp()` — no extra work needed
- Projects grid: already handled by `auto-fit` — no extra work needed
- Contact links: already wraps via flexbox — no extra work needed

---

## What NOT to Do
- Do not use `!important` anywhere
- Do not use inline styles or modify the HTML
- Do not use any CSS framework or external library (no Tailwind, no Bootstrap)
- Do not add animations that loop forever or are distracting
- Do not use pure black (`#000`) or pure white (`#fff`) for anything
- Do not use gradients on white backgrounds
- Do not use purple as an accent color
- Do not use Inter, Roboto, or Arial
- Do not add styles for elements or classes not defined in the HTML

---

## Done?
The output should be a single `style.css` file that:
- Has all 8 sections with comment headers
- Defines all CSS variables in `:root`
- Makes the site look polished and on-brand when `index.html` is opened in a browser
- Is readable top to bottom without confusion
