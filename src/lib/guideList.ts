/*
 * The question pages' addresses, headings and Google titles. Kept free of
 * imports so the router can use it; the lists themselves are in guides.ts.
 */

export type GuideId =
  | 'nba-finals-favorites-every-year'
  | 'nba-mvp-debates'
  | 'nba-draft-busts-and-steals'
  | 'nba-playoff-upsets'
  | 'wrong-nba-predictions'
  | 'nba-trades-graded-then-and-now'
  | 'nba-mvp-favorites-every-year'
  | 'number-one-nba-draft-picks-every-year'
  | 'nba-champions-nobody-expected'
  | 'nba-title-favorites-who-failed'
  | 'nba-draft-busts-by-year'
  | 'nba-draft-steals-by-year'
  | 'nba-best-record-no-championship'
  | 'biggest-nba-finals-upsets'
  | 'biggest-nba-turnarounds'
  | 'biggest-nba-collapses';

export interface Guide {
  id: GuideId;
  /** The question, as the page's heading. */
  question: string;
  /** Browser-tab and Google title. */
  title: string;
  description: string;
}

export const GUIDES: Guide[] = [
  {
    id: 'nba-finals-favorites-every-year',
    question: 'Who was favored to win every NBA Finals?',
    title: 'Who Was Favored to Win Every NBA Finals? Favorites vs. Champions',
    description: 'Every NBA season since 1946: who was expected to win the title, who actually won the Finals, and whether the favorite held or busted.',
  },
  {
    id: 'nba-mvp-debates',
    question: 'Every NBA MVP debate: why the winner beat the runner-up',
    title: 'Every NBA MVP Debate: Why the Winner Beat the Runner-Up',
    description: 'Every MVP vote since 1955: the winner, the runner-up, their vote shares, and the narrative of why one player got it over the other.',
  },
  {
    id: 'nba-draft-busts-and-steals',
    question: 'NBA draft busts and steals: what experts said on draft night',
    title: 'NBA Draft Busts and Steals: What Experts Said on Draft Night',
    description: 'Draft picks called sure things, reaches or projects at the time, against how their careers actually turned out.',
  },
  {
    id: 'nba-playoff-upsets',
    question: 'The biggest NBA playoff upsets nobody saw coming',
    title: 'Biggest NBA Playoff Upsets of All Time, by Regular-Season Record',
    description: 'Playoff series won by the team with the much worse regular-season record, from 1947 to today, with the narrative behind each season.',
  },
  {
    id: 'wrong-nba-predictions',
    question: 'NBA predictions that turned out wrong',
    title: 'NBA Predictions That Were Wrong: Expectations That Busted',
    description: 'Preseason favorites that flopped, sure things that weren\'t and doubted teams that won: every NBA expectation on the site that busted.',
  },
  {
    id: 'nba-trades-graded-then-and-now',
    question: 'NBA trades graded then and now',
    title: 'NBA Trade Grades Then vs. Now: Who Really Won the Trade',
    description: 'Big NBA trades and free agency moves: the grades they got the week they happened, against a hindsight grade from what actually happened.',
  },
  {
    id: 'nba-mvp-favorites-every-year',
    question: 'Who was favored to win NBA MVP every year?',
    title: 'NBA MVP Favorites Every Year vs. Who Actually Won',
    description: 'Every NBA MVP race since 1955-56: who was billed as the favorite at the time, who actually won the award, and how often the favorite held.',
  },
  {
    id: 'number-one-nba-draft-picks-every-year',
    question: 'Every No. 1 NBA draft pick: what was expected and how it turned out',
    title: 'Every No. 1 NBA Draft Pick by Year: Expected vs. How It Turned Out',
    description: 'Every first overall pick since 1947: how he was seen on draft night, how his career went, and whether he ended up the best player in his draft.',
  },
  {
    id: 'nba-champions-nobody-expected',
    question: 'Which NBA champions weren\'t expected to win?',
    title: 'NBA Champions Nobody Picked: Title Winners Who Weren\'t the Favorite',
    description: 'Every NBA title won by a team that was not the preseason pick: who was expected to win, what happened to them, and how the champion got there.',
  },
  {
    id: 'nba-title-favorites-who-failed',
    question: 'Which NBA title favorites failed to win the championship?',
    title: 'Preseason NBA Title Favorites Who Failed, and How They Went Out',
    description: 'Every team picked to win the NBA title before the season that didn\'t: why they were the pick, how far they got, and who won instead.',
  },
  {
    id: 'nba-draft-busts-by-year',
    question: 'The biggest NBA draft busts, year by year',
    title: 'Biggest NBA Draft Busts by Year: What Was Expected vs. What Happened',
    description: 'Every NBA draft bust on the site, from 1947 to today: what people expected of each pick on draft night, how his career went, and who in the class turned out better.',
  },
  {
    id: 'nba-draft-steals-by-year',
    question: 'The biggest NBA draft steals, year by year',
    title: 'Biggest NBA Draft Steals by Year: Late Picks Nobody Expected to Be Stars',
    description: 'Every NBA draft steal on the site, from 1948 to today: how little was expected of each pick on draft night, and the career he had instead.',
  },
  {
    id: 'nba-best-record-no-championship',
    question: 'Which NBA teams had the best record but didn\'t win the title?',
    title: 'Best Record in the NBA but No Championship: Every Season',
    description: 'Every NBA season since 1946: the team with the best regular-season record, the favorite by the standings, against who actually won the title and how the top team went out.',
  },
  {
    id: 'biggest-nba-finals-upsets',
    question: 'What were the biggest upsets in NBA Finals history?',
    title: 'Biggest NBA Finals Upsets: Underdogs Who Won the Title',
    description: 'Every NBA Finals won by the team with the worse regular-season record, biggest gap first: who was expected to win, and what happened instead.',
  },
  {
    id: 'biggest-nba-turnarounds',
    question: 'What are the biggest one-season turnarounds in NBA history?',
    title: 'Biggest NBA Turnarounds: Teams That Went From Bad to Great in One Season',
    description: 'The biggest jumps in wins from one NBA season to the next: what was expected of each team after its bad year, and the season it had instead.',
  },
  {
    id: 'biggest-nba-collapses',
    question: 'What are the biggest one-season collapses in NBA history?',
    title: 'Biggest NBA Collapses: Good Teams That Fell Apart the Next Season',
    description: 'The biggest drops in wins from one NBA season to the next: what was expected of each team after its good year, and what went wrong.',
  },
];

export const getGuide = (id: string) => GUIDES.find((g) => g.id === id);
export const isGuide = (id: string): id is GuideId => GUIDES.some((g) => g.id === id);
