import { bbref } from '../data/bbref';
import { finalsCalls, type FinalsPick } from '../data/finalsCalls';
import { franchises, nameMatches } from '../data/franchises';
import { sources } from '../data/sources';
import type { Source } from '../data/types';
import { endedFor } from './contenders';
import { records } from './bbref';

/*
 * The Finals block on a season page: who was expected to win the title before
 * the season and right before the Finals (src/data/finalsCalls.ts), against
 * who won (Basketball Reference). Where nothing is on record right before the
 * Finals, the team with the better regular-season record stands in, labeled.
 */

export type CallVerdict = 'held' | 'busted' | 'open';

/** One team picked at one moment, with every way it was picked (odds, GMs, press). */
export interface CallTeam {
  team: string;
  teamId?: string;
  picks: FinalsPick[];
  verdict: CallVerdict;
  /** How that team's season ended, e.g. "Lost in the second round to Dallas, 4-0". */
  ended?: string;
}

export interface FinalsBlock {
  season: number;
  /** The Finals as played: [winner, loser, result], if they have been. */
  finals?: [string, string, string];
  preseason: CallTeam[];
  /** "No clear favorite" from a period source, when there is no preseason pick. */
  preseasonNote?: { text: string; story?: string; source?: string };
  beforeFinals?: CallTeam;
  /** True when the before-the-Finals pick is the better record, not a source. */
  proxy: boolean;
  /** Sources behind the picks, for the list at the bottom. */
  sources: Source[];
  stories: string[];
}

const teamId = (team: string, season: number) =>
  Object.keys(franchises).find((id) => nameMatches(franchises[id], team, season));

function group(season: number, picks: FinalsPick[], champion?: string): CallTeam[] {
  const out: CallTeam[] = [];
  for (const p of picks) {
    let t = out.find((x) => x.team === p.team);
    if (!t) {
      t = {
        team: p.team, teamId: teamId(p.team, season), picks: [],
        verdict: champion ? (champion === p.team ? 'held' : 'busted') : 'open',
        ended: endedFor(season, p.team).ended,
      };
      out.push(t);
    }
    t.picks.push(p);
  }
  return out;
}

export function finalsOf(season: number): [string, string, string] | undefined {
  const f = bbref[season]?.playoffs?.find((s) => s[0] === 'Finals');
  return f ? [f[1], f[2], f[3]] : undefined;
}

/** The better regular-season record of the two finalists, or none when they tied. */
function betterRecord(season: number, finals: [string, string, string]): string | undefined {
  const rec = records(season);
  const a = rec.get(finals[0]);
  const b = rec.get(finals[1]);
  if (!a || !b || a.pct === b.pct) return undefined;
  return a.pct > b.pct ? a.team : b.team;
}

export function finalsBlock(season: number): FinalsBlock | undefined {
  const call = finalsCalls[season];
  const finals = finalsOf(season);
  if (!call && !finals) return undefined;
  const champion = finals?.[0];
  const preseason = group(season, call?.preseason ?? [], champion);
  let beforeFinals: CallTeam | undefined;
  let proxy = false;
  if (call?.beforeFinals) {
    beforeFinals = group(season, [call.beforeFinals], champion)[0];
  } else if (finals) {
    const better = betterRecord(season, finals);
    if (better) {
      const r = records(season).get(better)!;
      const other = records(season).get(better === finals[0] ? finals[1] : finals[0])!;
      proxy = true;
      beforeFinals = {
        team: better, teamId: teamId(better, season), verdict: better === champion ? 'held' : 'busted',
        picks: [{ team: better, basis: 'odds', detail: `Better record, ${r.wins}-${r.losses} to ${other.wins}-${other.losses}` }],
      };
    }
  }
  const preseasonNote = call?.preseasonNote;
  const all: { story?: string; source?: string }[] = [...(call?.preseason ?? []), ...(preseasonNote ? [preseasonNote] : []), ...(call?.beforeFinals ? [call.beforeFinals] : [])];
  const ids = [...new Set(all.map((p) => p.source).filter((s): s is string => !!s))];
  return {
    season, finals, preseason, preseasonNote, beforeFinals, proxy,
    sources: ids.map((id) => sources.find((s) => s.id === id)).filter((s): s is Source => !!s),
    stories: [...new Set(all.map((p) => p.story).filter((s): s is string => !!s))],
  };
}

/** How often the pick held, over every season with a Finals: before the season and right before the Finals. */
export function finalsCallRecord() {
  let pre = 0, preHeld = 0, fin = 0, finHeld = 0;
  for (const key of Object.keys(bbref)) {
    const b = finalsBlock(Number(key));
    if (!b?.finals) continue;
    if (b.preseason.length) { pre++; if (b.preseason.some((t) => t.verdict === 'held')) preHeld++; }
    if (b.beforeFinals && !b.proxy) { fin++; if (b.beforeFinals.verdict === 'held') finHeld++; }
  }
  return { pre, preHeld, fin, finHeld };
}
