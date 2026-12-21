// Pinterest ad creatives, "question" style (variant B of the creative test).
// Variant A (control) is the matching box-score pin in public/pins/.
// node scripts/pins/ads/render-ads.mjs scripts/pins/ads/ads.json <outdir>
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const ads = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logo = `<svg width="84" height="84" viewBox="-6 -6 112 112"><g transform="translate(50 50) scale(.72) translate(-50 -50)"><circle cx="50" cy="50" r="40" fill="#c75000"/><g fill="none" stroke="#1b1f24" stroke-width="3.6" stroke-linecap="round"><circle cx="50" cy="50" r="40"/><path d="M50 10V90M10 50H90M23 21Q47 50 23 79M77 21Q53 50 77 79"/></g></g><path d="M50 4A46 46 0 1 0 96 50" fill="none" stroke="#ffcc33" stroke-width="8" stroke-linecap="round"/><path d="M96 33L84 52H108Z" fill="#ffcc33" stroke="#ffcc33" stroke-width="2" stroke-linejoin="round"/></svg>`;
const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=Source+Serif+4:opsz,wght@8..60,700;8..60,800&display=block');
*{box-sizing:border-box;margin:0}
body{width:1000px;height:1500px;background:#1b1f24;color:#f3f5f7;font-family:Archivo,Arial,sans-serif;display:flex;flex-direction:column;overflow:hidden}
.mast{display:flex;align-items:center;gap:20px;padding:40px 64px 0}
.mast .name{font:800 44px/1 'Source Serif 4',Georgia,serif;letter-spacing:-.02em}
.main{flex:1;padding:0 64px;display:flex;flex-direction:column;justify-content:center;gap:40px}
.eyebrow{font:800 30px/1 Archivo;letter-spacing:.1em;text-transform:uppercase;color:#1b1f24;background:#ffcc33;align-self:flex-start;padding:14px 20px}
h1{font:800 116px/1.03 'Source Serif 4',Georgia,serif;letter-spacing:-.025em;text-wrap:balance}
.chips{display:flex;gap:24px}
.chip{flex:1;border:4px solid #f3f5f7;padding:26px 0;text-align:center;font:800 46px/1 Archivo;letter-spacing:.02em}
.chip b{display:block;font:700 22px/1 Archivo;letter-spacing:.1em;color:#9aa3ad;margin-bottom:12px;text-transform:uppercase}
.tease{font:italic 400 42px/1.3 'Source Serif 4',Georgia,serif;color:#c9d0d7;border-left:8px solid #ffcc33;padding-left:26px}
.foot{background:#ffcc33;color:#1b1f24;padding:34px 64px 38px;display:flex;justify-content:space-between;align-items:center}
.foot .read{font:800 40px/1.1 Archivo}
.foot .url{font:700 28px/1 Archivo;margin-top:10px;letter-spacing:.02em}
.foot .arrow{font:800 80px/1 Archivo}
`;
const page = (a) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="mast">${logo}<div class="name">Hindsight Hoops</div></div>
<div class="main">
<div class="eyebrow">${esc(a.eyebrow)}</div>
<h1 id="h">${esc(a.question)}</h1>
${a.chips.length ? `<div class="chips">${a.chips.map((c, i) => `<div class="chip"><b>Option ${'AB'[i]}</b>${esc(c)}</div>`).join('')}</div>` : ''}
<div class="tease">${esc(a.tease)}</div>
</div>
<div class="foot"><div><div class="read">See what experts said then</div><div class="url">hindsighthoops.com</div></div><div class="arrow">&rarr;</div></div>
</body></html>`;
const browser = await chromium.launch();
const pg = await (await browser.newContext({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 1 })).newPage();
for (const a of ads) {
  await pg.setContent(page(a), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const fit = await pg.evaluate(() => {
    const main = document.querySelector('.main'), h = document.getElementById('h');
    let hs = 116, n = 0;
    while (main.scrollHeight > main.clientHeight + 1 && n++ < 30) { hs -= 3; h.style.fontSize = hs + 'px'; }
    return hs;
  });
  await pg.screenshot({ path: `${out}/${a.slug}-B-question.png` });
  console.log(a.slug, 'headline px', fit);
}
await browser.close();
