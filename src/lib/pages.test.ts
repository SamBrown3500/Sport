import { describe, expect, it } from 'vitest';
import { pageMeta, robotsTxt, sitemapKeys, sitemapXml } from './pages';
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
