import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs';
const pins = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];
const only = process.argv[4];
fs.mkdirSync(out, { recursive: true });
const esc = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const logo = `<svg width="84" height="84" viewBox="-6 -6 112 112"><g transform="translate(50 50) scale(.72) translate(-50 -50)"><circle cx="50" cy="50" r="40" fill="#c75000"/><g fill="none" stroke="#1b1f24" stroke-width="3.6" stroke-linecap="round"><circle cx="50" cy="50" r="40"/><path d="M50 10V90M10 50H90M23 21Q47 50 23 79M77 21Q53 50 77 79"/></g></g><path d="M50 4A46 46 0 1 0 96 50" fill="none" stroke="#ffcc33" stroke-width="8" stroke-linecap="round"/><path d="M96 33L84 52H108Z" fill="#ffcc33" stroke="#ffcc33" stroke-width="2" stroke-linejoin="round"/></svg>`;
const V = { busted: ['Consensus busted', '#b3261e'], held: ['Consensus held', '#2e7d32'], mixed: ['Partly right', '#8a5a00'] };
const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=Source+Serif+4:opsz,wght@8..60,700;8..60,800&family=IBM+Plex+Mono:wght@500;600&display=block');
*{box-sizing:border-box;margin:0}
body{width:1000px;height:1500px;background:#fff;color:#1b1f24;font-family:Archivo,Arial,sans-serif;display:flex;flex-direction:column;overflow:hidden}
.mast{background:#1b1f24;color:#f3f5f7;display:flex;align-items:center;gap:20px;padding:28px 56px 26px;border-bottom:8px solid #ffcc33}
.mast .name{font:800 52px/1 'Source Serif 4',Georgia,serif;letter-spacing:-.02em}
.mast .tag{font:italic 400 22px/1.3 'Source Serif 4',Georgia,serif;color:#9aa3ad;margin-top:6px}
.main{flex:1;padding:44px 56px 10px;display:flex;flex-direction:column;gap:26px;justify-content:space-between}
.eyebrow{font:700 26px/1 Archivo;letter-spacing:.08em;text-transform:uppercase;color:#b34700}
h1{font:800 80px/1.06 'Source Serif 4',Georgia,serif;letter-spacing:-.02em;text-wrap:balance}
.panel{padding:22px 28px 24px;border-left:10px solid #aab1b9;background:#f2f4f6}
.panel.hap{background:#fff;border:2px solid #d4d8dd;border-left:10px solid var(--v)}
.lab{font:700 20px/1 Archivo;letter-spacing:.1em;text-transform:uppercase;color:#5f6670;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center}
.panel p{font:400 34px/1.36 Archivo}
.stamp{font:800 20px/1 Archivo;letter-spacing:.1em;color:#fff;background:var(--v);padding:9px 14px;text-transform:uppercase}
table{width:100%;border-collapse:collapse;font:500 28px/1.2 'IBM Plex Mono',monospace;border-top:4px solid #1b1f24}
th{font:700 20px/1 Archivo;letter-spacing:.08em;text-transform:uppercase;color:#5f6670;text-align:right;padding:14px 12px 10px;border-bottom:2px solid #aab1b9}
th:first-child,td:first-child{text-align:left;font-family:Archivo;font-weight:600;font-size:25px;color:#1b1f24}
td{text-align:right;padding:13px 12px;border-bottom:1px solid #d4d8dd}
tr:nth-child(even) td{background:#fafbfc}
.foot{background:#1b1f24;color:#f3f5f7;padding:30px 56px 34px;display:flex;justify-content:space-between;align-items:flex-end;margin-top:24px}
.foot .read{font:600 24px/1.2 Archivo;color:#9aa3ad;text-transform:uppercase;letter-spacing:.08em}
.foot .url{font:800 46px/1 'Source Serif 4',Georgia,serif;color:#ffcc33;margin-top:10px}
.foot .arrow{font:800 64px/1 Archivo;color:#ffcc33}
`;
const page = (p) => {
  const [vl, vc] = V[p.verdict];
  const t = p.table;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="--v:${vc}">
<div class="mast">${logo}<div><div class="name">Hindsight Hoops</div><div class="tag">What everyone expected vs. what actually happened</div></div></div>
<div class="main">
<div class="eyebrow">${esc(p.eyebrow)}</div>
<h1 id="h">${esc(p.headline)}</h1>
<div class="panel"><div class="lab">Expected at the time</div><p>${esc(p.expected)}</p></div>
<div class="panel hap"><div class="lab">What happened <span class="stamp">${vl}</span></div><p>${esc(p.happened)}</p></div>
<table><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>
</div>
<div class="foot"><div><div class="read">Read the full story</div><div class="url">hindsighthoops.com</div></div><div class="arrow">&rarr;</div></div>
</body></html>`;
};
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 1 });
const pg = await ctx.newPage();
const report = [];
for (const p of pins) {
  if (only && p.slug !== only) continue;
  await pg.setContent(page(p), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  // shrink type until the content fits above the footer
  const fit = await pg.evaluate(() => {
    const main = document.querySelector('.main'), h = document.getElementById('h');
    let hs = 80, ps = 34, n = 0;
    const over = () => main.scrollHeight > main.clientHeight + 1;
    while (over() && n++ < 40) {
      if (hs > 64) hs -= 2; else if (ps > 29) ps -= 1; else { hs -= 2; ps -= 0.5; }
      h.style.fontSize = hs + 'px';
      document.querySelectorAll('.panel p').forEach(e => e.style.fontSize = ps + 'px');
    }
    return { hs, ps, over: over() };
  });
  report.push(`${p.slug} ${JSON.stringify(fit)}`);
  await pg.screenshot({ path: `${out}/${p.slug}.png` });
}
await browser.close();
console.log(report.join('\n'));
