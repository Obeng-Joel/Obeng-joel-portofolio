# DESIGN.md: Obeng Joel portfolio

Status: **Joel chose Direction A on 18 December 2026.** Built in Phases 2–4.
Written 18 December 2026.

---

## 1. Design research: what I could and couldn't see

Your brief asked for 6–8 studied references. **I couldn't see any of
the designs**, so this section doesn't describe how any of them look.

| # | Reference | What happened |
|---|---|---|
| 1 | [nkirochkin v1.0: Personal Brand Portfolio Site](https://www.behance.net/gallery/259157165/nkirochkin-v-10-Personal-Brand-Portfolio-Site) | **Blocked**: Behance returned HTTP 403 Forbidden |
| 2 | [Immersive website portfolio for developer](https://www.behance.net/gallery/238189427/Immersive-website-portfolio-for-developer) | **Blocked**: 403 |
| 3 | [Jonny Czar Portfolio 2024](https://www.behance.net/gallery/159150041/Jonny-Czar-Portfolio-2024) | **Blocked**: 403 |
| 4 | [Adcker: Web design and Development](https://www.behance.net/gallery/232460565/Adcker-Web-design-and-Development) | **Blocked**: 403 |
| 5 | [HaloDesignUIUX, tag "bento"](https://dribbble.com/HaloDesignUIUX/tags/bento) | **Text only**: 4 shots titled "Modular - Portfolio Site", no images |
| 6 | [bimgraph, tag "personal"](https://dribbble.com/bimgraph/tags/personal) | **Text only**: 1 shot, "BimGraph - Portfolio Website", no images |
| 7 | [achuth_hadnoor](https://dribbble.com/achuth_hadnoor) | **Text only**: titles such as "Devfolio - minimal designer & developer portfolio", no images |
| 8 | [Gbemisola123](https://dribbble.com/Gbemisola123) | **Text only**: "Developer Portfolio" and "Developer Portfolio – Dark mode", no images |
| — | Behance search "developer portfolio" | **Blocked**: 403 |
| — | Dribbble search "bento portfolio" | **Empty response** (HTTP 202, no content) |

I didn't try to get around the blocks.

**What I need:** save 2–4 screenshots of each reference you like into
`_reference/`, for example `_reference/01-nkirochkin-hero.png`. I'll study
them and replace this section with the real analysis: for each one, what
works and the principle to borrow.

**Principles taken from your brief, not from my own viewing.** You
described two of the references in the brief, and those notes did shape
the directions below:

- nkirochkin v1.0: monospace type, small metadata in the corners, one
  block motif, *"how little it needs to feel like a system."* This shapes
  Direction B, and the metadata line in Direction A.
- Immersive developer portfolio: *"one strong image and one short line
  carry the whole first screen."* Both heroes follow this: one headline,
  one visual, nothing else competing.

---

## 2. Direction A: "From paper to screen" (ledger)

**Idea.** Your work turns registers, ballot papers and booking forms into
software. The site shows that change once, in the hero, and then keeps
quiet: the paper language (ruled lines, stamps, record fields) stays as
structure, not decoration.

### Palette

Light (from your brief, plus the colours I've added to make it work):

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--ink` | `#0B1B33` | Text, dark bands | 16.1:1 on Paper |
| `--ink-muted` | `#44546B` | Secondary text | 7.2:1 on Paper |
| `--paper` | `#F5F7FA` | Page background | — |
| `--surface` | `#FFFFFF` | Records, forms, cards | — |
| `--blue` | `#1D4ED8` | Links, main buttons | 6.2:1 on Paper |
| `--rule` | `#C9D3E1` | Ledger lines, dividers | decorative only |
| `--marigold` | `#F2A900` | Stamps and status marks only, never text on light | — |
| `--stamp-ink` | `#7A5200` | Text *inside* a marigold stamp | 6.0:1 on pale marigold `#FDEFC7` |

Dark (designed separately, not inverted): a deep ink-blue night, not
black, so it still feels like the same paper world.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--paper` | `#0A1628` | Page background | — |
| `--surface` | `#11223B` | Records, cards | — |
| `--ink` | `#E7EDF6` | Text | 15.4:1 on bg |
| `--ink-muted` | `#A3B1C6` | Secondary text | 8.3:1 on bg |
| `--blue` | `#8AB0FF` | Links, buttons (dark text on the button) | 8.4:1 on bg |
| `--rule` | `#24395A` | Ledger lines | decorative |
| `--marigold` | `#F5B93A` | Stamps, slightly lifted so it doesn't glow | — |

All ratios above were computed with the WCAG 2 formula; I will re-check
them on the real pages in Phase 5.

### Type (all SIL Open Font License, hosted as WOFF2 in `/fonts`)

- **Headlines: Fraunces**, 600 weight, plus 400 italic for the paper
  entries in the hero. It has the character of print without feeling old.
- **Body: Inter**, 400 and 600. Very readable at small sizes on phones.
- **Data only: IBM Plex Mono**, 400. Used just for dates, stack lists,
  booking references, statuses ("In development"), and issuer/date
  columns in the certificate list.

That makes 5 files, about 110–130 KB after subsetting to Latin.
`font-display: swap` throughout.

### Hero idea: the one memorable moment

A single register line sits on ruled paper, written in Fraunces italic:

```
 No.  Name            Room     Nights   Paid
 ───────────────────────────────────────────
 017  A. Mensah      Shared     2       ✓
```

As the page loads (about 1.4 s, played once), the ruled lines fade away,
the row lifts onto a white Surface card, the handwriting becomes
labelled mono fields (`REF MTCE-4F2A91C0 · 2 nights · GHS 60.00`), and a
marigold **PAID** stamp presses in. The headline sits beside it:
*"I turn paper processes into working software."*, followed by the hero
text and the two buttons.

- The data is invented and plainly a sample. No real student.
- With `prefers-reduced-motion`, or without JavaScript, the visitor sees
  the finished digital record straight away.
- A thin mono metadata line runs along the top edge (`Ghana · Open to
  junior developer, IT support & design roles`), borrowed from
  Direction B.

### Project layout: three different featured treatments

1. **Accommodation booking: "the flow."** A wide, two-column record. On
   the left, the receipt screenshot in a paper frame. On the right, the
   story, then a 4-step strip in mono (`Form → Server prices it →
   Paystack verifies → Receipt`) that shows the real technical point:
   the browser is never trusted with the amount.
2. **Scan centre: "paper and screen side by side."** The layout is
   mirrored. The discovery form appears twice, overlapping: the screen
   version, and the print version with its ruled blank lines. A marigold
   **IN DEVELOPMENT** stamp sits on the corner. Only invented data.
3. **Debate ballot: "the draw."** A full-width dark Ink band, the one dark
   moment on the page. A simple pairing diagram (`1 ⟷ 3 · 2 ⟷ 4`, For and
   Against) next to the screenshot, with a "Live demo" button, because
   this project can run on GitHub Pages.

**More work:** not cards. A ruled index list like a register: title, one
line, stack in mono, links. It scans fast and fits the theme.

**Certificates:** the same register list, with columns *Certificate ·
Issuer · Date · View*. The Excelerate **Star Performer** row gets a
marigold stamp and a slightly taller row.

### Motion

- The hero transformation, once.
- Hover and focus: links underline along a ruled line, and buttons press
  down by 1 px.
- The theme toggle crossfades colours over 200 ms.
- Nothing else. No section fade-ups. The existing `.reveal` script stays
  as a gentle default but is applied only where it means something.

---

## 3. Direction B: "Quiet index" (monospace system)

**Idea.** A calm, document-like system: small metadata, strict grid, one
recurring block motif. It reads like a well-kept index of work. Less
story, more precision.

### Palette

Light:

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F7F6F2` | Warm off-white page |
| `--text` | `#141414` | Text (17.0:1) |
| `--muted` | `#5A5A55` | Metadata (6.4:1) |
| `--line` | `#D9D6CC` | Hairlines |
| `--accent` | `#B4430C` | Links and the block motif (5.2:1) |
| `--surface` | `#FFFFFF` | Tiles |

Dark:

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#121210` | Page |
| `--text` | `#ECEAE3` | Text (15.6:1) |
| `--muted` | `#A3A199` | Metadata (7.2:1) |
| `--line` | `#2C2B27` | Hairlines |
| `--accent` | `#FF8A4C` | Links, block (8.0:1) |
| `--surface` | `#1A1A17` | Tiles |

### Type

- **Headlines: Space Grotesk**, 500 and 700. Geometric, slightly
  technical.
- **Body: Inter**, 400 and 600.
- **Metadata: JetBrains Mono**, 400. Used much more than in A: corners,
  labels, tile footers.

### Hero idea

A near-empty first screen. One very large line, *"I turn paper processes
into working software."*, set across about 70% of the width. The four
corners carry small mono metadata: top-left `OBENG JOEL`, top-right
`GHANA · GMT` with the real local time, bottom-left `DEV / WEB / DESIGN`,
bottom-right `OPEN TO ROLES`. One solid accent block sits at the end of
the headline like a cursor (it doesn't blink, and there's no typing
effect).

### Project layout

An asymmetric **bento grid** with only three featured tiles, each
deliberately a different shape: booking as a 2 × 2 tile, the scan centre
as a tall 1 × 2 tile, and the ballot as a wide 2 × 1 tile. Each tile has a
mono footer (`PHP · MySQL · Paystack — 2026`). More work goes in a
compact numbered list underneath.

### Motion

- The accent block slides along the nav to show the active section
  (driven by the existing scroll-spy).
- Tiles lift their image by 4 px on hover.
- Nothing on load.

---

## 4. Recommendation: Direction A, with B's metadata line

I recommend **Direction A ("From paper to screen")**.

- **It tells your story in ten seconds.** A recruiter sees a paper
  register become a working record next to the line "I turn paper
  processes into working software." The visual *is* the claim, and it
  points straight at your strongest proof, the booking system.
- **It is yours.** Direction B could belong to any developer. A is built
  from your actual projects: registers, ballot papers, receipts, the
  print-friendly discovery form, stamps.
- **It suits three very different projects.** A gives each featured
  project its own layout (flow strip, paper/screen pair, dark draw band).
  B's bento tiles tend to look alike once real screenshots go in.
- **It works for you as you learn.** It uses fewer tricks (one
  animation, ruled lines in CSS) and is easy to maintain in plain HTML and
  CSS.

What I'd borrow from B: the **mono metadata line** in the hero and the
stricter grid for the certificate list.

Risk to watch with A: the paper theme can become kitsch if it's used
everywhere. That's why it's limited to the hero, one stamp per
status, and ruled lists.

---

## 5. Your choice

Reply with **A**, **B**, or **A with changes** (tell me what), plus any
reference screenshots you've saved in `_reference/`. I'll start Phase 2
(content and fixes) as soon as you choose.
