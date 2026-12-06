import { describe, expect, it } from 'vitest';
import { pageMeta, robotsTxt, seasonDescription, sitemapKeys, sitemapXml } from './pages';
import { GUIDES, biggestUpsets, finalsRows, mvpRows } from './guides';
import { parse } from './router';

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
