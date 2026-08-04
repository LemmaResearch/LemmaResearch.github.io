# LemmaLabs website working agreement

This repository contains the LemmaLabs marketing site. LemmaLabs is a LemmaTree company and **the Accountable AI company** — "Accountable AI" is the category the site defines and leads. The site must feel visibly related to LemmaTree while making that claim, substantiated by the mechanism: infrastructure that makes agent activity attributable, bounded, reviewable, and inspectable. The four products (LemmaComputer, LemmaShield, LemmaBrain, LemmaForge) are the proof of the movement, not the pitch.

`Verifiable` and `independently verifiable` require SEC-002 approval. Use `inspectable` until then.

## Authority

Use this order when instructions conflict:

1. The current user request.
2. This file.
3. `NARRATIVE.md` for positioning, page sequence, and approved copy.
4. `DESIGN.md` for visual, interaction, responsive, and accessibility rules.
5. Existing implementation patterns.

Do not preserve an existing implementation merely because it already works. Preserve it only when it supports the governing documents.

## Required workflow

1. Read `AGENTS.md`, `NARRATIVE.md`, and `DESIGN.md` before changing the site.
2. Identify whether a change affects narrative, design, architecture, or more than one.
3. Update the governing document before implementing a material new direction.
4. Implement in reusable source components. Never make `dist/` the source of truth.
5. Verify desktop and mobile rendering, keyboard use, reduced motion, console output, and the production build.
6. Report any unresolved unsupported claim, missing destination, or accessibility failure.

## Architecture

- Author the site as an Astro static site with TypeScript where scripting is required.
- Keep content in data modules or content files when it is repeated or structurally meaningful.
- Keep design tokens in `src/styles/tokens.css`.
- Keep global layout and typography in `src/styles/global.css`.
- Keep component styles colocated when they are truly component-specific.
- Keep animation orchestration in small modules under `src/scripts/`; do not embed a monolithic script in a page.
- Use progressive enhancement. Core content and navigation must work before JavaScript runs.
- The deployable output may be static HTML, CSS, and JavaScript. The authoring source must not be one handwritten HTML file.
- Avoid adding a client framework unless an interaction genuinely requires persistent client state.

## Brand non-negotiables

- LemmaLabs must be recognisable as part of LemmaTree without copying the parent homepage.
- The primary system graphic is the accountability trace: Identity → Scope → Action → Decision → Record. Context, policy, correction, cost, model, and provenance are evidence attached to those five nodes, not additional primary stages. Do not use a literal tree as the explanation of accountable AI.
- Use both designed environments from `DESIGN.md`: the light `Signal` canvas for argument and evidence, and the dark `Operational void` for risk, questions, and machine activity.
- White, ink, deep black/navy, cyan, blue, and violet form the brand layer. Cyan and violet should visibly connect LemmaLabs to LemmaTree without becoming a decorative neon wash.
- Brand cyan and violet are not approval states. Approved, pending, and denied use separate semantic tokens.
- Use the narrative serif only for statements that advance the argument. Use the geometric sans-serif for interface and explanatory copy. Mono is reserved for machine records, identifiers, policy names, and compact labels.
- Do not use generic “AI particle” effects, brains, robots, floating orbs, random constellations, faux-financial styling, or mathematical wallpaper. A glyph, line, node, timestamp, or graph must map to a specific accountability concept.
- Do not generate visual positions randomly at runtime. Brand compositions must be deterministic and reviewable.

## Narrative and claims

- Follow the section sequence and copy status in `NARRATIVE.md`.
- Preserve the dramatic sequence: divergence, pressure, release, definition, system proof, inspectable record, self-accountability, close. Do not flatten it into a generic hero followed by a feature-card grid.
- The opening may be conceptual, but it must resolve quickly into operational accountability and evidence.
- Explain the four products as one accountability system, not four unrelated pitches.
- Never invent customers, partners, usage figures, operational metrics, security certifications, endorsements, or product availability.
- A number may appear as a factual company claim only when its source is recorded next to the content definition or provided by the user.
- Clearly label simulated records and interface demonstrations as illustrative.
- Do not use crypto framing. Avoid `blockchain`, `token` in the crypto sense, `wallet`, `trustless`, and `decentralized` in customer-facing copy.
- Avoid inflated AI language such as `revolutionary`, `unleash`, `supercharge`, `10x`, and `the future of work`.

## Interaction and motion

- Motion explains the accountability trace, provenance, a policy or human decision, a correction path, cost visibility, or a product state transition. It is never ambient decoration.
- Default motion is driven by direct interaction, viewport entry, or bounded scroll progress.
- Microanimations are encouraged when they make accountable AI legible: scope boundaries, approval handoffs, held actions, provenance links, failed and repaired steps, or record creation.
- No infinite animation loops except a subtle pending-state indicator when it conveys a real pending state.
- State changes must be deterministic and must end in an inspectable final state. Do not use runtime randomness, fake live activity, or arbitrary timers.
- Do not hide essential content behind animation.
- Every sequence must render a complete semantic fallback without JavaScript.
- `prefers-reduced-motion: reduce` must disable transforms, drawing, parallax, smooth scrolling, and animated state sequences while leaving every section complete and readable.
- A bounded sticky question field and a sticky evidence pane are allowed when they serve the narrative. Avoid pinned sections longer than 200vh, scroll-jacking, and horizontal document scrolling for the product narrative.

## Accessibility and resilience

- Target WCAG 2.2 AA.
- Provide a skip link, semantic landmarks, one `h1`, ordered heading levels, descriptive links, and visible focus indicators.
- Minimum interactive target: 44 by 44 CSS pixels.
- Body text contrast must be at least 4.5:1; large text and meaningful boundaries at least 3:1.
- Do not encode meaning through colour alone.
- Decorative SVGs must be hidden from assistive technology. Informative diagrams need a text equivalent.
- The site must remain understandable with JavaScript disabled, webfonts unavailable, or animation disabled.
- Mobile layouts must not create horizontal document overflow at 320px or wider.

## Quality gates

Before considering a change complete:

- `npm run build` succeeds.
- The browser console has no warnings or errors caused by the site.
- All internal links resolve to unique IDs and all primary CTAs have intentional destinations.
- Desktop is checked at 1440×900.
- Mobile is checked at 375×812 and 320×568.
- Reduced motion is checked.
- Keyboard traversal reaches every interactive element in a sensible order.
- There are no unsupported factual claims.
- Lighthouse-oriented budgets are respected: no layout-shifting hero dependency, minimal client JavaScript, and no uncompressed decorative media required for first paint.

## Repository hygiene

- Keep the previous Claude prototype only as a clearly named reference; do not import production code from it blindly.
- Treat the current first-pass Astro redesign as superseded design evidence, not as the visual or narrative source of truth. Reuse its architecture only where it supports the current governing documents.
- Do not commit secrets, analytics identifiers, personal contact details, or unlicensed brand assets.
- Do not modify unrelated user work.
- Prefer small, reviewable components and explicit data over clever abstractions.
