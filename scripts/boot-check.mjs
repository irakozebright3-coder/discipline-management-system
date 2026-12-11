// Boots the real API app the way Vercel does and checks it answers. Run before pushing server changes:
//   node scripts/boot-check.mjs
// A route that throws at load time (bad path pattern, missing import) crashes the WHOLE function on Vercel;
// this catches that locally in about a second.
process.env.VERCEL = '1';
process.env.SUPABASE_URL ||= 'https://example.supabase.co';
process.env.SUPABASE_ANON_KEY ||= 'x';
process.env.SUPABASE_SERVICE_ROLE_KEY ||= 'x';
const { default: app } = await import('../api/index.js');
const srv = app.listen(0);
const base = `http://127.0.0.1:${srv.address().port}`;
const checks = [['/health', 200], ['/api/institutions', 401], ['/api/platform/messages', 401]];
let bad = 0;
for (const [path, want] of checks) {
  const got = (await fetch(base + path)).status;
  console.log(got === want ? 'ok  ' : 'FAIL', path, got, got === want ? '' : `(expected ${want})`);
  if (got !== want) bad++;
}
srv.close();
console.log(bad ? 'BOOT CHECK FAILED' : 'boot check passed');
process.exit(bad ? 1 : 0);
