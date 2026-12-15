import type { Story } from '../data/types';
import type { Vote } from '../data/bbref';
import { bbSeason, upsets, type Upset } from './bbref';
import { nbaStories, storiesInCategory, storiesInSeason } from './db';
import { notionsIn, type StoryNotion } from './notions';
import { FIRST_MVP_SEASON, FIRST_SEASON, currentSeason, seasonOf } from './seasons';
import { mvpRows as candidateRows, type MvpRow as CandidateRow } from './mvpList';
import { draftRows, type DraftRow } from './draftList';
import { draftClasses, type DraftPick } from '../data/draftClasses';
import { finalsBlock, type CallTeam } from './finalsCalls';


/*
 * Question pages (SEO pass, gam 2026-12-06): one page per common search, such
 * as "who was favored to win the NBA Finals". Each is a list built from the
 * narratives, notions and Basketball Reference data already on the site; no
 * new facts are written here.
 */

export { GUIDES, getGuide, isGuide, type Guide, type GuideId } from './guideList';

const seasonsNewestFirst = () => {
  const out: number[] = [];
  for (let y = currentSeason(); y >= FIRST_SEASON; y--) out.push(y);
  return out;
};

/* ── Finals favorites ─────────────────────────────────────────────── */

export interface FinalsRow { season: number; winner: string; loser: string; result: string; notion?: StoryNotion }

/** The notion about who would win the title: the preseason GM pick first, then a Finals or title narrative; none rather than an unrelated one. */
function titleNotion(list: StoryNotion[]): StoryNotion | undefined {
  const about = (n: StoryNotion) => `${n.story.id} ${n.story.title}`;
  return list.find((n) => /^gm-survey-\d{4}-contenders/.test(n.story.id))
    ?? list.find((n) => /finals|title|champion|favou?r/i.test(about(n)));
}

/** One row per season with a Finals result, with the season's first Contenders notion if there is one. */
export function finalsRows(): FinalsRow[] {
  const rows: FinalsRow[] = [];
  for (const season of seasonsNewestFirst()) {
    const finals = bbSeason(season)?.playoffs?.find((s) => s[0] === 'Finals');
    if (!finals) continue;
    const contenders = notionsIn(storiesInSeason(season).filter((s) => s.categories?.includes('contenders')));
    rows.push({ season, winner: finals[1], loser: finals[2], result: finals[3], notion: titleNotion(contenders) });
  }
  return rows;
}

/* ── MVP debates ──────────────────────────────────────────────────── */

export interface MvpRow { season: number; winner: Vote; runnerUp?: Vote; story?: Story }

const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lastName = (name: string) => plain(name.split(' ').slice(-1)[0]);

/** One row per MVP vote, with the season's MVP Race narrative: one about the MVP naming the winner if there is one. */
export function mvpRows(): MvpRow[] {
  const rows: MvpRow[] = [];
  for (const season of seasonsNewestFirst()) {
    if (season < FIRST_MVP_SEASON) continue;
    const votes = bbSeason(season)?.mvp;
    if (!votes?.length) continue;
    const winner = votes[0];
    const race = storiesInSeason(season).filter((s) => s.categories?.includes('mvp-race'));
    const names = (s: Story) => plain(s.title).includes(lastName(winner[1]));
    const mvp = (s: Story) => /MVP/.test(s.title);
    const story = race.find((s) => mvp(s) && names(s)) ?? race.find(mvp) ?? race.find(names) ?? race[0];
    rows.push({ season, winner, runnerUp: votes[1], story });
  }
  return rows;
}

/* ── Notions lists ────────────────────────────────────────────────── */

const newestFirst = (a: StoryNotion, b: StoryNotion) =>
  seasonOf(b.story) - seasonOf(a.story) || b.story.date.localeCompare(a.story.date);

/** Expected-vs-happened rows for draft narratives, newest first. */
export const draftNotions = () => notionsIn(storiesInCategory('draft-drama').filter((s) => s.league === 'NBA')).sort(newestFirst);

/** Every notion that busted, newest first. */
export const bustedNotions = () => notionsIn(nbaStories).filter((n) => n.verdict === 'busted').sort(newestFirst);

/* ── Playoff upsets ───────────────────────────────────────────────── */

export interface UpsetRow extends Upset { season: number; gap: number }

/** Playoff series won by the worse team, biggest gap in winning percentage first. */
export function biggestUpsets(limit = 50): UpsetRow[] {
  const rows: UpsetRow[] = [];
  for (const season of seasonsNewestFirst()) {
    for (const u of upsets(season)) rows.push({ ...u, season, gap: u.loser.pct - u.winner.pct });
  }
  return rows.sort((a, b) => b.gap - a.gap || b.season - a.season).slice(0, limit);
}

/* ── MVP favorites ────────────────────────────────────────────────── */

export interface MvpFavoriteRow {
  season: number;
  /** Players billed as the MVP favorite at the time (src/data/mvpCandidates.ts), with where they finished. */
  favorites: CandidateRow[];
  winner: Vote;
  /** The winner's own note: how he was seen and why he won. */
  winnerNote?: CandidateRow;
  verdict?: 'held' | 'busted';
}

/** One row per MVP vote, newest first: the favorite on record (if any) against the winner. */
export function mvpFavoriteRows(): MvpFavoriteRow[] {
  const rows: MvpFavoriteRow[] = [];
  for (const season of seasonsNewestFirst()) {
    if (season < FIRST_MVP_SEASON) continue;
    const winner = bbSeason(season)?.mvp?.[0];
    if (!winner) continue;
    const notes = candidateRows(season);
    const favorites = notes.filter((n) => n.billed === 'favorite');
    rows.push({
      season, favorites, winner,
      winnerNote: notes.find((n) => n.winner),
      verdict: favorites.length ? (favorites.some((f) => f.winner) ? 'held' : 'busted') : undefined,
    });
  }
  return rows;
}

export function mvpFavoriteRecord() {
  const rows = mvpFavoriteRows().filter((r) => r.verdict);
  return { seasons: rows.length, held: rows.filter((r) => r.verdict === 'held').length };
}

/* ── No. 1 picks ──────────────────────────────────────────────────── */

export interface NumberOneRow {
  year: number;
  pick: DraftPick;
  /** How the pick was seen on draft night and how it turned out (src/data/draftNotes.ts). */
  note?: DraftRow;
  /** Best career in the class by win shares, once the class has played a few seasons. */
  best?: DraftPick;
}

/** Every first overall pick, newest draft first. */
export function numberOneRows(): NumberOneRow[] {
  const settledBy = currentSeason() - 4;
  return Object.keys(draftClasses).map(Number).sort((a, b) => b - a).flatMap((year) => {
    const picks = draftClasses[year].picks;
    const pick = picks.find((p) => p[0] === 1);
    if (!pick) return [];
    const best = year <= settledBy ? picks.find((p) => p[6] === 1 && (p[5] ?? 0) > 0) : undefined;
    return [{ year, pick, note: draftRows(year).find((r) => r.pick === 1), best }];
  });
}

/** How many settled No. 1 picks had the best career in their class. */
export function numberOneRecord() {
  const settled = numberOneRows().filter((r) => r.best);
  return { drafts: settled.length, best: settled.filter((r) => r.best![2] === r.pick[2]).length };
}

/* ── Champions nobody picked, favorites who failed ────────────────── */

export interface TitleMissRow {
  season: number;
  champion: string;
  loser: string;
  result: string;
  /** The preseason picks, each with how its season ended. */
  picks: CallTeam[];
  /** The team favored right before the Finals, when a source says so (not the better-record stand-in). */
  beforeFinals?: CallTeam;
  /** The season's title narrative, if there is one. */
  notion?: StoryNotion;
}

/** Seasons with a preseason pick on record that the pick didn't win, newest first. */
export function titleMissRows(): TitleMissRow[] {
  const notions = new Map(finalsRows().map((r) => [r.season, r.notion]));
  const rows: TitleMissRow[] = [];
  for (const season of seasonsNewestFirst()) {
    const b = finalsBlock(season);
    if (!b?.finals || !b.preseason.length || b.preseason.some((t) => t.verdict === 'held')) continue;
    rows.push({
      season, champion: b.finals[0], loser: b.finals[1], result: b.finals[2], picks: b.preseason,
      beforeFinals: b.proxy ? undefined : b.beforeFinals, notion: notions.get(season),
    });
  }
  return rows;
}

export interface FailedFavoriteRow { season: number; team: CallTeam; champion: string }

/** Every preseason title pick that didn't win, newest first. */
export function failedFavoriteRows(): FailedFavoriteRow[] {
  const out: FailedFavoriteRow[] = [];
  for (const season of seasonsNewestFirst()) {
    const b = finalsBlock(season);
    if (!b?.finals) continue;
    for (const t of b.preseason) if (t.verdict === 'busted') out.push({ season, team: t, champion: b.finals[0] });
  }
  return out;
}

/* ── Draft busts and steals by year ───────────────────────────────── */

export interface DraftOutcomeRow {
  year: number;
  note: DraftRow;
  /** Best career in the class, when it isn't this player and the class has played a few seasons. */
  best?: DraftPick;
}

/** Every pick a draft narrative calls a bust (or a steal), newest draft first. */
export function draftOutcomeRows(turned: 'bust' | 'steal'): DraftOutcomeRow[] {
  const settledBy = currentSeason() - 4;
  return Object.keys(draftClasses).map(Number).sort((a, b) => b - a).flatMap((year) => {
    const best = year <= settledBy ? draftClasses[year].picks.find((p) => p[6] === 1 && (p[5] ?? 0) > 0) : undefined;
    return draftRows(year).filter((r) => r.turned === turned)
      .sort((a, b) => (a.pick ?? 99) - (b.pick ?? 99))
      .map((note) => ({ year, note, best: best && best[2] !== note.player ? best : undefined }));
  });
}
