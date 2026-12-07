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
  const isCapacitor = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  const isStandalone = isCapacitor || matchMedia('(display-mode: fullscreen)').matches ||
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

  // ---- Intro Video Pembuka (assets/video/intro_awal.mp4 dengan audio asli!) ----
  const introEl = document.getElementById('intro-overlay');
  const introVid = document.getElementById('intro-video');
  const introSkip = document.getElementById('intro-skip');
  const introFill = document.getElementById('intro-bar-fill');
  const skipParam = qs.get('nointro') === '1' || ((qs.get('room') || '').replace(/[^A-Za-z0-9]/g, '').length >= 4);
  let introFinished = false;
  let introSafetyTimer = null;

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    if (introSafetyTimer) { clearTimeout(introSafetyTimer); introSafetyTimer = null; }
    try { if (introVid) introVid.pause(); } catch (e) { }
    if (introEl) {
      introEl.classList.add('fade-out');
      setTimeout(() => {
        introEl.classList.remove('show', 'fade-out');
        introEl.style.display = 'none';
      }, 370);
    }
    try { if (typeof musicMode !== 'undefined') musicMode = 'calm'; } catch (e) { }
    try { if (typeof window.onGameIntroDone === 'function') window.onGameIntroDone(); } catch (e) { }
    setTimeout(fitNow, 60);
  }

  function resetIntroSafety(ms) {
    if (introSafetyTimer) clearTimeout(introSafetyTimer);
    introSafetyTimer = setTimeout(finishIntro, ms);
  }

  function startIntroVideo() {
    if (!introEl || !introVid || skipParam) {
      finishIntro();
      return;
    }
    try { if (typeof musicMode !== 'undefined') musicMode = 'intro'; } catch (e) { }
    introEl.classList.add('show');
    introVid.currentTime = 0;
    const onProgress = () => {
      if (introFill && introVid.duration > 0) {
        introFill.style.width = Math.min(100, (introVid.currentTime / introVid.duration) * 100).toFixed(1) + '%';
      }
    };
    const onMeta = () => {
      if (introVid.duration && Number.isFinite(introVid.duration)) {
        resetIntroSafety(Math.ceil(introVid.duration * 1000) + 3000);
      }
    };
    introVid.addEventListener('loadedmetadata', onMeta, { once: true });
    introVid.addEventListener('timeupdate', onProgress);
    introVid.addEventListener('ended', finishIntro, { once: true });
    introVid.addEventListener('error', finishIntro, { once: true });
    resetIntroSafety(16000);

    // Coba putar dengan suara asli video (langsung jalan otomatis di Android APK); jika diblokir browser desktop, fallback muted + unmute saat disentuh!
    introVid.muted = false;
    const p = introVid.play();
    if (p && p.catch) {
      p.catch(() => {
        introVid.muted = true;
        const p2 = introVid.play();
        if (p2 && p2.catch) p2.catch(() => finishIntro());
      });
    }
  }

  if (introSkip) {
    const doSkip = e => {
      if (e && e.stopPropagation) e.stopPropagation();
      if (e && e.preventDefault) e.preventDefault();
      try { if (typeof initAudio === 'function') initAudio(); if (typeof sfx === 'function') sfx('ok'); } catch (x) { }
      finishIntro();
    };
    introSkip.addEventListener('click', doSkip);
    introSkip.addEventListener('pointerup', doSkip);
  }
  if (introEl) {
    introEl.addEventListener('pointerdown', () => {
      if (introVid && introVid.muted) { introVid.muted = false; try { introVid.play(); } catch (e) { } }
    }, { passive: true });
    addEventListener('keydown', e => {
      if (!introFinished && introEl.classList.contains('show')) {
        if (e.code === 'Escape' || e.code === 'Space' || e.code === 'Enter') {
          try { if (typeof initAudio === 'function') initAudio(); } catch (x) { }
          finishIntro();
        }
      }
    });
  }

  // ---- Layar mulai (hanya HP/tablet di browser biasa, bukan saat sudah terpasang sebagai APK/full layar) ----
  const startEl = document.getElementById('start');
  function hideStart() { if (startEl) startEl.classList.remove('show'); }
  if (startEl && isTouch && !isStandalone && !fsEl()) {
    startEl.classList.add('show');
    if (isIPhone) startEl.classList.add('is-iphone');
    let started = false;
    const begin = e => {
      if (started) return;
      started = true;
      if (e && e.preventDefault) e.preventDefault();
      try { if (typeof initAudio === 'function') initAudio(); } catch (x) { }
      goFull();
      hideStart();
      setTimeout(fitNow, 120);
      startIntroVideo();
    };
    startEl.addEventListener('pointerup', begin);
    startEl.addEventListener('touchend', begin, { passive: false });
    startEl.addEventListener('click', begin);
  } else {
    startIntroVideo();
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
