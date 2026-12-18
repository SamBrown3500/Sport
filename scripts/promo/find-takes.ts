/*
 * Find analyst takes in a transcript that the site has already graded.
 *
 *   npm run promo:find -- <transcript.md|.json> [--date YYYY-MM-DD] [--all]
 *
 * Reads a timed transcript (our sources/transcripts format, Supadata JSON or a
 * YouTube caption JSON), and scores every stretch of it against the site's
 * preconceived notions (src/data/notions.ts) that went "busted" or "partly
 * right": the stretch must name a player or team from that narrative AND sound
 * like a prediction ("will win", "in six", "favorite", "bust"...). --date is
 * when the video came out; it keeps matches to narratives from around then.
 * --all includes notions where the consensus held.
 *
 * It prints the best matches with their timestamps and writes
 * promo/out/<transcript-name>.candidates.json. Copy one into a spec
 * (promo/specs/*.json) to make the video. Nothing here is quoted on the site.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { notions } from '../../src/data/notions';
import { getPlayer, getStory, getTeam } from '../../src/lib/db';
import { ROOT, readTranscript, stamp, type Segment } from './shared';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const dateArg = args[args.indexOf('--date') + 1];
const includeHeld = args.includes('--all');
if (!file) {
  console.error('Usage: npm run promo:find -- <transcript.md|.json> [--date YYYY-MM-DD] [--all]');
  process.exit(1);
}

const CUES = /\b(will win|gonna win|going to win|win (it|the title|the finals|the east|the west|mvp)|in (four|five|six|seven|4|5|6|7)\b|favou?rites?|favou?red|lock|guarantee|no chance|no way|bust|can'?t win|won'?t (win|make)|not a contender|contenders?|pretenders?|overrated|underrated|sleeper|mark my words|i'?m (picking|taking)|my pick|i (like|have|got) the|steal|reach|best player|next (jordan|lebron)|dynasty|three-?peat|title favorite|odds|bet)\b/gi;

const lastName = (n: string) => n.split(' ').slice(-1)[0];
const nickname = (n: string) => (/Trail Blazers$/.test(n) ? 'Blazers' : lastName(n));
const words = (s: string) => s.toLowerCase();

interface Target { story: string; date: string; verdict: string; expected: string; happened: string; names: string[] }
const targets: Target[] = [];
for (const [id, [expected, happened, verdict]] of Object.entries(notions)) {
  if (verdict === 'open' || (verdict === 'held' && !includeHeld)) continue;
  const st = getStory(id);
  if (!st) continue;
  const names = new Set<string>();
  for (const p of st.players) { const pl = getPlayer(p); if (pl) { names.add(pl.name); names.add(lastName(pl.name)); } }
  for (const t of st.teams) { const tm = getTeam(t); if (tm) { names.add(nickname(tm.name)); tm.aliases?.forEach((a) => names.add(a)); } }
  targets.push({ story: id, date: st.date, verdict, expected, happened, names: [...names].filter((n) => n.length > 2) });
}

const segs = readTranscript(file);
// Look at each segment with its neighbor, so a take split across lines still counts.
const windows: Segment[] = segs.map((s, i) => ({ start: s.start, end: segs[i + 1]?.end ?? s.end, text: `${s.text} ${segs[i + 1]?.text ?? ''}`.trim() }));

const days = (a: string, b: string) => Math.abs(Date.parse(a.padEnd(10, '-01').slice(0, 10)) - Date.parse(b)) / 864e5;

interface Hit { story: string; at: string; end: string; score: number; names: string[]; cues: string[]; text: string; expected: string; happened: string; verdict: string }
const hits: Hit[] = [];
for (const w of windows) {
  const cues = [...new Set((w.text.match(CUES) ?? []).map(words))];
  if (!cues.length) continue;
  for (const t of targets) {
    if (dateArg && days(t.date, dateArg) > 400) continue;
    const found = t.names.filter((n) => new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(w.text));
    if (!found.length) continue;
    const score = found.length * 2 + cues.length;
    if (score < 3) continue;
    hits.push({ story: t.story, at: stamp(w.start), end: stamp(w.end), score, names: found, cues, text: w.text, expected: t.expected, happened: t.happened, verdict: t.verdict });
  }
}
hits.sort((a, b) => b.score - a.score);
// One best stretch per narrative, top 15.
const best = hits.filter((h, i) => hits.findIndex((x) => x.story === h.story) === i).slice(0, 15);

if (!best.length) console.log('No takes matched a graded narrative. Try without --date, or with --all.');
for (const h of best) {
  console.log(`\n[${h.at}-${h.end}] score ${h.score}  →  story-${h.story}  (${h.verdict})`);
  console.log(`  said:     "${h.text.slice(0, 260)}${h.text.length > 260 ? '…' : ''}"`);
  console.log(`  expected: ${h.expected}`);
  console.log(`  happened: ${h.happened}`);
}
const outDir = join(ROOT, 'promo/out');
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${basename(file).replace(/\.[^.]+$/, '')}.candidates.json`);
writeFileSync(out, JSON.stringify(best, null, 2));
console.log(`\n${best.length} candidates saved to ${out.replace(ROOT + '/', '')}. Check each one by watching the clip: a match is a lead, not proof.`);
