// 音频封装：基于浏览器 Web Speech API，无需任何音频文件
window.KID_AUDIO = (function () {
  function speak(text, lang, rate) {
    lang = lang || 'zh-CN';
    rate = rate == null ? 0.8 : rate; // 放慢语速，适合幼儿
    if (!('speechSynthesis' in window)) {
      console.warn('当前浏览器不支持语音合成');
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1.25; // 略微童声化
      u.volume = 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      console.warn('发音失败', e);
      return false;
    }
  }

  function listenSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  // 跟读识别：回调 (transcript|null)。不支持时直接回调 null（交给上层做“完成”按钮）
  function listen(lang, cb) {
    lang = lang || 'zh-CN';
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { cb(null); return; }
    try {
      const r = new SR();
      r.lang = lang;
      r.interimResults = false;
      r.maxAlternatives = 1;
      r.onresult = function (e) {
        const t = e.results[0][0].transcript || '';
        cb(t);
      };
      r.onerror = function () { cb(null); };
      r.onend = function () { /* 自然结束 */ };
      r.start();
    } catch (e) {
      cb(null);
    }
  }

  return {
    speak: speak,
    listen: listen,
    listenSupported: listenSupported,
    ttsSupported: function () { return 'speechSynthesis' in window; }
  };
})();
