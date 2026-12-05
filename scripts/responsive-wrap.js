(function () {
  'use strict';

  var PREF_KEY = 'norotik-noronlar-olcek-v1';
  var SCALES = [100, 110, 120];
  var scaleIdx = 0;

  try {
    var saved = parseInt(window.localStorage.getItem(PREF_KEY) || '100', 10);
    var found = SCALES.indexOf(saved);
    if (found !== -1) scaleIdx = found;
  } catch (e) {
    /* ignore */
  }

  function applyScale() {
    var pct = SCALES[scaleIdx];
    document.documentElement.style.setProperty('--yazi-olcek', (pct / 100).toFixed(2));
    var btn = document.getElementById('yazi-olcek-btn');
    if (btn) {
      btn.textContent = 'Aa ' + pct + '%';
      btn.classList.toggle('aktif', pct !== 100);
    }
  }

  function fitStage() {
    var dis = document.getElementById('sahne-dis');
    var kutu = document.getElementById('sahne-kutu');
    var frame = document.getElementById('noron-frame');
    if (!dis || !kutu || !frame) return;

    var cs = window.getComputedStyle(dis);
    var padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    var avail = Math.max(240, dis.clientWidth - padX);
    var ratio = Math.min(1, avail / 960);

    kutu.style.width = Math.floor(960 * ratio) + 'px';
    kutu.style.height = Math.floor(540 * ratio) + 'px';
    frame.style.transform = 'scale(' + ratio.toFixed(5) + ')';
  }

  function init() {
    applyScale();
    fitStage();

    var btn = document.getElementById('yazi-olcek-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        scaleIdx = (scaleIdx + 1) % SCALES.length;
        try {
          window.localStorage.setItem(PREF_KEY, String(SCALES[scaleIdx]));
        } catch (e) {
          /* ignore */
        }
        applyScale();
      });
    }

    window.addEventListener('resize', fitStage, { passive: true });
    window.addEventListener('orientationchange', function () {
      window.setTimeout(fitStage, 120);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* 12 Aralık 2026 lansmanına dek GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;if(Date.now()>=Date.parse("2026-12-12T00:00:00+03:00"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
