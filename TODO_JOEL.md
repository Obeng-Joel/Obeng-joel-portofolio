# TODO for Joel

Things I need from you, or need you to decide. Anything listed here is
left off the site until you answer. Updated 18 December 2026, end of
Phase 5.

## Done (from earlier rounds)

- Design direction: **A, "From paper to screen"** (your choice).
- Email: **obengjoel09@gmail.com** is used everywhere (your choice).
- GitHub Pages is already on for the ballot and the store, so the live demos work.

## 1. Files to put in `_incoming/`

`_incoming/` and `_reference/` are in `.gitignore`, so nothing in them is committed.

- [ ] **CV** in `_incoming/cv/`. If it has your phone number or any referee's
      details, please send a public version with "References available on
      request". **Right now there is no Download CV button anywhere**, because a
      button that gives a 404 is worse than none. As soon as the CV arrives, I'll
      add the button to the header and the hero.
- [ ] **Certificates** in `_incoming/certificates/`. All 8 are listed on the site
      already, but without "View" buttons until I have the files.
- [ ] **Portrait** in `_incoming/photo/`. The About section shows a designed
      "record card" with your initials until then.
- [ ] **Screenshots, with invented data only**, in `_incoming/projects/`:
  - [ ] Nyagyam scan centre system screens (the case study only shows the
        discovery form for now)
  - [ ] Student Registration Portal (made-up students)
  - [ ] **Power BI Student Academic Performance Dashboard**. Not on the site
        yet; a screenshot will add it to "More work".
- [ ] **Designs** in `_incoming/designs/`. At least 4 pieces are needed before
      a gallery is built.
- [ ] **Behance/Dribbble screenshots** in `_reference/`. Those sites blocked me,
      so DESIGN.md's reference section is still empty.

## 2. Decisions and facts to confirm

- [ ] **Formspree endpoint.** Until I have it, the contact section shows your
      email address and the form stays hidden. When you have it, put the URL in
      `data-endpoint` on the form (README.md explains how) or send it to me.
- [ ] **Template skills.** Python, Figma, npm, Linux, Node.js and Testing are
      removed. Tell me if any of them should come back.
- [ ] **Two debate repos.** `Mamtech-src-ballot` (linked) and `src_debate`
      both serve "Mamtech SRC WEEK CELEBRATION". Is `src_debate` an older copy?
- [ ] **Ballot: rules don't match.** The app's code makes 1 and 2 argue *for*
      and 3 and 4 *against*, so each pair (1 vs 3, 2 vs 4) argues opposite
      sides. The app's "How the draw works" box and its README say "1 and 3 ...
      argue for". The site describes what the code does. You may want to fix
      the text in that repo.
- [ ] **Ballot "hard decision".** I wrote it from the code: drawing from the
      remaining numbers so nothing repeats, and keeping it front-end only so it
      runs on one laptop. Please confirm that's how you'd describe it, or tell me
      the real hard part.
- [ ] **GNAAS website: what was your role?** It currently just says "The
      chapter's WordPress website." Tell me what you did (built it, theme,
      content) and I'll say so. I didn't use a screenshot of it, because its
      hero photo shows real, recognisable students.
- [ ] **LinkedIn link.** LinkedIn blocks automated checks, so please click it
      once on the site to confirm it opens your profile.

## 3. Privacy problem in another repo (please act)

- [ ] **`Portal-Website/Uploads/` is public and contains 8 images (about 8 MB).**
      If any are real students' photos, they're readable by anyone now, and
      deleting them in a new commit isn't enough, because old commits keep them.
      The safest fix is to remove the files, rewrite the history (or delete and
      re-create the repo), and add `Uploads/` to `.gitignore`. The portfolio
      says "Source private for now" until you confirm.
- For information only: the other repos only contain Paystack `pk_test_`
  (public, test-mode) keys and local XAMPP defaults. No real secrets.

## 4. Projects waiting for your OK

- [ ] Jotech Voting System (PHP, MySQL, admin panel)
- [ ] Ultimate Academy school website (client project; an `ultimateacademy`
      repo with Pages exists)
- [ ] Student Population Management System (in progress)

## 5. After publishing

- [ ] **Lighthouse scores.** Node isn't installed on this PC, so I couldn't run
      Lighthouse. After the site is live, I'll run Google's PageSpeed Insights on
      the real URL and report the four numbers.

## 6. Small fixes in other repos (optional)

- `scan-forms/README.md` still says `git clone https://github.com/YOUR-USERNAME/scan-centre-brief.git`.
- `mtce-accomodation/README.md` says references are sequential (MTCE-00001),
  but the code now makes random ones (MTCE-XXXXXXXX).
- The E-Millennial Store's browser tab title is "JOEL WORK".

## 7. CV vs certificates

Not checked yet (no CV). Known already: the CV says June 2025 for Power BI, the
certificate says 10 August 2025. The site uses **10 August 2025**.
