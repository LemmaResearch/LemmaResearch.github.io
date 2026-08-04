# LemmaLabs visual QA record

This file records repeatable comparison and release checks for the modular Astro site against the immutable Claude prototype.

## Comparator

- Source: `/Users/ttwj/Downloads/files/lemmalabs.html`
- SHA-256: `70f40c832eba78bd6775abd5f00fa71d28b35770ec045769860ff7591bbb1388`
- Browser comparison viewport: 1280 × 720 in the Codex in-app browser
- Required release viewports: 1440 × 900, 375 × 812, and 320 × 568

## Baseline — commit `d4259e7`

The baseline Astro build passed `npm run verify` with zero Astro diagnostics and a successful static production build.

| Dimension | Raw Claude prototype | Astro baseline | Finding |
| --- | ---: | ---: | --- |
| Narrative tension and payoff | 8.8 | 7.6 | The raw page stages doubt with more atmosphere; the baseline resolves the argument more clearly. |
| Accountable-AI specificity | 4.2 | 8.5 | The raw page asks strong questions but relies on ambient machine theatre; the baseline maps visuals to scope, policy, correction, and record. |
| LemmaTree relationship | 4.5 | 6.8 | Neither fully expresses the parent visual lineage; the baseline uses the right palette but lacks a signature motion object. |
| Visual distinction and craft | 8.2 | 6.7 | The raw page has stronger pacing and microanimation density; the baseline can feel like a technical document. |
| Product coherence | 5.0 | 8.0 | The baseline keeps one refund-limit task across all four products but its evidence pane does not visibly accumulate. |
| Institutional trust | 2.5 | 8.4 | The baseline labels simulations and draft claims; the raw page includes unsupported metrics and faux-live activity. |
| Accessibility and resilience | 3.5 | 8.5 | The baseline is semantic, responsive, reduced-motion aware, and complete without JavaScript. |
| Performance and maintainability | 2.0 | 8.8 | The raw single file is monolithic; the baseline is static-first and componentised. |

Weighted baseline score using the project scorecard: **7.7 / 10**.

## Enhancement target

The new site must retain the baseline's truthfulness, component architecture, and resilient fallbacks while meeting or exceeding the raw prototype's tension and craft. The recurring decision aperture must make one fictional action visibly acquire identity, scope, context, decision, correction, and record.

Minimum release score: **8.5 / 10**, with no unsupported claim, misleading simulation, inaccessible interaction, or horizontal overflow.

## Proof in Motion release candidate

| Dimension | Raw Claude prototype | Release candidate | Finding |
| --- | ---: | ---: | --- |
| Narrative tension and payoff | 8.8 | 8.8 | The unresolved action now creates pressure before `We can.` resolves under explicit conditions. |
| Accountable-AI specificity | 4.2 | 9.4 | Every major dark-scene visual maps to identity, scope, context, policy, human decision, correction, or record. |
| LemmaTree relationship | 4.5 | 8.0 | The mineral palette and the accountability trace form a recognisable signature without using a literal tree. |
| Visual distinction and craft | 8.2 | 8.5 | The new page matches the raw prototype's scale and microanimation energy while keeping its calm evidence acts. |
| Product coherence | 5.0 | 9.2 | One task and one evidence object visibly move through Work → Cite → Decide → Ship. |
| Institutional trust | 2.5 | 9.2 | Simulations, drafts, limitations, blocked wording, and build status are explicit. |
| Accessibility and resilience | 3.5 | 9.0 | Desktop, vertical mobile proof, reduced motion, no-JavaScript content, and keyboard order pass. |
| Performance and maintainability | 2.0 | 9.3 | Modular Astro source, one canonical task, automated static QA, and less than 1 KB gzip of client JavaScript. |

Weighted release-candidate score: **8.9 / 10**.

The raw prototype remains marginally more atmospheric in its first dark question frame. The release candidate is materially stronger as a product site because the spectacle has accountable-AI meaning and the evidence is honest, coherent, accessible, and maintainable.

## Release QA evidence

- `npm run verify`: Astro diagnostics, static production build, narrative/anchor/claim assertions, and client-JavaScript budget pass.
- Production browser: one `h1`, no duplicate IDs, no missing internal targets, and no console warnings or errors.
- Exact layout: 1440 × 900, 375 × 812, 320 × 568, and a 640 px 200%-zoom equivalent have no document overflow.
- Responsive proof: horizontal decision aperture becomes a vertical Identity → Scope → Action → Decision → Record sequence below 42 rem.
- Reduced motion: the motion runtime does not activate; complete proof and record states remain visible.
- JavaScript disabled at 375 × 812: all six questions, all four products, and the illustrative record remain present; no overflow.
- Keyboard: focus order begins with Skip to content, wordmark, primary navigation, workspace request, and Follow the trace.
- Client JavaScript: 723 gzip bytes in the verified production build before the final documentation-only update.
- Unsupported metrics from the Claude prototype are absent.

## Current release checks — Accountable AI + mineral build

The shipped mineral build (v6.0 design) is checked with `npm run build` + `node
scripts/qa-static.mjs`. The static QA asserts:

- **6 pages** build: `/`, `/request-workspace`, and the four product sub-pages
  (`/lemmacomputer`, `/lemmashield`, `/lemmabrain`, `/lemmaforge`).
- **One `<h1>` per page** — including the home hero, whose resolution line (`We change that.
  Accountable AI.`) lives *inside* the single `<h1>` as `<br>` + spans.
- **No duplicate IDs**, all required section anchors present (`top, s1, s5, s6, s7, s9, close`),
  and every in-page `href="#…"` resolves. No placeholder `href="#"`.
- **Locked copy** present verbatim — the paradox, the owned category (**`We change that.` +
  `Accountable AI.`**), the brand line, `We can.`, the four product names, the evidence-strip
  labels, and `Request a workspace`.
- **Prohibited copy absent** — including `REC-DEMO-0417`, the superseded
  `Illustrative accountability record` framing, and crypto vocabulary.
- **Mineral-palette guard** — no `brand-cyan | brand-violet | brand-aqua | brand-blue | 4de2d0`
  token may reach any built CSS file (the retired v5.0 neon palette).
- **JS budget** — inline + local client JavaScript under **60 KB gzip** (GSAP + ScrollTrigger load
  from the cdnjs CDN and are excluded). Current build is well under.

Manual release viewports remain 1440 × 900, 375 × 812, and 320 × 568, plus a reduced-motion pass
(hero and every section render complete, resolution line at opacity 1) and a light/dark theme pass
(verdigris resolution word + `.qed` squares legible in both).

## Open launch dependencies

- Replace `/request-workspace/` with an approved contact or scheduling destination.
- Approve public LemmaTree endorsement wording and lock-up.
- Evidence-verify or remove `PROD-001`–`PROD-004` before public deployment.
- Keep `SEC-001` and `SEC-002` blocked until their mechanisms and limitations are documented.

## Iteration log

| Milestone | Build | Desktop browser | Mobile | Reduced motion | Raw comparison | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline | Pass | Pass | Prior pass | Prior pass | Captured | 7.7 / 10 |
| System primitives | Pass | Pass | Vertical equivalent | Static completion | Captured | Proceeded to integration |
| Narrative integration | Pass | Pass | 375 / 320 pass | Pass | Matched question and product beats | 8.9 / 10 |
| Production release candidate | Pass | Empty console | No overflow | Pass | Captured | Private owner review ready |
