import { useEffect, useState } from 'react';
import { site } from '../site';
import { isGuide } from './guideList';

/*
 * Every page has a key made of letters, digits and hyphens (e.g. day-1962-03-02).
 * On the live site the key is the path (hindsighthoops.com/day-1962-03-02), so
 * search engines can index each page; Cloudflare serves index.html for every
 * path (see wrangler.jsonc). In the hosted preview, which is a single file, the
 * key is the hash instead (#day-1962-03-02). Old hash links still work on the
 * live site and are moved to their path.
 */

/** True on the live site (and local dev), where pages have real paths. */
export const usePaths: boolean = (() => {
  if (typeof location === 'undefined' || !/^https?:$/.test(location.protocol)) return false;
  const h = location.hostname;
  return h === site.domain || h.endsWith(`.${site.domain}`) || h.endsWith('.workers.dev') || h === 'localhost' || h === '127.0.0.1';
})();

const link = (key: string) => (usePaths ? `/${key}` : `#${key}`);
/** A link to any page by its key (e.g. 'story-wilt-100'). */
export const linkTo = link;
export type Route =
  | { page: 'home' }
  | { page: 'search' }
  | { page: 'decade'; decade: number }
  | { page: 'year'; year: number }
  | { page: 'month'; year: number; month: number }
  | { page: 'day'; year: number; month: number; day: number }
  | { page: 'onthisday'; month?: number; day?: number }
  | { page: 'story'; id: string }
  | { page: 'player'; id: string }
  | { page: 'team'; id: string }
  | { page: 'players' }
  | { page: 'teams' }
  | { page: 'sources' }
  | { page: 'source'; id: string }
  | { page: 'seasons' }
  | { page: 'season'; start: number }
  | { page: 'draft'; year: number }
  | { page: 'drafts' }
  | { page: 'category'; id: string }
  | { page: 'notions'; verdict?: 'busted' | 'held' | 'mixed' | 'open' }
  | { page: 'forum'; tab?: 'debates' | 'suggestions' }
  | { page: 'forumthread'; id: string }
  | { page: 'forumnew'; kind: 'debate' | 'suggestion'; story?: string }
  | { page: 'timeline' }
  | { page: 'moves'; filter?: string }
  | { page: 'move'; id: string }
  | { page: 'offseason'; year: number }
  | { page: 'guides' }
  | { page: 'guide'; id: string }
  | { page: 'about' }
  | { page: 'newsletter' }
  | { page: 'notfound' };

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '');
  let m: RegExpMatchArray | null;
  if ((m = h.match(/^decade-(\d{4})$/))) return { page: 'decade', decade: +m[1] };
  if ((m = h.match(/^year-(\d{4})$/))) return { page: 'year', year: +m[1] };
  if ((m = h.match(/^month-(\d{4})-(\d{2})$/))) return { page: 'month', year: +m[1], month: +m[2] };
  if ((m = h.match(/^day-(\d{4})-(\d{2})-(\d{2})$/))) return { page: 'day', year: +m[1], month: +m[2], day: +m[3] };
  if (h === 'on-this-day') return { page: 'onthisday' };
  if ((m = h.match(/^on-this-day-(\d{2})-(\d{2})$/))) return { page: 'onthisday', month: +m[1], day: +m[2] };
  if ((m = h.match(/^story-([a-z0-9-]+)$/))) return { page: 'story', id: m[1] };
  if ((m = h.match(/^player-([a-z0-9-]+)$/))) return { page: 'player', id: m[1] };
  if ((m = h.match(/^team-([a-z0-9-]+)$/))) return { page: 'team', id: m[1] };
  if ((m = h.match(/^source-([a-z0-9-]+)$/))) return { page: 'source', id: m[1] };
  if ((m = h.match(/^nba-season-(\d{4})$/))) return { page: 'season', start: +m[1] };
  if ((m = h.match(/^nba-draft-(\d{4})$/))) return { page: 'draft', year: +m[1] };
  if (h === 'nba-drafts') return { page: 'drafts' };
  if ((m = h.match(/^category-([a-z0-9-]+)$/))) return { page: 'category', id: m[1] };
  if (h === 'nba-seasons') return { page: 'seasons' };
  if (h === 'notions') return { page: 'notions' };
  if ((m = h.match(/^notions-(busted|held|mixed|open)$/))) return { page: 'notions', verdict: m[1] as 'busted' };
  if (h === 'forum') return { page: 'forum' };
  if ((m = h.match(/^forum-(debates|suggestions)$/))) return { page: 'forum', tab: m[1] as 'debates' };
  if ((m = h.match(/^forum-thread-([a-z0-9]+)$/))) return { page: 'forumthread', id: m[1] };
  if (h === 'forum-suggest') return { page: 'forumnew', kind: 'suggestion' };
  if (h === 'forum-debate') return { page: 'forumnew', kind: 'debate' };
  if ((m = h.match(/^forum-debate-([a-z0-9-]+)$/))) return { page: 'forumnew', kind: 'debate', story: m[1] };
  if (h === 'timeline') return { page: 'timeline' };
  if (h === 'moves') return { page: 'moves' };
  if ((m = h.match(/^moves-(trade|signing|draft-deal|deadline|blockbuster|misses)$/))) return { page: 'moves', filter: m[1] };
  if ((m = h.match(/^move-([a-z0-9-]+)$/))) return { page: 'move', id: m[1] };
  if ((m = h.match(/^offseason-(\d{4})$/))) return { page: 'offseason', year: Number(m[1]) };
  if (h === 'nba-questions') return { page: 'guides' };
  if (isGuide(h)) return { page: 'guide', id: h };
  if (h === 'sources') return { page: 'sources' };
  if (h === 'about') return { page: 'about' };
  if (h === 'newsletter') return { page: 'newsletter' };
  if (h === 'search') return { page: 'search' };
  if (h === 'players') return { page: 'players' };
  if (h === 'teams') return { page: 'teams' };
  return { page: 'home' };
}

/**
 * The page at an address on the live site: like `parse`, except that an
 * address that opens nothing is a "not found" page instead of the home page,
 * so Google doesn't see hundreds of copies of the home page.
 */
export function routeAt(key: string): Route {
  const clean = key.replace(/\/$/, '');
  const route = parse(clean);
  return route.page === 'home' && clean && clean !== 'index.html' ? { page: 'notfound' } : route;
}

const p2 = (n: number) => String(n).padStart(2, '0');

export const href = {
  home: usePaths ? '/' : '#',
  search: link('search'),
  decade: (d: number) => link(`decade-${d}`),
  year: (y: number) => link(`year-${y}`),
  month: (y: number, m: number) => link(`month-${y}-${p2(m)}`),
  day: (y: number, m: number, d: number) => link(`day-${y}-${p2(m)}-${p2(d)}`),
  onThisDay: (m?: number, d?: number) => (m && d ? link(`on-this-day-${p2(m)}-${p2(d)}`) : link('on-this-day')),
  story: (id: string) => link(`story-${id}`),
  player: (id: string) => link(`player-${id}`),
  team: (id: string) => link(`team-${id}`),
  players: link('players'),
  teams: link('teams'),
  sources: link('sources'),
  source: (id: string) => link(`source-${id}`),
  seasons: link('nba-seasons'),
  season: (start: number) => link(`nba-season-${start}`),
  draft: (year: number) => link(`nba-draft-${year}`),
  drafts: link('nba-drafts'),
  category: (id: string) => link(`category-${id}`),
  notions: link('notions'),
  notionsBy: (v: 'busted' | 'held' | 'mixed' | 'open') => link(`notions-${v}`),
  forum: link('forum'),
  forumTab: (t: 'debates' | 'suggestions') => link(`forum-${t}`),
  forumThread: (id: string) => link(`forum-thread-${id}`),
  forumSuggest: link('forum-suggest'),
  forumDebate: (story?: string) => (story ? link(`forum-debate-${story}`) : link('forum-debate')),
  timeline: link('timeline'),
  moves: link('moves'),
  movesBy: (f: string) => link(`moves-${f}`),
  move: (id: string) => link(`move-${id}`),
  offseason: (year: number) => link(`offseason-${year}`),
  guides: link('nba-questions'),
  guide: (id: string) => link(id),
  about: link('about'),
  newsletter: link('newsletter'),
};

/** Link for a partial ISO date at whatever precision it has. */
export function hrefForDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (d) return href.day(y, m, d);
  if (m) return href.month(y, m);
  return href.year(y);
}

/** The page key from a link made by `href` ('/story-x' or '#story-x' -> 'story-x'). */
export const keyOf = (link: string) => link.replace(/^[/#]/, '');

function currentKey(): string {
  if (!usePaths) return keyOf(location.hash);
  // An old hash link (#story-x) on the live site: move it to its path.
  if (location.hash.length > 1 && parse(location.hash).page !== 'home') {
    history.replaceState(null, '', `/${keyOf(location.hash)}`);
  }
  return keyOf(location.pathname);
}

const currentRoute = (): Route => (usePaths ? routeAt(currentKey()) : parse(currentKey()));

const NAV = 'hh:navigate';

/** Go to a page made by `href`, from code (links navigate on their own). */
export function navigate(to: string) {
  if (!usePaths) { location.hash = keyOf(to); return; }
  if (to !== location.pathname) history.pushState(null, '', to);
  window.dispatchEvent(new Event(NAV));
}

/** On the live site, keep clicks on the site's own links inside the app. */
function onClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.('a');
  if (!a || a.target || a.hasAttribute('download')) return;
  const to = a.getAttribute('href');
  if (!to || !to.startsWith('/') || to.startsWith('//')) return;
  e.preventDefault();
  navigate(to);
}

export function useRoute(): Route {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const on = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    const events = usePaths ? ['popstate', NAV] : ['hashchange'];
    for (const ev of events) window.addEventListener(ev, on);
    if (usePaths) document.addEventListener('click', onClick);
    return () => {
      for (const ev of events) window.removeEventListener(ev, on);
      document.removeEventListener('click', onClick);
    };
  }, []);
  return route;
}
