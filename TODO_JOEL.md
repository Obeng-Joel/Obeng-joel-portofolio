# TODO for Joel

Things I need from you, or need you to decide. Anything listed here is
left off the site until you answer. Last updated: 18 December 2026
(Phase 0 audit).

## 1. Files to put in `_incoming/`

The folders exist now but are all empty. `_incoming/` and `_reference/`
are in `.gitignore`, so nothing in them is ever committed.

- [ ] `_incoming/cv/`: your latest CV as a PDF. If it contains your phone
      number or any referee's name, phone or email, please also send a public
      version with those removed and "References available on request".
      Until then, the Download CV button stays hidden. The current file
      `assets/cv/your-name-cv.pdf` is the template's placeholder and will be
      deleted.
- [ ] `_incoming/certificates/`: one PDF per certificate. I'll name them in
      the order of section 4 of the brief. If you have no file for the
      Microsoft Office Suite certificate (Elotech, March 2025), it will be
      listed without a "View" button.
- [ ] `_incoming/photo/`: a portrait of yourself, ideally at least
      800 × 1000 px and not cropped tight.
- [ ] `_incoming/projects/`: screenshots. **Invented data only**: no real
      students, patients or payments.
  - [ ] MTCE accommodation booking (form, payment step, receipt)
  - [ ] Nyagyam scan centre system (any screens that exist; dummy patients)
  - [ ] Scan-centre discovery form (the repo's `docs/*.png` may be usable;
        I'll check them for real client details in Phase 2)
  - [ ] Debate ballot (I can take these myself from the live demo)
  - [ ] E-Millennial Store (I can take these myself from the live demo)
  - [ ] Student Registration Portal (made-up students only)
  - [ ] GNAAS Mamtech website (I can take this myself from the live site)
  - [ ] **Student Academic Performance Dashboard (Power BI)**: needed, or
        the card stays off the site
- [ ] `_incoming/designs/`: at least **4** flyers or graphics, or the
      design gallery won't be built.
- [ ] `_reference/`: **screenshots of the Behance and Dribbble work you
      like.** I couldn't see those sites. See "Design research" below.

## 2. Decisions and facts to confirm

- [ ] **Which email address?** The brief gives `obengjoel609@gmail.com` as
      your email, but the form error message says `obengjoel09@gmail.com`.
      I'll use **obengjoel609@gmail.com** everywhere unless you say
      otherwise.
- [ ] **Formspree endpoint.** Create a form at formspree.io and send me the
      URL (it looks like `https://formspree.io/f/xxxxxxx`). Until then, the
      contact section shows your email address instead of a form.
- [ ] **Template skills.** I'm removing Python, Figma, npm, Linux, Node.js and
      Testing, plus the template's "Responsive Design / Accessibility /
      REST APIs / Performance" tags. Tell me if any of them should come
      back.
- [ ] **Two debate repositories.** `Mamtech-src-ballot` and `src_debate`
      both serve a page titled "Mamtech SRC WEEK CELEBRATION". Which one
      should the portfolio link to? Is the other an older copy?
- [ ] **Scan centre system code.** I couldn't find a public repo for the
      management system itself, only `scan-forms`. Should it stay private?
      I'll show only "Case study" and the discovery-form source link.
- [ ] **GNAAS website: what was your role?** Did you build the whole
      WordPress site, the theme, or the content? I'll describe only what
      you confirm.
- [ ] **Ballot "hard technical decision".** The README and code don't
      record a real trade-off. The nearest candidates are (a) keeping it
      front-end only, with no server, so it works offline at the venue, and
      (b) drawing from the list of remaining numbers so a number can never
      repeat. Which is true, or what was the real hard part?

## 3. Privacy problem in another repo (please act)

- [ ] **`Portal-Website/Uploads/` is public and contains 8 images (about
      8 MB).** If any of them are real students' photos, they are readable
      by anyone right now. Deleting them in a new commit is not enough,
      because old commits still contain them. The safest fix is to remove
      the files, rewrite the history (or delete and re-create the repo), and
      add `Uploads/` to `.gitignore`. I can walk you through it. Until you
      confirm it's done, the portfolio won't link that repo's source code.
- For information only: the other repos look safe. The only keys
  committed are Paystack `pk_test_` (public, test-mode) keys. The
  `config.php` files hold the local XAMPP defaults (`root`, empty
  password), not real passwords. Keep it that way: never commit a
  `sk_live_` / `sk_test_` key.

## 4. Projects waiting for your OK before they go on the site

- [ ] Jotech Voting System (PHP, MySQL, admin panel)
- [ ] Ultimate Academy school website (client project; an `ultimateacademy`
      repo with GitHub Pages exists)
- [ ] Student Population Management System (in progress)

## 5. Live demos: good news

GitHub Pages is **already switched on** for both front-end projects, and
both load:

- Debate ballot: https://obeng-joel.github.io/Mamtech-src-ballot/
- E-Millennial Store: https://obeng-joel.github.io/first-project/

No steps are needed. For future repos, the steps are: repo → **Settings** →
**Pages** → Source: "Deploy from a branch" → Branch `main`, folder `/ (root)`
→ **Save**, then wait about a minute. Small extra: the store's browser
tab title is "JOEL WORK". You may want to rename it to "The E-Millennial
Store" in that repo's `index.html`.

## 6. CV vs certificates differences

Can't check yet because there's no CV in `_incoming/cv/`. Already known from
your brief: the CV says June 2025 for Power BI, the certificate says
10 August 2025. The site will use **10 August 2025**.

## 7. Small fixes in other repos (optional)

- `scan-forms/README.md` still says `git clone https://github.com/YOUR-USERNAME/scan-centre-brief.git`.
- `mtce-accomodation/README.md` section 5 says booking references are
  sequential (MTCE-00001), but `api/submit_booking.php` now makes random
  ones (MTCE-XXXXXXXX). The README is out of date.

## 8. Design research

Behance returned **403 Forbidden** for every page, including search.
Dribbble returned page text (shot titles and tags) but **no images**. So I
haven't seen any of the reference designs, and DESIGN.md doesn't
describe them. Please save screenshots into `_reference/` (2–4 per
reference you like) and I'll study them and update DESIGN.md.
