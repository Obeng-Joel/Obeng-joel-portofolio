# Your Name — Portfolio

A fast, accessible, single-page portfolio built with plain HTML5, CSS3, and
JavaScript — no frameworks, no build step, no dependencies. Open
`index.html` and it works.

---

## 1. Project Structure

```
portfolio/
├── index.html                 # The entire site (one page, anchor-linked sections)
├── css/
│   └── style.css              # Design tokens + all styles, organized by section
├── js/
│   └── main.js                 # Mobile nav, scroll-spy, reveal animation, form validation
├── assets/
│   ├── images/
│   │   ├── favicon.svg / .png
│   │   ├── social-preview.svg / .jpg   # Open Graph / Twitter card image
│   │   ├── avatar-placeholder.svg      # Replace with your photo
│   │   └── project-placeholder-*.svg   # Replace with project screenshots
│   └── cv/
│       └── your-name-cv.pdf   # Replace with your real CV/résumé
├── robots.txt
├── sitemap.xml
└── README.md
```

There is no build tool, bundler, or `package.json` on purpose — the stack
requested was HTML5 + CSS3 + JavaScript + Git/GitHub, so the site runs
directly in any browser and deploys to any static host with zero setup.

## 2. How the Architecture Works

- **One HTML file, semantic sections.** The page is a single document with
  `<header>`, `<main>` (containing `<section id="about">`, `#skills`,
  `#projects`, `#contact`), and `<footer>`. Navigation just links to
  section IDs (`#about`, `#projects`, …) and the browser/CSS
  (`scroll-behavior: smooth`) handles smooth scrolling — no JS router
  needed.
- **One stylesheet, token-driven.** `css/style.css` opens with a
  `:root { --color-primary: ...; --space-4: ...; }` block. Nearly every
  color, spacing value, font size, radius, and shadow in the site is a CSS
  custom property. To re-theme the site (e.g. swap blue for another
  color), change the tokens at the top of the file — you don't need to
  hunt through individual rules.
- **Progressive enhancement.** Content is fully visible and functional
  with JavaScript disabled — the fade-in-on-scroll effect is opt-in via a
  `.js-enabled` class added by `main.js`, and a safety-net timer also
  force-reveals anything that might not have triggered naturally
  (e.g. when a browser/tool renders the page without real scroll events).
- **Zero dependencies.** No npm packages, no CDN scripts, no icon font —
  social icons are inline SVG, fonts are the operating system's own UI
  font (`-apple-system`, `Segoe UI`, `Roboto`, etc.), so there are no
  extra network requests and nothing to update for security patches.

## 3. Adding Your Profile Photo

1. Save your photo as a square-ish image (roughly 480×480px or larger,
   JPG or WebP recommended for photos) into `assets/images/`, e.g.
   `assets/images/avatar.jpg`.
2. In `index.html`, find the `<img class="avatar" ...>` element inside the
   `hero__media` section and change:
   ```html
   src="assets/images/avatar-placeholder.svg"
   ```
   to
   ```html
   src="assets/images/avatar.jpg"
   ```
3. Update the `alt` text to describe you, e.g.
   `alt="Portrait of Your Name"`.

## 4. Adding Projects

Projects are plain HTML — no JSON file or build step. To add a project,
open `index.html`, find the `<!-- PROJECT CARD START -->` /
`<!-- PROJECT CARD END -->` comments inside `<section id="projects">`,
copy one whole `<article class="project-card">…</article>` block, paste
it as a new sibling, and edit:

- The `src` and `alt` of the `<img>` (drop a real screenshot into
  `assets/images/` and point to it; keep `loading="lazy"` for anything
  below the first screen).
- The title (`<h3 class="project-card__title">`) and description.
- The tag list (`<li class="tag">...</li>`) to reflect the tech used.
- The two links (`Live Demo`, `Source Code`) — set real `href` values,
  they already use `target="_blank" rel="noopener noreferrer"`.

To remove a project, delete its whole `<article>` block. The grid
(`.projects__grid` in `css/style.css`) reflows automatically for any
number of cards.

## 5. Changing Contact Information

Search `index.html` for these placeholders and replace them everywhere
they appear (hero social links, the contact section, and the JSON-LD
block in `<head>`):

- `you@example.com` — your email
- `github.com/yourusername` / `https://github.com/yourusername`
- `linkedin.com/in/yourusername` / `https://www.linkedin.com/in/yourusername`
- `Your City, Country` — your location
- `Your Name` — your actual name (also update `<title>`, meta tags, and
  `assets/cv/your-name-cv.pdf`'s filename/link if you rename it)

### Making the contact form actually send email

The form currently validates input in the browser but does not submit
anywhere (see the note printed under the Send button). To wire it up
without a backend, the fastest options are:

**Option A — Formspree (no code, free tier available)**
1. Create a form at [formspree.io](https://formspree.io) and copy your
   endpoint URL.
2. In `index.html`, add `action="https://formspree.io/f/your-id"
   method="POST"` to the `<form id="contact-form">` tag.
3. In `js/main.js`, inside the `form.addEventListener("submit", ...)`
   handler, replace the placeholder success block with a real `fetch()`
   POST (a commented example is already left in place in that function).

**Option B — EmailJS** (sends straight from the browser via their API) —
see [emailjs.com/docs](https://www.emailjs.com/docs/) and add their
script + a `fetch`/SDK call in the same place.

**Option C — Your own backend** — point the `fetch()` call at your own
API endpoint that sends the email server-side.

## 6. Adding Your CV / Résumé

1. Export your résumé as a PDF.
2. Name it `your-name-cv.pdf` (or update the link below to match your
   filename) and drop it into `assets/cv/`, overwriting the placeholder.
3. No HTML changes are needed — the "Download CV" button in the header
   already points to `assets/cv/your-name-cv.pdf`.

## 7. Running the Project Locally

No install step is required. Pick any one of these:

- **Just open the file:** double-click `index.html` (works, but the
  contact form's `fetch()` calls and some browsers' security rules behave
  more like production if served over `http://`, so a local server is
  recommended once you wire up a form backend).
- **Python (built in on most systems):**
  ```bash
  cd portfolio
  python3 -m http.server 8000
  # then open http://localhost:8000
  ```
- **VS Code "Live Server" extension:** right-click `index.html` → "Open
  with Live Server."
- **Node's `http-server` (if you have Node installed):**
  ```bash
  npx http-server .
  ```

## 8. Deploying

Any static host works — there is nothing to build. A few good free
options:

**GitHub Pages**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```
Then in the repo on GitHub: Settings → Pages → Deploy from branch → `main`
/ `root`. Your site will be live at
`https://yourusername.github.io/your-repo/`.

**Netlify / Vercel / Cloudflare Pages**
Drag-and-drop the `portfolio/` folder onto their dashboard, or connect
your GitHub repo — no build command needed (leave it blank, publish
directory is `/`).

Before going live, update:
- `<link rel="canonical" href="...">` and every `og:url` /
  `twitter:...` URL in `index.html`'s `<head>` to your real domain.
- `robots.txt` and `sitemap.xml` (`https://www.yourdomain.com/`).

## 9. Local Development Notes / Troubleshooting

- **Editing the mobile nav or sticky header:** `.site-header` deliberately
  has no `backdrop-filter`, `transform`, or `filter` — any of those would
  make the header become the CSS "containing block" for the fixed-position
  mobile nav panel nested inside it, which silently collapses the panel to
  zero height (this was caught and fixed during development). If you want
  a frosted-glass header effect, apply `backdrop-filter` to a decorative
  pseudo-element instead of the header itself, or move the mobile nav
  markup so it's no longer a descendant of `<header>`.
- **Design tokens** live at the top of `css/style.css` under `:root`.
- **Breakpoints** used: 480px, 768px (mobile nav switch), 900px, 1024px,
  1440px. All content was tested at 320, 375, 768, 1024, 1440, and
  1920px.

## 10. Final Checklist Before You Publish

Replace every placeholder below — searching the project for `Your Name`,
`yourusername`, `yourdomain.com`, and `example.com` will find nearly all
of them:

- [ ] Replace `assets/images/avatar-placeholder.svg` with your real photo
- [ ] Replace all three `assets/images/project-placeholder-*.svg` with
      real project screenshots (or add/remove project cards)
- [ ] Replace `assets/cv/your-name-cv.pdf` with your real CV
- [ ] Update your name throughout `index.html` (`<title>`, hero heading,
      footer, JSON-LD block, `alt` text)
- [ ] Update the About section copy (bio, location, stats)
- [ ] Update the Skills section to reflect what you actually know
- [ ] Update all three Project cards (title, description, tags, links)
- [ ] Update email, GitHub, and LinkedIn URLs (hero + contact section)
- [ ] Wire up the contact form to a real backend (see section 5)
- [ ] Replace `https://www.yourdomain.com` everywhere (meta tags,
      `robots.txt`, `sitemap.xml`) with your real deployed URL
- [ ] Replace `assets/images/social-preview.svg`/`.jpg` with a branded
      social-share image once you have a real photo/logo
- [ ] Update the copyright name in the footer
- [ ] Re-run a Lighthouse/accessibility pass after you swap in real
      images (large unoptimized photos are the most common thing that
      quietly hurts performance after launch)
