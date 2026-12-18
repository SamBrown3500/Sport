/*
 * Make a vertical promo video (1080x1920, 30 fps) from a spec:
 *
 *   npm run promo:make -- promo/specs/<name>.json
 *
 * The video has four parts:
 *   1. THE TAKE    the analyst's clip (clip.file, cut from clip.start to
 *                  clip.end, with the quote as captions), or, with no clip, a
 *                  quote card that reveals the quote line by line. A spec can
 *                  list several takes ("takes": [...]), e.g. three analysts
 *                  making the same call; they play in order, "Take 1 of 3"...
 *   2. Bumper      "What actually happened?" with the logo.
 *   3. THE SITE    the narrative's page on Hindsight Hoops, zooming in on its
 *                  "Expected at the time / What happened" box.
 *   4. Verdict     "Consensus busted", what was expected, what happened, the URL.
 *
 * Rules the script enforces (CLAUDE.md, docs/ADDING_SOURCES.md):
 *   - the quote must appear word for word in the source's transcript file, so
 *     nothing on screen is invented;
 *   - the story must have a preconceived notion; parts 3 and 4 use its text,
 *     which is already checked against Basketball Reference.
 *
 * Needs ffmpeg and Playwright (both preinstalled in cloud sessions) and a
 * built site: run `npm run build` first. Output: promo/out/<name>.mp4 plus a
 * poster frame <name>.jpg. Nothing is posted anywhere; gam reviews and posts.
 */
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { notions, NOTION_VERDICTS } from '../../src/data/notions';
import { getSource, getStory } from '../../src/lib/db';
import { site } from '../../src/site';
import { bbref } from '../../src/data/bbref';
import { seasonOf } from '../../src/lib/seasons';
import { ROOT, loadPlaywright, toSeconds } from './shared';

interface Take {
  /** Exact words, as in the transcript. */
  quote: string;
  /** Who said or wrote it. */
  speaker: string;
  outlet: string;
  /** YYYY-MM-DD */
  date: string;
  /** Source id in src/data/sources.ts; its transcript must contain the quote. */
  source?: string;
  /**
   * Or, for a clip that isn't a site source (e.g. a compilation gam sent),
   * a transcript file under promo/transcripts/ that must contain the quote.
   */
  transcript?: string;
}
interface Clip { file: string; start: string; end: string }

interface Spec {
  /** Narrative id (story-<id> on the site). */
  story: string;
  /** Top line over the take, e.g. "June 2003 · NBA draft preview". */
  hook: string;
  /** One take... */
  take?: Take;
  /** ...with an optional analyst clip. Without it the take is a quote card. */
  clip?: Clip;
  /** ...or several, played in order. Each may have its own hook and clip. */
  takes?: { take: Take; clip?: Clip; hook?: string }[];
  /** Big line on the verdict card. Defaults to the notion's verdict label. */
  headline?: string;
  /**
   * One line that answers the take directly (e.g. "LeBron scored 20.9 a game
   * as a rookie."), shown big on the verdict card. Every number in it must
   * appear in the narrative, its notion or that season's Basketball Reference
   * snapshot, so the payoff can't drift from the record.
   */
  payoff?: string;
  /**
   * Grade the take itself rather than the story's consensus: the verdict card
   * shows the quote as "What they said" and this stamp instead of the notion's
   * verdict. Use when the take and the story's notion point different ways.
   */
  grade?: 'busted' | 'held' | 'mixed';
  /** What to highlight on the story page: its notion box (default) or its title. */
  highlight?: 'notion' | 'title';
}

const specPath = process.argv[2];
if (!specPath) { console.error('Usage: npm run promo:make -- promo/specs/<name>.json'); process.exit(1); }
const spec: Spec = JSON.parse(readFileSync(specPath, 'utf8'));
const name = basename(specPath, '.json');

// ── Checks ────────────────────────────────────────────────────────────
const story = getStory(spec.story);
if (!story) throw new Error(`No story "${spec.story}"`);
const notion = notions[spec.story];
if (!notion) throw new Error(`Story "${spec.story}" has no preconceived notion in src/data/notions.ts`);
const [expected, happened, verdict] = notion;
const items = spec.takes ?? (spec.take ? [{ take: spec.take, clip: spec.clip, hook: undefined }] : []);
if (!items.length) throw new Error('The spec needs "take" or "takes"');
const norm = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
for (const { take } of items) {
  let transcriptPath: string;
  if (take.transcript) transcriptPath = join(ROOT, take.transcript);
  else {
    const source = take.source ? getSource(take.source) : undefined;
    if (!source) throw new Error(`No source "${take.source}" (give "source" or "transcript")`);
    transcriptPath = source.transcript ? join(ROOT, source.transcript) : join(ROOT, 'sources/transcripts', `${source.id}.md`);
  }
  if (!existsSync(transcriptPath)) throw new Error(`No transcript at ${transcriptPath}`);
  if (!norm(readFileSync(transcriptPath, 'utf8')).includes(norm(take.quote))) {
    throw new Error(`"${take.quote.slice(0, 50)}…" is not word for word in ${transcriptPath}. Fix the spec; never paraphrase a take.`);
  }
}

if (spec.payoff) {
  const record = [story.summary, expected, happened, JSON.stringify(bbref[seasonOf(story)] ?? {})].join(' ');
  const missing = (spec.payoff.match(/\d+(?:[.,-]\d+)*/g) ?? []).filter((n) => !record.includes(n));
  if (missing.length) throw new Error(`payoff numbers not found in the narrative or Basketball Reference snapshot: ${missing.join(', ')}`);
}

// ── Setup ─────────────────────────────────────────────────────────────
const W = 1080, H = 1920, FPS = 30;
const out = join(ROOT, 'promo/out');
const work = join(out, `.work-${name}`);
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });
const ff = (args: string[]) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const logo = `data:image/png;base64,${readFileSync(join(ROOT, 'public/logo.png')).toString('base64')}`;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const longDate = (d: string) => d.length === 4 ? d : new Date(d.padEnd(10, '-01').slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', ...(d.length >= 10 ? { day: 'numeric' } : {}), year: 'numeric', timeZone: 'UTC' } as Intl.DateTimeFormatOptions);
/** Quotes that start mid-sentence get a leading ellipsis. */
const shownQuote = (q: string) => (/^[a-z]/.test(q) ? '…' : '') + q;
const hasAudio = (f: string) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f]).toString().trim() !== '';
const grade = spec.grade ?? verdict;
const label = spec.headline ?? (spec.grade ? { busted: 'Take busted', held: 'Take held', mixed: 'Partly right' }[spec.grade] : NOTION_VERDICTS[verdict]);
const stampColor = grade === 'busted' ? '#d93a2b' : grade === 'held' ? '#2e7d32' : '#b7791f';
const lastTake = items[items.length - 1].take;

const CSS = `
  * { box-sizing: border-box; margin: 0; }
  body { width: ${W}px; height: ${H}px; overflow: hidden; font-family: Inter, Arial, sans-serif; color: #f3f5f7;
         background: radial-gradient(circle at 50% 30%, #2a3038 0%, #14171b 70%); }
  .serif { font-family: 'Source Serif 4', Georgia, 'DejaVu Serif', serif; }
  .brand { position: absolute; left: 0; right: 0; bottom: 90px; display: flex; gap: 18px; align-items: center; justify-content: center;
           font: 800 44px Georgia, 'DejaVu Serif', serif; letter-spacing: -0.5px; }
  .brand img { width: 72px; height: 72px; border-radius: 14px; }
  .kicker { font: 800 34px Inter, Arial, sans-serif; letter-spacing: 6px; text-transform: uppercase; color: #ffcc33; }
`;

/** Render one 1080x1920 card from HTML. */
async function card(page: any, file: string, body: string, transparent = false) {
  const clear = transparent ? 'html, body { background: transparent !important; }' : '';
  await page.setContent(`<!doctype html><html><head><style>${CSS}${clear}</style></head><body>${body}</body></html>`);
  await page.screenshot({ path: join(work, file), omitBackground: transparent });
}

/** Split the quote into 2 to 4 lines of roughly equal words for the reveal. */
function chunks(q: string): string[] {
  const w = q.split(/\s+/);
  const n = Math.min(4, Math.max(1, Math.ceil(w.length / 9)));
  const per = Math.ceil(w.length / n);
  return Array.from({ length: n }, (_, i) => w.slice(i * per, (i + 1) * per).join(' ')).filter(Boolean);
}

/** Serve dist/ on a free port with `vite preview` and return its URL. */
async function serve(): Promise<{ url: string; stop: () => void }> {
  if (!existsSync(join(ROOT, 'dist/index.html'))) throw new Error('Run `npm run build` first.');
  const port = 4300 + Math.floor(Math.random() * 500);
  const proc = spawn('npx', ['vite', 'preview', '--port', String(port), '--strictPort'], { cwd: ROOT, stdio: 'ignore' });
  const url = `http://localhost:${port}`;
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(url)).ok) return { url, stop: () => proc.kill() }; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  proc.kill();
  throw new Error('vite preview did not start');
}

async function main() {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });

  // ── 1. The take(s) ──────────────────────────────────────────────────
  const takeParts: string[] = [];
  for (let k = 0; k < items.length; k++) {
    const { take, clip } = items[k];
    const quote = shownQuote(take.quote);
    const kicker = items.length > 1 ? `Take ${k + 1} of ${items.length}` : 'The take';
    const header = `
    <div style="position:absolute;top:150px;left:80px;right:80px;text-align:center">
      <div class="kicker">${kicker}</div>
      <div style="margin-top:22px;font:600 40px Inter,Arial,sans-serif;color:#c9d0d8">${esc(items[k].hook ?? spec.hook)}</div>
    </div>`;
    const byline = `
    <div style="margin-top:56px;font:700 38px Inter,Arial,sans-serif;color:#ffffff">${esc(take.speaker)}</div>
    <div style="margin-top:10px;font:500 34px Inter,Arial,sans-serif;color:#9aa3ad">${esc(take.outlet)} · ${esc(longDate(take.date))}</div>`;
    if (clip) {
      // Captions and header over the clip, which sits in the middle third.
      await card(page, `t${k}-overlay.png`, `${header}
      <div style="position:absolute;left:70px;right:70px;top:1330px;text-align:center">
        <div class="serif" style="font-size:${quote.length > 120 ? 44 : 56}px;line-height:1.25;font-weight:700;color:#fff;text-shadow:0 3px 12px #000">“${esc(quote)}”</div>
        ${byline}
      </div>`, true);
      const ss = toSeconds(clip.start), dur = toSeconds(clip.end) - ss;
      if (dur <= 0 || dur > 60) throw new Error('clip.end must be after clip.start, and a clip at most 60 seconds');
      const file = resolve(clip.file);
      const audio = hasAudio(file);
      ff(['-ss', String(ss), '-t', String(dur), '-i', file, '-loop', '1', '-i', join(work, `t${k}-overlay.png`),
        ...(audio ? [] : ['-f', 'lavfi', '-t', String(dur), '-i', 'anullsrc=r=44100:cl=stereo']),
        '-filter_complex', `color=c=#14171b:s=${W}x${H}:r=${FPS}[bg];[0:v]scale=${W}:-2,setsar=1[v];[bg][v]overlay=(W-w)/2:(H-h)/2-80:shortest=1[b];[b][1:v]overlay=0:0:shortest=1,format=yuv420p[out]`,
        '-map', '[out]', '-map', audio ? '0:a:0' : '2:a', '-t', String(dur), '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-ar', '44100', '-ac', '2', join(work, `t${k}.mp4`)]);
      takeParts.push(`t${k}.mp4`);
    } else {
      const lines = chunks(quote);
      for (let i = 0; i < lines.length; i++) {
        const shown = lines.map((l, j) => `<span style="opacity:${j <= i ? 1 : 0}">${esc(l)}</span>`).join(' ');
        await card(page, `t${k}-quote-${i}.png`, `${header}
        <div style="position:absolute;left:90px;right:90px;top:520px">
          <div class="serif" style="font-size:230px;line-height:0.6;color:#ffcc33;height:120px">“</div>
          <div class="serif" style="font-size:66px;line-height:1.28;font-weight:700">${shown}<span style="opacity:${i === lines.length - 1 ? 1 : 0}">”</span></div>
          ${i === lines.length - 1 ? byline : ''}
        </div>`);
        const words = lines[i].split(/\s+/).length;
        const secs = i === lines.length - 1 ? Math.max(3.2, words * 0.32 + 1.6) : Math.max(1.4, words * 0.32);
        ff(['-loop', '1', '-t', secs.toFixed(2), '-i', join(work, `t${k}-quote-${i}.png`), '-f', 'lavfi', '-t', secs.toFixed(2), '-i', 'anullsrc=r=44100:cl=stereo',
          '-vf', `scale=${W}:${H},format=yuv420p`, '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-shortest', join(work, `t${k}-${i}.mp4`)]);
        takeParts.push(`t${k}-${i}.mp4`);
      }
    }
  }

  // ── 2. Bumper ───────────────────────────────────────────────────────
  await card(page, 'bumper.png', `
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px">
      <img src="${logo}" style="width:220px;height:220px;border-radius:44px">
      <div class="serif" style="font-size:84px;font-weight:800;text-align:center;line-height:1.1">What actually<br>happened?</div>
    </div>`);

  // ── 3. The site page ────────────────────────────────────────────────
  const server = await serve();
  const mobile = await browser.newPage({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5 });
  await mobile.goto(`${server.url}/story-${spec.story}`, { waitUntil: 'networkidle' });
  const target = spec.highlight === 'title' ? 'h1' : '.notionbox';
  await mobile.addStyleTag({ content: `${target}{outline:4px solid #ffcc33;outline-offset:3px;box-shadow:0 0 0 12px rgba(255,204,51,.25);background:#fff8d6}` });
  const box = await mobile.locator(target).first().boundingBox();
  if (!box) throw new Error(`No ${target} on the story page`);
  await mobile.screenshot({ path: join(work, 'page.png'), clip: { x: 0, y: 0, width: 432, height: 768 } });
  server.stop();

  // ── 4. Verdict ──────────────────────────────────────────────────────
  await card(page, 'verdict.png', `
    <div style="position:absolute;top:210px;left:0;right:0;text-align:center">
      <div style="display:inline-block;transform:rotate(-4deg);border:10px solid ${stampColor};color:${stampColor};padding:18px 40px;
                  font:900 76px Inter,Arial,sans-serif;letter-spacing:3px;text-transform:uppercase;white-space:nowrap">${esc(label)}</div>
    </div>
    <div style="position:absolute;top:560px;left:90px;right:90px">
      <div class="kicker" style="font-size:30px;color:#9aa3ad">${spec.grade ? 'What they said' : 'Expected at the time'}</div>
      <div class="serif" style="margin-top:14px;font-size:${spec.grade && lastTake.quote.length > 90 ? 44 : 54}px;line-height:1.25;font-weight:600">${esc(spec.grade ? `“${shownQuote(lastTake.quote)}”` : expected)}</div>
      <div class="kicker" style="margin-top:70px;font-size:30px;color:#ffcc33">What happened</div>
      <div class="serif" style="margin-top:14px;font-size:${spec.payoff ? 68 : 54}px;line-height:1.2;font-weight:800">${esc(spec.payoff ?? happened)}</div>
    </div>
    <div class="brand" style="bottom:200px"><img src="${logo}">${esc(site.name)}</div>
    <div style="position:absolute;bottom:120px;left:0;right:0;text-align:center;font:600 36px Inter,Arial,sans-serif;color:#ffcc33">${esc(site.domain)}</div>`);
  await browser.close();

  // ── Encode parts 2-4 ────────────────────────────────────────────────
  const still = (img: string, secs: number, outFile: string, vf: string) =>
    ff(['-loop', '1', '-t', String(secs), '-i', join(work, img), '-f', 'lavfi', '-t', String(secs), '-i', 'anullsrc=r=44100:cl=stereo',
      '-vf', `${vf},format=yuv420p`, '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-shortest', join(work, outFile)]);
  still('bumper.png', 1.6, 'bumper.mp4', `scale=${W}:${H}`);
  // Slow push in toward the notion box (page.png is 1080x1920).
  // Hold on the page for a beat, then zoom until the box fills the width.
  const k = 2 * 2.5; // page.png pixels per CSS pixel after the 2x upscale
  const zMax = Math.min(1.6, 432 / (box.width + 20));
  const cx = Math.round((box.x + box.width / 2) * k), cy = Math.round((box.y + box.height / 2) * k);
  const frames = Math.round(6.5 * FPS), hold = Math.round(1.2 * FPS);
  const z = `if(lt(on,${hold}),1,min(1+(on-${hold})/${frames - hold}*${(zMax - 1) * 1.6},${zMax}))`;
  still('page.png', 6.5, 'page.mp4',
    `scale=${W * 2}:${H * 2},zoompan=z='${z}':x='max(0,min(iw-iw/zoom,${cx}-iw/zoom/2))':y='max(0,min(ih-ih/zoom,${cy}-ih/zoom/2))':d=${frames}:s=${W}x${H}:fps=${FPS}`);
  still('verdict.png', 4.5, 'verdict.mp4', `scale=${W}:${H}`);

  // ── Join with short fades ───────────────────────────────────────────
  const parts = [...takeParts, 'bumper.mp4', 'page.mp4', 'verdict.mp4'];
  const durs = parts.map((p) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', join(work, p)]).toString()));
  const fade = 0.35;
  const inputs = parts.flatMap((p) => ['-i', join(work, p)]);
  let vf = '', af = '', vPrev = '[0:v]', aPrev = '[0:a]', t = durs[0];
  for (let i = 1; i < parts.length; i++) {
    const tr = i <= takeParts.length - 1 ? 'fade' : 'fadeblack';
    vf += `${vPrev}[${i}:v]xfade=transition=${tr}:duration=${fade}:offset=${(t - fade).toFixed(3)}[v${i}];`;
    af += `${aPrev}[${i}:a]acrossfade=d=${fade}[a${i}];`;
    vPrev = `[v${i}]`; aPrev = `[a${i}]`; t += durs[i] - fade;
  }
  mkdirSync(out, { recursive: true });
  const mp4 = join(out, `${name}.mp4`);
  ff([...inputs, '-filter_complex', (vf + af).replace(/;$/, ''), '-map', vPrev, '-map', aPrev,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', mp4]);
  ff(['-ss', String(Math.max(0, durs[0] - 0.5)), '-i', mp4, '-frames:v', '1', '-q:v', '3', join(out, `${name}.jpg`)]);
  writeFileSync(join(out, `${name}.txt`), [
    `Video: ${name}.mp4 (${t.toFixed(1)} s, ${W}x${H})`,
    `Narrative: https://${site.domain}/story-${spec.story}`,
    ...items.map(({ take }, k) => `Take${items.length > 1 ? ` ${k + 1}` : ''}: "${shownQuote(take.quote)}" (${take.speaker}, ${take.outlet}, ${take.date})`),
    `Expected: ${expected}`, `Happened: ${happened}`, ...(spec.payoff ? [`Payoff line: ${spec.payoff}`] : []), `Verdict: ${NOTION_VERDICTS[verdict]}`,
    ...items.map(({ clip }, k) => (clip ? `Clip ${k + 1}: ${clip.file} ${clip.start}-${clip.end}. Copyright: check who owns this footage before posting.` : `Take ${k + 1}: quote card, no footage.`)),
  ].join('\n') + '\n');
  rmSync(work, { recursive: true, force: true });
  console.log(`Made ${mp4.replace(ROOT + '/', '')} (${t.toFixed(1)} s)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
