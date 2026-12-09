import { bbref, type Series } from '../data/bbref';
import { contenders, type Billing, type ContenderNote } from '../data/contenders';
import { franchises, nameMatches } from '../data/franchises';
import { shortRound } from './teamSeasons';

/*
 * The Contenders list on a season page: each team's billing and why (typed in
 * src/data/contenders.ts) next to its record and how its season ended, both
 * worked out from the Basketball Reference snapshot.
 */

export const BILLING: Record<Billing, string> = {
  favorite: 'Favorite',
  contender: 'Contender',
  'dark-horse': 'Dark horse',
  'long-shot': 'Long shot',
};

export interface ContenderRow extends ContenderNote {
  teamId?: string;
  wins?: number;
  losses?: number;
  /** e.g. "Won the title, 4-2 over the Lakers" or "Lost the West Finals to Denver, 4-3". */
  ended?: string;
  champion: boolean;
}

const rank = (round: string) =>
  round === 'Finals' ? 5
    : /Tiebreaker/.test(round) ? 0
      : /Conference Finals|Division Finals/.test(round) || round === 'Semifinals' ? 4
        : /Semifinals/.test(round) ? 3
          : 2;

/** "Golden State Warriors" reads as "Golden State"; the two L.A. teams keep their nicknames. */
const short = (name: string) =>
  /^Los Angeles /.test(name) ? name.replace('Los Angeles', 'L.A.')
    : name.replace(/ (Trail Blazers|[^ ]+)$/, '') || name;

export function endedFor(start: number, team: string): { ended?: string; champion: boolean } {
  const series = (bbref[start]?.playoffs ?? []).filter((s: Series) => s[1] === team || s[2] === team)
    .sort((a, b) => rank(b[0]) - rank(a[0]));
  const top = series[0];
  if (!bbref[start]) return { ended: 'The season is still being played', champion: false };
  if (!top) {
    const played = bbref[start]?.standings?.some((g) => g.some((r) => typeof r !== 'string' && r[0] === team));
    return { ended: played ? 'Missed the playoffs' : undefined, champion: false };
  }
  const round = top[0] === 'Finals' ? 'the Finals' : `the ${shortRound(top[0]).replace(/ (First Round|Semifinals|Finals)$/, (m) => m.toLowerCase())}`;
  if (top[1] === team) {
    return top[0] === 'Finals'
      ? { ended: `Won the title, ${top[3]} over ${short(top[2])}`, champion: true }
      : { ended: `Won ${round}`, champion: false };
  }
  return { ended: `Lost in ${round} to ${short(top[1])}, ${top[3]}`, champion: false };
}

const ORDER: Billing[] = ['favorite', 'contender', 'dark-horse', 'long-shot'];

/** The season's contenders, favorites first (the order within each billing is kept). */
export function contenderRows(start: number): ContenderRow[] {
  const notes = [...(contenders[start] ?? [])].sort((a, b) => ORDER.indexOf(a.billed) - ORDER.indexOf(b.billed));
  return notes.map((n) => {
    let wins: number | undefined;
    let losses: number | undefined;
    for (const g of bbref[start]?.standings ?? []) {
      for (const r of g) if (typeof r !== 'string' && r[0] === n.team) [, wins, losses] = r;
    }
    const teamId = Object.keys(franchises).find((id) => nameMatches(franchises[id], n.team, start));
    return { ...n, teamId, wins, losses, ...endedFor(start, n.team) };
  });
}
