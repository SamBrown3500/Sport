import { searchAnswers, type SearchAnswer } from '../data/searchAnswers';
import { draftNotes } from '../data/draftNotes';
import { draftClasses, type DraftPick } from '../data/draftClasses';
import { bbSeason, records } from './bbref';
import { currentSeason, seasonLabel } from './seasons';
import type { Route } from './router';
import { failedFavoriteRows, finalsRows, mvpFavoriteRecord, mvpFavoriteRows, numberOneRecord, numberOneRows, titleMissRows, draftOutcomeRows,
  bestRecordRecord, bestRecordRows, finalsUpsetRows, turnRows, type TurnRow } from './guides';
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


const plainName = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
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
  // Say who went first, then his story: the notion that is about him, else his draft-night note, else the draft's own notion.
  const about = list.find((x) => mentions(x.expected.slice(0, 80), first[2]));
  const note = about ? undefined : draftNotes[year]?.find((d) => plainName(d.player) === plainName(first[2]));
  const n = about ?? list.find((x) => x.story.id === note?.story) ?? list[0];
  const text = note ? `${note.expected} ${note.happened}` : notionText(n);
  return {
    question: `Who went No. 1 in the ${year} NBA draft, and how did it turn out?`,
    answer: `The ${teamName(first[1], year)} took ${first[2]} first. ${text}`,
    links: [[headline(n.story), `story-${n.story.id}`], [`${seasonLabel(year)} NBA season`, `nba-season-${year}`], ['Every No. 1 pick', 'number-one-nba-draft-picks-every-year']],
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

const sentence = (t: string) => (/[.!?]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);
const lower = (t?: string) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : '');

/** "Who was favored to win MVP every year": the latest race, then how often the favorite held. */
function mvpFavoritesAnswer(): SearchAnswer {
  const rows = mvpFavoriteRows().filter((r) => r.verdict);
  const r = rows[0];
  const rec = mvpFavoriteRecord();
  const parts: string[] = [];
  if (r) {
    const fav = r.favorites[0];
    const turn = r.winnerNote?.turn;
    parts.push(`In ${seasonLabel(r.season)}, ${fav.player} was the MVP favorite: ${sentence(fav.why)}`);
    parts.push(r.verdict === 'held' ? (turn ? sentence(`He won it. ${turn}`) : 'He won it.') : `${r.winner[1]} won it instead${turn ? ` (${lower(turn).replace(/\.$/, '')})` : ''}.`);
  }
  parts.push(`The favorite at the time won MVP in ${rec.held} of ${rec.seasons} seasons with a favorite on record.`);
  parts.push('Below is every MVP vote since 1955-56: who was favored, who won and why.');
  return {
    question: 'Who was favored to win NBA MVP every year?',
    answer: parts.join(' '),
    links: [['Every MVP debate', 'nba-mvp-debates'], ['MVP Race, every season', 'category-mvp-race']],
  };
}

/** "Every No. 1 pick": the latest pick that has played out, then how often No. 1 was the best of the class. */
function numberOneAnswer(): SearchAnswer {
  const rec = numberOneRecord();
  const r = numberOneRows().find((x) => x.best && x.note && x.note.turned !== 'too-soon');
  const parts: string[] = [];
  if (r?.note) parts.push(`In ${r.year}, ${r.pick[2]} went first to the ${teamName(r.pick[1], r.year)}. On draft night: ${sentence(r.note.expected)} How it turned out: ${sentence(r.note.happened)}`);
  parts.push(`Of the ${rec.drafts} No. 1 picks whose classes have played at least four seasons, only ${rec.best} ended up with the best career in their draft.`);
  parts.push('Below is every first overall pick since 1947: how he was seen on draft night and how it turned out.');
  return {
    question: 'Who was the No. 1 pick in every NBA draft, and how did they turn out?',
    answer: parts.join(' '),
    links: [['Every NBA draft', 'nba-drafts'], ['Draft busts and steals', 'nba-draft-busts-and-steals']],
  };
}

/** "Champions nobody expected": the latest one, then how often it happens. */
function titleMissAnswer(): SearchAnswer {
  const rows = titleMissRows();
  const rec = finalsCallRecord();
  const r = rows[0];
  const parts: string[] = [];
  if (r) {
    if (r.notion) parts.push(`In ${seasonLabel(r.season)}: ${notionText(r.notion)}`);
    else {
      const t = r.picks[0];
      parts.push(`Before ${seasonLabel(r.season)}, the ${t.team} were the title pick (${t.picks[0].detail}).${t.ended ? ` They ${lower(t.ended)}.` : ''} The ${r.champion} won the title instead, beating the ${r.loser} ${r.result}.`);
    }
  }
  parts.push(`It happens often: in ${rows.length} of the ${rec.pre} seasons with a preseason pick on record, a team other than the pick won the championship.`);
  parts.push('Below are those titles: who was expected to win instead, and what happened to them.');
  return {
    question: 'Which NBA champions weren\'t expected to win?',
    answer: parts.join(' '),
    links: [['Who was favored every Finals', 'nba-finals-favorites-every-year'], ['Biggest playoff upsets', 'nba-playoff-upsets']],
  };
}

/** "Favorites who failed": how often, then the most recent misses. */
function failedFavoritesAnswer(): SearchAnswer {
  const rows = failedFavoriteRows();
  const rec = finalsCallRecord();
  const recent = rows.slice(0, 3).map((r) => `the ${seasonLabel(r.season)} ${r.team.team}${r.team.ended ? ` (${lower(r.team.ended)})` : ''}`);
  const parts = [
    `Being the preseason title pick is no guarantee: the pick failed to win it all in ${rec.pre - rec.preHeld} of ${rec.pre} seasons with a pick on record.`,
    recent.length ? `The most recent misses: ${recent.join('; ')}.` : '',
    `Below are all ${rows.length} failed picks: why each was the pick, how far they got and who won instead.`,
  ].filter(Boolean);
  return {
    question: 'Which NBA title favorites failed to win the championship?',
    answer: parts.join(' '),
    links: [['Champions nobody expected', 'nba-champions-nobody-expected'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  };
}

/** Draft busts or steals by year: the latest one on file, then the count and range. */
function draftOutcomeAnswer(turned: 'bust' | 'steal'): SearchAnswer {
  const rows = draftOutcomeRows(turned);
  // Lead with a pick whose career has had time to play out.
  const r = rows.find((x) => x.year <= currentSeason() - 6) ?? rows[0];
  const first = rows[rows.length - 1];
  const parts: string[] = [];
  if (r) parts.push(`In ${r.year}, ${r.note.player} went ${r.note.went ?? 'in the draft'}. On draft night: ${sentence(r.note.expected)} What happened: ${sentence(r.note.happened)}`);
  parts.push(turned === 'bust'
    ? `He is one of ${rows.length} busts on the site, picks that were expected to be far better than they turned out, going back to ${first?.note.player} in ${first?.year}.`
    : `He is one of ${rows.length} steals on the site, picks that turned out far better than expected on draft night, going back to ${first?.note.player} in ${first?.year}.`);
  parts.push(turned === 'bust'
    ? 'Below is every one, year by year: what was expected, what happened, and who in the class turned out better.'
    : 'Below is every one, year by year: how little was expected and the career that followed.');
  return {
    question: turned === 'bust' ? 'What were the biggest NBA draft busts each year?' : 'What were the biggest NBA draft steals each year?',
    answer: parts.join(' '),
    links: [[turned === 'bust' ? 'The steals, year by year' : 'The busts, year by year', turned === 'bust' ? 'nba-draft-steals-by-year' : 'nba-draft-busts-by-year'], ['Every No. 1 pick', 'number-one-nba-draft-picks-every-year'], ['Every NBA draft', 'nba-drafts']],
  };
}

/** "Best record, no title": the latest best team that missed, told as expected vs. what happened, then how often it happens. */
function bestRecordAnswer(): SearchAnswer {
  const rec = bestRecordRecord();
  const r = bestRecordRows().find((x) => !x.teams.some((t) => t.won));
  const parts: string[] = [];
  if (r) {
    const t = r.teams[0];
    parts.push(`In ${seasonLabel(r.season)}, the ${t.team} went ${t.wins}-${t.losses}, the best record in the league, which made them the favorite by the standings.${t.ended ? ` Instead they ${lower(t.ended)}.` : ''} The ${r.champion} won the title.`);
    if (r.notion) parts.push(notionText(r.notion));
  }
  parts.push(`The best regular-season team has won the championship in only ${rec.won} of ${rec.seasons} seasons.`);
  parts.push('Below is every season: the best record, how that team went out, and who won instead.');
  return {
    question: 'Which NBA teams had the best record but didn\'t win the title?',
    answer: parts.join(' '),
    links: [['Who was favored every Finals', 'nba-finals-favorites-every-year'], ['Biggest Finals upsets', 'biggest-nba-finals-upsets'], ['Title favorites who failed', 'nba-title-favorites-who-failed']],
  };
}

/** "Biggest Finals upsets": the biggest one, with its narrative, then the count. */
function finalsUpsetAnswer(): SearchAnswer {
  const rows = finalsUpsetRows();
  const r = rows.find((x) => x.notion) ?? rows[0];
  const parts: string[] = [];
  if (r) {
    parts.push(`In the ${seasonLabel(r.season)} Finals, the ${r.loser.team} had gone ${r.loser.wins}-${r.loser.losses}, by far the better record, and the ${r.winner.team} (${r.winner.wins}-${r.winner.losses}) beat them ${r.series[3]}.`);
    if (r.notion) parts.push(notionText(r.notion));
  }
  parts.push(`It is one of ${rows.length} Finals won by the team with the worse regular-season record.`);
  parts.push('Below is every one, biggest gap in record first, with who was picked before the season.');
  return {
    question: 'What were the biggest upsets in NBA Finals history?',
    answer: parts.join(' '),
    links: [['Biggest playoff upsets, every round', 'nba-playoff-upsets'], ['Champions nobody expected', 'nba-champions-nobody-expected'], ['Best record, no title', 'nba-best-record-no-championship']],
  };
}

const turnNarrative = (r: TurnRow) =>
  r.surprise ? [r.surprise.expected, r.surprise.happened].filter(Boolean).join(' ') : r.notion ? notionText(r.notion) : '';

/** Biggest turnarounds or collapses: the biggest one with a narrative on file, then what the list is. */
function turnAnswer(direction: 'up' | 'down'): SearchAnswer {
  const rows = turnRows(direction);
  const r = rows.find((x) => turnNarrative(x)) ?? rows[0];
  const parts: string[] = [];
  if (r) {
    parts.push(`The ${seasonLabel(r.season)} ${r.now.team} were coming off a ${r.before.wins}-${r.before.losses} season, and went ${r.now.wins}-${r.now.losses}.`);
    const story = turnNarrative(r);
    if (story) parts.push(story);
  }
  const top = rows[0];
  if (top && top !== r) parts.push(`The biggest swing on record: the ${seasonLabel(top.season)} ${top.now.team}, from ${top.before.wins}-${top.before.losses} to ${top.now.wins}-${top.now.losses}.`);
  parts.push(direction === 'up'
    ? `Below are the ${rows.length} biggest jumps in wins from one season to the next, with what was expected and how each season ended.`
    : `Below are the ${rows.length} biggest drops in wins from one season to the next, with what was expected and what went wrong.`);
  return {
    question: direction === 'up' ? 'What are the biggest one-season turnarounds in NBA history?' : 'What are the biggest one-season collapses in NBA history?',
    answer: parts.join(' '),
    links: direction === 'up'
      ? [['Biggest collapses', 'biggest-nba-collapses'], ['Champions nobody expected', 'nba-champions-nobody-expected'], ['Every surprise season', 'category-surprises']]
      : [['Biggest turnarounds', 'biggest-nba-turnarounds'], ['Title favorites who failed', 'nba-title-favorites-who-failed'], ['Every surprise season', 'category-surprises']],
  };
}

/** The answer box for a page, if it has one. */
export function answerFor(route: Route): SearchAnswer | undefined {
  const key = answerKey(route);
  if (key === 'nba-finals-favorites-every-year' && searchAnswers[key]) return finalsFavoritesAnswer(searchAnswers[key]);
  if (key && searchAnswers[key]) return searchAnswers[key];
  switch (key) {
    case 'nba-mvp-favorites-every-year': return mvpFavoritesAnswer();
    case 'number-one-nba-draft-picks-every-year': return numberOneAnswer();
    case 'nba-champions-nobody-expected': return titleMissAnswer();
    case 'nba-title-favorites-who-failed': return failedFavoritesAnswer();
    case 'nba-draft-busts-by-year': return draftOutcomeAnswer('bust');
    case 'nba-draft-steals-by-year': return draftOutcomeAnswer('steal');
    case 'nba-best-record-no-championship': return bestRecordAnswer();
    case 'biggest-nba-finals-upsets': return finalsUpsetAnswer();
    case 'biggest-nba-turnarounds': return turnAnswer('up');
    case 'biggest-nba-collapses': return turnAnswer('down');
  }
  switch (route.page) {
    case 'season': return seasonAnswer(route.start);
    case 'draft': return draftAnswer(route.year);
    default: return undefined;
  }
}
