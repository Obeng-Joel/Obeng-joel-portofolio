# TODO for Joel

Things I need from you, or need you to decide. Anything listed here is
left off the site until you answer. Updated 18 December 2026, end of
Phase 5.

## Done (from earlier rounds)

- Design direction: **A, "From paper to screen"** (your choice).
- Email: **obengjoel09@gmail.com** is used everywhere (your choice).
- GitHub Pages is already on for the ballot and the store, so the live demos work.
- **CV:** a public version made from your updated CV (no phone number, no
  referees) is at `assets/cv/obeng-joel-cv.pdf`. Download CV buttons are in the
  header and the hero. Your original stays in `_incoming/cv/` and is never committed.
- **LinkedIn:** now `linkedin.com/in/obeng-joel` (your choice, from the CV).
- **Extra facts from your CV** (your choice): more SRC and GNAAS achievements,
  "I developed the chapter's website with WordPress", and the teaching detail.

## 1. Files to put in `_incoming/`

`_incoming/` and `_reference/` are in `.gitignore`, so nothing in them is committed.

- [ ] **Certificates** in `_incoming/certificates/`. All 8 are listed on the site
      already, but without "View" buttons until I have the files.
- [ ] **Portrait** in `_incoming/photo/`. TikTok blocked my automated request,
      so please save a photo there yourself. The About section shows a designed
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
- [ ] **LinkedIn link.** LinkedIn blocks automated checks, so please click it
      once on the site to confirm `linkedin.com/in/obeng-joel` opens your profile.
- Note: the GNAAS site has no screenshot on the portfolio, because its hero
  photo shows real, recognisable students.

## 3. Privacy problem in another repo (please act)

- [x] **Portal-Website photos removed (19 Dec 2026).** History rewritten and
      force-pushed, so the photos are gone from `main` and GitHub Pages. Uploads are
      now ignored, and the upload-folder bug (`Uploads/` vs `uploads/`) is fixed.
      The portfolio now links the source code.
- [ ] **Ask GitHub Support to purge the old commit `e071d9c`** of
      `Obeng-Joel/Portal-Website`. It can still be opened by its exact link.
      https://support.github.com/contact → removing sensitive data / cached views.
- [ ] **Delete two temporary folders on this PC** that still hold the photos:
      `C:\Users\Biwin\AppData\Local\Temp\claude\s\399281103166\scratchpad\portal-fix`
      and `...\scratchpad\repos\Portal-Website`.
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

## 7. CV vs certificates (checked 18 Dec 2026)

Where your CV and certificates disagree, the site and the public CV follow the
certificate, as your brief says:

- Power BI: CV says "Microsoft Power BI, June 2025"; certificate says
  "Data Analytics with Power BI, 10 August 2025". **Certificate used.**
- PHP: CV says "Full Stack PHP Development, Startocode.com"; certificate says
  "Fullstack PHP Developer (One Million Coders Program), Startocode". **Certificate used.**
- LinkedIn: brief said `obeng-joel-3a3b002bb`, CV says `obeng-joel`. **You chose `obeng-joel`.**
- Your CV doesn't list the Excelerate internship as work experience, or the Deputy
  Course Representative role. The site keeps both from your brief. You might add
  them to the CV.
