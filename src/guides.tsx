import { AnswerBox, Crumbs, Empty, PageHead, Section } from './components';
import { answerFor } from './lib/answers';
import { NotionsTable } from './byYear';
import { MovesTable } from './moves';
import { NotFound } from './pages';
import { allMoves, biggestSwing } from './lib/moves';
import {
  GUIDES, biggestUpsets, bustedNotions, draftNotions, failedFavoriteRows, finalsRows, getGuide, mvpFavoriteRecord, mvpFavoriteRows,
  mvpRows, numberOneRecord, numberOneRows, titleMissRows, draftOutcomeRows, type GuideId,
  bestRecordRecord, bestRecordRows, finalsUpsetRows, turnRows, type TurnRow,
} from './lib/guides';
import { teamName } from './lib/answers';
import { OUTCOME } from './lib/draftList';
import { VERDICTS as DRAFT_BILLED } from './data/draftTakes';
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
                  <td className="wrap" data-label="Expected before the season">{b?.preseason.length ? b.preseason.map((t) => <div key={t.team}><CallCell t={t} /></div>) : b?.preseasonNote ? <span className="note">{b.preseasonNote.text}</span> : <CallCell />}</td>
                  <td className="wrap" data-label="Expected before the Finals"><CallCell t={b?.beforeFinals} proxy={b?.proxy} /></td>
                  <td className="wrap" data-label="What happened"><strong>{r.winner}</strong> beat {r.loser}, {r.result}{r.notion ? <> · <a href={href.story(r.notion.story.id)}>Read the narrative</a></> : null}</td>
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

const Verdict = ({ v }: { v: 'held' | 'busted' }) => <span className={`nv nv-${v}`}>{v === 'held' ? 'Held' : 'Busted'}</span>;

function MvpFavorites() {
  const rows = mvpFavoriteRows();
  const rec = mvpFavoriteRecord();
  return (
    <>
      <p className="note">The player billed as the favorite at the time won MVP in {rec.held} of {rec.seasons} seasons with a favorite on record. Votes and finishes from Basketball Reference.</p>
      <div className="table-wrap">
        <table className="stats notions">
          <thead>
            <tr><th scope="col">Season</th><th scope="col">Favored at the time</th><th scope="col">Who won, and why</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.season}>
                <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
                <td className="wrap" data-label="Favored at the time">
                  {r.favorites.length
                    ? r.favorites.map((f) => (
                      <div key={f.player}>
                        <strong>{f.playerId ? <a href={href.player(f.playerId)}>{f.player}</a> : f.player}</strong> <Verdict v={f.winner ? 'held' : 'busted'} />
                        <br /><span className="note">{f.why}{f.winner ? '' : ` ${f.ended}.`}</span>
                      </div>
                    ))
                    : <span className="note">No favorite on record yet</span>}
                </td>
                <td className="wrap" data-label="Who won, and why">
                  <strong>{r.winnerNote?.playerId ? <a href={href.player(r.winnerNote.playerId)}>{r.winner[1]}</a> : r.winner[1]}</strong> <span className="note">{r.winner[2]}</span>
                  {r.winnerNote?.turn && <><br /><span className="note">{r.winnerNote.turn}</span></>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function NumberOnePicks() {
  const rows = numberOneRows();
  const rec = numberOneRecord();
  return (
    <>
      <p className="note">Of the {rec.drafts} No. 1 picks whose classes have played at least four seasons, {rec.best} ended up with the best career in their draft by win shares. Picks and careers from Basketball Reference.</p>
      <div className="table-wrap">
        <table className="stats notions">
          <thead>
            <tr><th scope="col">Draft</th><th scope="col">No. 1 pick</th><th scope="col">Expected on draft night</th><th scope="col">How it turned out</th><th scope="col">Best career in the class</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.year}>
                <td><a href={href.draft(r.year)}>{r.year}</a></td>
                <td className="wrap" data-label="No. 1 pick"><strong>{r.pick[2]}</strong><br /><span className="note">{teamName(r.pick[1], r.year)}</span></td>
                <td className="wrap" data-label="Expected on draft night">{r.note ? r.note.expected : <span className="note">No draft-night take on record yet</span>}</td>
                <td className="wrap" data-label="How it turned out">
                  {r.note && <><span className={`billed turned-${r.note.turned}`}>{OUTCOME[r.note.turned]}</span> {r.note.happened}<br /></>}
                  <span className="note">{r.note?.career ?? (r.pick[4] ? `${r.pick[4]} seasons, ${(r.pick[5] ?? 0).toFixed(1)} career win shares` : 'Never played in the NBA')}</span>
                </td>
                <td className="wrap" data-label="Best career in the class">{r.best ? (r.best[2] === r.pick[2] ? <strong>The No. 1 pick</strong> : <>{r.best[2]} <span className="note">({r.best[0] ? `No. ${r.best[0]}` : 'later round'})</span></>) : <span className="note">Too soon to tell</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ChampionsNobodyExpected() {
  const rows = titleMissRows();
  const rec = finalsCallRecord();
  return (
    <>
      <p className="note">In {rows.length} of the {rec.pre} seasons with a preseason pick on record, someone else won the title. Seasons with no pick on record are left out; see <a href={href.guide('nba-finals-favorites-every-year')}>every Finals favorite</a> for all of them.</p>
      <div className="table-wrap">
        <table className="stats notions">
          <thead>
            <tr><th scope="col">Season</th><th scope="col">Expected before the season</th><th scope="col">Who won instead</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.season}>
                <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
                <td className="wrap" data-label="Expected before the season">
                  {r.picks.map((t) => (
                    <div key={t.team}>
                      <strong>{t.teamId ? <a href={href.team(t.teamId)}>{t.team}</a> : t.team}</strong> <Verdict v="busted" />
                      <br /><span className="note">{t.picks.map((p) => p.detail).join('; ')}.{t.ended ? ` ${t.ended}.` : ''}</span>
                    </div>
                  ))}
                </td>
                <td className="wrap" data-label="Who won instead">
                  <strong>{r.champion}</strong> beat the {r.loser}, {r.result}
                  {r.beforeFinals && <><br /><span className="note">{r.beforeFinals.verdict === 'held' ? 'Favored by the time the Finals started' : `Still the underdog in the Finals, where the ${r.beforeFinals.team} were favored`}.</span></>}
                  {r.notion && <><br /><a href={href.story(r.notion.story.id)}>Read the narrative</a></>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function FailedFavorites() {
  const rows = failedFavoriteRows();
  return (
    <div className="table-wrap">
      <table className="stats notions">
        <thead>
          <tr><th scope="col">Season</th><th scope="col">The pick, and why</th><th scope="col">How it ended</th><th scope="col">Champion</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.season}-${r.team.team}`}>
              <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
              <td className="wrap" data-label="The pick, and why">
                <strong>{r.team.teamId ? <a href={href.team(r.team.teamId)}>{r.team.team}</a> : r.team.team}</strong>
                <br /><span className="note">{r.team.picks.map((p) => p.detail).join('; ')}</span>
                {r.team.picks.find((p) => p.story) && <> · <a href={href.story(r.team.picks.find((p) => p.story)!.story!)}>The story</a></>}
              </td>
              <td className="wrap" data-label="How it ended">{r.team.ended ?? '—'}</td>
              <td data-label="Champion">{r.champion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DraftOutcomes({ turned }: { turned: 'bust' | 'steal' }) {
  const rows = draftOutcomeRows(turned);
  return (
    <div className="table-wrap">
      <table className="stats notions">
        <thead>
          <tr>
            <th scope="col">Draft</th><th scope="col">Player</th><th scope="col">Expected on draft night</th><th scope="col">What happened</th>
            {turned === 'bust' && <th scope="col">Best career in the class</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.year}-${r.note.player}`}>
              <td><a href={href.draft(r.year)}>{r.year}</a></td>
              <td className="wrap" data-label="Player"><strong>{r.note.player}</strong>{r.note.went && <><br /><span className="note">{r.note.went}</span></>}</td>
              <td className="wrap" data-label="Expected on draft night">
                <span className={`billed draft-${r.note.billed}`}>{DRAFT_BILLED[r.note.billed]}</span> {r.note.expected}
              </td>
              <td className="wrap" data-label="What happened">
                {r.note.happened}
                {r.note.career && <><br /><span className="note">{r.note.career}</span></>}
                {r.note.story && <><br /><a href={href.story(r.note.story)}>Read the narrative</a></>}
              </td>
              {turned === 'bust' && <td className="wrap" data-label="Best career in the class">{r.best ? <>{r.best[2]} <span className="note">({r.best[0] ? `No. ${r.best[0]}` : 'later round'})</span></> : <span className="note">—</span>}</td>}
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
    case 'nba-mvp-favorites-every-year':
      return (
        <Section title="Every MVP race, newest first">
          <MvpFavorites />
          <p><a className="more" href={href.guide('nba-mvp-debates')}>Why each MVP beat the runner-up →</a></p>
        </Section>
      );
    case 'number-one-nba-draft-picks-every-year':
      return (
        <Section title="Every first overall pick, newest first">
          <NumberOnePicks />
          <p><a className="more" href={href.drafts}>Every NBA draft →</a></p>
        </Section>
      );
    case 'nba-champions-nobody-expected':
      return (
        <Section title="Titles the preseason pick didn't win, newest first">
          <ChampionsNobodyExpected />
        </Section>
      );
    case 'nba-draft-busts-by-year':
      return (
        <Section title="Every bust on file, newest draft first">
          <p className="note">Picks the draft narratives call busts: how each was billed on draft night against how his career went. Draft slots and career win shares from Basketball Reference.</p>
          <DraftOutcomes turned="bust" />
          <p><a className="more" href={href.guide('nba-draft-steals-by-year')}>The steals, year by year →</a></p>
        </Section>
      );
    case 'nba-draft-steals-by-year':
      return (
        <Section title="Every steal on file, newest draft first">
          <p className="note">Picks the draft narratives call steals: how little was expected on draft night against the career that followed. Draft slots and career win shares from Basketball Reference.</p>
          <DraftOutcomes turned="steal" />
          <p><a className="more" href={href.guide('nba-draft-busts-by-year')}>The busts, year by year →</a></p>
        </Section>
      );
    case 'nba-best-record-no-championship':
      return (
        <Section title="Every season, newest first">
          <BestRecord />
          <p><a className="more" href={href.guide('nba-finals-favorites-every-year')}>Who was favored to win every Finals →</a></p>
        </Section>
      );
    case 'biggest-nba-finals-upsets':
      return (
        <Section title="Finals won by the worse team, biggest gap first">
          <p className="note">Ranked by how far apart the two teams' regular-season winning percentages were. Records and results from Basketball Reference; preseason picks from title odds, the GM poll and period previews.</p>
          <FinalsUpsets />
          <p><a className="more" href={href.guide('nba-playoff-upsets')}>Upsets in every round →</a></p>
        </Section>
      );
    case 'biggest-nba-turnarounds':
      return (
        <Section title="Biggest jumps in wins from one season to the next">
          <p className="note">Wins are scaled to the season's schedule so short seasons compare fairly. Teams that moved or changed names between the two seasons are left out. Records from Basketball Reference.</p>
          <Turns direction="up" />
          <p><a className="more" href={href.guide('biggest-nba-collapses')}>The biggest collapses →</a></p>
        </Section>
      );
    case 'biggest-nba-collapses':
      return (
        <Section title="Biggest drops in wins from one season to the next">
          <p className="note">Wins are scaled to the season's schedule so short seasons compare fairly. Teams that moved or changed names between the two seasons are left out. Records from Basketball Reference.</p>
          <Turns direction="down" />
          <p><a className="more" href={href.guide('biggest-nba-turnarounds')}>The biggest turnarounds →</a></p>
        </Section>
      );
    case 'nba-title-favorites-who-failed':
      return (
        <Section title="Preseason title picks that missed, newest first">
          <p className="note">Picks come from title odds, the preseason GM poll and period previews; each links to its story where there is one. How each season ended is from Basketball Reference.</p>
          <FailedFavorites />
        </Section>
      );
  }
}

function BestRecord() {
  const rows = bestRecordRows();
  const rec = bestRecordRecord();
  return (
    <>
      <p className="note">The best regular-season record won the title in {rec.won} of {rec.seasons} seasons. Records and results from Basketball Reference.</p>
      <div className="table-wrap">
        <table className="stats notions">
          <thead>
            <tr><th scope="col">Season</th><th scope="col">Best record</th><th scope="col">How they went out</th><th scope="col">Champion</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.season}>
                <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
                <td className="wrap" data-label="Best record">{r.teams.map((t) => <div key={t.team}><strong>{t.team}</strong> {t.wins}-{t.losses} <Verdict v={t.won ? 'held' : 'busted'} /></div>)}</td>
                <td className="wrap" data-label="How they went out">{r.teams.map((t) => <div key={t.team}>{t.ended ?? '—'}</div>)}</td>
                <td className="wrap" data-label="Champion">
                  {r.teams.some((t) => t.won) ? <span className="note">Same team</span> : <><strong>{r.champion}</strong>{r.champRecord ? ` ${r.champRecord.wins}-${r.champRecord.losses}` : ''}</>}
                  {r.notion ? <> · <a href={href.story(r.notion.story.id)}>Read the narrative</a></> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function FinalsUpsets() {
  const rows = finalsUpsetRows();
  return (
    <div className="table-wrap">
      <table className="stats notions">
        <thead>
          <tr><th scope="col">Season</th><th scope="col">Champion</th><th scope="col">Beat</th><th scope="col">Picked before the season</th><th scope="col">The narrative</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.season}>
              <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
              <td className="wrap" data-label="Champion"><strong>{r.winner.team}</strong> {r.winner.wins}-{r.winner.losses}<br /><span className="note">Won {r.series[3]}</span></td>
              <td className="wrap" data-label="Beat">{r.loser.team} {r.loser.wins}-{r.loser.losses}</td>
              <td className="wrap" data-label="Picked before the season">{r.preseason.length ? r.preseason.map((t) => <div key={t.team}><CallCell t={t} /></div>) : <span className="note">No pick on record yet</span>}</td>
              <td className="wrap" data-label="The narrative">{r.notion ? <>{r.notion.expected} {r.notion.happened} <a href={href.story(r.notion.story.id)}>Read it</a></> : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Turns({ direction }: { direction: 'up' | 'down' }) {
  const rows = turnRows(direction);
  const story = (r: TurnRow) => r.surprise
    ? <>{r.surprise.expected ? <>{r.surprise.expected} </> : null}{r.surprise.happened}{r.surprise.story ? <> <a href={href.story(r.surprise.story)}>Read it</a></> : null}</>
    : r.notion ? <>{r.notion.expected} {r.notion.happened} <a href={href.story(r.notion.story.id)}>Read it</a></> : '—';
  return (
    <div className="table-wrap">
      <table className="stats notions">
        <thead>
          <tr><th scope="col">Season</th><th scope="col">Team</th><th scope="col" className="num">Year before</th><th scope="col" className="num">That year</th><th scope="col" className="num">Wins</th><th scope="col">How it ended</th><th scope="col">Expected vs. what happened</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.season}-${r.now.team}`}>
              <td><a href={href.season(r.season)}>{seasonLabel(r.season)}</a></td>
              <td data-label="Team"><strong>{r.now.team}</strong></td>
              <td className="num" data-label="Year before">{r.before.wins}-{r.before.losses}</td>
              <td className="num" data-label="That year">{r.now.wins}-{r.now.losses}</td>
              <td className="num" data-label="Wins">{r.change > 0 ? `+${r.change}` : r.change}</td>
              <td className="wrap" data-label="How it ended">{r.ended ?? '—'}</td>
              <td className="wrap" data-label="Expected vs. what happened">{story(r)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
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
