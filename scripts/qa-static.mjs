import { readFile, readdir, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const indexPath = path.join(distRoot, 'index.html');
const html = await readFile(indexPath, 'utf8');
const visibleText = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<')
  .replace(/&rarr;/g, '→')
  .replace(/\s+/g, ' ')
  .trim();

const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};

const count = (pattern) => [...html.matchAll(pattern)].length;
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

assert(count(/<h1(?:\s|>)/g) === 1, 'The homepage must contain exactly one h1.');
assert(duplicateIds.length === 0, `Duplicate IDs found: ${[...new Set(duplicateIds)].join(', ')}`);

// Canonical section anchors (Claude's brief): nav links resolve to accountability
// (#s5), platform (#s6), foundry (#s7); the page top is #top.
const requiredIds = ['top', 's1', 's5', 's6', 's7', 's9', 'close'];
for (const id of requiredIds) assert(ids.includes(id), `Missing required section ID: ${id}`);

// In-page hash links must resolve to a real element id. Cross-page links (e.g.
// the request-workspace CTA) and the bare "#" placeholder are handled separately.
const internalTargets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
for (const target of internalTargets) assert(ids.includes(target), `Internal link does not resolve: #${target}`);

// Locked copy — verbatim from CLAUDE.md / lemmalabs.html. These strings are the
// contract; if a rewrite drops or alters them the build fails.
const requiredCopy = [
  'Intelligence is compounding.',
  'Accountability is not.',
  // Accountable AI positioning — the owned category, promoted into the hero.
  'We change that.',
  'Accountable AI.',
  'Agents do the lemmas.',
  'You keep the theorem.',
  'We can.',
  "They're limited by accountability.",
  'The Accountability Foundry',
  'Trust that scales',
  'as fast as intelligence.',
  // Products
  'LEMMACOMPUTER',
  'LEMMASHIELD',
  'LEMMABRAIN',
  'LEMMAFORGE',
  // Restored evidence stats (data-count values render at 0 pre-JS, so assert
  // against the labels and the ghost note instead).
  'Actions signed',
  'Identities issued',
  'Externally verifiable',
  'That strip has been running since you arrived.',
  'Request a workspace',
];

for (const text of requiredCopy) assert(visibleText.includes(text), `Required locked copy is missing: ${text}`);

// Prohibited: crypto vocabulary and the superseded Codex "illustrative" framing.
// (Not "token"/"crypto" as bare words — the wall legitimately asks about LLM
// token spend; only the blockchain/ledger sense is off-brief.)
const prohibited = [
  'REC-DEMO-0417',
  'Illustrative accountability record',
  'blockchain',
  'cryptocurrency',
];
for (const term of prohibited) assert(!visibleText.includes(term), `Prohibited copy present: ${term}`);

assert(!html.includes('href="#"'), 'Placeholder href="#" found in the production output.');

// Product sub-pages — each is a focused one-screen page. Assert it was built,
// carries its own name + line, has exactly one <h1>, and its in-page hash links
// resolve. The homepage stack links (/lemma*/#... none today) and back-links to
// /#s6 are cross-page and validated by the sub-page existing.
const products = [
  { slug: 'lemmacomputer', name: 'LEMMACOMPUTER', line: 'Where the work is done.' },
  { slug: 'lemmashield', name: 'LEMMASHIELD', line: 'The approval and the record.' },
  { slug: 'lemmabrain', name: 'LEMMABRAIN', line: 'What the agents already know.' },
  { slug: 'lemmaforge', name: 'LEMMAFORGE', line: 'How agent-written code ships.' },
];
for (const product of products) {
  const pagePath = path.join(distRoot, product.slug, 'index.html');
  let pageHtml = '';
  try {
    pageHtml = await readFile(pagePath, 'utf8');
  } catch {
    assert(false, `Product sub-page was not built: ${product.slug}/index.html`);
    continue;
  }
  const pageText = pageHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
  const pageH1 = [...pageHtml.matchAll(/<h1(?:\s|>)/g)].length;
  assert(pageH1 === 1, `${product.slug} must contain exactly one h1 (found ${pageH1}).`);
  assert(pageText.includes(product.name), `${product.slug} is missing its product name: ${product.name}`);
  assert(pageText.includes(product.line), `${product.slug} is missing its product line: ${product.line}`);
  assert(pageText.includes('Request a workspace'), `${product.slug} is missing the workspace CTA.`);
  assert(!pageHtml.includes('href="#"'), `Placeholder href="#" found in ${product.slug}.`);
  const pageIds = [...pageHtml.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const pageDup = pageIds.filter((id, i) => pageIds.indexOf(id) !== i);
  assert(pageDup.length === 0, `Duplicate IDs in ${product.slug}: ${[...new Set(pageDup)].join(', ')}`);
  const pageHashes = [...pageHtml.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const target of pageHashes) assert(pageIds.includes(target), `${product.slug} internal link does not resolve: #${target}`);
}

// Palette guard — no decorative neon brand colours may reach the built CSS.
async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const resolved = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await filesUnder(resolved));
    else files.push(resolved);
  }
  return files;
}

const distFiles = await filesUnder(distRoot);
const cssFiles = distFiles.filter((file) => file.endsWith('.css'));
const forbiddenColour = /brand-cyan|brand-violet|brand-aqua|brand-blue|4de2d0/i;
for (const file of cssFiles) {
  const css = await readFile(file, 'utf8');
  assert(!forbiddenColour.test(css), `Forbidden neon palette token in ${path.relative(distRoot, file)}`);
}

const clientScripts = distFiles.filter((file) => file.endsWith('.js'));
let gzipBytes = 0;
for (const script of clientScripts) gzipBytes += gzipSync(await readFile(script)).byteLength;
// Inline scripts count toward the budget; the GSAP + ScrollTrigger CDN tags load
// via external src and are intentionally excluded.
const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);
for (const script of inlineScripts) gzipBytes += gzipSync(script).byteLength;
assert(gzipBytes < 60 * 1024, `Client JavaScript exceeds the 60 KB gzip budget: ${gzipBytes} bytes.`);

const builtPages = [];
for (const file of distFiles.filter((file) => file.endsWith('.html'))) {
  const details = await stat(file);
  builtPages.push(`${path.relative(distRoot, file)} (${details.size} bytes)`);
}

if (failures.length) {
  console.error('Static QA failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Static QA passed: ${ids.length} unique IDs, ${internalTargets.length} internal anchors, ${gzipBytes} gzip bytes of client JavaScript.`);
console.log(`Built pages: ${builtPages.join(', ')}`);
