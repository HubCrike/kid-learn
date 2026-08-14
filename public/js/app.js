// 主控：路由(hash)、首页、勋章墙、初始化
window.KID_APP = (function () {
  const MEDAL_DEFS = [
    { id: 'char', name: '汉字小能手', emoji: '📝', tip: '在汉字乐园听发音或描红' },
    { id: 'pinyin', name: '拼音达人', emoji: '🔤', tip: '在拼音王国听发音或跟读' },
    { id: 'english', name: '英语小明星', emoji: '🔡', tip: '在英语小屋听单词或跟读' },
    { id: 'math1', name: '10以内小能手', emoji: '🥉', tip: '通关数学第 1 关' },
    { id: 'math2', name: '20以内小达人', emoji: '🥈', tip: '通关数学第 2 关' },
    { id: 'math3', name: '30以内数学大王', emoji: '🏆', tip: '通关数学第 3 关' }
  ];

  const SCREENS = {
    char: function () { CharacterModule.render(); },
    pinyin: function () { PinyinModule.render(); },
    english: function () { EnglishModule.render(); },
    math: function () { MathModule.render(); },
    medals: function () { renderMedals(); }
  };

  function showScreen(name) {
    if (!document.getElementById('screen-' + name)) name = 'home';
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.remove('active'); });
    const el = document.getElementById('screen-' + name);
    if (el) el.classList.add('active');
    if (SCREENS[name]) SCREENS[name]();
    KID_REWARD.updatePointsUI();
    if (location.hash !== '#' + name) location.hash = name;
  }

  function renderMedals() {
    const screen = document.getElementById('screen-medals');
    const earned = KID_REWARD.getMedals();
    let cards = '';
    MEDAL_DEFS.forEach(function (m) {
      const has = earned.indexOf(m.id) >= 0;
      cards +=
        '<div class="medal-item' + (has ? ' earned' : '') + '">' +
          '<div class="medal-emoji">' + m.emoji + '</div>' +
          '<div class="medal-name">' + m.name + '</div>' +
          '<div class="medal-tip">' + (has ? '已获得 ✅' : m.tip) + '</div>' +
        '</div>';
    });
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" data-home>⬅ 返回</button>' +
      '<div class="panel-title">🏅 我的勋章</div></div>' +
      '<div class="medal-grid">' + cards + '</div>';
    screen.querySelector('[data-home]').onclick = function () { showScreen('home'); };
  }

  function init() {
    KID_REWARD.updatePointsUI();
    document.getElementById('home-btn').onclick = function () { showScreen('home'); };
    document.getElementById('medal-btn').onclick = function () { showScreen('medals'); };
    document.querySelectorAll('.module-card[data-go]').forEach(function (c) {
      c.onclick = function () { showScreen(c.getAttribute('data-go')); };
    });
    const h = location.hash.replace('#', '');
    showScreen(h || 'home');
  }

  return { showScreen: showScreen, init: init };
})();

window.addEventListener('DOMContentLoaded', function () { KID_APP.init(); });
