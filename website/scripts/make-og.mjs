// node scripts/make-og.mjs  (needs Google Chrome; run from website/)
// The link previews (Open Graph) for / and /de/: public/og.jpg and public/og-de.jpg,
// 1200 × 630. Also public/favicon.ico, from the app icon.
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const copy = {
  en: {
    file: 'public/og.jpg',
    lines: ['Scan your cards.', 'Complete your Pokédex.'],
    sub: 'On the App Store for iPhone',
  },
  de: {
    file: 'public/og-de.jpg',
    lines: ['Scanne deine Karten.', 'Vervollständige deinen Pokédex.'],
    sub: 'Im App Store fürs iPhone',
  },
};
// Everything is embedded: a page from setContent may not load files.
const data = async (file, type) =>
  `data:${type};base64,${(await readFile(file)).toString('base64')}`;
const font = await data('public/fonts/onest-latin.woff2', 'font/woff2');
const orbit = await data('public/assets/orbit.svg', 'image/svg+xml');
const fan = await Promise.all(
  ['umbreon', 'mew', 'charizard', 'gengar', 'pikachu'].map((name) =>
    data(`public/assets/card-${name}-460.webp`, 'image/webp'),
  ),
);

const page = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Onest;src:url(${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:Onest,sans-serif;color:#17161d;background:#f5f4f8}
.brand{position:absolute;left:72px;top:60px;display:flex;align-items:center;font-size:42px;font-weight:700;letter-spacing:-.03em}
.brand img{width:38px;height:38px;margin:0 1px}.brand .d{color:#7554bd}
main{position:absolute;left:72px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;padding-top:40px}
h1{font-size:58px;line-height:1.08;font-weight:650;letter-spacing:-.045em}
h1 span{display:block;text-wrap:balance}
p{margin-top:32px;font-size:34px;line-height:1.3;color:#55505f;font-weight:500}
.fan{position:absolute;left:962px;top:315px}
.fan img{position:absolute;width:230px;left:-115px;top:-160px;border-radius:12px/9px;transform-origin:50% 160%;
 box-shadow:0 2px 4px rgba(20,10,40,.18),0 24px 40px -22px rgba(30,14,70,.5)}
</style></head><body>
<div class="brand"><span>M</span><img src="${orbit}"><span>n<span class="d">Dex</span></span></div>
<main><h1>${c.lines.map((line) => `<span>${line}</span>`).join('')}</h1><p>${c.sub}</p></main>
<div class="fan">${fan.map((src, i) => `<img src="${src}" style="transform:rotate(${(i - 2) * 11}deg) translateY(${Math.abs(i - 2) * 8}px);z-index:${i === 2 ? 9 : 5 - Math.abs(i - 2)}">`).join('')}</div>
</body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of Object.values(copy)) {
  await tab.setContent(page(c), { waitUntil: 'load' });
  await tab.evaluate(() =>
    Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]),
  );
  const png = await tab.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(c.file);
  console.log(c.file);
}
await browser.close();

// favicon.ico: three sizes of the app icon with rounded corners, stored as PNGs.
const sizes = [16, 32, 48];
const images = await Promise.all(
  sizes.map((size) => {
    const mask = `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}"/></svg>`;
    return sharp('public/assets/mondex-logo-512.png')
      .resize(size, size)
      .ensureAlpha()
      .composite([{ input: Buffer.from(mask), blend: 'dest-in' }])
      .png()
      .toBuffer();
  }),
);
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((size, i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(size, at);
  head.writeUInt8(size, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(images[i].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
await writeFile('public/favicon.ico', Buffer.concat([head, ...images]));
console.log('public/favicon.ico');
