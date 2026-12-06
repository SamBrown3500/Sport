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
  | 'nba-trades-graded-then-and-now';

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
];

export const getGuide = (id: string) => GUIDES.find((g) => g.id === id);
export const isGuide = (id: string): id is GuideId => GUIDES.some((g) => g.id === id);
