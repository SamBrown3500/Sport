/*
 * Shared helpers for the promo video tools (find-takes.ts, make-video.ts).
 * See docs/PROMO_VIDEOS.md for how gam uses them.
 */
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** "1:02:03" or "1:02" or "62.5" → seconds. */
export function toSeconds(t: string | number): number {
  if (typeof t === 'number') return t;
  const parts = t.trim().split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) throw new Error(`Bad time: ${t}`);
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}

/** 754 → "12:34". */
export function stamp(sec: number): string {
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return `${h ? `${h}:` : ''}${mm}:${String(r).padStart(2, '0')}`;
}

export interface Segment { start: number; end: number; text: string }

/**
 * Read a transcript into timed segments. Accepts:
 *  - a sources/transcripts/*.md file with [m:ss] stamps (our own format), or
 *  - Supadata JSON ({ content: [{ text, offset, duration }] }, offsets in ms), or
 *  - a YouTube-style JSON list of { text, start, duration } (seconds).
 */
export function readTranscript(path: string): Segment[] {
  const raw = readFileSync(path, 'utf8');
  if (path.endsWith('.json')) {
    const data = JSON.parse(raw);
    const list: any[] = Array.isArray(data) ? data : data.content ?? data.segments ?? data.transcript ?? [];
    const ms = !Array.isArray(data) && data.content !== undefined; // Supadata uses ms
    return list.map((x) => {
      const start = x.offset !== undefined ? x.offset / (ms ? 1000 : 1) : Number(x.start ?? 0);
      const dur = x.duration !== undefined ? x.duration / (ms ? 1000 : 1) : 4;
      return { start, end: start + dur, text: String(x.text ?? '').replace(/\s+/g, ' ').trim() };
    });
  }
  const segs: Segment[] = [];
  const re = /^\[(\d+(?::\d{2}){1,2})\]\s*(.*)$/;
  for (const line of raw.split('\n')) {
    const m = line.match(re);
    if (m) segs.push({ start: toSeconds(m[1]), end: 0, text: m[2].trim() });
    else if (segs.length && line.trim() && !line.startsWith('#')) segs[segs.length - 1].text += ' ' + line.trim();
  }
  segs.forEach((s, i) => (s.end = segs[i + 1]?.start ?? s.start + 30));
  return segs;
}

/** Playwright is preinstalled globally in cloud sessions; fall back to a local install. */
export function loadPlaywright(): typeof import('playwright') {
  const req = createRequire(import.meta.url);
  for (const p of ['playwright', '/opt/node-tools/node_modules/playwright']) {
    try { return req(p); } catch { /* try next */ }
  }
  throw new Error('Playwright not found. Run `npm i -D playwright` and `npx playwright install chromium`.');
}

export function fileExists(p: string) { return existsSync(p); }
