import { bbref } from '../data/bbref';
import { players } from './db';
import type { Billing } from '../data/contenders';
import { mvpCandidates, type MvpCandidateNote } from '../data/mvpCandidates';

/*
 * The MVP Race list on a season page: each player's billing and why (typed in
 * src/data/mvpCandidates.ts) next to where he finished in the Basketball
 * Reference MVP voting.
 */

export interface MvpRow extends MvpCandidateNote {
  ended?: string;
  winner: boolean;
  playerId?: string;
}

const ORDER: Billing[] = ['favorite', 'contender', 'dark-horse', 'long-shot'];
const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;
const share = (s: number | null) => (s === null ? '' : `, ${s.toFixed(3).replace(/^0/, '')} vote share`);

export function finishFor(start: number, player: string): { ended?: string; winner: boolean } {
  const votes = bbref[start]?.mvp;
  if (!votes?.length) return { ended: 'The season is still being played', winner: false };
  const v = votes.find((r) => r[1] === player);
  if (!v) return { ended: `Not in the top ${votes.length} of the voting`, winner: false };
  const rank = parseInt(v[0], 10);
  if (rank === 1) return { ended: `Won MVP${v[3] !== null ? ` with ${v[3]} first-place votes` : ''}${share(v[4])}`, winner: true };
  return { ended: `Finished ${ordinal(rank)}${/T/.test(v[0]) ? ' (tied)' : ''}${share(v[4])}`, winner: false };
}

/** Basketball Reference spells names with accents (Dončić); player pages may not. */
export const plainName = (n: string) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const idByName = new Map(players.map((p) => [plainName(p.name), p.id]));

/** The season's MVP candidates, favorites first, with the winner marked. */
export function mvpRows(start: number): MvpRow[] {
  return [...(mvpCandidates[start] ?? [])]
    .sort((a, b) => ORDER.indexOf(a.billed) - ORDER.indexOf(b.billed))
    .map((n) => ({ ...n, ...finishFor(start, n.player), playerId: idByName.get(plainName(n.player)) }));
}
