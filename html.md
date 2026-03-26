# html.md — HTML Structure Instructions

## Your Job
Build the HTML skeleton for a personal portfolio site. Structure only — no inline styles,
no style attributes, no JavaScript. Just clean, semantic HTML with well-named classes.
CSS and JS will be added in separate steps.

---

## File Setup
Create a single file: `index.html`
Link to (but don't create yet) these two external files:
- `assets/style.css`
- `assets/script.js` in the same folder

Use this base template:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>[Name] — Game Dev & Programmer</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>

    <!-- sections go here -->

    <script src="script.js"></script>
  </body>
</html>
```

---

## Sections to Build

Build these four sections in this order. Each one gets a comment header in the HTML.

---

### 1. Navigation `<nav>`
- A simple top navigation bar
- Contains the person's name on the left (this acts as a logo/home link)
- Contains anchor links on the right: "Projects" and "Contact"
- Each link scrolls to its corresponding section using `href="#projects"` etc.
- Class: `nav`

---

### 2. Hero `<section id="hero">`
- Full-viewport-height section
- Contains one `<h1>` with the person's name (use placeholder: "Your Name")
- Nothing else — the name is the hero
- Class: `hero`

---

### 3. Projects `<section id="projects">`
- A section heading: `<h2>Projects</h2>`
- A grid container `<div class="projects-grid">` containing exactly 3 placeholder project cards
- Each card is a `<article class="project-card">` containing:
  - `<h3 class="project-title">` — project name (use placeholder: "Project Name")
  - `<p class="project-tags">` — tech tags as plain text (use placeholder: "Unity · C#")
  - `<p class="project-description">` — short description (use placeholder: "A short description of what this project does and what makes it interesting.")
  - `<a class="project-link" href="#">` — a "View Project" link
- Class: `projects`

---

### 4. Contact `<footer id="contact">`
- A section heading: `<h2>Get in Touch</h2>`
- A short paragraph (placeholder: "Open to opportunities. Let's talk.")
- A `<div class="contact-links">` containing three links:
  - Email: `<a href="mailto:you@email.com">Email</a>`
  - GitHub: `<a href="#">GitHub</a>`
  - LinkedIn: `<a href="#">LinkedIn</a>`
- Use `<footer>` as the element (not `<section>`)
- Class: `contact`

---

## Naming Rules
- Use **kebab-case** for all class names (e.g. `project-card`, not `projectCard` or `project_card`)
- Use **id attributes** only for anchor targets (`#hero`, `#projects`, `#contact`)
- No div soup — use semantic elements (`<nav>`, `<section>`, `<article>`, `<footer>`, `<h1>`–`<h3>`, `<p>`, `<a>`)

---

## Comment Style
Add a comment above each major section so the file is easy to scan:

```html
<!-- ========================
     NAVIGATION
======================== -->
```

---

## What NOT to Do
- Do not add any `style="..."` attributes
- Do not add any `class="..."` values not listed above
- Do not add extra sections, divs, or elements not described here
- Do not create `style.css` or `script.js` yet — just link to them

---

## Done?
The output should be a single `index.html` file that:
- Opens in a browser without errors (it will be unstyled, that's fine)
- Has all four sections with placeholder content
- Links to `style.css` and `script.js`
- Is easy to read top to bottom
