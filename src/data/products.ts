// Single source of truth for the four products. Consumed by:
//   - the homepage §6 layered stack + its synced panel (src/pages/index.astro)
//   - the four product sub-pages (src/pages/lemma*/index.astro)
// Copy is lifted verbatim from the original §6 panels; keep it in sync with
// CLAUDE.md / DESIGN.md when either changes.

export type ProductSlug = 'lemmacomputer' | 'lemmashield' | 'lemmabrain' | 'lemmaforge';
export type DemoKind = 'terminal' | 'approval' | 'graph' | 'pipeline';

export interface Capability {
  k: string;
  v: string; // may contain a single <em> — rendered with set:html
}

export interface Product {
  slug: ProductSlug;
  idx: string; // '01 / 04'
  name: string; // 'LEMMACOMPUTER'
  verb: string; // 'Work' | 'Sign' | 'Cite' | 'Ship'
  line: string; // display line, e.g. 'Where the work is done.'
  body: string;
  caps: Capability[];
  dims: string[];
  demo: DemoKind;
  // Sub-page "earns the click" detail block: a short heading + the substance.
  detail: { label: string; heading: string; points: { k: string; v: string }[] };
}

// base -> top order = Computer, Shield, Brain, Forge  (Work -> Sign -> Cite -> Ship)
export const PRODUCTS: Product[] = [
  {
    slug: 'lemmacomputer',
    idx: '01 / 04',
    name: 'LEMMACOMPUTER',
    verb: 'Work',
    line: 'Where the work is done.',
    body:
      "An isolated cloud computer for every employee's agents. A real machine — filesystem, shell, persistent state — not a container with a chat window on top. Policy is enforced at the machine boundary, so it holds no matter which agent runs inside.",
    caps: [
      {
        k: 'Three modes',
        v: 'Chat to ask. Cowork to delegate a whole task. Code to build in a sandbox that can reach nothing else.',
      },
      {
        k: 'Bring your agent',
        v: 'Claude, Codex, OpenClaw, or whatever you negotiate next year. Neutral on intelligence, strict on boundaries.',
      },
      {
        k: 'The boundary',
        v: 'The workspace <em>is</em> the permission. An agent cannot exceed the machine it runs on, so scope is structural, not advisory.',
      },
    ],
    dims: ['Scope', 'Isolation', 'Cost'],
    demo: 'terminal',
    detail: {
      label: 'The three modes',
      heading: 'One machine, three postures — each with a tighter boundary than the last.',
      points: [
        { k: 'Chat', v: 'Ask a question against the workspace. Read-only; nothing changes.' },
        { k: 'Cowork', v: 'Delegate a whole task. The agent acts, but every boundary that matters is gated.' },
        { k: 'Code', v: 'Build in a sandbox that can reach nothing else — no network, no other systems, no surprises.' },
      ],
    },
  },
  {
    slug: 'lemmashield',
    idx: '02 / 04',
    name: 'LEMMASHIELD',
    verb: 'Sign',
    line: 'The approval and the record.',
    body:
      'A human decides at every boundary that matters — in about thirty seconds, from the phone already in their pocket. The decision is signed against their identity, and the record it produces outlives us.',
    caps: [
      {
        k: 'Approve anywhere',
        v: 'A notification states what the agent wants to do, what it touches, and which policy applies. Approve or reject. Done.',
      },
      {
        k: 'Adaptive gating',
        v: "An action's first occurrence is consequential; its thousandth is routine. Gating everything trains people to rubber-stamp — the failure we design against.",
      },
      {
        k: 'The record',
        v: 'Tamper-evident, append-only, exportable — and verifiable by a third party without our console or our cooperation.',
      },
    ],
    dims: ['Attribution', 'Auditability', 'Answerability'],
    demo: 'approval',
    detail: {
      label: 'Verifiable without us',
      heading: 'The record proves itself to someone who does not trust us — and never has to.',
      points: [
        { k: 'Signed', v: 'Every decision is signed against the human identity that made it. Attribution is cryptographic, not logged.' },
        { k: 'Append-only', v: 'The trail is tamper-evident: a later entry can never quietly rewrite an earlier one.' },
        { k: 'Exportable', v: 'A regulator verifies the chain with the public record alone — no LemmaLabs console, no cooperation from us.' },
      ],
    },
  },
  {
    slug: 'lemmabrain',
    idx: '03 / 04',
    name: 'LEMMABRAIN',
    verb: 'Cite',
    line: 'What the agents already know.',
    body:
      'In mathematics you never re-prove a lemma — you cite it. LemmaBrain is the enterprise knowledge graph your agents cite instead of guessing: decisions, context, relationships, and the reasons behind them.',
    caps: [
      {
        k: 'Grounded output',
        v: 'Every non-obvious claim carries a source the reader can open. Agents stop inventing what the organisation already decided.',
      },
      {
        k: 'Permissioned',
        v: "The graph inherits access from the systems it draws on, so it can never become a path to data someone shouldn't reach.",
      },
      {
        k: 'Compounding',
        v: 'Every resolved question becomes a citable result. The graph gets more valuable the longer it runs.',
      },
    ],
    dims: ['Explainability', 'Provenance'],
    demo: 'graph',
    detail: {
      label: 'A citation, not a guess',
      heading: 'Ask a question, and the answer arrives carrying the decisions it was built from.',
      points: [
        { k: 'Claim', v: 'Bulk writes to crm.customers require the bulk-write-review policy.' },
        { k: 'Cited', v: 'policy/bulk-write-review · decided 2026-03-11 · owner: risk' },
        { k: 'Reason', v: 'A prior incident: an unreviewed batch touched 40k records. The graph remembers why the gate exists.' },
      ],
    },
  },
  {
    slug: 'lemmaforge',
    idx: '04 / 04',
    name: 'LEMMAFORGE',
    verb: 'Ship',
    line: 'How agent-written code ships.',
    body:
      'Code written by a machine should pass through more scrutiny than code written by a hand, not less. LemmaForge is the pipeline built on that assumption — and what it ships arrives carrying its whole history.',
    caps: [
      {
        k: 'Machine authorship',
        v: 'Generated tests, coverage gates, dependency and secret scanning, and diff-size limits sized for agent output.',
      },
      {
        k: 'Blast radius',
        v: 'Every change is scored for what it can reach before it runs. Large radius means a human gate, automatically.',
      },
      {
        k: 'Provenance',
        v: 'For any line in production: which agent wrote it, which checks it passed, who approved the deploy.',
      },
    ],
    dims: ['Correctability', 'Provenance'],
    demo: 'pipeline',
    detail: {
      label: 'The blast-radius gate',
      heading: 'What a change can reach decides how hard it is to ship — automatically.',
      points: [
        { k: 'Scored', v: 'Before it runs, each diff is scored for reach: which systems, which data, how many records.' },
        { k: 'Small radius', v: 'Contained changes ship on green checks alone. Speed where it is safe.' },
        { k: 'Large radius', v: 'Anything that can touch production at scale takes a human gate — no exceptions, no override.' },
      ],
    },
  },
];

export const productBySlug = (slug: ProductSlug): Product =>
  PRODUCTS.find((p) => p.slug === slug)!;
