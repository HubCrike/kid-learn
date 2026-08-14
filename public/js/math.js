// 数学闯关：emoji 计数可视化 + 点击/拖拽答题 + 三关卡
window.MathModule = (function () {
  const EMOJIS = ['🍎', '🍊', '🍇', '⭐', '🐟', '🌸', '🍉', '🐥'];
  const PER_LEVEL = 5;
  const MEDAL = { 1: 'math1', 2: 'math2', 3: 'math3' };

  function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function repeat(s, n) { const a = []; for (let i = 0; i < n; i++) a.push(s); return a; }
  function medalEmoji(id) { return id === 'math1' ? '🥉' : id === 'math2' ? '🥈' : '🏆'; }

  function render() {
    const screen = document.getElementById('screen-math');
    const earned = KID_REWARD.getMedals();
    const badge = function (id) {
      return earned.indexOf(id) >= 0 ? '<div style="font-size:30px;margin-top:6px">' + medalEmoji(id) + '</div>' : '';
    };
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" data-home>⬅ 返回</button>' +
      '<div class="panel-title">➕ 数学闯关</div></div>' +
      '<div class="level-grid">' +
        '<button class="level-card lv1" data-lv="1"><div class="level-title">第 1 关</div><div class="level-sub">10 以内加减法</div>' + badge('math1') + '</button>' +
        '<button class="level-card lv2" data-lv="2"><div class="level-title">第 2 关</div><div class="level-sub">20 以内加减法</div>' + badge('math2') + '</button>' +
        '<button class="level-card lv3" data-lv="3"><div class="level-title">第 3 关</div><div class="level-sub">20~30 加减法</div>' + badge('math3') + '</button>' +
      '</div>';
    screen.querySelector('[data-home]').onclick = function () { KID_APP.showScreen('home'); };
    screen.querySelectorAll('[data-lv]').forEach(function (btn) {
      btn.onclick = function () { startLevel(parseInt(btn.getAttribute('data-lv'), 10)); };
    });
  }

  function genProblem(level) {
    let a, b, op;
    if (level === 1) {
      op = Math.random() < 0.5 ? '+' : '-';
      if (op === '+') { a = rand(1, 8); b = rand(1, 9 - a); }
      else { a = rand(2, 10); b = rand(1, a); }
    } else if (level === 2) {
      if (Math.random() < 0.5) { op = '+'; a = rand(1, 15); b = rand(1, 20 - a); }
      else { op = '-'; a = rand(2, 20); b = rand(1, Math.min(a, 15)); }
    } else {
      op = Math.random() < 0.5 ? '+' : '-';
      if (op === '+') { a = rand(15, 28); b = rand(1, 30 - a); }
      else { a = rand(21, 30); b = rand(1, Math.min(a - 20, 9)); }
    }
    return { a: a, b: b, op: op, ans: op === '+' ? a + b : a - b };
  }

  function startLevel(level) {
    let idx = 0;
    function next() {
      if (idx >= PER_LEVEL) { finishLevel(level); return; }
      const p = genProblem(level);
      showProblem(p, level, idx, function () { idx++; next(); });
    }
    next();
  }

  function showProblem(p, level, idx, onCorrect) {
    const screen = document.getElementById('screen-math');
    const emoji = EMOJIS[rand(0, EMOJIS.length - 1)];
    const counterA = repeat(emoji, p.a).join(' ');
    const counterB = p.op === '+' ? repeat(emoji, p.b).join(' ') : '';
    const ans = p.ans;

    const choices = new Set([ans]);
    while (choices.size < 3) {
      let d = ans + rand(-3, 3);
      if (d < 0 || d === ans) continue;
      if (level === 3 && d > 30) continue;
      choices.add(d);
    }
    const choiceArr = Array.from(choices).sort(function () { return Math.random() - 0.5; });

    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back">⬅ 退出</button><div class="panel-title">第 ' + level + ' 关</div></div>' +
      '<div class="quiz">' +
        '<div class="quiz-progress">第 ' + (idx + 1) + ' / ' + PER_LEVEL + ' 题　·　答对得 ⭐3</div>' +
        '<div class="counter">' + counterA + (p.op === '+' ? '　+　' + counterB : '') + '</div>' +
        '<div class="equation">' + p.a + ' <span class="eq-op">' + p.op + '</span> ' + p.b +
          ' = <span class="drop-slot" id="slot">?</span></div>' +
        '<div class="choices" id="choices"></div>' +
        '<div class="feedback" id="fb"></div>' +
        '<div class="medal-tip">小提示：点数字，或把数字拖到方框里</div>' +
      '</div>';

    screen.querySelector('#back').onclick = function () { KID_APP.showScreen('home'); };
    const slot = screen.querySelector('#slot');
    const fb = screen.querySelector('#fb');
    const choicesBox = screen.querySelector('#choices');
    let answered = false;

    function check(val, el) {
      if (answered) return;
      if (val === ans) {
        answered = true;
        slot.textContent = val; slot.classList.add('filled');
        if (el) el.classList.add('correct');
        fb.className = 'feedback ok'; fb.textContent = '🎉 ' + KID_REWARD.randomPraise();
        KID_REWARD.addPoints(3);
        KID_REWARD.celebrate();
        KID_REWARD.praiseToast();
        setTimeout(onCorrect, 1000);
      } else {
        if (el) { el.classList.add('wrong'); setTimeout(function () { el.classList.remove('wrong'); }, 450); }
        fb.className = 'feedback no'; fb.textContent = '再试一次吧 💪';
      }
    }

    choiceArr.forEach(function (val) {
      const c = document.createElement('button');
      c.className = 'choice'; c.textContent = val; c.setAttribute('draggable', 'true');
      c.dataset.val = val;
      c.addEventListener('click', function () { check(val, c); });
      c.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', String(val)); });
      choicesBox.appendChild(c);
    });

    slot.addEventListener('dragover', function (e) { e.preventDefault(); });
    slot.addEventListener('drop', function (e) {
      e.preventDefault();
      const val = parseInt(e.dataTransfer.getData('text/plain'), 10);
      const el = choicesBox.querySelector('.choice[data-val="' + val + '"]');
      check(val, el);
    });
  }

  function finishLevel(level) {
    const screen = document.getElementById('screen-math');
    const medalId = MEDAL[level];
    const isNew = KID_REWARD.awardMedal(medalId);
    KID_REWARD.addPoints(10);
    if (isNew) KID_REWARD.celebrate();
    const emoji = medalEmoji(medalId);
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back">⬅ 返回</button><div class="panel-title">🎊 过关啦</div></div>' +
      '<div class="detail">' +
        '<div class="detail-emoji">' + emoji + '</div>' +
        '<div class="detail-char" style="font-size:40px;">第 ' + level + ' 关 完成！</div>' +
        (isNew ? '<div class="detail-meaning">获得新勋章！</div>' : '<div class="detail-meaning">勋章已拥有</div>') +
        '<div style="margin-top:14px;">' +
          '<button class="big-btn btn-next" id="again">🔁 再玩一次</button>' +
          '<button class="big-btn btn-sound" id="home2">🏠 回首页</button>' +
        '</div>' +
      '</div>';
    screen.querySelector('#back').onclick = function () { KID_APP.showScreen('home'); };
    screen.querySelector('#again').onclick = function () { startLevel(level); };
    screen.querySelector('#home2').onclick = function () { KID_APP.showScreen('home'); };
    KID_REWARD.praiseToast('🏅 恭喜过关！');
  }

  return { render: render };
})();
