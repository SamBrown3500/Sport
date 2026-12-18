import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { sources } from './sources';
import { players, teams } from './people';
import { stories } from './stories';
import { scoreboard } from './scoreboard';
import { favoredGame } from './favoredGame';
import { notions } from './notions';
import { unsourcedNotions } from './unsourcedNotions';
import { span } from '../lib/dates';

describe('starter data', () => {
  const pIds = new Set(players.map((p) => p.id));
  const tIds = new Set(teams.map((t) => t.id));

  it('links each "Who was favored?" question to a story with a notion', () => {
    const ids = new Set(stories.map((s) => s.id));
    for (const q of favoredGame) {
      expect(ids, q.story).toContain(q.story);
      expect(notions[q.story], q.story).toBeDefined();
      expect(q.options[q.favorite], q.story).toBeDefined();
    }
  });

  it('lists only real notions as unsourced', () => {
    for (const id of unsourcedNotions) expect(notions[id], id).toBeDefined();
  });

  it('links each scoreboard upset to a story, with the winner at 4', () => {
    const ids = new Set(stories.map((s) => s.id));
    for (const g of scoreboard) {
      expect(ids, g.story).toContain(g.story);
      expect(g.underdog.wins, g.story).toBe(4);
      expect(g.favorite.wins, g.story).toBeLessThan(4);
    }
  });
  it('has unique story ids', () => expect(new Set(stories.map((s) => s.id)).size).toBe(stories.length));
  it('has unique player and team ids', () => {
    expect(pIds.size).toBe(players.length);
    expect(tIds.size).toBe(teams.length);
  });
  it('links only to known players and teams', () => {
    for (const s of stories) {
      for (const p of s.players) expect(pIds, `${s.id} -> ${p}`).toContain(p);
      for (const t of s.teams) expect(tIds, `${s.id} -> ${t}`).toContain(t);
    }
  });
  it('has dates that match their precision and end after they start', () => {
    const shape = { day: /^\d{4}-\d{2}-\d{2}$/, month: /^\d{4}-\d{2}$/, year: /^\d{4}$/ };
    for (const s of stories) {
      expect(s.date, s.id).toMatch(shape[s.precision]);
      const [a, b] = span(s);
      expect(a <= b, s.id).toBe(true);
      expect(Number(s.date.slice(0, 4)), s.id).toBeGreaterThanOrEqual(1940);
    }
  });
});

describe('sources', () => {
  const srcIds = new Set(sources.map((s) => s.id));
  it('has unique source ids', () => expect(srcIds.size).toBe(sources.length));
  it('has sources with valid dates and links', () => {
    for (const s of sources) {
      expect(s.added, s.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (s.published) expect(s.published, s.id).toMatch(/^\d{4}(-\d{2}){0,2}$/);
      if (s.url) expect(() => new URL(s.url!), s.id).not.toThrow();
      if (s.transcript) expect(existsSync(resolve(process.cwd(), s.transcript)), `${s.id} transcript`).toBe(true);
    }
  });
  it('cites only known sources, with well-formed timestamps', () => {
    for (const st of stories) {
      for (const c of st.sources ?? []) {
        expect(srcIds, `${st.id} -> ${c.source}`).toContain(c.source);
        if (c.at) expect(c.at, st.id).toMatch(/^\d{1,2}(:\d{2}){1,2}$/);
      }
    }
  });
});

describe('season categories', () => {
  it('uses only known categories, once each, on NBA stories', async () => {
    const { isCategory } = await import('../lib/seasons');
    for (const s of stories) {
      for (const c of s.categories ?? []) expect(isCategory(c), `${s.id} -> ${c}`).toBe(true);
      if (s.categories) {
        expect(new Set(s.categories).size, s.id).toBe(s.categories.length);
        expect(s.league, s.id).toBe('NBA');
      }
    }
  });
  it('puts stories in the right season', async () => {
    const { seasonOf } = await import('../lib/seasons');
    const byId = (id: string) => stories.find((s) => s.id === id)!;
    expect(seasonOf(byId('durant-mvp-2014'))).toBe(2013); // May 2014 MVP: 2013-14
    expect(seasonOf(byId('lebron-drafted'))).toBe(2003); // June 2003 draft: 2003-04 rookie year
    expect(seasonOf(byId('spurs-win-duncan-lottery'))).toBe(1997); // May 1997 lottery: Duncan's 1997-98
    expect(seasonOf(byId('heat-win-2006-title'))).toBe(2005); // June Finals close the season
    expect(seasonOf(byId('the-decision'))).toBe(2010); // July opens the next one
  });
});

describe('season overviews', () => {
  it('has one overview for every season section with narratives, and none for empty ones', async () => {
    const { seasonOf } = await import('../lib/seasons');
    const { seasonOverviews } = await import('./seasonOverviews');
    const filled = new Set<string>();
    for (const s of stories) for (const c of s.categories ?? []) filled.add(`${seasonOf(s)}:${c}`);
    for (const k of filled) expect(seasonOverviews, `missing overview ${k}`).toHaveProperty([k]);
    for (const k of Object.keys(seasonOverviews)) expect(filled.has(k), `overview ${k} has no narratives`).toBe(true);
  });
});

describe('preconceived notions and franchises', () => {
  it('ties every take to a real NBA story, and gives every notion a take', async () => {
    const { takes } = await import('./takes');
    const { notions } = await import('./notions');
    const nba = new Set(stories.filter((s) => s.league === 'NBA').map((s) => s.id));
    for (const [id, take] of Object.entries(takes)) {
      expect(nba.has(id), `take for unknown story ${id}`).toBe(true);
      expect(take.length, id).toBeGreaterThan(20);
    }
    for (const id of Object.keys(notions)) expect(takes[id], `notion without a take: ${id}`).toBeTruthy();
  });

  it('ties every notion to a real NBA story, with both halves written and a known verdict', async () => {
    const { notions, NOTION_VERDICTS } = await import('./notions');
    const byId = new Map(stories.map((s) => [s.id, s]));
    for (const [id, [expected, happened, verdict]] of Object.entries(notions)) {
      expect(byId.get(id)?.league, id).toBe('NBA');
      expect(expected.trim().length, id).toBeGreaterThan(10);
      expect(happened.trim().length, id).toBeGreaterThan(10);
      expect(Object.keys(NOTION_VERDICTS), id).toContain(verdict);
    }
  });
  it('gives every team a franchise entry, and each Basketball Reference name at most one franchise per season', async () => {
    const { franchises, nameMatches } = await import('./franchises');
    const { bbref } = await import('./bbref');
    for (const t of teams) expect(franchises, t.id).toHaveProperty([t.id]);
    for (const [season, bb] of Object.entries(bbref)) {
      for (const group of bb.standings ?? []) {
        for (const row of group) {
          if (typeof row === 'string') continue;
          const owners = Object.entries(franchises).filter(([, f]) => nameMatches(f, row[0], Number(season)));
          expect(owners.length, `${season} ${row[0]}`).toBeLessThanOrEqual(1);
        }
      }
    }
  });
});

describe('contenders lists', () => {
  it('name each team as Basketball Reference spells it that season', async () => {
    const { contenders } = await import('./contenders');
    const { bbref } = await import('./bbref');
    const bad: string[] = [];
    for (const [season, list] of Object.entries(contenders)) {
      const bb = bbref[Number(season)];
      if (!bb) continue; // the season being played now
      const names = new Set(bb.standings!.flat().filter((r) => typeof r !== 'string').map((r) => (typeof r === "string" ? r : r[0])));
      for (const c of list!) if (!names.has(c.team)) bad.push(`${season}: ${c.team}`);
    }
    expect(bad).toEqual([]);
  });
});

describe('surprises lists', () => {
  it('link to real stories from that season, and cover every season with Surprises stories', async () => {
    const { surprises } = await import('./surprises');
    const { getStory, storiesInSeason } = await import('../lib/db');
    const { seasonOf } = await import('../lib/seasons');
    const bad: string[] = [];
    for (const [season, list] of Object.entries(surprises)) {
      for (const it of list!) {
        const st = it.story ? getStory(it.story) : undefined;
        if (it.story && !st) bad.push(`${season}: no story ${it.story}`);
        else if (st && seasonOf(st) !== Number(season)) bad.push(`${season}: ${it.story} is in ${seasonOf(st)}`);
      }
    }
    for (let s = 1946; s <= 2026; s++) {
      if (storiesInSeason(s).some((x) => x.categories?.includes('surprises')) && !surprises[s]?.length) bad.push(`${s}: no surprises list`);
    }
    expect(bad).toEqual([]);
  });
});

describe('MVP race lists', () => {
  it('name real players, include the winner, and cover every season with MVP Race stories', async () => {
    const { mvpCandidates } = await import('./mvpCandidates');
    const { bbref } = await import('./bbref');
    const { storiesInSeason, players } = await import('../lib/db');
    const { plainName } = await import('../lib/mvpList');
    const known = new Set(players.map((p) => plainName(p.name)));
    const bad: string[] = [];
    for (const [season, list] of Object.entries(mvpCandidates)) {
      const votes = bbref[Number(season)]?.mvp ?? [];
      const voted = new Set(votes.map((v) => v[1]));
      for (const m of list!) if (!voted.has(m.player) && !known.has(plainName(m.player))) bad.push(`${season}: unknown ${m.player}`);
      const winner = votes.find((v) => parseInt(v[0], 10) === 1)?.[1];
      if (winner && !list!.some((m) => m.player === winner)) bad.push(`${season}: winner ${winner} missing`);
    }
    for (let s = 1946; s <= 2026; s++) {
      if (storiesInSeason(s).some((x) => x.categories?.includes('mvp-race')) && !mvpCandidates[s]?.length) bad.push(`${s}: no MVP list`);
    }
    expect(bad).toEqual([]);
  });
});

describe('draft drama lists', () => {
  it('name picks from that draft class, link real stories, and cover every season with Draft Drama stories', async () => {
    const { draftNotes } = await import('./draftNotes');
    const { draftClasses } = await import('./draftClasses');
    const { getStory, storiesInSeason } = await import('../lib/db');
    const plain = (n: string) => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const bad: string[] = [];
    for (const [year, list] of Object.entries(draftNotes)) {
      const names = new Set((draftClasses[Number(year)]?.picks ?? []).map((p) => plain(p[2])));
      for (const d of list!) {
        if (!names.has(plain(d.player))) bad.push(`${year}: ${d.player} not in the draft class`);
        if (d.story && !getStory(d.story)) bad.push(`${year}: no story ${d.story}`);
      }
    }
    for (let s = 1946; s <= 2026; s++) {
      if (storiesInSeason(s).some((x) => x.categories?.includes('draft-drama')) && !draftNotes[s]?.length) bad.push(`${s}: no draft list`);
    }
    expect(bad).toEqual([]);
  });
});

describe('Finals picks', () => {
  it('names real teams, stories and sources', async () => {
    const { finalsCalls } = await import('./finalsCalls');
    const { records } = await import('../lib/bbref');
    const { currentSeason } = await import('../lib/seasons');
    const storyIds = new Set(stories.map((s) => s.id));
    const srcIds = new Set(sources.map((s) => s.id));
    for (const [key, call] of Object.entries(finalsCalls)) {
      const season = Number(key);
      const teams = records(season);
      for (const p of [...call!.preseason, ...(call!.beforeFinals ? [call!.beforeFinals] : [])]) {
        if (season < currentSeason()) expect(teams.has(p.team), `${season} ${p.team}`).toBe(true);
        if (p.story) expect(storyIds, `${season} ${p.story}`).toContain(p.story);
        if (p.source) expect(srcIds, `${season} ${p.source}`).toContain(p.source);
        expect(p.story || p.source, `${season} ${p.team} needs a story or source`).toBeTruthy();
      }
      const n = call!.preseasonNote;
      if (n) {
        expect(call!.preseason.length, `${season} has both a pick and a no-favorite note`).toBe(0);
        if (n.story) expect(storyIds, `${season} ${n.story}`).toContain(n.story);
        if (n.source) expect(srcIds, `${season} ${n.source}`).toContain(n.source);
        expect(n.story || n.source, `${season} note needs a story or source`).toBeTruthy();
      }
    }
  });
});
