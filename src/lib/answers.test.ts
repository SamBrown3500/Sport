import { describe, expect, it } from 'vitest';
import { searchAnswers } from '../data/searchAnswers';
import { answerFor, draftHeadline, draftYears } from './answers';
import { indexable, pageMeta, sitemapKeys, unlistedKeys } from './pages';
import { parse } from './router';

describe('search answers', () => {
  const listed = new Set(sitemapKeys());
  // Pages held back from Google (src/lib/thin.ts) are still real pages to link to.
  const real = new Set([...listed, ...unlistedKeys()]);

  it('only answers pages that exist and are listed for Google', () => {
    for (const key of Object.keys(searchAnswers)) {
      expect(listed.has(key), key).toBe(true);
      expect(answerFor(parse(key)), key).toBeTruthy();
    }
  });

  it('links only to real pages', () => {
    for (const [key, a] of Object.entries(searchAnswers)) {
      for (const [, to] of a.links ?? []) expect(real.has(to), `${key} -> ${to}`).toBe(true);
    }
  });

  it('uses the hand-written title on its page', () => {
    for (const [key, a] of Object.entries(searchAnswers)) if (a.title) expect(pageMeta(parse(key)).title, key).toBe(a.title);
  });

  it('answers drafts and seasons with their narrative', () => {
    // Draft answers are the narrative, and always name the No. 1 pick.
    for (const y of draftYears) {
      const a = answerFor({ page: 'draft', year: y });
      const first = draftHeadline(y).first!;
      if (a) expect(a.answer, String(y)).toContain(first[2].split(' ').slice(-1)[0]);
    }
    expect(answerFor({ page: 'season', start: 2022 })?.answer).toMatch(/Denver/);
    expect(pageMeta({ page: 'season', start: 2022 }).title).toContain('Denver Nuggets Won the 2023 Title');
    expect(answerFor({ page: 'draft', year: 1983 })?.answer).toContain('Clyde Drexler');
  });

  it('answers a player page with its narrative', () => {
    expect(answerFor({ page: 'player', id: 'tyrese-haliburton' })?.answer).toMatch(/overrated/);
    expect(pageMeta({ page: 'player', id: 'tyrese-haliburton' }).title).toMatch(/^Is Tyrese Haliburton Overrated/);
    expect(answerFor({ page: 'player', id: 'ja-morant' })).toBeUndefined();
  });

  it('every computed link points to a real page', () => {
    const keys = [...listed].filter((k) => /^(nba-season|nba-draft)-/.test(k));
    for (const key of keys) for (const [, to] of answerFor(parse(key))?.links ?? []) expect(real.has(to), `${key} -> ${to}`).toBe(true);
  });

  it('keeps source pages out of Google so the draft and narrative pages rank instead', () => {
    expect(listed.has('source-wiki-1983-nba-draft')).toBe(false);
    expect(unlistedKeys()).toContain('source-wiki-1983-nba-draft');
    expect(indexable(parse('source-wiki-1983-nba-draft'))).toBe(false);
    expect(listed.has('nba-draft-1983')).toBe(true);
    expect(listed.has('nba-drafts')).toBe(true);
  });
});
