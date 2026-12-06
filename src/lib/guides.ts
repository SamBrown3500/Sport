import type { Story } from '../data/types';
import type { Vote } from '../data/bbref';
import { bbSeason, upsets, type Upset } from './bbref';
import { nbaStories, storiesInCategory, storiesInSeason } from './db';
import { notionsIn, type StoryNotion } from './notions';
import { FIRST_MVP_SEASON, FIRST_SEASON, currentSeason, seasonOf } from './seasons';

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
