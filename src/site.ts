/*
 * The site's name, in one place. Change it here and the header, footer,
 * browser tab title and copy all follow.
 */
export const site = {
  name: 'Hindsight Hoops',
  /** The header splits the name in two; the second part is highlighted. */
  brand: ['Hindsight', 'Hoops'] as const,
  domain: 'hindsighthoops.com',
  /** One line for search engines and link previews. */
  description: 'NBA history as it looked at the time: what everyone expected each season, draft and trade, against what actually happened.',
};

/*
 * The email newsletter. Signups are stored by worker/index.ts in the site's own
 * Cloudflare storage; nothing sends the emails yet, so the copy says "launching
 * soon". Change `status` once the first one goes out.
 */
export const newsletter = {
  name: 'The Friday Busted Take',
  pitch: 'One NBA prediction everyone believed, and what actually happened, in a short email on Fridays.',
  status: 'Launching soon. Free, and you can leave the list any time.',
};
