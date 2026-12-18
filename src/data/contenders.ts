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
  1946: [
    { team: 'Washington Capitols', billed: 'favorite', why: `Went 49-11, ten games better than anyone in the league's first season.` },
    { team: 'Chicago Stags', billed: 'contender', why: `The West's runner-up, sent into one long playoff series against Washington under the first-year format.` },
    { team: 'Philadelphia Warriors', billed: 'long-shot', why: `Only second in the East, but Joe Fulks led the league at 23.2 points a game with a jump shot in an era of set shots.` },
  ],
  1947: [
    { team: 'Philadelphia Warriors', billed: 'favorite', why: `The defending champions won the East and had home court in the Finals.` },
    { team: 'Baltimore Bullets', billed: 'long-shot', why: `A 28-20 team that needed a tiebreaker just to finish second in the West and came through the runners-up bracket.` },
  ],
  1948: [
    { team: 'Rochester Royals', billed: 'favorite', why: `Just arrived from the NBL and had the league's best record at 45-15.` },
    { team: 'Minneapolis Lakers', billed: 'contender', why: `The NBL champions the year before, with George Mikan, switched leagues and finished a game behind Rochester.` },
    { team: 'Washington Capitols', billed: 'contender', why: `Red Auerbach's team won the East.` },
  ],
  1949: [
    { team: 'Syracuse Nationals', billed: 'favorite', why: `Dolph Schayes's Nationals had the new NBA's best record, 51-13, and with it home court in the Finals.` },
    { team: 'Minneapolis Lakers', billed: 'contender', why: `Two straight pro titles and George Mikan, the league's leading scorer at 27.4 points.` },
    { team: 'Rochester Royals', billed: 'contender', why: `Tied Minneapolis for the Central's best record at 51-17 before losing a one-game tiebreaker.` },
  ],
  1950: [
    { team: 'Minneapolis Lakers', billed: 'favorite', why: `Had won two straight titles and finished with the league's best record.` },
    { team: 'Rochester Royals', billed: 'contender', why: `The Lakers' longtime rival in the West, with a 41-27 record.` },
    { team: 'New York Knicks', billed: 'long-shot', why: `A 36-30 team still trying to sell pro basketball in a city that belonged to baseball and hockey, on about $100,000 in total salary.` },
  ],
  1951: [
    { team: 'Rochester Royals', billed: 'favorite', why: `The defending champions had the best record at 41-25.` },
    { team: 'Minneapolis Lakers', billed: 'contender', why: `George Mikan's Lakers, a year removed from back-to-back titles.` },
    { team: 'New York Knicks', billed: 'long-shot', why: `Third in the East, a year after losing Game 7 of the Finals.` },
  ],
  1952: [
    { team: 'Minneapolis Lakers', billed: 'favorite', why: `The league's best record at 48-22 and home court.` },
    { team: 'New York Knicks', billed: 'contender', why: `Back for a third straight Finals, a game behind the Lakers' record.` },
  ],
  1953: [
    { team: 'Minneapolis Lakers', billed: 'favorite', why: `George Mikan was so dominant the league had widened the lane to slow him down, and the Lakers had won back-to-back titles.` },
    { team: 'Syracuse Nationals', billed: 'contender', why: `Dolph Schayes's Nationals came out of the East.` },
  ],
  1954: [
    { team: 'Syracuse Nationals', billed: 'favorite', why: `Owner Danny Biasone had pushed for the new 24-second shot clock, and Dolph Schayes's team tied for the league's best record and won the East.` },
    { team: 'Fort Wayne Pistons', billed: 'contender', why: `Won the West at 43-29, the same record as Syracuse.` },
  ],
  1955: [
    { team: 'Philadelphia Warriors', billed: 'favorite', why: `Philadelphia native Paul Arizin led the league's best team at 45-27.` },
    { team: 'Fort Wayne Pistons', billed: 'contender', why: `Back in the Finals for a second straight year after winning the West.` },
  ],
  1956: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Had the best record at 44-28 in rookie Bill Russell's first season.` },
    { team: 'St. Louis Hawks', billed: 'long-shot', why: `Came out of a West where nobody finished above .500, at 34-38.` },
  ],
  1957: [
    { team: 'Boston Celtics', billed: 'favorite', why: `The defending champions, with Bill Russell, had the league's best record.` },
    { team: 'St. Louis Hawks', billed: 'contender', why: `Had pushed Boston to double overtime of Game 7 the year before, and Alex Hannum's team won the West.` },
  ],
  1958: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Built on Bill Russell's defense and Red Auerbach's fast break, with the league's best record.` },
    { team: 'St. Louis Hawks', billed: 'contender', why: `The defending champions won the West again behind Bob Pettit.` },
  ],
  1959: [
    { team: 'Boston Celtics', billed: 'favorite', why: `The defending champions went 59-16, the best record by 10 games.` },
    { team: 'Philadelphia Warriors', billed: 'contender', why: `Rookie Wilt Chamberlain made them Boston's first test in the East.` },
    { team: 'St. Louis Hawks', billed: 'contender', why: `Built around Bob Pettit and Cliff Hagan, they won the West.` },
  ],
  1960: [
    { team: 'Boston Celtics', billed: 'favorite', why: `The two-time defending champions had the best record at 57-22.` },
    { team: 'St. Louis Hawks', billed: 'contender', why: `At 51-28 they met Boston in the Finals for the fourth time in five years.` },
  ],
  1961: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Three straight titles and the league's best record.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Newly moved to Los Angeles, the NBA's first West Coast team, and built around Elgin Baylor and Jerry West.` },
  ],
  1962: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Four straight titles and the best record at 58-22, in Bob Cousy's last season.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Second-best record at 53-27, with Elgin Baylor and Jerry West.` },
    { team: 'Cincinnati Royals', billed: 'dark-horse', why: `Oscar Robertson's Royals were the East's other threat.` },
  ],
  1963: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Favored again before the season for their depth, after five straight titles, and went 59-21 without the retired Bob Cousy.` },
    { team: 'San Francisco Warriors', billed: 'dark-horse', why: `Called the league's most unknown quantity before the season, then won the West at 48-32, setting up the first Russell-Chamberlain Finals.` },
    { team: 'Cincinnati Royals', billed: 'contender', why: `Called the most serious challenge yet to Boston before the season. Went 55-25 and lost the East finals 4-1.` },
  ],
  1964: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Six straight titles and a record 62 wins.` },
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Traded for Wilt Chamberlain in January.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Elgin Baylor and Jerry West won the West, before Baylor hurt his knee in the West finals.` },
  ],
  1965: [
    { team: 'Philadelphia 76ers', billed: 'favorite', why: `Finished a game ahead of Boston for the league's best record, with Wilt Chamberlain.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Seven straight titles, and Red Auerbach announced it was his last season, giving the league "one last shot" at him.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Elgin Baylor and Jerry West, trying again after losing the Finals to Boston in 1962 and 1963.` },
  ],
  1966: [
    { team: 'Philadelphia 76ers', billed: 'favorite', why: `New coach Alex Hannum built a balanced offense around Wilt Chamberlain, Hal Greer and Chet Walker, and they went 68-13.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Eight straight titles, now with Bill Russell as player-coach.` },
    { team: 'San Francisco Warriors', billed: 'contender', why: `Won the West at 44-37.` },
  ],
  1967: [
    { team: 'Philadelphia 76ers', billed: 'favorite', why: `The defending champions had the league's best record again.` },
    { team: 'St. Louis Hawks', billed: 'contender', why: `Won the West with the second-best record in the league.` },
    { team: 'Boston Celtics', billed: 'long-shot', why: `Only third in the league at 54-28, and its stars were getting old.` },
  ],
  1968: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Traded for reigning MVP Wilt Chamberlain to join Jerry West and Elgin Baylor and were supposed to be unbeatable. Las Vegas made them 11-5 Finals favorites because of Wilt.` },
    { team: 'Boston Celtics', billed: 'long-shot', why: `An aging team, fourth in the East at 48-34, in what would be Bill Russell's last season.` },
  ],
  1969: [
    { team: 'New York Knicks', billed: 'favorite', why: `Before the season few people didn't expect them to win the East and beat the Lakers for their first title. Red Holzman's defense-first team had the league's best record.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The West favorite before the season, with Wilt Chamberlain, Jerry West and Elgin Baylor, back in the Finals after losing Game 7 the year before.` },
  ],
  1970: [
    { team: 'Milwaukee Bucks', billed: 'favorite', why: `Traded for an unhappy Oscar Robertson to pair with Kareem Abdul-Jabbar, then went 66-16 with a 20-game winning streak.` },
    { team: 'New York Knicks', billed: 'contender', why: `The defending champions.` },
    { team: 'Baltimore Bullets', billed: 'long-shot', why: `A 42-40 team that came out of the East.` },
  ],
  1971: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `With Wilt Chamberlain focused on rebounding, defense and passing, they won 33 straight games, odds a computer put at 15,000 to 1.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `The defending champions with Kareem Abdul-Jabbar and Oscar Robertson.` },
    { team: 'New York Knicks', billed: 'contender', why: `The 1970 champions came out of the East again.` },
  ],
  1972: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Went 68-14, 11 games better than New York, and had home court in the East finals. When John Havlicek hurt his shoulder in Game 3, the Knicks were given the edge.` },
    { team: 'New York Knicks', billed: 'contender', why: `Right after losing the 1972 Finals they were called the favorites for 1973 if Willis Reed could play. They added Jerry Lucas and Earl Monroe to the 1970 core and won 57.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The defending champions, back in the Finals.` },
  ],
  1973: [
    { team: 'Milwaukee Bucks', billed: 'contender', why: `In the preseason elite group, with no clear favorite named. Kareem Abdul-Jabbar's Bucks won 59 games and had home court in the Finals.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Named with the Knicks as the East's best before the season. Won the East a year after their 68-win team fell to the Knicks.` },
    { team: 'New York Knicks', billed: 'contender', why: `The defending champions, in the preseason elite group with Boston. Lost to the Celtics 4-1 in the East finals.` },
  ],
  1974: [
    { team: 'Washington Bullets', billed: 'favorite', why: `Tied Boston for the best record at 60-22 and knocked the Celtics out, so they were heavy favorites in the Finals.` },
    { team: 'Boston Celtics', billed: 'contender', why: `The defending champions, tied for the league's best record.` },
    { team: 'Golden State Warriors', billed: 'long-shot', why: `A 48-34 team that reached the Finals as a heavy underdog.` },
  ],
  1975: [
    { team: 'Golden State Warriors', billed: 'contender', why: `The defending champions went 59-23 and were the West's top seed.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Had blown their chance as a 60-win team the year before and won 54 this time.` },
    { team: 'Phoenix Suns', billed: 'long-shot', why: `A 42-40 team.` },
    { team: 'Washington Bullets', billed: 'favorite', why: `The preseason title pick after reaching the 1975 Finals, predicted to beat the Lakers in the Finals.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Predicted before the season to reach the Finals against Washington, with Kareem Abdul-Jabbar newly arrived.` },
  ],
  1976: [
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Called the class of the East before the season, then bought Julius Erving from the Nets days later.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Kareem Abdul-Jabbar's Lakers had the league's best record at 53-29.` },
    { team: 'Portland Trail Blazers', billed: 'long-shot', why: `Had missed the playoffs in each of their first six seasons, before Bill Walton, Maurice Lucas and new coach Jack Ramsay.` },
    { team: 'Golden State Warriors', billed: 'contender', why: `Expected before the season to dominate the West, unless Bill Walton came through for Portland.` },
  ],
  1977: [
    { team: 'Portland Trail Blazers', billed: 'favorite', why: `The defending champions had the league's best record at 58-24 with MVP Bill Walton, until a stress fracture in his foot was found in the playoffs.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Rebuilt around Kareem Abdul-Jabbar and picked before the season to win the Pacific and perhaps the title. Won 20 of 26 after the All-Star break and looked like a late title threat.` },
    { team: 'Washington Bullets', billed: 'long-shot', why: `Had lost the Finals in 1971 and 1975 and were only the East's third seed at 44-38.` },
    { team: 'Seattle SuperSonics', billed: 'long-shot', why: `Called a big question mark in a tough division before the season, then started 5-17 before Lenny Wilkens took over.` },
  ],
  1978: [
    { team: 'Washington Bullets', billed: 'favorite', why: `The defending champions had the best record, 54-28, and home court in a Finals rematch, after coming back from 3-1 down against San Antonio.` },
    { team: 'Seattle SuperSonics', billed: 'contender', why: `Lost Game 7 of the Finals to Washington the year before.` },
  ],
  1979: [
    { team: 'Boston Celtics', billed: 'contender', why: `Rookie Larry Bird helped make them the league's best team at 61-21.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Seen as Seattle's main rival in the Pacific. Already had Kareem Abdul-Jabbar and added Magic Johnson with the first pick.` },
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Julius Erving's 76ers won 59.` },
    { team: 'Seattle SuperSonics', billed: 'favorite', why: `The defending champions were favored to repeat before the season.` },
  ],
  1980: [
    { team: 'Philadelphia 76ers', billed: 'favorite', why: `Before the season, many coaches and general managers thought it was finally Philadelphia's time.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Added Robert Parish and Kevin McHale, which their coach said closed the gap with Philadelphia physically. Both teams went 62-20.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `Milwaukee's owner talked like he already had the title.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The champions, but nobody had repeated in 11 years, and coaches and GMs doubted Kareem Abdul-Jabbar's motivation at 33 and whether Magic could match his rookie year.` },
  ],
  1981: [
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Before the season, people asked whether money could buy them a title after Magic Johnson's 25-year, $25 million deal; they were favored to win the Pacific. Eleven games in, Johnson said he wanted to be traded and Paul Westhead was fired. Pat Riley took over.` },
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Julius Erving's 76ers, with Andrew Toney, the guard who scored 46 on the Lakers in March.` },
    { team: 'Boston Celtics', billed: 'favorite', why: `The defending champions, whose coach said they had a chance to win it again, had the league's best record at 63-19.` },
  ],
  1982: [
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Had lost the Finals to the Lakers twice in three years, then added reigning MVP Moses Malone and went 65-17.` },
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Before the season the champions were favored to become the first repeat winners in 13 seasons, and Malone was expected to need time to fit in with Philadelphia.` },
  ],
  1983: [
    { team: 'Boston Celtics', billed: 'favorite', why: `The league's best record at 62-20, with Larry Bird.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Magic Johnson's Lakers had the second-best record, and the Bird and Magic rivalry was finally set for the Finals.` },
  ],
  1984: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Brought back the whole title team to try to become the first repeat champion since 1969, and won 63 games.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The angle in L.A. was winning it "for Kareem," 37 and talking about retiring.` },
    { team: 'Denver Nuggets', billed: 'dark-horse', why: `Alex English and Doug Moe's free-flowing, high-scoring team had its best year, 52 wins and the Midwest Division.` },
  ],
  1985: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Larry Bird's Celtics had the league's best record at 67-15.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The defending champions, back to defend the title against Boston.` },
    { team: 'Houston Rockets', billed: 'dark-horse', why: `Paired 1984 No. 1 pick Hakeem Olajuwon with Ralph Sampson, the "Twin Towers."` },
  ],
  1986: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Went 65-17 with three titles in the decade, as many as Boston.` },
    { team: 'Boston Celtics', billed: 'contender', why: `The defending champions, still reeling from Len Bias's death after the 1986 draft.` },
    { team: 'Philadelphia 76ers', billed: 'long-shot', why: `In a summer when 25 players changed teams in a rush to get bigger, Red Auerbach doubted their trades of Moses Malone and the No. 1 pick.` },
  ],
  1987: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Rivals conceded the West before the season, and Portland's coach said his team was "playing for second place." Nobody had repeated since 1969.` },
    { team: 'Atlanta Hawks', billed: 'contender', why: `A real threat after 57 wins the year before, with Dominique Wilkins.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Larry Bird's Celtics, champions two years earlier.` },
  ],
  1988: [
    { team: 'Detroit Pistons', billed: 'favorite', why: `Had lost a seven-game Finals to the Lakers, and were called "scary" and "awesome" in previews.` },
    { team: 'Atlanta Hawks', billed: 'contender', why: `Added Moses Malone and Reggie Theus to Dominique Wilkins, a trio that "looked unbeatable on paper" and was supposed to end Atlanta's early playoff exits.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The two-time defending champions.` },
  ],
  1989: [
    { team: 'Detroit Pistons', billed: 'favorite', why: `The defending champion Bad Boys went 59-23.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Had the West's best record at 63-19.` },
    { team: 'Portland Trail Blazers', billed: 'dark-horse', why: `Clyde Drexler's Blazers won 59 games.` },
  ],
  1990: [
    { team: 'Chicago Bulls', billed: 'favorite', why: `By the East finals, most had already handed Detroit's title to the Bulls, who had been knocked out by the Pistons three straight years.` },
    { team: 'Portland Trail Blazers', billed: 'contender', why: `Went a franchise-best 63-19 and were among the teams named to take the title from Detroit.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Magic Johnson's Lakers were the other team picked to dethrone Detroit.` },
    { team: 'Detroit Pistons', billed: 'long-shot', why: `The two-time champions were hurt and well behind Chicago. "We're not the favorites," Isiah Thomas said.` },
  ],
  1991: [
    { team: 'Chicago Bulls', billed: 'favorite', why: `The champions went 67-15 and were on a "march to another title," until the Knicks won Game 1 in Chicago and gave them "reason for genuine concern" for the first time all season.` },
    { team: 'Portland Trail Blazers', billed: 'contender', why: `Clyde Drexler's Blazers had won a franchise-best 63 games the year before and lost in the West finals.` },
    { team: 'New York Knicks', billed: 'dark-horse', why: `Pat Riley said his team had to beat Chicago now, not in two years, though he knew people thought their Game 1 win was lucky.` },
  ],
  1992: [
    { team: 'Chicago Bulls', billed: 'favorite', why: `Two straight titles, and nobody would bet against Jordan.` },
    { team: 'Phoenix Suns', billed: 'contender', why: `Traded for Charles Barkley, who was MVP, and won a franchise-record 62 games.` },
  ],
  1993: [
    { team: 'New York Knicks', billed: 'favorite', why: `With Jordan retired, Pat Riley's physical, defensive Knicks were made heavy favorites and called "a shoo-in" for their first Finals since 1973.` },
    { team: 'Houston Rockets', billed: 'contender', why: `Won a franchise-best 58 games with MVP Hakeem Olajuwon, but blowing a 20-point lead at home to Phoenix got them called "Choke City."` },
  ],
  1994: [
    { team: 'Orlando Magic', billed: 'contender', why: `Before the season, many picked Shaquille O'Neal and Penny Hardaway's Magic to dethrone the Knicks in the East, though Orlando had never won a playoff game.` },
    { team: 'Chicago Bulls', billed: 'dark-horse', why: `A Pippen-led team scrapping for position until March, when Jordan faxed "I'm back."` },
    { team: 'Houston Rockets', billed: 'contender', why: `The defending champions.` },
  ],
  1995: [
    { team: 'Chicago Bulls', billed: 'favorite', why: `Jordan back for a full year plus Dennis Rodman: 72 wins, and the overwhelming favorite. The debate was whether expansion had watered the league down enough to make it easy.` },
    { team: 'Orlando Magic', billed: 'contender', why: `Their hometown preview gave the Magic the edge over Chicago at center, power forward and point guard.` },
    { team: 'Seattle SuperSonics', billed: 'contender', why: `Had Defensive Player of the Year Gary Payton, widely seen as the best perimeter defender alive.` },
  ],
  1996: [
    { team: 'Chicago Bulls', billed: 'favorite', why: `The 72-win champions, still the team to beat.` },
    { team: 'Utah Jazz', billed: 'contender', why: `Won 64 games with Karl Malone, the MVP and the sentimental favorite over Jordan.` },
    { team: 'Houston Rockets', billed: 'contender', why: `Chasing a third title, they traded for Charles Barkley to join Hakeem Olajuwon and Clyde Drexler.` },
    { team: 'Miami Heat', billed: 'contender', why: `Pat Riley's new team, the East's fiercest fight behind the Bulls, against his old one in New York.` },
  ],
  1997: [
    { team: 'Chicago Bulls', billed: 'favorite', why: `The preview said the dynasty was "in serious jeopardy": "They're hurt. They're old. They're unhappy." But still "the heart and talent of a champion."` },
    { team: 'Utah Jazz', billed: 'contender', why: `Wanted another shot, and by the Finals even the Bulls called themselves underdogs to a rested Jazz team with home court.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `"Deep, determined and a year older," with a Shaquille O'Neal who had been unstoppable in the playoffs.` },
    { team: 'Indiana Pacers', billed: 'dark-horse', why: `It felt like Indiana's year: maybe the best-balanced roster Reggie Miller ever had, against Bulls everyone knew were old and tired.` },
  ],
  1998: [
    { team: 'Miami Heat', billed: 'favorite', why: `With Jordan retired and the Bulls broken up, the season was wide open. Miami hung a picture of a ring to make its intentions clear and took the East's top seed.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `Tim Duncan, in his second year, was the clear torch bearer for the post-Jordan league.` },
    { team: 'New York Knicks', billed: 'long-shot', why: `Derailed by injuries and new faces, they barely snuck in as the eighth seed.` },
  ],
  1999: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Phil Jackson arrived with the triangle and won 67 games with two first-team All-NBA players, MVP Shaquille O'Neal and Kobe Bryant.` },
    { team: 'Portland Trail Blazers', billed: 'contender', why: `Kobe said Portland had better players and called the Lakers the underdogs in the West finals.` },
    { team: 'Indiana Pacers', billed: 'contender', why: `Reggie Miller, 34, finally got past the Knicks, though many considered Indiana a pretender.` },
  ],
  2000: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `The champions and co-favorites with San Antonio, said to have "passed chemistry after flunking the midterm."` },
    { team: 'San Antonio Spurs', billed: 'favorite', why: `Co-favorites, with an O'Neal-Duncan West finals expected, in the most even playoffs since 1995: "no less than seven teams can win the title."` },
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Allen Iverson's team had the East's best record, with Defensive Player of the Year Dikembe Mutombo and Sixth Man Aaron McKie. Some picked a healthy Miami to beat them.` },
    { team: 'Milwaukee Bucks', billed: 'dark-horse', why: `George Karl's up-tempo "Let It Fly" Bucks won 52 games around Ray Allen, Glenn Robinson and Sam Cassell.` },
  ],
  2001: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Two straight titles with Shaq and Kobe.` },
    { team: 'Sacramento Kings', billed: 'contender', why: `Set franchise bests at 61-21 and took the West's top seed.` },
    { team: 'New Jersey Nets', billed: 'long-shot', why: `Traded Stephon Marbury for Jason Kidd, who turned a team around Kenyon Martin and Richard Jefferson into a 52-win team.` },
  ],
  2002: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `61.5% of GMs picked the three-time champions to four-peat, and a rival scout said they would win even without Kobe.` },
    { team: 'Sacramento Kings', billed: 'favorite', why: `80% of GMs named them the team most likely to dethrone the Lakers, and magazine previews picked them to win it all: now it was Sacramento's turn.` },
    { team: 'Dallas Mavericks', billed: 'contender', why: `Won 60 games and had a strong feeling this was their year.` },
    { team: 'New Jersey Nets', billed: 'contender', why: `The defending East champions with Jason Kidd, though previews picked Indiana to win the East.` },
    { team: 'San Antonio Spurs', billed: 'dark-horse', why: `Ranked only third in the West and given 3.8% of the GMs' title votes, though Manu Ginobili was added to give them a clutch shot-maker.` },
  ],
  2003: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `Added Karl Malone and Gary Payton to Shaquille O'Neal and Kobe Bryant for one more ring. Before the season 52.4% of GMs picked them, though many analysts still wouldn't call them the favorite.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `The defending champions, and the GMs' second choice before the season.` },
    { team: 'Indiana Pacers', billed: 'contender', why: `Retooled around Jermaine O'Neal and Defensive Player of the Year Ron Artest instead of blowing it up, and won a franchise-record 61 games, the best record in the league.` },
    { team: 'Minnesota Timberwolves', billed: 'contender', why: `After seven straight first-round exits, the trades for Sam Cassell and Latrell Sprewell were called a big three. MVP Kevin Garnett led them to 58 wins and the top seed in a brutal West.` },
    { team: 'New Jersey Nets', billed: 'contender', why: `Called the only East team worth mentioning alongside the West's best, and 57.1% of GMs picked them to win the East.` },
    { team: 'Detroit Pistons', billed: 'long-shot', why: `Dismissed as the best of a feeble conference. Only 9.5% of GMs picked them to win the East and none to win the title.` },
  ],
  2004: [
    { team: 'San Antonio Spurs', billed: 'favorite', why: `With Shaq gone from L.A., 45.2% of GMs made them the title pick, and they were picked to win the West.` },
    { team: 'Detroit Pistons', billed: 'favorite', why: `The defending champions were the GMs' second choice and their pick to win the East.` },
    { team: 'Miami Heat', billed: 'contender', why: `The trade for Shaquille O'Neal made them a co-favorite with Detroit in the East, and they won nearly 60 games with Dwyane Wade.` },
    { team: 'Indiana Pacers', billed: 'contender', why: `Started as the East favorite with the 61-win core back, until the Malice at the Palace wrecked their season.` },
    { team: 'Phoenix Suns', billed: 'long-shot', why: `Got no title votes from GMs, then won a league-best 62 games behind Steve Nash.` },
  ],
  2005: [
    { team: 'San Antonio Spurs', billed: 'favorite', why: `After two titles in three years, 76.9% of GMs picked them to repeat and 96.2% to win the West.` },
    { team: 'Miami Heat', billed: 'contender', why: `The East pick at 73.1%, but pieced together from aging stars, and Pat Riley came back to the bench after an 11-10 start.` },
    { team: 'Detroit Pistons', billed: 'contender', why: `Won 64 games and had been to four straight conference finals.` },
    { team: 'Dallas Mavericks', billed: 'long-shot', why: `Got no GM votes to win the West, long seen as the Spurs' little brother.` },
  ],
  2006: [
    { team: 'Dallas Mavericks', billed: 'favorite', why: `MVP Dirk Nowitzki answered the 2006 collapse with 67 wins, the favorite among the West's three powers.` },
    { team: 'San Antonio Spurs', billed: 'favorite', why: `The GMs' title pick at 42.9%.` },
    { team: 'Phoenix Suns', billed: 'contender', why: `Steve Nash's Suns, the third West power. Once Dallas went out, the title was seen as a two-team race with San Antonio.` },
    { team: 'Miami Heat', billed: 'contender', why: `The champions, picked by 71.4% of GMs to win the East.` },
    { team: 'Cleveland Cavaliers', billed: 'long-shot', why: `Got no GM votes in the East: a 22-year-old LeBron James with Larry Hughes as his second-leading scorer.` },
  ],
  2007: [
    { team: 'Boston Celtics', billed: 'favorite', why: `After adding Kevin Garnett and Ray Allen and the biggest turnaround ever, they were fully expected to win, though only 3.7% of GMs had picked them before the season.` },
    { team: 'San Antonio Spurs', billed: 'favorite', why: `The champions were the GMs' preseason pick at 37%.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `The midseason trade for Pau Gasol, criticized as a giveaway by Memphis, made them a 57-win team with Kobe Bryant.` },
    { team: 'New Orleans Hornets', billed: 'dark-horse', why: `Chris Paul led the league in assists, and they won a franchise-record 56 games and the West's No. 2 seed.` },
  ],
  2008: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `The GMs' title pick at 46.2%, and Celtics-Lakers looked like the Finals for years to come.` },
    { team: 'Boston Celtics', billed: 'favorite', why: `The champions started 27-2 and 74.1% of GMs picked them to win the East, until Kevin Garnett hurt his knee in February.` },
    { team: 'Cleveland Cavaliers', billed: 'contender', why: `LeBron James's Cavaliers won 66 games, the league's best record.` },
    { team: 'Orlando Magic', billed: 'long-shot', why: `Only 3.7% of GMs picked them in the East, though Dwight Howard was Defensive Player of the Year and they won 59.` },
    { team: 'Denver Nuggets', billed: 'dark-horse', why: `The Chauncey Billups trade remade them into a 54-win team and the West's No. 2 seed.` },
  ],
  2009: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `60.7% of GMs picked the champions to repeat.` },
    { team: 'Cleveland Cavaliers', billed: 'favorite', why: `Added Shaquille O'Neal to MVP LeBron James and won 61 games. Fans dreamed of LeBron vs. Kobe.` },
    { team: 'Orlando Magic', billed: 'contender', why: `Seen as even better than the team that reached the Finals the year before.` },
    { team: 'Boston Celtics', billed: 'long-shot', why: `Half the GMs picked them in the East before the season, but at 50 wins and the fourth seed they looked old, slow and tired, and media and fans gave up on them.` },
    { team: 'Phoenix Suns', billed: 'dark-horse', why: `Back to their up-tempo style under Alvin Gentry, they won 54.` },
  ],
  2010: [
    { team: 'Miami Heat', billed: 'favorite', why: `LeBron James and Chris Bosh joined Dwyane Wade, and the consensus was something close to unbeatable, with at least three titles expected. By the Finals they were heavy favorites.` },
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `The two-time champions were the GMs' pick at 63%, and 96.4% picked them to win the West.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Added Shaquille O'Neal and Jermaine O'Neal, and many still expected a third Celtics-Lakers Finals.` },
    { team: 'Chicago Bulls', billed: 'contender', why: `MVP Derrick Rose and the league's best defense won 62 games and the East's top seed.` },
    { team: 'Oklahoma City Thunder', billed: 'dark-horse', why: `Few believed they could leap to the top of the West in one year, but the deadline trade for Kendrick Perkins signaled they were ready now.` },
    { team: 'Dallas Mavericks', billed: 'long-shot', why: `Nobody took them seriously: one GM vote to win the West, and none to win the title.` },
  ],
  2011: [
    { team: 'Miami Heat', billed: 'favorite', why: `74.1% of GMs picked them after the lockout, and after the 2011 collapse it was title or bust.` },
    { team: 'Oklahoma City Thunder', billed: 'contender', why: `Went from promising to expected: the GMs' West pick, and oddsmakers slightly favored them in the Finals.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `After 20 straight wins they looked unbeatable, and a fifth ring seemed overdue.` },
  ],
  2012: [
    { team: 'Miami Heat', billed: 'favorite', why: `With no Derrick Rose and no contending Celtics, they were expected to cruise. 70% of GMs picked them to repeat, and they won 66 with a 27-game streak.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Traded for Dwight Howard and Steve Nash and were the GMs' West pick at 60%.` },
    { team: 'Oklahoma City Thunder', billed: 'contender', why: `Won 60 games after trading James Harden, and most fans expected a Heat-Thunder rematch.` },
    { team: 'San Antonio Spurs', billed: 'dark-horse', why: `Written off as good but old and boring, a team that played well in the regular season and fell flat in the playoffs.` },
    { team: 'Memphis Grizzlies', billed: 'dark-horse', why: `Grit and Grind won a franchise-record 56 games with Defensive Player of the Year Marc Gasol.` },
  ],
  2013: [
    { team: 'Miami Heat', billed: 'favorite', why: `Four straight Finals and two titles gave them a veil of invincibility in a weak East. 75.9% of GMs picked them to three-peat.` },
    { team: 'Indiana Pacers', billed: 'contender', why: `Started 33-7 and were branded the challenger to Miami's throne.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `The narrow West pick at 40%, on a redemption mission after losing the 2013 Finals, though only 6.9% of GMs picked them to win it all.` },
    { team: 'Oklahoma City Thunder', billed: 'contender', why: `Close behind as the West pick at 36.7%, and they beat the Spurs all four times in the regular season.` },
    { team: 'Los Angeles Clippers', billed: 'dark-horse', why: `Some picked a Heat-Clippers "all-Beach" Finals.` },
  ],
  2014: [
    { team: 'San Antonio Spurs', billed: 'favorite', why: `The champions were the GMs' pick at 46.2%, with another Spurs-LeBron Finals expected for the third straight June.` },
    { team: 'Cleveland Cavaliers', billed: 'favorite', why: `LeBron James came home and was joined by Kyrie Irving and Kevin Love.` },
    { team: 'Atlanta Hawks', billed: 'contender', why: `Won 60 with four All-Stars and were called the Spurs of the East, but nobody believed in them come May.` },
    { team: 'Los Angeles Clippers', billed: 'contender', why: `81.5% of GMs picked them to win their division over Golden State.` },
    { team: 'Houston Rockets', billed: 'dark-horse', why: `James Harden was said to have turned a playoff bubble team into a title contender.` },
    { team: 'Golden State Warriors', billed: 'long-shot', why: `Only 3.8% of GMs picked them before the season. By February, under first-year coach Steve Kerr, they were declared the championship favorite.` },
  ],
  2015: [
    { team: 'Golden State Warriors', billed: 'favorite', why: `The champions were called lucky, and only 17.9% of GMs picked them to repeat. Then they went 48-2, chased 73 wins and had unanimous MVP Steph Curry, the clear favorite going into the playoffs.` },
    { team: 'Cleveland Cavaliers', billed: 'favorite', why: `The GMs' preseason pick at 53.6%. By the playoffs, their shooting was flagged as a possible fatal flaw: only one champion in 10 years had shot below 46 percent.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `Won 67 games and were the GMs' third choice. 12 of 13 national panelists picked them to beat Oklahoma City in the second round.` },
    { team: 'Los Angeles Clippers', billed: 'dark-horse', why: `One TV analyst said he would probably pick them to beat the 73-win Warriors.` },
    { team: 'Oklahoma City Thunder', billed: 'dark-horse', why: `Named a sleeper going into the playoffs, with Kevin Durant's free agency hanging over everything.` },
  ],
  2016: [
    { team: 'Golden State Warriors', billed: 'favorite', why: `Signing Kevin Durant decided the race before it started: 69% of GMs picked them, with an all-or-nothing mandate and ridicule to follow if it failed.` },
    { team: 'Cleveland Cavaliers', billed: 'contender', why: `The champions got the rest of the GMs' votes, and almost everyone expected a third straight Cavs-Warriors Finals.` },
    { team: 'Boston Celtics', billed: 'dark-horse', why: `Isaiah Thomas's Celtics took the East's top seed, which said everything about how far the rest of the East had fallen behind Cleveland.` },
    { team: 'Washington Wizards', billed: 'long-shot', why: `People got desperate enough to argue John Wall's speed gave them a chance against LeBron.` },
  ],
  2017: [
    { team: 'Golden State Warriors', billed: 'favorite', why: `93% of GMs picked them to repeat, the biggest favorite since GMs were first polled in 2002.` },
    { team: 'Houston Rockets', billed: 'contender', why: `Traded for Chris Paul to pair with James Harden, a deal graded A, though people asked how two ball-dominant guards would fit. They won 65 games and Harden was MVP.` },
    { team: 'Cleveland Cavaliers', billed: 'contender', why: `LeBron's Cavaliers got the only GM votes the Warriors didn't.` },
    { team: 'Toronto Raptors', billed: 'contender', why: `Kyle Lowry and DeMar DeRozan won a franchise-record 59 games, but LeBron had knocked them out two years running.` },
    { team: 'Oklahoma City Thunder', billed: 'dark-horse', why: `Added Paul George and Carmelo Anthony to Russell Westbrook, a big three that looked good on paper, though few believed in it.` },
  ],
  2018: [
    { team: 'Golden State Warriors', billed: 'favorite', why: `87% of GMs picked them for a third straight title.` },
    { team: 'Boston Celtics', billed: 'favorite', why: `With a healthy Kyrie Irving and Gordon Hayward back, the roster was thought to have 60-win potential, and 90% of GMs picked them to win the East.` },
    { team: 'Toronto Raptors', billed: 'contender', why: `Traded for Kawhi Leonard at his peak, one of four real East contenders for the first time in decades, but got no GM title votes.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `Ranked only fourth in the East by GMs, then won a league-best 60 games with MVP Giannis Antetokounmpo.` },
    { team: 'Philadelphia 76ers', billed: 'contender', why: `Made early deals for Jimmy Butler and Tobias Harris to join the East's four-team race.` },
  ],
  2019: [
    { team: 'Los Angeles Clippers', billed: 'favorite', why: `Kawhi Leonard and Paul George made them instant title favorites. 48% of GMs picked them, and everyone expected a Lakers-Clippers West finals.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `Giannis Antetokounmpo's Bucks were the GMs' second choice at 37%.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `LeBron James and Anthony Davis were the other half of the expected Battle of L.A., but only 7% of GMs picked them to win it.` },
  ],
  2020: [
    { team: 'Los Angeles Lakers', billed: 'favorite', why: `81% of GMs picked the champions to repeat, and 86% picked them to win the West.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `The GMs' East favorite, after trading for Jrue Holiday following two playoff letdowns.` },
    { team: 'Brooklyn Nets', billed: 'contender', why: `Added James Harden to Kevin Durant and Kyrie Irving in January and instantly became the East favorite.` },
    { team: 'Los Angeles Clippers', billed: 'contender', why: `With LeBron hurt and no dominant team, the West looked wide open, and it looked like their year.` },
    { team: 'Utah Jazz', billed: 'contender', why: `The league's best record and best offense, with three All-Stars.` },
    { team: 'Phoenix Suns', billed: 'dark-horse', why: `Chris Paul ran a young team around Devin Booker and Deandre Ayton to the West's No. 2 seed, then opened the Finals as the favorite.` },
  ],
  2021: [
    { team: 'Brooklyn Nets', billed: 'favorite', why: `72% of GMs picked Kevin Durant, James Harden and Kyrie Irving to win it.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `80% of GMs picked them first in the West.` },
    { team: 'Phoenix Suns', billed: 'favorite', why: `Dominated the season and were the favorite to get back to the Finals.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `The defending champions got 10% of the GMs' votes.` },
    { team: 'Golden State Warriors', billed: 'long-shot', why: `Two years removed from 15-50, GMs ranked them fifth in the West. By the Finals they were favored over Boston.` },
    { team: 'Boston Celtics', billed: 'long-shot', why: `GMs ranked them sixth in the East, with no first- or second-place votes.` },
  ],
  2022: [
    { team: 'Milwaukee Bucks', billed: 'favorite', why: `The GMs' title favorite at 43%, and they won 58 games.` },
    { team: 'Boston Celtics', billed: 'contender', why: `Jayson Tatum was a full-blown superstar at 30 a game and looked like he'd turned a corner.` },
    { team: 'Cleveland Cavaliers', billed: 'contender', why: `The trade for Donovan Mitchell was seen as making them a contender and ending the post-LeBron rebuild.` },
    { team: 'Phoenix Suns', billed: 'contender', why: `New owner Mat Ishbia traded four unprotected firsts and more for Kevin Durant.` },
    { team: 'Denver Nuggets', billed: 'long-shot', why: `Got no GM title votes and were ranked fourth in the West. Even after finishing first, they went into the playoffs with only the fourth-best odds to win the conference.` },
  ],
  2023: [
    { team: 'Boston Celtics', billed: 'favorite', why: `Rebuilt around Jayson Tatum and Jaylen Brown, with the feeling that if they didn't win now it wasn't going to happen. GMs split evenly between them and Denver at 33%.` },
    { team: 'Denver Nuggets', billed: 'favorite', why: `The defending champions, tied with Boston as the GMs' pick.` },
    { team: 'Milwaukee Bucks', billed: 'contender', why: `The Damian Lillard trade was expected to extend their golden era, and 23% of GMs picked them.` },
    { team: 'Oklahoma City Thunder', billed: 'dark-horse', why: `Not expected yet: the young Thunder topped the West far faster than most rebuilds, and some expected their youth to be exposed.` },
    { team: 'Dallas Mavericks', billed: 'long-shot', why: `GMs ranked them ninth in the West before a deadline deal supercharged them.` },
  ],
  2024: [
    { team: 'Boston Celtics', billed: 'favorite', why: `83% of GMs picked the champions to repeat, and at midseason they looked like an unbeatable juggernaut.` },
    { team: 'Oklahoma City Thunder', billed: 'favorite', why: `A distant second with GMs, but 80% picked them to win the West. After 68 wins they were the most complete team in the league and supposed to steamroll the playoffs.` },
    { team: 'Cleveland Cavaliers', billed: 'contender', why: `Under new coach Kenny Atkinson they went 64-18 with the league's best offense and the East's top seed.` },
    { team: 'Milwaukee Bucks', billed: 'dark-horse', why: `Recovered from a horrific start to reach the NBA Cup final, and a healthy Bucks team looked able to trouble most opponents.` },
    { team: 'Indiana Pacers', billed: 'long-shot', why: `GMs ranked them seventh in the East, with 1% of the points.` },
  ],
  2025: [
    { team: 'Oklahoma City Thunder', billed: 'favorite', why: `80% of GMs picked the champions to repeat.` },
    { team: 'Cleveland Cavaliers', billed: 'contender', why: `Got 63% of the GMs' East votes, added Lonzo Ball and started 10-5, seen as a top-seed contender again.` },
    { team: 'Detroit Pistons', billed: 'contender', why: `A year after their turnaround, they led the East at 27-9 in January with Cade Cunningham, and now looked like a contender.` },
    { team: 'Los Angeles Lakers', billed: 'contender', why: `Luka Doncic and LeBron James in their first full season together.` },
    { team: 'Houston Rockets', billed: 'contender', why: `Traded their young core for 37-year-old Kevin Durant, a turn to win-now. Analysts worried about his age but liked the price.` },
    { team: 'New York Knicks', billed: 'dark-horse', why: `Only 30% of GMs picked them in the East, and by early January they had lost four straight.` },
  ],
  2026: [
    { team: 'Philadelphia 76ers', billed: 'favorite', why: `With LeBron James at point guard for Jaylen Brown and Joel Embiid, the team to watch if they stayed healthy.` },
    { team: 'Oklahoma City Thunder', billed: 'contender', why: `The worry was Jalen Williams and thin wing depth after trading Lu Dort.` },
    { team: 'San Antonio Spurs', billed: 'contender', why: `Seen as the team in the way of OKC and Minnesota in the West.` },
    { team: 'Indiana Pacers', billed: 'contender', why: `Expected back near the top of the East, health willing, with Tyrese Haliburton returning from his Achilles tear.` },
    { team: 'Minnesota Timberwolves', billed: 'dark-horse', why: `Anthony Edwards and LaMelo Ball looked fine together, but they had lost size inside.` },
    { team: 'Miami Heat', billed: 'dark-horse', why: `Giannis Antetokounmpo arrived, but half-court problems against elite teams made them look like fringe contenders.` },
  ],
};
