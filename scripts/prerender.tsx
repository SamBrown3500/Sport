/*
 * Writes a ready-made HTML page for every address in the sitemap (run by
 * `npm run build`, after `vite build`). Each page gets its own title,
 * description, canonical link (or noindex) and share-preview tags, and the page's content
 * already rendered inside #root, so Google sees the real page on its first
 * read instead of a blank one. The app's script then loads and takes over, so
 * visitors see the same site as before.
 *
 * dist/story-the-decision.html is served at /story-the-decision by Cloudflare;
 * addresses with no file get 404.html, marked "not found" for search engines;
 * the app still opens there, so forum threads and empty days work for visitors.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { site } from '../src/site';

// The app reads the address from `location`; give it the live site's.
const loc = { protocol: 'https:', hostname: site.domain, pathname: '/', hash: '', search: '' };
(globalThis as { location?: unknown }).location = loc;

const { createElement } = await import('react');
const { renderToString } = await import('react-dom/server');
const { default: App } = await import('../src/App');
const { canonicalUrl, fullTitle, pageMeta, sitemapKeys, unlistedKeys } = await import('../src/lib/pages');
const { routeAt } = await import('../src/lib/router');
const { isArticle, structuredData } = await import('../src/lib/structured');

const dist = new URL('../dist/', import.meta.url);
const template = readFileSync(new URL('index.html', dist), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty #root; run vite build first');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const origin = `https://${site.domain}`;

// Outside the browser build, an imported photo is its source path (/src/assets/decades/1940.jpg);
// point it at the built file (/assets/1940-<hash>.jpg) so the photo shows before the script loads.
const built = readdirSync(new URL('assets/', dist));
const realAssets = (html: string) => html.replace(/\/src\/assets\/[\w/-]*?([\w-]+)\.(\w+)/g, (path, name, ext) => {
  const file = built.find((f) => f.startsWith(`${name}-`) && f.endsWith(`.${ext}`));
  if (!file) throw new Error(`no built file for ${path}`);
  return `/assets/${file}`;
});

// 404.html answers every address with no file of its own (wrangler.jsonc).
const keys = [...sitemapKeys(), ...unlistedKeys(), '404'];
for (const key of keys) {
  loc.pathname = `/${key}`;
  const route = routeAt(key);
  const title = esc(fullTitle(route));
  const description = esc(pageMeta(route).description ?? site.description);
  // Listed pages name their own address as the one to index; the rest say noindex.
  const canonical = canonicalUrl(route, key, origin);
  if (!key && canonical !== `${origin}/`) throw new Error('home page must be indexable');
  const head = canonical
    ? `  <link rel="canonical" href="${canonical}" />\n    <meta property="og:url" content="${canonical}" />\n`
    : `  <meta name="robots" content="noindex, follow" />\n`;
  // What the page is about, for search engines and AI assistants (indexed pages only).
  const ld = canonical && structuredData(route, key, origin);
  const jsonLd = ld ? `    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n` : '';
  const body = realAssets(renderToString(createElement(App)));
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:type" content=")[^"]*/, `$1${isArticle(route) ? 'article' : 'website'}`)
    .replace('</head>', `${head}    <meta property="og:image" content="${origin}/logo.png" />\n${jsonLd}  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  writeFileSync(new URL(key ? `${key}.html` : 'index.html', dist), html);
}
console.log(`prerendered ${keys.length} pages into dist/`);
