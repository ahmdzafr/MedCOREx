import { json, bad, options, cors, keyholeOk } from '../_util.js';

export const onRequestOptions = () => options();

// POST /api/keyhole/codes  { codes: ["..."] }  -> inserts signup codes (admin only, keyhole)
export async function onRequestPost({ request, env }) {
  if (!keyholeOk(request, env)) return bad('Unauthorized.', 401);
  let body;
  try { body = await request.json(); } catch { return bad('invalid json'); }
  const codes = Array.isArray(body.codes) ? body.codes : [];
  const clean = [...new Set(codes.map(c => String(c || '').trim()).filter(Boolean))];
  if (!clean.length) return bad('codes array required');

  await env.medcore_db.prepare(
    'CREATE TABLE IF NOT EXISTS signup_codes (code TEXT PRIMARY KEY, user_id TEXT, claimed_at INTEGER, created_at INTEGER)'
  ).run();

  let inserted = 0;
  const now = Date.now();
  for (const code of clean) {
    const r = await env.medcore_db.prepare(
      'INSERT OR IGNORE INTO signup_codes (code, user_id, claimed_at, created_at) VALUES (?, NULL, NULL, ?)'
    ).bind(code, now).run();
    if (r && r.meta && r.meta.changes) inserted += r.meta.changes;
  }
  return json({ ok: true, inserted, total: clean.length }, 200, cors());
}

// GET /api/keyhole/codes -> list code status (no secrets in git; admin only)
export async function onRequestGet({ request, env }) {
  if (!keyholeOk(request, env)) return bad('Unauthorized.', 401);
  await env.medcore_db.prepare(
    'CREATE TABLE IF NOT EXISTS signup_codes (code TEXT PRIMARY KEY, user_id TEXT, claimed_at INTEGER, created_at INTEGER)'
  ).run();
  const rows = await env.medcore_db.prepare(
    'SELECT code, user_id, claimed_at, created_at FROM signup_codes ORDER BY created_at ASC, code ASC'
  ).all();
  const results = (rows && rows.results || []).map(r => ({ code: r.code, claimed: !!r.user_id, user_id: r.user_id, claimed_at: r.claimed_at }));
  return json({ ok: true, codes: results }, 200, cors());
}
