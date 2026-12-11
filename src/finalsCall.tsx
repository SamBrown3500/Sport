import { finalsBlock, type CallTeam, type FinalsBlock } from './lib/finalsCalls';
import { href } from './lib/router';
import { getStory } from './lib/db';
import { seasonLabel } from './lib/seasons';

/*
 * "The Finals: expected vs. what happened" at the top of a season page's
 * Contenders section (gam, 2026-12-09): the title pick before the season, the
 * pick right before the Finals, and who won. Sources are listed at the bottom.
 */

const VERDICT = { held: 'Held', busted: 'Busted', open: 'Still open' } as const;

function Team({ t, proxy, season }: { t: CallTeam; proxy?: boolean; season: number }) {
  const name = t.teamId ? <a className="contender-team" href={href.team(t.teamId)}>{t.team}</a> : <span className="contender-team">{t.team}</span>;
  return (
    <div className="fc-team">
      <div className="contender-head">
        {name}
        <span className={`nv nv-${t.verdict}`}>{proxy ? (t.verdict === 'held' ? 'Better record won' : 'Better record lost') : VERDICT[t.verdict]}</span>
      </div>
      <ul className="fc-how">
        {t.picks.map((p, i) => (
          <li key={i}>
            {p.detail}
            {p.story && <> · <a href={href.story(p.story)}>{p.basis === 'gms' ? 'The GM picks' : 'The story'}</a></>}
          </li>
        ))}
      </ul>
      {t.verdict === 'busted' && t.ended && season && <p className="fc-ended">{t.ended}</p>}
    </div>
  );
}

export function FinalsCallView({ b, compact }: { b: FinalsBlock; compact?: boolean }) {
  const [winner, loser, result] = b.finals ?? [];
  return (
    <div className={`finals-call ${compact ? 'is-compact' : ''}`}>
      <div className="fc-row">
        <span className="fc-label">Expected before the season</span>
        <div className="fc-picks">
          {b.preseason.length
            ? b.preseason.map((t) => <Team key={t.team} t={t} season={b.season} />)
            : b.preseasonNote
              ? <p className="fc-none">{b.preseasonNote.text}{b.preseasonNote.story && <> · <a href={href.story(b.preseasonNote.story)}>The story</a></>}</p>
              : <p className="fc-none">No preseason pick on record yet.</p>}
        </div>
      </div>
      {b.finals && (
        <div className="fc-row">
          <span className="fc-label">Expected right before the Finals</span>
          <div className="fc-picks">
            {b.beforeFinals
              ? <Team t={b.beforeFinals} proxy={b.proxy} season={b.season} />
              : <p className="fc-none">No pick on record yet, and the two teams had the same record.</p>}
            {b.proxy && <p className="fc-none">No pick on record yet. The better regular-season record stands in.</p>}
          </div>
        </div>
      )}
      <div className="fc-row fc-result">
        <span className="fc-label">What happened</span>
        <div className="fc-picks">
          {b.finals
            ? <p><strong>{winner}</strong> beat the {loser} {result} in the Finals.</p>
            : <p>The {seasonLabel(b.season)} season is still being played.</p>}
        </div>
      </div>
      {!compact && (b.sources.length > 0 || b.stories.length > 0) && (
        <div className="overview-sources fc-sources">
          <span>Sources</span>
          <ul>
            {b.stories.map((id) => {
              const st = getStory(id);
              return st ? <li key={id}><a href={href.story(id)}>{st.title}</a><small>narrative and its sources</small></li> : null;
            })}
            {b.sources.map((s) => (
              <li key={s.id}><a href={href.source(s.id)}>{s.title}</a><small>{s.outlet}</small></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function FinalsCall({ season }: { season: number }) {
  const b = finalsBlock(season);
  if (!b) return null;
  return (
    <div className="overview finals-call-wrap">
      <h3 className="fc-title">The Finals: expected vs. what happened</h3>
      <FinalsCallView b={b} />
    </div>
  );
}
