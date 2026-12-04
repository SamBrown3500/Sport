// Turns the Basketball Reference player-stats snapshot pulled in the built-in browser
// into src/data/playerStats.ts. The snapshot is compact text, one player per line:
//   index=bbrefId#row~row~...   (index = position in people.json)
// and each row is startYear|team|G|PTS|TRB|AST|FG%|3P%|PER|WS|awards|league|round|opp|result
// with FG%/3P% missing the leading '.', league '' for NBA, results like 'W4-3' and
// trailing empty fields trimmed. "Did not play" seasons are startYear|Did not play - reason.
// Usage: node scripts/build-player-stats.mjs <snapshot.txt> <people.json>
import { readFileSync, writeFileSync } from 'fs';
const [snap, peopleFile] = process.argv.slice(2);
const res = Object.fromEntries(readFileSync(snap, 'utf8').split('\n').filter(Boolean).map((l) => {
  const k = l.indexOf('=');
  return [l.slice(0, k), l.slice(k + 1)];
}));
const season = (y) => `${y}-${String((+y + 1) % 100).padStart(2, '0')}`;
const pct = (v) => (/^\d{3}$/.test(v) ? '.' + v : v);
const LEAGUE = { '': 'NBA', '2LG': 'NBA/ABA' };
const people = JSON.parse(readFileSync(peopleFile, 'utf8')); // [[id, name, ...], ...] in the order used for matching
const out = {};
for (const [i, v] of Object.entries(res)) {
  const [bbref, body] = v.split('#');
  const rows = body ? body.split('~').map((r) => {
    const f = r.split('|');
    while (f.length < 15) f.push('');
    f[0] = season(f[0]);
    f[6] = pct(f[6]);
    f[7] = pct(f[7]);
    f[11] = LEAGUE[f[11]] ?? f[11];
    f[14] = f[14].replace(/^([WL])(\d+-\d+)$/, '$1 ($2)');
    while (f.length > 12 && f[f.length - 1] === '') f.pop();
    return f.length < 12 ? [...f, ...Array(12 - f.length).fill('')] : f;
  }) : [];
  out[people[+i][0]] = { bbref, rows };
}
const src = readFileSync('src/data/playerStats.ts', 'utf8').replace(/export const playerStats[^]*$/, '');
writeFileSync('src/data/playerStats.ts', src + 'export const playerStats: Record<string, { bbref: string; rows: StatRow[] }> = {\n' +
  Object.entries(out).sort().map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n') + '\n};\n');
console.log(Object.keys(out).length, 'players');
