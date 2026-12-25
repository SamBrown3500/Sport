import { site } from '../site';
import { getMove } from './moves';
import { getPlayer, getSource, getStory, getTeam, players, teams } from './db';
import { getGuide } from './guideList';
import { fullTitle, pageMeta } from './pages';
import { keyOf, href, type Route } from './router';
import { categoryInfo, seasonLabel, seasonOf } from './seasons';
import { MONTHS } from './dates';

/*
 * schema.org data for each page, written into its HTML by scripts/prerender.tsx
 * so search engines and AI assistants read what a page is about (a narrative,
 * a player, a team, a list) without guessing from the text. Every value here
 * already appears on the page; nothing is added that the page doesn't say.
 */

type Node = Record<string, unknown>;

const teamName = (id: string) => teams.find((t) => t.id === id)?.name;
const playerName = (id: string) => players.find((p) => p.id === id)?.name;

/** The trail of pages above this one, as the site's breadcrumbs show it. */
function trail(route: Route): [name: string, link: string][] {
  switch (route.page) {
    case 'story': {
      const s = getStory(route.id);
      if (!s) return [];
      const y = Number(s.date.slice(0, 4));
      const out: [string, string][] = [[`${y - (y % 10)}s`, href.decade(y - (y % 10))], [String(y), href.year(y)]];
      if (s.league === 'NBA') out.push([`${seasonLabel(seasonOf(s))} NBA season`, href.season(seasonOf(s))]);
      return out;
    }
    case 'player': return [['Players', href.players]];
    case 'team': return [['Teams', href.teams]];
    case 'season': return [['Seasons', href.seasons]];
    case 'draft': return [['Drafts', href.drafts]];
    case 'move': case 'offseason': return [['Trades and free agency', href.moves]];
    case 'guide': return [['Questions', href.guides]];
    case 'year': return [[`${route.year - (route.year % 10)}s`, href.decade(route.year - (route.year % 10))]];
    case 'month': return [[String(route.year), href.year(route.year)]];
    default: return [];
  }
}

/** schema.org JSON-LD for one page, or undefined for pages that shouldn't have any. */
export function structuredData(route: Route, key: string, origin = `https://${site.domain}`): Node | undefined {
  if (route.page === 'home') return undefined; // index.html already describes the site.
  const url = `${origin}/${keyOf(key)}`;
  const meta = pageMeta(route);
  const name = meta.title ?? fullTitle(route);
  const abs = (link: string) => `${origin}/${keyOf(link)}`;
  const base = { '@id': `${url}#page`, url, name, description: meta.description, isPartOf: { '@id': `${origin}/#website` }, inLanguage: 'en' };

  const crumbs = [['Home', '/'] as [string, string], ...trail(route), [name, `/${keyOf(key)}`] as [string, string]];
  const breadcrumb: Node = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map(([n, link], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: link === '/' ? `${origin}/` : abs(link) })),
  };

  let main: Node;
  switch (route.page) {
    case 'story': {
      const s = getStory(route.id);
      if (!s) return undefined;
      const about = [
        ...s.players.map(playerName).filter(Boolean).map((n) => ({ '@type': 'Person', name: n })),
        ...s.teams.map(teamName).filter(Boolean).map((n) => ({ '@type': 'SportsTeam', name: n, sport: 'Basketball' })),
      ];
      // A narrative can quote one source several times; list each source once, as the page does.
      const citation = [...new Set((s.sources ?? []).map((c) => c.source))].map((id) => getSource(id)).filter((src) => !!src).map((src) => ({
        '@type': 'CreativeWork',
        name: src!.title,
        ...(src!.outlet ? { publisher: { '@type': 'Organization', name: src!.outlet } } : {}),
        ...(src!.published ? { datePublished: src!.published } : {}),
        ...(src!.url ? { url: src!.url } : {}),
      }));
      main = {
        '@type': 'Article',
        ...base,
        headline: s.title,
        // The time the narrative covers (not when the page was written).
        temporalCoverage: s.end ? `${s.date}/${s.end}` : s.date,
        about,
        ...(s.aliases?.length ? { alternateName: s.aliases } : {}),
        ...(citation.length ? { citation } : {}),
        publisher: { '@id': `${origin}/#organization` },
        mainEntityOfPage: url,
      };
      break;
    }
    case 'player': {
      const p = getPlayer(route.id);
      if (!p) return undefined;
      main = { '@type': 'WebPage', ...base, about: { '@type': 'Person', name: p.name, ...(p.aliases?.length ? { alternateName: p.aliases } : {}) } };
      break;
    }
    case 'team': {
      const t = getTeam(route.id);
      if (!t) return undefined;
      main = { '@type': 'WebPage', ...base, about: { '@type': 'SportsTeam', name: t.name, sport: 'Basketball' } };
      break;
    }
    case 'move': {
      const m = getMove(route.id);
      if (!m) return undefined;
      main = { '@type': 'Article', ...base, headline: m.title, publisher: { '@id': `${origin}/#organization` }, mainEntityOfPage: url };
      break;
    }
    case 'guide': {
      const g = getGuide(route.id);
      if (!g) return undefined;
      main = { '@type': 'Article', ...base, headline: g.question, publisher: { '@id': `${origin}/#organization` }, mainEntityOfPage: url };
      break;
    }
    case 'category': {
      const c = categoryInfo(route.id);
      main = { '@type': 'CollectionPage', ...base, ...(c ? { about: c.name } : {}) };
      break;
    }
    case 'month':
      main = { '@type': 'CollectionPage', ...base, temporalCoverage: `${route.year}-${String(route.month).padStart(2, '0')}`, about: `${MONTHS[route.month - 1]} ${route.year} in the NBA` };
      break;
    case 'year':
      main = { '@type': 'CollectionPage', ...base, temporalCoverage: String(route.year) };
      break;
    case 'about':
      main = { '@type': 'AboutPage', ...base, about: { '@id': `${origin}/#organization` } };
      break;
    case 'seasons': case 'drafts': case 'players': case 'teams': case 'moves': case 'guides': case 'timeline': case 'notions': case 'decade':
      main = { '@type': 'CollectionPage', ...base };
      break;
    default:
      main = { '@type': 'WebPage', ...base };
  }
  main.breadcrumb = { '@id': `${url}#breadcrumb` };
  return { '@context': 'https://schema.org', '@graph': [main, breadcrumb] };
}

/** True for pages whose share preview should say "article" rather than "website". */
export const isArticle = (route: Route) => route.page === 'story' || route.page === 'move' || route.page === 'guide';
