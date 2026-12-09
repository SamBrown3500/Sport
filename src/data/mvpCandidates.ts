import type { Billing } from './contenders';

/*
 * MVP Race, player by player: the list at the top of each season page's MVP
 * Race section (gam, 2026-12-09: same format as Contenders and Surprises).
 *
 * Each entry says how the player was billed in the race AT THE TIME and why
 * (for the winner, why he won), written only from that season's MVP Race
 * narratives, never naming the source. Where each player finished comes from
 * the Basketball Reference MVP voting in src/data/bbref.ts, so `player` is
 * spelled exactly as it is there.
 */
export interface MvpCandidateNote {
  /** Player name as Basketball Reference spells it in that season's MVP voting. */
  player: string;
  billed: Billing;
  /** How he was seen in the race at the time. */
  why: string;
  /** What changed: for the winner, why he won; for others, the snub, slide or late swing. */
  turn?: string;
}

export const mvpCandidates: Partial<Record<number, MvpCandidateNote[]>> = {
  1955: [
    { player: "Bob Pettit", billed: 'contender', why: `In only his second season, the Hawks' first in St. Louis, he led the league in scoring (25.7) and rebounding (16.2).`, turn: `He won the first MVP the league ever handed out.` },
    { player: "Paul Arizin", billed: 'contender', why: `Philadelphia's scorer was the other name in the first race.` },
  ],
  1956: [
    { player: "Bob Pettit", billed: 'contender', why: `The reigning MVP had the bigger numbers again, 24.7 points and 14.6 rebounds.`, turn: `The players went with Cousy and the best record, and Pettit finished second.` },
    { player: "Bob Cousy", billed: 'contender', why: `Led the league at 7.5 assists for the 44-28 Celtics.`, turn: `The players, who voted then, picked the point guard on the best team over the bigger stat line.` },
  ],
  1957: [
    { player: "Dolph Schayes", billed: 'contender', why: `Scored 24.9 a game for Syracuse.`, turn: `Finished a close second.` },
    { player: "Bill Russell", billed: 'contender', why: `Averaged 22.7 rebounds and anchored the defense of the 49-23 Celtics, the best team.`, turn: `The players made him MVP even though the writers put him only on the All-NBA second team, a split that kept happening.` },
  ],
  1958: [
    { player: "Bob Pettit", billed: 'contender', why: `Led the league at a record 29.2 points for the 49-23 Hawks.`, turn: `Won his second MVP easily.` },
    { player: "Bill Russell", billed: 'contender', why: `The reigning MVP of the Celtics.` },
    { player: "Elgin Baylor", billed: 'dark-horse', why: `A rookie in Minneapolis.` },
  ],
  1959: [
    { player: "Wilt Chamberlain", billed: 'contender', why: `A rookie who averaged 37.6 points and 27.0 rebounds, leading the league in both.`, turn: `Won MVP, Rookie of the Year and All-Star MVP in one season. Boston still beat his Warriors in the playoffs.` },
    { player: "Bill Russell", billed: 'contender', why: `The Celtics' center and the reigning champion.` },
  ],
  1960: [
    { player: "Elgin Baylor", billed: 'contender', why: `Scored 34.8 a game for the Lakers.` },
    { player: "Bob Pettit", billed: 'contender', why: `Averaged 27.9 points and 20.3 rebounds.` },
    { player: "Bill Russell", billed: 'contender', why: `Scored 16.9 a game but anchored the 57-22 Celtics, the best record in the league.`, turn: `The players gave him his second MVP for winning, even though the writers again had him on the All-NBA second team.` },
  ],
  1961: [
    { player: "Wilt Chamberlain", billed: 'contender', why: `Averaged a record 50.4 points, including the 100-point game.`, turn: `The players picked winning over scoring.` },
    { player: "Bill Russell", billed: 'contender', why: `Scored far fewer points than Chamberlain.`, turn: `The players voted for him because Boston became the first team to win 60 games.` },
  ],
  1962: [
    { player: "Elgin Baylor", billed: 'contender', why: `Averaged 34.0 points for the Lakers.` },
    { player: "Bill Russell", billed: 'contender', why: `Scored 16.8 points with 23.6 rebounds for the 58-22 Celtics in Bob Cousy's last season.`, turn: `Won his fourth MVP, and the All-Star Game MVP too.` },
  ],
  1963: [
    { player: "Oscar Robertson", billed: 'contender', why: `Averaged 31.4 points, 9.9 rebounds and a league-high 11.0 assists, with rookie Jerry Lucas helping the Royals to 55 wins.`, turn: `Won MVP, though Boston and Philadelphia kept Cincinnati out of the Finals.` },
    { player: "Wilt Chamberlain", billed: 'contender', why: `The league's great scorer, now in San Francisco.` },
  ],
  1964: [
    { player: "Oscar Robertson", billed: 'contender', why: `Averaged 30.4 points and 11.5 assists.`, turn: `Boston won a record 62 games, and Russell beat him by more than double the vote share.` },
    { player: "Bill Russell", billed: 'contender', why: `Scored 14.1 points with a league-best 24.1 rebounds for the record 62-win Celtics.`, turn: `Won his fifth MVP.` },
  ],
  1965: [
    { player: "Wilt Chamberlain", billed: 'contender', why: `Averaged 33.5 points and 24.6 rebounds as the 76ers edged Boston for the best record.`, turn: `Won his second MVP, but the Celtics beat Philadelphia 4-1 in the playoffs anyway.` },
    { player: "Jerry West", billed: 'contender', why: `The Lakers' star guard.` },
  ],
  1966: [
    { player: "Wilt Chamberlain", billed: 'contender', why: `Under new coach Alex Hannum he shot less and passed more: 24.1 points, 24.2 rebounds and 7.8 assists for a 68-13 team.`, turn: `Won a third MVP by a wide margin, and the 76ers ended Boston's title run.` },
    { player: "Nate Thurmond", billed: 'contender', why: `San Francisco's center.` },
  ],
  1967: [
    { player: "Wilt Chamberlain", billed: 'contender', why: `Led the league in assists, from the center spot.`, turn: `Won a third straight MVP, his fourth, then was traded to the Lakers that July, the first reigning MVP ever traded.` },
    { player: "Lenny Wilkens", billed: 'contender', why: `St. Louis's point guard.` },
  ],
  1968: [
    { player: "Wes Unseld", billed: 'dark-horse', why: `A rookie, the second pick, joining a Baltimore team that had not won a division.`, turn: `His rebounding and outlet passes made the Bullets a 57-win division winner, and he won Rookie of the Year and MVP in the same season.` },
    { player: "Willis Reed", billed: 'contender', why: `The Knicks' center.` },
  ],
  1969: [
    { player: "Jerry West", billed: 'contender', why: `Led the league at 31.2 points.`, turn: `Lost a close vote, then lost the Finals to Reed's Knicks too.` },
    { player: "Kareem Abdul-Jabbar", billed: 'dark-horse', why: `As rookie Lew Alcindor, he scored 28.8 a game.` },
    { player: "Willis Reed", billed: 'contender', why: `The center of the 60-22 Knicks, the best record in the league.`, turn: `Won a close vote over West, then added All-Star and Finals MVP, the first player to win all three in one season.` },
  ],
  1970: [
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `With Oscar Robertson added, the Bucks won 66 and he took his first scoring title at 31.7.`, turn: `Won in a rout, 89.5 percent of the vote share.` },
    { player: "Jerry West", billed: 'contender', why: `The Lakers' star again.` },
  ],
  1971: [
    { player: "Jerry West", billed: 'contender', why: `One of two stars on the 69-13 Lakers.`, turn: `The Lakers' vote was split, and he finished second.` },
    { player: "Wilt Chamberlain", billed: 'contender', why: `The other Lakers star.` },
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `Scored 34.8 points for the 63-win Bucks.`, turn: `Won a second MVP, the first player to win two in his first three seasons.` },
  ],
  1972: [
    { player: "Tiny Archibald", billed: 'dark-horse', why: `Led the league in scoring (34.0) and assists (11.4), but for a 36-46 Kings team.` },
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `The two-time reigning MVP scored 30.2.` },
    { player: "Dave Cowens", billed: 'contender', why: `The center of the 68-14 Celtics.`, turn: `The players picked him, which he said later meant a lot to him.` },
  ],
  1973: [
    { player: "Bob McAdoo", billed: 'contender', why: `Won the scoring title at 30.6 points for Buffalo.`, turn: `Lost a close vote.` },
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `Led the Bucks to a fourth straight division title and the league's best record, 59-23.`, turn: `Won his third MVP in four years.` },
  ],
  1974: [
    { player: "Dave Cowens", billed: 'contender', why: `His Celtics won 60 games.` },
    { player: "Elvin Hayes", billed: 'contender', why: `His Bullets also won 60.` },
    { player: "Bob McAdoo", billed: 'contender', why: `Led the league at 34.5 points with 14.1 rebounds, but for a 49-win team.`, turn: `The numbers won out over the two 60-win teams.` },
  ],
  1975: [
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `In his first Lakers season he led the league in rebounds, but the team went 40-42.`, turn: `Edged McAdoo and Cowens anyway, the only MVP whose team missed the playoffs.` },
    { player: "Bob McAdoo", billed: 'contender', why: `The reigning MVP.`, turn: `Lost one of the closest votes yet.` },
    { player: "Dave Cowens", billed: 'contender', why: `Boston's center.`, turn: `Third, in a near three-way tie.` },
  ],
  1976: [
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `With a cast of little-known free agents, the Lakers were picked to finish near the bottom of their division.`, turn: `They had the league's best record, 53-29, and he won his fifth MVP by a wide margin, tying Bill Russell.` },
    { player: "Bill Walton", billed: 'contender', why: `Portland's center.`, turn: `Beat the Lakers in the playoffs on the way to the title.` },
  ],
  1977: [
    { player: "Bill Walton", billed: 'contender', why: `The champions' center, though foot problems held him to 58 games.`, turn: `Won MVP for the league-best 58-24 Blazers, then a stress fracture in the playoffs ended their repeat.` },
    { player: "George Gervin", billed: 'contender', why: `San Antonio's scorer.` },
  ],
  1978: [
    { player: "Moses Malone", billed: 'contender', why: `Averaged 24.8 points and a league-leading 17.6 rebounds, with a record 587 offensive rebounds.`, turn: `Won MVP for a 47-win Houston team.` },
    { player: "George Gervin", billed: 'contender', why: `San Antonio's scorer again.` },
  ],
  1979: [
    { player: "Kareem Abdul-Jabbar", billed: 'contender', why: `At 32, with rookie Magic Johnson joining him.`, turn: `Won a record sixth MVP in the last vote held by the players.` },
    { player: "Julius Erving", billed: 'contender', why: `Philadelphia's star.` },
    { player: "Larry Bird", billed: 'dark-horse', why: `A rookie in Boston.` },
  ],
  1980: [
    { player: "Larry Bird", billed: 'contender', why: `In his second year, his Celtics tied the 76ers for the best record at 62-20.`, turn: `Lost narrowly, the first of three straight second-place finishes.` },
    { player: "Julius Erving", billed: 'contender', why: `Philadelphia's star.`, turn: `Won the first MVP voted by the media instead of the players, the first non-center to win since 1964.` },
  ],
  1981: [
    { player: "Larry Bird", billed: 'contender', why: `His Celtics won 63 games.`, turn: `Second again.` },
    { player: "Moses Malone", billed: 'contender', why: `Averaged 31.1 points and 14.7 rebounds, but for a 46-36 Rockets team.`, turn: `Won his second MVP, one of the few for a player whose team missed 50 wins.` },
  ],
  1982: [
    { player: "Moses Malone", billed: 'contender', why: `Traded to Philadelphia, he made the 76ers a 65-17 team.`, turn: `Won almost unanimously, the only player to win in back-to-back seasons with two different teams.` },
    { player: "Larry Bird", billed: 'contender', why: `Boston's star.`, turn: `Second for a third straight year.` },
  ],
  1983: [
    { player: "Larry Bird", billed: 'contender', why: `After three straight second places, he put up 24.2 points, 10.1 rebounds and 6.6 assists for the 62-20 Celtics.`, turn: `Finally won it.` },
    { player: "Bernard King", billed: 'contender', why: `The Knicks' scorer.` },
  ],
  1984: [
    { player: "Larry Bird", billed: 'contender', why: `The reigning MVP raised his scoring to 28.7 points for a 63-win team.`, turn: `Won again with nearly every first-place vote.` },
    { player: "Magic Johnson", billed: 'contender', why: `The Lakers' point guard.` },
  ],
  1985: [
    { player: "Larry Bird", billed: 'contender', why: `Led a 67-15 Celtics team often ranked among the best ever.`, turn: `Won a third straight MVP, the only forward to do it.` },
    { player: "Dominique Wilkins", billed: 'contender', why: `The league's scoring champion.` },
  ],
  1986: [
    { player: "Michael Jordan", billed: 'contender', why: `Averaged 37.1 points, but for a 40-42 Bulls team.` },
    { player: "Magic Johnson", billed: 'contender', why: `Took over the Lakers' scoring at a career-high 23.9 points plus 12.2 assists for a 65-17 team.`, turn: `Won his first MVP clearly ahead of Jordan.` },
    { player: "Larry Bird", billed: 'contender', why: `The three-time reigning MVP.`, turn: `Magic thanked him "for having a slightly off year." He finished third.` },
  ],
  1987: [
    { player: "Michael Jordan", billed: 'contender', why: `Led the league at 35.0 points on 53.5 percent shooting and was Defensive Player of the Year.`, turn: `Won his first MVP, only the fourth guard to win it.` },
    { player: "Larry Bird", billed: 'contender', why: `Boston's star.`, turn: `Nearly tied with Magic for second.` },
    { player: "Magic Johnson", billed: 'contender', why: `The reigning MVP.` },
  ],
  1988: [
    { player: "Michael Jordan", billed: 'contender', why: `Put up 32.5 points, 8.0 rebounds and 8.0 assists.`, turn: `Lost a close vote.` },
    { player: "Magic Johnson", billed: 'contender', why: `Averaged 22.5 points and 12.8 assists for the West-leading Lakers.`, turn: `Won his second MVP.` },
  ],
  1989: [
    { player: "Charles Barkley", billed: 'contender', why: `Philadelphia's power forward.`, turn: `Got more first-place votes than anyone, but lost on total points.` },
    { player: "Magic Johnson", billed: 'contender', why: `In his first year without Kareem, averaged 22.3 points and 11.5 assists for the 63-19 Lakers.`, turn: `Won his third MVP on total points. Even fans couldn't agree, and one letter said the award should be split.` },
    { player: "Michael Jordan", billed: 'contender', why: `Chicago's star.` },
  ],
  1990: [
    { player: "Michael Jordan", billed: 'contender', why: `Averaged 31.5 points on 53.9 percent shooting for a 61-win team.`, turn: `Won comfortably, then said he would "much rather be standing here in June." A month later he had a ring.` },
    { player: "Magic Johnson", billed: 'contender', why: `The reigning MVP.` },
  ],
  1991: [
    { player: "Michael Jordan", billed: 'contender', why: `The Bulls went 67-15 and he scored 30.1 a game.`, turn: `Won again with 80 of 96 first-place votes, then beat Drexler in the Finals.` },
    { player: "Clyde Drexler", billed: 'contender', why: `Led the 57-25 Blazers.`, turn: `The media sold the Finals as the next Magic and Bird.` },
  ],
  1992: [
    { player: "Charles Barkley", billed: 'contender', why: `Traded to Phoenix, he averaged 25.6 points, 12.2 rebounds and 5.1 assists for a 62-win team.`, turn: `Won what was called the toughest MVP vote since 1980, then lost the Finals to Jordan.` },
    { player: "Hakeem Olajuwon", billed: 'contender', why: `Houston's center.` },
    { player: "Michael Jordan", billed: 'contender', why: `The two-time reigning MVP.` },
  ],
  1993: [
    { player: "Hakeem Olajuwon", billed: 'contender', why: `Led a franchise-best 58-win Houston team.`, turn: `Won MVP with 66 of 101 first-place votes, then the title and Finals MVP.` },
    { player: "David Robinson", billed: 'contender', why: `San Antonio's center.` },
    { player: "Scottie Pippen", billed: 'dark-horse', why: `The preseason guess was that the Jordan-less Bulls would squeeze out 45 wins.`, turn: `He carried them to 55 wins at 22 points, 8.7 rebounds and 5.6 assists and finished third.` },
  ],
  1994: [
    { player: "David Robinson", billed: 'contender', why: `Led the 62-20 Spurs to the league's best record.`, turn: `Won MVP with 73 first-place votes, then admitted Hakeem outplayed him in the conference finals.` },
    { player: "Shaquille O'Neal", billed: 'contender', why: `Orlando's young center.` },
  ],
  1995: [
    { player: "Michael Jordan", billed: 'contender', why: `Before the season it was an open question whether his best was still the best; he admitted people were saying Hakeem was.`, turn: `Led the league at 30.4 points for a 72-10 team and won with 109 first-place votes.` },
    { player: "David Robinson", billed: 'contender', why: `The reigning MVP.` },
  ],
  1996: [
    { player: "Karl Malone", billed: 'favorite', why: `Never an MVP or a champion, he was seen that spring as the sentimental favorite over Jordan.`, turn: `Won MVP for the 64-win Jazz, then lost the Finals to Jordan's Bulls.` },
    { player: "Michael Jordan", billed: 'contender', why: `The reigning MVP.`, turn: `Lost a tight vote, then beat Malone for the title.` },
  ],
  1997: [
    { player: "Michael Jordan", billed: 'contender', why: `After losing a tight race to Malone, he led the league at 28.7 points with the Bulls and Jazz both 62-20.`, turn: `Won his fifth MVP in a landslide, 92 first-place votes to Malone's 20.` },
    { player: "Karl Malone", billed: 'contender', why: `The reigning MVP.`, turn: `Second, then lost the Finals to Jordan again.` },
  ],
  1998: [
    { player: "Karl Malone", billed: 'long-shot', why: `During the lockout he said he'd demand a trade, fans said "good riddance," and he was 35.`, turn: `He stayed, led Utah to a league-best 37-13 and won his second MVP.` },
    { player: "Alonzo Mourning", billed: 'contender', why: `Center of the East's top-seeded Heat and Defensive Player of the Year.`, turn: `Lost in the first round to the eighth-seeded Knicks.` },
    { player: "Tim Duncan", billed: 'contender', why: `San Antonio's second-year star.`, turn: `Won the title that season.` },
  ],
  1999: [
    { player: "Shaquille O'Neal", billed: 'contender', why: `For years he drew almost as much criticism as admiration for his skill and desire.`, turn: `After the All-Star break there was little doubt. He got 120 of 121 first-place votes, one short of unanimous.` },
    { player: "Kevin Garnett", billed: 'contender', why: `Minnesota's star.` },
  ],
  2000: [
    { player: "Allen Iverson", billed: 'contender', why: `A year earlier he was nearly traded to the Clippers. The 76ers opened 10-0 and led the East.`, turn: `Led the league at 31.1 points and won with 93 first-place votes, the shortest and lightest MVP ever.` },
    { player: "Tim Duncan", billed: 'contender', why: `San Antonio's star.` },
    { player: "Shaquille O'Neal", billed: 'contender', why: `The reigning MVP.` },
  ],
  2001: [
    { player: "Jason Kidd", billed: 'favorite', why: `Late in the season he was "probably the sentimental favorite"; even Shaq called him the main candidate.`, turn: `Lost a close vote, at 14.7 points and 9.9 assists.` },
    { player: "Tim Duncan", billed: 'contender', why: `Averaged 25.5 points and 12.7 rebounds.`, turn: `Won his first MVP.` },
    { player: "Shaquille O'Neal", billed: 'contender', why: `The 2000 MVP.` },
  ],
  2002: [
    { player: "Shaquille O'Neal", billed: 'favorite', why: `A scout called it a joke that he didn't win the MVP every year.`, turn: `Opened the season recovering from toe surgery and finished fifth.` },
    { player: "Kevin Garnett", billed: 'contender', why: `Put up 23.0 points, 13.4 rebounds and 6.0 assists.` },
    { player: "Tim Duncan", billed: 'contender', why: `The reigning MVP.`, turn: `Won again at 23.3 points and a career-high 12.9 rebounds for the 60-22 Spurs, then won the title.` },
  ],
  2003: [
    { player: "Tim Duncan", billed: 'favorite', why: `Tied with Shaq as the GMs' MVP pick at 42.9%.` },
    { player: "Shaquille O'Neal", billed: 'favorite', why: `Tied with Duncan as the GMs' pick at 42.9%.` },
    { player: "Kevin Garnett", billed: 'long-shot', why: `Only an also-ran in the GMs' vote, on a team that had lost in the first round seven straight years.`, turn: `Won with 120 first-place votes at 24 and 14 for a 58-win team that took the West's top seed.` },
  ],
  2004: [
    { player: "Shaquille O'Neal", billed: 'favorite', why: `After his trade to Miami, 57.1% of GMs picked him for MVP.`, turn: `Finished a close second in his first Miami season.` },
    { player: "Tim Duncan", billed: 'contender', why: `The GMs' second choice.` },
    { player: "Steve Nash", billed: 'long-shot', why: `Dallas had let him walk as an injury risk about to turn 30, and GMs gave him no MVP votes.`, turn: `He turned a 29-win Suns team into a 62-win one, leading the league at 11.5 assists in Mike D'Antoni's seven-seconds-or-less offense.` },
  ],
  2005: [
    { player: "Tim Duncan", billed: 'favorite', why: `The GMs' MVP pick at 58.3%.` },
    { player: "Kobe Bryant", billed: 'contender', why: `Led the league at 35.4 points.`, turn: `Got the second-most first-place votes but finished fourth.` },
    { player: "LeBron James", billed: 'contender', why: `Scored 31.4 a game.` },
    { player: "Steve Nash", billed: 'favorite', why: `Not among the eight players the GMs voted for, but days before the announcement a survey of voters had him well ahead.`, turn: `Won a second straight MVP at 18.8 points and a league-best 10.5 assists, even with Amar'e Stoudemire hurt.` },
  ],
  2006: [
    { player: "LeBron James", billed: 'favorite', why: `The GMs' pick at 39.3%.` },
    { player: "Dirk Nowitzki", billed: 'contender', why: `The GMs' third choice at 17.9%.`, turn: `Dallas won 67 and he won MVP, then lost in the first round to the eighth-seeded Warriors and the "soft" label stuck.` },
    { player: "Steve Nash", billed: 'contender', why: `The two-time reigning MVP.` },
  ],
  2007: [
    { player: "LeBron James", billed: 'favorite', why: `The GMs' pick at 29.6%.` },
    { player: "Kobe Bryant", billed: 'contender', why: `The GMs' third choice at 18.5%, and he had demanded a trade in the summer.`, turn: `The Lakers kept him, got Pau Gasol, led the West, and he won his only MVP.` },
    { player: "Chris Paul", billed: 'contender', why: `Led the league in assists for the 56-win Hornets.`, turn: `Called "equally deserving" of the award.` },
    { player: "Kevin Garnett", billed: 'contender', why: `His new team in Boston won 66.` },
  ],
  2008: [
    { player: "LeBron James", billed: 'favorite', why: `The GMs' pick at 55.6%, and with a month left TV analysts picked him unanimously.`, turn: `Cleveland went a franchise-best 66-16 and he won with 109 first-place votes.` },
    { player: "Kobe Bryant", billed: 'contender', why: `The reigning MVP and the GMs' second pick at 37%.` },
  ],
  2009: [
    { player: "LeBron James", billed: 'favorite', why: `69% of GMs picked him to repeat.`, turn: `Won in a landslide, 116 of 123 first-place votes, with everyone asking if he would stay in Cleveland.` },
    { player: "Kevin Durant", billed: 'long-shot', why: `Got no GM votes, on a team that had won 23 games.`, turn: `Became the youngest scoring champion ever, led OKC to 50 wins and finished second.` },
    { player: "Kobe Bryant", billed: 'contender', why: `The GMs' second pick at 17.2%.` },
  ],
  2010: [
    { player: "Kevin Durant", billed: 'favorite', why: `Two-thirds of GMs picked him.` },
    { player: "LeBron James", billed: 'contender', why: `In his first Miami season.`, turn: `Miami's 58 wins counted as an underperformance, and he finished third.` },
    { player: "Derrick Rose", billed: 'long-shot', why: `Not on a single GM ballot.`, turn: `Became the youngest MVP ever at 22, at 25 points and 7.7 assists for a 62-win Bulls team.` },
  ],
  2011: [
    { player: "Kevin Durant", billed: 'favorite', why: `The GMs' pick for the second straight year, at 55.6%.`, turn: `Second again.` },
    { player: "LeBron James", billed: 'favorite', why: `Got every other GM vote, 44.4%. Wade told him the team was his.`, turn: `Won his third MVP as Miami's clear first option.` },
    { player: "Chris Paul", billed: 'contender', why: `In his first Clippers season.` },
  ],
  2012: [
    { player: "LeBron James", billed: 'favorite', why: `Two-thirds of GMs picked him.`, turn: `Miami won 66 and he got 120 of 121 first-place votes; the lone dissent went to Carmelo Anthony.` },
    { player: "Kevin Durant", billed: 'contender', why: `The GMs' second pick at 30%.` },
    { player: "Carmelo Anthony", billed: 'dark-horse', why: `The Knicks' scorer.`, turn: `Got the one first-place vote LeBron didn't, and finished third.` },
  ],
  2013: [
    { player: "LeBron James", billed: 'favorite', why: `69% of GMs picked him for a third straight MVP.` },
    { player: "Kevin Durant", billed: 'contender', why: `Had finished second to LeBron three times and said he was "done with being second."`, turn: `With Westbrook hurt for half the year he averaged 32 and scored 25 or more in 41 straight games, and won.` },
  ],
  2014: [
    { player: "LeBron James", billed: 'favorite', why: `67.9% of GMs picked him to take the MVP back.`, turn: `Finished third in his first year back in Cleveland.` },
    { player: "Stephen Curry", billed: 'long-shot', why: `Got no GM votes.`, turn: `Won MVP for a 67-win team that won the title.` },
    { player: "James Harden", billed: 'contender', why: `Houston's star.` },
  ],
  2015: [
    { player: "LeBron James", billed: 'favorite', why: `The GMs' preseason pick at 39.3%.` },
    { player: "Stephen Curry", billed: 'long-shot', why: `Even after his first MVP, only 7.1% of GMs picked him.`, turn: `By March there was no race: he led the league at 30.1 points, made a record 402 threes, and Golden State won 73. He was the first unanimous MVP.` },
    { player: "Kawhi Leonard", billed: 'contender', why: `San Antonio's two-way star.` },
  ],
  2016: [
    { player: "LeBron James", billed: 'favorite', why: `The GMs' preseason pick at 46.7%.` },
    { player: "Russell Westbrook", billed: 'contender', why: `The GMs' second choice, but without Durant, OKC was supposed to crater.`, turn: `He averaged a triple-double, 32, 11 and 10, breaking Oscar Robertson's 55-year-old record. The award has been questioned since.` },
    { player: "James Harden", billed: 'contender', why: `The other popular MVP pick.` },
    { player: "Isaiah Thomas", billed: 'dark-horse', why: `Nobody had pictured him as an All-Star, let alone in MVP talk.`, turn: `He scored nearly 30 a game.` },
  ],
  2017: [
    { player: "LeBron James", billed: 'favorite', why: `Half the GMs picked him.` },
    { player: "James Harden", billed: 'long-shot', why: `Only 7% of GMs picked him.`, turn: `With Chris Paul added, Houston went 65-17 and he won at 30.4 points and 8.8 assists.` },
    { player: "Anthony Davis", billed: 'contender', why: `New Orleans's star.` },
  ],
  2018: [
    { player: "LeBron James", billed: 'favorite', why: `In his first Lakers season, the GMs' pick at 30%.` },
    { player: "James Harden", billed: 'contender', why: `The reigning MVP was among the GMs' next picks.` },
    { player: "Giannis Antetokounmpo", billed: 'long-shot', why: `Only among the others receiving GM votes.`, turn: `With Mike Budenholzer's spacing, Milwaukee won 60 and he won at 27.7 points, 12.5 rebounds and 5.9 assists.` },
  ],
  2019: [
    { player: "Giannis Antetokounmpo", billed: 'favorite', why: `54% of GMs picked him to repeat.`, turn: `Won again and added Defensive Player of the Year, then Miami beat the top-seeded Bucks 4-1.` },
    { player: "LeBron James", billed: 'contender', why: `In his second Lakers season.`, turn: `Won the title in the bubble that October.` },
    { player: "James Harden", billed: 'contender', why: `The league's scoring leader.` },
  ],
  2020: [
    { player: "Giannis Antetokounmpo", billed: 'favorite', why: `32% of GMs picked him for a third straight MVP.` },
    { player: "Luka Dončić", billed: 'contender', why: `Among the GMs' next picks.` },
    { player: "Nikola Jokić", billed: 'long-shot', why: `A 41st pick, sixth in the GMs' vote at 4%.`, turn: `With Jamal Murray hurt, he carried Denver to 47-25 and won in a landslide.` },
    { player: "Joel Embiid", billed: 'contender', why: `Philadelphia's center.` },
  ],
  2021: [
    { player: "Kevin Durant", billed: 'favorite', why: `The GMs' preseason pick at 37%.` },
    { player: "Luka Dončić", billed: 'favorite', why: `A close second with GMs at 33%.` },
    { player: "Joel Embiid", billed: 'contender', why: `By April one of the three main contenders, and the league's scoring leader at 30.6 points.` },
    { player: "Giannis Antetokounmpo", billed: 'contender', why: `One of the three main contenders by April, at 29.9 points.` },
    { player: "Nikola Jokić", billed: 'long-shot', why: `The reigning MVP got no GM votes before the season.`, turn: `He won a second straight with 27.1 points, 13.8 rebounds and 7.9 assists.` },
  ],
  2022: [
    { player: "Luka Dončić", billed: 'favorite', why: `The GMs' pick at 48%.` },
    { player: "Giannis Antetokounmpo", billed: 'contender', why: `The GMs' second pick at 34%, and one end-of-season ranking put him first.` },
    { player: "Nikola Jokić", billed: 'contender', why: `The two-time reigning MVP got no GM votes again, but the debate was framed as him against Embiid.` },
    { player: "Joel Embiid", billed: 'contender', why: `Only 14% of GMs picked him, after years of second-round exits.`, turn: `Won easily with 73 of 100 first-place votes, leading the league at 33.1 points for a 54-win team.` },
  ],
  2023: [
    { player: "Nikola Jokić", billed: 'favorite', why: `43% of GMs picked him.`, turn: `Won his third MVP for a 57-win team, then lost a seven-game series to Minnesota.` },
    { player: "Giannis Antetokounmpo", billed: 'contender', why: `The GMs' second pick at 20%.` },
    { player: "Shai Gilgeous-Alexander", billed: 'long-shot', why: `Got only scattered GM votes.` },
  ],
  2024: [
    { player: "Shai Gilgeous-Alexander", billed: 'favorite', why: `40% of GMs picked him.`, turn: `Swept MVP, the scoring title and Finals MVP for a 68-win team, despite the constant free-throw talk.` },
    { player: "Luka Dončić", billed: 'contender', why: `The GMs' second pick at 30%.` },
    { player: "Nikola Jokić", billed: 'contender', why: `The three-time MVP was only tied for third with GMs at 7%.` },
  ],
  2025: [
    { player: "Nikola Jokić", billed: 'favorite', why: `67% of GMs picked him for a fourth MVP.` },
    { player: "Luka Dončić", billed: 'contender', why: `The GMs' second pick.` },
    { player: "Shai Gilgeous-Alexander", billed: 'long-shot', why: `The reigning MVP and champion was only the GMs' third pick, at 8%.`, turn: `Won again with 83 first-place votes.` },
    { player: "Victor Wembanyama", billed: 'dark-horse', why: `San Antonio's young center.` },
  ],
};
