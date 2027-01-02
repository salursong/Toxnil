/* Toxnil wellness finder and anonymous topic counts.
   Opens on the existing "tx-quiz" event. LIVE follows window.TOXNIL_LIVE in index.html. */
(function () {
  'use strict';
  var LIVE = window.TOXNIL_LIVE !== false;
  var IMG = '/img/r/';

  /* ---- Counting: only for visitors who accepted the analytics notice ---- */
  function count(name, params) {
    var ok = false;
    try { ok = localStorage.getItem('toxnil_consent') === 'granted'; } catch (e) {}
    if (ok && typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  // Keep search words only. Anything that could be an email, phone or order number is dropped.
  function cleanSearch(v) {
    v = String(v || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (v.length < 3 || v.length > 40 || /@|www\.|https?:|\d{5,}|(\d[\s-]?){6,}/.test(v)) return '';
    return v;
  }
  var timer, last = '';
  document.addEventListener('input', function (e) {
    if (!e.target || e.target.id !== 'site-search') return;
    clearTimeout(timer);
    timer = setTimeout(function () {
      var v = cleanSearch(e.target.value);
      if (v && v !== last) { last = v; count('view_search_results', { search_term: v }); }
    }, 1500);
  }, true);

  /* ---- Products: name, form, what it supports, vegetarian, women only ---- */
  var P = {
    'essential-magnesium': ['Essential Magnesium', 'Capsules', 'Supports muscle and nerve function and healthy bones.', 1],
    'ashwagandha': ['Ashwagandha', 'Tablets', 'A traditional root extract that supports your response to everyday stress.', 1],
    'whey-protein-blend': ['Whey Protein Blend', 'Powder', '24 g protein a serving to support muscle recovery.', 1],
    'marine-collagen-powder': ['Marine Collagen Powder', 'Powder', 'Supports hair, skin, nails and joints.', 0],
    'omega-3': ['Omega-3', 'Softgels', 'Fish oil that supports heart health.', 0],
    'women-hair-growth': ['Women Hair Growth', 'Capsules', 'A nutrient blend that supports healthy hair, scalp and nails.', 0, 1],
    'probiotic-30-billion': ['Probiotic 30 Billion', 'Capsules', 'Supports gut health and digestion.', 1],
    'womens-daily-multivitamin': ['Women\u2019s Daily Multivitamin', 'Tablets', 'Everyday vitamins and minerals for women.', 1, 1],
    'daily-basics-2-day': ['Daily Basics 2/Day', 'Capsules', 'An everyday multivitamin and mineral.', 1],
    'vitamin-d3': ['Vitamin D3', 'Softgels', 'Supports healthy bones and immune function.', 0],
    'tx-biotin-10000': ['Biotin 10,000 mcg', 'Tablets', 'Biotin and zinc to support hair, skin and nails.', 1],
    'tx-glutathione-vitamin-c-effervescent': ['Glutathione + Vitamin C', 'Effervescent tablets', 'Antioxidants that support skin radiance.', 1],
    'tx-creatine-monohydrate': ['Creatine Monohydrate', 'Powder', 'Supports strength and power in training.', 1]
  };
  /* Topic: label, count name, guide page, products, daily habit */
  var G = [
    ['Hair and skin', 'hair_skin', 'hair-and-skin', ['women-hair-growth', 'marine-collagen-powder', 'tx-biotin-10000', 'tx-glutathione-vitamin-c-effervescent'], 'Include a protein food at every meal, such as dal, curd, eggs or paneer.'],
    ['Fitness and strength', 'fitness', 'fitness-protein', ['tx-creatine-monohydrate', 'whey-protein-blend'], 'Train two or three times a week and keep a rest day in between.'],
    ['Digestion', 'digestion', 'gut-health', ['probiotic-30-billion'], 'Eat slowly, add one more vegetable a day and take a ten minute walk after dinner.'],
    ['Calm and rest', 'calm_rest', 'sleep-and-calm', ['ashwagandha', 'essential-magnesium'], 'Put screens away 45 minutes before bed and keep the same bedtime.'],
    ['Energy and stamina', 'energy', 'energy', ['daily-basics-2-day'], 'Start the day with water and breakfast, and get some morning light.'],
    ['Everyday immunity', 'immunity', 'immunity', ['vitamin-d3'], 'Sleep on time, wash hands often and add a seasonal fruit each day.'],
    ['Bones and joints', 'bones_joints', 'joint-comfort', ['essential-magnesium', 'vitamin-d3', 'marine-collagen-powder'], 'Take a short walk in daylight and add calcium foods such as ragi, sesame or curd.'],
    ['Heart wellness', 'heart', 'heart-health', ['omega-3'], 'Aim for 30 minutes of brisk walking on most days.'],
    ['Daily nutrition', 'daily_nutrition', 'daily-nutrition', ['womens-daily-multivitamin', 'daily-basics-2-day'], 'Try to put three colours of vegetables on your plate.']
  ];
  var Q = [
    ['What would you like to support?', G.map(function (g) { return g[0]; })],
    ['Who is it for?', ['A woman, 18 or over', 'A man, 18 or over', 'Any adult', 'Someone under 18']],
    ['Any food preference?', ['Vegetarian only', 'No preference']]
  ];

  var a = [], box = null, opener = null;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }

  function close() {
    if (!box) return;
    box.remove(); box = null; document.removeEventListener('keydown', keys, true);
    if (opener && opener.focus) opener.focus();
  }
  function keys(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab' || !box) return;
    var f = box.querySelectorAll('button,a[href]'), first = f[0], end = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
    else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
  }
  function matches() {
    return G[a[0]][3].map(function (k) { return [k, P[k]]; }).filter(function (m) {
      return (!m[1][4] || a[1] === 0) && (a[2] === 1 || m[1][3]);
    }).slice(0, 3);
  }
  function draw() {
    var body = box.querySelector('.quiz-body'), s = a.length, h = el('h2'), g = G[a[0]];
    body.textContent = ''; h.tabIndex = -1; h.style.outline = 'none';
    var minor = a[1] === 3;
    if (s < 3 && !minor) {
      body.append(el('p', 'eyebrow', 'Question ' + (s + 1) + ' of 3'));
      h.textContent = Q[s][0]; body.append(h);
      var o = el('div', 'quiz-opts');
      Q[s][1].forEach(function (t, i) {
        o.append(btn('qo', t, function () {
          a.push(i);
          if (s === 0) count('finder_topic_' + G[i][1]);
          if (a.length === 3) count('finder_finished');
          draw();
        }));
      });
      body.append(o);
    } else if (minor) {
      h.textContent = 'Our products are for adults';
      body.append(h, el('p', '', 'For anyone under 18, please ask a doctor or dietitian. Regular meals, sleep and play are the best start.'));
    } else {
      var r = matches();
      h.textContent = (r.length ? 'Your matches for ' : 'No vegetarian match yet for ') + g[0].toLowerCase();
      body.append(h);
      if (!r.length) body.append(el('p', '', 'Our current product for this goal is not vegetarian. Here is a daily habit you can start with.'));
      var list = el('div', 'quiz-res');
      r.forEach(function (m) {
        var row = el('div', 'txf-row'), im = el('img'), d = el('div');
        im.src = IMG + m[0] + (/^(ashwagandha|daily\-basics\-2\-day|essential\-magnesium|marine\-collagen\-powder|omega\-3|probiotic\-30\-billion|tx\-biotin\-10000|tx\-creatine\-monohydrate|tx\-glutathione\-vitamin\-c\-effervescent|vitamin\-d3|whey\-protein\-blend|women\-hair\-growth|womens\-daily\-multivitamin)$/.test(m[0]) ? '.webp?v=5' : '.webp?v=3'); im.alt = ''; im.width = 76; im.height = 76;
        im.addEventListener('error', function () { im.remove(); });
        d.append(el('b', '', m[1][0]), el('p', '', m[1][2]), el('small', '', m[1][1] + ', ' + (m[1][3] ? 'vegetarian' : 'not vegetarian') + (LIVE ? '' : '. Coming soon.')));
        row.append(im, d); list.append(row);
      });
      var tip = el('div', 'txf-tip'); tip.append(el('b', '', 'One habit to start today'), el('p', '', g[4]));
      var link = el('a', 'btn btn-primary', 'Read the guide'); link.href = '/concern/' + g[2] + '/';
      body.append(list, tip, link);
    }
    if (s) {
      var nav = el('div', 'txf-nav');
      nav.append(btn('link', '\u2190 Back', function () { a.pop(); draw(); }), btn('link', 'Start again', function () { a = []; draw(); }));
      body.append(nav);
    }
    body.append(el('p', 'txf-note', 'General wellness guidance only, not medical advice. This finder does not diagnose anything. Food supplements are not for medicinal use and do not replace a varied diet. Please ask your doctor first if you are pregnant or nursing, take medicines or are under medical care.'));
    box.firstChild.scrollTop = 0; h.focus({ preventScroll: true });
  }
  function open() {
    if (box) return;
    opener = document.activeElement; a = [];
    box = el('div', 'overlay');
    var m = el('div', 'modal quiz'); m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Find your supplement');
    var x = btn('icon-btn modal-close', '\u2715', close); x.setAttribute('aria-label', 'Close');
    m.append(x, el('div', 'quiz-body')); box.append(m);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.body.append(box); document.addEventListener('keydown', keys, true);
    count('finder_open'); draw();
  }

  var css = el('style');
  css.textContent = '.txf-row{display:flex;gap:14px;align-items:center;padding:12px;border:1px solid var(--line);border-radius:14px}.txf-row img{width:76px;height:76px;object-fit:contain;border-radius:10px;background:var(--chip);flex:none}.txf-row b{font:600 18px/1.25 Jost,Inter,sans-serif}.txf-row p{margin:3px 0}.txf-row small{font-size:14px;color:var(--ink-2)}.txf-tip{background:var(--chip);border-radius:14px;padding:14px 16px;margin:0 0 16px}.txf-tip p{margin:4px 0 0}.txf-nav{display:flex;gap:22px;margin-top:10px}.txf-nav button{min-height:44px;background:none;border:0;padding:0;color:var(--ink);text-decoration:underline;cursor:pointer}.txf-note{font-size:13px;line-height:1.5;color:var(--ink-2);margin:14px 0 0}.quiz .qo{min-height:52px}';
  document.head.append(css);
  // Capture and stop, so an older questionnaire on the same event never opens as well.
  window.addEventListener('tx-quiz', function (e) { e.stopImmediatePropagation(); open(); }, true);
})();
