import type { DraftVerdict } from './draftTakes';

/*
 * Draft Drama, pick by pick: the list at the top of each season page's Draft
 * Drama section (gam, 2026-12-09: same bullet format as Contenders, Surprises
 * and MVP Race).
 *
 * Each bullet is a pick (or a draft-day move) and says how it was seen AT THE
 * TIME (mock drafts, scouts, the team's own words), then how it turned out,
 * written only from that season's Draft Drama narratives, never naming the
 * source. Where he went and his career numbers come from the Basketball
 * Reference draft class in src/data/draftClasses.ts, so `player` is spelled
 * exactly as it is there. Keyed by draft year (= start of that season).
 */
export type DraftOutcome = 'steal' | 'bust' | 'lived-up' | 'fell-short';

export interface DraftNote {
  /** Player as Basketball Reference spells him in that draft class. */
  player: string;
  /** How the pick was seen on draft night. */
  billed: DraftVerdict;
  /** What was expected at the time. */
  expected: string;
  /** How it turned out. */
  happened: string;
  turned: DraftOutcome;
  /** The narrative this comes from. */
  story?: string;
}

export const draftNotes: Partial<Record<number, DraftNote[]>> = {
  1956: [
    { player: 'Bill Russell', billed: 'favored', expected: `Red Auerbach sent Ed Macauley and the rights to Cliff Hagan to St. Louis for the pick Boston used on him.`, happened: `The trade built the Celtics dynasty.`, turned: 'lived-up', story: 'russell-trade' },
  ],
  1984: [
    { player: 'Hakeem Olajuwon', billed: 'consensus', expected: `Houston's pick at No. 1, the safe big-man choice of the day.`, happened: `Became one of the best centers ever, with two titles and an MVP.`, turned: 'lived-up', story: 'jordan-drafted' },
    { player: 'Sam Bowie', billed: 'favored', expected: `Portland had long been set on him at No. 2, and the first seven picks all held to form.`, happened: `Taken one spot ahead of Michael Jordan, he finished 13th in the class in career win shares.`, turned: 'bust', story: 'jordan-drafted' },
    { player: 'Michael Jordan', billed: 'favored', expected: `Pro scouts called him "a certainty to become a superstar." Philadelphia had tried to trade up for him.`, happened: `The best career in the class.`, turned: 'lived-up', story: 'jordan-drafted' },
    { player: 'Charles Barkley', billed: 'favored', expected: `The league's scout called him "one of the top five players in the draft," and the 76ers wanted his rebounding next to Erving and Malone.`, happened: `Made four straight All-NBA First Teams and became the franchise after Erving retired.`, turned: 'lived-up', story: 'sixers-draft-barkley' },
    { player: 'John Stockton', billed: 'modest', expected: `Out of Gonzaga at 16, not a top pick.`, happened: `Played 18 seasons with Karl Malone and retired with the career records for assists and steals.`, turned: 'steal', story: 'jazz-draft-stockton-malone' },
  ],
  2003: [
    { player: 'LeBron James', billed: 'consensus', expected: `The most hyped high school player ever. The worry was whether fans could handle a rookie scoring 11 a game.`, happened: `Scored 20.9 as a rookie, won Rookie of the Year and had the best career in the class.`, turned: 'lived-up', story: 'darko-more-potential-than-lebron-2003' },
    { player: 'Darko Miličić', billed: 'favored', expected: `An 18-year-old 7-footer compared to Dirk Nowitzki, picked "entirely on potential." Some scouts thought he had more of it than LeBron.`, happened: `Scored 1.4 a game as a rookie and finished 32nd in the class in career win shares, while the next three picks each topped 100.`, turned: 'bust', story: 'darko-more-potential-than-lebron-2003' },
    { player: 'Carmelo Anthony', billed: 'consensus', expected: `Settled at No. 3 before draft night, for a Denver team coming off 17-65.`, happened: `Averaged 21.0 as a rookie and took the Nuggets to the playoffs for the first time since 1995.`, turned: 'lived-up', story: 'nuggets-draft-carmelo' },
    { player: 'Dwyane Wade', billed: 'doubted', expected: `Miami slipping from fourth to fifth was a letdown, and Pat Riley wasn't sold on him; he wanted a point guard or a center.`, happened: `Third in Rookie of the Year voting, then the second-best career in the class.`, turned: 'steal', story: 'heat-draft-wade' },
  ],
  2013: [
    { player: 'Anthony Bennett', billed: 'doubted', expected: `Most mock drafts had Nerlens Noel first. Taking Bennett was called a reach, and even he was "just as surprised as everybody else."`, happened: `Lasted four seasons with 0.5 career win shares, 39th in the class.`, turned: 'bust', story: 'cavs-shock-with-bennett-2013' },
    { player: 'Nerlens Noel', billed: 'slid', expected: `The mock drafts' No. 1 pick.`, happened: `Fell to sixth and had a modest career.`, turned: 'fell-short', story: 'cavs-shock-with-bennett-2013' },
    { player: 'Victor Oladipo', billed: 'favored', expected: `80% of GMs picked him for Rookie of the Year.`, happened: `Finished second to Michael Carter-Williams.`, turned: 'fell-short', story: 'gm-survey-2013-roy' },
    { player: 'Trey Burke', billed: 'favored', expected: `Utah's big move: trading up from 14 to 9 to get him.`, happened: `The Jazz's other pick that night, Rudy Gobert at 27, became the one who mattered.`, turned: 'fell-short', story: 'jazz-draft-burke-and-gobert' },
    { player: 'Giannis Antetokounmpo', billed: 'project', expected: `A raw 18-year-old from Greece's second division, called a major gamble. Milwaukee admitted there were safer picks.`, happened: `Became the MVP in 2019 and the best career in the class.`, turned: 'steal', story: 'bucks-draft-giannis' },
    { player: 'Rudy Gobert', billed: 'modest', expected: `Taken 27th, after the trade-up for Burke.`, happened: `Won Defensive Player of the Year three times.`, turned: 'steal', story: 'jazz-draft-burke-and-gobert' },
  ],
};
