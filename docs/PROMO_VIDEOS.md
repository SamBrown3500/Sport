# Promo videos: busted takes

Short vertical videos (1080x1920, about 15 to 25 seconds) for TikTok, Reels and
Shorts. Each one shows a take from the time, then Hindsight Hoops showing what
actually happened. Claude makes them; gam watches them and posts them by hand.
Nothing here posts anywhere.

## What a video looks like

1. **The take.** The analyst's clip with the quote as a caption, or, when there
   is no clip, a quote card that reveals the words line by line.
2. **"What actually happened?"** with the logo.
3. **The site.** The narrative's page on a phone, with its "Expected at the
   time / What happened" box highlighted.
4. **The verdict.** "Consensus busted", what was expected, the payoff line, and
   hindsighthoops.com.

## Making one

1. **Find a take.** Get a timed transcript of the video (Supadata, see
   `docs/ADDING_SOURCES.md`, or a transcript file gam uploads) and run:

   ```
   npm run promo:find -- path/to/transcript.json --date 2016-10-20
   ```

   It lists stretches of the video that name a player or team from a busted
   narrative and sound like a prediction, with timestamps. These are leads: read
   or watch each one before using it.

2. **Write a spec** in `promo/specs/<name>.json` (see the two samples):

   | field | what it is |
   | --- | --- |
   | `story` | the narrative id (the page is hindsighthoops.com/story-&lt;id&gt;) |
   | `hook` | the small line over the take, e.g. "June 2003 · the night before the NBA draft" |
   | `take` | `quote` (exact words), `speaker`, `outlet`, `date`, `source` (id in `src/data/sources.ts`) |
   | `clip` | optional: `file` (a video file), `start` and `end` (like "1:02") |
   | `payoff` | optional: one line that answers the take, e.g. "LeBron scored 20.9 a game as a rookie." |
   | `headline` | optional: replaces "Consensus busted" on the verdict card |
   | `takes` | optional, instead of `take`/`clip`: a list of `{ take, clip, hook }` played in order ("Take 1 of 3") |
   | `grade` | optional: `busted`, `held` or `mixed` to grade the take itself; the verdict card then shows the quote as "What they said" |
   | `highlight` | optional: `title` to highlight the page title instead of the notion box (when the box is about something else) |

   A take's `source` is a site source id. For clips that aren't site sources
   (a compilation gam sends), use `transcript` instead: a file in
   `promo/transcripts/` holding the words, which the quote must match. Put the
   video itself in `promo/clips/` (not committed).

3. **Build the site, then make the video:**

   ```
   npm run build
   npm run promo:make -- promo/specs/<name>.json
   ```

   The video, a poster frame and a notes file land in `promo/out/` (not
   committed). Copy them to the project files for gam.

## Checks the script makes

- The quote must appear word for word in the source's transcript, so a take is
  never paraphrased or invented. Add the source first (`docs/ADDING_SOURCES.md`).
- The narrative must have a preconceived notion (`src/data/notions.ts`).
- Every number in the payoff line must appear in the narrative, its notion or
  that season's Basketball Reference snapshot.

## Getting the clip

YouTube is blocked from Claude's cloud machine and from the shell on gam's
computer, so the clip file has to come from gam: download or screen-record the
part of the video with the take and drop the file in the project chat (any MP4
or MOV). With yt-dlp on gam's computer, one line grabs just the part needed:

```
yt-dlp --download-sections "*1:02-1:20" -f mp4 -o take.mp4 <video url>
```

## Copyright

Network footage (ESPN, TNT, NBA TV) is often claimed or muted on TikTok and
YouTube even in short clips. Safer, in order:

1. Quote cards from print and online articles (the two samples): no footage at all.
2. Podcasts and independent creators, who more often allow or welcome clips;
   tag them.
3. Network clips kept short (a few seconds of the take), with the site doing
   most of the talking. These may still be claimed.

Each video's notes file says whether it has a clip, as a reminder to check.
