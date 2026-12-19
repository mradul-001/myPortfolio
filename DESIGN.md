---
name: Mradul Sonkar Portfolio
description: Studio. A calm light-grey page with one big headline, quiet rows of work, one blue accent and a dark full-screen footer.
colors:
  page-grey: "#e8e9eb"
  ink: "#141518"
  soft: "#50545c"
  label: "#6a6e76"
  faint: "#8a8e96"
  line: "#c9ccd1"
  pill-line: "#b9bdc4"
  accent-blue: "#2f5fe0"
  accent-blue-hover: "#3d6af0"
  night: "#141518"
  night-line: "#3a3d44"
typography:
  headline:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "clamp(40px, 6.6vw, 100px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  section-heading:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.4vw, 48px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  row-name:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.8vw, 40px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 32px)"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "General Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
spacing:
  page-gutter: "6vw"
  section-gap: "18vh"
  row-padding: "5vh 0 (Experience), 40px 0 (Projects)"
radii:
  pill: "999px"
  logo: "0.18em"
  round-button: "50%"
motion:
  ease: "cubic-bezier(.16, 1, .3, 1)"
  reveal: "fade + rise 40px, 1s, once on scroll"
  headline: "lines slide up from a mask, 1.2s, staggered 90ms"
---

# Design: Studio

Studio is the look of Mradul's portfolio since the December 2026 redesign. It replaces the old "Engineer's Notebook", which had cream paper, dark terminal covers and an ember accent. It draws on dennissnellenberg.com, with a big confident headline and round magnetic buttons, and on brittanychiang.com, with skimmable rows of work. No name marquee, no metaphor, no single project carrying the page.

## Page, top to bottom

1. **Header.** The still blue wind mark on the left, with no wordmark. Experience · Projects · Contact on the right, each with a small dot under it on hover. The header sits over the hero and scrolls away with it.
2. **Hero, full screen.** A three-line headline, "Building agents, apps / and the backends / behind them.", with the last line grey. Under it sits a label grid (Name / Role / Studying) with small labels in `label` grey. A round blue **Resume** button sits to the right; it leans toward the cursor and fills dark on hover.
3. **Intro.** Two equal columns. On the left, the lead in two lines ("Incoming SDE at Paytm." / "Previously…"). On the right, Mradul's own sentence in ink at about 21px, so the right side doesn't read as a caption.
4. **Experience.** Hover rows: logo, light 40px company name with a small ↗, and the role on the right. Hovering opens one line plus blue tags and fades the other rows. On phones the line is always open. The Adobe logo sits on a white padded tile.
5. **Projects.** Two equal columns that are always open. The left has the light 40px name, a ↗ and an outlined category pill. The right has a two-sentence description and blue tags. Both columns run to the same right edge as the row lines, so the margins match. The name turns blue on hover.
6. **Footer, one screen tall.** A straight edge, with no curve, wave or reveal. "Let’s build something together" sits large in white. The blue **Get in touch** circle sits on a thin line, uses the same magnet behaviour and opens email. Below it are GitHub · LinkedIn · Resume pills with ↗ icons. There is no copyright line.

## Rules

- **One accent.** Use blue only for the round buttons, tags, hover states and the wind mark. Everything else is grey and ink.
- **Every outside link opens in a new tab and shows ↗.** The only exception is the email circle, which opens the mail app.
- **Light weight for row names, medium for headings.** Section headings must stay visibly larger than the rows under them.
- **Wind stays a whisper.** It appears only in the logo and favicon. There are no cursor effects (both mist and shimmer were tried and rejected).
- **No exam ranks and no personal content.** See `PRODUCT.md` and `.impeccable/interview.md`.
- **Reduced motion.** With reduced motion on, all animation and transitions are off and content shows at once.

## Where it lives

- Tokens and all styles: `src/index.css`. It's plain CSS; Tailwind is still installed but unused.
- Copy: `src/data/content.js`.
- Components: `src/components/` (Header, Hero, Intro, Experience, Projects, Footer, Magnet, icons).
- Favicon: `public/favicon.svg`, plus PNG fallbacks. Resume: `public/resume-mradul-sonkar.pdf`.
