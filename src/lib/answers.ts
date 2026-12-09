import { searchAnswers, type SearchAnswer } from '../data/searchAnswers';
import { draftClasses, type DraftPick } from '../data/draftClasses';
import { bbSeason, records } from './bbref';
import { currentSeason, seasonLabel } from './seasons';
import type { Route } from './router';
import { finalsRows } from './guides';
import { finalsCallRecord } from './finalsCalls';
import { storiesInSeason } from './db';
import { headline, notionsIn, type StoryNotion } from './notions';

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


const lastName = (name: string) => name.split(' ').slice(-1)[0];
const mentions = (text: string, name: string) => text.includes(lastName(name));
const notionText = (n: StoryNotion) => `${n.expected} ${n.happened}`;

/*
 * Season and draft answers are the narrative first (what people expected,
 * from the season's preconceived notions, then what happened), with the
 * Basketball Reference result added only when the narrative leaves it out.
 * Pages with no narrative on file get no answer box.
 */

function draftAnswer(year: number): SearchAnswer | undefined {
  const { first } = draftHeadline(year);
  const list = notionsIn(storiesInSeason(year).filter((s) => s.categories?.includes('draft-drama') && !/^gm-survey-/.test(s.id)));
  if (!first || !list.length) return undefined;
  const n = list.find((x) => mentions(notionText(x), first[2])) ?? list[0];
  const text = notionText(n);
  return {
    question: `Who went No. 1 in the ${year} NBA draft, and how did it turn out?`,
    answer: mentions(text, first[2]) ? text : `${text} The ${teamName(first[1], year)} took ${first[2]} with the first pick.`,
    links: [[headline(n.story), `story-${n.story.id}`], [`${seasonLabel(year)} NBA season`, `nba-season-${year}`], ['Every NBA draft', 'nba-drafts']],
  };
}

function seasonAnswer(start: number): SearchAnswer | undefined {
  const row = finalsRows().find((r) => r.season === start);
  if (!row?.notion) return undefined;
  const text = notionText(row.notion);
  const named = row.winner.split(' ').some((w) => w.length > 3 && text.includes(w));
  const champion = named ? '' : ` The ${row.winner} beat the ${row.loser} ${row.result} in the Finals.`;
  return {
    question: `Who was supposed to win the ${start + 1} NBA title, and who did?`,
    answer: `${text}${champion}`,
    links: [
      [headline(row.notion.story), `story-${row.notion.story.id}`],
      ...(isDraftYear(start) ? [[`${start} NBA draft`, `nba-draft-${start}`] as [string, string]] : []),
      ['Who was favored every Finals', 'nba-finals-favorites-every-year'],
    ],
  };
}

/** The page key of a route that can carry an answer. */
export function answerKey(route: Route): string | undefined {
  switch (route.page) {
    case 'story': return `story-${route.id}`;
    case 'move': return `move-${route.id}`;
    case 'player': return `player-${route.id}`;
    case 'season': return `nba-season-${route.start}`;
    case 'draft': return `nba-draft-${route.year}`;
    case 'guide': return route.id;
    default: return undefined;
  }
}

/** "Who was favored every Finals": the latest champion and how often the favorite held. */
function finalsFavoritesAnswer(base: SearchAnswer): SearchAnswer {
  const rows = finalsRows();
  const recent = rows.find((r) => r.notion);
  const parts = [
    recent && `In ${seasonLabel(recent.season)}: ${notionText(recent.notion!)}`,
    (() => {
      const r = finalsCallRecord();
      return `The preseason favorite won the title in ${r.preHeld} of ${r.pre} seasons with a pick on record, and the team favored right before the Finals won ${r.finHeld} of ${r.fin}.`;
    })(),
    'Below is every season since 1946-47: who was expected to win the title before the season and right before the Finals, who actually won, and whether the pick held or busted.',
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
    default: return undefined;
  }
}
