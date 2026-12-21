import type { Story } from '../data/types';
import type { Vote } from '../data/bbref';
import { bbSeason, records, upsets, type TeamRecord, type Upset } from './bbref';
import { endedFor } from './contenders';
import { franchises, nameMatches } from '../data/franchises';
import { surprises, type SurpriseNote } from '../data/surprises';
import { nbaStories, storiesInCategory, storiesInSeason } from './db';
import { notionsIn, type StoryNotion } from './notions';
import { FIRST_MVP_SEASON, FIRST_SEASON, currentSeason, seasonOf } from './seasons';
import { mvpRows as candidateRows, type MvpRow as CandidateRow } from './mvpList';
import { draftRows, type DraftRow } from './draftList';
import { draftClasses, type DraftPick } from '../data/draftClasses';
import { finalsBlock, finalsOf, type CallTeam } from './finalsCalls';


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

/* ── Best record without the title ───────────────────────────────── */

export interface BestRecordTeam extends TeamRecord { ended?: string; won: boolean }
export interface BestRecordRow {
  season: number;
  /** The team (or teams, when tied) with the best regular-season record. */
  teams: BestRecordTeam[];
  champion: string;
  champRecord?: TeamRecord;
  /** The season's title narrative, if there is one. */
  notion?: StoryNotion;
}

/** One row per finished season: the best regular-season record against who won the title, newest first. */
export function bestRecordRows(): BestRecordRow[] {
  const notions = new Map(finalsRows().map((r) => [r.season, r.notion]));
  const rows: BestRecordRow[] = [];
  for (const season of seasonsNewestFirst()) {
    const finals = finalsOf(season);
    if (!finals) continue;
    const rec = records(season);
    const played = [...rec.values()].filter((r) => r.wins + r.losses > 0);
    if (!played.length) continue;
    const top = Math.max(...played.map((r) => r.pct));
    const teams = played.filter((r) => r.pct === top).map((r) => ({ ...r, ended: endedFor(season, r.team).ended, won: r.team === finals[0] }));
    rows.push({ season, teams, champion: finals[0], champRecord: rec.get(finals[0]), notion: notions.get(season) });
  }
  return rows;
}

export function bestRecordRecord() {
  const rows = bestRecordRows();
  return { seasons: rows.length, won: rows.filter((r) => r.teams.some((t) => t.won)).length };
}

/* ── Finals upsets ────────────────────────────────────────────────── */

export interface FinalsUpsetRow extends UpsetRow { preseason: CallTeam[]; notion?: StoryNotion }

/** Finals won by the team with the worse regular-season record, biggest gap first. */
export function finalsUpsetRows(): FinalsUpsetRow[] {
  const notions = new Map(finalsRows().map((r) => [r.season, r.notion]));
  return biggestUpsets(Infinity).filter((u) => u.series[0] === 'Finals')
    .map((u) => ({ ...u, preseason: finalsBlock(u.season)?.preseason ?? [], notion: notions.get(u.season) }));
}

/* ── Biggest one-season turnarounds and collapses ─────────────────── */

export interface TurnRow {
  season: number;
  now: TeamRecord;
  before: TeamRecord;
  /** Change in wins from the season before, scaled to this season's schedule. */
  change: number;
  ended?: string;
  /** The season's Surprises bullet about this team, if there is one. */
  surprise?: SurpriseNote;
  /** Otherwise a preconceived notion from one of the team's stories that season. */
  notion?: StoryNotion;
}

const nickname = (team: string) => (/Trail Blazers$/.test(team) ? 'Blazers' : team.split(' ').slice(-1)[0]);

/**
 * Every team's change in wins from one season to the next (same name both
 * seasons, so moved or renamed teams are left out), biggest jump or drop first.
 */
export function turnRows(direction: 'up' | 'down', limit = 30): TurnRow[] {
  const rows: TurnRow[] = [];
  for (const season of seasonsNewestFirst()) {
    const now = records(season);
    const before = records(season - 1);
    for (const r of now.values()) {
      const b = before.get(r.team);
      if (!b || !(r.wins + r.losses) || !(b.wins + b.losses)) continue;
      const change = Math.round((r.pct - b.pct) * (r.wins + r.losses));
      if (direction === 'up' ? change <= 0 : change >= 0) continue;
      const nick = nickname(r.team);
      const kinds = direction === 'up' ? ['breakout', 'shock'] : ['collapse', 'shock'];
      const surprise = surprises[season]?.find((n) => kinds.includes(n.kind) && n.title.includes(nick));
      const id = Object.keys(franchises).find((f) => nameMatches(franchises[f], r.team, season));
      const notion = surprise || !id ? undefined
        : notionsIn(storiesInSeason(season).filter((s) => s.teams[0] === id && !s.categories?.includes('mvp-race') && s.categories?.some((c) => c === 'surprises' || c === 'contenders')))[0];
      rows.push({ season, now: r, before: b, change, ended: endedFor(season, r.team).ended, surprise, notion });
    }
  }
  return rows.sort((a, b) => (direction === 'up' ? b.change - a.change : a.change - b.change) || b.season - a.season).slice(0, limit);
}
