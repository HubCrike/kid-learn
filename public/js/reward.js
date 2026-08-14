// 游戏化激励：积分、勋章、撒花鼓励动画
window.KID_REWARD = (function () {
  const POINTS_KEY = 'kid_points';
  const MEDAL_KEY = 'kid_medals';
  const PRAISES = ['太棒了！', '你真聪明！', '了不起！', '答对啦！', '好厉害！', '继续加油！', '完美！', '你是最棒的！'];

  function getPoints() {
    return parseInt(localStorage.getItem(POINTS_KEY) || '0', 10) || 0;
  }
  function addPoints(n) {
    const v = getPoints() + n;
    localStorage.setItem(POINTS_KEY, String(v));
    updatePointsUI();
    return v;
  }
  function updatePointsUI() {
    const el = document.getElementById('points-badge');
    if (el) el.textContent = '⭐ ' + getPoints();
  }

  function getMedals() {
    try { return JSON.parse(localStorage.getItem(MEDAL_KEY) || '[]'); }
    catch (e) { return []; }
  }
  function awardMedal(id) {
    const list = getMedals();
    if (list.indexOf(id) === -1) {
      list.push(id);
      localStorage.setItem(MEDAL_KEY, JSON.stringify(list));
      return true; // 首次获得
    }
    return false;
  }
  function hasMedal(id) {
    return getMedals().indexOf(id) !== -1;
  }

  function randomPraise() {
    return PRAISES[Math.floor(Math.random() * PRAISES.length)];
  }

  // 撒花动画（全屏 canvas 粒子）
  function celebrate() {
    const canvas = document.getElementById('confetti');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = window.innerWidth;
    const H = canvas.height = window.innerHeight;
    const colors = ['#ff5e7e', '#ffd166', '#06d6a0', '#4cc9f0', '#b5179e', '#ff9f1c'];
    const N = 120;
    const parts = [];
    for (let i = 0; i < N; i++) {
      parts.push({
        x: Math.random() * W,
        y: -20 - Math.random() * H * 0.4,
        r: 6 + Math.random() * 8,
        c: colors[i % colors.length],
        vy: 3 + Math.random() * 4,
        vx: -2 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vr: -0.2 + Math.random() * 0.4
      });
    }
    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y < H + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
        ctx.restore();
      }
      frame++;
      if (alive && frame < 240) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    }
    tick();
  }

  // 顶部飘出一句鼓励语
  function praiseToast(text) {
    text = text || randomPraise();
    let t = document.getElementById('praise-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'praise-toast';
      t.className = 'praise-toast';
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.remove('show');
    void t.offsetWidth; // 重置动画
    t.classList.add('show');
  }

  return {
    getPoints: getPoints,
    addPoints: addPoints,
    updatePointsUI: updatePointsUI,
    getMedals: getMedals,
    awardMedal: awardMedal,
    hasMedal: hasMedal,
    randomPraise: randomPraise,
    celebrate: celebrate,
    praiseToast: praiseToast
  };
})();
