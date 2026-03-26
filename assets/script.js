/* ========================
   NAV SCROLL EFFECT
======================== */

// When the user scrolls down more than 50px, add a background to the nav so it stands out
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav'); // get the nav element
  if (window.scrollY > 50) { // if scrolled past 50px
    nav.classList.add('nav--scrolled'); // add the scrolled class
  } else {
    nav.classList.remove('nav--scrolled'); // remove it when back at top
  }
});

/* ========================
   SMOOTH SCROLL
======================== */

// When a nav link is clicked, scroll smoothly to its target section
const navLinks = document.querySelectorAll('.nav-links a'); // select all nav links
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault(); // stop the default jump behavior
    const targetId = link.getAttribute('href').slice(1); // get the section id from href
    const targetSection = document.getElementById(targetId); // find the target section
    const navHeight = document.querySelector('.nav').offsetHeight; // get nav height
    const targetPosition = targetSection.offsetTop - navHeight; // calculate position accounting for nav
    window.scrollTo({ top: targetPosition, behavior: 'smooth' }); // smooth scroll to position
  });
});

/* ========================
   ACTIVE NAV LINK HIGHLIGHT
======================== */

// Detect which section is in view and highlight the matching nav link
const sections = document.querySelectorAll('#hero, #projects, #contact'); // all observable sections
const observerOptions = { threshold: 0.5 }; // trigger when 50% of section is visible

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { // if this section is in view
      const sectionId = entry.target.id; // get its id
      const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`); // find matching link
      const allLinks = document.querySelectorAll('.nav-links a'); // get all links
      allLinks.forEach((link) => link.classList.remove('nav-link--active')); // remove active from all
      if (activeLink) activeLink.classList.add('nav-link--active'); // add active to matching link
    }
  });
}, observerOptions);

sections.forEach((section) => observer.observe(section)); // observe all sections
