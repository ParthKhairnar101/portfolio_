# AGENTS.md — Parth Khairnar Portfolio

Persistent engineering and design instructions for this repository.

## Identity & Stack
- Single-page personal engineering portfolio for **Parth Khairnar** (B.Tech CSE, VIT Chennai, July 2026).
- Stack: React 19, TypeScript, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide icons (`lucide-react`).
- Optional interactive figure: `@lucasmarkes/hairline` (`Branches` or `Stack`, at most one instance, restrained intensity).

## Source of Truth
- Design tokens and rules: [DESIGN.md](./DESIGN.md) and `src/styles/tokens.css`.
- Centralized factual content: `src/data/portfolio.ts`.
- Never hardcode literal colors or `font-family` values outside `src/styles/tokens.css`.

## Design & Anti-Slop Rules
- Aesthetic: **Abyssal Editorial / Ember Signal**. Dark neutral surfaces (~90%), restrained ember rust accent, oxblood deep tones, cold slate technical details, hairline dividers instead of stacked cards.
- Fonts (max 3): `Newsreader` (display serif), `DM Sans` (body and UI sans), `IBM Plex Mono` (outlier strictly for technical metadata, code identifiers, and aligned numeric figures).
- Spacing strictly on a 4px grid using `--space-*` tokens.
- No eyebrows above headings.
- No uppercase tracked micro-labels (`text-transform: uppercase` + tracking > `0.03em` at `<= 15px`). Use sentence case for nav, labels, table headers, and tags.
- No middle-dot-joined metadata strings, arrows glued inside button text strings, or decorative pulsing status dots.
- No em dashes (`—`) or en dashes (`–`) in rendered prose; use hyphens, colons, commas, or parentheses.
- No purple-blue gradients, neon green accents, glowing card borders, gradient text, or nested card-in-card layouts.
- No `transition: all`, no animating `width`/`height`/`top`/`left`, instant `:focus-visible` outlines, full `prefers-reduced-motion: reduce` support.
- Content must remain visible with JavaScript disabled (do not hide elements at `opacity: 0` without `.js` scoping).

## Factual Integrity
- All experience, metrics, hackathon selections, research citations, skills, and links must come exclusively from the verified portfolio data in `src/data/portfolio.ts`.
- Do not invent testimonials, customer counts, phone numbers, resume PDFs, hackathon wins, or unimplemented product integrations for BoloDesk (no phone calling, WhatsApp, payments, or calendar claims).
- Keep BoloDesk described accurately as selected for the finale of Scaler x Wispr Flow "India Runs on Voice".
- Keep ITU research cited accurately: *Dynamic Threshold Adjustment for Credit Scoring: An Adaptive Optimization Approach for Subprime Lending*, AI for Good Global Summit 2025 (Geneva), ITU *AI for Good Innovate for Impact*, Finance domain, page 610.

## Verification Workflow
- Type check: `npm run typecheck`
- Production build: `npm run build`
- Hallmark sloplint (when inspecting changes): `node .agents/skills/hallmark/scripts/sloplint.mjs index.html src --genre editorial --render`
