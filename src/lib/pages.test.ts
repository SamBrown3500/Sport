import { describe, expect, it } from 'vitest';
import { canonicalUrl, indexable, pageMeta, robotsTxt, seasonDescription, sitemapKeys, sitemapXml, unlistedKeys } from './pages';
import { GUIDES, biggestUpsets, failedFavoriteRows, finalsRows, mvpFavoriteRows, mvpRows, numberOneRows, titleMissRows, draftOutcomeRows, bestRecordRows, finalsUpsetRows, turnRows } from './guides';
import { answerFor } from './answers';
import { parse, routeAt } from './router';

describe('sitemap', () => {
  const keys = sitemapKeys();

  it('lists each page once, starting with the home page', () => {
    expect(keys[0]).toBe('');
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('only lists addresses that open a real page with its own title', () => {
    for (const key of keys.slice(1)) {
      expect(key, key).toMatch(/^[a-z0-9-]+$/);
      const route = parse(key);
      expect(route.page, key).not.toBe('home');
      expect(pageMeta(route).title, key).toBeTruthy();
    }
  });

  it('covers seasons, teams, players and narratives', () => {
    for (const prefix of ['nba-season-', 'team-', 'player-', 'story-']) {
      expect(keys.some((k) => k.startsWith(prefix)), prefix).toBe(true);
    }
  });

  it('gives every listed page its own canonical address, and keeps unlisted pages out of Google', () => {
    for (const key of keys) expect(canonicalUrl(parse(key), key, 'https://example.com'), key).toBe(`https://example.com/${key}`);
    for (const key of unlistedKeys()) {
      expect(keys, key).not.toContain(key);
      expect(indexable(parse(key)), key).toBe(false);
    }
  });

  it('points unknown addresses at the home page and leaves missing pages out', () => {
    expect(canonicalUrl(parse('no-such-page'), 'no-such-page', 'https://example.com')).toBe('https://example.com/');
    expect(canonicalUrl(parse('story-no-such-story'), 'story-no-such-story')).toBeUndefined();
  });

  it('opens a not-found page, not the home page, at unknown live addresses', () => {
    expect(routeAt('no-such-page')).toEqual({ page: 'notfound' });
    expect(indexable(routeAt('no-such-page'))).toBe(false);
    expect(routeAt('')).toEqual({ page: 'home' });
    expect(routeAt('about/')).toEqual({ page: 'about' });
  });

  it('gives every listed page its own description', () => {
    const seen = new Map<string, string>();
    for (const key of keys) {
      const d = pageMeta(parse(key)).description;
      expect(d, key).toBeTruthy();
      expect(seen.get(d!), `${key} repeats a description`).toBeUndefined();
      seen.set(d!, key);
    }
  });

  it('writes valid sitemap and robots files', () => {
    const xml = sitemapXml('https://example.com');
    expect(xml).toContain('<loc>https://example.com/nba-season-1996</loc>');
    expect(robotsTxt('https://example.com')).toContain('Sitemap: https://example.com/sitemap.xml');
  });
});

describe('search titles and question pages', () => {
  it('gives every listed page a description', () => {
    for (const key of sitemapKeys()) expect(pageMeta(parse(key)).description ?? 'site default', key).toBeTruthy();
  });

  it('describes seasons from their Basketball Reference results', () => {
    expect(seasonDescription(2003)).toContain('the Detroit Pistons beat the Los Angeles Lakers 4-1 in the Finals');
    expect(seasonDescription(2003)).toContain('Kevin Garnett won MVP over Tim Duncan');
  });

  it('lists every question page in the sitemap, each opening its own page', () => {
    const keys = sitemapKeys();
    for (const g of GUIDES) {
      expect(keys).toContain(g.id);
      expect(parse(g.id)).toEqual({ page: 'guide', id: g.id });
    }
  });

  it('fills the question pages from data on the site', () => {
    expect(finalsRows().length).toBeGreaterThan(70);
    expect(mvpRows().every((r) => r.winner[0] === '1')).toBe(true);
    expect(biggestUpsets().every((u) => u.winner.pct < u.loser.pct)).toBe(true);
  });
});

describe('question pages added 2026-12-11', () => {
  it('each list has rows and an answer box', () => {
    expect(mvpFavoriteRows().some((r) => r.verdict)).toBe(true);
    expect(numberOneRows().length).toBeGreaterThan(70);
    expect(titleMissRows().length).toBeGreaterThan(10);
    expect(failedFavoriteRows().length).toBeGreaterThanOrEqual(titleMissRows().length);
    expect(draftOutcomeRows('bust').length).toBeGreaterThan(20);
    expect(draftOutcomeRows('steal').length).toBeGreaterThan(20);
    for (const id of ['nba-draft-busts-by-year', 'nba-draft-steals-by-year', 'nba-mvp-favorites-every-year', 'number-one-nba-draft-picks-every-year', 'nba-champions-nobody-expected', 'nba-title-favorites-who-failed']) {
      expect(answerFor({ page: 'guide', id })?.answer.length).toBeGreaterThan(100);
    }
  });
});

describe('question pages added 2026-12-21', () => {
  it('each list has rows and a narrative answer box', () => {
    expect(bestRecordRows().length).toBeGreaterThan(70);
    expect(finalsUpsetRows().every((u) => u.series[0] === 'Finals' && u.winner.pct < u.loser.pct)).toBe(true);
    expect(turnRows('up').every((t) => t.change > 0)).toBe(true);
    expect(turnRows('down').every((t) => t.change < 0)).toBe(true);
    for (const id of ['nba-best-record-no-championship', 'biggest-nba-finals-upsets', 'biggest-nba-turnarounds', 'biggest-nba-collapses']) {
      expect(answerFor({ page: 'guide', id })?.answer.length).toBeGreaterThan(150);
    }
  });
});

describe('thin pages held back from Google', async () => {
  const { pagesWithImpressions } = await import('../data/searchTraffic');
  const { thinReason } = await import('./thin');
  const listed = new Set(sitemapKeys());
  const unlisted = new Set(unlistedKeys());

  it('never hides a page Google already shows', () => {
    for (const key of pagesWithImpressions) if (unlisted.has(key) || listed.has(key)) expect(listed.has(key), key).toBe(true);
  });

  it('keeps thin pages on the site, marked noindex, and out of the sitemap', () => {
    expect(thinReason(parse('month-1985-06'))).toBeTruthy();
    const held = [...unlisted].filter((k) => /^(story|player|month|year|offseason)-/.test(k));
    expect(held.length).toBeGreaterThan(300);
    for (const key of held) {
      expect(thinReason(parse(key)), key).toBeTruthy();
      expect(canonicalUrl(parse(key), key), key).toBeUndefined();
    }
  });

  it('only holds back narratives with no source from the time', () => {
    expect(thinReason(parse('story-sixers-trade-wilt-to-lakers-1968'))).toBeUndefined();
    expect(thinReason(parse('story-russell-trade'))).toBe('no source');
    expect(thinReason(parse('story-lebron-drafted'))).toBeUndefined();
  });
});
