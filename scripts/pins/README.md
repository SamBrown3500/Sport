# Pinterest pins

`pins.json` holds each pin's text (headline, expected at the time, what happened, a small box score, and the Pinterest title, description, board and link). Every fact comes from the linked narrative or the Basketball Reference snapshot in `src/data`.

Make the images (1000x1500) with the pre-installed Playwright:

    node scripts/pins/render.mjs scripts/pins/pins.json public/pins

They are served at `https://hindsighthoops.com/pins/<slug>.png`, which is the Media URL Pinterest's bulk upload CSV needs.

## Pinterest ads (creative test)

`ads/ads.json` holds the ad text for the first paid test (link clicks): 4 stories, each run in two image styles. Style A is the box-score pin already in `public/pins/`; style B is a "question" card that holds back the answer. Make the B images with:

    node scripts/pins/ads/render-ads.mjs scripts/pins/ads/ads.json <outdir>

Ads are uploaded by hand in Pinterest Ads Manager, so these images don't need to be on the site.

Free organic "question" pins are the same cards, hosted at `public/pins/q/<slug>.png` (hindsighthoops.com/pins/q/...) so Pinterest's bulk upload CSV can fetch them:

    node scripts/pins/ads/render-ads.mjs scripts/pins/ads/ads.json public/pins/q
