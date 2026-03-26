# 🎮 Portfolio Design Brief
- Who you are: Game dev & programmer
- Audience: Recruiters & employers
- Tech: Plain HTML + CSS + JS, split into separate files
Sections

- Hero — Your name, big and loud
- Projects — Card grid, neat and scannable
- Contact — Email + GitHub + LinkedIn

## Aesthetic Direction
Colorful & chaotic energy — think a game jam poster meets a zine. Multiple bold colors fighting for attention but held together by strong typographic structure. High energy, not messy. The kind of portfolio that makes a recruiter stop scrolling.

- Colors: A dark background with 3–4 vivid accent colors (think electric yellow, hot pink, cyan, orange — not all at once, but rotating across sections)
- Typography: A chunky, loud display font for headings, monospace for anything code/tech-adjacent, clean sans-serif for body
- Layout: Mostly grid-based for readability, but with deliberate "rule-breaking" moments (rotated text, oversized elements, bold borders)
- Motion: Subtle but present — cards lift on hover, the hero name has a small entrance animation, nothing distracting
- No gradients on white, no purple-on-white, no generic SaaS look

## Code Philosophy

- Each file does one job: index.html = structure, style.css = all visual styles, script.js = any interactions
- Every section in each file gets a clear comment header
- Each line of code gets a comment next to it to explain what it does. 52 function-name(params)    // comment here to explain the line
- CSS uses variables at the top for all colors/fonts so you can tweak the whole look in one place
- No frameworks, no build tools, no dependencies — just open index.html in a browser and it works

## Hosting
do not exceed the free limitations of github pages
