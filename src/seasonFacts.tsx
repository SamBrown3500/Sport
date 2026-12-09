import type { ReactNode } from 'react';
import type { Category } from './data/types';
import type { StandingRow, Vote } from './data/bbref';
import { bbLinks, bbSeason, swings, upsets, type Swing } from './lib/bbref';
import { seasonLabel } from './lib/seasons';
import { mvpCases } from './lib/mvp';
import { draftClasses } from './data/draftClasses';
import { draftTakes, VERDICTS } from './data/draftTakes';
import { href } from './lib/router';

/*
 * Box-score tables from Basketball Reference under each season-page section:
 * MVP voting, the draft's top picks and Rookie of the Year voting, standings and
 * playoff series, and upsets and swings for Surprises.
 */

const rec = (w: number, l: number) => `${w}-${l}`;
const pct = (w: number, l: number) => (w / (w + l || 1)).toFixed(3).replace(/^0/, '');
const share = (s: number | null) => (s === null ? '—' : s.toFixed(3).replace(/^0/, ''));

function Facts({ title, source, children }: { title: string; source: string; children: ReactNode }) {
  return (
    <div className="bbfacts">
      <div className="bbhead">
        <h3>{title}</h3>
        <a href={source} target="_blank" rel="noreferrer">Basketball Reference</a>
      </div>
      <div className="table-wrap">{children}</div>
    </div>
  );
}

/** A table hidden behind a show button (gam, 2026-12-09). */
function Hidden({ label, children }: { label: string; children: ReactNode }) {
  return <details className="morestories bbtoggle"><summary>{label}</summary>{children}</details>;
}

function VoteTable({ rows }: { rows: Vote[] }) {
  return (
    <table className="stats">
      <thead>
        <tr><th scope="col" className="num">Rk</th><th scope="col">Player</th><th scope="col">Tm</th><th scope="col" className="num">1st</th><th scope="col" className="num">Share</th></tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <td className="num">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td>
            <td className="num">{r[3] ?? '—'}</td><td className="num">{share(r[4])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Standings({ groups }: { groups: StandingRow[][] }) {
  return (
    <div className="bbgrid">
      {groups.map((g, gi) => (
        <div key={gi}><table className="stats">
          <thead><tr><th scope="col">Team</th><th scope="col" className="num">W-L</th><th scope="col" className="num">Pct</th></tr></thead>
          <tbody>
            {g.map((r, i) => (typeof r === 'string'
              ? <tr key={i} className="subhead"><th scope="colgroup" colSpan={3}>{r}</th></tr>
              : (
                <tr key={i}>
                  <td>{r[0]}{r[3] ? <span className="po" title="Made the playoffs">*</span> : null}</td>
                  <td className="num">{rec(r[1], r[2])}</td><td className="num">{pct(r[1], r[2])}</td>
                </tr>
              )))}
          </tbody>
        </table></div>
      ))}
    </div>
  );
}

function SwingTable({ rows, start }: { rows: Swing[]; start: number }) {
  return (
    <table className="stats">
      <thead>
        <tr><th scope="col">Team</th><th scope="col" className="num">{seasonLabel(start - 1)}</th><th scope="col" className="num">{seasonLabel(start)}</th><th scope="col" className="num">Change</th></tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr key={s.now.team}>
            <td>{s.now.team}</td>
            <td className="num">{rec(s.before.wins, s.before.losses)}</td>
            <td className="num">{rec(s.now.wins, s.now.losses)}</td>
            <td className="num"><strong>{s.change > 0 ? `+${s.change}` : s.change}</strong></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


const pct3 = (n?: number) => (n === undefined ? '—' : n.toFixed(3).replace(/^0/, ''));
const one = (n?: number) => (n === undefined ? '—' : n.toFixed(1));

/** The top three vote-getters: stat line and the case for each. */
function MvpCards({ season, source }: { season: number; source: string }) {
  const cases = mvpCases(season);
  if (!cases.length) return null;
  return (
    <div className="bbfacts">
      <div className="bbhead">
        <h3>Top 3 candidates</h3>
        <a href={source} target="_blank" rel="noreferrer">Basketball Reference</a>
      </div>
      <div className="mvpcards">
        {cases.map(({ candidate: c, points, result }) => (
          <article key={c.player} className={`mvpcard${c.rank === '1' ? ' is-winner' : ''}`}>
            <header>
              <span className="mvprank">{c.rank === '1' ? 'MVP' : `#${c.rank}`}</span>
              <h4>{c.player}</h4>
              <span className="note">{c.team}</span>
            </header>
            <table className="stats mvpline">
              <thead><tr><th className="num">G</th><th className="num">PTS</th><th className="num">TRB</th><th className="num">AST</th><th className="num">FG%</th><th className="num">WS</th></tr></thead>
              <tbody><tr>
                <td className="num">{c.g ?? '—'}</td><td className="num">{one(c.pts)}</td><td className="num">{one(c.trb)}</td>
                <td className="num">{one(c.ast)}</td><td className="num">{pct3(c.fg)}</td><td className="num">{one(c.ws)}</td>
              </tr></tbody>
            </table>
            <p className="mvpcase-label">The case</p>
            <ul className="mvpcase">{points.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <p className="mvpresult">{result}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/**
 * The draft: top 14 picks, the five best careers in the class, and any pick a
 * sourced narrative talks about. "At the time" comes only from those
 * narratives; "How it turned out" is the player's career seasons and win shares.
 */
function DraftTable({ season, source }: { season: number; source: string }) {
  const cls = draftClasses[season];
  if (!cls?.picks.length) return null;
  const takes = new Map((draftTakes[season] ?? []).map((t) => [plain(t[0]), t]));
  return (
    <Facts title={`${season} draft: at the time and how it turned out`} source={source}>
      <table className="stats drafttable">
        <thead>
          <tr>
            <th scope="col" className="num">Pk</th><th scope="col">Tm</th><th scope="col">Player</th><th scope="col">College</th>
            <th scope="col">At the time</th>
            <th scope="col" className="num">Yrs</th><th scope="col" className="num">WS</th>
          </tr>
        </thead>
        <tbody>
          {cls.picks.map((p) => {
            const take = takes.get(plain(p[2]));
            const late = p[0] === null || p[0] > 14;
            return (
              <tr key={`${p[0]}-${p[2]}`} className={late ? 'is-late' : ''}>
                <td className="num">{p[0] ?? '—'}</td><td>{p[1]}</td><td>{p[2]}</td><td>{p[3] || '—'}</td>
                <td className="take">
                  {take ? (
                    <a href={href.story(take[3])} title={take[2]} className={`verdict verdict-${take[1]}`}>{VERDICTS[take[1]]}</a>
                  ) : null}
                  {take ? <small>{take[2]}</small> : null}
                </td>
                <td className="num">{p[4] || '—'}</td>
                <td className="num">{p[5] ?? '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="note bbnote">
        Yrs and WS are career seasons and win shares through 2025-26.{' '}
        {takes.size ? '"At the time" comes from the sourced narratives above.' : 'No source yet on how these picks were seen at the time.'}
      </p>
    </Facts>
  );
}

export function SeasonFacts({ season, category }: { season: number; category: Category }) {
  const bb = bbSeason(season);
  if (!bb) return category === 'draft-drama' ? (draftClasses[season]?.picks.length ? <Hidden label="Show the draft order"><DraftTable season={season} source={bbLinks(season).draft} /></Hidden> : null) : null;
  const links = bbLinks(season);
  const done = !!bb.standings?.length;

  if (category === 'mvp-race') {
    if (!bb.mvp?.length) return done ? <p className="note bbnote">No MVP award until 1955-56.</p> : null;
    return (
      <>
        <MvpCards season={season} source={links.awards} />
        <Hidden label="Show the full MVP vote breakdown"><Facts title="MVP voting" source={links.awards}><VoteTable rows={bb.mvp} /></Facts></Hidden>
      </>
    );
  }

  if (category === 'draft-drama') {
    return (
      <>
        {draftClasses[season]?.picks.length ? <Hidden label="Show the draft order"><DraftTable season={season} source={links.draft} /></Hidden> : null}
        {bb.roy?.length ? <Hidden label="Show the Rookie of the Year voting"><Facts title="Rookie of the Year voting" source={links.awards}><VoteTable rows={bb.roy} /></Facts></Hidden> : null}
      </>
    );
  }

  if (!done) return null;

  if (category === 'contenders') {
    return (
      <>
        <Hidden label="Show the season standings"><Facts title="Standings" source={links.league}><Standings groups={bb.standings!} /></Facts></Hidden>
        {bb.playoffs?.length ? (
          <Hidden label="Show the playoff series"><Facts title="Playoff series" source={links.league}>
            <table className="stats">
              <thead><tr><th scope="col">Round</th><th scope="col">Winner</th><th scope="col">Loser</th><th scope="col" className="num">Series</th></tr></thead>
              <tbody>
                {bb.playoffs.map((s, i) => (
                  <tr key={i} className={s[0] === 'Finals' ? 'is-key' : ''}>
                    <td>{s[0]}</td><td>{s[1]}</td><td>{s[2]}</td><td className="num">{s[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Facts></Hidden>
        ) : null}
      </>
    );
  }

  // surprises
  const ups = upsets(season);
  const sw = swings(season);
  return (
    <>
      <Facts title="Playoff upsets (worse record won)" source={links.league}>
        {ups.length ? (
          <table className="stats">
            <thead><tr><th scope="col">Round</th><th scope="col">Winner</th><th scope="col" className="num">W-L</th><th scope="col">Beat</th><th scope="col" className="num">W-L</th><th scope="col" className="num">Series</th></tr></thead>
            <tbody>
              {ups.map((u, i) => (
                <tr key={i}>
                  <td>{u.series[0]}</td><td>{u.winner.team}</td><td className="num">{rec(u.winner.wins, u.winner.losses)}</td>
                  <td>{u.loser.team}</td><td className="num">{rec(u.loser.wins, u.loser.losses)}</td><td className="num">{u.series[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="note bbnote">Every series went to the team with the better record.</p>}
      </Facts>
      {sw.up.length > 0 && <Facts title="Biggest jumps from last season" source={links.league}><SwingTable rows={sw.up} start={season} /></Facts>}
      {sw.down.length > 0 && <Facts title="Biggest drops from last season" source={links.league}><SwingTable rows={sw.down} start={season} /></Facts>}
    </>
  );
}
