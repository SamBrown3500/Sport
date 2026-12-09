/*
 * Surprises, one bullet each: the list at the top of each season page's
 * Surprises section (gam, 2026-12-09: same format as Contenders, but a bullet
 * can be anything: a team, a player, a series, a trade, an off-court event).
 *
 * Each entry says what was expected at the time and what happened instead,
 * written only from the narratives in that season's Surprises section (and
 * their sources), never naming the source. Facts (records, seeds, series
 * results) match Basketball Reference (src/data/bbref.ts).
 *
 * Kinds: 'upset' (an underdog beat a favorite), 'collapse' (a favorite or
 * champion fell apart), 'breakout' (a team or player far better than
 * expected) and 'shock' (a move or event nobody saw coming).
 */
export type SurpriseKind = 'upset' | 'collapse' | 'breakout' | 'shock';

export interface SurpriseNote {
  /** Short headline, e.g. "We Believe Warriors knock out the 67-win Mavericks". */
  title: string;
  kind: SurpriseKind;
  /** What people expected at the time. */
  expected: string;
  /** What happened instead. */
  happened: string;
  /** The story the bullet links to. */
  story?: string;
}

export const surprises: Partial<Record<number, SurpriseNote[]>> = {
  1950: [
    { title: 'The third-place Knicks reach the Finals', kind: 'upset', story: 'knicks-force-game-7-from-0-3-1951',
      expected: `Boston, second in the East, had home court against third-place New York.`,
      happened: `The Knicks won and reached their first Finals. Down 3-0 to Rochester, they became the first team to force a Game 7 from 0-3, then lost it.` },
  ],
  2006: [
    { title: 'The eighth-seeded Warriors knock out the 67-win Mavericks', kind: 'upset', story: 'we-believe-upset-mavs',
      expected: `MVP Dirk Nowitzki's Mavericks were the favorite among the West's three powers, and Golden State barely made the playoffs.`,
      happened: `Don Nelson, who knew Dirk better than anyone, hounded him with small, quick defenders, and the Warriors won the series 4-2.` },
    { title: 'The young Bulls sweep the champion Heat', kind: 'collapse', story: 'bulls-sweep-champion-heat-2007',
      expected: `Miami ran back its title roster in a weak East, soft enough that a run seemed possible.`,
      happened: `Shaq needed knee surgery and Wade hurt his shoulder. The Heat limped to 44-38, and Chicago swept them, the first sweep of a defending champion since the 1950s.` },
    { title: 'LeBron drags the Cavaliers to the Finals', kind: 'breakout', story: 'cavs-2007-finals',
      expected: `Cleveland got no GM votes to win the East, with Larry Hughes as LeBron's second-leading scorer.`,
      happened: `The 22-year-old carried one of the thinnest Finals rosters of the modern era out of the East, then San Antonio swept them.` },
    { title: 'Utah is back in the conference finals', kind: 'breakout', story: 'jazz-2007-wcf',
      expected: `After Stockton and Malone, Utah had missed the playoffs for the first time in 20 years.`,
      happened: `Carlos Boozer and Deron Williams won the Northwest at 51-31 and beat Houston and Golden State before the Spurs won the West finals in five.` },
    { title: 'Sixth-seeded New Jersey beats Toronto', kind: 'upset', story: 'raptors-upset-by-nets-2007',
      expected: `Chris Bosh's Raptors were the East's third seed, back in the playoffs for the first time since 2002.`,
      happened: `Jason Kidd's Nets won the series 4-2.` },
  ],
  2018: [
    { title: 'LeBron\'s Lakers miss the playoffs', kind: 'collapse', story: 'lebron-signs-with-lakers-2018',
      expected: `80% of GMs picked the Lakers as the most improved team, and LeBron was seen as good enough to put them in the playoffs on his own.`,
      happened: `A groin injury cost him 17 games, the young roster never came together, and they went 37-45, out of the playoffs for a sixth straight year.` },
    { title: 'Anthony Davis asks out of New Orleans', kind: 'shock', story: 'anthony-davis-trade-request',
      expected: `Davis was a Pelican under contract, with no deal expected before the deadline.`,
      happened: `In January his camp said he would not sign an extension and wanted a trade, naming the Lakers. In June he was sent to Los Angeles for Lonzo Ball, Brandon Ingram, Josh Hart and three firsts.` },
    { title: 'The post-Lob City Clippers push the Warriors', kind: 'breakout', story: 'clippers-erase-31-warriors-2019',
      expected: `Nobody expected much from a collection of role players led by Lou Williams and rookie Shai Gilgeous-Alexander.`,
      happened: `They won 48 games, came back from 31 down to win Game 2 against Kevin Durant's Warriors and took the series to six.` },
    { title: 'Toronto wins the title', kind: 'upset', story: 'gm-survey-2018-contenders',
      expected: `After trading for Kawhi Leonard, the Raptors got no GM title votes. 87% picked Golden State.`,
      happened: `Toronto beat 60-win Milwaukee in the East finals and the Warriors 4-2 in the Finals.` },
  ],
  2022: [
    { title: 'Eighth-seeded Miami reaches the Finals', kind: 'upset', story: 'heat-eighth-seed-finals-2023',
      expected: `The Heat barely made it as an eighth seed, a 55-to-1 shot to win the East, against a 58-win Bucks team with the league's best record.`,
      happened: `Giannis got hurt in Game 1 and Miami won 4-1, then beat the Knicks and Boston, just the third team to win three series as the underdog. Denver beat them in five.` },
    { title: 'Denver wins the title', kind: 'upset', story: 'gm-survey-2022-contenders',
      expected: `GMs gave the Nuggets no title votes and ranked them fourth in the West.`,
      happened: `They finished first in the West, swept the Lakers and beat Miami 4-1 for their first title.` },
    { title: 'The Lakers go from the play-in to the West finals', kind: 'breakout', story: 'lakers-play-in-to-wcf-2023',
      expected: `Scouts expected younger, more athletic second-seeded Memphis to wear down 38-year-old LeBron James.`,
      happened: `The Lakers won in six and reached the conference finals, where Denver swept them.` },
    { title: 'Sacramento ends a 16-year playoff drought', kind: 'breakout', story: 'kings-end-drought-2023',
      expected: `The Kings had missed the playoffs 16 straight seasons, the longest drought in league history.`,
      happened: `De'Aaron Fox and Domantas Sabonis led the league's top offense to 48 wins and the third seed, before Curry's 50 in Game 7 knocked them out.` },
    { title: 'The Knicks beat Donovan Mitchell\'s Cavaliers', kind: 'upset', story: 'knicks-beat-cavs-2023',
      expected: `Cleveland had the higher seed and one of the league's most efficient offenses.`,
      happened: `New York won 4-1, holding the Cavs to 94.2 points a game.` },
    { title: 'Draymond Green punches Jordan Poole', kind: 'shock', story: 'draymond-punches-poole',
      expected: `The champion Warriors were set to defend their title.`,
      happened: `Days before the season, Green punched Poole in practice. The chemistry fractured, they finished sixth at 44-38 and lost to the Lakers in the second round.` },
  ],
};
