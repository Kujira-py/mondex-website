import { mkdir, readFile, writeFile } from 'node:fs/promises';
// Old German URLs of the previous website whose pages moved. (Contact and legal
// pages have real German pages at the same /de/ addresses.)
const paths = {
  'pokemon-tcg-scanner': '/de/pokemon-karten-scanner/',
  'pokemon-card-collection-tracker': '/de/pokemon-karten-sammlung/',
};
// Preserve German links, campaign tags and anchors from the previous website.
for (const [path, destination] of Object.entries(paths)) {
  const directory = `out/de/${path}`;
  await mkdir(directory, { recursive: true });
  await writeFile(
    `${directory}/index.html`,
    `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MonDex</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://mondextcg.com${destination.split('?')[0]}"><meta http-equiv="refresh" content="0;url=${destination}"><script>const target=new URL(${JSON.stringify(destination)},location.origin);for(const [key,value] of new URLSearchParams(location.search)){if(key!=='lang')target.searchParams.set(key,value)}target.hash=location.hash;location.replace(target.href);</script></head><body><a href="${destination}">Weiter zu MonDex</a></body></html>`,
  );
}
// Contact and legal pages at their English address, before anything is drawn:
// ?lang=de or an earlier choice of German leads to the German page. The app
// opens the legal pages without a language, so there a German browser counts
// too. Nothing is stored.
const legalRedirect = (browser) =>
  `<script>(function(){var q=new URLSearchParams(location.search),l=q.get('lang');if(l!=='de'&&l!=='en')l=(document.cookie.match(/(?:^|; )mondex-language=(de|en)/)||[])[1];if(!l&&${browser})l=/^de\\b/i.test(navigator.language)?'de':'en';if(l!=='de')return;q.delete('lang');var s=q.toString();location.replace('/de'+location.pathname+(s?'?'+s:'')+location.hash)})()</script>`;
for (const [page, browser] of [
  ['kontakt', false],
  ['datenschutz', true],
  ['nutzungsbedingungen', true],
  ['impressum', true],
]) {
  const file = `out/${page}/index.html`;
  const html = await readFile(file, 'utf8');
  if (html.includes("location.replace('/de'")) continue;
  const redirected = html.replace(/<head[^>]*>/, (head) => head + legalRedirect(browser));
  if (redirected === html) throw new Error(`${file} has no <head> for the language redirect`);
  await writeFile(file, redirected);
}
// Invitation links from before invitations moved to app.mondextcg.com
// (mondextcg.com/i/<code>) are not files, so GitHub Pages answers them with
// 404.html. Its first script sends them on before anything is drawn. Every
// other address stays: the page stays hidden until it speaks the visitor's
// language (3 s at the latest).
const inviteRedirect = String.raw`<script>(function(){var m=location.pathname.match(/^\/(?:de\/)?i\/([^/]+)\/?$/);if(m)location.replace('https://app.mondextcg.com/i/'+m[1])})()</script>`;
const notFoundWait = `<script>(function(){var d=document.documentElement;d.classList.add('nf-wait');setTimeout(function(){d.classList.remove('nf-wait')},3000)})()</script>`;
const notFound = await readFile('out/404.html', 'utf8');
if (!notFound.includes('app.mondextcg.com/i/')) {
  const withRedirect = notFound.replace(
    /<head[^>]*>/,
    (head) => head + inviteRedirect + notFoundWait,
  );
  if (withRedirect === notFound)
    throw new Error('404.html has no <head> for the invitation redirect');
  await writeFile('out/404.html', withRedirect);
}
// German pages are rendered by the same root layout as the English ones, so
// they leave the build as lang="en". Search engines and screen readers read the
// attribute before any script runs, so it is set here.
async function germanHtml(directory) {
  const { readdir } = await import('node:fs/promises');
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = `${directory}/${entry.name}`;
    if (entry.isDirectory()) await germanHtml(file);
    else if (entry.name.endsWith('.html')) {
      const html = await readFile(file, 'utf8');
      if (html.startsWith('<!doctype html><html lang="de"')) continue;
      const german = html.replace(/<html lang="en"/, '<html lang="de"');
      if (german === html) throw new Error(`${file}: no <html lang="en"> to make German`);
      await writeFile(file, german);
    }
  }
}
await germanHtml('out/de');
await writeFile('out/.nojekyll', '');
await writeFile('out/CNAME', 'mondextcg.com\n');
