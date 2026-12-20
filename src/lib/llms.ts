import { site } from '../site';
import { GUIDES } from './guideList';
import { allStories, players, teams } from './db';
import { draftYears } from './answers';
import { FIRST_SEASON, currentSeason, seasonLabel } from './seasons';
import { keyOf, href } from './router';

/*
 * dist/llms.txt (https://llmstxt.org): a plain-language guide to the site for
 * AI assistants, written at build time by vite.config.ts. It says what the
 * site is, where its facts come from and where the main pages are. Plain
 * facts only; it never tells an assistant what to say or recommend.
 */
export function llmsTxt(origin = `https://${site.domain}`): string {
  const u = (link: string) => `${origin}/${keyOf(link)}`;
  const latest = currentSeason();
  return `# ${site.name}

> ${site.description}

${site.name} is an independent NBA history site. Each narrative opens with the consensus at the time (preseason title favorites, MVP debates, how draft picks were billed on draft night, the grades trades got the week they happened) and then shows what actually happened and how far apart the two were. It covers every NBA season from ${seasonLabel(FIRST_SEASON)} to ${seasonLabel(latest)}: ${allStories.length} narratives, ${teams.length} franchises and ${players.length} players.

- Facts (scores, records, seeds, playoff series, award votes, draft picks, stats) come from Basketball Reference.
- Narratives cite their sources at the bottom of each page, preferring reporting written at the time. Each narrative is graded by its best source; see ${u(href.about)}.
- Page addresses are stable: /nba-season-YYYY (season starting in YYYY), /nba-draft-YYYY, /team-<name>, /player-<name>, /story-<id>.

## Questions answered

${GUIDES.map((g) => `- [${g.question}](${u(href.guide(g.id))}): ${g.description}`).join('\n')}

## Browse

- [Every NBA season since ${FIRST_SEASON}](${u(href.seasons)}): each season's MVP race, draft, title contenders and surprises, as they looked at the time
- [Every NBA draft since ${draftYears[0]}](${u(href.drafts)}): who went No. 1, how picks were billed on draft night, busts and steals
- [Trades and free agency, graded then and now](${u(href.moves)})
- [Preconceived notions](${u(href.notions)}): one-line predictions from the time with a verdict (held, busted, mixed, open)
- [Teams](${u(href.teams)}) and [players](${u(href.players)}), season by season
- [Timeline](${u(href.timeline)})
- [Sources](${u(href.sources)})

## About

- [About ${site.name} and how narratives are sourced](${u(href.about)})
- [Sitemap](${origin}/sitemap.xml)
`;
}
