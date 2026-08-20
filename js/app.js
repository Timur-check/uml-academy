/* ============================================================
   UML Академия — движок: слайдер глав, тесты, прогресс
   ============================================================ */
(function () {
  'use strict';

  var COURSE = window.UML_CHAPTERS || [];
  var STORE_KEY = 'uml-academy-v1';
  var app = document.getElementById('app');
  var globalChip = document.getElementById('globalProgress');

  var view = 'home';       // 'home' | 'chapter' | 'quiz'
  var cur = { ch: 0, slide: 0 };
  var quiz = { ch: 0, idx: -1, answers: [], score: 0, finished: false };

  /* ---------- хранилище ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { chapters: {} }; }
    catch (e) { return { chapters: {} }; }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  var store = load();
  function chState(id) {
    if (!store.chapters[id]) store.chapters[id] = { maxSlide: 0, quizBest: null };
    return store.chapters[id];
  }

  /* ---------- утилиты ---------- */
  function htmlToText(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent || '';
  }
  function svgCount() {
    var n = 0;
    COURSE.forEach(function (ch) {
      ch.slides.forEach(function (s) {
        (s.blocks || []).forEach(function (b) { if (b.t === 'svg') n++; });
      });
    });
    return n;
  }
  function totals() {
    var slides = 0, questions = 0;
    COURSE.forEach(function (ch) { slides += ch.slides.length; questions += ch.quiz.questions.length; });
    return { chapters: COURSE.length, slides: slides, questions: questions, svgs: svgCount() };
  }

  /* ---------- рендер контентных блоков ---------- */
  var CALLOUTS = {
    tip:  ['bulb',  'tip',  'Совет'],
    warn: ['warn',  'warn', 'Осторожно'],
    pro:  ['rocket', 'pro',  'Уровень профи'],
    info: ['info',  'info', 'Заметка']
  };

  function renderBlocks(blocks, startIdx) {
    var i = startIdx || 0;
    function rv() { return ' class="reveal" style="--i:' + (i++) + '"'; }
    return (blocks || []).map(function (b) {
      switch (b.t) {
        case 'lead':
          return '<p' + rv() + ' class="b-lead">' + b.html + '</p>';
        case 'p':
          return '<p' + rv() + ' class="b-p">' + b.html + '</p>';
        case 'h':
          return '<h3' + rv() + ' class="b-h">' + b.html + '</h3>';
        case 'list':
          return '<ul' + rv() + ' class="b-list">' + b.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
        case 'terms':
          return '<div' + rv() + ' class="b-terms">' + b.items.map(function (t) {
            return '<div class="term"><div class="term-t">' + t.t + '</div><div class="term-d">' + t.d + '</div></div>';
          }).join('') + '</div>';
        case 'callout': {
          var meta = CALLOUTS[b.kind] || CALLOUTS.info;
          return '<div' + rv() + ' class="callout ' + meta[1] + '">' +
            '<div class="callout-head"><span class="callout-ic">' + umlIcon(meta[0]) + '</span><span>' + (b.title || meta[2]) + '</span></div>' +
            '<div class="callout-body">' + b.html + '</div></div>';
        }
        case 'table':
          return '<div' + rv() + ' class="table-wrap"><table class="b-table"><thead><tr>' +
            b.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
            '</tbody></table></div>';
        case 'svg':
          return '<figure' + rv() + ' class="diagram"><div class="diagram-frame">' + b.code + '</div>' +
            (b.caption ? '<figcaption>' + b.caption + '</figcaption>' : '') + '</figure>';
        case 'cards':
          return '<div' + rv() + ' class="b-cards">' + b.items.map(function (c) {
            return '<div class="mini-card">' + (c.icon ? '<div class="mini-ic">' + umlIcon(c.icon) + '</div>' : '') +
              '<div class="mini-t">' + c.title + '</div><div class="mini-d">' + c.html + '</div></div>';
          }).join('') + '</div>';
        case 'steps':
          return '<ol' + rv() + ' class="b-steps">' + b.items.map(function (s) {
            return '<li><div class="step-t">' + s.title + '</div><div class="step-d">' + s.html + '</div></li>';
          }).join('') + '</ol>';
        case 'compare':
          return '<div' + rv() + ' class="compare">' +
            '<div class="cmp bad"><div class="cmp-h">✕ ' + b.bad.title + '</div><ul>' +
            b.bad.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
            '<div class="cmp good"><div class="cmp-h">✓ ' + b.good.title + '</div><ul>' +
            b.good.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>';
        default:
          return '';
      }
    }).join('');
  }

  /* ---------- глобальный прогресс ---------- */
  function updateGlobalChip() {
    var t = totals();
    var acc = 0;
    COURSE.forEach(function (ch) {
      var st = store.chapters[ch.id];
      var slideP = st ? Math.min(1, (st.maxSlide + 1) / (ch.slides.length + 1)) : 0;
      var quizP = st && st.quizBest != null ? Math.max(0.6, st.quizBest / ch.quiz.questions.length) : 0;
      acc += (slideP * 0.55 + quizP * 0.45);
    });
    var p = Math.round(100 * acc / t.chapters);
    globalChip.innerHTML = '<span class="chip-dot"></span>Прогресс ' + p + '%';
  }

  /* ============================================================
     ГЛАВНАЯ
     ============================================================ */
  function renderHome() {
    view = 'home';
    var t = totals();
    var cards = COURSE.map(function (ch, i) {
      var st = store.chapters[ch.id] || {};
      var slidePct = Math.min(100, Math.round(100 * ((st.maxSlide || 0) + 1) / (ch.slides.length + 1)));
      var quizBadge = st.quizBest != null
        ? '<span class="badge-quiz">Тест: ' + st.quizBest + '/' + ch.quiz.questions.length + '</span>'
        : '';
      var done = st.quizBest != null && st.quizBest >= Math.ceil(0.7 * ch.quiz.questions.length);
      return '<article class="chapter-card reveal" style="--i:' + (i % 6) + '" data-action="open-chapter" data-ch="' + i + '" tabindex="0" role="button">' +
        '<div class="card-top"><span class="card-num">' + (i + 1) + '</span><span class="card-ic">' + umlIcon(ch.icon) + '</span></div>' +
        '<h3 class="card-title">' + ch.title + '</h3>' +
        '<p class="card-desc">' + ch.tagline + '</p>' +
        '<div class="card-meta">' +
          '<span class="meta-pill">' + ch.slides.length + ' слайдов</span>' +
          '<span class="meta-pill">' + ch.quiz.questions.length + ' вопросов</span>' +
          (done ? '<span class="badge-done">✓ Пройдена</span>' : quizBadge) +
        '</div>' +
        '<div class="card-progress"><div data-fill="' + slidePct + '"></div></div>' +
        '</article>';
    }).join('');

    app.innerHTML =
      '<section class="hero container">' +
        '<div class="float-shape fs-1"></div><div class="float-shape fs-2"></div>' +
        '<div class="float-shape fs-3"></div><div class="float-shape fs-4"></div>' +
        '<div class="hero-badge reveal" style="--i:0"><span class="hb-ic">' + umlIcon('spark') + '</span>Интерактивный курс · 14 диаграмм · с нуля до профи</div>' +
        '<h1 class="hero-title reveal" style="--i:1">Изучите <span class="grad">UML</span> <br>простыми словами</h1>' +
        '<p class="hero-sub reveal" style="--i:2">Все 14 видов диаграмм с примерами, советами и разборами. ' +
          'Плавные слайды, сложные тесты после глав и прогресс, который сохраняется.</p>' +
        '<div class="hero-cta reveal" style="--i:3">' +
          '<button class="btn btn-primary btn-lg" data-action="open-chapter" data-ch="0">Начать обучение →</button>' +
          '<button class="btn btn-ghost btn-lg" data-action="scroll-to-chapters">Программа курса</button>' +
        '</div>' +
        '<div class="hero-stats reveal" style="--i:4">' +
          '<div class="stat"><div class="stat-v">' + t.chapters + '</div><div class="stat-l">глав</div></div>' +
          '<div class="stat"><div class="stat-v">' + t.slides + '+</div><div class="stat-l">слайдов</div></div>' +
          '<div class="stat"><div class="stat-v">' + t.questions + '</div><div class="stat-l">тестовых вопросов</div></div>' +
          '<div class="stat"><div class="stat-v">' + t.svgs + '</div><div class="stat-l">SVG-схем</div></div>' +
        '</div>' +
      '</section>' +
      '<section class="section container" id="chapters">' +
        '<div class="section-head reveal" style="--i:0">' +
          '<h2 class="section-title">Программа курса</h2>' +
          '<p class="section-sub">Проходите по порядку — каждая глава опирается на предыдущие. В конце главы вас ждёт тест «на подумать».</p>' +
        '</div>' +
        '<div class="chapters-grid">' + cards + '</div>' +
      '</section>';

    // запускаем анимации появления и полосы прогресса
    requestAnimationFrame(function () {
      app.querySelectorAll('.reveal').forEach(function (el) {
        el.style.animation = 'riseIn .7s cubic-bezier(.22,1,.36,1) both';
        el.style.animationDelay = 'calc(var(--i, 0) * 90ms)';
      });
      app.querySelectorAll('.card-progress > div').forEach(function (el) {
        setTimeout(function () { el.style.width = el.getAttribute('data-fill') + '%'; }, 250);
      });
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ============================================================
     ГЛАВА: слайдер
     ============================================================ */
  function renderChapter(ci) {
    view = 'chapter';
    cur.ch = ci;
    var ch = COURSE[ci];
    var st = chState(ch.id);

    var slidesHtml = ch.slides.map(function (s, i) {
      return '<section class="slide" data-slide="' + i + '">' +
        '<div class="slide-inner">' +
          '<div class="slide-kicker ch-kicker reveal" style="--i:0">Глава ' + (ci + 1) + ' · слайд ' + (i + 1) + ' из ' + ch.slides.length + '</div>' +
          '<h2 class="slide-title reveal" style="--i:1">' + s.title + '</h2>' +
          (s.subtitle ? '<p class="slide-sub reveal" style="--i:2">' + s.subtitle + '</p>' : '') +
          renderBlocks(s.blocks, s.subtitle ? 3 : 2) +
        '</div></section>';
    }).join('');

    var teaser = '<section class="slide" data-slide="' + ch.slides.length + '">' +
      '<div class="slide-inner finish-slide">' +
        '<div class="finish-ic">' + umlIcon('grad') + '</div>' +
        '<h2 class="finish-title reveal" style="--i:0">Глава ' + (ci + 1) + ' пройдена!</h2>' +
        '<p class="finish-text reveal" style="--i:1">' + ch.title + ' — материал изучен. Проверьте себя: тест из ' +
          ch.quiz.questions.length + ' вопросов — кейсы «на подумать», а не на зубрёжку.</p>' +
        '<div class="finish-cta reveal" style="--i:2">' +
          '<button class="btn btn-primary btn-lg" data-action="start-quiz" data-ch="' + ci + '">Пройти тест</button>' +
          '<button class="btn btn-ghost" data-action="back-home">На главную</button>' +
        '</div>' +
      '</div></section>';

    var total = ch.slides.length + 1;
    var dots = '';
    for (var d = 0; d < total; d++) {
      dots += '<button class="dot" data-action="goto-slide" data-i="' + d + '" title="Слайд ' + (d + 1) + '" aria-label="Слайд ' + (d + 1) + '"></button>';
    }

    app.innerHTML =
      '<div class="chapter-view container">' +
        '<div class="chapter-top">' +
          '<button class="back-btn" data-action="back-home">← Главная</button>' +
          '<div class="ch-title-wrap">' +
            '<div class="ch-kicker">Глава ' + (ci + 1) + ' из ' + COURSE.length + '</div>' +
            '<h1 class="ch-title"><span class="ch-ic">' + umlIcon(ch.icon) + '</span>' + ch.title + '</h1>' +
          '</div>' +
          '<div class="ch-progress"><div class="bar-track"><div class="bar-fill" id="chBar"></div></div></div>' +
          '<div class="slide-count" id="slideCount"></div>' +
        '</div>' +
        '<div class="slider"><div class="track" id="track">' + slidesHtml + teaser + '</div></div>' +
        '<div class="slider-nav">' +
          '<button class="nav-btn" data-action="prev-slide" id="btnPrev" aria-label="Назад">←</button>' +
          '<div class="dots">' + dots + '</div>' +
          '<button class="nav-btn" data-action="next-slide" id="btnNext" aria-label="Вперёд">→</button>' +
        '</div>' +
      '</div>';

    cur.slide = Math.min(st.maxSlide || 0, total - 1);
    goToSlide(cur.slide, true);
  }

  function goToSlide(i, instant) {
    var ch = COURSE[cur.ch];
    var total = ch.slides.length + 1;
    i = Math.max(0, Math.min(i, total - 1));
    cur.slide = i;

    var track = document.getElementById('track');
    if (instant) track.style.transition = 'none';
    track.style.transform = 'translateX(-' + (i * 100) + '%)';
    if (instant) {
      void track.offsetWidth;
      track.style.transition = '';
    }

    // перезапускаем анимации появления у активного слайда
    app.querySelectorAll('.slide').forEach(function (s) { s.classList.remove('is-active'); });
    var active = app.querySelector('.slide[data-slide="' + i + '"]');
    void active.offsetWidth;
    active.classList.add('is-active');

    document.getElementById('chBar').style.width = (100 * (i + 1) / total) + '%';
    document.getElementById('slideCount').textContent = (i + 1) + ' / ' + total;
    document.getElementById('btnPrev').disabled = i === 0;
    document.getElementById('btnNext').disabled = i === total - 1;

    app.querySelectorAll('.dot').forEach(function (d, di) {
      d.classList.toggle('on', di === i);
      d.classList.toggle('done', di < i);
    });

    var st = chState(ch.id);
    if (i > st.maxSlide) { st.maxSlide = i; save(); updateGlobalChip(); }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ============================================================
     ТЕСТ
     ============================================================ */
  function renderQuiz(ci) {
    view = 'quiz';
    quiz.ch = ci;
    quiz.idx = -1;
    quiz.answers = new Array(COURSE[ci].quiz.questions.length).fill(null);
    quiz.score = 0;
    quiz.finished = false;

    var ch = COURSE[ci];
    var letters = ['А', 'Б', 'В', 'Г', 'Д'];

    var introCard =
      '<div class="q-card"><div class="q-card-inner quiz-intro">' +
        '<div class="qi-ic">' + umlIcon('quiz') + '</div>' +
        '<h2>' + ch.quiz.title + '</h2>' +
        '<p>' + ch.quiz.intro + '</p>' +
        '<button class="btn btn-primary btn-lg" data-action="q-start">Начать тест →</button>' +
      '</div></div>';

    var qCards = ch.quiz.questions.map(function (q, qi) {
      var opts = q.options.map(function (o, oi) {
        return '<button class="q-opt" data-action="q-answer" data-opt="' + oi + '">' +
          '<span class="opt-letter">' + letters[oi] + '</span><span>' + o + '</span></button>';
      }).join('');
      return '<div class="q-card"><div class="q-card-inner">' +
        '<div class="q-num">Вопрос ' + (qi + 1) + ' из ' + ch.quiz.questions.length +
          '<span class="q-timer-badge">подсказка после ответа</span></div>' +
        '<div class="q-text">' + q.q + '</div>' +
        '<div class="q-options">' + opts + '</div>' +
        '<div class="q-why"><div><div class="q-why-inner">' +
          '<div class="q-why-title">Разбор</div><p>' + q.why + '</p>' +
        '</div></div></div>' +
        '<div class="q-actions"><div class="q-next-wrap" data-nextwrap>' +
          '<button class="btn btn-primary" data-action="q-next">Далее →</button>' +
        '</div></div>' +
      '</div></div>';
    }).join('');

    var segs = ch.quiz.questions.map(function (_, qi) {
      return '<div class="q-seg" data-seg="' + qi + '"></div>';
    }).join('');

    app.innerHTML =
      '<div class="quiz-view container">' +
        '<div class="quiz-top">' +
          '<button class="back-btn" data-action="q-to-chapter">← К слайдам</button>' +
          '<div class="quiz-head">' +
            '<div class="quiz-kicker">Глава ' + (ci + 1) + ' · ' + ch.title + '</div>' +
            '<h1 class="quiz-title">' + ch.quiz.title + '</h1>' +
          '</div>' +
          '<div class="q-segs">' + segs + '</div>' +
        '</div>' +
        '<div class="q-slider"><div class="q-track" id="qTrack">' + introCard + qCards + '<div class="q-card" data-results></div>' +
      '</div></div>';

    qGoTo(-1, true);
  }

  function qGoTo(i, instant) {
    var ch = COURSE[quiz.ch];
    var total = ch.quiz.questions.length + 1; // интро + вопросы... 
    // карточки: 0 = интро; 1..n = вопросы; n+1 = результаты
    var track = document.getElementById('qTrack');
    var idx = i + 1; // позиция в треке
    quiz.idx = i;
    if (instant) track.style.transition = 'none';
    track.style.transform = 'translateX(-' + (idx * 100) + '%)';
    if (instant) { void track.offsetWidth; track.style.transition = ''; }

    app.querySelectorAll('.q-seg').forEach(function (s, si) {
      s.classList.toggle('cur', si === i);
      var a = quiz.answers[si];
      s.classList.toggle('ok', a != null && a === ch.quiz.questions[si].correct);
      s.classList.toggle('err', a != null && a !== ch.quiz.questions[si].correct);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function answer(optIdx) {
    var ch = COURSE[quiz.ch];
    var qi = quiz.idx;
    if (qi < 0 || qi >= ch.quiz.questions.length) return;
    if (quiz.answers[qi] != null) return; // уже отвечено

    var q = ch.quiz.questions[qi];
    quiz.answers[qi] = optIdx;
    var correct = optIdx === q.correct;
    if (correct) quiz.score++;

    var card = app.querySelector('.q-card:nth-child(' + (qi + 2) + ')');
    card.querySelectorAll('.q-opt').forEach(function (b, bi) {
      b.classList.add('locked');
      if (bi === q.correct) b.classList.add('is-correct');
      else if (bi === optIdx) b.classList.add('is-wrong');
      else b.classList.add('dim');
    });
    var why = card.querySelector('.q-why');
    var nextW = card.querySelector('[data-nextwrap]');
    setTimeout(function () {
      why.classList.add('open');
      nextW.classList.add('show');
      nextW.querySelector('button').focus({ preventScroll: true });
    }, 420);

    var seg = app.querySelector('.q-seg[data-seg="' + qi + '"]');
    seg.classList.remove('cur');
    seg.classList.add(correct ? 'ok' : 'err');
  }

  function showResults() {
    var ch = COURSE[quiz.ch];
    var n = ch.quiz.questions.length;
    var score = quiz.score;
    var p = score / n;

    quiz.finished = true;
    var st = chState(ch.id);
    if (st.quizBest == null || score > st.quizBest) { st.quizBest = score; save(); }
    updateGlobalChip();

    var verdict, msg;
    if (p >= 0.9)      { verdict = 'Профи-уровень!'; msg = 'Блестящий результат: вы уверенно владеете темой главы. Можно двигаться дальше с чистой совестью.'; }
    else if (p >= 0.7) { verdict = 'Уверенные знания'; msg = 'Крепкий результат. Загляните в разборы ошибок ниже — и глава закрыта на отлично.'; }
    else if (p >= 0.5) { verdict = 'Хорошая база'; msg = 'Половина верных ответов — уже есть опора. Перечитайте слайды по ошибочным темам и пройдите тест снова.'; }
    else               { verdict = 'Стоит повторить'; msg = 'Не беда: вернитесь к слайдам главы — и обязательно читайте разборы, они объясняют больше, чем сами ответы.'; }

    var rows = ch.quiz.questions.map(function (q, qi) {
      var ok = quiz.answers[qi] === q.correct;
      var txt = htmlToText(q.q);
      if (txt.length > 80) txt = txt.slice(0, 80).trim() + '…';
      return '<div class="r-row ' + (ok ? 'ok' : 'err') + '" style="--i:' + qi + '">' +
        '<span class="ri">' + (ok ? '✓' : '✕') + '</span><span>' + (qi + 1) + '. ' + txt + '</span></div>';
    }).join('');

    var nextChBtn = '';
    if (quiz.ch < COURSE.length - 1) {
      nextChBtn = '<button class="btn btn-primary" data-action="next-chapter">Следующая глава: ' + COURSE[quiz.ch + 1].title + ' →</button>';
    } else {
      nextChBtn = '<button class="btn btn-primary" data-action="back-home">Завершить курс</button>';
    }

    var holder = app.querySelector('[data-results]');
    holder.innerHTML =
      '<div class="q-card-inner q-results">' +
        '<div class="ring-wrap">' +
          '<svg class="ring-svg" viewBox="0 0 140 140">' +
            '<defs><linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#6d7cff"/><stop offset="100%" stop-color="#22d3ee"/>' +
            '</linearGradient></defs>' +
            '<circle class="ring-bg" cx="70" cy="70" r="58"/>' +
            '<circle class="ring-fg" id="ringFg" cx="70" cy="70" r="58"/>' +
          '</svg>' +
          '<div class="ring-val"><span class="rv-num" id="rvNum">0</span><span class="rv-den">из ' + n + '</span></div>' +
        '</div>' +
        '<h2 class="r-verdict">' + verdict + '</h2>' +
        '<p class="r-msg">' + msg + '</p>' +
        '<div class="r-list">' + rows + '</div>' +
        '<div class="r-cta">' +
          '<button class="btn btn-ghost" data-action="q-retry">Перепройти тест</button>' +
          '<button class="btn btn-ghost" data-action="q-to-chapter">К слайдам главы</button>' +
          nextChBtn +
        '</div>' +
      '</div>';

    qGoTo(n, false); // перейти к карточке результатов

    // анимация кольца и счётчика
    var C = 2 * Math.PI * 58;
    var ring = document.getElementById('ringFg');
    ring.style.strokeDasharray = C;
    ring.style.strokeDashoffset = C;
    setTimeout(function () { ring.style.strokeDashoffset = C * (1 - p); }, 350);

    var numEl = document.getElementById('rvNum');
    var t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / 1200);
      k = 1 - Math.pow(1 - k, 3);
      numEl.textContent = Math.round(score * k);
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    if (p >= 0.7) launchConfetti();
  }

  /* ---------- конфетти ---------- */
  function launchConfetti() {
    var layer = document.createElement('div');
    layer.className = 'confetti-layer';
    var colors = ['#6d7cff', '#22d3ee', '#a78bfa', '#34d399', '#fbbf24', '#f87171'];
    for (var i = 0; i < 90; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.width = (5 + Math.random() * 7) + 'px';
      piece.style.height = (8 + Math.random() * 8) + 'px';
      piece.style.background = colors[i % colors.length];
      piece.style.opacity = String(0.6 + Math.random() * 0.4);
      var dur = 2.2 + Math.random() * 1.8;
      piece.style.animationDuration = dur + 's';
      piece.style.animationDelay = (Math.random() * 0.7) + 's';
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 4200);
  }

  /* ============================================================
     ОБРАБОТКА КЛИКОВ
     ============================================================ */
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var a = el.getAttribute('data-action');

    switch (a) {
      case 'open-chapter': renderChapter(+el.getAttribute('data-ch')); break;
      case 'scroll-to-chapters':
        document.getElementById('chapters').scrollIntoView({ behavior: 'smooth' });
        break;
      case 'back-home': renderHome(); break;
      case 'prev-slide': goToSlide(cur.slide - 1); break;
      case 'next-slide': goToSlide(cur.slide + 1); break;
      case 'goto-slide': goToSlide(+el.getAttribute('data-i')); break;
      case 'start-quiz': renderQuiz(+el.getAttribute('data-ch')); break;
      case 'q-start': qGoTo(0); break;
      case 'q-answer': answer(+el.getAttribute('data-opt')); break;
      case 'q-next':
        if (quiz.idx + 1 < COURSE[quiz.ch].quiz.questions.length) qGoTo(quiz.idx + 1);
        else showResults();
        break;
      case 'q-retry': renderQuiz(quiz.ch); break;
      case 'q-to-chapter': renderChapter(quiz.ch); break;
      case 'next-chapter': renderChapter(quiz.ch + 1); break;
    }
  });

  // Enter/Space на карточках глав (доступность)
  app.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.chapter-card')) {
      e.preventDefault();
      renderChapter(+e.target.getAttribute('data-ch'));
    }
  });

  // клавиатурная навигация по слайдам
  document.addEventListener('keydown', function (e) {
    if (view !== 'chapter') return;
    if (e.key === 'ArrowRight') goToSlide(cur.slide + 1);
    if (e.key === 'ArrowLeft') goToSlide(cur.slide - 1);
  });

  // кнопка-логотип ведёт на главную
  document.getElementById('brandBtn').addEventListener('click', renderHome);

  /* ---------- старт ---------- */
  renderHome();
  updateGlobalChip();
})();
