'use strict';
// ===== MOBILE: full layar adaptif Android/iOS, kunci landscape, layar mulai, PWA =====
(function () {
  const de = document.documentElement;
  const qs = new URLSearchParams(location.search);
  const forceMobile = qs.get('mobile') === '1';
  const forceDesktop = qs.get('mobile') === '0';
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIPhone = /iPhone|iPod/.test(ua);
  const isMobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk/i.test(ua) || isIOS;
  const isTouch = !forceDesktop && (forceMobile || isMobileUA || matchMedia('(pointer: coarse) and (hover: none)').matches);
  if (isTouch) document.body.classList.add('is-mobile');
  else document.body.classList.remove('is-mobile');
  // Jika pengguna benar-benar menyentuh layar di perangkat hybrid, aktifkan mode HUD mobile; tekan keyboard di PC mengembalikan mode PC
  addEventListener('touchstart', () => { if (!forceDesktop) document.body.classList.add('is-mobile'); }, { passive: true });
  addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (!forceMobile && !isMobileUA) {
      document.body.classList.remove('is-mobile');
      const t = document.getElementById('touch');
      if (t) t.classList.remove('fight', 'hub');
    }
  }, { passive: true });
  const isStandalone = matchMedia('(display-mode: fullscreen)').matches ||
    matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;

  function lockLandscape() {
    try {
      if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => { });
    } catch (e) { }
  }
  function goFull() {
    if (fsEl()) { lockLandscape(); return; }
    const req = de.requestFullscreen || de.webkitRequestFullscreen || de.msRequestFullscreen;
    if (!req) return;
    try {
      const p = req.call(de, { navigationUI: 'hide' });
      if (p && p.then) p.then(lockLandscape).catch(() => { }); else lockLandscape();
    } catch (e) { }
  }

  // ---- Layar mulai (hanya HP/tablet, bukan saat sudah terpasang sebagai aplikasi/full layar) ----
  const startEl = document.getElementById('start');
  function hideStart() { if (startEl) startEl.classList.remove('show'); }
  if (startEl && isTouch && !isStandalone && !fsEl()) {
    startEl.classList.add('show');
    if (isIPhone) startEl.classList.add('is-iphone');
    const begin = e => {
      if (e && e.preventDefault) e.preventDefault();
      try { if (typeof initAudio === 'function') initAudio(); } catch (x) { }
      goFull();
      hideStart();
      setTimeout(fitNow, 120);
    };
    startEl.addEventListener('pointerup', begin);
    startEl.addEventListener('touchend', begin, { passive: false });
    startEl.addEventListener('click', begin);
  }

  // ---- Hitung ulang ukuran game saat rotasi / full layar / address bar berubah ----
  function fitNow() { try { if (typeof fit === 'function') fit(); } catch (e) { } }
  ['orientationchange', 'fullscreenchange', 'webkitfullscreenchange'].forEach(ev => {
    addEventListener(ev, () => { fitNow(); setTimeout(fitNow, 150); setTimeout(fitNow, 450); });
    document.addEventListener(ev, () => { fitNow(); setTimeout(fitNow, 150); });
  });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fitNow);
  setTimeout(fitNow, 60);

  // Paksa petunjuk rotasi saat pengujian (?mobile=1) di layar portrait
  function syncRotate() {
    const r = document.getElementById('rotate');
    if (!r || !forceMobile) return;
    document.body.classList.add('force-mobile');
    r.classList.toggle('portrait-on', innerHeight > innerWidth);
  }
  addEventListener('resize', syncRotate); syncRotate();

  // ---- Bezel art kiri-kanan statis (Bromo+IKN & Borobudur+Bali) diatur otomatis oleh fit() di core.js (0 beban GPU per frame!) ----

  // ---- Cegah zoom/gestur bawaan browser & menu tekan-lama (JANGAN blokir input/tombol modal PvP & HUD!) ----
  const isFormTarget = t => !!(t && t.closest && t.closest('#name-ui, #room-ui, #hud-editor, input, textarea, button'));
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev =>
    document.addEventListener(ev, e => { if (!isFormTarget(e.target)) e.preventDefault(); }, { passive: false }));
  document.addEventListener('contextmenu', e => { if (!isFormTarget(e.target)) e.preventDefault(); });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', e => {
    if (isFormTarget(e.target)) return;
    const now = Date.now();
    if (now - lastTouchEnd < 320) e.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });

  // ---- PWA: service worker agar bisa di-install ke layar utama ----
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }
})();
