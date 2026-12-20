export default function ConfigMissing() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-xl rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
        <h1 className="text-lg font-bold">This site is not configured yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The sign-in service settings are missing from this deployment, so nothing can load yet.
        </p>
        <p className="mt-3 text-sm">In Vercel, open <strong>Project, Settings, Environment Variables</strong> and add:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li><code>VITE_SUPABASE_URL</code> and <code>SUPABASE_URL</code></li>
          <li><code>VITE_SUPABASE_ANON_KEY</code> and <code>SUPABASE_ANON_KEY</code></li>
          <li><code>SUPABASE_SERVICE_ROLE_KEY</code></li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">Then redeploy. Leave <code>VITE_API_BASE_URL</code> empty.</p>
      </div>
    </div>
  );
}
