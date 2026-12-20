// A fetch for the Supabase client that survives flaky or filtered networks.
//  1. Tries the normal request, and retries short network drops (not real answers like "wrong password").
//  2. If supabase.co itself is unreachable (blocked, filtered, offline DNS), repeats the call through this site's own
//     /api/auth-relay, which browsers can almost always reach.
// Real HTTP answers (400, 401, 422, 429...) are returned untouched so error messages stay accurate.

const RETRY_DELAYS = [350, 900];
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export function makeResilientFetch(supabaseUrl) {
  // A missing URL (variables not set on a new deployment) must not crash the whole app at start-up.
  const origin = String(supabaseUrl || '').replace(/\/$/, '');
  const authPrefix = `${origin}/auth/v1/`;

  return async function resilientFetch(input, init) {
    const url = typeof input === 'string' ? input : input.url;
    const isAuth = url.startsWith(authPrefix);
    // A request body can be sent more than once only if it is a plain string / nothing.
    const replayable = !init?.body || typeof init.body === 'string';

    let lastErr;
    for (let attempt = 0; attempt <= (replayable ? RETRY_DELAYS.length : 0); attempt++) {
      try { return await fetch(input, init); }
      catch (err) {
        if (err?.name === 'AbortError') throw err;       // the caller cancelled on purpose
        lastErr = err;
        if (attempt < RETRY_DELAYS.length && replayable) await sleep(RETRY_DELAYS[attempt]);
      }
    }

    if (isAuth && replayable) {
      try {
        const rel = url.slice(authPrefix.length);
        return await fetch(`/api/auth-relay/${rel}`, init);
      } catch (err) { lastErr = err; }
    }
    throw lastErr;
  };
}
