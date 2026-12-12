import type { Source, Story } from '../data/types';
import { allStories, getSource, storiesForPlayer } from './db';
import { notions } from '../data/notions';
import { unsourcedNotions } from '../data/unsourcedNotions';
import { impressions, pagesWithImpressions } from '../data/searchTraffic';

/*
 * How well each narrative is sourced (gam, 2026-12-12).
 *
 * The site's case is "what people said then vs. what happened", so the
 * strongest backing is reporting written at the time. Every narrative gets a
 * level from its best source:
 *
 *   period         a source written the year of the event or the year after
 *   retrospective  a later article, book, video or podcast by a person
 *   reference      Wikipedia only (approved for older seasons; facts checked on Basketball Reference)
 *   ai             only AI-written sources (Grokipedia)
 *   none           no source at all
 *
 * Nothing here is typed by hand: levels come from each source's outlet and
 * publish date, so a narrative moves up the moment a period source is cited,
 * and the pages held back by src/lib/thin.ts come back on the next build.
 * `npm run sources` turns this into docs/SOURCE_QUEUE.md, the to-do list of
 * what to source next.
 */

export type SourceLevel = 'period' | 'retrospective' | 'reference' | 'ai' | 'none';

export const SOURCE_LEVELS: Record<SourceLevel, string> = {
  period: 'Reporting from the time',
  retrospective: 'Later articles, books or videos',
  reference: 'Wikipedia only',
  ai: 'AI-written only (Grokipedia)',
  none: 'No source',
};

const LEVEL_RANK: Record<SourceLevel, number> = { period: 4, retrospective: 3, reference: 2, ai: 1, none: 0 };

/** Outlets whose text is written by an AI model. Never enough on their own. */
export const isAiWritten = (src: Source) => /grokipedia/i.test(src.outlet);
const isReference = (src: Source) => /^wikipedia$/i.test(src.outlet);

/** The last year a story covers. */
const lastYear = (s: Story) => Number((s.end ?? s.date).slice(0, 4));

/** A source written the year of the event or the year after counts as "from the time". */
export function isPeriodSource(src: Source | undefined, s: Story): boolean {
  const year = Number(src?.published?.slice(0, 4));
  return !!src && !isAiWritten(src) && year > 0 && year <= lastYear(s) + 1;
}

export function sourceLevel(src: Source, s: Story): SourceLevel {
  if (isPeriodSource(src, s)) return 'period';
  if (isAiWritten(src)) return 'ai';
  if (isReference(src)) return 'reference';
  return 'retrospective';
}

/** A story's level: the best of its sources. */
export function storyLevel(s: Story): SourceLevel {
  let best: SourceLevel = 'none';
  for (const c of s.sources ?? []) {
    const src = getSource(c.source);
    if (!src) continue;
    const l = sourceLevel(src, s);
    if (LEVEL_RANK[l] > LEVEL_RANK[best]) best = l;
  }
  return best;
}

export const hasPeriodSource = (s: Story) => storyLevel(s) === 'period';

/** Whether the story's "expected at the time" box is backed by a source that states the prediction. */
export function notionStatus(s: Story): 'sourced' | 'unsourced' | undefined {
  if (!notions[s.id]) return undefined;
  return unsourcedNotions.has(s.id) ? 'unsourced' : 'sourced';
}

export interface Coverage {
  stories: number;
  byLevel: Record<SourceLevel, number>;
  /** Stories whose page Google already shows, by level. */
  visibleByLevel: Record<SourceLevel, number>;
  notions: number;
  unsourcedNotions: number;
}

const zero = (): Record<SourceLevel, number> => ({ period: 0, retrospective: 0, reference: 0, ai: 0, none: 0 });

export function coverage(list: Story[] = allStories): Coverage {
  const byLevel = zero();
  const visibleByLevel = zero();
  let n = 0;
  let un = 0;
  for (const s of list) {
    const l = storyLevel(s);
    byLevel[l]++;
    if (pagesWithImpressions.has(`story-${s.id}`)) visibleByLevel[l]++;
    const ns = notionStatus(s);
    if (ns) n++;
    if (ns === 'unsourced') un++;
  }
  return { stories: list.length, byLevel, visibleByLevel, notions: n, unsourcedNotions: un };
}

/*
 * The sourcing queue, in the order gam chose (2026-12-12):
 *   1. pages Google already shows that lack a period source (most impressions first)
 *   2. the other AI-written-only narratives
 *   3. "expected at the time" boxes no period source states yet
 *   4. other narratives with no period source
 * A story appears once, in its highest group.
 */
export type QueueGroup = 1 | 2 | 3 | 4;

export const QUEUE_GROUPS: Record<QueueGroup, string> = {
  1: 'Google already shows these pages: add a source from the time',
  2: 'Backed only by AI-written sources (Grokipedia): replace with a source from the time',
  3: '"Expected at the time" box has no source stating the prediction',
  4: 'Only later sources: add one from the time',
};

export interface QueueItem {
  group: QueueGroup;
  story: Story;
  level: SourceLevel;
  /** Search Console impressions (3 months) where known; 0 when not in the top list. */
  impressions: number;
  visible: boolean;
  /** What the period source needs to say. */
  need: string;
}

function needFor(s: Story, level: SourceLevel): string {
  const box = notionStatus(s) === 'unsourced';
  if (level === 'period' && box) return 'an article from the time that states the prediction in the "expected" box';
  if (box) return 'an article from the time: the prediction (favorite, pick, ranking) and the result';
  return 'an article from the time on what people expected and what happened';
}

export function sourcingQueue(list: Story[] = allStories): QueueItem[] {
  const out: QueueItem[] = [];
  for (const s of list) {
    const level = storyLevel(s);
    const box = notionStatus(s) === 'unsourced';
    if (level === 'period' && !box) continue;
    const key = `story-${s.id}`;
    const visible = pagesWithImpressions.has(key);
    const group: QueueGroup = visible ? 1 : level === 'ai' ? 2 : box ? 3 : 4;
    out.push({ group, story: s, level, impressions: impressions[key] ?? 0, visible, need: needFor(s, level) });
  }
  return out.sort(
    (a, b) =>
      a.group - b.group ||
      b.impressions - a.impressions ||
      LEVEL_RANK[a.level] - LEVEL_RANK[b.level] ||
      a.story.date.localeCompare(b.story.date),
  );
}

/** Player pages Google shows that have only one narrative: a second, period-sourced one strengthens them. */
export function thinVisiblePlayers(): { id: string; impressions: number }[] {
  return [...pagesWithImpressions]
    .filter((k) => k.startsWith('player-') && storiesForPlayer(k.slice(7)).length <= 1)
    .map((k) => ({ id: k.slice(7), impressions: impressions[k] ?? 0 }))
    .sort((a, b) => b.impressions - a.impressions || a.id.localeCompare(b.id));
}
