import { site } from '../site';
import { allSources, allStories, getPlayer, getSource, getStory, getTeam, players, teams } from './db';
import { MONTHS } from './dates';
import { allMoves, getMove, offseasons } from './moves';
import { href, keyOf, type Route } from './router';
import { CATEGORIES, FIRST_SEASON, categoryInfo, currentSeason, seasonLabel } from './seasons';

/*
 * What search engines see for each page: its browser-tab title and one-line
 * description (set in App), and the list of pages in sitemap.xml (written at
 * build time by vite.config.ts).
 */

const clip = (text: string, max = 160) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

/** Title and description for a page; undefined parts fall back to the site's. */
export function pageMeta(route: Route): { title?: string; description?: string } {
  switch (route.page) {
    case 'story': { const s = getStory(route.id); return s ? { title: s.title, description: clip(s.summary) } : {}; }
    case 'player': { const p = getPlayer(route.id); return p ? { title: p.name, description: `${p.name}: what people expected at the time, against what actually happened.` } : {}; }
    case 'team': { const t = getTeam(route.id); return t ? { title: t.name, description: `${t.name} year by year: what people expected each season, against what actually happened.` } : {}; }
    case 'season': return { title: `${seasonLabel(route.start)} NBA season`, description: `The ${seasonLabel(route.start)} NBA season as it looked at the time: the MVP race, the draft, the contenders and the surprises.` };
    case 'seasons': return { title: 'NBA seasons' };
    case 'category': { const c = categoryInfo(route.id); return c ? { title: c.name, description: clip(c.blurb) } : {}; }
    case 'move': { const m = getMove(route.id); return m ? { title: m.title, description: clip(m.deal) } : {}; }
    case 'moves': return { title: 'Trades and free agency' };
    case 'offseason': return { title: `${route.year} offseason` };
    case 'source': { const s = getSource(route.id); return s ? { title: s.title } : {}; }
    case 'sources': return { title: 'Sources' };
    case 'players': return { title: 'Players' };
    case 'teams': return { title: 'Teams' };
    case 'timeline': return { title: 'Timeline' };
    case 'notions': return { title: 'Preconceived notions' };
    case 'decade': return { title: `The ${route.decade}s` };
    case 'year': return { title: String(route.year) };
    case 'month': return { title: `${MONTHS[route.month - 1]} ${route.year}` };
    case 'forum': case 'forumthread': case 'forumnew': return { title: 'Forum' };
    case 'search': return { title: 'Search' };
    default: return {};
  }
}

export const fullTitle = (route: Route) => {
  const t = pageMeta(route).title;
  return t ? `${t} · ${site.name}` : site.name;
};

/** Keys of every page worth listing for search engines (forum and search pages left out). */
export function sitemapKeys(): string[] {
  const years = new Set(allStories.map((s) => Number(s.date.slice(0, 4))));
  const decades = new Set([...years].map((y) => y - (y % 10)));
  const seasons: number[] = [];
  for (let y = FIRST_SEASON; y <= currentSeason(); y++) seasons.push(y);
  const links = [
    href.seasons, href.timeline, href.notions, href.moves, href.players, href.teams, href.sources,
    ...seasons.map(href.season),
    ...CATEGORIES.map((c) => href.category(c.id)),
    ...[...decades].sort().map(href.decade),
    ...[...years].sort().map(href.year),
    ...teams.map((t) => href.team(t.id)),
    ...players.map((p) => href.player(p.id)),
    ...allStories.map((s) => href.story(s.id)),
    ...allMoves.map((m) => href.move(m.id)),
    ...offseasons.map(href.offseason),
    ...allSources.map((s) => href.source(s.id)),
  ];
  return ['', ...new Set(links.map(keyOf))];
}

/** sitemap.xml for the site at https://<domain>. */
export function sitemapXml(origin = `https://${site.domain}`): string {
  const urls = sitemapKeys().map((k) => `  <url><loc>${origin}/${k}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export const robotsTxt = (origin = `https://${site.domain}`) => `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
