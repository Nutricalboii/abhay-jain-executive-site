<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Abhay Jain executive site

## Project
Next.js App Router, React, TypeScript, and plain CSS. Repository: `Nutricalboii/abhay-jain-vercel`, branch `main`. Canonical domain: `https://abhayjain.net`. No backend or forms. The multi-page architecture is intentional; do not change DNS or production settings.

## Working rules
- Make the smallest change that satisfies the task.
- Never invent facts, dates, metrics, emails, or quotes. Copy lives in `app/source-data.ts`; do not reword it without explicit instruction.
- Before finishing, run `npm run lint` and `npm run build`; take screenshots at 1440, 768, 390, and 320px. Fix overlap, clipping, tiny text, and horizontal scrolling.
- Use the frontend-design skill for aesthetic decisions, within these project constraints.

## Design tokens
Use a three-color identity: cool porcelain `#F4F6F8` and deep navy `#172435` as the base pair, with signal amber `#A45F12` as the restrained accent. Supporting neutrals: surface `#FFFFFF`, secondary text `#4B5868`, border `#D9E0E6`. Use the lighter amber `#E9B44C` only for accents over navy. Buttons use navy with white text; hover may use amber with white text. Reserve amber for links, focus rings, small rules, and primary-action hover.

## Typography
Use IBM Plex Sans via `next/font`, with a system sans fallback; one family only. H1: `clamp(2.25rem, 5vw, 3.5rem)` at weight 600. H2: `clamp(1.5rem, 2.5vw, 2rem)` at weight 600. Body: 1rem–1.0625rem with 1.65 line-height. No text smaller than 0.9375rem. Keep line length to 65–70ch. No serif slogans or italic words; the H1 is plain “Abhay Jain”.

## Layout
Use a 12-column grid, max width 1120px, section spacing `clamp(3.5rem, 8vw, 6rem)`, 1px dividers, radius at most 6px, and no shadows unless very light. Experience is a timeline/list with Renesas most prominent; internships are grouped under “During Stanford”. Logos use identical neutral boxes with preserved aspect ratios, and employer names always appear as text.

## Icons and motion
- Use `lucide-react` `ExternalLink` for external-link indicators only; no arrow on internal links.
- Hover transitions are CSS-only, 150–200ms.
- Section reveal may use Motion with opacity 0→1, y 12→0, 0.4s ease-out, once, amount 0.2, with 0.06s stagger. Do not add it if it causes complexity; CSS scroll-driven reveals are also acceptable.
- Hero: one fade-in on load of about 0.5s, with no sequence.
- Experience timeline accent rule may grow on scroll with CSS `animation-timeline: view()` and a static fallback.
- Native View Transitions are optional and should be skipped if they cause bugs.
- All motion must be disabled for `prefers-reduced-motion: reduce`.

## Forbidden
Gradients, glow, glass, blobs, particles, cursor effects, 3D, video, stock or AI imagery, pills, badges, icon confetti, eyebrow labels, “scroll to explore”, decorative numbering, ghost or pale text, hidden copy, duplicate CTAs, repeated bio, blog/newsletter/popups, and invented email.

## Routes and navigation
- Routes: `/`, `/about-me`, `/focus`, `/experience`, `/work`, and `/contact-me`. Preserve permanent redirects `/about` → `/about-me` and `/ideas-frameworks` → `/work`; keep `sitemap.xml` and `robots.txt` current.
- Navigation: Home · About · Work · Focus · Experience · Contact. Each item links to its own page. Keep all six visible on phones with tap targets ≥44px and no overlap at 320px.

## Accessibility and SEO
Keep the skip link, visible focus, one H1 per page, meaningful alt text, external links with `target="_blank"` and `rel="noopener noreferrer"`, and no empty `href="#"`. Preserve metadata, Open Graph, Twitter card, and canonical `https://abhayjain.net`.

## Known bugs
1. Make the homepage H1 plain “Abhay Jain”; remove italic styling from “Jain”.
2. Remove the duplicate Stanford-period display in the “During Stanford” experience entry.
3. Renesas must have visible “Renesas Electronics” text; its logo should be smaller than the company name.
4. Keep the “Experience” navigation item linked to the dedicated `/experience` page.
5. Remove the arrow from the internal Contact link.
6. Size the Kalam photo for its actual display width; keep it clearly placed in the Contact section.

## Confirmation required
Do not silently change the current title/scope, employment dates (use only “Current / By 2022 / Before 2017”), or Stanford capstone title (“VC Investable Trends” vs “VC Investment Trends”).
