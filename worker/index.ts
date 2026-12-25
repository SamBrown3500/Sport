/*
 * The one piece of the live site that runs on Cloudflare's servers: the email
 * newsletter list. Every other address is a ready-made file from dist/.
 *
 *   POST /api/subscribe    email=...   adds an address
 *   POST /api/unsubscribe  email=...   removes it
 *
 * The list is the SUBSCRIBERS storage (Workers KV): one entry per address, with
 * the time it joined. There is no address that reads the list back; gam sees it
 * in the Cloudflare dashboard. Answers are one plain sentence, which the form
 * shows as is.
 */
export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SUBSCRIBERS: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
    delete(key: string): Promise<void>;
  };
  SIGNUP_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const say = (status: number, message: string) =>
  new Response(message, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });

/** The address in lower case, or undefined if it can't be one. */
export function cleanEmail(value: unknown): string | undefined {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return email.length <= 254 && /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;.]{2,}$/.test(email) ? email : undefined;
}

async function api(request: Request, env: Env, url: URL): Promise<Response> {
  const joining = url.pathname === '/api/subscribe';
  if (!joining && url.pathname !== '/api/unsubscribe') return say(404, 'Not found.');
  if (request.method !== 'POST') return say(405, 'Use the form on the newsletter page.');
  // Only the site's own form may post here.
  if (request.headers.get('origin') !== url.origin) return say(403, 'Use the form on the newsletter page.');

  const { success } = await env.SIGNUP_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') ?? 'unknown' });
  if (!success) return say(429, 'Too many tries. Wait a minute and try again.');

  const form = await request.formData().catch(() => undefined);
  const email = cleanEmail(form?.get('email'));
  if (!email) return say(400, 'That email address does not look right.');

  // The same answer whether or not the address was on the list, so nobody can look one up.
  if (!joining) {
    await env.SUBSCRIBERS.delete(email);
    return say(200, 'Done. That address is not on the list.');
  }
  // People never see the "website" box, so whoever fills it in is a bot.
  const isBot = Boolean(form?.get('website'));
  if (!isBot && !(await env.SUBSCRIBERS.get(email))) {
    await env.SUBSCRIBERS.put(email, JSON.stringify({ joined: new Date().toISOString() }));
  }
  return say(200, 'You are on the list. The first email comes when the newsletter launches.');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      return await api(request, env, url);
    } catch (error) {
      console.error('newsletter', error);
      return say(500, 'Something went wrong. Please try again later.');
    }
  },
};
