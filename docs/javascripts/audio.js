/*
 * Boutons d'écoute du guide.
 *
 * Dans le Markdown, un exemple sonore s'écrit comme un lien :
 *   [▶](#notes=Do,Mi,Sol)        notes une par une, puis ensemble (intervalles, accords)
 *   [▶](#melodie=Mi,Sol,La,Sol)  notes une par une (gammes, mélodies)
 *   [▶](#accords=C,G,Am,F)       suite d'accords plaqués
 *   [▶](#disto=Do3+Sol3)         accords plaqués avec un son de guitare saturée
 *   [▶](#arpege=C,G,Am,F)        suite d'accords joués en arpège
 *
 * Notes : noms français (Do, Ré, Mi♭, Fa#…), avec un chiffre d'octave facultatif (Do4 = Do du milieu).
 *   Sans chiffre, la note se place juste au-dessus de la précédente (notes, groupes d'accords)
 *   ou au plus près de la précédente (melodie).
 *   « 440Hz » joue une fréquence exacte, en son pur.
 *   Dans une mélodie, « ~Ré2 » ajoute un bourdon tenu pendant toute la mélodie.
 * Accords : soit un symbole (C, Am, G7, Cmaj7, B°, C+, Csus4…), soit des notes reliées par « + » (Do3+Mi4+Sol4).
 * Durée : « @0.6 » à la fin change la durée de chaque accord, en secondes.
 *
 * Son : piano enregistré (docs/audio/piano, Salamander Grand Piano, CC BY 3.0), chargé au premier clic.
 * Page ouverte en file:// : les mêmes MP3 sont lus dans audio/piano/samples.js (créé par hooks/piano.py).
 * Si les fichiers ne se chargent pas, un son de synthèse prend le relais.
 * Les fréquences en Hz restent en son pur, et le mode « disto » garde son son de guitare saturée.
 */
(function () {
  "use strict";

  var BASE = { do: 0, re: 2, mi: 4, fa: 5, sol: 7, la: 9, si: 11 };
  var LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var QUALITIES = {
    "": [0, 4, 7], "m": [0, 3, 7], "°": [0, 3, 6], "dim": [0, 3, 6], "+": [0, 4, 8], "aug": [0, 4, 8],
    "5": [0, 7, 12], "7": [0, 4, 7, 10], "maj7": [0, 4, 7, 11], "Δ": [0, 4, 7, 11], "m7": [0, 3, 7, 10],
    "m7♭5": [0, 3, 6, 10], "m7b5": [0, 3, 6, 10], "ø": [0, 3, 6, 10], "°7": [0, 3, 6, 9], "dim7": [0, 3, 6, 9],
    "sus2": [0, 2, 7], "sus4": [0, 5, 7], "add9": [0, 4, 7, 14], "m9": [0, 3, 7, 10, 14],
    "maj9": [0, 4, 7, 11, 14], "9": [0, 4, 7, 10, 14]
  };
  var MODES = ["notes", "melodie", "accords", "disto", "arpege"];

  function strip(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function accidental(a) { return a === "#" ? 1 : (a === "♭" || a === "b") ? -1 : 0; }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  /* Une note française. placement : "up" (juste au-dessus) ou "near" (au plus près). */
  function parseNote(tok, prev, placement) {
    var hz = tok.match(/^(\d+(?:\.\d+)?)hz$/i);
    if (hz) return { f: parseFloat(hz[1]), pure: true, midi: prev };
    var m = strip(tok).match(/^(do|re|mi|fa|sol|la|si)(#|♭|b)?(\d)?$/);
    if (!m) throw new Error("Note inconnue : " + tok);
    var pc = BASE[m[1]] + accidental(m[2]);
    var midi;
    if (m[3] !== undefined) midi = 12 * (parseInt(m[3], 10) + 1) + pc;
    else if (prev == null) midi = 60 + pc;
    else {
      midi = prev + (((pc - prev) % 12) + 12) % 12;
      if (placement === "near" && midi - prev > 6) midi -= 12;
    }
    return { f: mtof(midi), midi: midi };
  }

  /* Un symbole d'accord (C, Am7…), ou null si ce n'en est pas un. */
  function parseChordSymbol(tok) {
    var m = tok.match(/^([A-G])(#|♭|b)?(.*)$/);
    if (!m || !Object.prototype.hasOwnProperty.call(QUALITIES, m[3])) return null;
    var root = 48 + LETTER[m[1]] + accidental(m[2]);
    if (root < 48) root += 12;
    if (root > 59) root -= 12;
    return { root: root, notes: QUALITIES[m[3]].map(function (i) { return root + i; }) };
  }

  /* Un accord : { notes: [...], bass: note ou null } */
  function parseGroup(tok, withBass) {
    var sym = parseChordSymbol(tok);
    if (sym) {
      return {
        notes: sym.notes.map(function (m) { return { f: mtof(m), midi: m }; }),
        bass: withBass ? { f: mtof(sym.root - 12), midi: sym.root - 12 } : null
      };
    }
    var prev = null;
    return {
      notes: tok.split("+").map(function (t) { var n = parseNote(t, prev, "up"); prev = n.midi; return n; }),
      bass: null
    };
  }

  /* ---------- Son ---------- */
  var ctx = null, master = null, voices = [];

  function audio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      var comp = ctx.createDynamicsCompressor();
      master = ctx.createGain();
      master.gain.value = 0.6;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function stopAll() {
    var t = ctx ? ctx.currentTime : 0;
    voices.forEach(function (o) { try { o.stop(t + 0.02); } catch (e) { /* déjà arrêté */ } });
    voices = [];
  }

  /* ---------- Piano enregistré (Salamander Grand Piano, une note sur trois) ---------- */
  var SCRIPT_SRC = document.currentScript ? document.currentScript.src : "";
  var SAMPLE_NAMES = ["C2", "Ds2", "Fs2", "A2", "C3", "Ds3", "Fs3", "A3", "C4", "Ds4", "Fs4", "A4", "C5", "Ds5", "Fs5", "A5", "C6"];
  var SAMPLE_PC = { C: 0, Ds: 3, Fs: 6, A: 9 };
  var samples = null, loading = null;

  /* En file://, fetch() est interdit : on charge les MP3 (en base64) par une balise <script>. */
  function loadEmbedded(base) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = new URL("samples.js", base).href;
      s.onload = function () { resolve(window.PIANO_MP3); };
      s.onerror = function () { reject(new Error("samples.js introuvable")); };
      document.head.appendChild(s);
    });
  }

  function fromBase64(text) {
    var bin = atob(text), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  function fetchSample(name, base) {
    return fetch(new URL(name + ".mp3", base))
      .then(function (r) { if (!r.ok) throw new Error(name + " : " + r.status); return r.arrayBuffer(); });
  }

  function loadSamples() {
    if (loading) return loading;
    loading = Promise.resolve().then(function () {
      var base = new URL("../audio/piano/", SCRIPT_SRC || window.location.href);
      var embedded = base.protocol === "file:" ? loadEmbedded(base) : Promise.resolve(null);
      return embedded.then(function (mp3) {
        return Promise.all(SAMPLE_NAMES.map(function (name) {
          var m = name.match(/^([A-Z]s?)(\d)$/);
          return Promise.resolve(mp3 ? fromBase64(mp3[name]) : fetchSample(name, base))
            .then(function (data) { return ctx.decodeAudioData(data); })
            .then(function (buffer) { return { midi: 12 * (parseInt(m[2], 10) + 1) + SAMPLE_PC[m[1]], buffer: buffer }; });
        }));
      });
    }).then(function (list) { samples = list; }, function (err) {
      // On garde le son de synthèse.
      console.warn("Sons de piano indisponibles, son de synthèse utilisé :", err);
      samples = [];
    });
    return loading;
  }

  function pianoNote(n, t, dur, vol) {
    var best = samples[0];
    samples.forEach(function (s) { if (Math.abs(s.midi - n.midi) < Math.abs(best.midi - n.midi)) best = s; });
    var src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = best.buffer;
    src.playbackRate.value = Math.pow(2, (n.midi - best.midi) / 12);
    // Gain réglé pour que le niveau moyen (RMS) du piano égale celui de la synthèse (mesuré sur Do4 : ×7,8).
    g.gain.setValueAtTime(vol * 7.5, t);
    g.gain.setValueAtTime(vol * 7.5, t + dur);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.4);
    src.connect(g);
    g.connect(master);
    src.start(t);
    src.stop(t + dur + 0.45);
    voices.push(src);
  }

  /* Une note : piano enregistré si possible, sinon synthèse ; son pur pour les fréquences en Hz. */
  function tone(n, t, dur, vol) {
    if (!n.pure && samples && samples.length && n.midi != null) return pianoNote(n, t, dur, vol);
    var g = ctx.createGain();
    if (n.pure) {
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.03);
      g.gain.setValueAtTime(vol, t + dur - 0.06);
      g.gain.linearRampToValueAtTime(0, t + dur);
    } else {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(vol * 0.3, t + Math.min(0.6, dur * 0.7));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
    }
    g.connect(master);
    var partials = n.pure ? [[1, 1]] : [[1, 1], [2, 0.45], [3, 0.2], [4, 0.1], [5, 0.05]];
    partials.forEach(function (p) {
      var o = ctx.createOscillator(), og = ctx.createGain();
      o.type = "sine";
      o.frequency.value = n.f * p[0];
      og.gain.value = p[1];
      o.connect(og);
      og.connect(g);
      o.start(t);
      o.stop(t + dur + 0.3);
      voices.push(o);
    });
  }

  function chord(notes, t, dur) {
    var vol = 0.32 / Math.sqrt(notes.length);
    notes.forEach(function (n) { tone(n, t, dur, vol); });
  }

  /* Accord de guitare saturée : les notes sont mélangées AVANT la distorsion, comme dans un ampli. */
  function distoChord(notes, t, dur) {
    var k = 60, size = 2048, curve = new Float32Array(size);
    for (var i = 0; i < size; i++) { var x = i * 2 / size - 1; curve[i] = (1 + k) * x / (1 + k * Math.abs(x)); }
    var pre = ctx.createGain(), shaper = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    pre.gain.value = 0.8;
    shaper.curve = curve;
    shaper.oversample = "4x";
    lp.type = "lowpass";
    lp.frequency.value = 3200;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.13, t + 0.01);
    g.gain.setValueAtTime(0.13, t + dur - 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.2);
    pre.connect(shaper); shaper.connect(lp); lp.connect(g); g.connect(master);
    notes.forEach(function (n) {
      var o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = n.f;
      o.connect(pre);
      o.start(t);
      o.stop(t + dur + 0.25);
      voices.push(o);
    });
  }

  /* ---------- Lecture d'un exemple : renvoie sa durée en secondes ---------- */
  function play(mode, content) {
    audio();
    stopAll();
    var t0 = ctx.currentTime + 0.05, t = t0;
    var step = null;
    var at = content.match(/@([\d.]+)$/);
    if (at) { step = parseFloat(at[1]); content = content.slice(0, at.index); }
    var toks = content.split(",").map(function (s) { return s.trim(); }).filter(Boolean);

    if (mode === "notes") {
      var prev = null, notes = toks.map(function (tk) { var n = parseNote(tk, prev, "up"); prev = n.midi; return n; });
      var pure = notes.some(function (n) { return n.pure; });
      var d = step || (pure ? 0.9 : 0.6);
      notes.forEach(function (n) { tone(n, t, d, 0.3); t += d; });
      t += 0.15;
      var hold = pure ? 3.5 : 2.0;
      chord(notes, t, hold);
      return t + hold - t0;
    }

    if (mode === "melodie") {
      var p = null, drones = [], mel = [];
      toks.forEach(function (tk) {
        if (tk.charAt(0) === "~") drones.push(parseNote(tk.slice(1), null, "up"));
        else { var n = parseNote(tk, p, "near"); p = n.midi; mel.push(n); }
      });
      var s = step || (mel.some(function (n) { return n.pure; }) ? 0.7 : 0.42);
      var total = mel.length * s + 0.6;
      drones.forEach(function (n) { tone(n, t, total, 0.18); });
      mel.forEach(function (n, i) { tone(n, t, i === mel.length - 1 ? 1.0 : s * 1.2, 0.3); t += s; });
      return total;
    }

    if (mode === "accords" || mode === "disto") {
      var dd = step || (mode === "disto" ? 1.6 : 1.1);
      toks.forEach(function (tk) {
        var gr = parseGroup(tk, mode === "accords");
        var all = gr.bass ? [gr.bass].concat(gr.notes) : gr.notes;
        if (mode === "disto") distoChord(all, t, dd - 0.1); else chord(all, t, dd);
        t += dd;
      });
      return t - t0 + 0.2;
    }

    if (mode === "arpege") {
      var sixteenth = step || 0.13;
      toks.forEach(function (tk) {
        var gr = parseGroup(tk, true);
        var cycle = gr.notes.concat([{ f: gr.notes[0].f * 2, midi: gr.notes[0].midi + 12 }]);
        if (gr.bass) tone(gr.bass, t, sixteenth * 8, 0.22);
        for (var i = 0; i < 8; i++) { tone(cycle[i % cycle.length], t, sixteenth * 1.5, 0.2); t += sixteenth; }
      });
      return t - t0 + 0.3;
    }
    throw new Error("Mode inconnu : " + mode);
  }

  /* ---------- Transformation des liens en boutons ---------- */
  var current = null;

  function makeButtons() {
    var links = document.querySelectorAll('a[href^="#"]');
    Array.prototype.forEach.call(links, function (a) {
      var raw = a.getAttribute("href").slice(1);
      try { raw = decodeURIComponent(raw); } catch (e) { /* laisser tel quel */ }
      var eq = raw.indexOf("=");
      if (eq < 0) return;
      var mode = raw.slice(0, eq), content = raw.slice(eq + 1);
      if (MODES.indexOf(mode) < 0) return;

      var b = document.createElement("button");
      b.type = "button";
      b.className = "jouer";
      var label = a.textContent.trim() || "▶";
      b.textContent = label;
      b.title = "Écouter : " + content.replace(/@[\d.]+$/, "").split(",").join(" · ");
      b.addEventListener("click", function () {
        if (current && current.btn === b) { stopAll(); reset(); return; }
        stopAll();
        reset();
        audio();
        var me = { btn: b, label: label, timer: null };
        current = me;
        b.classList.add("en-cours");
        b.textContent = label.replace("▶", "…"); // chargement du piano au premier clic
        return loadSamples().then(function () {
          if (current !== me) return; // un autre bouton a été cliqué entre-temps
          var dur;
          try { dur = play(mode, content); } catch (err) { console.error(err); b.title = String(err); reset(); return; }
          b.textContent = label.replace("▶", "■");
          me.timer = setTimeout(reset, dur * 1000);
        });
      });
      a.parentNode.replaceChild(b, a);
    });
  }

  function reset() {
    if (!current) return;
    clearTimeout(current.timer);
    current.btn.classList.remove("en-cours");
    current.btn.textContent = current.label;
    current = null;
  }

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(makeButtons);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", makeButtons);
  } else {
    makeButtons();
  }
})();
