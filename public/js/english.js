// 英语小屋：图文单词 + 发音 + 跟读(可选麦克风)
window.EnglishModule = (function () {
  function render() {
    const screen = document.getElementById('screen-english');
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" data-home>⬅ 返回</button>' +
      '<div class="panel-title">🔡 英语小屋</div></div>' +
      '<div class="card-grid" id="en-grid"></div>';
    const grid = screen.querySelector('#en-grid');
    KID_DATA.english.forEach(function (item) {
      const b = document.createElement('button');
      b.className = 'pick-card';
      b.innerHTML =
        '<div class="pick-emoji">' + item.emoji + '</div>' +
        '<div class="pick-char" style="font-size:26px;">' + item.en + '</div>' +
        '<div class="pick-label">' + item.zh + '</div>';
      b.onclick = function () { openDetail(item); };
      grid.appendChild(b);
    });
    screen.querySelector('[data-home]').onclick = function () { KID_APP.showScreen('home'); };
  }

  function openDetail(item) {
    const screen = document.getElementById('screen-english');
    const canListen = KID_AUDIO.listenSupported();
    screen.innerHTML =
      '<div class="panel-head"><button class="back-btn" id="back">⬅ 返回</button>' +
      '<div class="panel-title">' + item.en + '</div></div>' +
      '<div class="detail">' +
        '<div class="detail-emoji">' + item.emoji + '</div>' +
        '<div class="detail-char" style="font-size:54px;">' + item.en + '</div>' +
        '<div class="detail-meaning">' + item.zh + '</div>' +
        '<div style="margin:14px 0;">' +
          '<button class="big-btn btn-sound" id="btn-sound">🔊 听单词</button>' +
          '<button class="big-btn btn-write" id="btn-read">🎤 跟我读</button>' +
        '</div>' +
        '<div class="feedback" id="fb"></div>' +
        (canListen ? '' : '<div class="medal-tip">提示：当前浏览器不支持麦克风，多点“听单词”跟着读也很棒哦～</div>') +
      '</div>';
    screen.querySelector('#back').onclick = render;

    screen.querySelector('#btn-sound').onclick = function () {
      KID_AUDIO.speak(item.en, 'en-US', 0.9);
      KID_REWARD.addPoints(1);
      if (KID_REWARD.awardMedal('english')) { KID_REWARD.celebrate(); KID_REWARD.praiseToast('🏅 英语小明星！'); }
    };
    screen.querySelector('#btn-read').onclick = function () {
      const fb = screen.querySelector('#fb');
      fb.className = 'feedback'; fb.textContent = '';
      KID_AUDIO.speak(item.en, 'en-US', 0.9);
      KID_AUDIO.listen('en-US', function () {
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
