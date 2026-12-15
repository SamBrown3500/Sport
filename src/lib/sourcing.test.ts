import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { allStories, getSource } from './db';
import { coverage, isPeriodSource, sourcingQueue, storyLevel } from './sourcing';

describe('sourcing levels', () => {
  it('never counts an AI-written source as reporting from the time', () => {
    for (const s of allStories)
      for (const c of s.sources ?? []) {
        const src = getSource(c.source);
        if (src && /grokipedia/i.test(src.outlet)) expect(isPeriodSource(src, s), `${s.id} / ${src.id}`).toBe(false);
      }
  });

  it('does not let AI-only or unsourced narratives grow (lower these numbers as sources replace them)', () => {
    const c = coverage();
    // 2026-12-12 baseline. New narratives must come with a real source; when
    // a period source replaces an AI-written one, lower the number.
    expect(c.byLevel.ai).toBeLessThanOrEqual(113);
    expect(c.byLevel.none).toBeLessThanOrEqual(21);
    expect(c.unsourcedNotions).toBeLessThanOrEqual(184);
  });

  it('puts pages Google shows first, and skips narratives that are fully sourced', () => {
    const q = sourcingQueue();
    const firstHidden = q.findIndex((i) => !i.visible);
    expect(q.slice(firstHidden).every((i) => !i.visible)).toBe(true);
    for (const i of q) expect(i.level !== 'period' || i.need.includes('expected')).toBe(true);
    expect(q.length).toBeLessThan(allStories.length);
  });

  it('keeps docs/SOURCE_QUEUE.md current (run `npm run sources` after adding sources)', () => {
    const doc = readFileSync('docs/SOURCE_QUEUE.md', 'utf8');
    const c = coverage();
    expect(doc).toContain(`| **All** | **${c.stories}** |`);
    expect(doc).toContain(`| AI-written only (Grokipedia) | ${c.byLevel.ai} |`);
    expect(doc).toContain(`| Reporting from the time | ${c.byLevel.period} |`);
    expect(doc).toContain(`of which ${c.unsourcedNotions} (`);
    expect(allStories.filter((s) => storyLevel(s) === 'period').length).toBe(c.byLevel.period);
  });
});
