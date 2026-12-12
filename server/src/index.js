import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import publicRoutes from './routes/public.js';
import institutions from './routes/institutions.js';
import members from './routes/members.js';
import people from './routes/people.js';
import structure from './routes/structure.js';
import categories from './routes/categories.js';
import incidents from './routes/incidents.js';
import scoring from './routes/scoring.js';
import notifications from './routes/notifications.js';
import auditRoutes from './routes/audit.js';
import reports from './routes/reports.js';
import profiles from './routes/profiles.js';
import dashboard from './routes/dashboard.js';
import portals from './routes/portals.js';
import platform from './routes/platform.js';
import authRelay from './routes/authRelay.js';
import { requireAuth } from './middleware/auth.js';
import { isPlatformOwner } from './middleware/auth.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use('/api/auth-relay', authRelay);
app.use(express.json({ limit: '6mb' })); // base64 evidence uploads (4MB files ≈ 5.4MB encoded)

// Request log for failures only (quiet when everything works). Every 5xx, and every unusually slow request,
// leaves ONE line in the Vercel runtime logs with the route, status and time, so problems are findable.
// It never logs bodies, headers or tokens.
app.use((req, res, next) => {
  const started = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - started;
    if (res.statusCode >= 500) console.error(`[api] ${res.statusCode} ${req.method} ${req.originalUrl.split('?')[0]} ${ms}ms`);
    else if (ms > 4000) console.warn(`[api] slow ${req.method} ${req.originalUrl.split('?')[0]} ${ms}ms`);
  });
  next();
});

app.get('/health', (_req, res) => res.json({ ok: true, service: 'discipline-management-api' }));

app.use('/api/public', publicRoutes);

app.use('/api', requireAuth);
app.use('/api/institutions', institutions);
app.use('/api/institutions', members);
app.use('/api/profiles', profiles);
app.use('/api/notifications', notifications);
app.use('/api/people', people);
app.use('/api/structure', structure);
app.use('/api/categories', categories);
app.use('/api/incidents', incidents);
app.use('/api/scoring', scoring);
app.use('/api/audit-logs', auditRoutes);
app.use('/api/reports', reports);
app.use('/api/dashboard', dashboard);
app.use('/api/portals', portals);
app.use('/api/platform', platform);

app.use((_req, res) => res.status(404).json({ error: 'Not found.' }));

app.use((err, req, res, _next) => {
  // Mistakes made by the caller are not server faults: answer them correctly and keep them out of the error log.
  if (err?.type === 'entity.too.large') return res.status(413).json({ error: 'That upload is too large. The limit is about 4 MB per file.' });
  if (err?.type === 'entity.parse.failed' || err instanceof SyntaxError) return res.status(400).json({ error: 'The request could not be read. Please try again.' });
  console.error(`[api] unhandled ${req.method} ${req.originalUrl.split('?')[0]}:`, err?.stack || err?.message || err);
  if (res.headersSent) return;
  res.status(500).json({ error: 'Something went wrong on our side. Please try again.' });
});

const port = process.env.PORT || 3000;
if (process.env.VERCEL !== '1') {
  app.listen(port, () => console.log(`Discipline Management API listening on port ${port}`));
}
export default app;
