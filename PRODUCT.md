# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Engineering hiring is the primary audience: recruiters and engineers screening Mradul Sonkar for software engineering (SDE) roles, now and for future moves after the Paytm offer. They arrive from a resume, LinkedIn or GitHub link, usually on a laptop between other candidates, and their job is to decide quickly whether this person is worth an interview and what to ask about.

## Product Purpose
A single-page personal portfolio for Mradul Sonkar, Computer Science undergraduate at IIT Bombay (CSE '27) and incoming SDE at Paytm. It gathers experience, projects, skills, achievements and contact routes in one place. Success means a technical reviewer leaves knowing what Mradul has built, at what level, and how to reach out or open the resume.

## Positioning
A fresher's portfolio presented as a whole body of work: two internships (Adobe, Tria), systems and ML projects, and a shipped app with real users, side by side. No single project or metaphor carries the identity. The LLM workflow at Adobe is one strong item among several, described in plain words, never dramatized as diagrams of tools and infrastructure (MCP servers, Splunk, New Relic) that the page cannot explain honestly.

## Operating Context
- Reached from the resume PDF, LinkedIn (`linkedin.com/in/mr4du1`) and GitHub (`github.com/mradul-001`).
- Reviewers often cross-check against the resume and GitHub repos, so claims on the page must match them.
- Deployed to GitHub Pages at `https://mradul-001.github.io/myPortfolio/` via `npm run deploy`.

## Capabilities and Constraints
- Stack: React 19, Vite 6, Tailwind CSS 3, lucide-react icons, react-router-dom; deployed with gh-pages under the `/myPortfolio/` base path.
- All page copy lives in `src/data/content.js`; components read from it.
- Sections today: intro/hero, experience, projects, skills, achievements, contact.
- Single scrolling page is the current structure, but not a binding commitment.

## Brand Commitments
- Name: Mradul Sonkar. Title: Software Engineer.
- Exam ranks (JEE, KVPY, NTSE) are **not** shown: decided 2026-12-20 that they don't reflect current work.
- The **downloadable resume** (`src/assets/resume.pdf`) stays prominently linked.
- The typing `whoami` terminal hero is the current look, not a commitment; a redesign may replace it.

## Evidence on Hand
- Experience: Adobe, Product Intern (Engineering), a software role, May–Jul 2026: an LLM **workflow** (not an agent) for crash/ANR root-cause analysis with a **web dashboard**; worked with New Relic NRQL, Splunk, LLM skills, an orchestrator, and some emulator-based crash repro. No Android app work. Tria, **Full-stack** Intern, Dec 2025–Apr 2026 (Next.js dashboards, Node/Express SQL APIs). Logos in `src/assets/logos/`.
- Projects with write-ups: SCLP compiler (Lex/Yacc → MIPS), smPredictor (adaptive LSTM, MAE 11.96 on 10 NSE stocks), NSS App (450+ volunteers, on Play Store), myGit (Git core in Python).
- Mentioned without write-ups: xv6 Kernel, VoxElectra. Do not invent details for these.
- Project screenshots in `src/assets/` (app, comp, fm, mgit, smp, stt, pcheck and variants); some may be stale.
- No testimonials, references, talks or press. Do not fabricate any.

## Product Principles
1. The whole person, not one project: the first screen introduces Mradul and the range of the work; no single project or metaphor becomes the theme.
2. Proof over adjectives: every claim carries a number, a link, or a named employer, course or user base.
3. Built for the 60-second screen: someone in the middle of hiring should get role, standout work and resume without scrolling hunts.
4. One source of truth: copy stays in `content.js` and must match the resume.

## Accessibility & Inclusion
No specific standard set. Existing code respects `prefers-reduced-motion`; keep that, and keep the page usable by keyboard and screen reader.
