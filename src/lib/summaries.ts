import { draftClasses } from '../data/draftClasses';
import { draftNotes } from '../data/draftNotes';
import { VERDICTS } from '../data/draftTakes';
import { getPlayer, players, storiesForPlayer } from './db';
import { draftHeadline, teamName } from './answers';
import { headline, notionsIn, verdictCounts, type StoryNotion } from './notions';
import { statsFor } from './playerStats';
import { seasonOf } from './seasons';

/*
 * One-paragraph openings for draft and player pages, worked out from what is
 * already on the site: the Basketball Reference draft classes, the Draft
 * Drama pick list (src/data/draftNotes.ts) and each page's preconceived
 * notions. Nothing here is typed in by hand, and each page gets text no other
 * page has, which helps Google tell the pages apart.
 */

const plain = (n: string) => n.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.']/g, '').toLowerCase().trim();
const ordinal = (n: number) => `${n}${n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'}`;
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const times = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
const pickLabel = (pick: number | null) => (pick ? `No. ${pick}` : 'after the first round');

/* ── Where a player was drafted ───────────────────────────────────────── */

export interface DraftSpot { year: number; pick: number | null; team: string }

let byName: Map<string, DraftSpot[]> | undefined;
function draftIndex() {
  if (byName) return byName;
  byName = new Map();
  for (const [y, c] of Object.entries(draftClasses)) {
    for (const p of c?.picks ?? []) {
      const k = plain(p[2]);
      byName.set(k, [...(byName.get(k) ?? []), { year: +y, pick: p[0], team: p[1] }]);
    }
  }
  return byName;
}

/**
 * The draft a player came out of, when the Basketball Reference class lists
 * him. A name has to match exactly one pick, and when the player has stats on
 * file his first season has to come within four years of that draft, so two
 * players who share a name are never mixed up.
 */
export function draftOf(id: string): DraftSpot | undefined {
  const p = getPlayer(id);
  if (!p) return undefined;
  const hits = [p.name, ...(p.aliases ?? [])].flatMap((n) => draftIndex().get(plain(n)) ?? []);
  const uniq = hits.filter((h, i) => hits.findIndex((x) => x.year === h.year && x.pick === h.pick) === i);
  if (uniq.length !== 1) return undefined;
  const spot = uniq[0];
  const stats = statsFor(id);
  if (stats.length) {
    const debut = Math.min(...stats.map((s) => s.season));
    if (debut < spot.year || debut > spot.year + 4) return undefined;
  } else {
    // Coaches and executives without stats: only trust the match if his
    // narratives start no earlier than the draft.
    const first = Math.min(...storiesForPlayer(id).map(seasonOf));
    if (first < spot.year) return undefined;
  }
  return spot;
}

export const draftSpotText = (d: DraftSpot) =>
  `${d.pick ? `No. ${d.pick} pick` : 'Drafted'} by the ${teamName(d.team, d.year)} in the ${d.year} draft`;

/* ── Draft page opening ───────────────────────────────────────────────── */

/** "On draft night ...; how it turned out ...; the best career came from ..." for one draft. */
export function draftSummary(year: number): string | undefined {
  const cls = draftClasses[year];
  if (!cls?.picks.length) return undefined;
  const { first, best } = draftHeadline(year);
  const notes = draftNotes[year] ?? [];
  const parts: string[] = [];

  if (first) {
    const note = notes.find((n) => plain(n.player) === plain(first[2]));
    const billing = note && (note.billed === 'consensus' || note.billed === 'favored' || note.billed === 'doubted' || note.billed === 'project')
      ? ` (${VERDICTS[note.billed].toLowerCase()} on draft night)`
      : '';
    parts.push(`The ${teamName(first[1], year)} took ${first[2]} first overall${billing}.`);
  }

  const hyped = notes.filter((n) => n.billed === 'consensus' || n.billed === 'favored');
  const sleepers = notes.filter((n) => n.billed !== 'consensus' && n.billed !== 'favored');
  if (hyped.length) {
    const missed = hyped.filter((n) => n.turned === 'bust' || n.turned === 'fell-short').length;
    const held = hyped.filter((n) => n.turned === 'lived-up').length;
    const open = hyped.filter((n) => n.turned === 'too-soon').length;
    const bits = [
      held && `${held} lived up to it`,
      missed && `${missed} ${missed === 1 ? 'was a bust or fell short' : 'were busts or fell short'}`,
      open && `${open} ${open === 1 ? 'is' : 'are'} too soon to judge`,
    ].filter(Boolean) as string[];
    const list = bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits[bits.length - 1]}` : bits[0];
    parts.push(hyped.length === 1
      ? `The one pick billed as a sure thing or favorite at the time ${held ? 'lived up to it' : missed ? 'was a bust or fell short' : 'is too soon to judge'}.`
      : `Of the ${hyped.length} picks billed as sure things or favorites at the time, ${list}.`);
  }
  const steals = sleepers.filter((n) => n.turned === 'steal');
  const bestIsSteal = !!best && best !== first && steals.some((n) => plain(n.player) === plain(best[2]));
  if (steals.length) {
    const names = steals.map((n) => n.player);
    parts.push(`${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} were` : `${names[0]} was`} taken with modest hopes or doubts and turned out to be ${names.length > 1 ? 'steals' : 'a steal'}.`);
  }

  if (best && first && bestIsSteal) {
    const rank = first[6] ? `, ahead of the No. 1 pick, who ranked ${ordinal(first[6])}` : '';
    parts.push(`${steals.length > 1 ? best[2] : 'He'} went ${pickLabel(best[0])} to the ${teamName(best[1], year)} and had the best career in the class, with ${(best[5] ?? 0).toFixed(1)} career win shares${rank}.`);
  } else if (best && first) {
    if (best === first) {
      parts.push(`${first[2]} also had the best career in the class, with ${(best[5] ?? 0).toFixed(1)} career win shares.`);
    } else {
      const rank = first[6] ? `, while the No. 1 pick ranked ${ordinal(first[6])} in the class` : first[4] === 0 ? ', while the No. 1 pick never played in the NBA' : '';
      parts.push(`The best career came from ${best[2]}, taken ${pickLabel(best[0])} by the ${teamName(best[1], year)}, with ${(best[5] ?? 0).toFixed(1)} career win shares${rank}.`);
    }
  }
  parts.push(`The draft ran ${cls.n} picks.`);
  return parts.join(' ');
}

/* ── Player page opening ──────────────────────────────────────────────── */

const lastName = (name: string) => name.split(' ').slice(-1)[0];

/** The prediction about a player that missed (or held) most clearly: one that names him, oldest first. */
function keyNotion(name: string, list: StoryNotion[], verdict: 'busted' | 'held'): StoryNotion | undefined {
  const pool = list.filter((n) => n.verdict === verdict).sort((a, b) => seasonOf(a.story) - seasonOf(b.story));
  return pool.find((n) => n.expected.includes(lastName(name))) ?? pool[0];
}

export interface PlayerSummary {
  /** The whole opening, draft first. */
  text: string;
  /** The opening without the draft sentence (the page shows that one as a link). */
  rest: string;
  /** A Google description: the tally, then the biggest miss. */
  short: string;
  draft?: DraftSpot;
}

/** "The consensus on X was busted 13 times in 22 ... biggest miss ..." for one player. */
export function playerSummary(id: string): PlayerSummary | undefined {
  const p = getPlayer(id);
  if (!p) return undefined;
  const list = storiesForPlayer(id);
  const notes = notionsIn(list);
  const draft = draftOf(id);
  const lead = draft ? `${draftSpotText(draft)}.` : '';
  const parts: string[] = [];
  if (!notes.length) return draft ? { text: lead, rest: '', short: `${lead} What people expected of ${p.name} at the time, season by season, against what happened.`, draft } : undefined;
  const c = verdictCounts(notes);
  const judged = c.held + c.busted + c.mixed;
  if (judged) {
    const bits = [
      c.busted && `busted ${times(c.busted)}`,
      c.mixed && `was partly right ${times(c.mixed)}`,
      c.held && `held ${times(c.held)}`,
    ].filter(Boolean) as string[];
    const list2 = bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits[bits.length - 1]}` : bits[0];
    parts.push(judged === 1
      ? `In the one prediction on file involving ${p.name}, the consensus at the time ${list2.replace(' once', '')}.`
      : `In ${judged} predictions on file involving ${p.name}, the consensus at the time ${list2}.`);
  }
  if (c.open) parts.push(`${plural(c.open, 'call is', 'calls are')} still open.`);
  const miss = keyNotion(p.name, notes, 'busted');
  const call = miss ? undefined : keyNotion(p.name, notes, 'held');
  if (miss) parts.push(`Biggest miss: ${headline(miss.story)}`);
  else if (call) parts.push(`Best call: ${headline(call.story)}`);
  const rest = parts.join(' ').replace(/([^.!?])$/, '$1.');
  const key = miss ?? call;
  const tally = !judged ? '' : judged === 1
    ? `: the one call on file ${c.busted ? 'busted' : c.held ? 'held' : 'was partly right'}`
    : `: the consensus ${c.busted ? `busted on ${c.busted}` : `held on ${c.held}`} of ${judged} calls`;
  const short = `What people expected of ${p.name} vs. what happened${tally}.${key ? ` ${headline(key.story)}` : ''}`;
  return { text: lead ? `${lead} ${rest}` : rest, rest, short, draft };
}

/** Players with a page on the site who came out of a draft, by pick. */
export function playersFromDraft(year: number): { id: string; name: string; spot: DraftSpot }[] {
  return players
    .map((p) => ({ id: p.id, name: p.name, spot: draftOf(p.id) }))
    .filter((x): x is { id: string; name: string; spot: DraftSpot } => x.spot?.year === year)
    .sort((a, b) => (a.spot.pick ?? 999) - (b.spot.pick ?? 999));
}
