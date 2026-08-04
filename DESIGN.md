# LemmaLabs design system

**Version 6.0 — Accountable AI, mineral build**

This document defines the visual, motion, responsive, and interaction system for the LemmaLabs
website **as shipped**. It supersedes v5.0 in full. v5.0 described a cyan/violet "LemmaTree energy"
direction (signal-light / operational-void dual environment, a nine-Act structure, `--brand-cyan`
family) that was **abandoned**. That neon palette is now explicitly forbidden and guarded against
in [scripts/qa-static.mjs](scripts/qa-static.mjs). Where this document and the running code ever
disagree, the code in `src/` is the source of truth and this document is corrected to match.

The site must achieve three things at once:

1. Own **Accountable AI** as a category — the site is the argument for it, not a feature list.
2. Belong visibly to the LemmaTree family without importing a neon-SaaS look.
3. Make every major visual and micro-animation explain a specific accountability concept —
   attribution, scope, decision, provenance, correction, cost, or record.

## 1. Positioning the design serves

**LemmaLabs is the Accountable AI company.** The category is the headline claim, promoted into the
opening hero as a resolution line:

> Intelligence is compounding. Accountability is not.
> **We change that. Accountable AI.**

The four products (LemmaComputer, LemmaShield, LemmaBrain, LemmaForge) are **proof of the
movement**, not the pitch. The design leads with the category and treats the products as the
mechanism that substantiates it. "Accountable AI" is the *what*; the accountability trace
(Work → Sign → Cite → Ship) is the *how*.

Truthfulness rule (unchanged, from AGENTS.md): `verifiable` / `independently verifiable` require
SEC-002 approval. Until then use `inspectable` / `externally verifiable`. Owning the "Accountable
AI" category is positioning, not a new factual claim — no fabricated metrics or "live" activity.

## 2. Design thesis

**Narrative is the interface, and nothing moves except in response to scroll.**

The visitor should feel an agent action become accountable as the page advances. The page is a
single scroll-driven argument: a paradox, the pressure it creates, the resolution (`We can.`), the
five-dimension system, the four products as a layered stack, a completed record, and a close.

The one rule that governs all motion: **nothing animates on a timer or on load; motion is a
response to scroll or to direct interaction (hover, click, theme toggle).** No screensaver drift,
no autoplay theatre, no marquee pretending to be live.

## 3. Palette — mineral (source: [src/styles/tokens.css](src/styles/tokens.css))

The palette is mineral, not neon. Near-black void and warm paper, with three earthy accents used
**as semantic state colours only** — never as decoration.

### Light (`:root`)

```css
--ink: #15181a;        /* primary text */
--graphite: #5c6462;   /* --text-2 muted text */
--rule: #d6dad6;       /* --hairline dividers */
--chalk: #f3f5f2;      /* --canvas page background */
--paper: #fff;         /* surface */
--verdigris: #1e6b57;  /* state: approved / active */
--amber: #b8862b;      /* state: pending / held */
--oxide: #9e382b;      /* state: denied / failed */
--void: #08090a;       /* dark-section background */
--void-2: #6e7674;     /* muted-on-void */
--void-rule: #1b1f21;  /* hairline-on-void */
--v-bright: #3da588;   /* verdigris on dark; the one accent word/square */
--e: cubic-bezier(0.16, 1, 0.3, 1);
```

Semantic aliases: `--canvas`, `--text` (= `--ink`), `--text-2` (= `--graphite`), `--hairline`.

### Dark (`[data-theme='dark']`)

```css
--canvas: #0d0f10;
--paper: #16191b;
--text: #e9ece8;
--text-2: #8a9290;
--hairline: #262b2c;
--verdigris: #3da588;
--amber: #d8a441;
--oxide: #c4584a;
```

The theme toggle (`#tgl`) flips `data-theme` on `<html>`; every colour is a token, so light/dark
is automatic. The verdigris resolution word, the `.qed` accent squares, and all state colours
remain legible in both themes.

### Semantic state discipline

- **Verdigris / `--v-bright`** — approved, active, verified-in-illustration. **One green element
  per visual**: a stroke, a fill, or the `.qed` square. Never a glow wash or a blur.
- **Amber** — requested, held, pending.
- **Oxide** — denied, failed, blocked.
- Every state colour is accompanied by a word or symbol; colour alone never carries meaning.

### Forbidden (guarded by QA)

The following superseded neon tokens must never reappear in built CSS; the palette guard fails the
build if they do:

```text
brand-cyan   brand-violet   brand-aqua   brand-blue   4de2d0
```

Also retired from the vocabulary: "signal light", "operational void" as a dual-environment system,
and the nine-Act cyan/violet choreography. Dark sections use `--void`; light sections use
`--canvas`. That is the whole environment model.

## 4. Typography (source: [src/styles/global.css](src/styles/global.css))

| Role | Font | Use |
| --- | --- | --- |
| Narrative display | Newsreader (`.serif`, weight 300) | Paradox, resolution line, wall question, section theses, close |
| Product / interface | System sans stack | Navigation, body, product copy, controls, capability rows |
| Machine record | JetBrains Mono (`.mono`) | IDs, scope, policy, cost, timestamps, hashes, section labels |

Scale (clamped):

```css
.t-hero { font-size: clamp(42px, 8.6vw, 124px); }  /* close headline */
.t-xl   { font-size: clamp(36px, 6.6vw, 92px); }   /* hero paradox H1 */
.t-l    { font-size: clamp(29px, 4.4vw, 60px); }   /* section theses */
.t-m    { font-size: clamp(21px, 2.7vw, 36px); }
.h-resolve { font-size: clamp(24px, 3.4vw, 46px); }/* hero resolution line */
```

Rules:

- The serif is reserved for narrative moments (paradox, resolution, wall, theses, close). Product
  names, navigation, capabilities, and CTAs use sans.
- Mono is machine-produced or machine-verifiable information only, never atmosphere.
- The hero resolution line (`.h-resolve`) is subordinate in size to the paradox but carries the
  verdigris accent (`.h-aa`) so it reads as the answer. It lives **inside the single `<h1>`** as
  `<br>` + spans — there is exactly one `<h1>` per page.

## 5. Layout and rhythm

- Content is centred in a `.wrap`; dark sections carry `.void`, full-height sections `.panel`.
- One-pixel `--hairline` / `--void-rule` rules and background steps separate content. Avoid
  floating card shadows.
- The page alternates pressure and calm: theatrical sections (the wall, the product stack, the
  Foundry) are surrounded by quieter reading sections.
- Structural radii stay tight (0–2px structural; product/UI chips a little softer).

## 6. Branding

- **Wordmark:** `LEMMALABS` + a `.qed` square, in the nav (`.mark`), as a large hero lockup
  (`.mark-big.hero-mark` leading `#s1`), and in the footer.
- **Nav legibility:** the nav uses `mix-blend-mode: difference` before scroll; once scrolled
  (`.nav.on`) it drops the blend for a frosted `--canvas` bar with a hairline, so `LEMMALABS`
  stays legible on every section in **both** themes. (This fixed the mark vanishing on light
  sections.)
- **Hero resolution line:** `We change that. Accountable AI.` — the category claim, on the first
  screen. See §4.

## 7. Page structure (as shipped — 10 sections)

| ID | Section | Environment |
| --- | --- | --- |
| `#s1` | Divergence — paradox H1 + resolution line + accountability-gap chart | Light |
| `#s2` | The wall — six pressure questions → `We can.` resolution | Void |
| `#s3` | Company reveal | Void |
| `#s5` | Accountability — the five dimensions (Identity · Scope · Action · Decision · Record) | — |
| `#s6` | **The product stack** (layered "cake") | — |
| `#s7` | The Accountability Foundry | Void |
| `#s9` | Commitments | Light |
| `#close` | Close — "Trust that scales as fast as intelligence." + CTA | Void |

(Plus nav, hash strip / evidence trail, and footer. Section IDs `#top, #s1, #s5, #s6, #s7, #s9,
#close` are asserted by QA.)

### 7.1 The product stack (`#s6`)

The signature interaction. Four products as physically stacked isometric layers, base to top:

```text
LemmaComputer (Work) → LemmaShield (Sign) → LemmaBrain (Cite) → LemmaForge (Ship)
```

- **Construction:** hand-built CSS 3D (`perspective` + `rotateX/rotateZ` slabs), no image/video.
  Each layer is an `<a>` to its sub-page — a real, keyboard-focusable click target.
- **Control:** scroll-pinned auto-advance (`position: sticky` stage; one `ScrollTrigger` maps
  scroll progress → active index). The active layer lifts + gains a single verdigris drop-shadow;
  the others dim. Hover selects a layer; clicking the active layer navigates to its sub-page.
- **Synced panel:** a JSON island (`#stackData`) feeds the panel, which crossfades idx / name /
  line / body / capability rows / dimension tags / CTA and shows that product's live demo.
- **Mobile (≤900px):** no pin, no 3D — a vertical tappable card list, one demo per card.

### 7.2 Product sub-pages (`/lemmacomputer/`, `/lemmashield/`, `/lemmabrain/`, `/lemmaforge/`)

Each is a **focused one-screen** page driven by [src/data/products.ts](src/data/products.ts):
hero (idx · verb, name, serif line, body, dimension tags, signature demo) → capability rows → a
product-specific detail block that earns the click → CTA (Request a workspace + ← All products).
Exactly one `<h1>` each. Copy lives in one data module so the stack, panel, and sub-pages never
drift.

## 8. Product micro-demos (source: [src/components/demos/](src/components/demos/))

Each demo takes an optional `idSuffix` prop so the same markup animates on the home panel, the
mobile card, and the sub-page without duplicate IDs. `motion.ts` wires them by class
(`.js-term`, `.js-cardvis`, `.js-graph`, `.js-pipe`), container-scoped.

- **LemmaComputer — TerminalDemo:** work reaches a scope boundary and holds. The one continuous
  element is a blinking verdigris block **caret** on the last line.
- **LemmaShield — ApprovalDemo:** requested → policy → pending → approved, adding signer + policy +
  timestamp. Green appears only at approval.
- **LemmaBrain — GraphDemo:** source and decision nodes precede the claim; edges stay visible. One
  continuous element is a **travelling verdigris pulse** along the active edge (`strokeDashoffset`).
- **LemmaForge — PipelineDemo:** prompt → diff → tests → scan → blast radius → human gate →
  release; a failed check branches to a repair and rejoins. Amber marks the gate; green only at
  release. The active stage gives one soft pulse.

## 9. Micro-interaction language

Motion is allowed only when it reveals state or causality. Every animation must answer: **what
accountability concept becomes clearer because this moves?** If there is no answer, remove it.

Allowed: a scope bracket closing; an action meeting a gate and holding; a policy name resolving
from an ID; a signer appearing after approval; a citation line connecting a claim to its source; a
failed path branching into a correction; a record square filling; the nav gaining its frosted bar
after scroll.

Rejected: random particles or positions; infinite floating text; generic shimmer/bob/lift on every
element; a marquee pretending to be live activity; random timestamps/IDs/costs; scroll-velocity
blur or parallax with no accountable-AI meaning; a global reveal applied to every block.

## 10. Motion timing and implementation

| Type | Timing | Use |
| --- | --- | --- |
| Hover / focus / state | ~0.2s, `power2.inOut` | Borders, nodes, controls, layer select |
| Reveal | 350–550ms, `--e` easing, ≤16px translation | `[data-r]` narrative entrances |
| Continuous polish loop | linear, low amplitude | Caret, graph pulse, pipeline pulse only |
| Scroll scrub | bounded | Stack auto-advance, gap chart, dimension progress |

Implementation rules:

- Build the complete final state in semantic HTML/SVG first; JS adds temporary initial states only
  when `prefers-reduced-motion: no-preference`.
- With JS disabled, the complete state remains visible.
- GSAP + ScrollTrigger load from the cdnjs CDN and are **excluded** from the JS budget (read off
  `window`). No other animation dependency.
- Continuous loops are gated `!RM && !MOB` and are limited to one moving element per demo.
- State data is explicit and deterministic; timers render a known illustrative sequence and never
  invent events.

## 11. Reduced motion

For `prefers-reduced-motion: reduce` the page renders **static and complete**:

- All `[data-r]` elements at opacity 1; all SVG paths drawn; all counters at final values.
- The stack flattens (no 3D transform, no pin) with all four layers visible and legible; the caret
  and continuous loops are disabled.
- No transforms, pulses, smooth scrolling, parallax, drawing, or auto-replay.
- Never remove a question, scope boundary, signer, source, cost, correction, or record label.

## 12. Responsive

- **Desktop (≥901px):** the layered stack, sticky sequences, side-by-side compositions.
- **Mobile (≤900px):** no pinning or 3D. The stack becomes a vertical tappable card list; the wall
  questions become a vertical typographic sequence; horizontal paths become vertical. Simplify node
  count, not meaning. Interactive targets ≥44×44px; the document must not overflow at 320px.

## 13. Accessibility

- WCAG 2.2 AA floor. One `<h1>` per page, ordered headings, landmarks, skip link, visible focus.
- Body contrast ≥4.5:1; large text and meaningful boundaries ≥3:1.
- Informative diagrams carry text equivalents or `role="img"` descriptions; decorative duplicates
  are `aria-hidden`.
- Keyboard users can operate the stack layers, demos, theme toggle, and navigation.
- No product copy or CTA is hidden behind motion.

## 14. Performance

- Opening headline and core CSS render without animation JS.
- Inline SVG and real DOM interfaces, not autoplay video or a raster hero.
- **Client JS budget: < 60 KB gzip** (GSAP/ScrollTrigger CDN excluded). Current build is well
  under (~6.6 KB). QA fails the build if the budget is exceeded.
- Fonts load with `display=swap` and only required weights.

## 15. Acceptance criteria

Reject the design or implementation if it:

- Reads as a generic dark SaaS template, or reintroduces the neon `brand-*` palette.
- Loses the paradox → pressure → resolution → proof narrative, or buries the "Accountable AI"
  category.
- Uses graphics that cannot be mapped to attribution, scope, decision, provenance, cost,
  correction, or record.
- Restores fabricated metrics or random "live" activity.
- Animates on a timer / on load rather than in response to scroll or interaction.
- Becomes incomplete without JavaScript or motion.
- Hides products or navigation on mobile, or breaks the single-`h1` rule.
- Could not plausibly belong to the LemmaTree family.
