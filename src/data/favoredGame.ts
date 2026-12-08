/*
 * The home page game "Who was favored?" (gam, 2026-12-07): pick the side that
 * was expected to win, then see what happened. Each question links to the
 * narrative that tells it; the expectation comes from that narrative's notion
 * in notions.ts. Records, seeds, series results and draft picks are from
 * basketball-reference.com (bbref.ts, scoreboard.ts, draftClasses.ts).
 */
export interface FavoredQuestion {
  story: string;
  /** Short label for the event, e.g. "2004 NBA Finals". */
  tag: string;
  prompt: string;
  /** The two choices: [name, one-line detail]. */
  options: [[string, string], [string, string]];
  /** Index of the option that was the pick at the time. */
  favorite: 0 | 1;
  /** Who the pick was, as a sentence. */
  pick: string;
  happened: string;
}

export const favoredGame: FavoredQuestion[] = [
  {
    story: 'pistons-win-2004-title', tag: '2004 NBA Finals',
    prompt: 'Lakers or Pistons: who was supposed to win the 2004 Finals?',
    options: [['Lakers', 'West champions · 56-26'], ['Pistons', 'East champions · 54-28']],
    favorite: 0, pick: 'The Lakers were the pick.', happened: 'Detroit won in five, a massive upset.',
  },
  {
    story: 'we-believe-upset-mavs', tag: '2007 West, round 1',
    prompt: 'The 67-win Mavericks or the eighth-seeded Warriors?',
    options: [['Warriors', '#8 seed · 42-40'], ['Mavericks', '#1 seed · 67-15']],
    favorite: 1, pick: 'Dallas was the pick.', happened: 'Golden State won the series 4-2.',
  },
  {
    story: 'jordan-drafted', tag: '1984 NBA Draft',
    prompt: 'Portland had the second pick. Who did it take?',
    options: [['Sam Bowie', 'Kentucky'], ['Michael Jordan', 'North Carolina']],
    favorite: 0, pick: 'Portland took Sam Bowie.', happened: 'Chicago got Michael Jordan with the third pick.',
  },
  {
    story: 'cavs-comeback', tag: '2016 NBA Finals',
    prompt: 'Up 3-1, the 73-win Warriors or the Cavaliers?',
    options: [['Cavaliers', '57-25 · down 1-3'], ['Warriors', '73-9 · up 3-1']],
    favorite: 1, pick: 'Golden State was the pick.', happened: 'Cleveland came back from 3-1, ending its 52-year title wait.',
  },
  {
    story: 'thunder-win-2025-title', tag: '2025 playoffs',
    prompt: 'The 68-win Thunder: steamroll the playoffs, or fall short?',
    options: [['Thunder win it all', 'Supposed to steamroll'], ['Thunder fall short', 'Upset somewhere along the way']],
    favorite: 0, pick: 'OKC was the pick.', happened: 'Denver nearly upset them and Indiana pushed them to seven, but they won the title.',
  },
];
