// Global auth gate for Cloudflare Pages Functions.
// Public: home, about, library, login, signup, 404, static assets, auth APIs.
// Everything else requires a signed-in session.
import { readCookie } from './api/_util.js';

const PUBLIC_EXACT = new Set([
  '/', '/index.html', '/about', '/about/', '/library', '/library/',
  '/login', '/login/', '/signup', '/signup/', '/404', '/404.html',
  '/robots.txt', '/favicon.ico', '/manifest.json', '/site.webmanifest',
  '/auth-nav.js', '/medcore-sync.js', '/studyverse.js', '/studyverse.css'
]);
const PUBLIC_PREFIX = ['/assets/', '/images/', '/img/', '/fonts/'];
function isPublicFile(pathname) {
  // allow common static root files used by public pages; keep /bank/* and data private
  return /^\/[A-Za-z0-9._-]+\.(?:css|js|map|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|otf|txt|xml)$/.test(pathname);
}

function isPublic(pathname) {
  if (PUBLIC_EXACT.has(pathname)) return true;
  for (const p of PUBLIC_PREFIX) if (pathname.startsWith(p)) return true;
  if (isPublicFile(pathname) && !pathname.startsWith('/bank/')) return true;
  if (pathname.startsWith('/api/login') || pathname.startsWith('/api/register') ||
      pathname.startsWith('/api/me') || pathname.startsWith('/api/logout')) return true;
  return false;
}

async function isSignedIn(request, env) {
  const token = readCookie(request);
  if (!token) return false;
  try {
    const row = await env.medcore_db.prepare('SELECT expires_at FROM sessions WHERE token=?').bind(token).first();
    return !!(row && row.expires_at > Date.now());
  } catch { return false; }
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const path = url.pathname;
  if (path === '/faq' || path === '/faq/' || path === '/faq/index.html') {
    return Response.redirect(new URL('/about/', url), 301);
  }
  if (isPublic(path)) return next();

  const ok = await isSignedIn(request, env);
  if (ok) return next();

  const accept = request.headers.get('Accept') || '';
  const wantsJson = accept.includes('application/json') || url.searchParams.get('fmt') === 'json' || path.startsWith('/api/');
  if (wantsJson) {
    return new Response(JSON.stringify({ ok: false, error: 'Sign in required.' }), {
      status: 401,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
    });
  }
  return new Response(null, {
    status: 302,
    headers: {
      'Location': '/login?next=' + encodeURIComponent(path + url.search),
      'Cache-Control': 'no-store, max-age=0'
    }
  });
}
