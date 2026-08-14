// 汉字乐园：分类菜单 + 按需懒加载
window.KID_HANZI = window.KID_HANZI || [];

window.CharacterModule = (function () {
  // 声调 → 韵母/声调号
  const TONE = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['ü', 1], 'ǘ': ['ü', 2], 'ǚ': ['ü', 3], 'ǜ': ['ü', 4]
  };
  const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'z', 'c', 's', 'r', 'y', 'w'];
  const TONE_NAME = { 0: '轻声', 1: '一声（阴平）', 2: '二声（阳平）', 3: '三声（上声）', 4: '四声（去声）' };

  // 分类清单：每个分类对应一个按需加载的数据文件
  const CATEGORIES = [
    { id: 'p1',  name: '数字·时间', emoji: '🧮', file: './js/hanzi_part1.js' },
    { id: 'p2',  name: '动作·学习', emoji: '✏️', file: './js/hanzi_part2.js' },
    { id: 'p3',  name: '动物·食物', emoji: '🐾', file: './js/hanzi_part3.js' },
    { id: 'p4',  name: '物品·工具', emoji: '🧰', file: './js/hanzi_part4.js' },
    { id: 'p5',  name: '动作·情感', emoji: '❤️', file: './js/hanzi_part5.js' },
    { id: 'p6',  name: '量词·虚词', emoji: '🔢', file: './js/hanzi_part6.js' },
    { id: 'p7',  name: '自然·身体', emoji: '🌿', file: './js/hanzi_part7.js' },
    { id: 'p8',  name: '言语·作物', emoji: '💬', file: './js/hanzi_part8.js' },
    { id: 'p9',  name: '感官·动态', emoji: '🎯', file: './js/hanzi_part9.js' },
    { id: 'p10', name: '代词·场所', emoji: '🏠', file: './js/hanzi_part10.js' }
  ];

  const cache = {}; // 分类 id -> 去重后的汉字数组

  function dedup(list) {
    const m = new Map();
    list.forEach(function (x) { if (x && x.z && !m.has(x.z)) m.set(x.z, x); });
    return Array.from(m.values());
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('加载失败：' + src)); };
      document.head.appendChild(s);
    });
  }

  // 懒加载：首次点击才注入对应数据文件，并缓存
  function loadCategory(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    const cat = CATEGORIES.find(function (c) { return c.id === id; });
    if (!cat) return Promise.resolve([]);
    const before = (window.KID_HANZI || []).length;
    return loadScript(cat.file).then(function () {
      const added = (window.KID_HANZI || []).slice(before);
      cache[id] = dedup(added);
      return cache[id];
    });
  }

  function decompose(py) {
    let base = '';
    let sd = 0;
    for (let i = 0; i < py.length; i++) {
      const ch = py[i];
      if (TONE[ch]) { base += TONE[ch][0]; sd = TONE[ch][1]; }
      else { base += ch; }
    }
    let sm = '';
    for (let i = 0; i < INITIALS.length; i++) {
      if (base.indexOf(INITIALS[i]) === 0) { sm = INITIALS[i]; break; }
    }
    const ym = sm ? py.slice(sm.length) : py;
    return { sm: sm || '∅', ym: ym, sd: sd };
  }

  // 分类菜单入口（初始只渲染这里，不加载任何汉字数据）
  function render() {
    const screen = document.getElementById('screen-char');
    let html =
      '<div class="panel-head"><button class="back-btn" data-home>⬅ 返回</button>' +
      '<div class="panel-title">📝 汉字乐园</div></div>' +
      '<div class="cat-hint">共 1025 个常用字，点击分类按需加载</div>' +
      '<div class="cat-grid">';
    CATEGORIES.forEach(function (c) {
      html +=
        '<button class="cat-card" data-cat="' + c.id + '">' +
          '<div class="cat-emoji">' + c.emoji + '</div>' +
          '<div class="cat-name">' + c.name + '</div>' +
        '</button>';
    });
    html += '</div>';
    screen.innerHTML = html;
    screen.querySelector('[data-home]').onclick = function () { KID_APP.showScreen('home'); };
    screen.querySelectorAll('.cat-card').forEach(function (b) {
      b.onclick = function () { showCategory(b.getAttribute('data-cat')); };
    });
  }

  function showCategory(id) {
    const cat = CATEGORIES.find(function (c) { return c.id === id; });
    if (!cat) return;
    const screen = document.getElementById('screen-char');
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back-cat">⬅ 返回</button>' +
      '<div class="panel-title">' + cat.emoji + ' ' + cat.name + '</div></div>' +
      '<div class="loading" id="loading">⏳ 加载中…</div>';
    screen.querySelector('#back-cat').onclick = render;
    loadCategory(id).then(function (list) {
      renderList(cat, list);
    }).catch(function (e) {
      screen.querySelector('#loading').textContent = '😢 ' + e.message;
    });
  }

  function renderList(cat, list) {
    const screen = document.getElementById('screen-char');
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back-cat">⬅ 返回</button>' +
      '<div class="panel-title">' + cat.emoji + ' ' + cat.name + '</div></div>' +
      '<div class="char-search"><input id="char-search" type="text" placeholder="🔍 本分类内搜索…" /></div>' +
      '<div class="card-grid" id="char-grid"></div>' +
      '<div class="char-count" id="char-count">共 ' + list.length + ' 字</div>';
    const grid = screen.querySelector('#char-grid');
    list.forEach(function (item) {
      const b = document.createElement('button');
      b.className = 'pick-card';
      b.dataset.k = (item.z + ' ' + item.py).toLowerCase();
      b.innerHTML =
        '<div class="pick-char">' + item.z + '</div>' +
        '<div class="pick-label">' + item.py + '</div>';
      b.onclick = function () { openDetail(item, list); };
      grid.appendChild(b);
    });
    screen.querySelector('#back-cat').onclick = render;
    const search = screen.querySelector('#char-search');
    search.addEventListener('input', function () {
      const kw = search.value.trim().toLowerCase();
      grid.querySelectorAll('.pick-card').forEach(function (c) {
        c.style.display = (kw === '' || c.dataset.k.indexOf(kw) !== -1) ? '' : 'none';
      });
    });
  }

  function openDetail(item, list) {
    const screen = document.getElementById('screen-char');
    const d = decompose(item.py);
    const smTxt = d.sm === '∅' ? '无（零声母）' : d.sm;
    const sp = d.sm === '∅' ? '直接读 ' + item.py : (d.sm + ' + ' + d.ym + ' → ' + item.py);

    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back-grid">⬅ 返回</button>' +
      '<div class="panel-title">' + item.z + '</div></div>' +
      '<div class="detail">' +
        '<div class="detail-char">' + item.z + '</div>' +
        '<div class="detail-pinyin">' + item.py + '</div>' +
        '<div class="decomp">' +
          '<div class="decomp-row"><span class="decomp-tag">声母</span>' + smTxt + '</div>' +
          '<div class="decomp-row"><span class="decomp-tag">韵母</span>' + (d.ym || '—') + '</div>' +
          '<div class="decomp-row"><span class="decomp-tag">声调</span>' + TONE_NAME[d.sd] + '</div>' +
          '<div class="decomp-row decomp-spell">拼读：' + sp + '</div>' +
        '</div>' +
        '<div class="detail-meaning">' + (item.ex || '') + '</div>' +
        '<div class="writer-box" id="writer-target"></div>' +
        '<div>' +
          '<button class="big-btn btn-sound" id="btn-sound">🔊 听一听</button>' +
          '<button class="big-btn btn-write" id="btn-write">✏️ 我来写</button>' +
          '<button class="big-btn btn-next" id="btn-next">➡️ 下一个</button>' +
        '</div>' +
      '</div>';

    screen.querySelector('#back-grid').onclick = function () {
      const cat = CATEGORIES.find(function (c) { return cache[c.id] === list; });
      renderList(cat, list);
    };

    let writer = null;
    function ensureWriter() {
      if (writer || !window.HanziWriter) return writer;
      try {
        writer = HanziWriter.create('writer-target', item.z, {
          width: 260, height: 260, padding: 8,
          showOutline: true, strokeColor: '#ff5e7e', radicalColor: '#2c9cff',
          delayBetweenStrokes: 280, strokeAnimationSpeed: 0.8
        });
      } catch (e) { writer = null; }
      return writer;
    }
    ensureWriter();
    if (writer) { try { writer.animateCharacter(); } catch (e) {} }

    screen.querySelector('#btn-sound').onclick = function () {
      KID_AUDIO.speak(item.z + '，' + item.py);
      KID_REWARD.addPoints(1);
      if (KID_REWARD.awardMedal('char')) { KID_REWARD.celebrate(); KID_REWARD.praiseToast('🏅 汉字小能手！'); }
    };
    screen.querySelector('#btn-write').onclick = function () {
      if (ensureWriter() && writer) { try { writer.quiz(); } catch (e) {} }
    };
    screen.querySelector('#btn-next').onclick = function () {
      const idx = list.indexOf(item);
      const next = list[(idx + 1) % list.length];
      KID_REWARD.addPoints(1);
      openDetail(next, list);
    };
  }

  return { render: render };
})();
