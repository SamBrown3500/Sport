/*
 * Contenders, team by team: the list at the top of each season page's
 * Contenders section (gam, 2026-12-09: bullets, not a paragraph, with the
 * stories behind a button).
 *
 * Each entry says how the team was billed AT THE TIME and why, written only
 * from the narratives in that season's Contenders section (and their
 * sources), never naming the source. The record and how the season ended are
 * not typed here: they come from the Basketball Reference snapshot in
 * src/data/bbref.ts, so `team` is spelled exactly as it is there.
 *
 * Billed as: 'favorite' (the pick to win it), 'contender' (a real threat),
 * 'dark-horse' (named as a sleeper, or ahead of schedule) and 'long-shot'
 * (written off or not mentioned). Order: as billed, favorites first.
 */
export type Billing = 'favorite' | 'contender' | 'dark-horse' | 'long-shot';

export interface ContenderNote {
  /** Team name as Basketball Reference spells it that season. */
  team: string;
  billed: Billing;
  /** Why they were (or weren't) seen as contenders at the time. One or two sentences. */
  why: string;
}

export const contenders: Partial<Record<number, ContenderNote[]>> = {
  2003: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Added Karl Malone and Gary Payton to Shaquille O'Neal and Kobe Bryant for one more ring. Before the season 52.4% of GMs picked them, though many analysts still wouldn't call them the favorite.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `The defending champions, and the GMs' second choice before the season.` },
    { team: 'Indiana Pacers', billed: 'contender', why: `Retooled around Jermaine O'Neal and Defensive Player of the Year Ron Artest instead of blowing it up, and won a franchise-record 61 games, the best record in the league.` },
    { team: 'Minnesota Timberwolves', billed: 'contender', why: `After seven straight first-round exits, the trades for Sam Cassell and Latrell Sprewell were called a big three. MVP Kevin Garnett led them to 58 wins and the top seed in a brutal West.` },
    { team: 'New Jersey Nets', billed: 'contender', why: `Called the only East team worth mentioning alongside the West's best, and 57.1% of GMs picked them to win the East.` },
    { team: 'Detroit Pistons', billed: 'long-shot', why: `Dismissed as the best of a feeble conference. Only 9.5% of GMs picked them to win the East and none to win the title.` },
  ],
  2015: [
    { team: 'Golden State Warriors', billed: 'favorite', why: `The champions were called lucky, and only 17.9% of GMs picked them to repeat. Then they went 48-2, chased 73 wins and had unanimous MVP Steph Curry, the clear favorite going into the playoffs.` },
    { team: 'Cleveland Cavaliers', billed: 'favorite', why: `The GMs' preseason pick at 53.6%. By the playoffs, their shooting was flagged as a possible fatal flaw: only one champion in 10 years had shot below 46 percent.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `Won 67 games and were the GMs' third choice. 12 of 13 national panelists picked them to beat Oklahoma City in the second round.` },
    { team: 'Los Angeles Clippers', billed: 'dark-horse', why: `One TV analyst said he would probably pick them to beat the 73-win Warriors.` },
    { team: 'Oklahoma City Thunder', billed: 'dark-horse', why: `Named a sleeper going into the playoffs, with Kevin Durant's free agency hanging over everything.` },
  ],
  2019: [
    { team: 'Los Angeles Clippers', billed: 'favorite', why: `Kawhi Leonard and Paul George made them instant title favorites. 48% of GMs picked them, and everyone expected a Lakers-Clippers West finals.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `Giannis Antetokounmpo's Bucks were the GMs' second choice at 37%.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `LeBron James and Anthony Davis were the other half of the expected Battle of L.A., but only 7% of GMs picked them to win it.` },
  ],
  2023: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Rebuilt around Jayson Tatum and Jaylen Brown, with the feeling that if they didn't win now it wasn't going to happen. GMs split evenly between them and Denver at 33%.` },
    { team: 'Denver Nuggets', billed: 'favorite', why: `The defending champions, tied with Boston as the GMs' pick.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `The Damian Lillard trade was expected to extend their golden era, and 23% of GMs picked them.` },
    { team: 'Oklahoma City Thunder', billed: 'dark-horse', why: `Not expected yet: the young Thunder topped the West far faster than most rebuilds, and some expected their youth to be exposed.` },
    { team: 'Dallas Mavericks', billed: 'long-shot', why: `GMs ranked them ninth in the West before a deadline deal supercharged them.` },
  ],
};
