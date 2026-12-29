// npm run verify:pages (after npm run build:pages): checks the static export in out/.
// The pages are read from out/ itself, so a new guide is checked without a list.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';
import { OLD_PATHS } from './redirects.mjs';

const SITE = 'https://mondextcg.com';
const files = (dir, ending) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path, ending);
    return entry.name.endsWith(ending) ? [path] : [];
  });
/** The file behind a path on the site. */
const target = (pathname) =>
  join('out', pathname.endsWith('/') ? `${pathname}index.html` : pathname);
const meta = (html, name) =>
  html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1];
const alternates = (html) =>
  Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map(
      ([, lang, href]) => [lang, href],
    ),
  );

// Wording from before MonDex was on the App Store.
const PRE_LAUNCH =
  /coming soon|coming (first )?to (the )?iPhone|bald (zuerst )?(für|fürs|auf dem|im) |demnächst (auf|für|fürs|im)|kommt (zuerst|bald) |PreOrder|in development|launch list|vormerken/i;
const WAITLIST = /waitlist|Warteliste/i; // the privacy policy may name the Android list

// ——— Every page ———
const pages = new Map(); // path on the site → html
let redirects = 0;
for (const file of files('out', '.html')) {
  const path = `/${relative('out', file).replace(/index\.html$/, '')}`;
  const html = readFileSync(file, 'utf8');
  const forward = html.match(/<meta http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  if (forward) {
    redirects++;
    const to = target(new URL(forward, SITE).pathname);
    assert(existsSync(to), `${path}: forwards to missing ${to}`);
    assert.doesNotMatch(
      readFileSync(to, 'utf8'),
      /http-equiv="refresh"/,
      `${path}: forwards twice`,
    );
  } else if (!/^\/(404(\.html|\/)|_not-found\/|i\/)$/.test(path)) pages.set(path, html);
}

const indexable = new Map();
for (const [path, html] of pages) {
  const german = path.startsWith('/de/');
  assert.match(html, new RegExp(`<html lang="${german ? 'de' : 'en'}"`), `${path}: lang`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${path}: one heading`);
  assert.equal([...html.matchAll(/<title>/g)].length, 1, `${path}: one title`);
  assert.match(html, /<title>[^<]*MonDex[^<]*<\/title>/, `${path}: title`);
  for (const tag of html.match(/<(?:a|img|link|script|source)\b[^>]*>/g) || []) {
    const href = tag.match(/ (?:href|src)="([^"]+)"/)?.[1];
    if (!href?.startsWith('/') || href.startsWith('//')) continue;
    const file = target(new URL(href.replaceAll('&amp;', '&'), SITE).pathname);
    assert(existsSync(file), `${path}: missing ${file}`);
  }
  // Every page leads to the App Store, and nothing says the app is still to come.
  assert(
    html.includes(
      `https://apps.apple.com/${german ? 'de' : 'us'}/app/id6808037045?pt=128891405&amp;ct=web-`,
    ),
    `${path}: App Store link with its campaign`,
  );
  assert.match(html, /name="google-site-verification" content="TV9g/, `${path}: Search Console`);
  assert.match(html, /name="apple-itunes-app" content="app-id=6808037045"/, `${path}: app banner`);
  assert.doesNotMatch(html, PRE_LAUNCH, `${path}: pre-launch wording`);
  if (!/(datenschutz|privacy)/.test(path))
    assert.doesNotMatch(html, WAITLIST, `${path}: pre-launch wording`);
  const image = meta(html, 'og:image');
  if (image) assert(existsSync(target(new URL(image, SITE).pathname)), `${path}: preview ${image}`);
  if (!/noindex/.test(meta(html, 'robots') || '')) indexable.set(path, html);
}

// Search: each indexable page describes itself and names its other language.
for (const [path, html] of indexable) {
  // Contact and legal pages may be indexed or not; they are not in the sitemap.
  if (/(kontakt|impressum|datenschutz|nutzungsbedingungen)\/$/.test(path)) continue;
  const url = `${SITE}${path}`;
  assert(html.includes(`<link rel="canonical" href="${url}"`), `${path}: canonical`);
  assert((meta(html, 'description') || '').length >= 80, `${path}: description`);
  assert(meta(html, 'og:image'), `${path}: link preview`);
  const links = alternates(html);
  assert.equal(links[path.startsWith('/de/') ? 'de' : 'en'], url, `${path}: hreflang for itself`);
  assert.equal(links['x-default'], links.en, `${path}: x-default`);
  for (const lang of ['en', 'de']) {
    const other = indexable.get(new URL(links[lang] || SITE, SITE).pathname);
    assert(links[lang] && other, `${path}: hreflang ${lang} leads to a page`);
    assert.equal(alternates(other).en, links.en, `${path}: ${lang} page links back`);
    assert.equal(alternates(other).de, links.de, `${path}: ${lang} page links back`);
  }
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)];
  assert(blocks.length, `${path}: JSON-LD`);
  for (const [, json] of blocks) JSON.parse(json);
}

const sitemap = readFileSync('out/sitemap.xml', 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
);
for (const path of listed) assert(indexable.has(path), `sitemap: ${path} is not an indexable page`);
for (const path of indexable.keys())
  if (!/(kontakt|impressum|datenschutz|nutzungsbedingungen)\/$/.test(path))
    assert(listed.includes(path), `sitemap: ${path} is missing`);
assert.match(sitemap, /xhtml:link/, 'sitemap: language alternates');

// Contact and legal pages exist in German at an address of their own.
for (const name of ['kontakt', 'datenschutz', 'impressum', 'nutzungsbedingungen']) {
  assert(pages.has(`/${name}/`), `/${name}/ is a page`);
  assert(pages.has(`/de/${name}/`), `/de/${name}/ is a page, not a forward`);
}
for (const path of Object.keys(OLD_PATHS))
  assert(existsSync(`out/${path}/index.html`), `old address /${path}/`);

// Files other people ask for by name; source lists stay out of the site.
for (const file of [
  '.nojekyll',
  'CNAME',
  'robots.txt',
  'favicon.ico',
  'llms.txt',
  'og.jpg',
  'og-de.jpg',
])
  assert(existsSync(`out/${file}`), `out/${file}`);
assert.equal(readFileSync('out/CNAME', 'utf8').trim(), 'mondextcg.com');
assert.deepEqual(files('out', 'provenance.json'), [], 'source lists are not published');
for (const [, url] of readFileSync('out/llms.txt', 'utf8').matchAll(
  /\]\((https:\/\/mondextcg\.com[^)]*)\)/g,
))
  assert(existsSync(target(new URL(url).pathname)), `llms.txt: ${url}`);
assert.doesNotMatch(
  readFileSync('scripts/make-og.mjs', 'utf8'),
  PRE_LAUNCH,
  'link preview wording',
);

// 404: leads home, and sends invitation links on before the app loads.
const notFound = readFileSync('out/404.html', 'utf8');
assert.match(notFound, /<a\b[^>]* href="\/(de\/)?(#[^"]*)?"/, '404.html: a link to the home page');
const forward = notFound.indexOf("location.replace('https://app.mondextcg.com/i/'");
assert(forward > -1, '404.html: invitation redirect');
assert(forward < notFound.indexOf('<script src='), '404.html: redirect before the app');
const invite = readFileSync('out/i/index.html', 'utf8');
assert.equal([...invite.matchAll(/<h1\b/g)].length, 1, 'i: one heading');
assert.match(invite, /<meta name="robots" content="noindex, nofollow"/);

// The home pages.
for (const path of ['/', '/de/'])
  assert.match(pages.get(path), /<title>[^<]*Pokémon[^<]*<\/title>/, `${path}: title`);
assert.match(pages.get('/de/'), /Vervollständige/);

// CSS: an `animation` shorthand with a duration but no name leaves the build as
// `animation:none`. Every part of every shorthand has to name its keyframes.
const styles = files('src', '.css').map((file) => [file, readFileSync(file, 'utf8')]);
const bare = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const names = new Set(
  styles.flatMap(([, css]) => [...bare(css).matchAll(/@keyframes\s+([\w-]+)/g)].map(([, n]) => n)),
);
for (const [file, css] of styles)
  for (const [, value] of bare(css).matchAll(/(?<![\w-])animation\s*:\s*([^;{}]+)/g)) {
    if (/^(none|inherit|initial|unset)\b/.test(value.trim())) continue;
    // Commas and words inside cubic-bezier(), calc() and the like do not count.
    let flat = value;
    while (/\([^()]*\)/.test(flat)) flat = flat.replace(/\([^()]*\)/g, '');
    for (const part of flat.split(','))
      assert(
        part
          .trim()
          .split(/\s+/)
          .some((word) => names.has(word)),
        `${file}: "animation: ${value.trim()}" names no @keyframes`,
      );
  }

// The hero's app screen is served as AVIF: it must show the same picture as the
// WebP beside it (both are replaced together, README).
for (const lang of ['en', 'de']) {
  const [webp, avif] = await Promise.all(
    ['webp', 'avif'].map((type) =>
      sharp(`public/assets/app/home-${lang}.${type}`)
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true }),
    ),
  );
  assert.deepEqual(avif.info, { ...webp.info, size: avif.info.size }, `home-${lang}: same size`);
  const { width, height } = webp.info;
  // Compression changes a 16 px block by 1 or 2 levels, a new screen by dozens.
  for (let top = 0; top + 16 <= height; top += 16)
    for (let left = 0; left + 16 <= width; left += 16) {
      let sum = 0;
      for (let y = top; y < top + 16; y++)
        for (let i = (y * width + left) * 3; i < (y * width + left + 16) * 3; i++)
          sum += webp.data[i] - avif.data[i];
      assert(Math.abs(sum) / 768 < 10, `home-${lang}.avif is not the picture in home-${lang}.webp`);
    }
}

console.log(
  `PASS: ${pages.size} pages (${indexable.size} indexable), ${redirects} forwards, links, hreflang pairs, JSON-LD, sitemap, previews, App Store links, invitation links and CSS animations.`,
);
