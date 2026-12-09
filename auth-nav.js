/* ============================================================
   MedCoreX · auth-nav — the signed-in menu
   Loaded by every shell + stats. Swaps the nav "Sign in"
   anchor (#navAuth) for the account icon (hover / tap menu:
   Progress · Account · Sign out) and the footer anchor
   (#footAuth) for "Account" — only when /api/me says a
   session exists. Self-styled; the kit owns nothing here.
   ============================================================ */
(function () {
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var CSS = [
    '.navme{position:relative;display:inline-flex}',
    '.navme-btn{display:grid;place-items:center;width:44px;height:44px;padding:0;cursor:pointer;border:var(--bw) solid var(--ink);border-radius:var(--pill);background:var(--surface);color:var(--ink);transition:transform .18s ease,box-shadow .18s ease}',
    '.navme-btn:hover{transform:translateY(-2px);box-shadow:3px 3px 0 var(--ink)}',
    '.navme-menu{position:absolute;right:0;top:calc(100% + 9px);min-width:190px;background:var(--surface);border:var(--bw) solid var(--ink);border-radius:var(--radius);box-shadow:var(--shadow);overflow:hidden;z-index:70;display:none;flex-direction:column;text-transform:none;letter-spacing:normal}',
    '.navme:hover .navme-menu,.navme:focus-within .navme-menu,.navme.open .navme-menu{display:flex}',
    '.navme-menu a,.navme-menu button{margin:0;padding:12px 16px;text-align:left;text-decoration:none;font-weight:700;font-size:.92rem;font-family:inherit;background:none;border:0;border-bottom:var(--bw) solid var(--line);color:var(--ink);cursor:pointer;line-height:1.3}',
    '.navme-menu a:last-child,.navme-menu button:last-child{border-bottom:0}',
    '.navme-menu a:hover,.navme-menu button:hover{background:color-mix(in srgb,var(--c2) 45%,var(--surface))}',
    '.navme-menu .out{color:var(--bad)}',
    '.navme-menu .meta{padding:10px 16px 4px;font-size:.75rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em;opacity:.7;border-bottom:1px solid var(--line,rgba(0,0,0,.12))}'
  ].join('');

  function style() {
    if (document.getElementById('authNavCss')) return;
    var s = document.createElement('style');
    s.id = 'authNavCss';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build(user) {
    document.querySelectorAll('[data-auth-only]').forEach(function (el) { el.hidden = false; });
    var nav = document.getElementById('navAuth');
    if (nav) {
      var wrap = document.createElement('span');
      wrap.className = 'navme';
      wrap.tabIndex = 0;
      wrap.innerHTML =
        '<button type="button" class="navme-btn" aria-label="Account menu" aria-haspopup="true" aria-expanded="false">' +
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/></svg></button>' +
        '<div class="navme-menu" role="menu">' +
        '<span class="meta">Signed in as ' + esc(user.username || 'member') + '</span>' +
        '<a href="/stats" role="menuitem">Progress</a>' +
        '<a href="/account" role="menuitem">Account</a>' +
        '<a href="/library" role="menuitem">Library</a>' +
        '<button class="out" type="button" role="menuitem">Sign out</button>' +
        '</div>';
      nav.replaceWith(wrap);
      var btn = wrap.querySelector('.navme-btn');
      btn.addEventListener('click', function () {
        var open = wrap.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      wrap.querySelector('.out').addEventListener('click', function (e) {
        e.preventDefault();
        fetch('/api/logout', { method: 'POST' }).then(function () { location.href = '/'; });
      });
    }
    var foot = document.getElementById('footAuth');
    if (foot) { foot.textContent = 'Account'; foot.setAttribute('href', '/account'); }
  }

  function go() {
    style();
    var account = window.MEDCORE = window.MEDCORE || {};
    account.session = account.session || fetch('/api/me').then(function (r) { return r.json(); });
    account.session.then(function (j) {
      if (j && j.ok && j.user) build(j.user);
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
  else go();
})();
