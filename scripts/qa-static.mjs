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
  'Where identity becomes proof.',
  'Illustrative accountability record',
  'Accountability must keep pace.',
  // Products
  'LEMMACOMPUTER',
  'LEMMASHIELD',
  'LEMMABRAIN',
  'LEMMAFORGE',
  'Request a workspace',
  'Review a Skill or MCP server',
];

for (const text of requiredCopy) assert(visibleText.includes(text), `Required locked copy is missing: ${text}`);

// Prohibited: crypto vocabulary, unsupported aggregate claims and implied partners.
const prohibited = [
  'REC-DEMO-0417',
  'blockchain',
  'cryptocurrency',
  '340% accountability gap',
  'Actions signed',
  'Identities issued',
  'Externally verifiable',
  'Actions with a complete record',
  'Median time to decision',
  'Rejection rate · healthy floor 2%',
  'To answer an auditor',
  'Founding partners',
  'IN CONVENING',
  'independently verifiable',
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

// Conversion page: an intentional, inspectable contact path with no client-side form collection.
const requestPath = path.join(distRoot, 'request-workspace', 'index.html');
const requestHtml = await readFile(requestPath, 'utf8');
const requestText = requestHtml
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')
  .trim();
assert(requestText.includes('Agent Skill & MCP Risk Review'), 'Request page is missing the concrete risk-review offer.');
assert(requestHtml.includes('mailto:info@lemmatree.com'), 'Request page is missing the approved LemmaTree intake destination.');
assert(!requestText.includes('being configured'), 'Request page still exposes the dead launch-dependency message.');
assert([...requestHtml.matchAll(/<h1(?:\s|>)/g)].length === 1, 'Request page must contain exactly one h1.');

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
for (const script of clientScripts) {
  const source = await readFile(script, 'utf8');
  assert(!source.includes('Math.random'), `Runtime randomness found in ${path.relative(distRoot, script)}.`);
}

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
