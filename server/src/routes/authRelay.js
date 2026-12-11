import { Router } from 'express';
import express from 'express';

// Same-origin relay for Supabase Auth. If a browser, network or blocker cannot reach supabase.co directly,
// the login page falls back to this route on the site's own domain, so sign-in still works.
// Locked down: only the auth endpoints the login/sign-up/reset flows use, only to OUR Supabase project.
const router = Router();
const ALLOWED = [
  /^token$/, /^signup$/, /^recover$/, /^logout$/, /^user$/, /^verify$/, /^resend$/, /^otp$/, /^health$/
];
const FORWARD_HEADERS = ['apikey', 'authorization', 'content-type', 'x-client-info', 'x-supabase-api-version'];

router.use(express.text({ type: '*/*', limit: '256kb' }));

router.all('/*rest', async (req, res) => {
  const base = process.env.SUPABASE_URL;
  if (!base) return res.status(503).json({ error: 'Sign-in relay is not configured.' });
  const rest = req.params.rest;
  const sub = (Array.isArray(rest) ? rest.join('/') : String(rest || '')).replace(/^\/+/, '');
  if (!ALLOWED.some(rx => rx.test(sub))) return res.status(404).json({ error: 'Not found.' });
  if (!['GET', 'POST', 'PUT', 'DELETE'].includes(req.method)) return res.status(405).json({ error: 'Method not allowed.' });

  const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
  const headers = {};
  for (const h of FORWARD_HEADERS) if (req.headers[h]) headers[h] = req.headers[h];
  try {
    const upstream = await fetch(`${base.replace(/\/$/, '')}/auth/v1/${sub}${qs}`, {
      method: req.method, headers,
      body: ['GET', 'DELETE'].includes(req.method) || !req.body ? undefined : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body)),
      signal: AbortSignal.timeout(20000)
    });
    const text = await upstream.text();
    res.status(upstream.status);
    const ct = upstream.headers.get('content-type'); if (ct) res.set('content-type', ct);
    res.set('cache-control', 'no-store');
    res.send(text);
  } catch {
    res.status(502).json({ error: 'The sign-in service did not answer. Please try again.' });
  }
});

export default router;
