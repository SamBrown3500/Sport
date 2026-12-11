import { AnswerBox, Crumbs, Empty, PageHead, Section } from './components';
import { answerFor } from './lib/answers';
import { NotionsTable } from './byYear';
import { MovesTable } from './moves';
import { NotFound } from './pages';
import { allMoves, biggestSwing } from './lib/moves';
import { GUIDES, biggestUpsets, bustedNotions, draftNotions, finalsRows, getGuide, mvpRows, type GuideId } from './lib/guides';
import { href, linkTo } from './lib/router';
import { searchAnswers } from './data/searchAnswers';
import { isGuide } from './lib/guideList';
import { finalsBlock, finalsCallRecord, type CallTeam } from './lib/finalsCalls';
import { seasonLabel } from './lib/seasons';

/* Question pages built for common searches; see src/lib/guides.ts. */

const share = (v: number | null) => (v === null ? '—' : v.toFixed(3).replace(/^0/, ''));
const pct = (v: number) => v.toFixed(3).replace(/^0/, '');

function CallCell({ t, proxy }: { t?: CallTeam; proxy?: boolean }) {
  if (!t) return <span className="note">No pick on record yet</span>;
  return (
    <>
      <strong>{t.team}</strong> <span className={`nv nv-${t.verdict}`}>{t.verdict === 'held' ? 'Held' : t.verdict === 'busted' ? 'Busted' : 'Open'}</span>
      <br /><span className="note">{proxy ? `No pick on record; better record (${t.picks[0].detail.replace(/^Better record, /, '')})` : t.picks.map((p) => p.detail).join('; ')}</span>
    </>
  );
}

function FinalsFavorites() {
  const rows = finalsRows();
  const rec = finalsCallRecord();
  return (
    <>
      <p className="note">The preseason pick won the title {rec.preHeld} times in {rec.pre} seasons with a pick on record. The team favored right before the Finals won {rec.finHeld} of {rec.fin}.</p>
      <div className="table-wrap">
        <table className="stats notions">
          <thead>
            <tr><th scope="col">Season</th><th scope="col">Expected before the season</th><th scope="col">Expected before the Finals</th><th scope="col">What happened</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const b = finalsBlock(r.season);
              return (
                <tr key={r.season}>
                  <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
                  <td className="wrap">{b?.preseason.length ? b.preseason.map((t) => <div key={t.team}><CallCell t={t} /></div>) : b?.preseasonNote ? <span className="note">{b.preseasonNote.text}</span> : <CallCell />}</td>
                  <td className="wrap"><CallCell t={b?.beforeFinals} proxy={b?.proxy} /></td>
                  <td className="wrap"><strong>{r.winner}</strong> beat {r.loser}, {r.result}{r.notion ? <> · <a href={href.story(r.notion.story.id)}>Read the narrative</a></> : null}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function MvpDebates() {
  const rows = mvpRows();
  return (
    <div className="table-wrap">
      <table className="stats">
        <thead>
          <tr><th scope="col">Season</th><th scope="col">MVP</th><th scope="col" className="num">Share</th><th scope="col">Runner-up</th><th scope="col" className="num">Share</th><th scope="col">The debate</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.season}>
              <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
              <td><strong>{r.winner[1]}</strong> <span className="note">{r.winner[2]}</span></td>
              <td className="num">{share(r.winner[4])}</td>
              <td>{r.runnerUp ? <>{r.runnerUp[1]} <span className="note">{r.runnerUp[2]}</span></> : '—'}</td>
              <td className="num">{r.runnerUp ? share(r.runnerUp[4]) : '—'}</td>
              <td className="wrap">{r.story ? <a href={href.story(r.story.id)}>{r.story.title}</a> : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlayoffUpsets() {
  const rows = biggestUpsets();
  if (!rows.length) return <Empty>No upsets on file.</Empty>;
  return (
    <div className="table-wrap">
      <table className="stats">
        <thead>
          <tr><th scope="col">Season</th><th scope="col">Round</th><th scope="col">Winner</th><th scope="col" className="num">W-L</th><th scope="col">Beat</th><th scope="col" className="num">W-L</th><th scope="col" className="num">Series</th><th scope="col" className="num">Pct gap</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
              <td>{r.series[0]}</td>
              <td><strong>{r.winner.team}</strong></td>
              <td className="num">{r.winner.wins}-{r.winner.losses}</td>
              <td>{r.loser.team}</td>
              <td className="num">{r.loser.wins}-{r.loser.losses}</td>
              <td className="num">{r.series[3]}</td>
              <td className="num">{pct(r.gap)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Body({ id }: { id: GuideId }) {
  switch (id) {
    case 'nba-finals-favorites-every-year':
      return (
        <Section title="Every Finals, newest first">
          <FinalsFavorites />
        </Section>
      );
    case 'nba-mvp-debates':
      return (
        <Section title="Every MVP vote, newest first">
          <MvpDebates />
        </Section>
      );
    case 'nba-draft-busts-and-steals':
      return (
        <Section title="Draft night against how it turned out">
          <NotionsTable list={draftNotions()} />
        </Section>
      );
    case 'nba-playoff-upsets':
      return (
        <Section title="The 50 biggest gaps in regular-season record">
          <p className="note">Series won by the team with the worse regular-season record, ranked by how far apart the two teams' winning percentages were. Records and results from Basketball Reference.</p>
          <PlayoffUpsets />
          <p><a className="more" href={href.category('surprises')}>Every surprise season →</a></p>
        </Section>
      );
    case 'wrong-nba-predictions':
      return (
        <Section title="Expectations that busted, newest first">
          <NotionsTable list={bustedNotions()} />
        </Section>
      );
    case 'nba-trades-graded-then-and-now':
      return (
        <Section title="Biggest gap between the grade then and now first">
          <MovesTable list={[...allMoves].sort((a, b) => biggestSwing(b) - biggestSwing(a))} />
        </Section>
      );
  }
}

export function GuidePage({ id }: { id: string }) {
  const guide = getGuide(id);
  if (!guide) return <NotFound what="page" />;
  return (
    <>
      <Crumbs items={[['Calendar', href.home], ['Questions', href.guides], [guide.question]]} />
      <PageHead eyebrow="NBA question" title={guide.question}>
        <p className="lede">{guide.description}</p>
      </PageHead>
      <AnswerBox answer={answerFor({ page: 'guide', id: guide.id })} />
      <Body id={guide.id} />
      <GuideLinks current={guide.id} />
    </>
  );
}

/** Links to the other question pages. */
export function GuideLinks({ current }: { current?: GuideId }) {
  return (
    <Section title={current ? 'More questions' : 'Questions'}>
      <ul className="guide-links">
        {GUIDES.filter((g) => g.id !== current).map((g) => (
          <li key={g.id}><a href={href.guide(g.id)}>{g.question}</a></li>
        ))}
      </ul>
    </Section>
  );
}

export function GuidesPage() {
  return (
    <>
      <Crumbs items={[['Calendar', href.home], ['Questions']]} />
      <PageHead eyebrow="NBA questions" title="NBA history questions, answered as it looked at the time">
        <p className="lede">Who was favored, who won, and why: lists built from every season, narrative and trade on the site.</p>
      </PageHead>
      <GuideLinks />
      <Section title="Quick answers" count={QUICK.length}>
        <ul className="quick-answers">
          {QUICK.map(([key, a]) => <li key={key}><a href={linkTo(key)}>{a.question}</a></li>)}
        </ul>
        <p className="note"><a href={href.drafts}>Every NBA draft</a>: who went first, and how each class turned out.</p>
      </Section>
    </>
  );
}

/** Every hand-written answer, so each one is a click from this page. */
const QUICK = Object.entries(searchAnswers).filter(([key]) => !isGuide(key));
