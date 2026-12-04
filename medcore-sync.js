/* Sync browser progress with the signed-in account. */
(function () {
  'use strict';

  const prefixes = ['medcorex.qb', 'medcore.qb.v2', 'medcore.qb', 'medcore_qb',
    'ts-prog-2', 'ts-session-2', 'medcore.', 'adversary.'];
  const syncable = key => prefixes.some(prefix => key.startsWith(prefix));
  const MED = window.MEDCORE = window.MEDCORE || {};
  const pending = new Map();
  let ready = false;
  let sending = false;
  let timer;
  let failures = 0;

  function schedule(delay = 1500) {
    clearTimeout(timer);
    if (ready && pending.size && !sending) timer = setTimeout(push, delay);
  }

  async function push() {
    clearTimeout(timer);
    if (!ready || !pending.size || sending) return;

    const sent = new Map(pending);
    const body = JSON.stringify({ data: Object.fromEntries(sent) });
    sending = true;
    try {
      const response = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body,
        keepalive: new Blob([body]).size <= 60 * 1024
      });
      if (response.status === 401 || response.status === 403) {
        ready = false;
        return;
      }
      if (!response.ok) throw new Error('Could not sync progress.');

      for (const [key, value] of sent) {
        if (pending.get(key) === value) pending.delete(key);
      }
      failures = 0;
    } catch {
      failures++;
    } finally {
      sending = false;
      if (failures <= 4) schedule(failures ? 1500 * 2 ** failures : 1500);
    }
  }

  function markChanged(key, value) {
    pending.set(key, value);
    failures = 0;
    schedule();
  }

  // Intercept normal local writes. Pulls use the original method so that
  // values read from the server don't automatically become upload work.
  const setItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    if (this !== localStorage || typeof key !== 'string' || !syncable(key)) {
      return setItem.call(this, key, value);
    }
    const previous = this.getItem(key);
    setItem.call(this, key, value);
    const current = this.getItem(key);
    if (current !== previous) markChanged(key, current);
  };

  window.addEventListener('pagehide', push);
  window.addEventListener('online', function () {
    failures = 0;
    schedule();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) push();
  });

  function merge(base, incoming) {
    if (Array.isArray(base) && Array.isArray(incoming)) {
      const seen = new Set(base.map(value => JSON.stringify(value)));
      return base.concat(incoming.filter(value => {
        const serialized = JSON.stringify(value);
        if (seen.has(serialized)) return false;
        seen.add(serialized);
        return true;
      }));
    }
    if (isRecord(base) && isRecord(incoming)) {
      return Object.fromEntries([
        ...Object.entries(base),
        ...Object.entries(incoming).map(([key, value]) => [
          key, Object.hasOwn(base, key) ? merge(base[key], value) : value
        ])
      ]);
    }
    if (typeof base === 'number' && typeof incoming === 'number') {
      return Math.max(base, incoming);
    }
    return incoming;
  }

  const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);

  function reconcile(remote) {
    const keys = new Set(Object.keys(remote).filter(syncable));
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key && syncable(key)) keys.add(key);
    }
    for (const key of keys) {
      const local = localStorage.getItem(key);
      const account = remote[key];
      if (typeof account !== 'string') {
        if (local !== null) pending.set(key, local);
        continue;
      }

      let resolved = account;
      if (local !== null && local !== account) {
        try {
          const base = JSON.parse(account);
          const incoming = JSON.parse(local);
          if (isRecord(base) && isRecord(incoming)) {
            resolved = JSON.stringify(merge(base, incoming));
          } else if (pending.has(key)) {
            resolved = local;
          }
        } catch {
          if (pending.has(key)) resolved = local;
        }
      }
      if (local !== resolved) setItem.call(localStorage, key, resolved);
      if (resolved !== account) pending.set(key, resolved);
      else pending.delete(key);
    }
    document.dispatchEvent(new CustomEvent('medcore:synced'));
  }

  MED.getSession = function () {
    return MED.session ||= fetch('/api/me').then(response => response.json());
  };

  async function start() {
    try {
      const session = await MED.getSession();
      if (!session?.ok || !session.user) return;
      MED.user = session.user;

      const response = await fetch('/api/progress');
      if (response.ok) {
        const result = await response.json();
        if (result?.ok && isRecord(result.data)) reconcile(result.data);
      }
    } catch {
      // Local progress remains available if the account service is unreachable.
    } finally {
      ready = !!MED.user;
      schedule();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
