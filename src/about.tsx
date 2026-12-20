import { PageHead, Section } from './components';
import { href } from './lib/router';
import { allSources, allStories } from './lib/db';
import { coverage, SOURCE_LEVELS, type SourceLevel } from './lib/sourcing';
import { site } from './site';

/*
 * What the site is and how its narratives are sourced. Search engines and AI
 * assistants read this page to understand the site; every number here is
 * computed from the data, so it stays true as sources are added.
 */

const LEVEL_ORDER: SourceLevel[] = ['period', 'retrospective', 'reference', 'ai', 'none'];

export function AboutPage() {
  const c = coverage(allStories);
  const pct = (n: number) => `${Math.round((100 * n) / c.stories)}%`;
  return (
    <>
      <PageHead eyebrow="About" title={`About ${site.name}`}>
        <p className="lede">{site.name} is a calendar of NBA history told the way it looked at the time: who was favored, who was doubted, and what people were saying, set against what actually happened.</p>
      </PageHead>

      <Section title="What the site does">
        <p className="section-lede">
          Most NBA history is written backward, from the result. This site starts with the consensus before the result was known: the preseason title favorites, the MVP debates,
          how a draft pick was billed on draft night, the grades a trade got the week it happened. Then it shows what happened and how far apart the two were.
          It covers every season from 1946-47 to today, with {allStories.length} narratives, season pages, every draft, team and player pages that run year by year,
          and trades graded then and now.
        </p>
      </Section>

      <Section title="Where the facts come from">
        <p className="section-lede">
          Scores, records, seeds, playoff series, award votes, draft picks and stats come from <a href="https://www.basketball-reference.com/">Basketball Reference</a> and are checked there.
          When a source disagrees with Basketball Reference on a fact, the site uses Basketball Reference.
        </p>
      </Section>

      <Section title="Where the narratives come from">
        <p className="section-lede">
          Each narrative lists its sources at the bottom of its page. The strongest backing is reporting from the time (newspapers, wire stories, magazines and preseason surveys written
          the year it happened), because the site is about what people expected before they knew. Every narrative is graded by its best source:
        </p>
        <table className="stats" style={{ maxWidth: 560, marginTop: 10 }}>
          <thead><tr><th>Best source</th><th className="num">Narratives</th><th className="num">Share</th></tr></thead>
          <tbody>
            {LEVEL_ORDER.map((l) => (
              <tr key={l}><td>{SOURCE_LEVELS[l]}</td><td className="num">{c.byLevel[l]}</td><td className="num">{pct(c.byLevel[l])}</td></tr>
            ))}
          </tbody>
          <tfoot><tr><th>All</th><td className="num">{c.stories}</td><td className="num">100%</td></tr></tfoot>
        </table>
        <p className="section-lede" style={{ marginTop: 10 }}>
          Narratives backed only by AI-written sources or by no source are being replaced with reporting from the time, and those with no source are marked as drafts.
          The {allSources.length} sources so far are listed on the <a href={href.sources}>Sources</a> page.
        </p>
      </Section>

      <Section title="Expected vs. what happened">
        <p className="section-lede">
          Narratives that state an expectation get a one-line <a href={href.notions}>preconceived notion</a>: what was expected at the time, what happened, and a verdict (held, busted, mixed or still open).
          The expectation is always a prediction someone made then, never a fact stated after the fact.
        </p>
      </Section>

      <Section title="Corrections and suggestions">
        <p className="section-lede">
          Spot a wrong fact or know a story from the time that belongs here? Suggest it in the <a href={href.forumTab('suggestions')}>forum</a>.
          {' '}{site.name} is an independent fan project and is not affiliated with the NBA, its teams or Basketball Reference.
        </p>
      </Section>
    </>
  );
}
