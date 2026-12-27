# Design: Parth Khairnar Portfolio

The locked design system (**Abyssal Editorial / Ember Signal**). Derived from Hyperstudio (obsidian restraint, hairline structure), Home / New Form (editorial broadsheet rhythm, serif + grotesk contrast), and Ciridae (deep atmospheric darkness, restrained ember-rust signal).

## System
- Genre: editorial (atmospheric dark posture)
- Shape: Editorial broadsheet / case-study monograph
- Theme: custom (`vibe: "obsidian broadsheet with restrained ember signal"`)
- Axes: `dark/roman-serif/warm` · posture: `restrained`

## Palette Roles
All colors live in `src/styles/tokens.css` as OKLCH tokens.

| Role | Token | Value (OKLCH) | Reference | Purpose |
| --- | --- | --- | --- | --- |
| Abyss | `--color-paper` | `oklch(13.8% 0.008 260)` | `#08090B` | Primary page canvas |
| Carbon | `--color-paper-2` | `oklch(18.5% 0.006 25)` | `#151313` | Subtle elevated surface / alternating band |
| Charcoal | `--color-paper-3` | `oklch(23.8% 0.006 25)` | `#1E1F20` | Interactive surface / inset frame |
| Oxblood | `--color-oxblood` | `oklch(31% 0.072 24)` | `#4A2221` | Deep ember surface wash / active edge |
| Ember rule | `--color-ember-line` | `oklch(42.5% 0.142 29)` | `#892E24` | Hairline emphasis, section markers, signature vertical signal |
| Cold slate | `--color-slate` | `oklch(43% 0.018 195)` | `#465353` | Structural diagram / secondary coordinate accents |
| Primary ink | `--color-ink` | `oklch(93.5% 0.011 72)` | warm off-white | Headings, primary copy, active links |
| Secondary ink | `--color-ink-2` | `oklch(76% 0.01 60)` | muted grey | Descriptions, list bodies |
| Muted ink | `--color-muted` | `oklch(64% 0.01 48)` | slate-warm grey | Dates, metadata, captions (>= 4.5:1 on abyss & carbon) |
| Hairline | `--color-rule` | `oklch(28.5% 0.008 24)` | dark neutral rule | Primary dividers |
| Strong hairline | `--color-rule-strong` | `oklch(36.5% 0.012 24)` | raised rule | Interactive borders, table headers |
| Accent | `--color-accent` | `oklch(65% 0.155 29)` | accessible ember | Links, focus accents, key focal indicators (>= 4.5:1 on all dark surfaces) |
| Accent ink | `--color-accent-ink` | `oklch(13.8% 0.008 260)` | abyss | Text on filled accent controls |
| Focus ring | `--color-focus` | `oklch(66% 0.165 29)` | ember focus | Instant 2px `:focus-visible` outline |

## Typography
- Display: `"Newsreader", Georgia, serif` (optical-size serif, weights 400 and 500, roman only in headings, tight negative tracking on large display)
- Body & UI: `"DM Sans", system-ui, -apple-system, sans-serif` (weights 400 and 500, sentence case everywhere for labels/nav/tags)
- Outlier (technical metadata, code stacks, numeric dates, tabular figures): `"IBM Plex Mono", ui-monospace, monospace` (weight 400, strictly for figures, dates, and technical identifiers)

## Scale & Spacing
- Strict 4px grid using `--space-2xs` (4px) through `--space-4xl` (144px).
- Max container width: `1360px` (`--container`), centered with responsive gutters (`64px` desktop, `24px` tablet, `16px` mobile).
- Prose measure capped at `65ch`.
- Radii: `--radius-card: 2px` (sharp editorial feel), `--radius-control: 4px`, `--radius-pill: 999px` (only where warranted).

## Signature Detail
- **Ember Signal Line**: A single 1px vertical or horizontal ember-rust filament (`--color-ember-line`) paired with one subtle fixed ambient depth bloom in the hero only, echoing the thermal glow rising from darkness in the visual reference without depicting any literal ocean scene.

## Controls
- Primary button: Solid warm off-white (`--color-ink`) with `--color-paper` text, `4px` radius, `44px` height (quiet dark-theme authority).
- Secondary button: Transparent with `1px solid --color-rule-strong`, `--color-ink` text, hover shifts to `--color-paper-3` and `--color-accent` border edge.
- Ghost/link action: Underlined text with `1px` thickness, `0.18em` offset, optional `lucide-react` arrow icon as separate element.

## Motion
- Character: restrained, deliberate.
- Transitions: only `transform`, `opacity`, `color`, `background-color`, `border-color`. Never `transition: all`.
- Easings: `--ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`), durations `120ms` micro, `220ms` short, `420ms` long.
- Reduced motion: full collapse via `@media (prefers-reduced-motion: reduce)`.
- Content visible by default without JavaScript.

## Section Rhythm
1. Persistent single-row header (`56px` height, hairline bottom border on scroll)
2. Hero / Introduction (asymmetric broadsheet split, `1280x800` complete fold, interactive Hairline figure if justified)
3. Featured Case Study: BoloDesk (wide editorial layout, real deployment visuals, architecture flow, video link)
4. Selected Engineering Projects (asymmetric two-row editorial index: UCC Lien Search Engine + Finexus)
5. Engineering Experience: FischerJordan LLC (editorial ledger with date gutter, narrative summary, and technical contributions)
6. Research Monograph: ITU AI for Good (distinct broadsheet treatment with Geneva 2025 citation and adaptive threshold diagram/table)
7. Technical Skills (structured 5-category hairline index, no pill cloud)
8. Achievements & Education (clean two-column ledger)
9. Contact & Footer (direct email, LinkedIn, GitHub, copyright, single quiet footer band)

## Exports
`src/styles/tokens.css` (OKLCH CSS variables + Tailwind v4 `@theme` integration).
