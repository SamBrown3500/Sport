import { useEffect, useRef, useState } from 'react';
import {
  CategoryPage, Day, DraftPage, DraftsPage, NotionsPage, Decade, Directory, Month, NotFound, OnThisDay, PlayerPage, SearchPage, SeasonPage, SeasonsPage, SourcePage, SourcesPage, StoryPage, TeamPage, Year,
} from './pages';
import { href, navigate, useRoute, usePaths, type Route } from './lib/router';
import { canonicalUrl, fullTitle, pageMeta } from './lib/pages';
import { site } from './site';
import { Logo } from './logo';
import { ForumNewPage, ForumPage, ForumThreadPage } from './forum';
import { Home, TimelinePage } from './visual';
import { MovePage, MovesPage, OffseasonPage } from './moves';
import type { MoveFilter } from './lib/moves';
import { GuidePage, GuidesPage } from './guides';
import { GUIDES } from './lib/guideList';

const store = {
  get(key: string) {
    try { return sessionStorage.getItem(key) ?? ''; } catch { return ''; }
  },
  set(key: string, value: string) {
    try { sessionStorage.setItem(key, value); } catch { /* storage blocked: fine */ }
  },
};

function Page({ route, query }: { route: Route; query: string }) {
  switch (route.page) {
    case 'home': return <Home />;
    case 'search': return <SearchPage key={query} query={query} />;
    case 'decade': return <Decade decade={route.decade} />;
    case 'year': return <Year year={route.year} />;
    case 'month': return <Month year={route.year} month={route.month} />;
    case 'day': return <Day year={route.year} month={route.month} day={route.day} />;
    case 'onthisday': return <OnThisDay month={route.month} day={route.day} />;
    case 'story': return <StoryPage id={route.id} />;
    case 'player': return <PlayerPage id={route.id} />;
    case 'team': return <TeamPage id={route.id} />;
    case 'players': return <Directory kind="players" />;
    case 'teams': return <Directory kind="teams" />;
    case 'sources': return <SourcesPage />;
    case 'source': return <SourcePage id={route.id} />;
    case 'seasons': return <SeasonsPage />;
    case 'season': return <SeasonPage start={route.start} />;
    case 'draft': return <DraftPage year={route.year} />;
    case 'drafts': return <DraftsPage />;
    case 'category': return <CategoryPage id={route.id} />;
    case 'notions': return <NotionsPage key={route.verdict ?? 'all'} initialVerdict={route.verdict} />;
    case 'forum': return <ForumPage tab={route.tab} />;
    case 'forumthread': return <ForumThreadPage id={route.id} />;
    case 'forumnew': return <ForumNewPage key={`${route.kind}-${route.story ?? ''}`} kind={route.kind} story={route.story} />;
    case 'timeline': return <TimelinePage />;
    case 'moves': return <MovesPage key={route.filter ?? 'all'} initial={(route.filter ?? 'all') as MoveFilter} />;
    case 'move': return <MovePage id={route.id} />;
    case 'offseason': return <OffseasonPage year={route.year} />;
    case 'guides': return <GuidesPage />;
    case 'guide': return <GuidePage id={route.id} />;
    default: return <NotFound />;
  }
}

export default function App() {
  const route = useRoute();
  const [query, setQuery] = useState(() => store.get('q'));
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => store.set('q', query), [query]);

  // Each page's own title, description and address, for browser tabs and search engines.
  useEffect(() => {
    document.title = fullTitle(route);
    const meta = (selector: string, attr: string, value: string) => {
      document.querySelectorAll(selector).forEach((el) => el.setAttribute(attr, value));
    };
    const description = pageMeta(route).description ?? site.description;
    meta('meta[name="description"], meta[property="og:description"]', 'content', description);
    meta('meta[property="og:title"]', 'content', document.title);
    if (usePaths) {
      // One address per page for search engines; pages left out of Google get noindex instead.
      const url = canonicalUrl(route, location.pathname);
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (url) {
        if (!canonical) {
          canonical = document.createElement('link');
          canonical.rel = 'canonical';
          document.head.appendChild(canonical);
        }
        canonical.href = url;
      } else canonical?.remove();
      let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (url) robots?.remove();
      else {
        if (!robots) {
          robots = document.createElement('meta');
          robots.name = 'robots';
          document.head.appendChild(robots);
        }
        robots.content = 'noindex, follow';
      }
    }
  }, [route]);

  // "/" focuses search, like most reference sites.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if (e.key === '/' && !typing) { e.preventDefault(); input.current?.focus(); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);

  const onType = (value: string) => {
    setQuery(value);
    if (route.page !== 'search' && value.trim()) navigate(href.search);
  };

  return (
    <>
      <header className="masthead">
        <div className="masthead-inner">
          <a className="brand" href={href.home}>
            <Logo />
            {site.brand[0]} <span>{site.brand[1]}</span>
          </a>
          <form className="searchbar" role="search" onSubmit={(e) => { e.preventDefault(); navigate(href.search); }}>
            <label htmlFor="q" className="visually-hidden">Search dates, players, teams and stories</label>
            <input id="q" ref={input} type="search" autoComplete="off" value={query}
              placeholder="Search a date, player, team or story"
              onChange={(e) => onType(e.target.value)} />
          </form>
          <nav className="mainnav" aria-label="Main">
            <a href={href.seasons}>NBA seasons</a>
            <a href={href.timeline}>Timeline</a>
            <a href={href.notions}>Notions</a>
            <a href={href.moves}>Trades</a>
            <a href={href.players}>Players</a>
            <a href={href.teams}>Teams</a>
            <a href={href.sources}>Sources</a>
            <a href={href.forum}>Forum</a>
          </nav>
        </div>
      </header>
      <main className="main">
        <Page route={route} query={query} />
      </main>
      <footer className="footer">
        <nav className="footer-questions" aria-label="Questions">
          <a href={href.guides}>Questions:</a>
          {GUIDES.map((g) => <a key={g.id} href={href.guide(g.id)}>{g.question}</a>)}
          <a href={href.drafts}>Every NBA draft</a>
        </nav>
        <p>{site.domain} · early preview. Narratives marked draft are awaiting sources.</p>
      </footer>
    </>
  );
}
