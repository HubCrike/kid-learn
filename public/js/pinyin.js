// 拼音王国：声母/韵母卡片 + 发音示范 + 跟读(可选麦克风)
window.PinyinModule = (function () {
  function render() {
    const screen = document.getElementById('screen-pinyin');
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" data-home>⬅ 返回</button>' +
      '<div class="panel-title">🔤 拼音王国</div></div>' +
      '<h3 style="text-align:center;color:#4d96ff;font-size:24px;margin:6px 0;">声母（23个）</h3>' +
      '<div class="card-grid" id="sm-grid"></div>' +
      '<h3 style="text-align:center;color:#4d96ff;font-size:24px;margin:18px 0 6px;">韵母（24个）</h3>' +
      '<div class="card-grid" id="ym-grid"></div>';
    fill(screen.querySelector('#sm-grid'), KID_DATA.shengmu);
    fill(screen.querySelector('#ym-grid'), KID_DATA.yunmu);
    screen.querySelector('[data-home]').onclick = function () { KID_APP.showScreen('home'); };
  }

  function fill(grid, list) {
    list.forEach(function (item) {
      const b = document.createElement('button');
      b.className = 'pick-card';
      b.innerHTML = '<div class="pick-char">' + item.letter + '</div>';
      b.onclick = function () { openDetail(item); };
      grid.appendChild(b);
    });
  }

  function openDetail(item) {
    const screen = document.getElementById('screen-pinyin');
    const canListen = KID_AUDIO.listenSupported();
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back">⬅ 返回</button>' +
      '<div class="panel-title">' + item.letter + '</div></div>' +
      '<div class="detail">' +
        '<div class="detail-char" style="font-size:80px;">' + item.letter + '</div>' +
        '<div class="detail-pinyin">读音：' + item.read + '</div>' +
        '<div style="margin:14px 0;">' +
          '<button class="big-btn btn-sound" id="btn-sound">🔊 听发音</button>' +
          '<button class="big-btn btn-write" id="btn-read">🎤 跟我读</button>' +
        '</div>' +
        '<div class="feedback" id="fb"></div>' +
        (canListen ? '' : '<div class="medal-tip">提示：当前浏览器不支持麦克风跟读，多点“听发音”跟着读也很棒哦～</div>') +
      '</div>';
    screen.querySelector('#back').onclick = render;

    screen.querySelector('#btn-sound').onclick = function () {
      KID_AUDIO.speak(item.read, 'zh-CN');
      KID_REWARD.addPoints(1);
      if (KID_REWARD.awardMedal('pinyin')) { KID_REWARD.celebrate(); KID_REWARD.praiseToast('🏅 拼音达人！'); }
    };
    screen.querySelector('#btn-read').onclick = function () {
      const fb = screen.querySelector('#fb');
      fb.className = 'feedback'; fb.textContent = '';
      KID_AUDIO.speak(item.read, 'zh-CN');
      KID_AUDIO.listen('zh-CN', function (txt) {
        fb.className = 'feedback ok';
        fb.textContent = '👏 ' + KID_REWARD.randomPraise();
        KID_REWARD.addPoints(2);
        KID_REWARD.celebrate();
        KID_REWARD.praiseToast();
      });
    };
  }

  return { render: render };
})();
