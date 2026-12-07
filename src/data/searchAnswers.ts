/*
 * Short answers to the questions people type into Google, shown in a box at
 * the top of the page Google sends them to, plus a title and description
 * written the way they search. Keyed by page address (story-…, move-…,
 * nba-season-…, nba-draft-…, or a question page's id).
 *
 * Every fact here is already in the page's narrative or in the Basketball
 * Reference snapshot (src/data/bbref.ts, draftClasses.ts), checked on
 * basketball-reference.com. Season, draft and year pages also get an answer
 * worked out from that snapshot (src/lib/answers.ts); an entry here replaces it.
 */

export interface SearchAnswer {
  /** The question, as people search it. */
  question: string;
  /** One to three sentences that answer it outright. */
  answer: string;
  /** Google title (the site name is added after it). */
  title?: string;
  /** Google description. */
  description?: string;
  /** Related pages to link from the box: label, page address. */
  links?: [label: string, key: string][];
}

export const searchAnswers: Record<string, SearchAnswer> = {
  /* ── Pages already close to Google's first page ── */
  'story-kobe-60-final-game': {
    question: 'How many points did Kobe score in his last game?',
    answer: 'Kobe Bryant scored 60 points in his final game, a win over the Utah Jazz on April 13, 2016. It capped a 17-65 season, the worst record in Lakers history, after a torn Achilles and a fractured knee had wrecked his last years.',
    title: "Kobe Bryant's Last Game: 60 Points vs. Utah (April 13, 2016)",
    links: [['2015-16 NBA season', 'nba-season-2015'], ['Kobe Bryant, season by season', 'player-kobe-bryant']],
  },
  'move-durant-to-warriors-2016': {
    question: 'When did Kevin Durant go to the Warriors?',
    answer: 'Kevin Durant left Oklahoma City as a free agent and signed with the 73-win Golden State Warriors on July 4, 2016. It was not a trade. At the time it made Golden State instant title favorites, with talk of a dynasty, and it went about as predicted: Golden State beat Cleveland in the 2017 and 2018 Finals, with Durant Finals MVP both times.',
    title: 'Kevin Durant to the Warriors (July 4, 2016): Grades Then vs. Now',
    description: 'When Kevin Durant left OKC for Golden State in 2016, what people said that week, the grades it got, and how the two titles that followed compare.',
    links: [['Durant leaves OKC: the narrative', 'story-durant-leaves-for-warriors'], ['2016-17 NBA season', 'nba-season-2016']],
  },
  'story-sixers-draft-iverson': {
    question: 'When was Allen Iverson drafted?',
    answer: 'The Philadelphia 76ers took Allen Iverson out of Georgetown with the first pick of the 1996 NBA draft. He was Rookie of the Year at 23.5 points a game, and the best career in that class by win shares turned out to be No. 13 pick Kobe Bryant.',
    title: 'Allen Iverson Drafted No. 1 in 1996: What the 76ers Expected',
    links: [['1996 NBA draft', 'nba-draft-1996'], ['Allen Iverson, season by season', 'player-allen-iverson']],
  },
  'story-nba-bubble': {
    question: 'What was the NBA bubble?',
    answer: 'The bubble was how the NBA finished the 2019-20 season during the pandemic: 22 teams lived and played at Walt Disney World near Orlando with no fans, starting July 30, 2020. The Los Angeles Lakers beat the Miami Heat 4-2 in the Finals for LeBron James\'s fourth title, months after Kobe Bryant\'s death.',
    title: 'What Was the NBA Bubble? The 2020 Orlando Season Explained',
    links: [['2019-20 NBA season', 'nba-season-2019'], ['Clippers blow 3-1 to Denver in the bubble', 'story-clippers-blow-3-1-nuggets-2020']],
  },
  'story-harden-mvp-2018': {
    question: 'Who won the 2018 NBA MVP?',
    answer: 'James Harden won the 2017-18 MVP with 30.4 points and 8.8 assists for a 65-17 Houston team, the best record in the West. LeBron James was second. Houston then took Golden State to seven games in the conference finals after Chris Paul hurt his hamstring.',
    title: 'James Harden Wins the 2018 NBA MVP · 2017-18 MVP Race',
    links: [['2017-18 NBA season', 'nba-season-2017'], ['Every MVP debate', 'nba-mvp-debates']],
  },
  'move-lebron-to-lakers-2018': {
    question: 'When was LeBron traded to the Lakers?',
    answer: 'LeBron James was never traded to the Lakers. He left Cleveland as a free agent and signed a four-year, $154 million deal with Los Angeles on July 1, 2018. The Lakers went 37-45 and missed the playoffs in year one, then traded for Anthony Davis and won the 2020 title.',
    title: 'When Did LeBron Go to the Lakers? The 2018 Signing, Graded Then and Now',
    description: 'LeBron James signed with the Lakers on July 1, 2018 (he was not traded): what people said that week, the A+ grade, and how it turned out.',
    links: [['LeBron comes to the Lakers: the narrative', 'story-lebron-signs-with-lakers-2018'], ['The Orlando bubble title', 'story-nba-bubble']],
  },
  'story-maurice-stokes-injury-1958': {
    question: 'What happened to Maurice Stokes?',
    answer: 'Maurice Stokes of the Cincinnati Royals suffered a major head injury in the final regular-season game of 1957-58, the team\'s first season in Cincinnati. He was later paralyzed and was cared for by teammate Jack Twyman, and the NBA\'s teammate award now carries both their names.',
    title: 'Maurice Stokes Injury (1958): What Happened to the Royals Star',
    links: [['1957-58 NBA season', 'nba-season-1957'], ['1955 NBA draft (Stokes went No. 2)', 'nba-draft-1955']],
  },
  'story-gm-survey-2009-roy': {
    question: 'Who won 2009-10 NBA Rookie of the Year?',
    answer: 'Tyreke Evans of Sacramento won 2009-10 Rookie of the Year, with Stephen Curry second. Before the season 79.3% of GMs had picked No. 1 pick Blake Griffin, but Griffin broke his kneecap in preseason and missed the whole year.',
    title: '2009-10 NBA Rookie of the Year: Tyreke Evans Wins, Griffin Was the Pick',
    links: [['2009 NBA draft', 'nba-draft-2009'], ['Blake Griffin breaks his kneecap', 'story-clippers-draft-blake-griffin']],
  },
  'nba-finals-favorites-every-year': {
    question: 'Who was favored to win every NBA Finals?',
    answer: 'Below is every NBA season since 1946-47: the team expected to win the title, the team that actually won the Finals, and whether the favorite held or busted.',
    title: 'NBA Finals Favorites Every Year vs. Who Actually Won',
    description: 'Every NBA season since 1946: who was expected to win the title, who actually won the Finals, and whether the favorite held or busted.',
  },

  /* ── Questions people search that each page now answers outright ── */
  'story-nuggets-win-2023-title': {
    question: 'Who won the 2023 NBA championship?',
    answer: 'The Denver Nuggets won the 2023 NBA championship, beating the Miami Heat 4-1 in the Finals and clinching with a 94-89 win on June 12, 2023. It was the franchise\'s first title, and Nikola Jokic was Finals MVP with 30.2 points, 14.0 rebounds and 7.2 assists.',
    title: 'Who Won the 2023 NBA Championship? Nuggets Beat the Heat 4-1',
    description: 'The Denver Nuggets won the 2023 NBA title, 4-1 over Miami, their first ever. Who was favored before the playoffs, and how it played out.',
    links: [['2022-23 NBA season', 'nba-season-2022'], ['Nikola Jokic, season by season', 'player-nikola-jokic'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  },
  'story-magic-wants-out-westhead-fired-1981': {
    question: 'Who coached the Lakers in 1981?',
    answer: 'Paul Westhead coached the Lakers to the 1980 title and through 1980-81. Eleven games into 1981-82, with the team 7-4, Magic Johnson said he wanted to be traded, and Westhead was fired the next day, November 19, 1981. Pat Riley took over, went 50-21 and won the 1982 title.',
    title: '1981 Lakers Coach: Why Westhead Was Fired and Pat Riley Took Over',
    description: 'Paul Westhead coached the Lakers until November 19, 1981, the day after Magic Johnson asked to be traded. Pat Riley took over and won the 1982 title.',
    links: [["Pat Riley's Showtime Lakers", 'story-showtime-riley-titles'], ['1981-82 NBA season', 'nba-season-1981'], ['Pat Riley, season by season', 'player-pat-riley']],
  },
  'story-showtime-riley-titles': {
    question: 'When did Pat Riley leave the Lakers?',
    answer: 'Pat Riley coached the Lakers from November 1981, when he replaced Paul Westhead, through the 1989-90 season, winning titles in 1982, 1985, 1987 and 1988. After a 63-19 season ended in the 1990 playoffs he left; he coached the Knicks from 1991-92 and moved to Miami in 1995.',
    title: "Pat Riley's Showtime Lakers (1981-1990): Four Titles and How It Ended",
    links: [['Westhead fired, Riley takes over', 'story-magic-wants-out-westhead-fired-1981'], ['Riley leaves the Knicks for Miami', 'story-heat-hire-pat-riley']],
  },
  'story-clippers-draft-blake-griffin': {
    question: 'When was Blake Griffin drafted?',
    answer: 'The Los Angeles Clippers took Blake Griffin out of Oklahoma with the first pick of the 2009 NBA draft on June 25, 2009. He broke his kneecap in preseason and missed all of 2009-10, then was the unanimous Rookie of the Year in 2010-11.',
    title: 'Blake Griffin Draft (2009): No. 1 Pick, Broken Kneecap, Rookie of the Year',
    description: 'Blake Griffin went first to the Clippers in the 2009 draft, missed his first season with a broken kneecap, then won 2010-11 Rookie of the Year.',
    links: [['2009 NBA draft', 'nba-draft-2009'], ['Thabeet goes second', 'story-thabeet-goes-second-2009'], ['Blake Griffin, season by season', 'player-blake-griffin']],
  },
  'story-jordan-drafted': {
    question: 'When did Michael Jordan get drafted?',
    answer: 'Michael Jordan was drafted third overall by the Chicago Bulls on June 19, 1984, out of North Carolina. Houston took Hakeem Olajuwon first and Portland took Sam Bowie second. Jordan was Rookie of the Year and had the best career in the class by win shares.',
    title: 'When Did Michael Jordan Get Drafted? No. 3 in 1984, After Olajuwon and Bowie',
    description: 'Michael Jordan went third to the Chicago Bulls on June 19, 1984, behind Hakeem Olajuwon and Sam Bowie, and how each of their careers turned out.',
    links: [['1984 NBA draft', 'nba-draft-1984'], ['Michael Jordan, season by season', 'player-michael-jordan']],
  },
  'story-lakers-draft-magic-1979': {
    question: 'What pick was Magic Johnson in the draft?',
    answer: 'Magic Johnson was the No. 1 pick of the 1979 NBA draft, taken by the Los Angeles Lakers on June 25, 1979, out of Michigan State. The Lakers had the pick from New Orleans as payment for signing Gail Goodrich, and Johnson won a title as a rookie.',
    title: 'Magic Johnson Draft: No. 1 Pick in 1979, With a Pick From the Jazz',
    links: [['1979 NBA draft', 'nba-draft-1979'], ['Magic Johnson, season by season', 'player-magic-johnson']],
  },
  'story-wilt-rookie-mvp-1960': {
    question: 'Did Wilt Chamberlain win MVP as a rookie?',
    answer: 'Yes. Wilt Chamberlain won MVP as a rookie in 1959-60, averaging 37.6 points and 27.0 rebounds, and also won Rookie of the Year. He won four MVPs in all: 1960, 1966, 1967 and 1968. Wes Unseld (1968-69) is the only other rookie MVP.',
    title: 'Did Wilt Win MVP as a Rookie? Yes, in 1959-60 · 1959-60 MVP Race',
    links: [['Wes Unseld, the other rookie MVP', 'story-wes-unseld-rookie-mvp'], ['Wilt averages 50 and Russell wins MVP', 'story-russell-mvp-over-wilt-50-1962'], ['1959-60 NBA season', 'nba-season-1959']],
  },
  'story-wes-unseld-rookie-mvp': {
    question: 'Did Wes Unseld win MVP as a rookie?',
    answer: 'Yes. Wes Unseld won both Rookie of the Year and MVP in 1968-69, averaging 13.8 points and 18.2 rebounds for a Baltimore team that won 57 games. Wilt Chamberlain (1959-60) is the only other player to win MVP as a rookie.',
    title: 'Wes Unseld: Rookie of the Year and MVP in 1968-69',
    links: [['Wilt, the first rookie MVP', 'story-wilt-rookie-mvp-1960'], ['1968 NBA draft', 'nba-draft-1968'], ['1968-69 NBA season', 'nba-season-1968']],
  },
  'story-russell-mvp-over-wilt-50-1962': {
    question: 'Did Wilt Chamberlain average 50 points in a season?',
    answer: 'Yes. Wilt Chamberlain averaged 50.4 points a game in 1961-62, including his 100-point game. The MVP went to Bill Russell anyway, because his Celtics were the first team to win 60 games.',
    title: 'Wilt Averaged 50 Points and Russell Won MVP · 1961-62 MVP Race',
    links: [['Wilt scores 100', 'story-wilt-100'], ['1961-62 NBA season', 'nba-season-1961'], ['Every MVP debate', 'nba-mvp-debates']],
  },
  'story-wilt-100': {
    question: 'When did Wilt Chamberlain score 100 points?',
    answer: 'Wilt Chamberlain scored 100 points on March 2, 1962, in Hershey, Pennsylvania, as the Philadelphia Warriors beat the Knicks 169-147. It is still the NBA single-game record, set in the season he averaged 50.4 points a game.',
    links: [['Wilt averages 50 and Russell wins MVP', 'story-russell-mvp-over-wilt-50-1962'], ['1961-62 NBA season', 'nba-season-1961']],
  },
  'story-jazz-move-to-utah': {
    question: 'When did the Jazz move to Utah?',
    answer: 'The Jazz moved from New Orleans to Salt Lake City in June 1979, after losing an estimated $10 million in New Orleans, and kept the name. Their first Utah season went 24-58.',
    title: 'When Did the Jazz Move to Utah? June 1979, From New Orleans',
    links: [['Utah Jazz history', 'team-jazz'], ['1979-80 NBA season', 'nba-season-1979']],
  },
  'story-bullets-become-wizards': {
    question: 'When did the Bullets become the Wizards?',
    answer: 'The Washington Bullets officially became the Washington Wizards on May 15, 1997, timed with the move to the new MCI Center. Owner Abe Pollin had grown uneasy with the name\'s connection to gun violence.',
    title: 'When Did the Bullets Become the Wizards? May 15, 1997',
    links: [['Washington Wizards history', 'team-wizards']],
  },
  'story-royals-win-1951-title': {
    question: 'When did the Rochester Royals win the championship?',
    answer: 'The Rochester Royals won the 1951 NBA championship, beating the New York Knicks 4-3 in the first Game 7 in Finals history. It is still the only NBA title for the franchise that became the Sacramento Kings.',
    title: 'Rochester Royals 1951 Championship: The First Finals Game 7',
    links: [['1950-51 NBA season', 'nba-season-1950'], ['Sacramento Kings history', 'team-kings']],
  },
  'story-heat-win-2006-title': {
    question: 'When did the Miami Heat win their first championship?',
    answer: 'The Miami Heat won their first championship in 2006, beating the Dallas Mavericks 4-2 in the Finals after losing the first two games. They clinched on June 20, 2006, with Dwyane Wade as the star of the series.',
    title: "Miami Heat's First Championship (2006): Wade, Shaq and the 0-2 Comeback",
    links: [['2005-06 NBA season', 'nba-season-2005'], ['Dallas blows a 2-0 Finals lead', 'story-mavs-collapse-2006-finals']],
  },
  'story-shot-clock': {
    question: 'Why was the 24-second shot clock introduced?',
    answer: 'The NBA added the 24-second shot clock for the 1954-55 season to stop teams from stalling, pushed by Syracuse Nationals owner Danny Biasone. Scoring jumped immediately.',
    title: 'Why the NBA Added the 24-Second Shot Clock (1954)',
    links: [['1954-55 NBA season', 'nba-season-1954']],
  },
  'story-sixers-9-73': {
    question: 'How bad were the 9-73 76ers?',
    answer: 'The 1972-73 Philadelphia 76ers went 9-73, still one of the worst records in NBA history, five years after a 68-win title team. Coach Roy Rubin was fired midseason.',
    title: 'The 9-73 76ers (1972-73): One of the Worst NBA Teams Ever',
    links: [['1972-73 NBA season', 'nba-season-1972']],
  },
  'story-linsanity': {
    question: 'What was Linsanity?',
    answer: 'Linsanity was Jeremy Lin\'s run with the Knicks in February 2012: the undrafted point guard came off the bench to lead a seven-game winning streak, averaging 22.5 points and 8.1 assists, with 38 against the Lakers. It ended that July when he signed with Houston.',
    title: 'Linsanity: Jeremy Lin\'s Knicks Run, February 2012',
    links: [['2011-12 NBA season', 'nba-season-2011']],
  },
  'story-melchiorre-first-pick-never-plays-1951': {
    question: 'Who was the first pick in 1951, and what was the point-shaving scandal?',
    answer: 'Baltimore took Bradley star Gene Melchiorre first in the 1951 draft, but he never played in the NBA because of his part in the college point-shaving scandal. The class became one of only two drafts with no Hall of Famers.',
    title: '1951 NBA Draft: The First Pick Who Never Played (Point-Shaving Scandal)',
    links: [['1951 NBA draft', 'nba-draft-1951']],
  },
  'story-iverson-mvp-2001': {
    question: 'When did Allen Iverson win MVP?',
    answer: 'Allen Iverson won the 2000-01 MVP after leading the league at 31.1 points for a 56-26 Philadelphia team, the best record in the East. He was the shortest and lightest player to win it, and then took the 76ers to the 2001 Finals.',
    links: [['Iverson\'s Sixers reach the 2001 Finals', 'story-sixers-2001-finals'], ['2000-01 NBA season', 'nba-season-2000']],
  },
  'nba-season-1946': {
    question: 'What was the first NBA season?',
    answer: 'The league\'s first season was 1946-47, played as the Basketball Association of America (BAA). The Philadelphia Warriors beat the Chicago Stags 4-1 in the first Finals. The BAA merged with the NBL in 1949 and became the NBA, starting with the 1949-50 season.',
    title: 'The First NBA Season (1946-47): The BAA, Predictions vs. What Happened',
    links: [['Joe Fulks and the Warriors win the first title', 'story-warriors-win-1947-baa-title'], ['1949-50: the first season as the NBA', 'nba-season-1949']],
  },
};
