/* ============================================================
   MedCoreX · shared Labs panel — resources/shared-labs/labs.js
   Loads on any MCQ solver. Finds the practice toolbar (or falls
   back to a floating button), injects a "Labs" trigger, and opens
   a modal of adult reference ranges: categorised, searchable,
   sex-aware, with conventional ↔ SI units.
   Data lives in labs-data.js (window.LABS). Nothing here is
   hard-coded to a colour — the host page's tokens do the theming.
   ============================================================ */
(function () {
  'use strict';
  if (!window.LABS || !window.LABS.length) return;
  if (document.getElementById('labsDlg')) return;

  /* ---------- state ---------- */
  var S = { cat: window.LABS[0].id, q: '', sex: 'm', unit: 'c' };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(v) {
    if (v == null || isNaN(v)) return '';
    var a = Math.abs(v);
    var r = a >= 100 ? Math.round(v * 10) / 10 : a >= 10 ? Math.round(v * 100) / 100 : Math.round(v * 1000) / 1000;
    return String(r);
  }
  function toSI(t, v) {
    if (!t.si) return v;
    return t.si.fn === 'a1c' ? (v - 2.15) * 10.929 : v * t.si.f;
  }
  function conv(t, v) {
    if (v == null) return null;
    return S.unit === 'si' && t.si ? toSI(t, v) : v;
  }
  function rangeFor(t) {
    if (t.r !== undefined && t.r !== null) return t.r;
    if (t.r === null) return null;
    var r = S.sex === 'f' ? t.f : t.m;
    return r || t.m || t.f || null;
  }
  function unitFor(t) {
    return S.unit === 'si' && t.si ? t.si.u : t.u;
  }
  function rangeTxt(t) {
    var r = rangeFor(t);
    if (!r) return 'Assay-specific';
    var lo = conv(t, r[0]), hi = conv(t, r[1]);
    if (r[1] == null) return '≥ ' + num(lo);
    if (r[0] === 0 || r[0] == null) return '≤ ' + num(hi);
    return num(lo) + ' – ' + num(hi);
  }
  function critTxt(t) {
    var cr = t.cr;
    if (!cr) return '';
    if (cr[0] != null && cr[1] != null) return 'Critical: below ' + num(conv(t, cr[0])) + ' or above ' + num(conv(t, cr[1]));
    if (cr[0] != null) return 'Critical: below ' + num(conv(t, cr[0]));
    if (cr[1] != null) return 'Critical: above ' + num(conv(t, cr[1]));
    return '';
  }
  function bandsHTML(t) {
    if (!t.b) return '';
    var out = '', prev = null;
    for (var i = 0; i < t.b.length; i++) {
      var to = t.b[i][0], label = t.b[i][1], tone = t.b[i][2] || '';
      var cut;
      if (to == null) cut = '≥ ' + num(conv(t, prev));
      else cut = 'below ' + num(conv(t, to));
      out += '<li><span class="cut ' + esc(tone) + '">' + cut + '</span><span class="' + esc(tone) + '">' + esc(label) + '</span></li>';
      if (to != null) prev = to;
    }
    return '<ul class="labs-bands">' + out + '</ul>';
  }

  /* ---------- rows ---------- */
  function rowHTML(t) {
    var detail = '', bands = bandsHTML(t), crit = critTxt(t);
    if (t.lo) detail += '<p class="lo"><span class="k">Low means</span>' + esc(t.lo) + '</p>';
    if (t.hi) detail += '<p class="hi"><span class="k">High means</span>' + esc(t.hi) + '</p>';
    if (bands) detail += '<div><span class="k">Interpretation</span>' + bands + '</div>';
    if (crit) detail += '<span class="labs-crit">' + esc(crit) + '</span>';
    if (t.note) detail += '<p class="muted"><span class="k">Note</span>' + esc(t.note) + '</p>';
    return '<details class="labs-row">' +
      '<summary>' +
        '<span class="labs-t"><b>' + esc(t.n) + '</b><small>' + esc(t.ab || '') + '</small></span>' +
        '<span class="labs-v"><b>' + rangeTxt(t) + '</b><small>' + esc(unitFor(t)) + '</small></span>' +
      '</summary>' +
      (detail ? '<div class="labs-detail">' + detail + '</div>' : '') +
    '</details>';
  }

  function testsFor() {
    var q = S.q.trim().toLowerCase();
    if (q) {
      var parts = q.split(/\s+/);
      var hits = [];
      window.LABS.forEach(function (c) {
        c.t.forEach(function (t) {
          if (parts.every(function (p) { return t._hay.indexOf(p) >= 0; })) hits.push({ t: t, cat: c });
        });
      });
      return hits;
    }
    var cat = window.LABS.filter(function (c) { return c.id === S.cat; })[0] || window.LABS[0];
    return cat.t.map(function (t) { return { t: t, cat: cat }; });
  }

  /* ---------- build dialog ---------- */
  var dlg = document.createElement('dialog');
  dlg.id = 'labsDlg';
  dlg.setAttribute('aria-labelledby', 'labsTitle');
  dlg.innerHTML =
    '<div class="dhead"><h3 id="labsTitle">Lab reference ranges</h3>' +
      '<button class="icon-btn" type="button" data-labs-close aria-label="Close">✕</button></div>' +
    '<div class="labs-wrap">' +
      '<div class="labs-tools">' +
        '<label class="labs-find">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>' +
          '<input type="search" autocomplete="off" spellcheck="false" placeholder="Test, abbreviation or cause…" aria-label="Find a test">' +
        '</label>' +
        '<div class="labs-seg" role="group" aria-label="Reference sex">' +
          '<button type="button" data-sex="m" aria-pressed="true">Male</button>' +
          '<button type="button" data-sex="f" aria-pressed="false">Female</button>' +
        '</div>' +
        '<div class="labs-seg" role="group" aria-label="Units">' +
          '<button type="button" data-unit="c" aria-pressed="true">Lab units</button>' +
          '<button type="button" data-unit="si" aria-pressed="false">SI</button>' +
        '</div>' +
      '</div>' +
      '<div class="labs-main">' +
        '<nav class="labs-cats" aria-label="Lab panels"></nav>' +
        '<div class="labs-list" role="region" aria-live="polite"></div>' +
      '</div>' +
    '</div>' +
    '<div class="dfoot"><span class="labs-foot">Adult ranges · tap a row for causes</span>' +
      '<button class="btn ghost sm" type="button" data-labs-close>Close <kbd>Esc</kbd></button></div>';
  document.body.appendChild(dlg);

  var catsEl = dlg.querySelector('.labs-cats');
  var listEl = dlg.querySelector('.labs-list');
  var findEl = dlg.querySelector('.labs-find input');

  /* ---------- render ---------- */
  function renderCats() {
    catsEl.innerHTML = window.LABS.map(function (c, i) {
      var on = !S.q && c.id === S.cat;
      return '<button type="button" data-cat="' + esc(c.id) + '" aria-current="' + on + '">' +
        '<i style="background:var(--c' + (i % 4 + 1) + ')"></i><span>' + esc(c.name) + '</span></button>';
    }).join('');
  }
  function renderList() {
    var rows = testsFor();
    if (!rows.length) {
      listEl.innerHTML = '<div class="labs-empty">No test matches “' + esc(S.q) + '”. Try ALT, TSH or HbA1c.</div>';
      return;
    }
    if (S.q) {
      var groups = [], last = null;
      rows.forEach(function (r) {
        if (r.cat.id !== last) { groups.push({ cat: r.cat, rows: [] }); last = r.cat.id; }
        groups[groups.length - 1].rows.push(r.t);
      });
      listEl.innerHTML = groups.map(function (g) {
        return '<div class="labs-group-h">' + esc(g.cat.name) + '</div>' + g.rows.map(rowHTML).join('');
      }).join('');
    } else {
      listEl.innerHTML = rows.map(function (r) { return rowHTML(r.t); }).join('');
    }
  }
  function renderSeg() {
    dlg.querySelectorAll('[data-sex]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.sex === S.sex));
    });
    dlg.querySelectorAll('[data-unit]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.unit === S.unit));
    });
  }
  function render() { renderCats(); renderList(); renderSeg(); }

  /* ---------- events ---------- */
  catsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    S.cat = b.dataset.cat;
    S.q = '';
    findEl.value = '';
    render();
  });
  dlg.addEventListener('click', function (e) {
    if (e.target.closest('[data-labs-close]')) { dlg.close(); return; }
    var s = e.target.closest('[data-sex]');
    if (s) { S.sex = s.dataset.sex; render(); return; }
    var u = e.target.closest('[data-unit]');
    if (u) { S.unit = u.dataset.unit; render(); }
  });
  findEl.addEventListener('input', function () {
    S.q = findEl.value;
    render();
  });
  findEl.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { findEl.value = ''; S.q = ''; render(); }
  });
  dlg.addEventListener('close', function () {
    document.querySelectorAll('.labs-trigger').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- trigger mounting ---------- */
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 3h6"/><path d="M10 3v6.2L5.6 17a2.4 2.4 0 0 0 2 3.6h8.8a2.4 2.4 0 0 0 2-3.6L14 9.2V3"/><path d="M7.4 14h9.2"/></svg>';

  function open() {
    render();
    if (!dlg.open) dlg.showModal();
    setTimeout(function () { findEl.focus(); }, 30);
  }
  window.LabsPanel = { open: open, close: function () { dlg.close(); } };

  function mount() {
    if (document.querySelector('.labs-trigger') || document.querySelector('.labs-fab')) return;
    var bar = document.querySelector('.toolbar');
    if (bar) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn sm labs-trigger';
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = ICON + '<span>Labs</span><kbd>L</kbd>';
      btn.addEventListener('click', open);
      bar.appendChild(btn);
    } else {
      var fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'btn labs-fab';
      fab.setAttribute('aria-haspopup', 'dialog');
      fab.setAttribute('aria-expanded', 'false');
      fab.innerHTML = ICON + '<span>Labs</span>';
      fab.addEventListener('click', open);
      document.body.appendChild(fab);
    }
  }

  /* ---------- keyboard: L opens, nothing fires behind the modal ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key !== 'l' && e.key !== 'L') return;
    if (document.querySelector('dialog[open]')) return;
    if (!document.querySelector('.labs-trigger, .labs-fab')) return;
    e.preventDefault();
    open();
  });

  /* ---------- index the data once ---------- */
  window.LABS.forEach(function (c) {
    c.t.forEach(function (t) {
      t._cat = c.name;
      t._hay = [t.n, t.ab, t.lo, t.hi, t.note, c.name].join(' ').toLowerCase();
    });
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
