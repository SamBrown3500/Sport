import { searchAnswers, type SearchAnswer } from '../data/searchAnswers';
import { draftClasses, type DraftPick } from '../data/draftClasses';
import { bbSeason, records } from './bbref';
import { currentSeason, seasonLabel } from './seasons';
import type { Route } from './router';
import { finalsRows } from './guides';

/*
 * The short answer shown at the top of a page, for the question people type
 * into Google to find it. Hand-written answers (src/data/searchAnswers.ts)
 * come first; season, draft and year pages otherwise get one worked out from
 * the Basketball Reference snapshot, so every season and draft answers
 * "who won" and "who went first" outright.
 */

/** Basketball Reference team abbreviations, as used in draftClasses.ts. */
const TEAM: Record<string, string> = {
  ATL: 'Atlanta Hawks', BAL: 'Baltimore Bullets', BLB: 'Baltimore Bullets', BOS: 'Boston Celtics', BRK: 'Brooklyn Nets',
  BUF: 'Buffalo Braves', CAP: 'Capital Bullets', CHH: 'Charlotte Hornets', CHI: 'Chicago Bulls', CHO: 'Charlotte Hornets',
  CHP: 'Chicago Packers', CHS: 'Chicago Stags', CHZ: 'Chicago Zephyrs', CIN: 'Cincinnati Royals', CLE: 'Cleveland Cavaliers',
  DAL: 'Dallas Mavericks', DEN: 'Denver Nuggets', DET: 'Detroit Pistons', FTW: 'Fort Wayne Pistons', GSW: 'Golden State Warriors',
  HOU: 'Houston Rockets', IND: 'Indiana Pacers', INJ: 'Indianapolis Jets', INO: 'Indianapolis Olympians', KCK: 'Kansas City Kings',
  KCO: 'Kansas City-Omaha Kings', LAC: 'Los Angeles Clippers', LAL: 'Los Angeles Lakers', MEM: 'Memphis Grizzlies', MIA: 'Miami Heat',
  MIL: 'Milwaukee Bucks', MIN: 'Minnesota Timberwolves', MLH: 'Milwaukee Hawks', MNL: 'Minneapolis Lakers', NJN: 'New Jersey Nets',
  NOH: 'New Orleans Hornets', NOJ: 'New Orleans Jazz', NOK: 'New Orleans/Oklahoma City Hornets', NOP: 'New Orleans Pelicans',
  NYK: 'New York Knicks', OKC: 'Oklahoma City Thunder', ORL: 'Orlando Magic', PHI: 'Philadelphia 76ers', PHO: 'Phoenix Suns',
  PHW: 'Philadelphia Warriors', PIT: 'Pittsburgh Ironmen', POR: 'Portland Trail Blazers', PRO: 'Providence Steamrollers',
  ROC: 'Rochester Royals', SAC: 'Sacramento Kings', SAS: 'San Antonio Spurs', SDC: 'San Diego Clippers', SDR: 'San Diego Rockets',
  SEA: 'Seattle SuperSonics', SFW: 'San Francisco Warriors', STB: 'St. Louis Bombers', STL: 'St. Louis Hawks', SYR: 'Syracuse Nationals',
  TOR: 'Toronto Raptors', TRH: 'Toronto Huskies', TRI: 'Tri-Cities Blackhawks', UTA: 'Utah Jazz', VAN: 'Vancouver Grizzlies',
  WAS: 'Washington Wizards', WSB: 'Washington Bullets', WSC: 'Washington Capitols',
};

/** A team's full name from its abbreviation in a given draft year (Charlotte was the Bobcats from 2004 to 2014). */
export function teamName(abbr: string, year: number): string {
  if (abbr === 'CHA') return year <= 2013 ? 'Charlotte Bobcats' : 'Charlotte Hornets';
  return TEAM[abbr] ?? abbr;
}

/** "a, b and c" */
const list = (parts: string[]) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`);

/** Draft years we have Basketball Reference data for, oldest first. */
export const draftYears = Object.keys(draftClasses).map(Number).sort((a, b) => a - b);
export const isDraftYear = (y: number) => !!draftClasses[y]?.picks.length;

/** The No. 1 pick and the best career in the class (by win shares). */
export function draftHeadline(year: number): { first?: DraftPick; best?: DraftPick } {
  const picks = draftClasses[year]?.picks ?? [];
  // A class's best career only means something once it has played a few seasons.
  const settled = year <= currentSeason() - 4;
  return { first: picks.find((p) => p[0] === 1), best: settled ? picks.find((p) => p[6] === 1 && (p[5] ?? 0) > 0) : undefined };
}

/** The Finals and the season's awards, from Basketball Reference. */
export function seasonResult(start: number) {
  const bb = bbSeason(start);
  const finals = bb?.playoffs?.find((s) => s[0] === 'Finals');
  const best = [...records(start).values()].sort((a, b) => b.pct - a.pct)[0];
  return { finals, mvp: bb?.mvp?.[0], second: bb?.mvp?.[1], roy: bb?.roy?.[0], best };
}

const pick = (p: DraftPick, year: number) => `${p[2]}${p[3] ? ` (${p[3]})` : ''}, taken No. ${p[0]} by the ${teamName(p[1], year)}`;

function draftAnswer(year: number): SearchAnswer | undefined {
  const { first, best } = draftHeadline(year);
  if (!first) return undefined;
  const roy = bbSeason(year)?.roy?.[0];
  const parts = [`The ${teamName(first[1], year)} took ${first[2]}${first[3] ? ` out of ${first[3]}` : ''} with the first pick of the ${year} NBA draft.`];
  if (best && best !== first) parts.push(`The best career in the class, by win shares, belonged to ${best[0] ? pick(best, year) : `${best[2]}, a ${teamName(best[1], year)} pick after the first round`}.`);
  else if (best === first) parts.push(`${first[2]} also had the best career in the class, by win shares.`);
  if (roy) parts.push(`${roy[1]} was Rookie of the Year in the ${seasonLabel(year)} season that followed.`);
  return {
    question: `Who went No. 1 in the ${year} NBA draft?`,
    answer: parts.join(' '),
    links: [[`${seasonLabel(year)} NBA season`, `nba-season-${year}`], ['Every NBA draft', 'nba-drafts']],
  };
}

function seasonAnswer(start: number): SearchAnswer | undefined {
  const { finals, mvp, second, roy, best } = seasonResult(start);
  if (!finals) return undefined;
  const [, winner, loser, result] = finals;
  const label = seasonLabel(start);
  const sentences = [
    `The ${winner} won the ${label} title, beating the ${loser} ${result} in the ${start + 1} Finals.`,
    best && `The ${best.team} had the best regular-season record at ${best.wins}-${best.losses}.`,
    mvp && `${mvp[1]} was MVP${second ? `, ahead of ${second[1]}` : ''}.`,
    roy && `${roy[1]} was Rookie of the Year.`,
  ].filter((f): f is string => !!f);
  return {
    question: `Who won the ${start + 1} NBA championship?`,
    answer: sentences.join(' '),
    links: isDraftYear(start) ? [[`${start} NBA draft`, `nba-draft-${start}`], ['Who was favored every Finals', 'nba-finals-favorites-every-year']] : [['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  };
}

function yearAnswer(year: number): SearchAnswer | undefined {
  const { finals, mvp } = seasonResult(year - 1);
  const { first } = draftHeadline(year);
  const facts = [
    finals && `the ${finals[1]} beat the ${finals[2]} ${finals[3]} in the Finals`,
    mvp && `${mvp[1]} was MVP of the ${seasonLabel(year - 1)} season`,
    first && `the ${teamName(first[1], year)} took ${first[2]} first in the draft`,
  ].filter((f): f is string => !!f);
  if (!facts.length) return undefined;
  return {
    question: `What happened in the NBA in ${year}?`,
    answer: `In ${year}, ${list(facts)}. Below is everything people were saying at the time, month by month.`,
    links: [
      ...(finals ? [[`${seasonLabel(year - 1)} NBA season`, `nba-season-${year - 1}`] as [string, string]] : []),
      ...(bbSeason(year) || isDraftYear(year) ? [[`${seasonLabel(year)} NBA season`, `nba-season-${year}`] as [string, string]] : []),
      ...(first ? [[`${year} NBA draft`, `nba-draft-${year}`] as [string, string]] : []),
    ],
  };
}

/** The page key of a route that can carry an answer. */
export function answerKey(route: Route): string | undefined {
  switch (route.page) {
    case 'story': return `story-${route.id}`;
    case 'move': return `move-${route.id}`;
    case 'season': return `nba-season-${route.start}`;
    case 'draft': return `nba-draft-${route.year}`;
    case 'guide': return route.id;
    case 'year': return `year-${route.year}`;
    default: return undefined;
  }
}

/** "Who was favored every Finals": the latest champion and how often the favorite held. */
function finalsFavoritesAnswer(base: SearchAnswer): SearchAnswer {
  const rows = finalsRows();
  const latest = rows[0];
  const parts = [
    latest && `The latest champions are the ${latest.winner}, who beat the ${latest.loser} ${latest.result} in the ${latest.season + 1} Finals.`,
    `Below is every season since 1946-47: who was expected to win the title, who actually did, and whether that expectation held or busted.`,
  ].filter(Boolean);
  return { ...base, answer: parts.join(' ') };
}

/** The answer box for a page, if it has one. */
export function answerFor(route: Route): SearchAnswer | undefined {
  const key = answerKey(route);
  if (key === 'nba-finals-favorites-every-year' && searchAnswers[key]) return finalsFavoritesAnswer(searchAnswers[key]);
  if (key && searchAnswers[key]) return searchAnswers[key];
  switch (route.page) {
    case 'season': return seasonAnswer(route.start);
    case 'draft': return draftAnswer(route.year);
    case 'year': return yearAnswer(route.year);
    default: return undefined;
  }
}
