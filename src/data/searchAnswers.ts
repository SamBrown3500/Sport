/*
 * Short answers to the questions people type into Google, shown in a box at
 * the top of the page Google sends them to, plus a title and description
 * written the way they search. Keyed by page address (story-…, move-…,
 * nba-season-…, nba-draft-…, player-…, or a question page's id).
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
    answer: 'After a torn Achilles and a fractured knee, Kobe Bryant\'s last years were spent on bad teams, and his final season was a 17-65 slog, the worst record in Lakers history, with no playoffs for a third straight year. Then, in his last game, on April 13, 2016, he scored 60 points in a win over Utah.',
    title: "Kobe Bryant's Last Game: 60 Points vs. Utah (April 13, 2016)",
    links: [['2015-16 NBA season', 'nba-season-2015'], ['Kobe Bryant, season by season', 'player-kobe-bryant']],
  },
  'move-durant-to-warriors-2016': {
    question: 'When did Kevin Durant go to the Warriors?',
    answer: 'It was called absolutely, positively shocking: Durant had been the face of the anti-superteam Thunder, and weeks after Golden State came back from 3-1 down on OKC, he signed with the 73-win Warriors on July 4, 2016, as a free agent, not in a trade. The Warriors became instant title favorites with talk of a dynasty, and it went about as predicted: titles in 2017 and 2018, with Durant Finals MVP both times.',
    title: 'Kevin Durant to the Warriors (July 4, 2016): Grades Then vs. Now',
    description: 'When Kevin Durant left OKC for Golden State in 2016, what people said that week, the grades it got, and how the two titles that followed compare.',
    links: [['Durant leaves OKC: the narrative', 'story-durant-leaves-for-warriors'], ['2016-17 NBA season', 'nba-season-2016']],
  },
  'story-sixers-draft-iverson': {
    question: 'When was Allen Iverson drafted?',
    answer: 'After four losing seasons, a league-worst 18-64 and misses on Shawn Bradley and Sharone Wright, the 76ers needed a hit, and they took Georgetown\'s Allen Iverson first in the 1996 draft. This time it worked: he was Rookie of the Year at 23.5 points a game, though the best career in the class turned out to be No. 13 pick Kobe Bryant\'s.',
    title: 'Allen Iverson Drafted No. 1 in 1996: What the 76ers Expected',
    links: [['1996 NBA draft', 'nba-draft-1996'], ['Allen Iverson, season by season', 'player-allen-iverson']],
  },
  'story-nba-bubble': {
    question: 'What was the NBA bubble?',
    answer: 'Before the 2019-20 season, GMs picked Kawhi Leonard and Paul George\'s Clippers to win the title, with the Lakers at 7%, and everyone expected a Lakers-Clippers conference finals. Then the season restarted on July 30, 2020, inside a bubble at Walt Disney World: 22 teams, no fans. The Clippers blew a 3-1 lead to Denver, and the Lakers beat Miami 4-2 for LeBron James\'s fourth title, months after Kobe Bryant\'s death.',
    title: 'What Was the NBA Bubble? The 2020 Orlando Season Explained',
    links: [['2019-20 NBA season', 'nba-season-2019'], ['Clippers blow 3-1 to Denver in the bubble', 'story-clippers-blow-3-1-nuggets-2020']],
  },
  'story-harden-mvp-2018': {
    question: 'Who won the 2018 NBA MVP?',
    answer: 'Before the season, half the GMs picked LeBron James for MVP and only 7% picked James Harden. Then Houston traded for Chris Paul, went 65-17 with the West\'s best record, and Harden won the 2017-18 MVP at 30.4 points and 8.8 assists, with James second. The Rockets took Golden State to seven in the conference finals before Paul\'s hamstring gave out.',
    title: 'James Harden Wins the 2018 NBA MVP · 2017-18 MVP Race',
    links: [['2017-18 NBA season', 'nba-season-2017'], ['Every MVP debate', 'nba-mvp-debates'], ['Who was favored to win MVP', 'nba-mvp-favorites-every-year']],
  },
  'move-lebron-to-lakers-2018': {
    question: 'When was LeBron traded to the Lakers?',
    answer: 'He wasn\'t traded. LeBron James signed with the Lakers as a free agent on July 1, 2018, the quietest bombshell in free agency history: the deal got an A+, though nobody knew if these Lakers could compete with Golden State. Year one was a mess, 37-45 with James hurt and no playoffs. A year later they traded for Anthony Davis and won the 2020 title in the bubble.',
    title: 'When Did LeBron Go to the Lakers? The 2018 Signing, Graded Then and Now',
    description: 'LeBron James signed with the Lakers on July 1, 2018 (he was not traded): what people said that week, the A+ grade, and how it turned out.',
    links: [['LeBron comes to the Lakers: the narrative', 'story-lebron-signs-with-lakers-2018'], ['The Orlando bubble title', 'story-nba-bubble']],
  },
  'story-maurice-stokes-injury-1958': {
    question: 'What happened to Maurice Stokes?',
    answer: 'Maurice Stokes went second in 1955, behind a No. 1 pick who lasted three seasons, and became Rookie of the Year and a Hall of Famer. In the Royals\' first season in Cincinnati, he suffered a major head injury in the final regular-season game of 1957-58 and was later paralyzed. Teammate Jack Twyman cared for him, and the league\'s teammate award now carries both their names.',
    title: 'Maurice Stokes Injury (1958): What Happened to the Royals Star',
    links: [['1957-58 NBA season', 'nba-season-1957'], ['1955 NBA draft (Stokes went No. 2)', 'nba-draft-1955']],
  },
  'story-gm-survey-2009-roy': {
    question: 'Who won 2009-10 NBA Rookie of the Year?',
    answer: 'Blake Griffin was supposed to run away with it: 79.3% of GMs picked the No. 1 pick before the season, and Tyreke Evans got 6.9%. Griffin broke his kneecap in preseason and missed the year, and Evans won 2009-10 Rookie of the Year, with Stephen Curry, a 3.4% pick, second.',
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
    answer: 'Nobody saw Denver coming. Before the season GMs made Milwaukee the title favorite, and the Nuggets, who had never won a title, got no votes and were ranked fourth in the West. They finished first, swept the Lakers in the conference finals and beat Miami 4-1 for the 2023 championship, with Nikola Jokic Finals MVP. The 58-win Bucks lost in the first round.',
    title: 'Who Won the 2023 NBA Championship? Nuggets Beat the Heat 4-1',
    description: 'The Denver Nuggets won the 2023 NBA title, 4-1 over Miami, their first ever. Who was favored before the playoffs, and how it played out.',
    links: [['2022-23 NBA season', 'nba-season-2022'], ['Nikola Jokic, season by season', 'player-nikola-jokic'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  },
  'story-magic-wants-out-westhead-fired-1981': {
    question: 'Who coached the Lakers in 1981?',
    answer: 'In November 1981 the Lakers looked like a mess: Paul Westhead, who had coached them to the 1980 title, was fired 11 games into 1981-82, less than a day after Magic Johnson said he wanted to be traded over Westhead\'s new offense. Pat Riley took over, and the mess became a title team: 50-21 and the 1982 championship, with Johnson Finals MVP.',
    title: '1981 Lakers Coach: Why Westhead Was Fired and Pat Riley Took Over',
    description: 'Paul Westhead coached the Lakers until November 19, 1981, the day after Magic Johnson asked to be traded. Pat Riley took over and won the 1982 title.',
    links: [["Pat Riley's Showtime Lakers", 'story-showtime-riley-titles'], ['1981-82 NBA season', 'nba-season-1981'], ['Pat Riley, season by season', 'player-pat-riley']],
  },
  'story-showtime-riley-titles': {
    question: 'When did Pat Riley leave the Lakers?',
    answer: 'Pat Riley inherited a Lakers team in turmoil when Paul Westhead was fired in November 1981, and he turned it into a dynasty: titles in 1982, 1985, 1987 and 1988 with Magic, Kareem, James Worthy and Michael Cooper. He coached them through 1989-90, a 63-19 season that ended in the playoffs, then left; he went on to the Knicks in 1991 and Miami in 1995.',
    title: "Pat Riley's Showtime Lakers (1981-1990): Four Titles and How It Ended",
    links: [['Westhead fired, Riley takes over', 'story-magic-wants-out-westhead-fired-1981'], ['Riley leaves the Knicks for Miami', 'story-heat-hire-pat-riley']],
  },
  'story-clippers-draft-blake-griffin': {
    question: 'When was Blake Griffin drafted?',
    answer: 'When the Clippers won the 2009 lottery, Blake Griffin was the one sure thing in the draft, a magic bullet that seemed fail-proof even for a franchise that kept losing its top picks. They took him first on June 25, 2009, and in preseason he broke his kneecap and missed the whole year. He came back to win 2010-11 Rookie of the Year unanimously, but none of it brought the Clippers any luck.',
    title: 'Blake Griffin Draft (2009): No. 1 Pick, Broken Kneecap, Rookie of the Year',
    description: 'Blake Griffin went first to the Clippers in the 2009 draft, missed his first season with a broken kneecap, then won 2010-11 Rookie of the Year.',
    links: [['2009 NBA draft', 'nba-draft-2009'], ['Thabeet goes second', 'story-thabeet-goes-second-2009'], ['Blake Griffin, season by season', 'player-blake-griffin']],
  },
  'story-jordan-drafted': {
    question: 'When did Michael Jordan get drafted?',
    answer: 'Two teams passed on Michael Jordan: Houston took Hakeem Olajuwon first and Portland took Sam Bowie second, so Chicago got Jordan with the third pick on June 19, 1984. Jordan was Rookie of the Year and had the best career in the class by win shares, ahead of both.',
    title: 'When Did Michael Jordan Get Drafted? No. 3 in 1984, After Olajuwon and Bowie',
    description: 'Michael Jordan went third to the Chicago Bulls on June 19, 1984, behind Hakeem Olajuwon and Sam Bowie, and how each of their careers turned out.',
    links: [['1984 NBA draft', 'nba-draft-1984'], ['Michael Jordan, season by season', 'player-michael-jordan']],
  },
  'story-lakers-draft-magic-1979': {
    question: 'What pick was Magic Johnson in the draft?',
    answer: 'The Lakers only had the No. 1 pick in 1979 because New Orleans owed it to them for signing Gail Goodrich. They used it on Michigan State sophomore Magic Johnson, the first underclassman ever taken first, a new kind of top pick, and he won a title as a rookie.',
    title: 'Magic Johnson Draft: No. 1 Pick in 1979, With a Pick From the Jazz',
    links: [['1979 NBA draft', 'nba-draft-1979'], ['Magic Johnson, season by season', 'player-magic-johnson']],
  },
  'story-wilt-rookie-mvp-1960': {
    question: 'Did Wilt Chamberlain win MVP as a rookie?',
    answer: 'Philadelphia had claimed Wilt Chamberlain as a high school senior, years before he could play, under a new territorial rule, and the bet paid off at once. As a rookie in 1959-60 he led the league at 37.6 points and 27.0 rebounds and won Rookie of the Year and MVP, though Boston still beat the Warriors in the playoffs. He won four MVPs in all, and only Wes Unseld has matched the rookie double.',
    title: 'Did Wilt Win MVP as a Rookie? Yes, in 1959-60 · 1959-60 MVP Race',
    links: [['Wes Unseld, the other rookie MVP', 'story-wes-unseld-rookie-mvp'], ['Wilt averages 50 and Russell wins MVP', 'story-russell-mvp-over-wilt-50-1962'], ['1959-60 NBA season', 'nba-season-1959']],
  },
  'story-wes-unseld-rookie-mvp': {
    question: 'Did Wes Unseld win MVP as a rookie?',
    answer: 'San Diego won the 1968 coin flip and took Elvin Hayes first, leaving Wes Unseld to Baltimore at No. 2. Unseld\'s rebounding and outlet passes turned the Bullets around immediately: 57 wins, their first division title, and both Rookie of the Year and MVP in 1968-69, the only player besides Wilt Chamberlain to win both as a rookie.',
    title: 'Wes Unseld: Rookie of the Year and MVP in 1968-69',
    links: [['Wilt, the first rookie MVP', 'story-wilt-rookie-mvp-1960'], ['1968 NBA draft', 'nba-draft-1968'], ['1968-69 NBA season', 'nba-season-1968']],
  },
  'story-russell-mvp-over-wilt-50-1962': {
    question: 'Did Wilt Chamberlain average 50 points in a season?',
    answer: 'Yes: Wilt Chamberlain averaged a record 50.4 points in 1961-62, including his 100-point game, and still didn\'t win MVP. The players voted for Bill Russell, whose Celtics were the first team to win 60 games, by almost twice Chamberlain\'s share, and the argument over which of them mattered more never went away.',
    title: 'Wilt Averaged 50 Points and Russell Won MVP · 1961-62 MVP Race',
    links: [['Wilt scores 100', 'story-wilt-100'], ['1961-62 NBA season', 'nba-season-1961'], ['Every MVP debate', 'nba-mvp-debates'], ['Who was favored to win MVP', 'nba-mvp-favorites-every-year']],
  },
  'story-wilt-100': {
    question: 'When did Wilt Chamberlain score 100 points?',
    answer: 'On March 2, 1962, in Hershey, Pennsylvania, three months after his coach predicted he would do it someday. Wilt Chamberlain\'s 100 came as the Philadelphia Warriors beat the Knicks 169-147. It is still the NBA record, and it came in a season he averaged 50.4 a game and lost the MVP to Bill Russell anyway.',
    links: [['Wilt averages 50 and Russell wins MVP', 'story-russell-mvp-over-wilt-50-1962'], ['1961-62 NBA season', 'nba-season-1961']],
  },
  'story-jazz-move-to-utah': {
    question: 'When did the Jazz move to Utah?',
    answer: 'The Jazz were losing money in New Orleans, an estimated $10 million in all, and drawing 8,883 a game, so in June 1979 they moved to Salt Lake City and kept a name that made no sense in Utah. The first Utah season went 24-58 in front of 7,821 a night.',
    title: 'When Did the Jazz Move to Utah? June 1979, From New Orleans',
    links: [['Utah Jazz history', 'team-jazz'], ['1979-80 NBA season', 'nba-season-1979']],
  },
  'story-bullets-become-wizards': {
    question: 'When did the Bullets become the Wizards?',
    answer: 'Owner Abe Pollin had grown uneasy with the Bullets name and its link to gun violence, a feeling deepened by the 1995 assassination of his friend Yitzhak Rabin. On May 15, 1997, the team officially became the Washington Wizards, timed with its move to the new MCI Center.',
    title: 'When Did the Bullets Become the Wizards? May 15, 1997',
    links: [['Washington Wizards history', 'team-wizards']],
  },
  'story-royals-win-1951-title': {
    question: 'When did the Rochester Royals win the championship?',
    answer: 'Minneapolis had won two straight titles and was the team to beat, but Rochester knocked the Lakers out 3-1 in the division finals. The Royals won the first three games of the 1951 Finals against the Knicks, lost the next three, and survived the first Game 7 in Finals history by four points at home. It is still the only title for the franchise that became the Sacramento Kings.',
    title: 'Rochester Royals 1951 Championship: The First Finals Game 7',
    links: [['1950-51 NBA season', 'nba-season-1950'], ['Sacramento Kings history', 'team-kings']],
  },
  'story-heat-win-2006-title': {
    question: 'When did the Miami Heat win their first championship?',
    answer: 'Detroit had won 64 games and Miami still beat them, but when Dallas won the first two games of the 2006 Finals easily, holding Shaq to five points in Game 2, it looked over. Then Dwyane Wade scored 42, 36 and 43, and the Heat won four straight, clinching on June 20, 2006, for their first championship.',
    title: "Miami Heat's First Championship (2006): Wade, Shaq and the 0-2 Comeback",
    links: [['2005-06 NBA season', 'nba-season-2005'], ['Dallas blows a 2-0 Finals lead', 'story-mavs-collapse-2006-finals']],
  },
  'story-shot-clock': {
    question: 'Why was the 24-second shot clock introduced?',
    answer: 'Teams were stalling, and Syracuse Nationals owner Danny Biasone pushed the league to do something about it. The NBA added a 24-second shot clock in the fall of 1954, scoring jumped immediately, and the modern game was born.',
    title: 'Why the NBA Added the 24-Second Shot Clock (1954)',
    links: [['1954-55 NBA season', 'nba-season-1954']],
  },
  'story-sixers-9-73': {
    question: 'How bad were the 9-73 76ers?',
    answer: 'Five years after winning 68 games and the title, the 1972-73 76ers went 9-73, still one of the worst records in NBA history, and coach Roy Rubin was fired midseason.',
    title: 'The 9-73 76ers (1972-73): One of the Worst NBA Teams Ever',
    links: [['1972-73 NBA season', 'nba-season-1972']],
  },
  'story-linsanity': {
    question: 'What was Linsanity?',
    answer: 'Jeremy Lin was an undrafted point guard stuck on the Knicks\' bench. In February 2012 he started a seven-game winning streak, averaging 22.5 points and 8.1 assists, with 38 against the Lakers, sold out the Garden and pushed ticket prices up as much as 50%. It was over that July, when he signed with Houston.',
    title: 'Linsanity: Jeremy Lin\'s Knicks Run, February 2012',
    links: [['2011-12 NBA season', 'nba-season-2011']],
  },
  'story-melchiorre-first-pick-never-plays-1951': {
    question: 'Who was the first pick in 1951, and what was the point-shaving scandal?',
    answer: 'Baltimore thought Bradley star Gene Melchiorre was worth the first pick in 1951. He never played a game in the NBA because of his part in the college point-shaving scandal, and the class turned out to be one of only two drafts with no Hall of Famers.',
    title: '1951 NBA Draft: The First Pick Who Never Played (Point-Shaving Scandal)',
    links: [['1951 NBA draft', 'nba-draft-1951']],
  },
  'story-iverson-mvp-2001': {
    question: 'When did Allen Iverson win MVP?',
    answer: 'Tim Duncan and Shaquille O\'Neal were the league\'s established stars, but in 2000-01 Allen Iverson led the league at 31.1 points, the 76ers went 56-26 for the East\'s best record, and he won MVP over both of them, the shortest and lightest player ever to win it. Then he took Philadelphia to the Finals.',
    links: [['Iverson\'s Sixers reach the 2001 Finals', 'story-sixers-2001-finals'], ['2000-01 NBA season', 'nba-season-2000']],
  },
  /* ── From the Dec. 8 Search Console export: pages Google already shows, for the question people asked ── */
  'story-thunder-win-2025-title': {
    question: 'Who won the 2025 NBA championship?',
    answer: 'After 68 wins, the Thunder were supposed to steamroll the 2025 playoffs, and in the Finals Indiana was seen as a feel-good story with no chance. It was closer than that: Denver took OKC to seven games, and the Pacers stole Game 1 and forced a Game 7, where Tyrese Haliburton tore his Achilles early. Oklahoma City won the series 4-3 for the title, and Shai Gilgeous-Alexander swept MVP, Finals MVP and the scoring title.',
    title: 'Who Won the 2025 NBA Championship? Thunder Beat the Pacers in 7',
    description: 'The Oklahoma City Thunder won the 2025 NBA title, 4-3 over Indiana. They were heavy favorites after 68 wins; how Denver and the Pacers nearly upset them.',
    links: [['2024-25 NBA season', 'nba-season-2024'], ['Shai Gilgeous-Alexander, season by season', 'player-shai-gilgeous-alexander'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  },
  'story-celtics-beat-lakers-1984': {
    question: 'Who won the 1984 NBA Finals?',
    answer: 'The Magic Johnson and Larry Bird rivalry had started in the 1979 NCAA final, and in 1984 it finally reached the NBA Finals: Boston (62-20) against Los Angeles (54-28), the league\'s two best records. The teams traded wins all series, and the Celtics won Game 7, 111-102, with Bird as Finals MVP. It is often called one of the greatest Finals ever.',
    title: '1984 NBA Finals: Celtics Beat the Lakers in Game 7, Bird vs. Magic',
    links: [['1983-84 NBA season', 'nba-season-1983'], ['Larry Bird, season by season', 'player-larry-bird'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  },
  'story-royals-draft-oscar-robertson': {
    question: 'When was Oscar Robertson drafted?',
    answer: 'After back-to-back 19-win seasons, the Cincinnati Royals used their territorial pick in 1960 on the University of Cincinnati\'s Oscar Robertson, who was also the first overall pick; Jerry West went second. Robertson delivered at once, averaging 30.5 points, 10.1 rebounds and 9.7 assists to win Rookie of the Year, though the team still went 33-46.',
    title: 'Oscar Robertson Draft (1960): Cincinnati\'s Territorial Pick and No. 1 Overall',
    links: [['1960 NBA draft', 'nba-draft-1960'], ['Oscar Robertson, season by season', 'player-oscar-robertson']],
  },
  'story-jordan-first-mvp-1988': {
    question: 'When did Michael Jordan win his first MVP?',
    answer: 'Larry Bird and Magic Johnson had won the previous four MVP awards between them. In 1987-88 Michael Jordan led the league at 35.0 points on 53.5 percent shooting, was named Defensive Player of the Year, and won his first MVP clearly ahead of both, with Bird and Magic nearly tied for second. He was only the fourth guard to win it.',
    title: "Michael Jordan's First MVP (1988): Ahead of Bird and Magic · 1987-88 MVP Race",
    links: [['1987-88 NBA season', 'nba-season-1987'], ['Michael Jordan, season by season', 'player-michael-jordan'], ['Every MVP debate', 'nba-mvp-debates'], ['Who was favored to win MVP', 'nba-mvp-favorites-every-year']],
  },
  'story-lebron-drafted': {
    question: 'Which team drafted LeBron James?',
    answer: 'The top three of the 2003 draft were settled before draft night, and LeBron James, the most hyped high school player ever, went first to his home-state Cleveland Cavaliers on June 26, 2003. The worry was whether fans could handle a rookie who struggled, and some scouts thought second pick Darko Milicic had more potential. James scored 20.9 a game and was Rookie of the Year; Milicic scored 1.4 a game as a rookie.',
    title: 'LeBron James Draft (2003): No. 1 Pick to Cleveland Out of High School',
    description: 'LeBron James went first to the Cleveland Cavaliers on June 26, 2003. What was expected of him and of No. 2 pick Darko Milicic, and how it turned out.',
    links: [['2003 NBA draft', 'nba-draft-2003'], ['"More potential than James": Darko goes second', 'story-darko-more-potential-than-lebron-2003'], ['LeBron James, season by season', 'player-lebron-james']],
  },
  'story-bucks-draft-giannis': {
    question: 'When was Giannis Antetokounmpo drafted?',
    answer: 'On June 27, 2013, the Bucks used the 15th pick on Giannis Antetokounmpo, an 18-year-old from Greece who was raw and unproven, in a draft where Anthony Bennett surprised everyone by going first. He averaged 6.8 points as a rookie on a 15-67 team, but within a few years he was an All-Star, then MVP in 2019 and 2020, and the best player in the class.',
    title: 'When Was Giannis Drafted? No. 15 in 2013, the Raw 18-Year-Old From Greece',
    links: [['2013 NBA draft', 'nba-draft-2013'], ['Nobody saw Bennett going first', 'story-cavs-shock-with-bennett-2013'], ['Giannis Antetokounmpo, season by season', 'player-giannis-antetokounmpo']],
  },
  'story-cavs-shock-with-bennett-2013': {
    question: 'Who was supposed to go first in the 2013 NBA draft?',
    answer: 'Most mock drafts had Kentucky\'s Nerlens Noel going first, with Alex Len gaining ground in the final days. Cleveland took UNLV\'s Anthony Bennett instead, called a reach, and Bennett said he was "just as surprised as everybody else." He lasted four NBA seasons, while No. 2 pick Victor Oladipo was Rookie of the Year runner-up and No. 15 pick Giannis Antetokounmpo became the best of the class.',
    title: 'Anthony Bennett, No. 1 Pick (2013): The Draft Shock Nobody Saw Coming',
    links: [['2013 NBA draft', 'nba-draft-2013'], ['Giannis goes 15th', 'story-bucks-draft-giannis'], ['Draft busts and steals', 'nba-draft-busts-and-steals']],
  },
  'story-pistons-win-2004-title': {
    question: 'How did the Pistons win the 2004 championship?',
    answer: 'Detroit went into the 2004 Finals as heavy underdogs: the best of a feeble East was supposed to come up short against the Lakers\' attempted superteam. Instead the Pistons, with Ben Wallace their only All-Star, won in five, called possibly one of basketball\'s greatest upsets. "Nobody gave us a chance," Chauncey Billups said.',
    title: '2004 Detroit Pistons Championship: The Upset of the Lakers\' Superteam',
    links: [['2003-04 NBA season', 'nba-season-2003'], ['Ben Wallace, season by season', 'player-ben-wallace'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  },
  'story-draymond-punches-poole': {
    question: 'When did Draymond Green punch Jordan Poole?',
    answer: 'The Warriors opened 2022-23 as defending champions, but days before the season, on October 5, 2022, Draymond Green punched teammate Jordan Poole in practice. He got a one-game suspension, and the incident fractured the team\'s chemistry: Golden State finished 44-38 as the sixth seed, beat Sacramento in the first round, then lost to the Lakers 4-2.',
    title: 'When Did Draymond Punch Jordan Poole? October 5, 2022',
    links: [['2022-23 NBA season', 'nba-season-2022'], ['Draymond Green, season by season', 'player-draymond-green']],
  },
  'story-durant-mvp-2014': {
    question: 'Who won the 2014 NBA MVP?',
    answer: 'Kevin Durant had finished second to LeBron James in MVP voting three times, and in April 2013 he said he was "done with being second." In 2013-14, with Russell Westbrook hurt for half the year, he averaged 32 a game and scored 25 or more in 41 straight games, and he finally won MVP, with James second. His speech calling his mother "the real MVP" became a cultural moment.',
    title: 'Kevin Durant Wins the 2014 NBA MVP Over LeBron · 2013-14 MVP Race',
    links: [['2013-14 NBA season', 'nba-season-2013'], ['Kevin Durant, season by season', 'player-kevin-durant'], ['Every MVP debate', 'nba-mvp-debates'], ['Who was favored to win MVP', 'nba-mvp-favorites-every-year']],
  },
  'story-lebron-first-mvp-2009': {
    question: 'Who won the 2009 NBA MVP?',
    answer: 'Adding Mo Williams turned Cleveland into a 66-16 team in 2008-09, a franchise record and the league\'s best, and LeBron James won his first MVP with 109 first-place votes, well ahead of Kobe Bryant and Dwyane Wade. He was the first Cavalier to win it.',
    title: 'LeBron James Wins the 2009 NBA MVP, His First · 2008-09 MVP Race',
    links: [['2008-09 NBA season', 'nba-season-2008'], ['LeBron James, season by season', 'player-lebron-james'], ['Every MVP debate', 'nba-mvp-debates'], ['Who was favored to win MVP', 'nba-mvp-favorites-every-year']],
  },
  'story-duncan-repeats-over-garnett-2003': {
    question: 'Who won the 2003 NBA MVP?',
    answer: 'Kevin Garnett put up 23.0 points, 13.4 rebounds and 6.0 assists for Minnesota in 2002-03, but Tim Duncan\'s 23.3 points, career-high 12.9 rebounds and 2.9 blocks for the 60-22 Spurs won him a second straight MVP. Duncan finished the season with the title and Finals MVP, and Garnett won the award the next year.',
    title: '2003 NBA MVP: Tim Duncan Repeats Over Kevin Garnett · 2002-03 MVP Race',
    links: [['2002-03 NBA season', 'nba-season-2002'], ['Tim Duncan, season by season', 'player-tim-duncan'], ['Every MVP debate', 'nba-mvp-debates'], ['Who was favored to win MVP', 'nba-mvp-favorites-every-year']],
  },
  'nba-season-2026': {
    question: 'What were the predictions for the 2026-27 NBA season?',
    answer: 'In the preseason, the 76ers with LeBron at point guard were the team to watch if they stayed healthy, Indiana was expected back near the top of the East, and Miami with Giannis looked like a fringe contender. In the West, San Antonio was seen as the team in the way of OKC and Minnesota. The season is still being played, and this page tracks each prediction against what happens.',
    title: '2026-27 NBA Season Preview: Predictions and Contenders vs. What\'s Happened',
    description: 'Before the 2026-27 NBA season: the title contenders, the doubts and the predictions for every team, tracked against what is actually happening.',
    links: [['2025-26 NBA season', 'nba-season-2025'], ['Who was favored every Finals', 'nba-finals-favorites-every-year']],
  },
  'player-tyrese-haliburton': {
    question: 'Is Tyrese Haliburton good?',
    answer: 'When Indiana traded All-Star Domantas Sabonis for Tyrese Haliburton in February 2022, many said his jumper wouldn\'t translate. In December 2022 Wally Szczerbiak called him a "fake wannabe All-Star" on live TV, and he answered with a 22-point, 23-assist game. In 2025 his peers voted him the most overrated player in the league, right before a playoff run of game winners that took Indiana to Game 7 of the Finals, where he tore his Achilles early.',
    title: 'Is Tyrese Haliburton Overrated? The Doubts vs. What Happened',
    links: [['Is Haliburton overrated?', 'story-haliburton-overrated-debate'], ['The Sabonis trade', 'story-pacers-trade-sabonis-for-haliburton'], ['The Thunder win the 2025 title', 'story-thunder-win-2025-title']],
  },
  'nba-season-1946': {
    question: 'What was the first NBA season?',
    answer: 'The league\'s first season was 1946-47, played as the Basketball Association of America (BAA). The Philadelphia Warriors beat the Chicago Stags 4-1 in the first Finals. The BAA merged with the NBL in 1949 and became the NBA, starting with the 1949-50 season.',
    title: 'The First NBA Season (1946-47): The BAA, Predictions vs. What Happened',
    links: [['Joe Fulks and the Warriors win the first title', 'story-warriors-win-1947-baa-title'], ['1949-50: the first season as the NBA', 'nba-season-1949']],
  },
};
