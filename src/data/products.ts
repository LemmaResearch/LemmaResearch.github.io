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
      "A controlled cloud computer for agent work: filesystem, shell and persistent state within a configured company boundary. The workspace makes the intended scope visible before work begins.",
    caps: [
      {
        k: 'Three modes',
        v: 'Chat to ask. Cowork to delegate a whole task. Code to build inside a configured sandbox.',
      },
      {
        k: 'Bring your agent',
        v: 'Claude, Codex, OpenClaw, or whatever you negotiate next year. Neutral on intelligence, strict on boundaries.',
      },
      {
        k: 'The boundary',
        v: 'The workspace defines the intended permission boundary. Network, tool and connector settings remain part of that boundary and must be reviewed.',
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
        { k: 'Code', v: 'Build in a sandbox with an explicit network, tool and integration boundary.' },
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
      'A human decides at consequential boundaries. The request states what the agent wants to do, what it touches and which policy applies; the outcome is tied to the reviewer and added to the action record.',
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
        v: 'The decision record is designed for export. Its validation mechanism, threat model and limitations must be documented before any stronger assurance claim is made.',
      },
    ],
    dims: ['Attribution', 'Auditability', 'Answerability'],
    demo: 'approval',
    detail: {
      label: 'The record boundary',
      heading: 'A decision record with a reviewer, policy, outcome and documented validation scope.',
      points: [
        { k: 'Attribution', v: 'The record associates a decision with the reviewer identity and authority used at the time.' },
        { k: 'History', v: 'Changes and corrections remain visible instead of silently replacing the earlier state.' },
        { k: 'Export', v: 'The record can be carried into review workflows with its policy, outcome and evidence references.' },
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
        v: 'Non-obvious claims can carry a source the reader can open, so existing organisational decisions remain inspectable.',
      },
      {
        k: 'Permissioned',
        v: 'The graph is designed to apply the permissions of connected systems. Connector and cache behaviour remain part of the reviewed boundary.',
      },
      {
        k: 'Compounding',
        v: 'Resolved questions can become citable results when their evidence and permission context are retained.',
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
        v: 'The pipeline is designed to assess what a change can reach before it runs and apply a configured human gate to larger-radius changes.',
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
        { k: 'Large radius', v: 'Production-scale reach can require a human gate under the configured release policy.' },
      ],
    },
  },
];

export const productBySlug = (slug: ProductSlug): Product =>
  PRODUCTS.find((p) => p.slug === slug)!;
