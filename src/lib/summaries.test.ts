import { describe, expect, it } from 'vitest';
import { draftOf, draftSummary, playerSummary, playersFromDraft } from './summaries';
import { draftYears } from './answers';
import { players } from './db';

describe('page openings', () => {
  it('finds where a player was drafted', () => {
    expect(draftOf('larry-bird')).toMatchObject({ year: 1978, pick: 6, team: 'BOS' });
    expect(playersFromDraft(1984).map((p) => p.id)).toContain('michael-jordan');
  });
  it('gives every draft its own opening', () => {
    const texts = draftYears.map((y) => draftSummary(y));
    expect(texts.every(Boolean)).toBe(true);
    expect(new Set(texts).size).toBe(texts.length);
    expect(draftSummary(1993)).toContain('Chris Webber');
  });
  it('gives players with notions a distinct description', () => {
    const shorts = players.map((p) => playerSummary(p.id)?.short).filter(Boolean);
    expect(new Set(shorts).size).toBe(shorts.length);
  });
});
