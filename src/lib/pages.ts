import { newsletter, site } from '../site';
import { allSources, allStories, getPlayer, getSource, getStory, getTeam, players, teams } from './db';
import { MONTHS } from './dates';
import { allMoves, getMove, offseasonOverview, offseasons } from './moves';
import { href, keyOf, parse, type Route } from './router';
import { CATEGORIES, FIRST_SEASON, categoryInfo, currentSeason, seasonLabel, seasonOf } from './seasons';
import { bbSeason } from './bbref';
import { GUIDES, getGuide } from './guideList';
import type { Story } from '../data/types';
import { searchAnswers } from '../data/searchAnswers';
import { draftSummary, playerSummary } from './summaries';
import { answerFor, answerKey, draftHeadline, draftYears, isDraftYear, seasonResult } from './answers';
import { heldBack } from './thin';

/*
 * What search engines see for each page: its browser-tab title and one-line
 * description (set in App), and the list of pages in sitemap.xml (written at
 * build time by vite.config.ts).
 */

const clip = (text: string, max = 160) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

const CATEGORY_TITLES: Record<string, [title: string, description?: string]> = {
  'mvp-race': ['NBA MVP Race History: Who Was Favored vs. Who Won', 'Every MVP debate since 1955: who was supposed to win, who did, and why one player got it over another.'],
  'draft-drama': ['NBA Draft History: Predicted Busts and Steals vs. Reality'],
  contenders: ['NBA Title Favorites by Season: Who Was Supposed to Win'],
  surprises: ['Biggest NBA Upsets and Surprises Nobody Predicted'],
};

/** "a, b and c" */
const list = (parts: string[]) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`);

/** A season's description, from its Basketball Reference results (champion, MVP, Rookie of the Year). */
export function seasonDescription(start: number): string {
  const label = seasonLabel(start);
  const bb = bbSeason(start);
  const finals = bb?.playoffs?.find((s) => s[0] === 'Finals');
  const mvp = bb?.mvp?.[0];
  const second = bb?.mvp?.[1];
  const roy = bb?.roy?.[0];
  const facts = [
    finals && `the ${finals[1]} beat the ${finals[2]} ${finals[3]} in the Finals`,
    mvp && (second ? `${mvp[1]} won MVP over ${second[1]}` : `${mvp[1]} won MVP`),
    roy && `${roy[1]} was Rookie of the Year`,
  ].filter((f): f is string => !!f);
  if (!facts.length) return `The ${label} NBA season as it looked at the time: the MVP race, the draft, the contenders and the surprises.`;
  return `Who was favored in ${label} and how it played out: ${list(facts)}.`;
}

/** What a narrative's title adds after it: its season and section, so it matches how people search. */
function storyContext(s: Story): string {
  if (s.league !== 'NBA') return '';
  const label = `${seasonLabel(seasonOf(s))} NBA`;
  switch (s.categories?.[0]) {
    case 'mvp-race': return `${label} MVP Race`;
    case 'draft-drama': return `${s.date.slice(0, 4)} NBA Draft`;
    case 'contenders': return `${label} Title Race`;
    default: return `${label} Season`;
  }
}

/** Title and description for a page; undefined parts fall back to the site's. */
export function pageMeta(route: Route): { title?: string; description?: string } {
  const base = baseMeta(route);
  // A hand-written answer for the question people search sets the title and description.
  const key = answerKey(route);
  const curated = key ? searchAnswers[key] : undefined;
  if (!curated || !base.title) return base;
  return { title: curated.title ?? base.title, description: curated.description ?? clip(curated.answer) };
}

/** A season title that names its champion, so "who won the 2023 NBA championship" finds it. */
function seasonTitle(start: number): string {
  const { finals } = seasonResult(start);
  const label = seasonLabel(start);
  return finals
    ? `${label} NBA Season: ${finals[1]} Won the ${start + 1} Title, Predictions vs. Reality`
    : `${label} NBA Season: Predictions vs. What Happened`;
}

function baseMeta(route: Route): { title?: string; description?: string } {
  switch (route.page) {
    case 'home': return { description: 'Who was favored, who was doubted, and what actually happened: every NBA season, draft, MVP race and trade since 1946.' };
    case 'story': {
      const s = getStory(route.id);
      if (!s) return {};
      const context = storyContext(s);
      return { title: context ? `${s.title} · ${context}` : s.title, description: clip(s.summary) };
    }
    case 'player': {
      const p = getPlayer(route.id);
      if (!p) return {};
      const sum = playerSummary(route.id);
      return {
        title: `${p.name}: Expectations vs. Reality, Season by Season`,
        description: sum ? clip(sum.short) : `What people predicted for ${p.name} at the time, season by season, against what actually happened.`,
      };
    }
    case 'team': { const t = getTeam(route.id); return t ? { title: `${t.name} History: Preseason Expectations vs. Results`, description: `Every ${t.name} season: what people expected, the record, how the playoffs went, and the narratives at the time.` } : {}; }
    case 'season': return route.start >= FIRST_SEASON && route.start <= currentSeason() ? { title: seasonTitle(route.start), description: seasonDescription(route.start) } : {};
    case 'draft': {
      if (!isDraftYear(route.year)) return {};
      const { first } = draftHeadline(route.year);
      const a = answerFor(route);
      return {
        title: first ? `${route.year} NBA Draft: ${first[2]} Went No. 1, Busts and Steals vs. Expectations` : `${route.year} NBA Draft: Busts and Steals vs. Expectations`,
        description: clip(a?.answer ?? draftSummary(route.year) ?? `Who went where in the ${route.year} NBA draft, how the picks were seen on draft night and how they turned out.`),
      };
    }
    case 'drafts': return { title: `Every NBA Draft Since ${draftYears[0]}: No. 1 Picks, Busts and Steals`, description: 'Every NBA draft year by year: who went first, who had the best career, how picks were seen on draft night, and the Rookie of the Year.' };
    case 'seasons': return { title: `Every NBA Season Since ${FIRST_SEASON}: Predictions vs. What Happened`, description: 'Every NBA season as it looked at the time: the MVP race, the draft, the title favorites and the surprises, against what actually happened.' };
    case 'category': {
      const c = categoryInfo(route.id);
      if (!c) return {};
      const [title, description] = CATEGORY_TITLES[c.id] ?? [c.name];
      return { title, description: description ?? clip(c.blurb) };
    }
    case 'move': { const m = getMove(route.id); return m ? { title: `${m.title} · Graded Then and Now`, description: clip(m.deal) } : {}; }
    case 'moves': return { title: 'NBA Trades and Free Agency: Grades Then vs. Hindsight', description: 'What people said and the grades each big NBA trade and signing got the week it happened, against what actually happened.' };
    case 'offseason': {
      const overview = offseasonOverview(route.year);
      return { title: `${route.year} NBA Offseason: Trades and Free Agency, Graded Then and Now`, description: overview && clip(overview) };
    }
    case 'guide': { const g = getGuide(route.id); return g ? { title: g.title, description: g.description } : {}; }
    case 'guides': return { title: 'NBA History Questions: Who Was Favored, Who Won and Why', description: 'Who was favored to win every Finals, every MVP debate, draft busts and steals, the biggest playoff upsets and trades graded then and now.' };
    case 'source': { const s = getSource(route.id); return s ? { title: `Source: ${s.title}` } : {}; }
    case 'sources': return { title: 'Sources', description: 'Every newspaper story, magazine, survey, book and video behind the narratives, with the narratives each one backs.' };
    case 'about': return { title: 'About Hindsight Hoops: How the Narratives Are Sourced', description: 'What Hindsight Hoops is, where its facts come from (Basketball Reference), how each narrative is sourced and graded, and how to suggest a correction.' };
    case 'newsletter': return { title: `${newsletter.name}: Free NBA Email Newsletter`, description: newsletter.pitch };
    case 'players': return { title: 'NBA Players', description: 'Every NBA player on the site, with what people expected of them at the time against what actually happened.' };
    case 'teams': return { title: 'NBA Teams', description: 'Every NBA franchise, season by season: what people expected against what actually happened.' };
    case 'timeline': return { title: 'NBA History Timeline', description: 'NBA history in order, from the 1940s to today: what everyone expected at each point and what happened instead.' };
    case 'notions': return { title: 'NBA Preconceived Notions: Predictions That Held or Busted', description: 'What people expected at the time, one line each, against what happened: the NBA predictions that held, busted or were partly right.' };
    case 'decade': return { title: `The ${route.decade}s in the NBA`, description: `The ${route.decade}s in the NBA as they looked at the time: the title favorites, MVP debates and draft picks people believed in, against what happened.` };
    case 'year': {
      const { finals } = seasonResult(route.year - 1);
      return finals
        ? { title: `${route.year} NBA: Champion, Draft and What People Were Saying`, description: `What people were saying about the NBA in ${route.year}, month by month: the ${finals[1]} title run, the ${route.year} draft and every narrative at the time.` }
        : { title: `${route.year} in the NBA` };
    }
    case 'month': return { title: `${MONTHS[route.month - 1]} ${route.year} in the NBA`, description: `What people were saying about the NBA in ${MONTHS[route.month - 1]} ${route.year}: the narratives at the time, against what actually happened.` };
    case 'day': return { title: `${MONTHS[route.month - 1]} ${route.day}, ${route.year} in the NBA` };
    case 'forum': case 'forumthread': case 'forumnew': return { title: 'Forum' };
    case 'search': return { title: 'Search' };
    case 'notfound': return { title: 'Page Not Found' };
    default: return {};
  }
}

export const fullTitle = (route: Route) => {
  const t = pageMeta(route).title;
  return t ? `${t} | ${site.name}` : `${site.name}: NBA History as It Looked at the Time`;
};

const p2 = (n: number) => String(n).padStart(2, '0');
/** "2010-07" for every month that has at least one narrative. */
const storyMonths = () => new Set(allStories.filter((s) => s.date.length >= 7).map((s) => s.date.slice(0, 7)));

/**
 * Whether search engines should index a page. Day, on-this-day, filtered,
 * forum and search pages repeat what other pages already show (or are
 * personal to each visitor), and an address that opens nothing gets no entry.
 */
export function indexable(route: Route): boolean {
  // Thin pages Google doesn't show yet stay out until they're stronger (src/lib/thin.ts).
  const key = heldKey(route);
  if (key && heldBack(route, key)) return false;
  switch (route.page) {
    case 'home': return true;
    case 'day': case 'onthisday': case 'search': case 'forum': case 'forumthread': case 'forumnew': case 'newsletter': case 'notfound': return false;
    // A source's own page is just a list of the narratives it backs; send Google to those narratives.
    case 'source': return false;
    case 'notions': return !route.verdict;
    case 'moves': return !route.filter;
    case 'month': return storyMonths().has(`${route.year}-${p2(route.month)}`);
    default: return Boolean(pageMeta(route).title);
  }
}

/** The address of a page kind that src/lib/thin.ts can hold back. */
function heldKey(route: Route): string | undefined {
  switch (route.page) {
    case 'story': return keyOf(href.story(route.id));
    case 'player': return keyOf(href.player(route.id));
    case 'month': return keyOf(href.month(route.year, route.month));
    case 'year': return keyOf(href.year(route.year));
    case 'offseason': return keyOf(href.offseason(route.year));
    default: return undefined;
  }
}

/**
 * The one address Google should use for a page: https, no www, no trailing
 * slash, no query. An address that opens the home page (an unknown or old
 * link) points at the home page. Pages that shouldn't be indexed get none.
 */
export function canonicalUrl(route: Route, key: string, origin = `https://${site.domain}`): string | undefined {
  if (!indexable(route)) return undefined;
  return route.page === 'home' ? `${origin}/` : `${origin}/${keyOf(key)}`;
}

/**
 * Pages that get a ready-made HTML file but stay out of the sitemap (marked
 * noindex), so Google sees the right page instead of the home page.
 */
export function unlistedKeys(): string[] {
  const days = new Set(allStories.filter((s) => s.date.length >= 10).map((s) => s.date.slice(0, 10)));
  const links = [
    ...[...days].sort().map((d) => { const [y, m, n] = d.split('-').map(Number); return href.day(y, m, n); }),
    href.onThisDay(), href.search, href.newsletter, href.forum, href.forumTab('debates'), href.forumTab('suggestions'),
    ...(['busted', 'held', 'mixed', 'open'] as const).map(href.notionsBy),
    ...['trade', 'signing', 'draft-deal', 'deadline', 'blockbuster', 'misses'].map(href.movesBy),
    ...allSources.map((s) => href.source(s.id)),
  ];
  // Thin pages held back from Google still get a page, marked noindex.
  const held = candidateKeys().filter((k) => !indexable(parse(k)));
  return [...new Set([...links.map(keyOf), ...held])];
}

/** Keys of every page worth listing for search engines (forum and search pages left out). */
export function sitemapKeys(): string[] {
  return candidateKeys().filter((k) => k === '' || indexable(parse(k)));
}

/** Every page that could be listed, before thin pages are held back. */
function candidateKeys(): string[] {
  const years = new Set(allStories.map((s) => Number(s.date.slice(0, 4))));
  const decades = new Set([...years].map((y) => y - (y % 10)));
  const seasons: number[] = [];
  for (let y = FIRST_SEASON; y <= currentSeason(); y++) seasons.push(y);
  const links = [
    href.guides, ...GUIDES.map((g) => href.guide(g.id)),
    href.about, href.seasons, href.timeline, href.notions, href.moves, href.players, href.teams, href.sources,
    ...seasons.map(href.season),
    href.drafts, ...draftYears.map(href.draft),
    ...CATEGORIES.map((c) => href.category(c.id)),
    ...[...decades].sort().map(href.decade),
    ...[...years].sort().map(href.year),
    ...[...storyMonths()].sort().map((ym) => href.month(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)))),
    ...teams.map((t) => href.team(t.id)),
    ...players.map((p) => href.player(p.id)),
    ...allStories.map((s) => href.story(s.id)),
    ...allMoves.map((m) => href.move(m.id)),
    ...offseasons.map(href.offseason),
  ];
  return ['', ...new Set(links.map(keyOf))];
}

/** sitemap.xml for the site at https://<domain>. */
export function sitemapXml(origin = `https://${site.domain}`): string {
  const urls = sitemapKeys().map((k) => `  <url><loc>${origin}/${k}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export const robotsTxt = (origin = `https://${site.domain}`) => `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
