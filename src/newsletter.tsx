import { useState, type FormEvent } from 'react';
import { PageHead, Section } from './components';
import { usePaths } from './lib/router';
import { newsletter, site } from './site';

/*
 * The email newsletter signup. worker/index.ts keeps the list and answers each
 * form with one sentence, shown under the button.
 */

function EmailForm({ action, button, note }: { action: 'subscribe' | 'unsubscribe'; button: string; note?: string }) {
  const [state, setState] = useState<{ kind: 'idle' | 'busy' | 'sent' | 'error'; text?: string }>({ kind: 'idle' });
  const id = `email-${action}`;
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: 'busy', text: 'Sending…' });
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
      // Anything but the list's own plain sentence means the request never reached it.
      if (!res.headers.get('content-type')?.startsWith('text/plain')) throw new Error(String(res.status));
      setState({ kind: res.ok ? 'sent' : 'error', text: await res.text() });
      if (res.ok) form.reset();
    } catch {
      setState({ kind: 'error', text: 'That did not go through. Please try again.' });
    }
  };
  return (
    <form action={`/api/${action}`} method="post" onSubmit={submit}>
      <div className="signup-row">
        <label htmlFor={id} className="visually-hidden">Email address</label>
        <input id={id} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
        <button type="submit" disabled={state.kind === 'busy'}>{button}</button>
      </div>
      {/* A box people never see; bots fill it in and are ignored. */}
      <input className="signup-trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className={`signup-note is-${state.kind}`} aria-live="polite">{state.text ?? note}</p>
    </form>
  );
}

/** The signup box on the home page and under each narrative. The hosted preview has no list to join, so it shows none. */
export function NewsletterSignup() {
  if (!usePaths) return null;
  return (
    <section className="signup" aria-labelledby="signup-title">
      <div>
        <p className="kicker">Email newsletter</p>
        <h2 id="signup-title">{newsletter.name}</h2>
        <p className="signup-pitch">{newsletter.pitch}</p>
      </div>
      <EmailForm action="subscribe" button="Sign up" note={newsletter.status} />
    </section>
  );
}

/** /newsletter: a page to link to from social profiles, and where people leave the list. */
export function NewsletterPage() {
  return (
    <>
      <PageHead eyebrow="Email newsletter" title={newsletter.name}>
        <p className="lede">{newsletter.pitch}</p>
      </PageHead>
      <div className="signup-page"><EmailForm action="subscribe" button="Sign up" note={newsletter.status} /></div>
      <Section title="What happens to your address">
        <p className="section-lede">
          {site.name} keeps your email address and the date you signed up, and uses them only to send this newsletter.
        </p>
      </Section>
      <Section title="Leave the list">
        <div className="signup-page"><EmailForm action="unsubscribe" button="Remove me" note="Enter the address you signed up with." /></div>
      </Section>
    </>
  );
}
