import { getSource, getStory, storiesForPlayer } from './db';
import type { Route } from './router';
import type { Story } from '../data/types';
import { unsourcedNotions } from '../data/unsourcedNotions';
import { pagesWithImpressions } from '../data/searchTraffic';
import { searchAnswers } from '../data/searchAnswers';

/*
 * Pages kept out of Google until they are stronger (gam, 2026-12-12).
 *
 * Google judges a whole site by its weakest pages, so pages that only repeat
 * narratives shown elsewhere, or narratives with no source from the time,
 * get noindex and leave the sitemap. They stay on the site and in its links.
 * A page Google already shows (src/data/searchTraffic.ts) or one with a
 * hand-written search answer (src/data/searchAnswers.ts) is never held back.
 * When a page is strengthened (a period source, a second narrative) it comes
 * back by itself on the next build.
 */

/** A source written the year of the event or the year after counts as "from the time". */
function hasPeriodSource(s: Story): boolean {
  const last = Number((s.end ?? s.date).slice(0, 4));
  return (s.sources ?? []).some((c) => {
    const year = Number(getSource(c.source)?.published?.slice(0, 4));
    return year > 0 && year <= last + 1;
  });
}

/** Why a narrative's page is too weak to index yet, or undefined if it is fine. */
export function weakStory(s: Story): string | undefined {
  if (!s.sources?.length) return 'no source';
  if (unsourcedNotions.has(s.id)) return 'its "expected at the time" line has no source from the time';
  if (!hasPeriodSource(s)) return 'only retrospective sources';
  return undefined;
}

/** Why a page is held back from Google, or undefined if it should be indexed. */
export function thinReason(route: Route): string | undefined {
  switch (route.page) {
    case 'month': return 'month pages repeat narratives that have their own pages';
    case 'year': return 'year pages repeat narratives that have their own pages';
    case 'offseason': return 'a short list of moves that have their own pages';
    case 'player': return storiesForPlayer(route.id).length <= 1 ? 'one narrative, which has its own page' : undefined;
    case 'story': { const s = getStory(route.id); return s ? weakStory(s) : undefined; }
    default: return undefined;
  }
}

/** Whether a page is held back: thin, not already showing in Google, and no hand-written answer. */
export function heldBack(route: Route, key: string): boolean {
  return !!thinReason(route) && !pagesWithImpressions.has(key) && !(key in searchAnswers);
}
