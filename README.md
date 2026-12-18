# Obeng Joel: portfolio

My personal portfolio: **https://obeng-joel.github.io/Obeng-joel-portofolio/**

I'm a web developer and graphic designer in Ghana. I build booking, registration and
record-keeping systems with PHP, MySQL and JavaScript.

The site is plain HTML, CSS and JavaScript, with no framework, no npm and no build step. It's
hosted on GitHub Pages.

## What's in here

```
index.html                      Home page (hero, work, about, experience, skills, certificates, contact)
projects/
  accommodation-booking.html    Case study 01
  scan-centre.html              Case study 02
  debate-ballot.html            Case study 03
404.html                        "Page not found" (GitHub Pages uses it automatically)
css/style.css                   All styles. Design tokens (colours, type, spacing) are at the top in :root
js/main.js                      Theme toggle, hero animation, mobile nav, scroll-spy, contact form
fonts/                          Self-hosted WOFF2 fonts (licences in fonts/README.md)
assets/images/                  Favicon, social preview, and work/ screenshots (WebP)
assets/certificates/            Certificate PDFs (add them here)
assets/cv/                      CV PDF (add obeng-joel-cv.pdf here)
DESIGN.md                       Design research and the chosen direction
TODO_JOEL.md                    Things still needed from me
```

`_incoming/` and `_reference/` are private working folders. They're in `.gitignore`, so
nothing in them is ever committed.

## Preview it on your computer

Any static server works. On this PC there's no Python or Node, so use the PowerShell one:

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

then open http://localhost:8080. Opening `index.html` directly also works, but a server
is closer to how GitHub Pages behaves.

## Common changes

**Change colours or fonts.** Edit the tokens at the top of `css/style.css`. The light theme
is in `:root`, and the dark theme is in `:root[data-theme="dark"]` (and repeated in the
`prefers-color-scheme` block for visitors without JavaScript). Keep text contrast at
4.5:1 or more.

**Add the CV.** Put the public version (no phone number, no referees) at
`assets/cv/obeng-joel-cv.pdf`, then remove the comment marks around the "Download CV"
link in the header of `index.html`, and add the same button to the hero.

**Add a certificate file.** Put the PDF in `assets/certificates/` and add a View link
inside that certificate's `<li>` in `index.html` (there's an example in the comment above
the list).

**Add my photo.** Save a WebP, about 800 × 1000 px, as `assets/images/obeng-joel.webp`.
In the About section, replace `<div class="id-card__mark">OJ</div>` with:

```html
<img class="id-card__photo" src="assets/images/obeng-joel.webp" width="800" height="1000"
     loading="lazy" alt="Obeng Joel" />
```

**Turn on the contact form.** Create a form at formspree.io, then put its URL in the
form's `data-endpoint` attribute in `index.html`:

```html
<form class="contact-form" id="contact-form" data-endpoint="https://formspree.io/f/xxxxxxx" ...>
```

The form only appears once an endpoint is set. Until then, visitors see the email address.

**Add a project.** Copy one `<li class="index-list__row">` in the "More work" list and edit
it. Only link to code or demos that exist.

## Publishing

GitHub Pages serves the `main` branch. Merge or push to `main` and the site updates
in about a minute.

## Privacy

This repository is public. Never commit a phone number, home address, ID numbers,
referees' details, API keys or `config.php` files, or screenshots with real students,
patients or payments.
