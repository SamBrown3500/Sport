import { draftClasses } from '../data/draftClasses';
import { draftNotes, type DraftNote, type DraftOutcome } from '../data/draftNotes';
import { teamName } from './answers';

/*
 * The Draft Drama list on a season page: each pick's billing and story (typed
 * in src/data/draftNotes.ts) next to where he went and his career, from the
 * Basketball Reference draft class.
 */

export const OUTCOME: Record<DraftOutcome, string> = {
  steal: 'Steal',
  bust: 'Bust',
  'lived-up': 'Lived up to it',
  'fell-short': 'Fell short',
  'too-soon': 'Too soon to tell',
};

export interface DraftRow extends DraftNote {
  /** "No. 3 to the Chicago Bulls" */
  went?: string;
  /** "15 seasons, 214.0 win shares, best in the class" */
  career?: string;
  pick?: number | null;
}

const plain = (n: string) => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const ordinal = (n: number) => `${n}${n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'}`;

export function draftRows(year: number): DraftRow[] {
  const picks = draftClasses[year]?.picks ?? [];
  return (draftNotes[year] ?? []).map((n) => {
    const p = picks.find((x) => plain(x[2]) === plain(n.player));
    if (!p) return { ...n };
    const went = `${p[0] ? `No. ${p[0]}` : 'Undrafted'} to the ${teamName(p[1], year)}`;
    const career = p[4]
      ? `${p[4]} season${p[4] === 1 ? '' : 's'}, ${(p[5] ?? 0).toFixed(1)} career win shares${p[6] ? (p[6] === 1 ? ', the best in the class' : `, ${ordinal(p[6])} in the class`) : ''}`
      : 'Never played in the NBA';
    return { ...n, went, career, pick: p[0] };
  });
}
