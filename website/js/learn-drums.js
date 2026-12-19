// NXTSND · LEARN · Erste Stunde: Drums  [Claude – KI-Partner, 19.12.2026]
// Mireks Wahl „B“: Die Lektionen laufen selbständig auf der Seite, unabhängig vom Studio.
// Eigenes kleines Raster (4 Reihen × 16 Schritte) und eigener Klang (Web Audio, keine Dateien).
// Am Ende führt ein Knopf zum Üben in DRUM. Bricht etwas im Studio, läuft der Lehrgang trotzdem.
//
// Neue Lektion: unten in LESSONS einen Eintrag ergänzen (start = Muster am Anfang, steps = Schritte).
// Fortschritt bleibt im Browser: Schlüssel nxtsnd_learn_progress_v1.

(function () {
  var tr = NXT.tr, el = NXT.el, button = NXT.button, link = NXT.link;
  var PROGRESS_KEY = 'nxtsnd_learn_progress_v1';
  var BPM = 120;
  var ROWS = ['Kick', 'Snare', 'Hi-Hat', 'Clap'];

  var FOUR = [0, 4, 8, 12], BACK = [4, 12], OFF = [2, 6, 10, 14];
  var ALL = []; for (var i = 0; i < 16; i++) ALL.push(i);

  // ---------- Lektionen ----------
  // Schritt mit "cell": [Reihe, Schritt] muss an sein. Schritt mit "play": Play muss laufen.
  var LESSONS = [
    { id: 'four',
      title: ['Four on the floor', 'Four on the floor'],
      goal: ['Put the Kick on 1, 5, 9 and 13. This is the heartbeat of dance music.',
             'Kick auf 1, 5, 9 und 13. Das ist der Herzschlag der Tanzmusik.'],
      start: [[], [], [], []],
      steps: [
        { cell: [0, 0], text: ['Tap the first square.', 'Tippe auf das erste Feld.'],
          why: ['The top row is the kick drum: the deep "boom". Tap a square again to take it away.',
                'Die oberste Reihe ist die Kick-Drum: das tiefe „Bumm“. Nochmal tippen nimmt die Note weg.'] },
        { cell: [0, 4], text: ['Now tap square 5.', 'Jetzt Feld 5.'],
          why: ['Count the squares from the left: 1, 2, 3, 4, 5.', 'Zähle die Felder von links: 1, 2, 3, 4, 5.'] },
        { cell: [0, 8], text: ['Now square 9.', 'Jetzt Feld 9.'] },
        { cell: [0, 12], text: ['And square 13.', 'Und Feld 13.'] },
        { play: true, text: ['Press Play.', 'Drücke Play.'],
          why: ['Four kicks in a row: "four on the floor". It is the heartbeat of dance music.',
                'Vier Kicks gleichmäßig: „four on the floor“. Der Herzschlag der Tanzmusik.'] }
      ] },
    { id: 'backbeat',
      title: ['Backbeat', 'Backbeat'],
      goal: ['Snare on squares 5 and 13.', 'Snare auf Feld 5 und 13.'],
      start: [FOUR, [], [], []],
      steps: [
        { cell: [1, 4], text: ['Tap square 5 in the second row.', 'Tippe Feld 5 in der zweiten Reihe.'],
          why: ['The second row is the snare: the sharp "tschak". It answers the kick.',
                'Die zweite Reihe ist die Snare: das helle „Tschak“. Sie antwortet der Kick.'] },
        { cell: [1, 12], text: ['Now square 13.', 'Jetzt Feld 13.'] },
        { play: true, text: ['Press Play.', 'Drücke Play.'],
          why: ['Boom – tschak – boom – tschak. The snare on 2 and 4 of the bar is called the backbeat.',
                'Bumm – Tschak – Bumm – Tschak. Die Snare auf Schlag 2 und 4 heißt Backbeat.'] }
      ] },
    { id: 'hats',
      title: ['Hi-hats in between', 'Hi-Hats dazwischen'],
      goal: ['Hi-hat on 3, 7, 11 and 15.', 'Hi-Hat auf 3, 7, 11 und 15.'],
      start: [FOUR, BACK, [], []],
      steps: [
        { cell: [2, 2], text: ['Tap square 3 in the third row.', 'Tippe Feld 3 in der dritten Reihe.'],
          why: ['The hi-hat plays between two kicks: boom – tss – boom – tss.',
                'Die Hi-Hat spielt zwischen zwei Kicks: Bumm – tss – Bumm – tss.'] },
        { cell: [2, 6], text: ['Now square 7.', 'Jetzt Feld 7.'] },
        { cell: [2, 10], text: ['Now square 11.', 'Jetzt Feld 11.'] },
        { cell: [2, 14], text: ['And square 15.', 'Und Feld 15.'] },
        { play: true, text: ['Press Play.', 'Drücke Play.'],
          why: ['Kick, snare and offbeat hi-hat: this is the basic house beat.',
                'Kick, Snare und Hi-Hat dazwischen: Das ist der Grund-Beat von House.'] }
      ] },
    { id: 'swing', ear: true,
      title: ['Ear game: swing', 'Hör-Spiel: Swing'],
      goal: ['Which one bounces more?', 'Welcher Beat federt mehr?'],
      start: [FOUR, BACK, ALL, []],
      steps: [
        { quiz: true, text: ['Listen to A and B. Which one bounces?', 'Hör dir A und B an. Welcher federt?'],
          why: ['Swing = every second hi-hat comes a little late. It bounces.',
                'Swing = jede zweite Hi-Hat kommt ein bisschen später. Dann federt es.'] }
      ] }
  ];

  // ---------- Fortschritt ----------
  function readProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveDone(id) {
    var p = readProgress();
    p.done = p.done || {};
    p.done[id] = true;
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch (e) {}
  }
  function isDone(id) { var p = readProgress(); return !!(p.done && p.done[id]); }

  // ---------- Klang (Web Audio, alles im Browser erzeugt) ----------
  var ctx = null, noiseBuf = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function noise(t, dur, type, freq, gain) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    var g = ctx.createGain();
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(ctx.destination);
    src.start(t); src.stop(t + dur + 0.02);
  }
  function hit(row, t) {
    if (!audio()) return;
    t = t || ctx.currentTime;
    if (row === 0) {            // Kick
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.4);
    } else if (row === 1) {     // Snare
      noise(t, 0.16, 'highpass', 1200, 0.45);
      var o2 = ctx.createOscillator(), g2 = ctx.createGain();
      o2.frequency.value = 190;
      g2.gain.setValueAtTime(0.35, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      o2.connect(g2); g2.connect(ctx.destination); o2.start(t); o2.stop(t + 0.12);
    } else if (row === 2) {     // Hi-Hat
      noise(t, 0.05, 'highpass', 7000, 0.28);
    } else {                    // Clap: drei kurze Stöße
      [0, 0.012, 0.024].forEach(function (d) { noise(t + d, 0.09, 'bandpass', 1500, 0.4); });
    }
  }

  // ---------- Sequenzer ----------
  var pattern = [[], [], [], []];
  var listenToken = 0;
  var playing = false, swing = 0, step = 0, nextTime = 0, timer = null;
  var onTick = function () {}, onPlayChange = function () {};
  function stepDur() { return 60 / BPM / 4; }
  function schedule() {
    while (nextTime < ctx.currentTime + 0.1) {
      var t = nextTime + (step % 2 ? swing * stepDur() : 0);
      for (var r = 0; r < 4; r++) if (pattern[r].indexOf(step) !== -1) hit(r, t);
      (function (s, when) { setTimeout(function () { onTick(s); }, Math.max(0, (when - ctx.currentTime) * 1000)); })(step, t);
      nextTime += stepDur();
      step = (step + 1) % 16;
    }
  }
  function play() {
    if (!audio()) return;
    if (playing) return;
    playing = true; step = 0; nextTime = ctx.currentTime + 0.05;
    timer = setInterval(schedule, 25); schedule();
    onPlayChange();
  }
  function stop() {
    if (!playing) return;
    playing = false; clearInterval(timer); timer = null;
    onTick(-1); onPlayChange();
  }

  // ---------- Ansicht ----------
  var state = { lesson: 0, step: 0, done: false, quizSide: 'A', heard: {}, wrong: false };

  function copy(p) { return p.map(function (r) { return r.slice(); }); }
  function has(row, s) { return pattern[row].indexOf(s) !== -1; }

  function startLesson(i) {
    stop();
    swing = 0;
    var L = LESSONS[i];
    state = { lesson: i, step: 0, done: false, quizSide: Math.random() < 0.5 ? 'A' : 'B', heard: {}, wrong: false };
    pattern = copy(L.start);
    draw();
  }

  function check() {
    var L = LESSONS[state.lesson];
    while (!state.done && state.step < L.steps.length) {
      var s = L.steps[state.step];
      var ok = s.cell ? has(s.cell[0], s.cell[1]) : s.play ? playing : false;
      if (!ok) break;
      state.step++;
    }
    if (!state.done && state.step >= L.steps.length) finish();
  }
  function finish() {
    state.done = true;
    saveDone(LESSONS[state.lesson].id);
  }

  var root, grid, cells = [];
  function render(container) {
    root = el('section', 'ld', null, container);
    root.id = 'erste-stunde';
    draw();
  }

  function draw() {
    if (!root) return;
    root.replaceChildren();
    var L = LESSONS[state.lesson];

    var head = el('div', 'ld-head', null, root);
    el('div', 'eyebrow', tr('First lesson · Drums', 'Erste Stunde · Drums'), head);
    el('p', 'ld-intro', tr('Learn by doing: tap the squares, press Play, listen. Runs right here, no studio needed.',
                           'Lernen durch Machen: Felder antippen, Play drücken, zuhören. Läuft direkt hier, ohne Studio.'), head);

    // Lektionen-Leiste
    var bar = el('div', 'ld-lessons', null, root);
    LESSONS.forEach(function (x, i) {
      var b = button('ld-pill' + (i === state.lesson ? ' on' : '') + (isDone(x.id) ? ' ok' : ''),
        (isDone(x.id) ? '✓ ' : (i + 1) + ' · ') + tr(x.title[0], x.title[1]), function () { startLesson(i); }, bar);
      b.setAttribute('aria-pressed', i === state.lesson);
    });

    var box = el('div', 'card ld-box', null, root);
    el('h2', '', tr(L.title[0], L.title[1]), box);
    el('p', 'ld-goal', tr(L.goal[0], L.goal[1]), box);

    // aktueller Schritt
    var cur = L.steps[Math.min(state.step, L.steps.length - 1)];
    var say = el('div', 'ld-say' + (state.done ? ' done' : ''), null, box);
    if (state.done) {
      el('b', '', tr('Done! ✓', 'Geschafft! ✓'), say);
      el('span', '', L.ear ? tr('Right, that one had swing.', 'Richtig, der hatte Swing.')
                           : tr('Keep listening, or go on to the next lesson.', 'Hör noch etwas zu, oder weiter zur nächsten Lektion.'), say);
    } else {
      el('span', 'ld-count', (state.step + 1) + '/' + L.steps.length, say);
      el('b', '', tr(cur.text[0], cur.text[1]), say);
      if (state.wrong) el('span', 'ld-wrong', tr('Almost! Listen again to the hi-hats. One bounces, the other one is straight.',
                                                  'Fast! Hör nochmal auf die Hi-Hats. Einer federt, der andere ist gerade.'), say);
    }
    if (!state.done && cur.why) {
      var d = el('details', 'ld-why', null, box);
      el('summary', '', tr('Why?', 'Warum?'), d);
      el('p', '', tr(cur.why[0], cur.why[1]), d);
    }

    if (L.ear) drawQuiz(box, L); else drawGrid(box, cur);

    // Weiter / Studio
    var acts = el('div', 'row ld-acts', null, box);
    if (state.done && state.lesson < LESSONS.length - 1) {
      button('btn primary', tr('Next lesson →', 'Nächste Lektion →'), function () { startLesson(state.lesson + 1); }, acts);
    }
    if (state.done && state.lesson === LESSONS.length - 1) {
      var fin = el('div', 'ld-final', null, box);
      el('b', '', tr('First lesson done! Now try it on the real drum machine.', 'Erste Stunde geschafft! Jetzt an der echten Drum Machine üben.'), fin);
      var r = el('div', 'row', null, fin);
      link('btn primary', tr('Practice in DRUM now →', 'Jetzt in DRUM üben →'), '../Drum.html', r);
      link('btn', tr('Open the studio', 'Studio öffnen'), '../Studio.html', r);
    }
    if (!L.ear) {
      button('btn', tr('Start again', 'Nochmal von vorn'), function () { startLesson(state.lesson); }, acts);
    }
  }

  function drawGrid(box, cur) {
    var tools = el('div', 'row ld-tools', null, box);
    var pb = button('btn' + (playing ? ' on' : ''), playing ? '■ Stop' : '▶ Play', function () {
      if (playing) stop(); else play();
      check(); draw();
    }, tools);
    pb.setAttribute('data-learn', 'play');
    var target = !state.done && cur.play ? 'play' : null;
    if (target) pb.classList.add('ld-target');

    grid = el('div', 'ld-grid', null, box);
    cells = [];
    el('span', 'ld-corner', '', grid);
    for (var s = 0; s < 16; s++) el('span', 'ld-num' + (s % 4 === 0 ? ' beat' : ''), String(s + 1), grid);
    ROWS.forEach(function (name, r) {
      el('span', 'ld-row', name, grid);
      cells[r] = [];
      for (var s2 = 0; s2 < 16; s2++) (function (row, st) {
        var c = button('ld-cell' + (st % 4 === 0 ? ' beat' : '') + (has(row, st) ? ' on' : ''), '', function () {
          var i = pattern[row].indexOf(st);
          if (i === -1) { pattern[row].push(st); hit(row); } else pattern[row].splice(i, 1);
          check(); draw();
        }, grid);
        c.setAttribute('aria-label', name + ' ' + tr('step', 'Schritt') + ' ' + (st + 1));
        c.setAttribute('aria-pressed', has(row, st));
        if (!state.done && cur.cell && cur.cell[0] === row && cur.cell[1] === st) c.classList.add('ld-target');
        cells[row][st] = c;
      })(r, s2);
    });
  }

  function drawQuiz(box) {
    var q = el('div', 'ld-quiz', null, box);
    ['A', 'B'].forEach(function (side) {
      var col = el('div', 'ld-side', null, q);
      el('div', 'ld-letter', side, col);
      button('btn', '▶ ' + tr('Listen', 'Anhören') + ' ' + side, function () {
        stop();
        swing = side === state.quizSide ? 0.38 : 0;
        state.heard[side] = true;
        play();
        var token = ++listenToken;
        setTimeout(function () { if (token === listenToken) { stop(); draw(); } }, 4200);
        draw();
      }, col);
      var pick = button('btn' + (state.heard.A && state.heard.B ? ' primary' : ''), tr('This one bounces', 'Der federt'), function () {
        stop(); listenToken++;
        if (side === state.quizSide) { state.wrong = false; finish(); }
        else { state.wrong = true; }
        draw();
      }, col);
      if (!(state.heard.A && state.heard.B) && !state.done) { pick.disabled = true; pick.title = tr('Listen to both first', 'Erst beide anhören'); }
    });
    if (playing) button('btn small', '■ Stop', function () { stop(); draw(); }, box);
  }

  // Lauflicht: zeigt den Schritt, der gerade spielt
  onTick = function (s) {
    if (!cells.length) return;
    cells.forEach(function (row) { row.forEach(function (c, i) { c.classList.toggle('now', i === s); }); });
  };
  onPlayChange = function () {};

  window.NXT_LEARN_DRUMS = { render: function (container) { render(container); }, lessons: LESSONS, stop: stop };
})();
