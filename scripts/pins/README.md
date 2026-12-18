# Pinterest pins

`pins.json` holds each pin's text (headline, expected at the time, what happened, a small box score, and the Pinterest title, description, board and link). Every fact comes from the linked narrative or the Basketball Reference snapshot in `src/data`.

Make the images (1000x1500) with the pre-installed Playwright:

    node scripts/pins/render.mjs scripts/pins/pins.json public/pins

They are served at `https://hindsighthoops.com/pins/<slug>.png`, which is the Media URL Pinterest's bulk upload CSV needs.
