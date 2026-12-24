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
export type DraftOutcome = 'steal' | 'bust' | 'lived-up' | 'fell-short' | 'too-soon';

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
  1947: [
    { player: "Clifton McNeely", billed: 'favored', expected: `The first pick in the BAA's first draft, taken by Pittsburgh out of Texas Wesleyan.`, happened: `He never played, choosing to coach high school in Texas.`, turned: 'bust', story: 'first-draft-misses-1947' },
    { player: "Walt Dropo", billed: 'favored', expected: `Taken fourth.`, happened: `Went to Major League Baseball instead.`, turned: 'fell-short', story: 'first-draft-misses-1947' },
  ],
  1948: [
    { player: "Andy Tonkovich", billed: 'favored', expected: `Providence's first overall pick, in a draft that was supposed to be shared with the NBL until four teams jumped leagues the day before.`, happened: `Played one season.`, turned: 'bust', story: 'nbl-teams-jump-before-1948-draft' },
    { player: "Dolph Schayes", billed: 'modest', expected: `The Knicks' fourth pick.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'nbl-teams-jump-before-1948-draft' },
  ],
  1949: [
    { player: "Howie Shannon", billed: 'favored', expected: `Providence's first overall pick.`, happened: `Lasted two seasons.`, turned: 'fell-short', story: 'kentucky-stars-start-own-team-1949' },
    { player: "Alex Groza", billed: 'favored', expected: `One of three Kentucky first-rounders.`, happened: `He and his teammates refused the teams that drafted them and signed with a new Indianapolis franchise.`, turned: 'fell-short', story: 'kentucky-stars-start-own-team-1949' },
    { player: "Ed Macauley", billed: 'modest', expected: `St. Louis's territorial pick.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'kentucky-stars-start-own-team-1949' },
  ],
  1950: [
    { player: "Chuck Share", billed: 'favored', expected: `Boston's first overall pick, a Bowling Green center.`, happened: `A solid career, but not the best player Boston got that year.`, turned: 'fell-short', story: 'celtics-take-share-over-cousy-1950' },
    { player: "Bob Cousy", billed: 'modest', expected: `Went fourth to the Tri-Cities Blackhawks.`, happened: `Refused to report, was picked up by Boston and won six titles.`, turned: 'steal', story: 'celtics-take-share-over-cousy-1950' },
  ],
  1951: [
    { player: "Gene Melchiorre", billed: 'favored', expected: `Baltimore's first overall pick, a Bradley star.`, happened: `Never played in the NBA because of his part in the college point-shaving scandal.`, turned: 'bust', story: 'melchiorre-first-pick-never-plays-1951' },
  ],
  1952: [
    { player: "Mark Workman", billed: 'favored', expected: `Milwaukee's first overall pick, in a draft whose order the NBA kept secret.`, happened: `Lasted two seasons.`, turned: 'bust', story: 'lovellette-lone-star-1952' },
    { player: "Clyde Lovellette", billed: 'modest', expected: `Taken 10th by the champion Lakers.`, happened: `The only All-Star and Hall of Famer in one of the weakest classes ever.`, turned: 'steal', story: 'lovellette-lone-star-1952' },
  ],
  1953: [
    { player: "Ray Felix", billed: 'favored', expected: `Baltimore's first pick, a Long Island University center.`, happened: `Won Rookie of the Year.`, turned: 'lived-up', story: 'felix-roy-ramsey-hagan-1953' },
    { player: "Frank Ramsey", billed: 'modest', expected: `Boston took him sixth, and his Kentucky teammate Cliff Hagan too.`, happened: `Both made the Hall of Fame.`, turned: 'steal', story: 'felix-roy-ramsey-hagan-1953' },
  ],
  1954: [
    { player: "Frank Selvy", billed: 'favored', expected: `Baltimore made the Furman scorer the first pick.`, happened: `Had a modest career.`, turned: 'fell-short', story: 'selvy-first-pettit-second-1954' },
    { player: "Bob Pettit", billed: 'favored', expected: `The Milwaukee Hawks took the LSU star second.`, happened: `Rookie of the Year, then the league's first MVP, and by far the best career in the class.`, turned: 'lived-up', story: 'selvy-first-pettit-second-1954' },
  ],
  1955: [
    { player: "Dick Ricketts", billed: 'favored', expected: `The Hawks' first overall pick out of Duquesne.`, happened: `Lasted three seasons.`, turned: 'bust', story: 'warriors-claim-high-school-wilt-1955' },
    { player: "Maurice Stokes", billed: 'favored', expected: `Rochester took him second.`, happened: `Won Rookie of the Year and made the Hall of Fame.`, turned: 'lived-up', story: 'warriors-claim-high-school-wilt-1955' },
  ],
  1956: [
    { player: "Bill Russell", billed: 'favored', expected: `Red Auerbach sent Ed Macauley and the rights to Cliff Hagan to St. Louis for the pick Boston used on him.`, happened: `The trade built the Celtics dynasty.`, turned: 'lived-up', story: 'russell-trade' },
  ],
  1957: [
    { player: "Hot Rod Hundley", billed: 'favored', expected: `Cincinnati's first overall pick, traded straight to Minneapolis.`, happened: `Lasted six seasons.`, turned: 'fell-short', story: 'hundley-first-sam-jones-eighth-1957' },
    { player: "Sam Jones", billed: 'modest', expected: `Boston took him eighth, out of North Carolina Central.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'hundley-first-sam-jones-eighth-1957' },
  ],
  1958: [
    { player: "Elgin Baylor", billed: 'favored', expected: `The last-place Lakers took him first out of Seattle University.`, happened: `Rookie of the Year and the best career in the class.`, turned: 'lived-up', story: 'lakers-take-baylor-1958' },
    { player: "Hal Greer", billed: 'modest', expected: `Syracuse found him at No. 14.`, happened: `Became a Hall of Famer.`, turned: 'steal', story: 'lakers-take-baylor-1958' },
  ],
  1959: [
    { player: "Wilt Chamberlain", billed: 'favored', expected: `He played college ball outside every team's territory, but Philadelphia argued he was theirs because he grew up in the city, and the league agreed.`, happened: `MVP and Rookie of the Year in his first season.`, turned: 'lived-up', story: 'warriors-territorial-wilt-1959' },
  ],
  1960: [
    { player: "Oscar Robertson", billed: 'favored', expected: `Cincinnati's territorial pick and the first overall pick, after back-to-back 19-win seasons.`, happened: `Averaged 30.5 points, 10.1 rebounds and 9.7 assists and was Rookie of the Year, though the team went 33-46.`, turned: 'lived-up', story: 'royals-draft-oscar-robertson' },
  ],
  1961: [
    { player: "Walt Bellamy", billed: 'favored', expected: `The expansion Chicago Packers' first overall pick, out of Indiana.`, happened: `Averaged 31.6 points and 19.0 rebounds as a rookie.`, turned: 'lived-up', story: 'packers-take-bellamy-1961' },
  ],
  1962: [
    { player: "Billy McGill", billed: 'favored', expected: `Chicago's first overall pick out of Utah.`, happened: `Had a short career.`, turned: 'bust', story: 'havlicek-lucas-class-1962' },
    { player: "Jerry Lucas", billed: 'favored', expected: `Cincinnati's territorial pick.`, happened: `Signed with the ABL instead and sat out a year when it folded, then was Rookie of the Year in 1963-64.`, turned: 'lived-up', story: 'havlicek-lucas-class-1962' },
    { player: "John Havlicek", billed: 'modest', expected: `Boston took him ninth out of Ohio State.`, happened: `Became a Hall of Famer.`, turned: 'steal', story: 'havlicek-lucas-class-1962' },
  ],
  1963: [
    { player: "Art Heyman", billed: 'favored', expected: `The Knicks' first overall pick out of Duke.`, happened: `Had a short career.`, turned: 'bust', story: 'knicks-heyman-warriors-thurmond-1963' },
    { player: "Nate Thurmond", billed: 'favored', expected: `San Francisco took him third.`, happened: `One of the class's two Hall of Famers.`, turned: 'lived-up', story: 'knicks-heyman-warriors-thurmond-1963' },
    { player: "Gus Johnson", billed: 'modest', expected: `Taken 11th.`, happened: `The class's other Hall of Famer.`, turned: 'steal', story: 'knicks-heyman-warriors-thurmond-1963' },
  ],
  1964: [
    { player: "Jim Barnes", billed: 'favored', expected: `The Knicks' first overall pick out of Texas Western.`, happened: `Had a modest career.`, turned: 'fell-short', story: 'knicks-take-barnes-then-reed-1964' },
    { player: "Willis Reed", billed: 'modest', expected: `The Knicks took him 10th out of Grambling.`, happened: `Rookie of the Year and, in 1970, MVP.`, turned: 'steal', story: 'knicks-take-barnes-then-reed-1964' },
  ],
  1965: [
    { player: "Fred Hetzel", billed: 'favored', expected: `San Francisco's first overall pick out of Davidson.`, happened: `Had a modest career.`, turned: 'fell-short', story: 'warriors-take-hetzel-then-barry-1965' },
    { player: "Rick Barry", billed: 'favored', expected: `The Warriors' second first-round pick, fourth overall.`, happened: `Rookie of the Year and the best player in the class.`, turned: 'steal', story: 'warriors-take-hetzel-then-barry-1965' },
  ],
  1966: [
    { player: "Cazzie Russell", billed: 'favored', expected: `The Knicks won the first coin flip for the top pick and took the Michigan star.`, happened: `Won a title with the 1970 Knicks and made one All-Star team.`, turned: 'fell-short', story: 'knicks-win-first-coin-flip-1966' },
    { player: "Dave Bing", billed: 'favored', expected: `Detroit took him second.`, happened: `Rookie of the Year and a Hall of Famer.`, turned: 'steal', story: 'knicks-win-first-coin-flip-1966' },
  ],
  1967: [
    { player: "Jimmy Walker", billed: 'favored', expected: `Detroit won the coin flip and took him first out of Providence.`, happened: `Two players picked after him became Hall of Famers.`, turned: 'fell-short', story: 'pistons-take-walker-over-monroe-frazier-1967' },
    { player: "Earl Monroe", billed: 'favored', expected: `Baltimore took him second.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'pistons-take-walker-over-monroe-frazier-1967' },
    { player: "Walt Frazier", billed: 'modest', expected: `The Knicks got him fifth.`, happened: `Had the best career in the class and won the 1973 title with Monroe.`, turned: 'steal', story: 'pistons-take-walker-over-monroe-frazier-1967' },
  ],
  1968: [
    { player: "Elvin Hayes", billed: 'favored', expected: `San Diego won the coin flip and took him first.`, happened: `A Hall of Famer who won the 1978 title.`, turned: 'lived-up', story: 'rockets-take-hayes-bullets-unseld-1968' },
    { player: "Wes Unseld", billed: 'favored', expected: `Baltimore took him second.`, happened: `Won Rookie of the Year and MVP in the same season.`, turned: 'steal', story: 'rockets-take-hayes-bullets-unseld-1968' },
  ],
  1969: [
    { player: "Kareem Abdul-Jabbar", billed: 'consensus', expected: `Milwaukee won a coin flip with Phoenix for Lew Alcindor, but the ABA's Nets held his rights too and were expected to offer a million dollars.`, happened: `Signed with the Bucks, averaged 28.8 points as a rookie and took them from expansion team to 56 wins.`, turned: 'lived-up', story: 'bucks-win-coin-flip-for-alcindor' },
    { player: "Neal Walk", billed: 'favored', expected: `Phoenix's consolation prize after losing the flip.`, happened: `Never came close to Alcindor.`, turned: 'fell-short', story: 'bucks-win-coin-flip-for-alcindor' },
  ],
  1970: [
    { player: "Bob Lanier", billed: 'favored', expected: `Detroit's first overall pick.`, happened: `Made the Hall of Fame.`, turned: 'lived-up', story: 'pistons-take-lanier-1970' },
    { player: "Dave Cowens", billed: 'modest', expected: `Boston took him fourth out of Florida State.`, happened: `Shared Rookie of the Year and was MVP by 1973.`, turned: 'steal', story: 'pistons-take-lanier-1970' },
  ],
  1971: [
    { player: "Austin Carr", billed: 'favored', expected: `Cleveland's first overall pick, a Notre Dame scorer.`, happened: `Had a modest career.`, turned: 'fell-short', story: 'carr-first-gilmore-117th-1971' },
    { player: "Artis Gilmore", billed: 'slid', expected: `Slid to 117th because he was going to the ABA.`, happened: `Was ABA MVP as a rookie and had the best career in the class.`, turned: 'steal', story: 'carr-first-gilmore-117th-1971' },
  ],
  1972: [
    { player: "LaRue Martin", billed: 'favored', expected: `Portland's first overall pick, a Loyola center.`, happened: `One of the famous busts at No. 1.`, turned: 'bust', story: 'larue-martin-over-mcadoo-1972' },
    { player: "Bob McAdoo", billed: 'favored', expected: `Buffalo took the North Carolina junior second, in the first draft open to underclassmen.`, happened: `Rookie of the Year, then a scoring champion and MVP.`, turned: 'steal', story: 'larue-martin-over-mcadoo-1972' },
    { player: "Julius Erving", billed: 'slid', expected: `Went 12th.`, happened: `Became one of the greats.`, turned: 'steal', story: 'larue-martin-over-mcadoo-1972' },
  ],
  1973: [
    { player: "Doug Collins", billed: 'favored', expected: `Philadelphia's first overall pick out of Illinois State.`, happened: `The 76ers' 22nd pick, George McGinnis, was the only player in the class to make both an All-NBA team and an All-Star team.`, turned: 'fell-short', story: 'collins-first-1973' },
    { player: "Ernie DiGregorio", billed: 'favored', expected: `Buffalo took him third.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'collins-first-1973' },
  ],
  1974: [
    { player: "Bill Walton", billed: 'consensus', expected: `UCLA's star and the first overall pick.`, happened: `Won Portland a title and an MVP.`, turned: 'lived-up', story: 'blazers-take-walton-1974' },
    { player: "George Gervin", billed: 'slid', expected: `Already in the ABA, he lasted until the 40th pick.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'blazers-take-walton-1974' },
  ],
  1975: [
    { player: "David Thompson", billed: 'favored', expected: `Atlanta's first overall pick out of N.C. State.`, happened: `Signed with the ABA's Denver Nuggets instead.`, turned: 'fell-short', story: 'hawks-lose-both-picks-to-aba-1975' },
    { player: "Marvin Webster", billed: 'favored', expected: `Atlanta's third pick.`, happened: `Also signed with Denver, one of only two first-rounders that year to turn down the NBA.`, turned: 'fell-short', story: 'hawks-lose-both-picks-to-aba-1975' },
  ],
  1976: [
    { player: "John Lucas", billed: 'favored', expected: `Houston's first overall pick out of Maryland.`, happened: `Had a solid but not great career.`, turned: 'fell-short', story: 'lucas-first-parish-eighth-1976' },
    { player: "Adrian Dantley", billed: 'favored', expected: `Buffalo took him sixth.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'lucas-first-parish-eighth-1976' },
    { player: "Robert Parish", billed: 'modest', expected: `Golden State took him eighth.`, happened: `Had the best career in a class that also had Alex English and Dennis Johnson.`, turned: 'steal', story: 'lucas-first-parish-eighth-1976' },
  ],
  1977: [
    { player: "Kent Benson", billed: 'favored', expected: `Milwaukee's first overall pick out of Indiana.`, happened: `Had a modest career.`, turned: 'fell-short', story: 'benson-first-sikma-eighth-1977' },
    { player: "Walter Davis", billed: 'favored', expected: `Taken fifth.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'benson-first-sikma-eighth-1977' },
    { player: "Jack Sikma", billed: 'modest', expected: `Seattle took him eighth.`, happened: `Had the best career, won the 1979 title and made seven straight All-Star teams.`, turned: 'steal', story: 'benson-first-sikma-eighth-1977' },
  ],
  1978: [
    { player: "Mychal Thompson", billed: 'favored', expected: `Portland's first overall pick.`, happened: `Had a solid career.`, turned: 'lived-up', story: 'celtics-draft-bird-a-year-early-1978' },
    { player: "Larry Bird", billed: 'project', expected: `Boston used the sixth pick on a junior who was going back to school for his senior year, and waited.`, happened: `Arrived in 1979 and was Rookie of the Year and first-team All-NBA.`, turned: 'steal', story: 'celtics-draft-bird-a-year-early-1978' },
  ],
  1979: [
    { player: "Magic Johnson", billed: 'consensus', expected: `Everyone knew the Lakers would take him first; they had the pick only because New Orleans owed them for signing Gail Goodrich.`, happened: `The first underclassman taken first overall, he won a title as a rookie.`, turned: 'lived-up', story: 'lakers-draft-magic-1979' },
    { player: "Dave Greenwood", billed: 'favored', expected: `Expected in the top five, and Chicago took him second.`, happened: `Moncrief, taken three picks later, had the far better career.`, turned: 'fell-short', story: 'moncrief-scout-take-him-1979' },
    { player: "Greg Kelser", billed: 'favored', expected: `The league's scouting reports called him an excellent prospect, and Detroit traded up for him at fourth.`, happened: `Lasted six seasons.`, turned: 'bust', story: 'moncrief-scout-take-him-1979' },
    { player: "Sidney Moncrief", billed: 'favored', expected: `The league's scout called him "easily the best guard in the country," the only player he told teams to "TAKE HIM."`, happened: `Fell to fifth, then made five All-Star teams and won Defensive Player of the Year twice.`, turned: 'steal', story: 'moncrief-scout-take-him-1979' },
    { player: "Bill Laimbeer", billed: 'modest', expected: `Taken 65th.`, happened: `After Magic, the best career in the class by win shares.`, turned: 'steal', story: 'moncrief-scout-take-him-1979' },
  ],
  1980: [
    { player: "Joe Barry Carroll", billed: 'favored', expected: `Golden State gave up Robert Parish and the No. 3 pick to get him, seeing a center with more upside.`, happened: `Hampered by injuries and inconsistency.`, turned: 'bust', story: 'warriors-trade-parish-and-mchale-pick' },
    { player: "Kevin McHale", billed: 'modest', expected: `The No. 3 pick Boston got in the Parish trade.`, happened: `He and Parish became pillars of Boston's 1980s dynasty.`, turned: 'steal', story: 'warriors-trade-parish-and-mchale-pick' },
  ],
  1981: [
    { player: "Isiah Thomas", billed: 'favored', expected: `Detroit took him second after he led Indiana to the NCAA title, though he was reluctant to join a 21-61 team.`, happened: `Became the centerpiece of contenders under Chuck Daly.`, turned: 'lived-up', story: 'pistons-draft-isiah-thomas-1981' },
  ],
  1982: [
    { player: "James Worthy", billed: 'consensus', expected: `By draft eve he was the expected No. 1 for the champion Lakers, and Pat Riley said he had wanted him all along.`, happened: `Won three titles with the Lakers.`, turned: 'lived-up', story: 'champion-lakers-win-flip-take-worthy-1982' },
    { player: "Terry Cummings", billed: 'favored', expected: `Expected second, and he went second.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'champion-lakers-win-flip-take-worthy-1982' },
    { player: "Dominique Wilkins", billed: 'favored', expected: `Expected third. Utah took him and traded him to Atlanta that September.`, happened: `Won a scoring title and had the most win shares of the three forwards.`, turned: 'steal', story: 'hawks-trade-for-dominique-wilkins' },
  ],
  1983: [
    { player: "Ralph Sampson", billed: 'consensus', expected: `"There is Sampson and then there is the rest of the draft."`, happened: `Rookie of the Year and an early All-Star before injuries took over.`, turned: 'fell-short', story: 'rockets-take-sampson-1983' },
    { player: "Ennis Whatley", billed: 'favored', expected: `Chicago traded for the point guard "considered the best of the draft."`, happened: `Finished 24th in the class in career win shares.`, turned: 'bust', story: 'whatley-best-guard-1983' },
    { player: "Dale Ellis", billed: 'doubted', expected: `A "mild surprise," since Dallas was already overstocked at small forward.`, happened: `The third-best career in the class.`, turned: 'steal', story: 'whatley-best-guard-1983' },
    { player: "Clyde Drexler", billed: 'modest', expected: `Portland took him 14th; the league's scout didn't single him out among the guards.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'rockets-take-sampson-1983' },
  ],
  1984: [
    { player: "Hakeem Olajuwon", billed: 'consensus', expected: `Houston's pick at No. 1, the safe big-man choice of the day.`, happened: `Became one of the best centers ever, with two titles and an MVP.`, turned: 'lived-up', story: 'jordan-drafted' },
    { player: "Sam Bowie", billed: 'favored', expected: `Portland had long been set on him at No. 2, and the first seven picks all held to form.`, happened: `Taken one spot ahead of Michael Jordan, he finished 13th in the class in career win shares.`, turned: 'bust', story: 'jordan-drafted' },
    { player: "Michael Jordan", billed: 'favored', expected: `Pro scouts called him "a certainty to become a superstar." Philadelphia had tried to trade up for him.`, happened: `The best career in the class.`, turned: 'lived-up', story: 'jordan-drafted' },
    { player: "Charles Barkley", billed: 'favored', expected: `The league's scout called him "one of the top five players in the draft," and the 76ers wanted his rebounding next to Erving and Malone.`, happened: `Made four straight All-NBA First Teams and became the franchise after Erving retired.`, turned: 'lived-up', story: 'sixers-draft-barkley' },
    { player: "John Stockton", billed: 'modest', expected: `Out of Gonzaga at 16, not a top pick.`, happened: `Played 18 seasons with Karl Malone and retired with the career records for assists and steals.`, turned: 'steal', story: 'jazz-draft-stockton-malone' },
  ],
  1985: [
    { player: "Patrick Ewing", billed: 'consensus', expected: `The Knicks won the first draft lottery and took him.`, happened: `Fifteen years as the cornerstone, 11 All-Star teams, but no title.`, turned: 'lived-up', story: 'knicks-win-ewing-lottery-1985' },
    { player: "Karl Malone", billed: 'modest', expected: `Seen as an option for Golden State at 7 or Dallas at 8, while Utah hoped for Bill Wennington or Keith Lee.`, happened: `Went 13th to Utah and retired with the record for free throws made.`, turned: 'steal', story: 'jazz-draft-stockton-malone' },
  ],
  1986: [
    { player: "Len Bias", billed: 'favored', expected: `Expected to keep Boston's dynasty going through the '90s, and partly expected to be Michael Jordan's rival.`, happened: `Died of an overdose two days after the draft.`, turned: 'fell-short', story: 'len-bias-death' },
  ],
  1987: [
    { player: "David Robinson", billed: 'consensus', expected: `San Antonio took him first knowing his Navy service kept him out until 1989-90.`, happened: `Worth the wait.`, turned: 'lived-up', story: 'spurs-wait-for-robinson-1987' },
    { player: "Scottie Pippen", billed: 'modest', expected: `Taken fifth.`, happened: `Won six titles in Chicago.`, turned: 'steal', story: 'spurs-wait-for-robinson-1987' },
    { player: "Reggie Miller", billed: 'modest', expected: `Taken 11th.`, happened: `Became a Hall of Famer.`, turned: 'steal', story: 'spurs-wait-for-robinson-1987' },
  ],
  1988: [
    { player: "Danny Manning", billed: 'consensus', expected: `The one sure thing in the draft.`, happened: `Made two All-Star teams, but injuries kept him from his potential.`, turned: 'fell-short', story: 'clippers-take-manning-1988' },
    { player: "Rik Smits", billed: 'favored', expected: `Indiana was leaning toward the 7-foot-4 center at No. 2.`, happened: `Had a long career in Indiana.`, turned: 'lived-up', story: 'clippers-take-manning-1988' },
    { player: "Mitch Richmond", billed: 'modest', expected: `Taken fifth.`, happened: `Rookie of the Year and a six-time All-Star.`, turned: 'steal', story: 'clippers-take-manning-1988' },
  ],
  1989: [
    { player: "Pervis Ellison", billed: 'favored', expected: `Rumored to Sacramento at No. 1, though a rival scout said "I can't believe they're going to take Ellison."`, happened: `One of eight top-ten picks seen as busts.`, turned: 'bust', story: 'busts-at-the-top-1989' },
    { player: "Danny Ferry", billed: 'favored', expected: `That same scout's choice for No. 1. The Clippers took him second.`, happened: `Also a bust.`, turned: 'bust', story: 'busts-at-the-top-1989' },
    { player: "Glen Rice", billed: 'favored', expected: `One of the names in the pre-draft guessing.`, happened: `Taken fourth, the only one of them who became a star.`, turned: 'lived-up', story: 'busts-at-the-top-1989' },
    { player: "Vlade Divac", billed: 'modest', expected: `Taken 26th.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'busts-at-the-top-1989' },
  ],
  1990: [
    { player: "Derrick Coleman", billed: 'favored', expected: `The Nets shopped the pick, but Willis Reed said it would be "very difficult not to take Coleman."`, happened: `Taken first.`, turned: 'lived-up', story: 'nets-take-coleman-payton-second-1990' },
    { player: "Gary Payton", billed: 'favored', expected: `Praised as a guard "who is going to be around for a long time."`, happened: `A nine-time All-Star, Defensive Player of the Year and Hall of Famer.`, turned: 'steal', story: 'nets-take-coleman-payton-second-1990' },
  ],
  1991: [
    { player: "Larry Johnson", billed: 'consensus', expected: `One of the expected top three.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'larry-johnson-first-mutombo-fourth-1991' },
    { player: "Billy Owens", billed: 'favored', expected: `One of the expected top three, taken third.`, happened: `Refused to sign with Sacramento and was traded for Mitch Richmond, the far better player.`, turned: 'fell-short', story: 'larry-johnson-first-mutombo-fourth-1991' },
    { player: "Dikembe Mutombo", billed: 'favored', expected: `Denver got "the best center in the draft" at four.`, happened: `Won Defensive Player of the Year four times.`, turned: 'lived-up', story: 'larry-johnson-first-mutombo-fourth-1991' },
  ],
  1992: [
    { player: "Shaquille O'Neal", billed: 'consensus', expected: `Everyone knew Orlando would take him first.`, happened: `A star from the start, Rookie of the Year at 23.4 points and 13.9 rebounds.`, turned: 'lived-up', story: 'magic-win-lottery-draft-shaq' },
    { player: "Alonzo Mourning", billed: 'consensus', expected: `The sure No. 2.`, happened: `Lived up to it, though P.J. Brown edged him for the second-best career in the class.`, turned: 'lived-up', story: 'sure-things-end-at-four-1992' },
    { player: "Harold Miner", billed: 'slid', expected: `Once thought of as a top-six pick, he slid to Miami at 12.`, happened: `Lasted four seasons.`, turned: 'bust', story: 'sure-things-end-at-four-1992' },
    { player: "Clarence Weatherspoon", billed: 'favored', expected: `Philadelphia hoped the "Barkley wanna-be" could replace the man it had just traded.`, happened: `A long career, but no Barkley.`, turned: 'fell-short', story: 'sure-things-end-at-four-1992' },
    { player: "P.J. Brown", billed: 'modest', expected: `Taken 29th.`, happened: `The second-best career in the class by win shares.`, turned: 'steal', story: 'sure-things-end-at-four-1992' },
  ],
  1993: [
    { player: "Chris Webber", billed: 'consensus', expected: `Expected to go first. Orlando took him and traded him for Penny Hardaway, a deal said to look good for Golden State.`, happened: `Rookie of the Year.`, turned: 'lived-up', story: 'magic-trade-webber-for-penny' },
    { player: "Shawn Bradley", billed: 'favored', expected: `The favorite at No. 2. Webber said, "He's not a project," though by fall the 76ers said he was three years away.`, happened: `Averaged 10.3 as a rookie and finished ninth in the class.`, turned: 'bust', story: 'bradley-not-a-project-1993' },
    { player: "Anfernee Hardaway", billed: 'favored', expected: `The No. 3 pick Orlando got for Webber, in "the night's most-controversial move."`, happened: `With Shaq he took Orlando to 50 wins and its first playoff trip.`, turned: 'lived-up', story: 'magic-trade-webber-for-penny' },
    { player: "Sam Cassell", billed: 'modest', expected: `Taken 24th.`, happened: `The most productive career in the class.`, turned: 'steal', story: 'bradley-not-a-project-1993' },
  ],
  1994: [
    { player: "Glenn Robinson", billed: 'consensus', expected: `"The only unstoppable player in the draft."`, happened: `Went first and finished third in Rookie of the Year voting.`, turned: 'fell-short', story: 'pistons-draft-grant-hill' },
    { player: "Jason Kidd", billed: 'favored', expected: `Projected second; the question mark was his outside shooting.`, happened: `Shared Rookie of the Year.`, turned: 'lived-up', story: 'pistons-draft-grant-hill' },
    { player: "Grant Hill", billed: 'favored', expected: `Many scouts thought he was the best player in the draft, so getting him third was "a major break."`, happened: `Shared Rookie of the Year and carried Detroit until an ankle injury.`, turned: 'lived-up', story: 'pistons-draft-grant-hill' },
  ],
  1995: [
    { player: "Kevin Garnett", billed: 'project', expected: `Only the fourth player to go straight from high school. There was "no consensus No. 1," and some had him anywhere from first to fifth.`, happened: `Minnesota took him fifth, and he became an MVP.`, turned: 'steal', story: 'wolves-draft-garnett' },
  ],
  1996: [
    { player: "Allen Iverson", billed: 'consensus', expected: `The expected No. 1 in "one of the most unpredictable" drafts in years.`, happened: `Rookie of the Year at 23.5 points.`, turned: 'lived-up', story: 'sixers-draft-iverson' },
    { player: "Stephon Marbury", billed: 'favored', expected: `The player Minnesota really wanted; it drafted Ray Allen and traded him to get Marbury.`, happened: `Second in Rookie of the Year voting.`, turned: 'lived-up', story: 'wolves-trade-allen-for-marbury' },
    { player: "Kobe Bryant", billed: 'project', expected: `A 17-year-old high schooler; the mock had him 19th and warned a top-10 pick on him "would be taking a huge chance."`, happened: `Jerry West traded his starting center for him at 13, and he became one of the greats.`, turned: 'steal', story: 'lakers-trade-divac-for-kobe' },
    { player: "Steve Nash", billed: 'modest', expected: `Projected 13th.`, happened: `A two-time MVP.`, turned: 'steal', story: 'sixers-draft-iverson' },
  ],
  1997: [
    { player: "Tim Duncan", billed: 'consensus', expected: `Nobody expected the Spurs, a 50-win team hurt for a year, to win the lottery.`, happened: `Turned a solid team into a dynasty.`, turned: 'lived-up', story: 'spurs-win-duncan-lottery' },
    { player: "Tracy McGrady", billed: 'modest', expected: `Taken ninth in "one of the most unimpressive drafts in recent history."`, happened: `One of the next-best careers after Duncan.`, turned: 'steal', story: 'spurs-win-duncan-lottery' },
  ],
  1998: [
    { player: "Michael Olowokandi", billed: 'doubted', expected: `A 7-footer who hadn't played organized five-on-five until two years before; not this much doubt at the top since 1989.`, happened: `Finished 35th in the class in career win shares.`, turned: 'bust', story: 'olowokandi-slim-pickings-1998' },
    { player: "Vince Carter", billed: 'favored', expected: `Toronto sent the rights to Antawn Jamison to Golden State for him on draft night.`, happened: `Rookie of the Year and the start of the "Carter Effect" in Canada.`, turned: 'lived-up', story: 'raptors-get-vince-carter' },
    { player: "Dirk Nowitzki", billed: 'project', expected: `A skinny German teenager; Milwaukee wanted a more physical big, and Dallas's trade was called a leap of faith.`, happened: `Had the best career in the class.`, turned: 'steal', story: 'mavs-land-dirk-and-nash' },
    { player: "Paul Pierce", billed: 'slid', expected: `Executives said that in the middle "you might end up with a better player than you thought."`, happened: `Went 10th and had the second-best career in the class.`, turned: 'steal', story: 'olowokandi-slim-pickings-1998' },
  ],
  1999: [
    { player: "Elton Brand", billed: 'consensus', expected: `With Steve Francis, one of "the consensus choices for the No. 1 pick."`, happened: `Went first and shared Rookie of the Year.`, turned: 'lived-up', story: 'grizzlies-trade-steve-francis' },
    { player: "Steve Francis", billed: 'consensus', expected: `The other consensus No. 1, "adamant in vowing not to play in Canada."`, happened: `Vancouver took him second and traded him to Houston in the largest deal in league history; he shared Rookie of the Year.`, turned: 'lived-up', story: 'grizzlies-trade-steve-francis' },
    { player: "Lamar Odom", billed: 'doubted', expected: `Seen as the most talented player available, but troubled.`, happened: `Went fourth.`, turned: 'lived-up', story: 'grizzlies-trade-steve-francis' },
  ],
  2000: [
    { player: "Kenyon Martin", billed: 'favored', expected: `New Jersey took the Cincinnati senior first, in a draft nicknamed "the Stars of Tomorrow Auction."`, happened: `One of only three players in the class to make an All-Star team, once.`, turned: 'fell-short', story: 'worst-draft-2000' },
    { player: "Darius Miles", billed: 'favored', expected: `Said teams would pick him like they did Garnett or McGrady.`, happened: `Never became that player.`, turned: 'bust', story: 'worst-draft-2000' },
    { player: "Mike Miller", billed: 'modest', expected: `Taken fifth.`, happened: `Rookie of the Year in what came to be called the worst draft ever.`, turned: 'lived-up', story: 'worst-draft-2000' },
    { player: "Michael Redd", billed: 'modest', expected: `Taken 43rd.`, happened: `Made an All-Star team, as many as the No. 1 pick.`, turned: 'steal', story: 'worst-draft-2000' },
  ],
  2001: [
    { player: "Kwame Brown", billed: 'project', expected: `The first high school player ever taken No. 1, picked by Michael Jordan on potential.`, happened: `17th in the class in career win shares.`, turned: 'bust', story: 'high-schoolers-go-first-2001' },
    { player: "Tyson Chandler", billed: 'project', expected: `A high schooler taken second in a draft seen as top-heavy with big men.`, happened: `Played 19 seasons and ranks third in the class in win shares.`, turned: 'lived-up', story: 'high-schoolers-go-first-2001' },
    { player: "Pau Gasol", billed: 'favored', expected: `Projected 10th with a "soft Euro label," then rose in the final days to go third.`, happened: `Rookie of the Year and the most win shares in the class.`, turned: 'steal', story: 'high-schoolers-go-first-2001' },
    { player: "Eddy Curry", billed: 'project', expected: `Another high schooler, taken fourth.`, happened: `16th in the class in win shares.`, turned: 'bust', story: 'high-schoolers-go-first-2001' },
    { player: "Tony Parker", billed: 'slid', expected: `European point guards weren't trusted; Boston backed off at the last moment as too risky.`, happened: `Fell to 28 and became a Spurs starter and champion.`, turned: 'steal', story: 'parker-falls-to-28' },
  ],
  2002: [
    { player: "Yao Ming", billed: 'favored', expected: `Asked whether he was the answer to Shaq; GMs couldn't separate him and Jay Williams for Rookie of the Year.`, happened: `Finished second for Rookie of the Year, became a star, and injuries cut his career short.`, turned: 'lived-up', story: 'yao-the-next-thing-2003' },
    { player: "Jay Williams", billed: 'favored', expected: `Tied with Yao as the GMs' Rookie of the Year pick.`, happened: `A motorcycle accident in June 2003 ended his career.`, turned: 'fell-short', story: 'gm-survey-2002-roy' },
    { player: "Amar'e Stoudemire", billed: 'modest', expected: `Straight out of high school, only 7.7% of GMs picked him for Rookie of the Year.`, happened: `Won it, 59 first-place votes to Yao's 45.`, turned: 'steal', story: 'gm-survey-2002-roy' },
  ],
  2003: [
    { player: "LeBron James", billed: 'consensus', expected: `The most hyped high school player ever. The worry was whether fans could handle a rookie scoring 11 a game.`, happened: `Scored 20.9 as a rookie, won Rookie of the Year and had the best career in the class.`, turned: 'lived-up', story: 'darko-more-potential-than-lebron-2003' },
    { player: "Darko Miličić", billed: 'favored', expected: `An 18-year-old 7-footer compared to Dirk Nowitzki, picked "entirely on potential." Some scouts thought he had more of it than LeBron.`, happened: `Scored 1.4 a game as a rookie and finished 32nd in the class in career win shares, while the next three picks each topped 100.`, turned: 'bust', story: 'darko-more-potential-than-lebron-2003' },
    { player: "Carmelo Anthony", billed: 'consensus', expected: `Settled at No. 3 before draft night, for a Denver team coming off 17-65.`, happened: `Averaged 21.0 as a rookie and took the Nuggets to the playoffs for the first time since 1995.`, turned: 'lived-up', story: 'nuggets-draft-carmelo' },
    { player: "Dwyane Wade", billed: 'doubted', expected: `Miami slipping from fourth to fifth was a letdown, and Pat Riley wasn't sold on him; he wanted a point guard or a center.`, happened: `Third in Rookie of the Year voting, then the second-best career in the class.`, turned: 'steal', story: 'heat-draft-wade' },
  ],
  2004: [
    { player: "Dwight Howard", billed: 'project', expected: `An 18-year-old high school center for a 21-61 Orlando team.`, happened: `All-Rookie First Team, and by 2009 Defensive Player of the Year.`, turned: 'lived-up', story: 'magic-draft-dwight-howard' },
    { player: "Emeka Okafor", billed: 'favored', expected: `The GMs' Rookie of the Year pick at 42.9%.`, happened: `Won it.`, turned: 'lived-up', story: 'gm-survey-2004-roy' },
  ],
  2005: [
    { player: "Andrew Bogut", billed: 'favored', expected: `The No. 1 pick and the GMs' narrow Rookie of the Year choice.`, happened: `Chris Paul won the award.`, turned: 'fell-short', story: 'gm-survey-2005-roy' },
    { player: "Deron Williams", billed: 'favored', expected: `Projected third to Portland; Utah took him third, one spot ahead of Paul.`, happened: `Second-guessed until he led the Jazz to the 2007 conference finals.`, turned: 'lived-up', story: 'hornets-draft-chris-paul' },
    { player: "Chris Paul", billed: 'favored', expected: `Projected fifth to Charlotte.`, happened: `Went fourth and was a near-unanimous Rookie of the Year, 124 of 125 first-place votes.`, turned: 'steal', story: 'hornets-draft-chris-paul' },
  ],
  2006: [
    { player: "Andrea Bargnani", billed: 'favored', expected: `In a draft with "no clear-cut No. 1," the Italian 7-footer was Toronto's favorite.`, happened: `Second for Rookie of the Year, then became "the symbol of an uncertain crop."`, turned: 'bust', story: 'bargnani-no-clear-no1-2006' },
    { player: "LaMarcus Aldridge", billed: 'favored', expected: `Toronto looked at him too. He went second.`, happened: `Had the best career in the class.`, turned: 'lived-up', story: 'bargnani-no-clear-no1-2006' },
    { player: "Adam Morrison", billed: 'favored', expected: `Taken third, and the GMs' second choice for Rookie of the Year.`, happened: `Finished last among the first-rounders.`, turned: 'bust', story: 'bargnani-no-clear-no1-2006' },
    { player: "Brandon Roy", billed: 'doubted', expected: `Minnesota drafted and traded him because Randy Foye was seen as the safer, more popular pick, and Roy had a knee issue.`, happened: `Rookie of the Year and elite for three or four years.`, turned: 'steal', story: 'wolves-trade-brandon-roy' },
    { player: "Randy Foye", billed: 'favored', expected: `The player Minnesota wanted.`, happened: `Looked like a role player.`, turned: 'fell-short', story: 'wolves-trade-brandon-roy' },
    { player: "Kyle Lowry", billed: 'modest', expected: `Taken 24th.`, happened: `The second-best career in the class.`, turned: 'steal', story: 'bargnani-no-clear-no1-2006' },
  ],
  2007: [
    { player: "Greg Oden", billed: 'favored', expected: `Off to "a Duncanesque start" on draft night, with no guarantee.`, happened: `Had microfracture surgery that September, missed his rookie year and played only 82 games for Portland.`, turned: 'bust', story: 'blazers-draft-oden-2007' },
    { player: "Kevin Durant", billed: 'doubted', expected: `Debated against Oden for No. 1, with people asking if he was too skinny.`, happened: `Seattle took him second, and he won Rookie of the Year with 92.6% of GMs having picked him.`, turned: 'steal', story: 'sonics-draft-durant-trade-allen' },
  ],
  2008: [
    { player: "Derrick Rose", billed: 'consensus', expected: `A near lock at No. 1 in what most experts called a two-man draft. Yet GMs gave him no Rookie of the Year votes.`, happened: `Rookie of the Year and, in 2011, MVP.`, turned: 'lived-up', story: 'two-man-draft-rose-beasley-2008' },
    { player: "Michael Beasley", billed: 'consensus', expected: `The other half of the "two-man draft," and the GMs' Rookie of the Year pick at 48.1%.`, happened: `Ranks 28th in the class in career win shares.`, turned: 'bust', story: 'two-man-draft-rose-beasley-2008' },
    { player: "O.J. Mayo", billed: 'favored', expected: `The third pick, traded to Memphis, which was "already overstocked with young point guards."`, happened: `Finished 24th in the class.`, turned: 'fell-short', story: 'wolves-trade-mayo-for-love-2008' },
    { player: "Russell Westbrook", billed: 'doubted', expected: `Projected later and lumped in with the combo guards; Sam Presti was criticized for taking a defense-first guard who played off the ball.`, happened: `Went fourth and had the best career in the class, with an MVP.`, turned: 'steal', story: 'presti-drafts-westbrook-harden' },
    { player: "Kevin Love", billed: 'favored', expected: `Expected to give Minnesota "some frontcourt muscle" after the trade for him.`, happened: `The third-best career in the class.`, turned: 'steal', story: 'wolves-trade-mayo-for-love-2008' },
    { player: "DeAndre Jordan", billed: 'modest', expected: `Taken 35th.`, happened: `One of the four best careers in the class.`, turned: 'steal', story: 'two-man-draft-rose-beasley-2008' },
  ],
  2009: [
    { player: "Blake Griffin", billed: 'consensus', expected: `The only sure thing, and 79.3% of GMs picked him for Rookie of the Year.`, happened: `Broke his kneecap in preseason and missed the year; when he did play he averaged 23 and 12.`, turned: 'lived-up', story: 'clippers-draft-blake-griffin' },
    { player: "Hasheem Thabeet", billed: 'doubted', expected: `A shot-blocker who struggled to catch and shoot, "a defensive-minded center with limited scoring ability."`, happened: `Memphis took him second; he lasted five seasons and ranks 32nd in the class.`, turned: 'bust', story: 'thabeet-goes-second-2009' },
    { player: "James Harden", billed: 'favored', expected: `"The second-most N.B.A.-ready prospect behind Griffin," though some said he was too slow.`, happened: `Went third and has the best career in the class.`, turned: 'steal', story: 'thabeet-goes-second-2009' },
    { player: "Tyreke Evans", billed: 'favored', expected: `Taken fourth; only 6.9% of GMs picked him for Rookie of the Year.`, happened: `Won it over Stephen Curry.`, turned: 'lived-up', story: 'gm-survey-2009-roy' },
    { player: "Ricky Rubio", billed: 'favored', expected: `"Projected by many experts as the second-best talent in the draft."`, happened: `Went fifth, stayed in Spain at first, and had a solid career.`, turned: 'fell-short', story: 'wolves-pass-on-curry' },
    { player: "Jonny Flynn", billed: 'doubted', expected: `Projected as a late lottery pick, he "rose unexpectedly" to sixth, right in front of Stephen Curry.`, happened: `Finished 50th in the class.`, turned: 'bust', story: 'wolves-pass-on-curry' },
    { player: "Stephen Curry", billed: 'modest', expected: `Minnesota took two point guards right in front of him.`, happened: `Went seventh and has the second-best career in the class.`, turned: 'steal', story: 'wolves-pass-on-curry' },
  ],
  2010: [
    { player: "John Wall", billed: 'consensus', expected: `The sure thing at No. 1; 67.9% of GMs said he'd be the class's best player in five years.`, happened: `Five straight All-Star teams, but never past the second round.`, turned: 'lived-up', story: 'wizards-draft-john-wall' },
    { player: "Evan Turner", billed: 'favored', expected: `Philadelphia was leaning toward him at No. 2.`, happened: `Had a modest career.`, turned: 'fell-short', story: 'wizards-draft-john-wall' },
    { player: "Wesley Johnson", billed: 'favored', expected: `Minnesota took him fourth, right in front of DeMarcus Cousins.`, happened: `Fell painfully short of what a fourth pick was expected to be.`, turned: 'bust', story: 'wolves-draft-johnson-williams' },
    { player: "Paul George", billed: 'project', expected: `A raw, little-known forward from Fresno State; most expected a long-term project.`, happened: `Went 10th and became a franchise cornerstone.`, turned: 'steal', story: 'pacers-draft-paul-george' },
  ],
  2011: [
    { player: "Kyrie Irving", billed: 'consensus', expected: `One of the consensus top two, with a pick the Clippers gave away; 63% of GMs picked him for Rookie of the Year.`, happened: `Won it.`, turned: 'lived-up', story: 'gm-survey-2011-roy' },
    { player: "Derrick Williams", billed: 'consensus', expected: `The other half of the consensus top two; Minnesota did what any team would and took him second.`, happened: `Gone within a couple of years.`, turned: 'bust', story: 'wolves-draft-johnson-williams' },
    { player: "Kawhi Leonard", billed: 'modest', expected: `San Antonio traded George Hill for the 15th pick to fix its wing rotation.`, happened: `Turned out to be the best player in the draft.`, turned: 'steal', story: 'spurs-trade-for-kawhi' },
  ],
  2012: [
    { player: "Anthony Davis", billed: 'consensus', expected: `The prize of the draft, won by a New Orleans team with a 13.7 percent chance; 76.7% of GMs picked him for Rookie of the Year.`, happened: `Second for Rookie of the Year, and fifth in MVP voting by 2014-15.`, turned: 'lived-up', story: 'pelicans-draft-anthony-davis' },
    { player: "Michael Kidd-Gilchrist", billed: 'favored', expected: `Charlotte, with the best odds, picked second and took him.`, happened: `Ranks 14th in the class.`, turned: 'bust', story: 'bobcats-miss-davis-2012' },
    { player: "Andre Drummond", billed: 'favored', expected: `Seen with Davis as the prize of a strong draft.`, happened: `Went ninth and has the third-most win shares in the class.`, turned: 'steal', story: 'bobcats-miss-davis-2012' },
    { player: "Damian Lillard", billed: 'modest', expected: `Taken sixth out of Weber State; only 20% of GMs picked him for Rookie of the Year.`, happened: `The unanimous Rookie of the Year and Portland's all-time leading scorer.`, turned: 'steal', story: 'blazers-draft-lillard-2012' },
  ],
  2013: [
    { player: "Anthony Bennett", billed: 'doubted', expected: `Most mock drafts had Nerlens Noel first. Taking Bennett was called a reach, and even he was "just as surprised as everybody else."`, happened: `Lasted four seasons with 0.5 career win shares, 39th in the class.`, turned: 'bust', story: 'cavs-shock-with-bennett-2013' },
    { player: "Nerlens Noel", billed: 'slid', expected: `The mock drafts' No. 1 pick.`, happened: `Fell to sixth and had a modest career.`, turned: 'fell-short', story: 'cavs-shock-with-bennett-2013' },
    { player: "Victor Oladipo", billed: 'favored', expected: `80% of GMs picked him for Rookie of the Year.`, happened: `Finished second to Michael Carter-Williams.`, turned: 'fell-short', story: 'gm-survey-2013-roy' },
    { player: "Trey Burke", billed: 'favored', expected: `Utah's big move: trading up from 14 to 9 to get him.`, happened: `The Jazz's other pick that night, Rudy Gobert at 27, became the one who mattered.`, turned: 'fell-short', story: 'jazz-draft-burke-and-gobert' },
    { player: "Kelly Olynyk", billed: 'favored', expected: `Boston traded up for him, and a Celtics blog asked why he couldn't be the next Dirk.`, happened: `A long career as a role player.`, turned: 'fell-short', story: 'celtics-2014-rebuild' },
    { player: "Giannis Antetokounmpo", billed: 'project', expected: `A raw 18-year-old from Greece's second division, called a major gamble. Milwaukee admitted there were safer picks.`, happened: `Became the MVP in 2019 and the best career in the class.`, turned: 'steal', story: 'bucks-draft-giannis' },
    { player: "Rudy Gobert", billed: 'modest', expected: `Taken 27th, after the trade-up for Burke.`, happened: `Won Defensive Player of the Year three times.`, turned: 'steal', story: 'jazz-draft-burke-and-gobert' },
  ],
  2014: [
    { player: "Andrew Wiggins", billed: 'consensus', expected: `With Embiid hurt, Cleveland's best option at No. 1, hyped as Kobe's protege. Only 17.9% of GMs picked him for Rookie of the Year.`, happened: `Traded for Kevin Love, then won Rookie of the Year easily.`, turned: 'lived-up', story: 'wiggins-parker-embiid-2014' },
    { player: "Jabari Parker", billed: 'favored', expected: `Some saw him as more NBA-ready, and 75% of GMs picked him for Rookie of the Year.`, happened: `Went second and never became the player expected.`, turned: 'bust', story: 'gm-survey-2014-roy' },
    { player: "Joel Embiid", billed: 'slid', expected: `Might have been the top prize until a stress fracture in his foot.`, happened: `Philadelphia took the chance at No. 3, and he has the most win shares of the three, plus an MVP.`, turned: 'steal', story: 'wiggins-parker-embiid-2014' },
    { player: "Nikola Jokić", billed: 'modest', expected: `Taken 41st and left overseas for a year.`, happened: `The lowest-drafted MVP ever and the best player in the class.`, turned: 'steal', story: 'nuggets-draft-jokic' },
  ],
  2015: [
    { player: "Karl-Anthony Towns", billed: 'favored', expected: `The No. 1 pick, though GMs narrowly picked Jahlil Okafor over him for Rookie of the Year.`, happened: `Won Rookie of the Year with all 130 first-place votes.`, turned: 'lived-up', story: 'gm-survey-2015-roy' },
    { player: "Jahlil Okafor", billed: 'favored', expected: `The GMs' Rookie of the Year pick at 44.8%.`, happened: `Taken third, he finished well behind Porziņģis in the class.`, turned: 'bust', story: 'gm-survey-2015-roy' },
    { player: "Kristaps Porziņģis", billed: 'doubted', expected: `Knicks fans booed "loud and long," and Phil Jackson himself called him a great risk.`, happened: `Second for Rookie of the Year and fourth in the class in win shares, well ahead of picks two and three.`, turned: 'steal', story: 'knicks-fans-boo-porzingis-2015' },
    { player: "Devin Booker", billed: 'modest', expected: `Taken 13th as a shooter who might earn rotation minutes.`, happened: `Became the franchise's centerpiece.`, turned: 'steal', story: 'suns-draft-booker-2015' },
  ],
  2016: [
    { player: "Ben Simmons", billed: 'consensus', expected: `The top of a "two-player draft," with pressure to justify The Process, despite struggles at LSU.`, happened: `A foot injury cost him his first season; he was Rookie of the Year the next.`, turned: 'fell-short', story: 'two-player-draft-2016' },
    { player: "Brandon Ingram", billed: 'consensus', expected: `The other half of the two-player draft.`, happened: `Went second; picks three and seven have more career win shares.`, turned: 'fell-short', story: 'two-player-draft-2016' },
    { player: "Jaylen Brown", billed: 'favored', expected: `Where the "real intrigue" was supposed to start; Boston hoped he'd be its shooting guard of the future.`, happened: `More career win shares than either of the top two.`, turned: 'lived-up', story: 'celtics-draft-brown-chase-durant' },
    { player: "Kris Dunn", billed: 'favored', expected: `The GMs' Rookie of the Year pick at 46.7%.`, happened: `Wasn't in the top five.`, turned: 'bust', story: 'gm-survey-2016-roy' },
    { player: "Pascal Siakam", billed: 'modest', expected: `Taken 27th.`, happened: `One of the class leaders in win shares, with Domantas Sabonis at 11.`, turned: 'steal', story: 'two-player-draft-2016' },
  ],
  2017: [
    { player: "Markelle Fultz", billed: 'consensus', expected: `The clear-cut best prospect; graders gave Philadelphia an A for trading up for "the guard of their dreams."`, happened: `Ranks 22nd in the class.`, turned: 'bust', story: 'sixers-trade-up-for-fultz-2017' },
    { player: "Lonzo Ball", billed: 'favored', expected: `62% of GMs picked him for Rookie of the Year.`, happened: `Ben Simmons won it.`, turned: 'fell-short', story: 'gm-survey-2017-roy' },
    { player: "Jayson Tatum", billed: 'favored', expected: `Boston settled for him at three and got a B for the trade-down.`, happened: `The second-most win shares in the class.`, turned: 'steal', story: 'sixers-trade-up-for-fultz-2017' },
    { player: "De'Aaron Fox", billed: 'favored', expected: `Taken fifth by Sacramento.`, happened: `Became the Kings' cornerstone.`, turned: 'lived-up', story: 'kings-draft-fox-and-bagley' },
    { player: "Lauri Markkanen", billed: 'favored', expected: `The No. 7 pick Chicago got in the Jimmy Butler trade.`, happened: `Chicago went 27-55 and 22-60 the next two seasons.`, turned: 'lived-up', story: 'bulls-trade-butler-for-lavine' },
    { player: "Donovan Mitchell", billed: 'modest', expected: `Utah traded up for him as a defense-first guard.`, happened: `Averaged 20.5 as a rookie and finished second for Rookie of the Year.`, turned: 'steal', story: 'jazz-draft-donovan-mitchell' },
    { player: "Bam Adebayo", billed: 'modest', expected: `Taken 14th after cursing out the Heat's brass in a workout.`, happened: `His switching became a big part of Miami's defense.`, turned: 'steal', story: 'heat-draft-bam' },
  ],
  2018: [
    { player: "Deandre Ayton", billed: 'consensus', expected: `Rated the top prospect since October; Phoenix got an A for the easiest choice.`, happened: `Sixth in the class in career win shares.`, turned: 'fell-short', story: 'bagley-over-doncic-2018' },
    { player: "Marvin Bagley III", billed: 'favored', expected: `Sacramento's "relatively safe" pick at No. 2, with a warning the Kings might rue it.`, happened: `Injuries held him back; he ranks 22nd in the class.`, turned: 'bust', story: 'bagley-over-doncic-2018' },
    { player: "Luka Dončić", billed: 'doubted', expected: `Many doubted him because he hadn't played college ball; even Dirk wondered if he was quick enough.`, happened: `Rookie of the Year, and the doubts disappeared almost immediately.`, turned: 'steal', story: 'mavs-trade-for-luka' },
    { player: "Jaren Jackson Jr.", billed: 'favored', expected: `Many thought he might be a top-three player long-term.`, happened: `Went fourth.`, turned: 'lived-up', story: 'bagley-over-doncic-2018' },
    { player: "Shai Gilgeous-Alexander", billed: 'modest', expected: `Taken 11th.`, happened: `The class leader, and later an MVP.`, turned: 'steal', story: 'bagley-over-doncic-2018' },
  ],
  2019: [
    { player: "Zion Williamson", billed: 'consensus', expected: `The sure thing, and 70% of GMs picked him for Rookie of the Year.`, happened: `Injuries took over; he played 214 of 472 possible games in six seasons.`, turned: 'fell-short', story: 'pelicans-draft-zion' },
    { player: "Ja Morant", billed: 'consensus', expected: `Expected second, and he went second.`, happened: `Rookie of the Year with 99 of 100 first-place votes.`, turned: 'lived-up', story: 'grizzlies-draft-ja-morant' },
    { player: "RJ Barrett", billed: 'consensus', expected: `Expected third, and he went third.`, happened: `Cameron Johnson, taken 11th, has more career win shares.`, turned: 'fell-short', story: 'draft-curveballs-2019' },
    { player: "Cameron Johnson", billed: 'doubted', expected: `The first big curveball of the night at No. 11.`, happened: `Fifth in the class in win shares, ahead of Morant and Barrett.`, turned: 'steal', story: 'draft-curveballs-2019' },
  ],
  2020: [
    { player: "Anthony Edwards", billed: 'doubted', expected: `Minnesota shopped the pick, and his commitment was questioned; people said the Wolves had another dud. Only 7% of GMs picked him for Rookie of the Year.`, happened: `Second for Rookie of the Year and soon drawing Jordan comparisons.`, turned: 'steal', story: 'wolves-draft-anthony-edwards' },
    { player: "LaMelo Ball", billed: 'favored', expected: `The GMs' Rookie of the Year pick at 39%.`, happened: `Won it.`, turned: 'lived-up', story: 'gm-survey-2020-roy' },
  ],
  2021: [
    { player: "Cade Cunningham", billed: 'consensus', expected: `Detroit took him first, as expected.`, happened: `Third for Rookie of the Year.`, turned: 'lived-up', story: 'cade-first-mobley-barnes-2021' },
    { player: "Jalen Green", billed: 'favored', expected: `The GMs' Rookie of the Year pick at 47%.`, happened: `Finished fourth.`, turned: 'fell-short', story: 'gm-survey-2021-roy' },
    { player: "Jalen Suggs", billed: 'slid', expected: `Seen as a likely top-four pick, he fell to fifth.`, happened: `Played his role in Orlando's young core.`, turned: 'lived-up', story: 'cade-first-mobley-barnes-2021' },
    { player: "Scottie Barnes", billed: 'modest', expected: `Toronto took him fourth.`, happened: `Won Rookie of the Year narrowly over Evan Mobley.`, turned: 'steal', story: 'cade-first-mobley-barnes-2021' },
  ],
  2022: [
    { player: "Jabari Smith Jr.", billed: 'slid', expected: `The long-expected No. 1 pick.`, happened: `Fell to Houston at No. 3 when Orlando switched to Banchero.`, turned: 'fell-short', story: 'magic-switch-to-banchero-2022' },
    { player: "Paolo Banchero", billed: 'favored', expected: `Became the Magic's frontrunner only as the pick neared; then 79% of GMs picked him for Rookie of the Year.`, happened: `Won it with 98 of 100 first-place votes.`, turned: 'lived-up', story: 'magic-draft-paolo-banchero' },
    { player: "Jalen Williams", billed: 'modest', expected: `Taken 12th.`, happened: `Second for Rookie of the Year and an All-NBA pick by 2025.`, turned: 'steal', story: 'magic-switch-to-banchero-2022' },
  ],
  2023: [
    { player: "Victor Wembanyama", billed: 'consensus', expected: `A "unicorn" who could one day break basketball; 90% of GMs said he'd be the class's best player in five years.`, happened: `Unanimous Rookie of the Year.`, turned: 'lived-up', story: 'spurs-win-wembanyama-lottery' },
    { player: "Brandon Miller", billed: 'favored', expected: `Charlotte took him at No. 2 as a better fit and shooter, to a mixed reaction from fans.`, happened: `Third for Rookie of the Year.`, turned: 'lived-up', story: 'hornets-take-miller-over-scoot-2023' },
    { player: "Scoot Henderson", billed: 'slid', expected: `Debated for weeks as Charlotte's pick at No. 2; went third.`, happened: `Ranks 40th in the class.`, turned: 'bust', story: 'hornets-take-miller-over-scoot-2023' },
    { player: "Amen Thompson", billed: 'modest', expected: `Taken fourth.`, happened: `The class leader in win shares.`, turned: 'steal', story: 'hornets-take-miller-over-scoot-2023' },
  ],
  2024: [
    { player: "Alex Sarr", billed: 'favored', expected: `Washington took him second for his defensive versatility.`, happened: `Washington went 18-64 the next season, with no timeline for contending.`, turned: 'too-soon', story: 'wizards-draft-alex-sarr' },
    { player: "Reed Sheppard", billed: 'favored', expected: `Half the GMs picked him for Rookie of the Year.`, happened: `Wasn't in the top five.`, turned: 'fell-short', story: 'gm-survey-2024-roy' },
    { player: "Stephon Castle", billed: 'modest', expected: `Only 13% of GMs picked him; he was called a defensive menace.`, happened: `Won Rookie of the Year with 92 of 100 first-place votes.`, turned: 'steal', story: 'spurs-castle-paul-play-in-push-2025' },
  ],
  2025: [
    { player: "Cooper Flagg", billed: 'consensus', expected: `97% of GMs picked him for Rookie of the Year.`, happened: `Won it, but barely, 56 first-place votes to Kon Knueppel's 44.`, turned: 'lived-up', story: 'gm-survey-2025-roy' },
    { player: "Kon Knueppel", billed: 'modest', expected: `Got no GM votes for Rookie of the Year.`, happened: `Nearly won it.`, turned: 'steal', story: 'gm-survey-2025-roy' },
    { player: "Ace Bailey", billed: 'slid', expected: `Projected as a top-three talent before draft-night dynamics pushed him to fifth.`, happened: `His first season is still young.`, turned: 'too-soon', story: 'jazz-tank-for-ace-bailey' },
  ],
  2026: [
    { player: "AJ Dybantsa", billed: 'favored', expected: `Washington's No. 1 pick, joining Trae Young and Anthony Davis, so he wouldn't have to be rushed into a big role on a bad team.`, happened: `The season is still being played.`, turned: 'too-soon', story: 'wizards-2027-preseason-outlook' },
  ],
};
