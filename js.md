# js.md — JavaScript Instructions

## Your Job
Add interactions to the portfolio site. Create a single file: `script.js`.
Keep it simple, readable, and minimal. Every function should do one thing.
A non-developer should be able to read this file and roughly understand what each part does.

---

## File Structure
Organize `script.js` in this exact order, with a comment header for each section:

1. Nav scroll effect
2. Smooth scroll
3. Active nav link highlight

---

## Comment Style
Use this format for every section header:

```js
/* ========================
   SECTION NAME
======================== */
```

Add a plain-English comment above every block of logic explaining what it does
in one sentence, like:

```js
// When the user scrolls down, add a background to the nav so it stands out
```

---

## 1. Nav Scroll Effect
- When the page is scrolled more than 50px, add a CSS class `nav--scrolled` to the `<nav>` element
- When scrolled back to the top, remove that class
- This class will be used by CSS to change the nav's appearance (don't add styles here)
- Use a `scroll` event listener on `window`
- Keep it to under 10 lines

---

## 2. Smooth Scroll
- When a nav link is clicked (any `<a>` inside `<nav>`), scroll smoothly to the target section
- Prevent the default jump behavior with `preventDefault()`
- Use `scrollIntoView({ behavior: 'smooth' })` to do the scrolling
- Account for the fixed nav height so the section isn't hidden behind it:
  subtract the nav's height from the scroll position using `window.scrollBy()`
- Use `querySelectorAll` to select all nav links and add the listener to each one

---

## 3. Active Nav Link Highlight
- As the user scrolls, detect which section is currently in view
- Add a CSS class `nav-link--active` to the matching nav link
- Remove that class from all other nav links
- Use `IntersectionObserver` to detect which section is visible
  - Observe all three sections: `#hero`, `#projects`, `#contact`
  - Trigger when at least 50% of a section is visible (`threshold: 0.5`)
- Don't add any styles here — just add/remove the class

---

## What NOT to Do
- Do not animate anything with JavaScript — all animations are handled in CSS
- Do not import any libraries or frameworks
- Do not use jQuery or any external scripts
- Do not write functions longer than ~15 lines — break them up if needed
- Do not use `var` — use `const` and `let` only
- Do not add any features not listed above
- Do not modify the HTML or CSS files

---

## Done?
The output should be a single `script.js` file that:
- Has all 3 sections with comment headers
- Has plain-English comments explaining each block
- Adds no visible changes on its own — it only adds/removes CSS classes that `style.css` controls
- Works when `index.html` is opened directly in a browser (no server needed)
