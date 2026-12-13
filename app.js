/* إيطاليانو — تطبيق تعلّم الإيطالي لكيرو (B1). كل التقدم محلي على الجهاز. */
(function () {
  'use strict';

  var C = window.CONTENT;
  var KEY = 'italiano_v1';
  var IV = [1, 3, 7, 16, 35, 75, 150];
  var root = document.getElementById('root');
  var AUDIO = {};
  var MISSING = {};

  /* ---------------- utils ---------------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(iso, n) {
    var p = iso.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  var RECENT = [];
  function freshPick(arr, keyFn) {
    for (var t = 0; t < 12; t++) {
      var x = pick(arr);
      if (RECENT.indexOf(keyFn(x)) === -1) {
        RECENT.push(keyFn(x)); if (RECENT.length > 10) RECENT.shift(); return x;
      }
    }
    var y = pick(arr);
    RECENT.push(keyFn(y)); if (RECENT.length > 10) RECENT.shift();
    return y;
  }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[.,!?;:"«»()\[\]]/g, ' ')
      .replace(/\s+/g, ' ').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function norm2(s) { return norm(s).replace(/['’`]/g, ''); }
  function same(a, b) { return norm(a) === norm(b) || norm2(a) === norm2(b); }

  /* ---------------- audio ---------------- */
  function buildAudio() {
    C.vocab.forEach(function (v) { AUDIO['w_' + v.id] = v.it; });
    C.lessons.forEach(function (l) {
      var n = 0;
      l.rules.forEach(function (r) {
        r.ex.forEach(function (e) { n++; AUDIO['lx_' + l.id + '_' + n] = e.it; });
      });
    });
    C.dialogues.forEach(function (d) {
      d.lines.forEach(function (ln, i) { AUDIO['dl_' + d.id + '_' + (i + 1)] = ln.it; });
    });
    C.phrases.forEach(function (p) { AUDIO['ph_' + p.id] = p.it; });
  }

  function tts(text) {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'it-IT'; u.rate = 0.92; u.pitch = 1;
      var vs = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < vs.length; i++) {
        if (/^it/i.test(vs[i].lang)) { u.voice = vs[i]; break; }
      }
      window.speechSynthesis.speak(u);
    } catch (e) { /* صوت المتصفح مش متاح */ }
  }

  function speak(id) {
    var text = AUDIO[id];
    if (!text) return;
    if (MISSING[id]) { tts(text); return; }
    var a = new Audio('audio/' + id + '.mp3');
    var done = false;
    function fallback() {
      if (done) return;
      done = true; MISSING[id] = 1; tts(text);
    }
    a.addEventListener('error', fallback);
    try {
      var p = a.play();
      if (p && p.catch) p.catch(fallback);
    } catch (e) { fallback(); }
  }

  function playBtn(id, small) {
    var b = el('button', 'play' + (small ? ' sm' : ''), '▶');
    b.type = 'button';
    b.setAttribute('aria-label', 'اسمع النطق');
    b.addEventListener('click', function (ev) { ev.stopPropagation(); speak(id); });
    return b;
  }

  /* ---------------- state ---------------- */
  function blank() {
    return {
      v: 1,
      streak: { last: '', count: 0 },
      daily: { date: '', n: 0, goal: 20 },
      srs: {},
      lessons: {},
      stats: { ans: 0, ok: 0, days: {} },
      mistakes: [],
      newLimit: 10
    };
  }
  var state = blank();
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return;
      var b = blank();
      for (var k in b) if (!(k in s)) s[k] = b[k];
      state = s;
    } catch (e) { state = blank(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function streakNow() {
    var t = todayISO(), st = state.streak;
    if (!st.last) return 0;
    if (st.last === t || st.last === addDays(t, -1)) return st.count;
    return 0;
  }
  function bumpDay() {
    var t = todayISO();
    if (state.daily.date !== t) { state.daily.date = t; state.daily.n = 0; }
    if (state.streak.last !== t) {
      state.streak.count = (state.streak.last && addDays(state.streak.last, 1) === t) ? state.streak.count + 1 : 1;
      state.streak.last = t;
    }
  }
  function record(ok) {
    bumpDay();
    state.daily.n++;
    state.stats.ans++;
    if (ok) state.stats.ok++;
    var t = todayISO();
    state.stats.days[t] = (state.stats.days[t] || 0) + 1;
    save();
  }
  function addMistake(m) {
    state.mistakes.unshift({ at: new Date().toISOString(), t: m.t, ref: m.ref || '', text: m.text, ar: m.ar || '' });
    if (state.mistakes.length > 60) state.mistakes.length = 60;
    save();
  }

  /* ---------------- srs ---------------- */
  function dueWords() {
    var t = todayISO(), out = [];
    C.vocab.forEach(function (v) {
      var s = state.srs[v.id];
      if (s && s.d <= t) out.push(v);
    });
    return out;
  }
  function freshWords() {
    return C.vocab.filter(function (v) { return !state.srs[v.id]; }).slice(0, state.newLimit || 10);
  }
  function grade(v, ok) {
    var s = state.srs[v.id] || { i: 0, reps: 0, lapses: 0, d: todayISO() };
    if (ok) {
      s.d = addDays(todayISO(), IV[Math.min(s.i, IV.length - 1)]);
      s.i = Math.min(s.i + 1, IV.length - 1);
      s.reps++;
    } else {
      s.lapses = (s.lapses || 0) + 1; s.i = 0; s.reps = 0;
      s.d = addDays(todayISO(), 1);
      addMistake({ t: 'vocab', ref: v.id, text: v.it, ar: v.ar });
    }
    state.srs[v.id] = s;
    record(ok);
  }
  function learnedCount() {
    var n = 0;
    for (var k in state.srs) if (state.srs[k] && state.srs[k].reps > 0) n++;
    return n;
  }

  /* ---------------- router ---------------- */
  function go(h) { location.hash = h; }
  function render() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/');
    root.innerHTML = '';
    window.scrollTo(0, 0);
    if (parts[0] === 'lessons') return screenLessons();
    if (parts[0] === 'lesson') return screenLesson(parts[1]);
    if (parts[0] === 'vocab') return screenVocab();
    if (parts[0] === 'drills') return screenDrills();
    if (parts[0] === 'dialogues') return screenDialogues();
    if (parts[0] === 'dialogue') return screenDialogue(parts[1]);
    if (parts[0] === 'phrases') return screenPhrases();
    if (parts[0] === 'progress') return screenProgress();
    return screenHome();
  }
  function topBar(sub) {
    var t = el('div', 'top');
    t.appendChild(el('div', 'logo', '🇮🇹'));
    var m = el('div', 'top-main');
    m.appendChild(el('div', 'top-name', 'إيطاليانو'));
    m.appendChild(el('div', 'top-sub', sub || 'إيطالي لمستوى B1 — لكيرو'));
    t.appendChild(m);
    t.appendChild(el('div', 'chip gold', '🔥 ' + streakNow()));
    return t;
  }
  function backBar(label, href) {
    var b = el('button', 'back', '‹ ' + esc(label));
    b.type = 'button';
    b.addEventListener('click', function () { go(href); });
    return b;
  }
  function toast(msg) {
    var t = el('div', 'toast', esc(msg));
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 1600);
  }

  /* ---------------- home ---------------- */
  function screenHome() {
    root.appendChild(topBar());
    var st = streakNow(), dn = (state.daily.date === todayISO() ? state.daily.n : 0), goal = state.daily.goal || 20;
    var pct = Math.min(100, Math.round(dn / goal * 100));

    var c = el('div', 'card');
    c.appendChild(el('div', 'h1', 'أهلاً يا كيرو 👋'));
    c.appendChild(el('div', 'p', 'ده تطبيقك الخاص للإيطالي على مستوى B1. كل حاجة بالعامية المصرية، والمحتوى إيطالي بنطق.'));

    var g = el('div', '');
    g.innerHTML = '<div class="row" style="justify-content:space-between;margin:14px 0 6px"><span class="small mut">هدف النهاردة</span><span class="small" style="font-weight:800">' + dn + ' / ' + goal + '</span></div>';
    g.appendChild(el('div', 'bar', '<i style="width:' + pct + '%"></i>'));
    c.appendChild(g);

    var pills = el('div', 'pillrow');
    pills.style.marginTop = '12px';
    var lessonsDone = Object.keys(state.lessons).filter(function (k) { return state.lessons[k]; }).length;
    pills.appendChild(el('span', 'pill', '🔥 ستريك: ' + st + ' يوم'));
    pills.appendChild(el('span', 'pill', '📚 دروس: ' + lessonsDone + '/20'));
    pills.appendChild(el('span', 'pill', '🗂️ كلمات متعلمة: ' + learnedCount()));
    c.appendChild(pills);
    root.appendChild(c);

    var due = dueWords().length, fresh = freshWords().length;
    var tiles = el('div', 'tiles');
    function tile(cls, ico, name, sub, href) {
      var b = el('button', 'tile ' + cls);
      b.type = 'button';
      b.appendChild(el('div', 'ico', ico));
      var w = el('div', '');
      w.appendChild(el('div', 't-name', name));
      w.appendChild(el('div', 't-sub', sub));
      b.appendChild(w);
      b.addEventListener('click', function () { go(href); });
      tiles.appendChild(b);
    }
    tile('green', '📘', 'الدروس', '٢٠ درس قواعد ومفردات', '/lessons');
    tile('blue', '🗂️', 'الكلمات', (due + fresh) ? (due + fresh) + ' كلمة مستنياك' : 'كله متظبط النهاردة', '/vocab');
    tile('gold', '🎯', 'تدريبات', 'اختيار، ترتيب، سماع، ترجمة', '/drills');
    tile('violet', '💬', 'حوارات', '٦ مواقف B1 بأسئلة فهم', '/dialogues');
    tile('teal', '🗣️', 'جمل جاهزة', '٤٠ جملة للموقف اليومي', '/phrases');
    tile('red', '📊', 'تقدّمي', 'ستريك وإحصائيات وأخطاء', '/progress');
    root.appendChild(tiles);

    root.appendChild(el('div', 'foot', 'المحتوى ' + (C.lessons.length + C.vocab.length + C.dialogues.length + C.phrases.length + C.drills.length) + ' عنصر تعليمي · مستوى B1 · التقدم محفوظ على جهازك'));
  }

  /* ---------------- lessons ---------------- */
  var UNITS = {
    1: 'الأساسيات اللي لازم تثبت',
    2: 'الصيغ اللي بتفرق',
    3: 'ضمائر وحروف جر',
    4: 'أفعال وأوامر وشرط',
    5: 'كلام إيطالي أصيل'
  };

  function screenLessons() {
    root.appendChild(topBar('الدروس'));
    root.appendChild(backBar('الرئيسية', '/'));
    root.appendChild(el('div', 'h2', '٢٠ درس — من المضارع للتعبيرات'));
    root.appendChild(el('div', 'p', 'امشي بالترتيب أو افتح أي درس تحبه. كل درس فيه شرح بالمصري وأمثلة بنطق و٣ أسئلة.'));
    var lastUnit = null;
    C.lessons.forEach(function (l, li) {
      if (l.unit !== lastUnit) {
        lastUnit = l.unit;
        root.appendChild(el('div', 'h3', 'الوحدة ' + l.unit + ' — ' + UNITS[l.unit]));
      }
      var done = !!state.lessons[l.id];
      var r = el('div', 'row-card');
      r.appendChild(el('div', 'num' + (done ? ' done' : ''), done ? '✓' : String(li + 1)));
      var m = el('div', 'rc-main');
      m.appendChild(el('div', 'rc-t it', esc(l.title)));
      m.appendChild(el('div', 'rc-s', esc(l.titleAr)));
      r.appendChild(m);
      r.appendChild(el('span', 'tag', esc(l.tag)));
      r.addEventListener('click', function () { go('/lesson/' + l.id); });
      root.appendChild(r);
    });
  }

  function screenLesson(id) {
    var l = C.lessons.filter(function (x) { return x.id === id; })[0];
    if (!l) { go('/lessons'); return; }
    root.appendChild(topBar('درس'));
    root.appendChild(backBar('الدروس', '/lessons'));
    root.appendChild(el('div', 'h1 it', esc(l.title)));
    root.appendChild(el('div', 'p', esc(l.titleAr) + ' · الوحدة ' + l.unit));

    var intro = el('div', 'card');
    intro.style.marginTop = '12px';
    intro.appendChild(el('div', 'p', esc(l.intro)));
    root.appendChild(intro);

    var n = 0;
    l.rules.forEach(function (r) {
      var c = el('div', 'card');
      c.appendChild(el('div', 'h3', esc(r.h)));
      c.appendChild(el('div', 'p', esc(r.ar)));
      r.ex.forEach(function (e) {
        n++;
        var row = el('div', 'ex');
        var txt = el('div', 'txt');
        txt.appendChild(el('div', 'it', esc(e.it)));
        txt.appendChild(el('div', 'ar', esc(e.ar)));
        row.appendChild(txt);
        row.appendChild(playBtn('lx_' + l.id + '_' + n));
        c.appendChild(row);
      });
      root.appendChild(c);
    });

    root.appendChild(el('div', 'h2', 'اختبر نفسك'));
    var host = el('div', '');
    root.appendChild(host);
    quizBlock(host, l.quiz, function (score, total) {
      var pass = score >= Math.ceil(total * 0.6);
      if (pass) { state.lessons[l.id] = true; save(); toast('الدرس خلص ✓'); }
      else toast('راجع الدرس وحاول تاني');
      var done = el('div', 'card');
      done.appendChild(el('div', 'h2', 'النتيجة: ' + score + ' من ' + total));
      done.appendChild(el('div', 'p', pass ? 'تمام كده. الدرس اتحفظ.' : 'مش مشكلة، اقرا الشرح تاني وجرب.'));
      var row = el('div', 'row two');
      row.style.marginTop = '12px';
      var b1 = el('button', 'btn primary', 'تدريب كمان');
      b1.type = 'button';
      b1.addEventListener('click', function () { go('/drills'); });
      var b2 = el('button', 'btn ghost', 'رجوع للدروس');
      b2.type = 'button';
      b2.addEventListener('click', function () { go('/lessons'); });
      row.appendChild(b1); row.appendChild(b2);
      done.appendChild(row);
      host.innerHTML = '';
      host.appendChild(done);
    });
  }

  function quizBlock(host, questions, onFinish) {
    var i = 0, score = 0;
    function step() {
      if (i >= questions.length) { onFinish(score, questions.length); return; }
      var q = questions[i];
      host.innerHTML = '';
      var c = el('div', 'card');
      c.appendChild(el('div', 'small mut', 'سؤال ' + (i + 1) + ' من ' + questions.length));
      var qd = el('div', 'q');
      qd.appendChild(el('span', 'it', esc(q.q)));
      if (q.ar) qd.appendChild(el('span', 'small mut', esc(q.ar)));
      c.appendChild(qd);
      var answered = false;
      q.options.forEach(function (opt, idx) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.appendChild(el('span', 'it', esc(opt)));
        b.addEventListener('click', function () {
          if (answered) return;
          answered = true;
          var ok = idx === q.a;
          if (ok) score++;
          Array.prototype.forEach.call(c.querySelectorAll('.opt'), function (o, k) {
            o.disabled = true;
            if (k === q.a) o.classList.add('ok');
            else if (k === idx) o.classList.add('no');
          });
          record(ok);
          if (!ok) addMistake({ t: 'quiz', ref: q.q, text: q.q, ar: q.ar || '' });
          i++;
          var nx = el('button', 'btn ' + (ok ? 'primary' : 'gold'), i < questions.length ? 'السؤال اللي بعده' : 'شوف النتيجة');
          nx.type = 'button';
          nx.addEventListener('click', step);
          c.appendChild(nx);
        });
        c.appendChild(b);
      });
      host.appendChild(c);
    }
    step();
  }

  /* ---------------- vocab ---------------- */
  function screenVocab() {
    root.appendChild(topBar('الكلمات'));
    root.appendChild(backBar('الرئيسية', '/'));
    var queue = dueWords().concat(freshWords());
    if (!queue.length) {
      var c = el('div', 'card empty');
      c.appendChild(el('div', 'big', '🎉'));
      c.appendChild(el('div', 'h2', 'مفيش كلمات مستنياك'));
      c.appendChild(el('div', 'p', 'خلصت مراجعة النهاردة. تقدر تزود ١٠ كلمات جديدة لو عايز.'));
      var b = el('button', 'btn primary', 'زوّد ١٠ كلمات جديدة');
      b.type = 'button';
      b.style.marginTop = '14px';
      b.addEventListener('click', function () {
        state.newLimit = (state.newLimit || 10) + 10;
        save(); render();
      });
      c.appendChild(b);
      root.appendChild(c);
      return;
    }
    var total = queue.length, idx = 0, known = 0, unknown = 0;
    var host = el('div', '');
    root.appendChild(host);

    function card() {
      if (idx >= queue.length) {
        host.innerHTML = '';
        var s = el('div', 'card empty');
        s.appendChild(el('div', 'big', '✅'));
        s.appendChild(el('div', 'h2', 'خلصت ' + total + ' كلمة'));
        s.appendChild(el('div', 'p', 'عرفتها: ' + known + ' · مش عارف: ' + unknown));
        var row = el('div', 'row two');
        row.style.marginTop = '14px';
        var b1 = el('button', 'btn primary', 'تدريبات');
        b1.type = 'button'; b1.addEventListener('click', function () { go('/drills'); });
        var b2 = el('button', 'btn ghost', 'الرئيسية');
        b2.type = 'button'; b2.addEventListener('click', function () { go('/'); });
        row.appendChild(b1); row.appendChild(b2);
        s.appendChild(row);
        host.appendChild(s);
        return;
      }
      var v = queue[idx];
      host.innerHTML = '';
      var c = el('div', 'card');
      c.appendChild(el('div', 'small mut', 'كلمة ' + (idx + 1) + ' من ' + total + ' · ' + esc(v.theme)));
      var head = el('div', 'row');
      head.style.margin = '10px 0 4px';
      head.appendChild(el('div', 'h1 it', esc(v.it)));
      head.appendChild(playBtn('w_' + v.id));
      c.appendChild(head);
      c.appendChild(el('div', 'small mut', esc(v.pos)));

      var rev = el('div', '');
      rev.style.marginTop = '12px';
      var showBtn = el('button', 'btn ghost', 'شوف المعنى 👀');
      showBtn.type = 'button';
      var buttons = el('div', 'grid2');
      buttons.style.marginTop = '12px';
      buttons.style.display = 'none';
      showBtn.addEventListener('click', function () {
        rev.innerHTML = '';
        rev.appendChild(el('div', 'h2', esc(v.ar)));
        var ex = el('div', 'ex');
        var t = el('div', 'txt');
        t.appendChild(el('div', 'it', esc(v.ex_it)));
        t.appendChild(el('div', 'ar', esc(v.ex_ar)));
        ex.appendChild(t);
        rev.appendChild(ex);
        showBtn.style.display = 'none';
        buttons.style.display = 'grid';
      });
      c.appendChild(rev);
      c.appendChild(showBtn);

      var bNo = el('button', 'btn', 'مش عارف 😕');
      bNo.type = 'button';
      bNo.style.borderColor = '#e0564f';
      bNo.addEventListener('click', function () { grade(v, false); unknown++; idx++; card(); });
      var bOk = el('button', 'btn primary', 'عرفتها ✓');
      bOk.type = 'button';
      bOk.addEventListener('click', function () { grade(v, true); known++; idx++; card(); });
      buttons.appendChild(bNo); buttons.appendChild(bOk);
      c.appendChild(buttons);
      host.appendChild(c);
    }
    card();
  }

  /* ---------------- exercises ---------------- */
  function exMcq() {
    var v = freshPick(C.vocab, function (x) { return x.id; });
    var others = shuffle(C.vocab.filter(function (x) { return x.id !== v.id; })).slice(0, 3);
    var opts = shuffle(others.map(function (o) { return o.ar; }).concat([v.ar]));
    return { kind: 'mcq', audioId: 'w_' + v.id, prompt: v.it, hint: 'اختار المعنى الصح', options: opts, answer: opts.indexOf(v.ar), ref: v.id };
  }
  function exRev() {
    var v = freshPick(C.vocab, function (x) { return x.id; });
    var others = shuffle(C.vocab.filter(function (x) { return x.id !== v.id; })).slice(0, 3);
    var opts = shuffle(others.map(function (o) { return o.it; }).concat([v.it]));
    return { kind: 'rev', prompt: v.ar, hint: 'اختار الكلمة الإيطالية', options: opts, answer: opts.indexOf(v.it), ref: v.id };
  }
  function exOrder() {
    var pool = C.phrases.concat(C.dialogues.reduce(function (a, d) {
      return a.concat(d.lines.map(function (l, i) { return { id: 'dl_' + d.id + '_' + (i + 1), it: l.it, ar: l.ar }; }));
    }, []));
    pool = pool.filter(function (p) { var w = p.it.split(/\s+/); return w.length >= 4 && w.length <= 9; });
    var p = freshPick(pool, function (x) { return x.it; });
    return { kind: 'order', prompt: p.ar, answer: p.it, hint: 'رتّب الكلمات', audioId: p.id.indexOf('dl_') === 0 ? p.id : 'ph_' + p.id };
  }
  function exFill() { return { kind: 'fill', drill: pick(C.drills) }; }
  function exListen() {
    var p = freshPick(C.phrases, function (x) { return x.id; });
    var others = shuffle(C.phrases.filter(function (x) { return x.id !== p.id; })).slice(0, 3);
    var opts = shuffle(others.map(function (o) { return o.it; }).concat([p.it]));
    return { kind: 'listen', audioId: 'ph_' + p.id, prompt: p.it, hint: 'اسمع واختار الجملة الصح', options: opts, answer: opts.indexOf(p.it) };
  }
  function exTranslate() {
    var p = freshPick(C.phrases, function (x) { return x.id; });
    return { kind: 'translate', prompt: p.ar, answer: p.it, hint: 'اكتبها بالإيطالي' };
  }
  function nextExercise(used) {
    var all = ['mcq', 'rev', 'order', 'fill', 'listen', 'translate'];
    var pool = all.filter(function (t) { return used.indexOf(t) === -1; });
    var t = pool.length ? pick(pool) : pick(all);
    used.push(t);
    if (t === 'mcq') return exMcq();
    if (t === 'rev') return exRev();
    if (t === 'order') return exOrder();
    if (t === 'fill') return exFill();
    if (t === 'listen') return exListen();
    return exTranslate();
  }

  function screenDrills() {
    root.appendChild(topBar('تدريبات'));
    root.appendChild(backBar('الرئيسية', '/'));
    var host = el('div', '');
    root.appendChild(host);
    var total = 10, i = 0, score = 0, used = [];
    function step() {
      if (i >= total) {
        host.innerHTML = '';
        var c = el('div', 'card empty');
        c.appendChild(el('div', 'big', score >= 7 ? '💪' : '📚'));
        c.appendChild(el('div', 'h2', 'خلصت ١٠ تدريبات'));
        c.appendChild(el('div', 'p', 'صح: ' + score + ' من ' + total));
        var row = el('div', 'row two');
        row.style.marginTop = '14px';
        var b1 = el('button', 'btn primary', '١٠ كمان');
        b1.type = 'button'; b1.addEventListener('click', function () { render(); });
        var b2 = el('button', 'btn ghost', 'الرئيسية');
        b2.type = 'button'; b2.addEventListener('click', function () { go('/'); });
        row.appendChild(b1); row.appendChild(b2);
        c.appendChild(row);
        host.appendChild(c);
        return;
      }
      var ex = nextExercise(used);
      i++;
      renderExercise(host, ex, i, total, function (ok) {
        if (ok) score++;
        step();
      });
    }
    step();
  }

  var KIND_LABEL = {
    mcq: 'اختار المعنى', rev: 'اختار الكلمة', listen: 'سماع واختيار',
    order: 'ترتيب جملة', fill: 'كمّل الفراغ', translate: 'ترجمة'
  };

  function renderExercise(host, ex, num, total, next) {
    host.innerHTML = '';
    var c = el('div', 'card');
    var hd = el('div', 'row');
    hd.style.justifyContent = 'space-between';
    hd.appendChild(el('div', 'small mut', 'تدريب ' + num + ' من ' + total));
    hd.appendChild(el('span', 'tag', KIND_LABEL[ex.kind] || ''));
    c.appendChild(hd);

    if (ex.kind === 'mcq' || ex.kind === 'rev' || ex.kind === 'listen') {
      var q = el('div', 'q');
      if (ex.kind === 'listen') {
        q.appendChild(el('div', 'small mut', ex.hint));
        var pr = el('div', 'row');
        pr.style.margin = '10px 0';
        pr.appendChild(playBtn(ex.audioId));
        var again = el('button', 'btn small ghost', 'اسمع تاني');
        again.type = 'button';
        again.addEventListener('click', function () { speak(ex.audioId); });
        pr.appendChild(again);
        q.appendChild(pr);
      } else if (ex.kind === 'rev') {
        q.appendChild(el('div', 'small mut', ex.hint));
        q.appendChild(el('div', 'h2', esc(ex.prompt)));
      } else {
        q.appendChild(el('div', 'small mut', ex.hint));
        var r2 = el('div', 'row');
        r2.style.margin = '8px 0';
        r2.appendChild(el('span', 'h1 it', esc(ex.prompt)));
        if (ex.audioId) r2.appendChild(playBtn(ex.audioId));
        q.appendChild(r2);
      }
      c.appendChild(q);
      var answered = false;
      ex.options.forEach(function (opt, idx) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.appendChild(el('span', 'it', esc(opt)));
        b.addEventListener('click', function () {
          if (answered) return;
          answered = true;
          var ok = idx === ex.answer;
          Array.prototype.forEach.call(c.querySelectorAll('.opt'), function (o, k) {
            o.disabled = true;
            if (k === ex.answer) o.classList.add('ok');
            else if (k === idx) o.classList.add('no');
          });
          record(ok);
          if (!ok) addMistake({ t: 'ex', ref: ex.ref || '', text: ex.prompt, ar: ex.answer != null ? ex.options[ex.answer] : '' });
          c.appendChild(el('div', 'fb ' + (ok ? 'ok' : 'no'), ok ? 'صح! 👏' : 'الصح: <span class="it">' + esc(ex.options[ex.answer]) + '</span>'));
          var nb = el('button', 'btn ' + (ok ? 'primary' : 'gold'), num >= total ? 'شوف النتيجة' : 'التالي');
          nb.type = 'button';
          nb.addEventListener('click', function () { next(ok); });
          c.appendChild(nb);
        });
        c.appendChild(b);
      });
      host.appendChild(c);
      return;
    }

    if (ex.kind === 'order') {
      var qo = el('div', 'q');
      qo.appendChild(el('div', 'small mut', ex.hint));
      qo.appendChild(el('div', '', esc(ex.prompt)));
      c.appendChild(qo);
      if (ex.audioId) {
        var pr2 = el('div', 'row');
        pr2.style.margin = '6px 0 2px';
        pr2.appendChild(playBtn(ex.audioId, true));
        c.appendChild(pr2);
      }
      var words = ex.answer.split(/\s+/);
      var slot = el('div', 'slot');
      var bank = el('div', 'tokens');
      var chosen = [];
      var check = el('button', 'btn primary', 'تحقق');
      check.type = 'button'; check.disabled = true;
      words.forEach(function (w, wi) {
        var t = el('button', 'tok', esc(w));
        t.type = 'button';
        t.addEventListener('click', function () {
          if (t.classList.contains('used')) return;
          t.classList.add('used');
          chosen.push({ w: w, i: wi });
          var chip = el('button', 'tok', esc(w));
          chip.type = 'button';
          chip.addEventListener('click', function () {
            chosen = chosen.filter(function (x) { return x.i !== wi; });
            t.classList.remove('used');
            if (chip.parentNode) chip.parentNode.removeChild(chip);
            check.disabled = chosen.length !== words.length;
          });
          slot.appendChild(chip);
          check.disabled = chosen.length !== words.length;
        });
        bank.appendChild(t);
      });
      c.appendChild(slot);
      c.appendChild(bank);
      var done = false, okAll = false;
      check.addEventListener('click', function () {
        if (done) { next(okAll); return; }
        done = true;
        var built = chosen.map(function (x) { return x.w; }).join(' ');
        okAll = same(built, ex.answer);
        c.appendChild(el('div', 'fb ' + (okAll ? 'ok' : 'no'), okAll ? 'صح! 👏' : 'الصح: <span class="it">' + esc(ex.answer) + '</span>'));
        record(okAll);
        if (!okAll) addMistake({ t: 'order', text: ex.answer, ar: ex.prompt });
        check.textContent = num >= total ? 'شوف النتيجة' : 'التالي';
        check.className = 'btn ' + (okAll ? 'primary' : 'gold');
      });
      c.appendChild(check);
      host.appendChild(c);
      return;
    }

    if (ex.kind === 'fill') {
      var d = ex.drill;
      var q3 = el('div', 'q');
      q3.appendChild(el('div', 'small mut', (ex.hint || 'كمّل الفراغ بالكلمة الصح') + ' · ' + d.hint));
      q3.appendChild(el('div', 'it', esc(d.before) + ' <b style="color:#f0cf7c">___</b> ' + esc(d.after)));
      q3.appendChild(el('div', 'small mut', esc(d.ar)));
      c.appendChild(q3);
      var inp = el('input', 'txt-in');
      inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false;
      inp.placeholder = 'اكتب الكلمة';
      c.appendChild(inp);
      var btn = el('button', 'btn primary', 'تحقق');
      btn.type = 'button'; btn.style.marginTop = '10px';
      var st = false, okF = false;
      btn.addEventListener('click', function () {
        if (st) { next(okF); return; }
        if (!inp.value.trim()) return;
        st = true;
        okF = same(inp.value, d.answer);
        c.appendChild(el('div', 'fb ' + (okF ? 'ok' : 'no'), okF ? 'صح! 👏' : 'الصح: <b class="it">' + esc(d.answer) + '</b>'));
        record(okF);
        if (!okF) addMistake({ t: 'fill', text: d.before + ' ___ ' + d.after, ar: d.answer });
        btn.textContent = num >= total ? 'شوف النتيجة' : 'التالي';
        btn.className = 'btn ' + (okF ? 'primary' : 'gold');
      });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') btn.click(); });
      c.appendChild(btn);
      host.appendChild(c);
      return;
    }

    var q4 = el('div', 'q');
    q4.appendChild(el('div', 'small mut', ex.hint));
    q4.appendChild(el('div', '', esc(ex.prompt)));
    c.appendChild(q4);
    var inp2 = el('input', 'txt-in');
    inp2.type = 'text'; inp2.autocomplete = 'off'; inp2.autocapitalize = 'off'; inp2.spellcheck = false;
    inp2.placeholder = 'Scrivi in italiano…';
    c.appendChild(inp2);
    var btn2 = el('button', 'btn primary', 'تحقق');
    btn2.type = 'button'; btn2.style.marginTop = '10px';
    var st2 = false, okT = false;
    btn2.addEventListener('click', function () {
      if (st2) { next(okT); return; }
      if (!inp2.value.trim()) return;
      st2 = true;
      okT = same(inp2.value, ex.answer);
      c.appendChild(el('div', 'fb ' + (okT ? 'ok' : 'no'), okT ? 'تمام! 👏' : 'الصح: <span class="it">' + esc(ex.answer) + '</span>'));
      record(okT);
      if (!okT) addMistake({ t: 'translate', text: ex.answer, ar: ex.prompt });
      btn2.textContent = num >= total ? 'شوف النتيجة' : 'التالي';
      btn2.className = 'btn ' + (okT ? 'primary' : 'gold');
    });
    inp2.addEventListener('keydown', function (e) { if (e.key === 'Enter') btn2.click(); });
    c.appendChild(btn2);
    host.appendChild(c);
  }

  /* ---------------- dialogues ---------------- */
  function screenDialogues() {
    root.appendChild(topBar('حوارات'));
    root.appendChild(backBar('الرئيسية', '/'));
    root.appendChild(el('div', 'h2', 'حوارات B1'));
    root.appendChild(el('div', 'p', 'ست مواقف من الحياة اليومية. اسمع كل سطر، وبعدين جاوب على أسئلة الفهم.'));
    C.dialogues.forEach(function (d) {
      var r = el('div', 'row-card');
      r.appendChild(el('div', 'num', '💬'));
      var m = el('div', 'rc-main');
      m.appendChild(el('div', 'rc-t it', esc(d.title)));
      m.appendChild(el('div', 'rc-s', esc(d.titleAr) + ' · ' + d.lines.length + ' سطر'));
      r.appendChild(m);
      r.addEventListener('click', function () { go('/dialogue/' + d.id); });
      root.appendChild(r);
    });
  }

  function screenDialogue(id) {
    var d = C.dialogues.filter(function (x) { return x.id === id; })[0];
    if (!d) { go('/dialogues'); return; }
    root.appendChild(topBar('حوار'));
    root.appendChild(backBar('الحوارات', '/dialogues'));
    root.appendChild(el('div', 'h1 it', esc(d.title)));
    root.appendChild(el('div', 'p', esc(d.titleAr)));
    var intro = el('div', 'card');
    intro.style.marginTop = '12px';
    intro.appendChild(el('div', 'p', esc(d.intro)));
    var all = el('button', 'btn ghost', '▶ اسمع الحوار كله');
    all.type = 'button';
    all.style.marginTop = '10px';
    all.addEventListener('click', function () {
      d.lines.forEach(function (ln, i) { setTimeout(function () { speak('dl_' + d.id + '_' + (i + 1)); }, i * 4200); });
    });
    intro.appendChild(all);
    root.appendChild(intro);

    var card = el('div', 'card');
    d.lines.forEach(function (ln, i) {
      var row = el('div', 'dlg');
      row.appendChild(el('div', 'who', esc(ln.s)));
      var body = el('div', 'body');
      body.appendChild(el('div', 'it', esc(ln.it)));
      body.appendChild(el('div', 'ar', esc(ln.ar)));
      row.appendChild(body);
      row.appendChild(playBtn('dl_' + d.id + '_' + (i + 1), true));
      card.appendChild(row);
    });
    root.appendChild(card);

    root.appendChild(el('div', 'h2', 'أسئلة الفهم'));
    var host = el('div', '');
    root.appendChild(host);
    quizBlock(host, d.qs, function (score, total) {
      var done = el('div', 'card');
      done.appendChild(el('div', 'h2', 'النتيجة: ' + score + ' من ' + total));
      done.appendChild(el('div', 'p', score === total ? 'فهمت الحوار كله 👏' : 'راجع الحوار مرة تانية وجرب.'));
      var row = el('div', 'row two');
      row.style.marginTop = '12px';
      var b1 = el('button', 'btn primary', 'حوار تاني');
      b1.type = 'button'; b1.addEventListener('click', function () { go('/dialogues'); });
      var b2 = el('button', 'btn ghost', 'الرئيسية');
      b2.type = 'button'; b2.addEventListener('click', function () { go('/'); });
      row.appendChild(b1); row.appendChild(b2);
      done.appendChild(row);
      host.innerHTML = '';
      host.appendChild(done);
    });
  }

  /* ---------------- phrases ---------------- */
  function screenPhrases() {
    root.appendChild(topBar('جمل جاهزة'));
    root.appendChild(backBar('الرئيسية', '/'));
    root.appendChild(el('div', 'h2', '٤٠ جملة تستخدمها في مواقف حقيقية'));
    root.appendChild(el('div', 'p', 'دوس ▶ تسمع النطق. الجمل دي بتتكرر كمان في تدريب الترجمة.'));
    var card = el('div', 'card');
    C.phrases.forEach(function (p) {
      var row = el('div', 'ex');
      var txt = el('div', 'txt');
      txt.appendChild(el('div', 'it', esc(p.it)));
      txt.appendChild(el('div', 'ar', esc(p.ar)));
      row.appendChild(txt);
      row.appendChild(playBtn('ph_' + p.id, true));
      card.appendChild(row);
    });
    root.appendChild(card);
  }

  /* ---------------- progress ---------------- */
  function screenProgress() {
    root.appendChild(topBar('تقدّمي'));
    root.appendChild(backBar('الرئيسية', '/'));
    var acc = state.stats.ans ? Math.round(state.stats.ok / state.stats.ans * 100) : 0;
    var dn = (state.daily.date === todayISO() ? state.daily.n : 0), goal = state.daily.goal || 20;

    var c = el('div', 'card');
    c.appendChild(el('div', 'h2', 'النهاردة'));
    var rowD = el('div', 'row', '<span class="small mut" style="flex:1">هدف النهاردة</span><span class="small" style="font-weight:800">' + dn + ' / ' + goal + '</span>');
    c.appendChild(rowD);
    c.appendChild(el('div', 'bar', '<i style="width:' + Math.min(100, Math.round(dn / goal * 100)) + '%"></i>'));
    root.appendChild(c);

    var s = el('div', 'stat');
    s.appendChild(el('div', 'box', '<div class="v">🔥 ' + streakNow() + '</div><div class="k">أيام متتابعة</div>'));
    s.appendChild(el('div', 'box', '<div class="v">' + learnedCount() + '</div><div class="k">كلمة اتعلمتها</div>'));
    s.appendChild(el('div', 'box', '<div class="v">' + state.stats.ans + '</div><div class="k">إجابة</div>'));
    s.appendChild(el('div', 'box', '<div class="v">' + acc + '%</div><div class="k">دقة الإجابات</div>'));
    root.appendChild(s);

    var ch = el('div', 'card');
    ch.appendChild(el('div', 'h2', 'آخر ٧ أيام'));
    var bars = el('div', 'bars');
    var days = [];
    for (var i = 6; i >= 0; i--) days.push(addDays(todayISO(), -i));
    var max = 1;
    days.forEach(function (d) { max = Math.max(max, state.stats.days[d] || 0); });
    days.forEach(function (d) {
      var n = state.stats.days[d] || 0;
      var b = el('div', 'b' + (n ? ' on' : ''));
      b.style.height = Math.max(3, Math.round(n / max * 64)) + 'px';
      b.title = n + ' إجابة';
      bars.appendChild(b);
    });
    ch.appendChild(bars);
    var lab = el('div', '');
    lab.style.display = 'flex';
    days.forEach(function (d) {
      var p = d.split('-');
      var l = el('div', 'lbl', p[2]);
      l.style.flex = '1';
      lab.appendChild(l);
    });
    ch.appendChild(lab);
    root.appendChild(ch);

    var lessonsDone = Object.keys(state.lessons).filter(function (k) { return state.lessons[k]; }).length;
    var lc = el('div', 'card');
    lc.appendChild(el('div', 'h2', 'الدروس'));
    lc.appendChild(el('div', 'p', 'خلصت ' + lessonsDone + ' من ' + C.lessons.length + ' درس.'));
    lc.appendChild(el('div', 'bar', '<i style="width:' + Math.round(lessonsDone / C.lessons.length * 100) + '%"></i>'));
    root.appendChild(lc);

    var mc = el('div', 'card');
    mc.appendChild(el('div', 'h2', 'مراجعة الأخطاء'));
    if (!state.mistakes.length) {
      mc.appendChild(el('div', 'p', 'مفيش أخطاء متسجلة. كمّل تدريبات وكل غلطة هتتسجل هنا.'));
    } else {
      state.mistakes.slice(0, 12).forEach(function (m) {
        var row = el('div', 'ex');
        var t = el('div', 'txt');
        t.appendChild(el('div', 'it', esc(m.text)));
        if (m.ar) t.appendChild(el('div', 'ar', esc(m.ar)));
        row.appendChild(t);
        mc.appendChild(row);
      });
      var b = el('button', 'btn gold', 'راجع الأخطاء في تدريب');
      b.type = 'button'; b.style.marginTop = '10px';
      b.addEventListener('click', function () { go('/drills'); });
      mc.appendChild(b);
    }
    root.appendChild(mc);

    var rs = el('button', 'btn ghost', 'مسح كل التقدم');
    rs.type = 'button';
    rs.style.marginTop = '4px';
    rs.addEventListener('click', function () {
      if (confirm('متأكد؟ كل التقدم هيتشال من الجهاز.')) {
        state = blank(); save(); render();
      }
    });
    root.appendChild(rs);
    root.appendChild(el('div', 'foot', 'كل التقدم محفوظ على جهازك بس (localStorage) — مفيش تسجيل دخول ومفيش سيرفر.'));
  }

  /* ---------------- boot ---------------- */
  load();
  buildAudio();
  render();
  window.addEventListener('hashchange', render);
})();
