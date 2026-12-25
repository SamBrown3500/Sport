import { beforeEach, describe, expect, it } from 'vitest';
import worker, { cleanEmail, type Env } from './index';

const origin = 'https://hindsighthoops.com';
let list: Map<string, string>;
let allowed: boolean;
let env: Env;

beforeEach(() => {
  list = new Map();
  allowed = true;
  env = {
    ASSETS: { fetch: async () => new Response('page') },
    SUBSCRIBERS: {
      get: async (k) => list.get(k) ?? null,
      put: async (k, v) => { list.set(k, v); },
      delete: async (k) => { list.delete(k); },
    },
    SIGNUP_LIMIT: { limit: async () => ({ success: allowed }) },
  };
});

const post = (path: string, fields: Record<string, string>, from = origin) =>
  worker.fetch(new Request(`${origin}${path}`, { method: 'POST', body: new URLSearchParams(fields), headers: { origin: from } }), env);

describe('newsletter list', () => {
  it('adds an address once, in lower case, keeping the first join date', async () => {
    expect((await post('/api/subscribe', { email: ' Fan@Example.com ' })).status).toBe(200);
    const first = list.get('fan@example.com');
    expect(JSON.parse(first!).joined).toMatch(/^\d{4}-/);
    list.set('fan@example.com', 'original');
    await post('/api/subscribe', { email: 'fan@example.com' });
    expect([...list]).toEqual([['fan@example.com', 'original']]);
  });

  it('removes an address, and answers the same for one that was never there', async () => {
    list.set('fan@example.com', '{}');
    const known = await (await post('/api/unsubscribe', { email: 'fan@example.com' })).text();
    const unknown = await (await post('/api/unsubscribe', { email: 'nobody@example.com' })).text();
    expect(list.size).toBe(0);
    expect(known).toBe(unknown);
  });

  it('refuses bad addresses, other sites, floods and bots', async () => {
    expect((await post('/api/subscribe', { email: 'not an email' })).status).toBe(400);
    expect((await post('/api/subscribe', { email: 'fan@example.com' }, 'https://elsewhere.com')).status).toBe(403);
    await post('/api/subscribe', { email: 'bot@example.com', website: 'spam' });
    allowed = false;
    expect((await post('/api/subscribe', { email: 'fan@example.com' })).status).toBe(429);
    expect(list.size).toBe(0);
  });

  it('never lists addresses, and leaves every other page to the site files', async () => {
    expect((await worker.fetch(new Request(`${origin}/api/subscribe`), env)).status).toBe(405);
    expect(await (await worker.fetch(new Request(`${origin}/story-wilt-100`), env)).text()).toBe('page');
  });

  it('tells addresses from typos', () => {
    for (const ok of ['a@b.co', 'first.last+nba@mail.example.org']) expect(cleanEmail(ok), ok).toBe(ok);
    for (const bad of ['', 'a@b', 'a b@c.com', '@c.com', 'a@b.com,c@d.com', `${'x'.repeat(250)}@b.com`]) expect(cleanEmail(bad), bad).toBeUndefined();
  });
});
