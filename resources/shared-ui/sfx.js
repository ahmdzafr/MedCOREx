/* ============================================================
   MedCoreX · shared UI · timer sound effects
   Synthesised with the Web Audio API — no audio files to ship.
   The preference is remembered locally and shared by every app.
   Usage: SFX.play() · SFX.pause() · SFX.reset() · SFX.tick()
          SFX.toggle() → returns true when muted
   ============================================================ */
(function () {
  'use strict';
  if (window.SFX) return;

  var KEY = 'medcorex.sfx';
  var muted = false;
  try { muted = localStorage.getItem(KEY) === '1'; } catch (e) {}

  var ctx = null;
  function audio() {
    if (muted) return null;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!ctx) { try { ctx = new C(); } catch (e) { return null; } }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }

  // one short tone; start/dur in seconds, offset from now
  function tone(freq, start, dur, gain, type) {
    var c = audio();
    if (!c) return;
    var t0 = c.currentTime + start;
    var osc = c.createOscillator();
    var amp = c.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp);
    amp.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  window.SFX = {
    get muted() { return muted; },

    /* start: two steps up */
    play: function () {
      tone(620, 0, 0.10, 0.055, 'triangle');
      tone(930, 0.085, 0.16, 0.05, 'triangle');
    },
    /* pause: two steps down */
    pause: function () {
      tone(700, 0, 0.09, 0.045, 'triangle');
      tone(460, 0.07, 0.17, 0.04, 'triangle');
    },
    /* reset: two equal blips, drier */
    reset: function () {
      tone(520, 0, 0.055, 0.035, 'square');
      tone(520, 0.075, 0.055, 0.028, 'square');
    },
    /* five-minute mark: barely-there tick */
    tick: function () {
      tone(1240, 0, 0.035, 0.016, 'sine');
    },
    /* the correct answer: a small, quick lift */
    good: function () {
      tone(784, 0, 0.07, 0.04, 'sine');
      tone(1046, 0.065, 0.12, 0.035, 'sine');
    },
    /* the wrong answer: a falling pair, soft */
    bad: function () {
      tone(392, 0, 0.09, 0.04, 'sine');
      tone(294, 0.08, 0.16, 0.035, 'sine');
    },
    /* flip the preference; confirms with a blip when unmuting */
    toggle: function () {
      muted = !muted;
      try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch (e) {}
      if (!muted) tone(880, 0, 0.07, 0.045, 'triangle');
      return muted;
    }
  };
})();
