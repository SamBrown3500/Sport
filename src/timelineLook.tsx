import { useState } from 'react';
import type { Story } from './data/types';
import { NOTION_VERDICTS, type NotionVerdict } from './data/notions';
import { bbSeason } from './lib/bbref';
import { MONTHS, formatSpan, span } from './lib/dates';
import { getTeam } from './lib/db';
import { headline, notionFor } from './lib/notions';
import { awardsFor, playoffLine, statsFor, type SeasonStats } from './lib/playerStats';
import { href, hrefForDate } from './lib/router';
import { FIRST_SEASON, currentSeason, seasonLabel, seasonOf } from './lib/seasons';
import { PLAYER_STATS_PULLED } from './data/playerStats';
import { LAST_BBREF_SEASON } from './lib/teamSeasons';

/*
 * The Timeline look (gam, 2026-12-04) for calendar-year and player pages.
 * Year pages run month by month down a timeline, with a marker where one
 * season ends and the next begins. Player pages get a career chart, one
 * column per season and one block per narrative coloured by how its
 * preconceived notion turned out; clicking a season opens that year's stats,
 * playoff finish and awards (Basketball Reference) and its narratives.
 */

type Verdict = NotionVerdict | 'none';
const verdictOf = (s: Story): Verdict => notionFor(s)?.[2] ?? 'none';
const short = (teamId: string) => getTeam(teamId)?.name.split(' ').slice(-1)[0] ?? teamId;

export function VerdictLegend({ open = false, extra }: { open?: boolean; extra?: string }) {
  return (
    <p className="tl-legend">
      <span className="nv-dot nv-busted" /> busted <span className="nv-dot nv-mixed" /> partly right{' '}
      <span className="nv-dot nv-held" /> held{open && <> <span className="nv-dot nv-open" /> still open</>}
      {extra && <> · {extra}</>}
    </p>
  );
}

function VerdictPill({ v }: { v: Verdict }) {
  return v === 'none' ? null : <span className={`tl-pill tl-${v}`}>{NOTION_VERDICTS[v]}</span>;
}

/** One narrative as a card on the timeline. */
export function TimelineCard({ story, showDate = true, showNotion = false, showYear = false }: { story: Story; showDate?: boolean; showNotion?: boolean; showYear?: boolean }) {
  const v = verdictOf(story);
  const n = notionFor(story);
  const date = formatSpan(story);
  return (
    <div className={`tl-card tl-${v}`}>
      <div className="tl-meta">
        {showDate && <a href={hrefForDate(story.date)}>{story.kind === 'storyline' ? `Since ${date}` : showYear ? date : date.replace(/, \d{4}$/, '')}</a>}
        {story.teams.length > 0 && <span> · {story.teams.slice(0, 3).map((t, i) => (
          <span key={t}>{i ? ', ' : ''}<a href={href.team(t)}>{short(t)}</a></span>
        ))}</span>}
        {' '}<VerdictPill v={v} />
      </div>
      <a className="tl-title" href={href.story(story.id)}>{headline(story)}</a>
      {showNotion && n && (
        <div className="tl-notion">
          <p><span className="muted">Expected:</span> {n[0]}</p>
          <p><span className="muted">What happened:</span> {n[1]}</p>
        </div>
      )}
    </div>
  );
}

/* ── Year page pieces ─────────────────────────────────────────────── */

/** Champion, MVP, best record and Rookie of the Year for the season that ended this year. */
export function YearFacts({ season }: { season: number }) {
  const bb = bbSeason(season);
  if (!bb) return null;
  const finals = bb.playoffs?.find((s) => s[0] === 'Finals');
  const rows = (bb.standings ?? []).flat().filter((r): r is [string, number, number, number] => Array.isArray(r));
  const best = [...rows].sort((a, b) => b[1] / (b[1] + b[2]) - a[1] / (a[1] + a[2]))[0];
  const mvp = bb.mvp?.[0];
  const roy = bb.roy?.[0];
  const cells: [string, string, string][] = [];
  if (finals) cells.push(['Champion', finals[1], `beat the ${finals[2]} ${finals[3]}`]);
  if (mvp) cells.push(['MVP', mvp[1], mvp[2]]);
  if (best) cells.push(['Best record', best[0], `${best[1]}-${best[2]}`]);
  if (roy) cells.push(['Rookie of the Year', roy[1], roy[2]]);
  if (!cells.length) return null;
  return (
    <div className="tl-facts">
      <p className="tl-facts-head"><a href={href.season(season)}>{seasonLabel(season)} season</a>, from Basketball Reference</p>
      <dl>
        {cells.map(([k, v, x]) => <div key={k}><dt>{k}</dt><dd><strong>{v}</strong><span>{x}</span></dd></div>)}
      </dl>
    </div>
  );
}

function SeasonLink({ season }: { season: number }) {
  return season >= FIRST_SEASON && season <= currentSeason() ? <a href={href.season(season)}>{seasonLabel(season)}</a> : <>{seasonLabel(season)}</>;
}

/** Twelve months as a bar, shaded by how many moments each holds, with the season split under it. */
export function MonthBar({ year, counts }: { year: number; counts: number[] }) {
  return (
    <div className="tl-months-wrap">
      <div className="tl-months">
        {MONTHS.map((name, i) => {
          const n = counts[i];
          return n
            ? <a key={name} href={href.month(year, i + 1)} className={`m${Math.min(3, n)}`}><strong>{name.slice(0, 3)}</strong><span>{n}</span></a>
            : <span key={name}><strong>{name.slice(0, 3)}</strong><span>—</span></span>;
        })}
      </div>
      <div className="tl-seasonbar">
        <div><SeasonLink season={year - 1} /> ends · playoffs · draft</div>
        <div><SeasonLink season={year} /> · free agency · new season</div>
      </div>
    </div>
  );
}

/** Moments down a timeline, month by month, with a marker at the season change. */
export function YearTimeline({ year, stories }: { year: number; stories: Story[] }) {
  const monthOf = (s: Story) => Number(span(s)[0].slice(5, 7));
  const dated = stories.filter((s) => s.date.length > 4);
  const undated = stories.filter((s) => s.date.length === 4);
  const months = MONTHS.map((name, i) => ({ name, month: i + 1, list: dated.filter((s) => monthOf(s) === i + 1) })).filter((m) => m.list.length);
  const firstNew = months.find((m) => m.month >= 7)?.month;
  return (
    <div className="tl">
      {months.map((m) => (
        <div key={m.month}>
          {m.month === firstNew && months[0].month < 7 && (
            <div className="tl-divider">{seasonLabel(year - 1)} season over · {seasonLabel(year)} begins</div>
          )}
          <div className="tl-month">
            <div className="tl-label"><a href={href.month(year, m.month)}>{m.name.slice(0, 3)}</a><small>{m.list.length} {m.list.length > 1 ? 'stories' : 'story'}</small></div>
            <div className="tl-tick" />
            <div className="tl-items">{m.list.map((s) => <TimelineCard key={s.id} story={s} />)}</div>
          </div>
        </div>
      ))}
      {undated.length > 0 && (
        <div className="tl-month">
          <div className="tl-label">{year}<small>no month</small></div>
          <div className="tl-tick" />
          <div className="tl-items">{undated.map((s) => <TimelineCard key={s.id} story={s} showDate={false} />)}</div>
        </div>
      )}
    </div>
  );
}

/* ── Player page pieces ───────────────────────────────────────────── */

const fmt = (v: string) => v || '—';

function StatLine({ row }: { row: SeasonStats }) {
  const cells: [string, string][] = [
    ['G', row.g], ['PTS', row.pts], ['TRB', row.trb], ['AST', row.ast],
    ['FG%', row.fg], ['3P%', row.fg3], ['PER', row.per], ['WS', row.ws],
  ];
  return (
    <dl className="tl-statline">
      {cells.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{fmt(v)}</dd></div>)}
    </dl>
  );
}

function SeasonPanel({ name, season, stories, row, hasStats }: { name: string; season: number; stories: Story[]; row?: SeasonStats; hasStats: boolean }) {
  const dnp = row && !row.g && /^Did not play/.test(row.team) ? row.team.replace(/^Did not play\s*-?\s*/, '') : undefined;
  if (dnp !== undefined) row = undefined;
  const awards = row ? awardsFor(row) : [];
  const po = row ? (season > LAST_BBREF_SEASON ? { head: 'Season in progress', rest: '', won: false } : playoffLine(row)) : undefined;
  return (
    <div className="tl-panel" id="season-panel">
      <div className="tl-panel-head">
        <h3><a href={href.season(season)}>{seasonLabel(season)}</a>{row?.team ? <> · {row.team}</> : null}{row && row.league !== 'NBA' ? <> · {row.league}</> : null}</h3>
        {row && <span className="muted">Stats and awards: Basketball Reference</span>}
      </div>
      {row ? (
        <>
          <StatLine row={row} />
          {po && <p className={`tl-po ${po.won ? 'is-won' : ''}`}><strong>{po.head}</strong>{po.rest}</p>}
          <ul className="tl-awards">
            {awards.length ? awards.map((a) => <li key={a.label} className={a.top ? 'is-top' : a.minor ? 'is-minor' : ''}>{a.label}</li>)
              : <li className="is-minor">No awards or votes</li>}
          </ul>
        </>
      ) : hasStats ? <p className="tl-po">{dnp !== undefined ? <><strong>Did not play</strong>{dnp ? `: ${dnp.replace(/^\((.*)\)$/, '$1')}` : ''}</> : <span className="muted">No NBA or ABA games that season</span>}</p> : null}
      <p className="tl-count">{stories.length ? `${stories.length} narrative${stories.length > 1 ? 's' : ''} about ${name} that season` : 'No narratives on file for this season yet'}</p>
      {stories.map((s) => <TimelineCard key={s.id} story={s} showNotion showYear />)}
    </div>
  );
}

/** The career at a glance: one column per season, one block per narrative; click a season to open it. */
export function CareerChart({ id, name, stories }: { id: string; name: string; stories: Story[] }) {
  const stats = statsFor(id);
  const bySeason = new Map<number, Story[]>();
  for (const s of stories) bySeason.set(seasonOf(s), [...(bySeason.get(seasonOf(s)) ?? []), s]);
  const statSeasons = stats.filter((r) => r.g).map((r) => r.season);
  const all = [...new Set([...statSeasons, ...bySeason.keys()])].sort((a, b) => a - b);
  // Fill the gaps so the chart reads as a continuous career.
  const seasons = all.length ? Array.from({ length: all[all.length - 1] - all[0] + 1 }, (_, i) => all[0] + i) : [];
  const withStories = seasons.filter((s) => bySeason.has(s));
  const [sel, setSel] = useState<number | undefined>(undefined);
  const [forId, setForId] = useState(id);
  if (forId !== id) { setForId(id); setSel(undefined); }
  if (!seasons.length) return null;
  // Open on the season with the most narratives (the latest one on a tie).
  const busiest = withStories.reduce<number | undefined>((b, s) => (b === undefined || (bySeason.get(s)!.length >= bySeason.get(b)!.length) ? s : b), undefined);
  const chosen = sel ?? busiest ?? seasons[seasons.length - 1];
  const tall = Math.max(1, ...[...bySeason.values()].map((l) => l.length));
  return (
    <>
      <div className="tl-career" role="group" aria-label={`Seasons of ${name}`} style={{ ['--tall' as string]: tall }}>
        {seasons.map((s) => {
          const list = bySeason.get(s) ?? [];
          const played = statSeasons.includes(s);
          return (
            <button type="button" key={s} aria-pressed={s === chosen} onClick={() => setSel(s)}
              className={`tl-col ${list.length ? '' : 'is-empty'} ${played || !stats.length ? '' : 'is-off'}`}
              title={`${seasonLabel(s)}: ${list.length} narrative${list.length === 1 ? '' : 's'}`}>
              <span className="tl-blocks">
                {list.length ? list.map((st) => <i key={st.id} className={`tl-${verdictOf(st)}`} />) : <i className="tl-dash" />}
              </span>
              <span className="tl-yr">’{String((s + 1) % 100).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>
      <VerdictLegend open extra="a gray dash means no narratives that season yet" />
      <SeasonPanel name={name} season={chosen} stories={bySeason.get(chosen) ?? []} row={stats.find((r) => r.season === chosen)} hasStats={stats.length > 0} />
      {stats.length > 0 && <p className="note">Season stats pulled from Basketball Reference on {PLAYER_STATS_PULLED}.</p>}
    </>
  );
}
