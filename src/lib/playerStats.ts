import { playerStats, type StatRow } from '../data/playerStats';

/*
 * Season stats, awards and playoff finishes for players, from the Basketball
 * Reference snapshot in src/data/playerStats.ts. Nothing here is typed in by hand.
 */

export interface SeasonStats {
  season: number;
  team: string;
  g: string; pts: string; trb: string; ast: string; fg: string; fg3: string; per: string; ws: string;
  awards: string;
  league: string;
  playoff?: [round: string, opponent: string, result: string];
}

const toStats = (r: StatRow): SeasonStats => ({
  season: Number(r[0].slice(0, 4)),
  team: r[1], g: r[2], pts: r[3], trb: r[4], ast: r[5], fg: r[6], fg3: r[7], per: r[8], ws: r[9],
  awards: r[10], league: r[11],
  playoff: r[12] ? [r[12], r[13] ?? '', r[14] ?? ''] : undefined,
});

/** A player's seasons, oldest first (empty when the player has no stats on file, e.g. coaches). */
export const statsFor = (id: string): SeasonStats[] => (playerStats[id]?.rows ?? []).map(toStats);

/** The Basketball Reference page for a player, when one is on file. */
export const bbrefPlayerUrl = (id: string): string | undefined => {
  const b = playerStats[id]?.bbref;
  return b ? `https://www.basketball-reference.com/players/${b[0]}/${b}.html` : undefined;
};

export const ordinal = (n: number) => n + ((n % 100 > 10 && n % 100 < 14) ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'));

const AWARD_NAMES: Record<string, string> = {
  MVP: 'MVP', ROY: 'Rookie of the Year', DPOY: 'Defensive Player of the Year', SMOY: 'Sixth Man of the Year', '6MOY': 'Sixth Man of the Year',
  MIP: 'Most Improved Player', CPOY: 'Clutch Player of the Year', 'Finals MVP': 'Finals MVP', 'ABA Playoffs': 'ABA Playoffs MVP',
};

export interface Award { label: string; top?: boolean; minor?: boolean }

/** Basketball Reference's award codes (e.g. "MVP-1,AS,NBA1,DEF2") in plain words, wins first. */
export function awardsFor(row: SeasonStats): Award[] {
  const out: Award[] = [];
  for (const raw of row.awards.split(',').map((c) => c.trim()).filter(Boolean)) {
    let m: RegExpMatchArray | null;
    if (raw === 'AS') out.push({ label: 'All-Star' });
    else if ((m = raw.match(/^NBA(\d)$/))) out.push({ label: `All-NBA ${ordinal(+m[1])} team` });
    else if ((m = raw.match(/^ABA(\d)$/))) out.push({ label: `All-ABA ${ordinal(+m[1])} team` });
    else if ((m = raw.match(/^DEF(\d)$/))) out.push({ label: `All-Defensive ${ordinal(+m[1])} team` });
    else if ((m = raw.match(/^ROOK(\d)$/))) out.push({ label: `All-Rookie ${ordinal(+m[1])} team` });
    else if ((m = raw.match(/^(.+)-(\d+)$/)) && AWARD_NAMES[m[1]]) {
      const name = AWARD_NAMES[m[1]];
      out.push(+m[2] === 1 ? { label: name, top: true } : { label: `${ordinal(+m[2])} in ${name} voting`, minor: true });
    }
  }
  return out.sort((a, b) => Number(!!b.top) - Number(!!a.top) || Number(!!a.minor) - Number(!!b.minor));
}

const ROUNDS: Record<string, string> = {
  FIN: 'the Finals', ECF: 'the East finals', WCF: 'the West finals', ECS: 'the East semifinals', WCS: 'the West semifinals',
  EC1: 'the East first round', WC1: 'the West first round', DF: 'the division finals', DSF: 'the division semifinals',
  ESF: 'the East semifinals', WSF: 'the West semifinals', EDF: 'the East division finals', WDF: 'the West division finals',
  EDS: 'the East division semifinals', WDS: 'the West division semifinals', QF: 'the quarterfinals', SF: 'the semifinals', SMI: 'the semifinals',
  CDS: 'the Central division semifinals', EDR: 'the East division playoffs', WDR: 'the West division playoffs',
};

/** How the player's playoffs ended that season, in words. */
export function playoffLine(row: SeasonStats): { head: string; rest: string; won: boolean } | undefined {
  if (!row.playoff) return row.g && Number(row.g) > 0 ? { head: 'No playoffs', rest: '', won: false } : undefined;
  const [round, opp, result] = row.playoff;
  const won = result.startsWith('W');
  const score = result.replace(/^[WL]\s*\(?|\)$/g, '');
  const where = ROUNDS[round] ?? round;
  if (round === 'FIN') return won
    ? { head: 'Won the title', rest: `: beat ${opp} ${score} in the Finals`, won: true }
    : { head: 'Lost in the Finals', rest: ` to ${opp}, ${score}`, won: false };
  return won
    ? { head: `Won in ${where}`, rest: ` against ${opp}, ${score}`, won: false }
    : { head: `Out in ${where}`, rest: `: lost to ${opp}, ${score}`, won: false };
}

/** Career totals worth a badge, counted from the season rows: titles, MVPs, Finals MVPs, All-Star and All-NBA picks. */
export function careerHighlights(rows: SeasonStats[]): string[] {
  const count = (test: (code: string) => boolean) => rows.filter((r) => r.awards.split(',').some((c) => test(c.trim()))).length;
  const titles = rows.filter((r) => r.playoff?.[0] === 'FIN' && r.playoff[2].startsWith('W')).length;
  const items: [number, string][] = [
    [titles, 'title'], [count((c) => c === 'MVP-1'), 'MVP'], [count((c) => c === 'Finals MVP-1'), 'Finals MVP'],
    [count((c) => c === 'AS'), 'All-Star'], [count((c) => /^NBA\d$/.test(c)), 'All-NBA'], [count((c) => /^ABA\d$/.test(c)), 'All-ABA'],
    [count((c) => /^DEF\d$/.test(c)), 'All-Defensive'], [count((c) => c === 'DPOY-1'), 'Defensive Player of the Year'],
  ];
  const out = items.filter(([n]) => n > 0).map(([n, label]) => (n > 1 ? `${n}x ${label}${label === 'title' ? 's' : ''}` : label === 'title' ? '1 title' : label));
  if (rows.some((r) => r.awards.split(',').includes('ROY-1'))) out.push(`Rookie of the Year (${rows.find((r) => r.awards.split(',').includes('ROY-1'))!.season + 1})`);
  return out;
}
