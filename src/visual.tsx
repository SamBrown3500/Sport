import { NewsletterSignup } from './newsletter';
import { useMemo, useRef, useState } from 'react';
import { PageHead } from './components';
import { bbref } from './data/bbref';
import { decadePhotos } from './data/decadePhotos';
import { favoredGame } from './data/favoredGame';
import { franchises, nameMatches } from './data/franchises';
import { scoreboard } from './data/scoreboard';
import type { Category, Story } from './data/types';
import { allSources, allStories, getStory, getTeam, nbaStories, storiesInSeason } from './lib/db';
import { teamVars } from './teamLook';
import { byImportance, importance, LANDMARKS } from './lib/importance';
import { notionFor, notionsIn, verdictCounts } from './lib/notions';
import { allMoves, biggestSwing, swing } from './lib/moves';
import { href } from './lib/router';
import { useSearchBox } from './lib/searchBox';
import { GUIDES } from './lib/guideList';
import { CATEGORIES, FIRST_SEASON, categoryInfo, currentSeason, seasonLabel, seasonOf } from './lib/seasons';
import { NOTION_VERDICTS } from './data/notions';
import { NotionsTable } from './byYear';
import { PhotoCredits } from './pages';

/*
 * The visual layer (gam, 2026-11-27): the home page with a featured narrative,
 * a champion strip in team colors and team tiles, and the timeline page that
 * scrolls sideways through every season by decade. Team colors and player
 * photo slots live in teamLook.tsx.
 */

/* ── Champions, from the Basketball Reference snapshot ───────────────── */

const franchiseIds = Object.keys(franchises);
function franchiseFor(name: string, season: number): string | undefined {
  return franchiseIds.find((id) => nameMatches(franchises[id], name, season));
}

export function championOf(season: number): { id?: string; name: string } | undefined {
  const finals = bbref[season]?.playoffs?.find((s) => s[0] === 'Finals');
  if (!finals) return undefined;
  return { id: franchiseFor(finals[1], season), name: finals[1] };
}

/* ── Timeline by decade ──────────────────────────────────────────────── */

const CAT_CLASS: Record<Category, string> = {
  'mvp-race': 'c-mvp', 'draft-drama': 'c-draft', contenders: 'c-contenders', surprises: 'c-surprises',
};
const PER_SEASON = 4;

function SeasonColumn({ season }: { season: number }) {
  const list = useMemo(() => storiesInSeason(season).sort(byImportance()), [season]);
  const champ = championOf(season);
  const shown = list.slice(0, PER_SEASON);
  return (
    <div className="tl-season">
      <a className="tl-cap" href={href.season(season)} style={champ?.id ? teamVars(champ.id) : undefined}>
        <span className="tl-year">{seasonLabel(season)}</span>
        <span className="tl-champ">{champ ? <>Champion: {champ.name.split(' ').slice(-1)[0]}</> : season >= currentSeason() ? 'In progress' : '—'}</span>
      </a>
      <ol className="tl-cards">
        {shown.map((s) => {
          const cat = s.categories?.[0];
          const n = notionFor(s);
          return (
            <li key={s.id} className={cat ? CAT_CLASS[cat] : ''}>
              <a href={href.story(s.id)}>{s.title}</a>
              {n && <span className={`nv-dot nv-${n[2]}`} title={NOTION_VERDICTS[n[2]]} />}
            </li>
          );
        })}
      </ol>
      {list.length > shown.length && <a className="tl-more" href={href.season(season)}>+{list.length - shown.length} more</a>}
    </div>
  );
}

export function TimelinePage() {
  const track = useRef<HTMLDivElement>(null);
  const last = currentSeason();
  const decades = useMemo(() => {
    const out: number[] = [];
    for (let d = Math.floor(FIRST_SEASON / 10) * 10; d <= last; d += 10) out.push(d);
    return out;
  }, [last]);
  const jump = (d: number) => {
    const el = track.current?.querySelector<HTMLElement>(`[data-decade="${d}"]`);
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: 'smooth' });
  };
  const nudge = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <>
      <PageHead eyebrow="NBA, 1946 to today" title="Timeline">
        <p className="lede">Every season side by side. Scroll sideways through the decades: each column is a season, topped in the champion's colors, with its biggest stories underneath.</p>
      </PageHead>
      <div className="tl-controls">
        <div className="toggle" role="group" aria-label="Jump to decade">
          {decades.map((d) => <button key={d} type="button" onClick={() => jump(d)}>{d}s</button>)}
        </div>
        <span className="tl-arrows">
          <button type="button" className="tl-arrow" onClick={() => nudge(-1)} aria-label="Scroll back">←</button>
          <button type="button" className="tl-arrow" onClick={() => nudge(1)} aria-label="Scroll forward">→</button>
        </span>
      </div>
      <p className="tl-legend">
        {CATEGORIES.map((c) => <span key={c.id} className={`tl-key ${CAT_CLASS[c.id]}`}>{c.name}</span>)}
        <span className="tl-key-dots"><span className="nv-dot nv-busted" /> consensus busted <span className="nv-dot nv-held" /> held</span>
      </p>
      <div className="tl-track" ref={track} tabIndex={0} aria-label="Timeline, scrolls sideways">
        {decades.map((d) => {
          const photo = decadePhotos[d];
          const seasons = Array.from({ length: 10 }, (_, i) => d + i).filter((s) => s >= FIRST_SEASON && s <= last);
          return (
            <section key={d} className="tl-decade" data-decade={d} aria-label={`${d}s`}>
              <header className="tl-decade-head">
                {photo && <img src={photo.src} alt={photo.player} title={`${photo.player} · ${photo.author}, ${photo.license}`} />}
                <div>
                  <a href={href.decade(d)} className="tl-decade-name">The {d}s</a>
                  {photo && <span className="tl-decade-face">{photo.player}</span>}
                </div>
              </header>
              <div className="tl-seasons">
                {seasons.map((s) => <SeasonColumn key={s} season={s} />)}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ── Home page: the Almanac look (gam, 2026-12-07) ─────────────────────── */

const DAY = Math.floor(Date.now() / 86_400_000);

function featured(): Story | undefined {
  const pool = [...LANDMARKS].map((id) => getStory(id)).filter((s): s is Story => !!s && !!notionFor(s));
  return pool.length ? pool[DAY % pool.length] : undefined;
}

function HeroSearch() {
  const box = useSearchBox();
  const tries = ['1984 draft', 'LeBron James', 'Boston Celtics', '2003-04', 'Linsanity'];
  return (
    <>
      <form className="hero-search" role="search" onSubmit={(e) => { e.preventDefault(); box.run(box.query); }}>
        <label htmlFor="q-home" className="visually-hidden">Search any player, team or season</label>
        <input id="q-home" type="search" autoComplete="off" placeholder="Search any player, team or season"
          value={box.query} onChange={(e) => box.type(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <p className="hero-tries">
        <span>Try:</span>
        {tries.map((t) => <button key={t} type="button" onClick={() => box.run(t)}>{t}</button>)}
      </p>
    </>
  );
}

function Intro() {
  const counts = verdictCounts(notionsIn(allStories));
  const seasons = currentSeason() - FIRST_SEASON + 1;
  return (
    <section className="intro">
      <div>
        <p className="kicker">NBA history, 1946 to today</p>
        <h1>What was everyone saying at the time?</h1>
        <p className="intro-dek">Every NBA season, draft and trade as it looked back then: who was supposed to win, who was supposed to bust, and what actually happened. Pick a decade, play today's guessing game, or search below.</p>
        <HeroSearch />
      </div>
      <dl className="intro-stats">
        <div><dt>narratives</dt><dd>{nbaStories.length}</dd></div>
        <div><dt>seasons</dt><dd>{seasons}</dd></div>
        <div><dt>times the consensus was wrong</dt><dd className="is-busted">{counts.busted}</dd></div>
        <div><dt>sources cited</dt><dd>{allSources.length}</dd></div>
      </dl>
    </section>
  );
}

function HomeDecades() {
  return (
    <section className="home-decades">
      <div className="almanac-head"><h2>Browse by decade</h2><a href={href.timeline}>Timeline →</a></div>
      <nav className="home-decade-row" aria-label="Decades">
        {Object.entries(decadePhotos).map(([d, p]) => (
          <a key={d} href={href.decade(+d)}>
            <img src={p.src} alt={p.player} loading="lazy" />
            <span className="hd-label">'{d.slice(2)}s</span>
            <span className="hd-player">{p.player}</span>
          </a>
        ))}
      </nav>
      <PhotoCredits />
    </section>
  );
}

function UpsetTable() {
  return (
    <div className="upsets">
      <div className="almanac-subhead"><span>The pick vs. the result: playoff upsets</span><a href={href.guide('nba-playoff-upsets')}>All upsets →</a></div>
      <table>
        <tbody>
          {scoreboard.map((g) => (
            <tr key={g.story}>
              <td className="num">{g.year}</td>
              <td className="muted">{g.round}</td>
              <td>The pick: <b>{g.pick}</b> <span className="muted">({g.favorite.seed.startsWith('#') ? `${g.favorite.seed.replace(' seed', '')}, ` : ''}{g.favorite.record})</span></td>
              <td>Result: <a href={href.story(g.story)}>{g.result}</a> <span className="muted">({g.underdog.seed.startsWith('#') ? `${g.underdog.seed.replace(' seed', '')}, ` : ''}{g.underdog.record})</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Lead({ story }: { story: Story }) {
  const [expected, happened, verdict] = notionFor(story)!;
  const cat = story.categories?.[0];
  return (
    <article className="lead">
      <p className="kicker">Today's narrative · {seasonLabel(seasonOf(story))}{cat ? ` · ${categoryInfo(cat)?.name}` : ''}</p>
      <h2><a href={href.story(story.id)}>{story.title}</a></h2>
      <p className="lead-dek">{story.summary}</p>
      <div className="lead-notion">
        <div><span className="tag">The consensus</span><p>{expected}</p></div>
        <div><span className="tag is-accent">What happened</span><p>{happened}</p></div>
      </div>
      <p className="lead-meta"><span className={`lead-verdict nv-${verdict}`}>{NOTION_VERDICTS[verdict]}</span><a href={href.story(story.id)}>Read the narrative →</a></p>
      <UpsetTable />
    </article>
  );
}

function RailItem({ s }: { s: Story }) {
  const cat = s.categories?.[0];
  return (
    <li>
      <span className="tag is-accent">{seasonLabel(seasonOf(s))}{cat ? ` · ${categoryInfo(cat)?.name}` : ''}</span>
      <a href={href.story(s.id)}>{s.title}</a>
    </li>
  );
}

function Rail({ story }: { story: Story }) {
  const season = seasonOf(story);
  const sameSeason = storiesInSeason(season).filter((s) => s.id !== story.id).sort(byImportance());
  const busted = [...LANDMARKS].map((id) => getStory(id))
    .filter((s): s is Story => !!s && s.id !== story.id && seasonOf(s) !== season && notionFor(s)?.[2] === 'busted');
  const picks = Array.from({ length: Math.min(3, busted.length) }, (_, k) => busted[(DAY + k * 7) % busted.length]);
  return (
    <aside className="rail">
      <p className="kicker is-ink">Also that season · {seasonLabel(season)}</p>
      <ul>{sameSeason.slice(0, 3).map((s) => <RailItem key={s.id} s={s} />)}</ul>
      <a className="more" href={href.season(season)}>All {sameSeason.length + 1} stories from {seasonLabel(season)} →</a>
      <p className="kicker is-ink">More busted picks</p>
      <ul>{[...new Set(picks)].map((s) => <RailItem key={s.id} s={s} />)}</ul>
      <a className="more" href={href.notionsBy('busted')}>Every busted notion →</a>
    </aside>
  );
}

function FavoredGame() {
  const [i, setI] = useState(DAY % favoredGame.length);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [played, setPlayed] = useState(0);
  const q = favoredGame[i];
  const n = notionFor(q.story);
  const answered = picked !== null;
  const pick = (k: number) => {
    if (answered) return;
    setPicked(k);
    setPlayed(played + 1);
    if (k === q.favorite) setScore(score + 1);
  };
  const next = () => { setI((i + 1) % favoredGame.length); setPicked(null); };
  return (
    <section className="game" aria-labelledby="game-title">
      <div className="game-side">
        <p className="kicker is-light">Daily game</p>
        <h2 id="game-title">Who was favored?</h2>
        <p>Pick the side everyone expected to win, then see what actually happened.</p>
        <p className="game-score" aria-live="polite">{played ? `Score: ${score} of ${played}` : `${favoredGame.length} matchups`}</p>
      </div>
      <div className="game-main">
        <span className="tag is-accent">{q.tag}</span>
        <p className="game-q">{q.prompt}</p>
        <div className="game-options">
          {q.options.map(([name, detail], k) => (
            <button key={name} type="button" onClick={() => pick(k)} disabled={answered}
              className={answered ? (k === q.favorite ? 'is-fav' : k === picked ? 'is-wrong' : '') : ''}>
              <b>{name}</b><span>{detail}</span>
            </button>
          ))}
        </div>
        {answered && (
          <div className="game-reveal" aria-live="polite">
            <div>
              <span className={`tag nv-${n?.[2] ?? 'open'}`}>{picked === q.favorite ? 'Right, that was the pick' : 'No, that was not the pick'}{n ? ` · ${NOTION_VERDICTS[n[2]]}` : ''}</span>
              <p><b>{q.pick}</b> {q.happened}</p>
              <a href={href.story(q.story)}>Read the narrative →</a>
            </div>
            <button type="button" className="game-next" onClick={next}>Next question</button>
          </div>
        )}
      </div>
    </section>
  );
}

function Ledger() {
  const all = notionsIn(allStories);
  const counts = verdictCounts(all);
  const list = all.filter((n) => n.verdict !== 'open').sort((a, b) => importance(b.story) - importance(a.story) || b.story.date.localeCompare(a.story.date)).slice(0, 6);
  return (
    <section className="ledger">
      <div className="almanac-head is-big">
        <h2>The Ledger</h2>
        <span>{all.length} preconceived notions: {counts.busted} busted, {counts.held} held, {counts.mixed} mixed · <a href={href.notions}>Open the full ledger →</a></span>
      </div>
      <NotionsTable list={list} />
    </section>
  );
}

function GradedTwice() {
  const list = allMoves.filter((m) => m.sides.some((s) => s.hindsight)).sort((a, b) => biggestSwing(b) - biggestSwing(a)).slice(0, 3);
  return (
    <section>
      <div className="almanac-head"><h2>Trades, graded twice</h2><a href={href.moves}>All {allMoves.length} →</a></div>
      <ul className="col-list">
        {list.map((m) => {
          const side = m.sides.filter((s) => s.hindsight).sort((a, b) => Math.abs(swing(b) ?? 0) - Math.abs(swing(a) ?? 0))[0];
          return (
            <li key={m.id} className="graded">
              <div><a href={href.move(m.id)}>{m.title}</a><span className="muted">{m.date.slice(0, 4)} · {getTeam(side.team)?.name ?? side.team}{side.graded?.length ? `, graded ${side.graded.join(', ')} then` : ''}</span></div>
              <b className="grade">{side.hindsight}</b>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function QuestionsList() {
  return (
    <section>
      <div className="almanac-head"><h2>Questions people ask</h2><a href={href.guides}>All →</a></div>
      <ol className="col-list is-numbered">{GUIDES.map((g) => <li key={g.id}><a href={href.guide(g.id)}>{g.question}</a></li>)}</ol>
    </section>
  );
}

function OpenBets() {
  const cur = currentSeason();
  const season = storiesInSeason(cur).length ? cur : cur - 1;
  const list = storiesInSeason(season).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  return (
    <section>
      <div className="almanac-head"><h2>This season's open bets</h2><a href={href.season(season)}>{seasonLabel(season)} →</a></div>
      <ul className="col-list">{list.map((s) => <li key={s.id}><a href={href.story(s.id)}>{s.title}</a></li>)}</ul>
    </section>
  );
}

/** Runs of three or more straight titles by the same team, labeled under the champion timeline. */
function dynasties(seasons: number[]) {
  const runs: { from: number; to: number; name: string }[] = [];
  for (let k = 0; k < seasons.length;) {
    const name = championOf(seasons[k])?.name;
    let j = k;
    while (name && j + 1 < seasons.length && championOf(seasons[j + 1])?.name === name) j++;
    if (name && j - k >= 2) runs.push({ from: k, to: j, name });
    k = j + 1;
  }
  return runs;
}

function ChampionTimeline() {
  const last = currentSeason();
  const seasons = Array.from({ length: last - FIRST_SEASON }, (_, i) => FIRST_SEASON + i);
  const slots = seasons.length + 1;
  const pct = (k: number) => `${(k / slots) * 100}%`;
  const recent = seasons.slice(-5).reverse();
  return (
    <section className="champions">
      <div className="almanac-head is-big">
        <h2>Every champion, 1947 to today</h2>
        <span>One stripe per season in the champion's colors, from Basketball Reference. Tap one for that season · <a href={href.timeline}>Timeline →</a></span>
      </div>
      <div className="champ-track" role="list">
        {seasons.map((s) => {
          const c = championOf(s);
          return (
            <a key={s} role="listitem" href={href.season(s)} style={c?.id ? teamVars(c.id) : undefined}
              title={`${seasonLabel(s)}: ${c?.name ?? 'no champion on file'}`} aria-label={`${seasonLabel(s)} champion ${c?.name ?? 'unknown'}`} />
          );
        })}
        <a role="listitem" className="is-open" href={href.season(last)} title={`${seasonLabel(last)}: in progress`} aria-label={`${seasonLabel(last)} in progress`} />
      </div>
      <div className="champ-axis" aria-hidden="true">
        {[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map((y) => <span key={y} style={{ left: pct(y - FIRST_SEASON) }}>{y}</span>)}
      </div>
      <div className="champ-runs">
        {dynasties(seasons).map((r) => (
          <span key={r.from} style={{ left: pct(r.from), width: pct(r.to - r.from + 1) }}>
            <b>{r.name.split(' ').slice(-1)[0]}</b>{r.to - r.from + 1} straight
          </span>
        ))}
      </div>
      <p className="champ-recent">
        {recent.map((s) => <a key={s} href={href.season(s)}><b>{seasonLabel(s)}</b> {championOf(s)?.name.split(' ').slice(-1)[0]}</a>)}
        <a className="more" href={href.guide('nba-finals-favorites-every-year')}>Who was favored to win every Finals? →</a>
      </p>
    </section>
  );
}

export function Home() {
  const story = featured();
  return (
    <div className="almanac">
      <Intro />
      <HomeDecades />
      {story && (
        <div className="lead-grid">
          <Lead story={story} />
          <Rail story={story} />
        </div>
      )}
      <FavoredGame />
      <NewsletterSignup />
      <Ledger />
      <div className="three-col">
        <GradedTwice />
        <QuestionsList />
        <OpenBets />
      </div>
      <ChampionTimeline />
    </div>
  );
}
