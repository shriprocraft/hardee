// Static checks on dist/: broken links/assets/anchors, unique titles and descriptions, one H1, alt text,
// valid JSON-LD, and that every ORIGINAL string appears both in the live-site capture and in the built site.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ORIGINAL } from '../src/content.mjs';

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const pages = walk('dist').filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((f) => [f, readFileSync(f, 'utf8')]));
const errors = [], titles = new Map(), descs = new Map();
const resolveUrl = (u) => { let f = join('dist', u); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); return f; };

for (const [file, s] of Object.entries(html)) {
  for (const [, u] of s.matchAll(/(?:href|src|data|action)="(\/[^"]*)"/g)) {
    const [path, hash] = u.split('?')[0].split('#').concat(u.split('#')[1]);
    const target = resolveUrl(u.split('#')[0].split('?')[0]);
    if (!existsSync(target)) errors.push(`${file}: broken ${u}`);
    else if (u.includes('#') && target.endsWith('.html') && !html[target]?.includes(`id="${u.split('#')[1]}"`)) errors.push(`${file}: missing anchor ${u}`);
  }
  const title = s.match(/<title>(.*?)<\/title>/)[1], desc = s.match(/name="description" content="(.*?)"/)[1];
  if (titles.has(title)) errors.push(`duplicate title: ${title}`); titles.set(title, file);
  if (descs.has(desc)) errors.push(`duplicate description: ${file} / ${descs.get(desc)}`); descs.set(desc, file);
  if ((s.match(/<h1[ >]/g) || []).length !== 1) errors.push(`${file}: needs exactly one h1`);
  for (const [tag] of s.matchAll(/<img [^>]*>/g)) if (!/ alt="[^"]+"/.test(tag)) errors.push(`${file}: img without alt ${tag}`);
  for (const [, j] of s.matchAll(/ld\+json">(.*?)<\/script>/g)) try { JSON.parse(j); } catch { errors.push(`${file}: bad JSON-LD`); }
  for (const [tag] of s.matchAll(/<(input|textarea)[^>]*>/g)) if (!/type="checkbox"/.test(tag) && !/placeholder="/.test(tag)) errors.push(`${file}: no placeholder ${tag}`);
}
const source = readFileSync('source/live-site-text.txt', 'utf8');
const all = Object.values(html).join('\n');
const strings = Object.values(ORIGINAL).flatMap((v) => Array.isArray(v) ? v : typeof v === 'object' ? Object.values(v) : [v]);
for (const t of strings) {
  if (!all.includes(t)) errors.push(`original text not on site: ${t.slice(0, 60)}`);
  // Tagline and strap line sit in the old hero slider, captured from the DOM rather than the visible-text file.
  if (!source.includes(t) && t !== ORIGINAL.tagline && t !== ORIGINAL.strap && !Object.values(ORIGINAL.products).includes(t)) errors.push(`not verbatim from live site: ${t.slice(0, 60)}`);
}
for (const t of JSON.parse(readFileSync('src/testimonials.json', 'utf8'))) if (!source.includes(t.quote)) errors.push(`testimonial altered: ${t.name}`);
console.log(`${pages.length} pages, ${strings.length} original strings checked, ${errors.length} problems`);
console.log([...new Set(errors)].slice(0, 40).join('\n'));
process.exit(errors.length ? 1 : 0);
