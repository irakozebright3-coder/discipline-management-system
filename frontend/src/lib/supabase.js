import { createClient } from '@supabase/supabase-js';
import { makeResilientFetch } from './resilientFetch.js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const configMissing = !url || !anonKey;
if (configMissing && import.meta.env.DEV) {
  throw new Error('Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. Copy frontend/.env.example to frontend/.env.');
}
// On a deployment where the settings were not added yet (for example a brand-new Vercel project), create the client
// with harmless placeholders so the app still starts and can show a clear "not configured" message instead of
// crashing. Nothing can sign in until the real values are set.
export const supabase = createClient(
  url || 'https://not-configured.invalid',
  anonKey || 'not-configured',
  { global: { fetch: makeResilientFetch(url) } }
);
