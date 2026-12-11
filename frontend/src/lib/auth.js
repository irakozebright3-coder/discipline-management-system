import { supabase } from './supabase.js';

// Browsers report every blocked or dropped request as "Failed to fetch" / "Load failed" / "NetworkError".
// Say what it means and what to do, instead of showing that.
export function friendlyAuthError(err) {
  const msg = String(err?.message || err || '');
  if (/failed to fetch|load failed|networkerror|network request failed|fetch failed/i.test(msg)) {
    return typeof navigator !== 'undefined' && navigator.onLine === false
      ? 'You appear to be offline. Check your internet connection and try again.'
      : 'We could not reach the sign-in service. Check your internet connection, turn off any VPN or ad/tracker blocker for this site, then try again.';
  }
  if (/invalid login credentials/i.test(msg)) return 'That email and password do not match. Check them and try again, or use "Forgot password?".';
  if (/email not confirmed/i.test(msg)) return 'Please confirm your email first. Check your inbox for the confirmation link.';
  if (/rate limit|too many/i.test(msg)) return 'Too many attempts. Please wait a minute and try again.';
  return msg || 'Authentication failed. Please try again.';
}

export async function signInWithPassword(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}
export async function signUpWithPassword(email, password, fullName) {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
  if (error) throw error;
  return data;
}
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
