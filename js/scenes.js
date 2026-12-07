'use strict';
// ===== SCENES: Menu, Story Mode 5 Bab, Pilih Petarung KOF, Desa 3D, Duel KOF Arcade + Penonton Interaktif =====
let scene = null;
const fade = { a: 0, dir: 0, next: null };
function go(s, force) {
  if (fade.dir === 1 && !force) return;
  fade.next = s;
  fade.dir = 1;
  if (fade.a < 0) fade.a = 0;
}
function setNow(s) { scene = s; if (s.enter) s.enter(); }
const Prog = { defeated: {}, jamu: false, x: 90, storyDone: {}, karma: { ksatria: 0, garang: 0, cerdik: 0 } };
const STAGE_BY_FOE = { ayu: 'alun', raka: 'bali', bayu: 'bromo', dimas: 'bromo', arga: 'ikn', jawara: 'candi', bima: 'alun', pakbos: 'ikn', reza: 'bali', fajar: 'candi', rebirth: 'skywall', decade: 'skywall', bimax: 'satria_city', torga: 'satria_city', naruto6: 'konoha', baryon: 'konoha', sasuke: 'konoha', itachi: 'konoha', amba_psht: 'padepokan', amba_jas: 'padepokan', kratos_old: 'midgard', kratos_yng: 'midgard', uzero: 'nebula_m78', mas_rusdi: 'padepokan', si_imut: 'alun', king_nasir: 'alun', mas_gatot: 'ikn' };
const STAGE_LIST = ['alun', 'ikn', 'bromo', 'bali', 'candi', 'padepokan', 'konoha', 'marvel_war', 'skywall', 'satria_city', 'nebula_m78', 'midgard'];
const STAGE_NAMES = {
  alun: 'ALUN-ALUN MONAS JAKARTA',
  ikn: 'ISTANA GARUDA IKN',
  bromo: 'PUNCAK KAWAH BROMO',
  bali: 'PURA & GAPURA BALI',
  candi: 'CANDI BOROBUDUR SENJA',
  padepokan: 'PADEPOKAN SILAT NUSANTARA',
  konoha: 'DESA KONOHAGAKURE',
  marvel_war: 'MEDAN ENDGAME & LATVERIA',
  skywall: 'MENARA SKYWALL DIMENSI',
  satria_city: 'KOTA SATRIA & PORTAL VUDO',
  nebula_m78: 'LAND OF LIGHT (NEBULA M78)',
  midgard: 'MIDGARD & KUIL OLYMPUS'
};
const STAGE_SHORT = {
  alun: 'MONAS JKT',
  ikn: 'ISTANA IKN',
  bromo: 'BROMO',
  bali: 'PURA BALI',
  candi: 'BOROBUDUR',
  padepokan: 'PADEPOKAN',
  konoha: 'KONOHA',
  marvel_war: 'ENDGAME',
  skywall: 'SKYWALL',
  satria_city: 'SATRIA',
  nebula_m78: 'NEBULA M78',
  midgard: 'MIDGARD'
};
const STAGE_REGIONS = {
  alun: 'DKI JAKARTA',
  ikn: 'KALIMANTAN',
  bromo: 'JAWA TIMUR',
  bali: 'PULAU BALI',
  candi: 'JAWA TENGAH',
  padepokan: 'SILAT PSHT',
  konoha: 'NARUTO',
  marvel_war: 'MARVEL',
  skywall: 'KAMEN RIDER',
  satria_city: 'SATRIA BIMA-X',
  nebula_m78: 'ULTRAMAN',
  midgard: 'GOD OF WAR'
};
const STAGE_DESCS = {
  alun: 'Tugu Monas emas, warung kopi, & jalan raya ramai ojol serta gerobak bakso!',
  ikn: 'Istana Garuda Nusantara & gedung hijau eco-city dengan warlok bersorak!',
  bromo: 'Kaldera Tengger berkabut, pagar merah Bromo, & wisatawan lokal!',
  bali: 'Candi Bentar megah, Pura Meru, kain Poleng, penjor, & warga Bali!',
  candi: 'Stupa Borobudur senja keemasan, obor batu menyala, & wisatawan lokal!',
  padepokan: 'Pendopo Joglo ukir, pilar teratai putih, gong, samsak, & siswa silat PSHT!',
  konoha: 'Tebing Patung Hokage, kedai ramen Ichiraku, & sorakan Shinobi Konoha!',
  marvel_war: 'Reruntuhan Menara Avengers, Kastil Latveria & portal emas Endgame!',
  skywall: 'Menara raksasa Skywall futuristik, tirai dimensi & Ilmuwan Touto!',
  satria_city: 'Jembatan Jakarta senja & kristal Power Stone Merah Satria Garuda!',
  nebula_m78: 'Menara Plasma Spark zamrud Nebula M78 & Pasukan Pertahanan Ultra!',
  midgard: 'Tempaan Nordik bersalju, aurora, Ular Dunia & pilar Kuil Olympus!'
};
const STAGE_ACCENT = {
  alun: '#ff9c30',
  ikn: '#38c4ff',
  bromo: '#92a8e8',
  bali: '#e85a38',
  candi: '#ff6e9c',
  padepokan: '#f0b840',
  konoha: '#58e878',
  marvel_war: '#c068ff',
  skywall: '#ff52b8',
  satria_city: '#ff4828',
  nebula_m78: '#38f4c8',
  midgard: '#48dcff'
};
const ROLE_TAG = {
  ayu: 'GESIT', raka: 'KUAT', bayu: 'SEIMBANG', dimas: 'CEPAT', arga: 'BERAT',
  jawara: 'JAWARA', bima: 'PERKASA', pakbos: 'EKSEKUTIF', reza: 'LINCAH', fajar: 'SANTUY',
  rebirth: 'KSATRIA', decade: 'DIMENSI', bimax: 'SATRIA API', torga: 'SATRIA PETIR',
  naruto6: 'RIKUDOU', baryon: 'BARYON', sasuke: 'RINNEGAN', itachi: 'AKATSUKI',
  amba_psht: 'PENDEKAR', amba_jas: 'GENTLEMAN',
  kratos_old: 'NORDIK', kratos_yng: 'SPARTA', uzero: 'ULTRA M78',
  mas_rusdi: 'BARBER VIP', si_imut: 'KUNCIR DUA',
  king_nasir: 'RAJA FLEX', mas_gatot: 'VIP GLAM'
};

function drawBG(name, opts) {
  ctx.clearRect(0, 0, W, H);
  if (typeof drawArcadeStage === 'function') return drawArcadeStage(name, opts);
  ctx.fillStyle = '#0d1630'; ctx.fillRect(0, 0, W, H);
  return false;
}
function dim(a) { R('rgba(8,12,24,' + a + ')', 0, 0, W, H); }
const _gradCache = new Map();
function vGrad(x, y, h, c1, c2) {
  if (!G.createLinearGradient) return c1;
  const rx = Math.round(x), ry = Math.round(y), rh = Math.round(h);
  const key = 'v|' + rx + '|' + ry + '|' + rh + '|' + c1 + '|' + c2;
  let gr = _gradCache.get(key);
  if (gr) return gr;
  gr = G.createLinearGradient(rx, ry, rx, ry + rh);
  if (!gr || !gr.addColorStop) return c1;
  gr.addColorStop(0, c1); gr.addColorStop(1, c2);
  if (_gradCache.size > 160) _gradCache.clear();
  _gradCache.set(key, gr);
  return gr;
}
function hGrad(x, y, w, c1, c2, c3) {
  if (!G.createLinearGradient) return c1;
  const rx = Math.round(x), ry = Math.round(y), rw = Math.round(w);
  const key = 'h|' + rx + '|' + ry + '|' + rw + '|' + c1 + '|' + c2 + '|' + (c3 || '');
  let gr = _gradCache.get(key);
  if (gr) return gr;
  gr = G.createLinearGradient(rx, ry, rx + rw, ry);
  if (!gr || !gr.addColorStop) return c1;
  gr.addColorStop(0, c1);
  if (c3) { gr.addColorStop(0.55, c2); gr.addColorStop(1, c3); } else gr.addColorStop(1, c2);
  if (_gradCache.size > 160) _gradCache.clear();
  _gradCache.set(key, gr);
  return gr;
}
function box(x, y, w, h, bord) {
  RR(vGrad(x, y, h, 'rgba(20,32,58,.93)', 'rgba(10,16,32,.95)'), x, y, w, h, 8, bord || 'rgba(255,255,255,.5)', 1.5);
  RR('rgba(255,255,255,.07)', x + 2, y + 2, w - 4, Math.min(18, h * 0.24), 6);
}
function drawPingBadge(x, y, w, h, infoOverride) {
  const info = infoOverride || ((typeof Net !== 'undefined' && typeof Net.getPingInfo === 'function')
    ? Net.getPingInfo()
    : { ms: null, bars: 0, col: '#78e4ff', text: '...ms', state: 'wait' });
  const bw = w || 58, bh = h || 16;
  RR('rgba(8,16,36,.92)', x, y, bw, bh, Math.min(6, bh * 0.35), info.col, 1.1);
  // 4 batang indikator sinyal arcade naik (kiri)
  const barW = 2.0, gap = 1.2;
  const maxBarH = Math.max(6, Math.min(9.5, bh - 4.5));
  const bx0 = x + 4.5;
  const baseY = y + bh - Math.max(2.2, (bh - maxBarH) * 0.5);
  const pulseIdx = info.state === 'wait' ? ((tick >> 3) % 4) + 1 : 0;
  for (let i = 0; i < 4; i++) {
    const ch = Math.max(2.2, maxBarH * ((i + 1) / 4));
    const lit = info.state === 'wait' ? (i < pulseIdx) : (i < info.bars);
    G.fillStyle = lit ? info.col : 'rgba(255,255,255,0.20)';
    G.fillRect(Math.round(bx0 + i * (barW + gap)), Math.round(baseY - ch), barW, Math.round(ch));
  }
  const fsz = bh <= 13 ? 4.7 : (bh >= 19 ? 5.6 : 5.2);
  const ty = y + (bh - fsz * 1.15) * 0.5;
  TU(info.text, x + bw - 4, ty, fsz, info.col, 'right', null);
}
function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function easeOutBack(t) { t = clamp(t, 0, 1); const c1 = 1.65, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
function animP(t, delay, dur) { return clamp((t - delay) / Math.max(1, dur), 0, 1); }
function withUIAnim(alpha, dx, dy, scale, cx, cy, drawFn) {
  if (alpha <= 0.01) return;
  G.save();
  G.globalAlpha *= clamp(alpha, 0, 1);
  if (dx || dy) G.translate(dx, dy);
  if (scale && scale !== 1) {
    G.translate(cx, cy);
    G.scale(scale, scale);
    G.translate(-cx, -cy);
  }
  drawFn();
  G.restore();
}
function drawMenuEmbers(alpha) {
  const a0 = clamp(alpha == null ? 0.65 : alpha, 0, 1);
  if (a0 <= 0.01) return;
  G.save();
  for (let i = 0; i < 16; i++) {
    const x = ((i * 37.3 + tick * (0.28 + (i % 3) * 0.14) + Math.sin(tick * 0.03 + i) * 14) % (W + 20)) - 10;
    const y = H - (((i * 23.7 + tick * (0.45 + (i % 4) * 0.18)) % (H + 20)) - 10);
    const r = 1.1 + (i % 3) * 0.55;
    const tw = 0.45 + 0.55 * Math.sin(tick * 0.11 + i * 1.7);
    G.globalAlpha = a0 * tw;
    G.fillStyle = i % 3 === 0 ? '#ffe066' : (i % 3 === 1 ? '#64ecff' : '#ff7252');
    G.fillRect(Math.round(x), Math.round(y), r * 1.7, r * 1.7);
  }
  G.restore();
}
function gBtn(x, y, w, h, active, label, icon, accent) {
  const c1 = active ? (accent === 'red' ? '#ff6242' : accent === 'purple' ? '#d84aff' : '#ffb830') : 'rgba(26,40,70,.88)';
  const c2 = active ? (accent === 'red' ? '#c8241c' : accent === 'purple' ? '#6c1ed8' : '#e66c0a') : 'rgba(12,20,38,.92)';
  const bd = active ? '#fff4b4' : 'rgba(160,196,245,.42)';
  const pulse = active ? Math.sin(tick * 0.14) * 1.1 : 0;
  const bx = x + pulse * 0.35;
  RR('rgba(0,0,0,.42)', bx + 1, y + 2.5, w, h, 8);
  RR(vGrad(bx, y, h, c1, c2), bx, y, w, h, 8, bd, active ? 1.8 : 1.1);
  RR('rgba(255,255,255,' + (active ? '.30' : '.09') + ')', bx + 3, y + 2, w - 6, h * 0.40, 5);
  if (active) {
    const sw = ((tick * 2.2) % (w + 60)) - 30;
    G.save(); G.beginPath(); G.rect(bx + 2, y + 2, w - 4, h - 4); G.clip();
    R('rgba(255,255,255,.22)', bx + sw, y, 20, h); G.restore();
  }
  const icFs = h <= 16 ? 6.4 : (h <= 20 ? 7.6 : 9.0);
  const lbFs = h <= 16 ? 5.6 : (h <= 20 ? 6.8 : 8.2);
  const icPad = h <= 16 ? 10 : (h <= 20 ? 12 : 14);
  if (icon) TU(icon, bx + icPad, y + h * 0.5 - icFs * 0.52, icFs, active ? '#fff8d4' : '#8ad4ff', 'center', active ? 'rgba(80,30,0,.6)' : 'rgba(0,0,0,.7)');
  TU(label, bx + w / 2 + (icon ? (h <= 16 ? 4 : 6) : 0), y + h * 0.5 - lbFs * 0.52, lbFs, active ? '#1e0c00' : '#f2f7ff', 'center', active ? null : 'rgba(0,0,0,.85)');
}
function outlined(s, x, y, size, col, align, oc) {
  oc = oc || '#000';
  for (const [dx, dy] of [[-1.5, 0], [1.5, 0], [0, -1.5], [0, 1.5], [-1.5, -1.5], [1.5, 1.5]]) T(s, x + dx, y + dy, size, oc, align, null);
  T(s, x, y, size, col, align, null);
}
function outlinedUI(s, x, y, size, col, align, oc) {
  oc = oc || '#081438';
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) TU(s, x + dx, y + dy, size, oc, align, null);
  TU(s, x, y, size, col, align, null);
}
function drawBubble(sx, sy, name, text) {
  const tw = Math.max(58, text.length * 4.7 + 14);
  const bx = clamp(sx - tw / 2, 8, W - tw - 8), by = clamp(sy - 28, 38, 170);
  RR('rgba(255,252,244,.95)', bx, by, tw, 20, 7, '#ff9824', 1.3);
  G.fillStyle = '#fffcf4'; G.beginPath();
  G.moveTo(clamp(sx - 4, bx + 6, bx + tw - 10), by + 19);
  G.lineTo(clamp(sx + 4, bx + 12, bx + tw - 4), by + 19);
  G.lineTo(clamp(sx, bx + 8, bx + tw - 8), by + 25);
  G.closePath(); G.fill();
  TU(name, bx + tw / 2, by + 2, 5.5, '#c45208', 'center', null);
  TU(text, bx + tw / 2, by + 9.5, 6.8, '#1a2030', 'center', null);
}

// ================= MENU UTAMA (KOF ARCADE HERO SHOWCASE + ANIMASI MASUK PENUH) =================
function MenuScene() {
  let sel = 0, howto = false, enterT = 0, howtoT = 0, lastMx = -1, lastMy = -1;
  const menuWarlok = createArenaWarlok('ikn', ['ayu', 'raka', 'bayu', 'dimas']);
  const items = [
    { t: 'STORY MODE (5 BAB)', ic: '★', f: () => { sfx('ok'); go(SelectScene('campaign')); } },
    { t: 'P1 VS COM', ic: '⚡', f: () => { sfx('ok'); go(VsModeScene()); } },
    { t: 'PRAKTIK (TRAINING)', ic: '🎯', f: () => { sfx('ok'); go(SelectScene('practice_p1')); } },
    { t: 'PVP ONLINE', ic: '◉', f: () => { sfx('ok'); go(SelectScene('online')); } },
    { t: 'CARA MAIN', ic: '?', f: () => { sfx('ok'); howto = true; howtoT = 0; } }
  ];
  const iy = i => 104 + i * 26;
  const btnH = 21;
  const resetEntrance = () => { enterT = 0; };
  return {
    enter() {
      enterT = 0; howtoT = 0;
      if (typeof musicMode !== 'undefined' && musicMode !== 'intro') musicMode = 'calm';
      setTouchMode('none'); window.onFightEvent = null;
      window.onGameIntroDone = () => { enterT = 0; musicMode = 'calm'; };
    },
    resetEntrance,
    update() {
      enterT++;
      menuWarlok.update(W / 2);
      if (howto) {
        howtoT++;
        if (hit('ok') || hit('back') || mouse.click) { howto = false; sfx('select'); }
        return;
      }
      // Hover mouse otomatis menyorot tombol menu secara responsif (tanpa mengganggu navigasi keyboard W/S)
      if (mouse.x !== lastMx || mouse.y !== lastMy) {
        lastMx = mouse.x; lastMy = mouse.y;
        items.forEach((it, i) => {
          if (mouse.x > 146 && mouse.x < 334 && mouse.y > iy(i) && mouse.y < iy(i) + btnH && sel !== i) sel = i;
        });
      }
      if (mouse.click) {
        // Pill kiri atas 1: Ganti Track BGM (x:8..100, y:5..21)
        if (mouse.x >= 8 && mouse.x <= 100 && mouse.y >= 5 && mouse.y <= 21) {
          if (typeof nextBGM === 'function') nextBGM();
          return;
        }
        // Pill kiri atas 2: Silent / Nyalakan Musik BGM (x:106..170, y:5..21)
        if (mouse.x >= 106 && mouse.x <= 170 && mouse.y >= 5 && mouse.y <= 21) {
          if (typeof toggleBGM === 'function') toggleBGM();
          return;
        }
        // Pill kanan atas: Menu Setting HUD Interaktif (x:392..472, y:5..21)
        if (mouse.x >= 392 && mouse.x <= 472 && mouse.y >= 5 && mouse.y <= 21) {
          if (typeof openHudEditor === 'function') openHudEditor();
          return;
        }
      }
      if (hit('up')) { sel = (sel + items.length - 1) % items.length; sfx('select'); }
      if (hit('down')) { sel = (sel + 1) % items.length; sfx('select'); }
      items.forEach((it, i) => {
        if (mouse.click && mouse.x > 146 && mouse.x < 334 && mouse.y > iy(i) && mouse.y < iy(i) + btnH) { sel = i; items[i].f(); }
      });
      if (hit('ok')) items[sel].f();
    },
    draw() {
      const bgZoom = 1.0 + (1 - easeOutCubic(animP(enterT, 0, 30))) * 0.10;
      const bgOpts = { camX: Math.sin(tick * 0.008) * 0.6, zoom: bgZoom };
      drawBG('ikn', bgOpts);
      menuWarlok.draw({ quiet: true, panPx: 0, zoom: bgZoom });
      if (typeof drawStageForeground === 'function') drawStageForeground('ikn', bgOpts);

      // Vignette halus tepi bawah + percikan partikel multiverse hidup
      G.fillStyle = vGrad(0, 165, 105, 'rgba(8,14,28,0)', 'rgba(8,14,28,0.52)');
      G.fillRect(0, 165, W, 105);
      drawMenuEmbers(easeOutCubic(animP(enterT, 4, 24)) * 0.72);

      // Formasi Simetris Heroic Arcade Poster — dash masuk halus dari sisi kiri & kanan!
      const m = tick % 260;
      const cast = [
        { id: 'bayu',  x: 42,  y: 230, face: 1,  h: 66, st: m > 130 && m < 154 ? 'kick2' : 'idle',    f: m - 130, seed: 2, side: -1, del: 10 },
        { id: 'dimas', x: 438, y: 230, face: -1, h: 66, st: m > 40 && m < 60 ? 'punch3' : 'idle',     f: m - 40,  seed: 6, side: 1,  del: 10 },
        { id: 'ayu',   x: 94,  y: 254, face: 1,  h: 84, st: m > 75 && m < 101 ? 'uppercut' : 'idle',  f: m - 75,  seed: 0, side: -1, del: 5 },
        { id: 'raka',  x: 386, y: 254, face: -1, h: 84, st: m > 185 && m < 209 ? 'kick' : 'idle',     f: m - 185, seed: 4, side: 1,  del: 5 }
      ];
      for (const c of cast) {
        const hp = easeOutCubic(animP(enterT, c.del, 22));
        const dx = c.side * (1 - hp) * 95;
        withUIAnim(hp, dx, 0, 1, c.x, c.y, () => {
          const pulseSpot = 1 + Math.sin(tick * 0.08 + c.seed) * 0.06;
          G.fillStyle = 'rgba(255,212,96,0.18)';
          G.beginPath(); G.ellipse(c.x, c.y + 1, c.h * 0.34 * pulseSpot, 6, 0, 0, Math.PI * 2); G.fill();
          G.fillStyle = 'rgba(0,0,0,0.48)';
          G.beginPath(); G.ellipse(c.x, c.y + 1, c.h * 0.25, 4.2, 0, 0, Math.PI * 2); G.fill();
          drawKofSprite(c.id, c.x, c.y, c.face, c.st, c.f, { h: c.h, seed: c.seed });
        });
      }

      // Bilah Utilitas Atas — meluncur turun mulus dari atas (staggered)
      const curTr = typeof getCurrentBGM === 'function' ? getCurrentBGM() : { name: 'GARUDA ROCK' };
      const bgmOff = typeof isBgmMuted === 'function' && isBgmMuted();
      const topP = easeOutCubic(animP(enterT, 8, 18));
      withUIAnim(topP, 0, -(1 - topP) * 24, 1, 240, 12, () => {
        RR('rgba(10,18,40,.92)', 8, 5, 92, 16, 5, '#58e0ff', 1.1);
        TU('♪ ' + curTr.name.slice(0, 12), 54, 9.8, 5.1, '#8ef4ff', 'center', null);
        RR(bgmOff ? 'rgba(64,14,22,.94)' : 'rgba(12,38,44,.94)', 106, 5, 64, 16, 5, bgmOff ? '#ff6868' : '#48f0a8', 1.1);
        TU(bgmOff ? '🔇 BISU' : '🔊 MUSIK', 138, 9.8, 5.2, bgmOff ? '#ff9898' : '#96ffd0', 'center', null);
        drawPingBadge(328, 5, 58, 16);
        RR('rgba(24,18,44,.94)', 392, 5, 80, 16, 5, '#ffe066', 1.1);
        TU('⚙ ATUR HUD', 432, 9.8, 5.2, '#ffe878', 'center', null);
      });

      // Emblem Judul NUSANTARA MULTIVERSE — Slam elastis + sayap mengembang + kilau emas berkala!
      const logoP = animP(enterT, 10, 22);
      const logoSc = 0.72 + easeOutBack(logoP) * 0.28;
      const by = Math.round(Math.sin(tick / 32) * 1.4);
      withUIAnim(easeOutCubic(logoP), 0, -(1 - easeOutCubic(logoP)) * 18, logoSc, 240, 60, () => {
        const wingOpen = easeOutBack(animP(enterT, 14, 22));
        for (const s of [-1, 1]) {
          const wx = 134 + (1 - wingOpen) * -14;
          G.fillStyle = '#d49022';
          G.beginPath(); G.moveTo(240 + s * wx, 38 + by); G.lineTo(240 + s * (wx + 22 * wingOpen), 31 + by); G.lineTo(240 + s * (wx + 12 * wingOpen), 48 + by); G.lineTo(240 + s * wx, 52 + by); G.closePath(); G.fill();
          G.fillStyle = '#ffe060';
          G.beginPath(); G.moveTo(240 + s * wx, 40 + by); G.lineTo(240 + s * (wx + 17 * wingOpen), 35 + by); G.lineTo(240 + s * (wx + 9 * wingOpen), 46 + by); G.closePath(); G.fill();
        }
        RR(vGrad(102, 26 + by, 70, 'rgba(14,22,48,.93)', 'rgba(8,14,32,.90)'), 102, 26 + by, 276, 70, 11, '#ffd454', 1.8);
        RR(null, 105, 29 + by, 270, 64, 9, 'rgba(255,230,140,.28)', 1);
        // Kilau cahaya diagonal menyapu emblem judul secara berkala
        const sheenT = (tick % 210) / 48;
        if (sheenT >= 0 && sheenT <= 1) {
          G.save(); G.beginPath(); G.rect(104, 28 + by, 272, 66); G.clip();
          const sx = 80 + sheenT * 340;
          G.fillStyle = 'rgba(255,244,180,0.16)';
          G.beginPath(); G.moveTo(sx, 24 + by); G.lineTo(sx + 26, 24 + by); G.lineTo(sx + 4, 98 + by); G.lineTo(sx - 22, 98 + by); G.closePath(); G.fill();
          G.restore();
        }
        // Pita Merah-Putih mengembang dari tengah
        const ribW = 104 * easeOutCubic(animP(enterT, 16, 18));
        R('#e8242a', 240 - ribW, 75 + by, ribW, 2.5); R('#ffffff', 240, 75 + by, ribW, 2.5);
        outlined('NUSANTARA', 240, 32 + by, 16, '#ff4834', 'center', '#ffffff');
        outlined('MULTIVERSE', 240, 54 + by, 12.5, '#ffd84a', 'center', '#421a00');
        TU('ARCADE FIGHTER CROSSOVER  •  27 PETARUNG & 12 ARENA', 240, 82 + by, 5.4, '#e6f4ff', 'center');
      });

      // Bingkai dek menu tengah + 5 tombol meluncur elastis bergantian kiri-kanan!
      const deckP = easeOutCubic(animP(enterT, 16, 18));
      withUIAnim(deckP, 0, (1 - deckP) * 14, 0.94 + deckP * 0.06, 240, 168, () => {
        RR(vGrad(136, 98, 140, 'rgba(10,16,34,.85)', 'rgba(8,12,26,.92)'), 136, 98, 208, 140, 10, 'rgba(255,210,100,.48)', 1.4);
      });
      items.forEach((it, i) => {
        const bp = animP(enterT, 20 + i * 4, 18);
        const bEase = easeOutBack(bp);
        const dir = i % 2 === 0 ? -1 : 1;
        const bdx = dir * (1 - bEase) * 44;
        const bsc = (i === sel ? 1.025 + Math.sin(tick * 0.14) * 0.012 : 1.0) * (0.88 + easeOutCubic(bp) * 0.12);
        withUIAnim(easeOutCubic(bp), bdx, 0, bsc, 240, iy(i) + btnH * 0.5, () => {
          gBtn(146, iy(i), 188, btnH, i === sel, it.t, it.ic, it.t.startsWith('PRAKTIK') ? 'purple' : null);
        });
      });

      const mob = isMobileUI();
      const footP = easeOutCubic(animP(enterT, 34, 18));
      withUIAnim(footP, 0, (1 - footP) * 18, 1, 240, 253, () => {
        RR('rgba(10,16,30,.88)', 74, 245, 332, 17, 8, 'rgba(255,212,100,.38)', 1);
        TU(mob ? 'SENTUH MENU UNTUK MAIN  •  BY ARSTUDIODEV' : 'KLIK MENU  •  W/S + ENTER  •  N BGM  •  BY ARSTUDIODEV', 240, 250, 5.7, '#e6f2ff', 'center');
      });

      if (howto) {
        const hp = easeOutBack(animP(howtoT, 0, 14));
        dim(0.82 * easeOutCubic(animP(howtoT, 0, 10)));
        withUIAnim(easeOutCubic(animP(howtoT, 0, 10)), 0, 0, 0.86 + hp * 0.14, 240, 135, () => {
        box(20, 12, 440, 246, '#ffb03a');
        TU(mob ? 'CARA MAIN  •  IKON HUD ARCADE MOBILE' : 'CARA MAIN  •  PANDUAN KONTROL & IKON HUD', 240, 21, 9.5, '#ffd85a', 'center');
        const drawHowToIcon = (kind, cx, cy) => {
          G.save();
          if (kind === 'pad') {
            G.fillStyle = '#0e1836'; G.beginPath(); G.arc(cx, cy, 8, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#ffd85a'; G.lineWidth = 1.2; G.stroke();
            G.fillStyle = '#e82428'; G.beginPath(); G.arc(cx, cy, 3.6, 0, Math.PI * 2); G.fill();
            G.fillStyle = '#ffe878';
            G.fillRect(cx - 1, cy - 6.5, 2, 1.5); G.fillRect(cx - 1, cy + 5, 2, 1.5);
            G.fillRect(cx - 6.5, cy - 1, 1.5, 2); G.fillRect(cx + 5, cy - 1, 1.5, 2);
          } else if (kind === 'atk') {
            G.fillStyle = '#e82828'; G.beginPath(); G.arc(cx - 5, cy, 6.2, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#ffd8a8'; G.lineWidth = 1; G.stroke();
            G.fillStyle = '#fff'; G.fillRect(cx - 7.5, cy - 2.5, 5, 4.5);
            G.fillStyle = '#1c70e8'; G.beginPath(); G.arc(cx + 5, cy, 6.2, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#a8e4ff'; G.lineWidth = 1; G.stroke();
            G.fillStyle = '#ffd85a'; G.fillRect(cx + 2.5, cy + 1, 5.5, 2.2);
            G.fillStyle = '#fff'; G.fillRect(cx + 2.5, cy - 2.5, 4.5, 3.5);
          } else if (kind === 'skill') {
            RR('#e86018', cx - 10, cy - 6, 6.5, 12, 2, '#ffd868', 0.9);
            G.fillStyle = '#ffe868'; G.fillRect(cx - 8, cy - 3, 2.5, 6);
            RR('#1888d8', cx - 3, cy - 6, 6.5, 12, 2, '#9cf4ff', 0.9);
            G.fillStyle = '#fff'; G.fillRect(cx - 1.5, cy - 2.5, 3.5, 1.5); G.fillRect(cx - 1.5, cy + 0.5, 3.5, 1.5);
            RR('#18984c', cx + 4, cy - 6, 6.5, 12, 2, '#98ffd0', 0.9);
            G.fillStyle = '#ffe848'; G.fillRect(cx + 5.8, cy - 2, 3, 4);
          } else if (kind === 'def') {
            RR('#d87818', cx - 9, cy - 6, 8, 12, 2, '#ffdca8', 0.9);
            G.fillStyle = '#fff'; G.fillRect(cx - 7.2, cy - 2.5, 4.4, 5);
            RR('#2c58a8', cx + 1, cy - 6, 8, 12, 2, '#a8dcff', 0.9);
            G.fillStyle = '#d8f0ff'; G.beginPath(); G.moveTo(cx + 2.5, cy - 3.5); G.lineTo(cx + 7.5, cy - 3.5); G.lineTo(cx + 7.5, cy + 0.5); G.lineTo(cx + 5, cy + 3.8); G.lineTo(cx + 2.5, cy + 0.5); G.closePath(); G.fill();
          } else if (kind === 'aura') {
            G.fillStyle = '#1898d8'; G.beginPath(); G.arc(cx, cy, 7.2, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#9cf4ff'; G.lineWidth = 1.1; G.stroke();
            G.fillStyle = '#ffe848'; G.beginPath(); G.moveTo(cx + 1, cy - 5); G.lineTo(cx - 3.5, cy + 0.5); G.lineTo(cx, cy + 0.5); G.lineTo(cx - 1.5, cy + 5); G.lineTo(cx + 3.5, cy - 0.5); G.lineTo(cx, cy - 0.5); G.closePath(); G.fill();
          } else if (kind === 'super') {
            G.fillStyle = '#a020e0'; G.beginPath(); G.arc(cx, cy, 7.2, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#f4a8ff'; G.lineWidth = 1.1; G.stroke();
            G.fillStyle = '#ffe848'; G.fillRect(cx - 1, cy - 5, 2, 10); G.fillRect(cx - 5, cy - 1, 10, 2);
            G.fillStyle = '#fff'; G.fillRect(cx - 2.2, cy - 2.2, 4.4, 4.4);
          } else if (kind === 'fin') {
            G.fillStyle = '#e83814'; G.beginPath(); G.arc(cx, cy, 7.2, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#ffe868'; G.lineWidth = 1.2; G.stroke();
            G.fillStyle = '#ffe848'; G.fillRect(cx - 1.2, cy - 5, 2.4, 7); G.fillRect(cx - 3.5, cy - 2, 7, 2);
            G.fillStyle = '#fff'; G.fillRect(cx - 2, cy + 1, 4, 3);
          } else {
            G.fillStyle = '#e89818'; G.beginPath(); G.arc(cx, cy, 7.2, 0, Math.PI * 2); G.fill();
            G.strokeStyle = '#fff0a8'; G.lineWidth = 1.1; G.stroke();
            TU('★', cx, cy - 4.5, 8.5, '#fff', 'center', null);
          }
          G.restore();
        };
        const L = mob ? [
          ['pad',   'JOYSTICK KIRI',           'Jalan, Lompat (Atas), Jongkok (Bawah), Dash (2x)'],
          ['atk',   'PUKUL & TEND',            'Kombo 3-Hit, Tendangan, Uppercut & Sapuan'],
          ['skill', '3 SKILL & SUMMON',        'Skill Api, Skill Angin, & Summon Khas Karakter'],
          ['def',   'BANT & BLK',              'Banting Lawan (BANT) & Tangkis Serangan (BLK)'],
          ['aura',  'TAHAN AURA',              'Isi Energi Super Hingga 200% Lebih Cepat!'],
          ['super', 'SUPER (100 EN)',          'JURUS PAMUNGKAS KHAS TIAP KARAKTER!'],
          ['fin',   'FINISH (MENYALA)',        'ULTIMATE FINISHING SAAT LAWAN KRITIS / HABISI DIA!'],
          ['arena', 'ARENA + WARLOK',          '5 Arena Indonesia + Sentuh Warlok untuk Bonus HP/EN!']
        ] : [
          ['pad',   'W/A/S/D (2x=DASH)',       'Jalan, Dash Bayangan, Lompat & Jongkok'],
          ['atk',   'J (PUKUL) • K (TEND)',    'Kombo J-J-J / J-J-K • S+J Uppercut • S+K Sapuan'],
          ['skill', 'U • I • O (SUMMON)',      '2 Skill Spesial Khas + Summon Ikonik Karakter'],
          ['def',   'H (BANT) • L (BLK)',      'Banting Lawan & Tangkis (S+L = Tangkis Bawah)'],
          ['aura',  'TAHAN Q (AURA)',          'Isi Energi Super Hingga 200!'],
          ['super', 'F / R (SUPER 100 EN)',    'JURUS PAMUNGKAS KHAS TIAP KARAKTER!'],
          ['fin',   'G (FINISHING)',           'ULTIMATE FINISHING SAAT LAWAN KRITIS / HABISI DIA!'],
          ['arena', 'ARENA + WARLOK',          '5 Arena Indonesia + Klik Warlok untuk Bonus HP/EN!']
        ];
        L.forEach((r, i) => {
          const ry = 40 + i * 21.5;
          RR('rgba(255,255,255,.06)', 30, ry, 420, 19, 5);
          drawHowToIcon(r[0], 45, ry + 9.5);
          TU(r[1], 62, ry + 5.5, 6.8, '#7ad8ff');
          TU(r[2], 196, ry + 5.5, 6.8, '#ffffff');
        });
        gBtn(175, 222, 130, 24, true, 'SIAP BERTARUNG!', '');
        });
      }
    }
  };
}

// ================= STORY MODE INTERAKTIF (SAGA 5 BAB PUSAKA NUSANTARA + PETA ALUR + 3 JALUR REPUTASI) =================
function StoryScene(heroId, chapIdx, postWin) {
  if (chapIdx === 0 && !postWin) Prog.karma = { ksatria: 0, garang: 0, cerdik: 0 };
  const chapters = buildStoryChapters(heroId);
  const ch = chapters[chapIdx];
  const lines = postWin ? ch.outro : ch.intro;
  const storyWarlok = createArenaWarlok(ch.stage, [heroId, ch.rival]);
  let li = 0, shown = 0, step = postWin ? 'talk' : 'brief', sel = 0, pickedChoice = null, replyShown = 0;
  let showArcMap = false, warlokGreeted = false, greetBonusTxt = '', greetT = 0, poseT = 0, fxCol = null, fxT = 0;

  function speakCurrent() {
    const ln = lines[li];
    poseT = 0;
    if (ln) voiceLine(ln.id, ln.voice || 'atk');
  }
  function startChapterFight() {
    sfx('ok');
    const extraHP = warlokGreeted ? 10 : 0;
    const extraEN = warlokGreeted ? 15 : 0;
    go(FightScene({
      mode: 'campaign', me: heroId, opp: ch.rival, stage: ch.stage,
      bonus: (pickedChoice ? pickedChoice.bonusHP : 0) + extraHP,
      bonusEN: (pickedChoice ? pickedChoice.bonusEN : 0) + extraEN,
      chapterTitle: ch.title,
      onEnd: won => {
        if (won) {
          go(StoryScene(heroId, chapIdx, true));
        } else {
          go(StoryScene(heroId, chapIdx, false));
        }
      }
    }));
  }
  function confirmChoice() {
    pickedChoice = ch.choices[sel];
    if (pickedChoice.path && Prog.karma) Prog.karma[pickedChoice.path] = (Prog.karma[pickedChoice.path] || 0) + 1;
    step = 'reply'; replyShown = 0; poseT = 0;
    fxCol = pickedChoice.fxCol || '#ffd848'; fxT = 32;
    sfx('ok');
    storyWarlok.react('big');
    voiceLine(ch.rival, pickedChoice.path === 'garang' ? 'heavy' : 'taunt');
  }

  return {
    enter() {
      musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null;
      if (step === 'talk') speakCurrent(); else sfx('lock');
    },
    update() {
      storyWarlok.update(W / 2);
      poseT++;
      if (greetT > 0) greetT--;
      if (fxT > 0) fxT--;

      if (showArcMap) {
        if (hit('ok') || hit('back') || mouse.click) { showArcMap = false; sfx('select'); }
        return;
      }
      if (hit('back')) { go(MenuScene()); return; }

      // Klik tombol Header atas: ALUR (peta 5 bab) / LEWATI / MENU + Klik Warlok di arena untuk bonus semangat!
      if (mouse.click) {
        if (mouse.y <= 30) {
          if (mouse.x >= 262 && mouse.x <= 314) { showArcMap = true; sfx('select'); return; }
          if (mouse.x >= 318 && mouse.x <= 372 && !postWin && (step === 'brief' || step === 'talk')) {
            step = 'choose'; sfx('select'); return;
          }
          if (mouse.x >= 434 && mouse.x <= 474) { go(MenuScene()); return; }
        } else if (mouse.y > 124 && mouse.y < 248 && step !== 'brief') {
          storyWarlok.click(mouse.x, mouse.y);
          if (!warlokGreeted && !postWin) {
            warlokGreeted = true;
            greetBonusTxt = 'WARLOK BERSORAK! +10 NYAWA & +15 ENERGI!';
            greetT = 140; sfx('heal'); storyWarlok.react('big');
            return;
          }
        }
      }

      if (step === 'brief') {
        if (hit('ok') || hit('talk') || mouse.click) {
          sfx('ok'); step = 'talk'; li = 0; shown = 0; speakCurrent();
        }
      } else if (step === 'talk') {
        const curText = lines[li].t;
        if (shown < curText.length) { shown += 1.25; if (((shown | 0) % 4) === 0) tone(500 + rnd(0, 80), .02, 'square', .018); }
        if (hit('ok') || hit('talk') || mouse.click) {
          if (shown < curText.length) shown = curText.length;
          else if (li + 1 < lines.length) { li++; shown = 0; speakCurrent(); }
          else if (postWin) {
            sfx('ok');
            if (chapIdx + 1 >= chapters.length) { Prog.storyDone[heroId] = true; go(StoryEndingScene(heroId)); }
            else go(StoryScene(heroId, chapIdx + 1, false));
          } else { step = 'choose'; sfx('select'); }
        }
      } else if (step === 'choose') {
        const n = ch.choices.length;
        if (hit('up') || hit('left')) { sel = (sel + n - 1) % n; sfx('select'); }
        if (hit('down') || hit('right')) { sel = (sel + 1) % n; sfx('select'); }
        if (mouse.click) {
          for (let i = 0; i < n; i++) {
            const by = 54 + i * 22;
            if (mouse.x >= 86 && mouse.x <= 456 && mouse.y >= by && mouse.y <= by + 19) {
              sel = i; confirmChoice(); return;
            }
          }
        }
        if (hit('ok')) confirmChoice();
      } else if (step === 'reply') {
        const txt = pickedChoice.reply;
        if (replyShown < txt.length) replyShown += 1.25;
        if (hit('ok') || hit('talk') || mouse.click) {
          if (replyShown < txt.length) replyShown = txt.length;
          else startChapterFight();
        }
      }
    },
    draw() {
      const bgOpts = { camX: Math.sin(tick * 0.008) * 0.5, zoom: 1.0, fighters: [] };
      drawBG(ch.stage, bgOpts);
      storyWarlok.draw({ panPx: 0, zoom: 1.0, quiet: !warlokGreeted });
      if (typeof drawStageForeground === 'function') drawStageForeground(ch.stage, bgOpts);

      // Header Story Mode Interaktif: Judul Bab + Tombol ALUR / LEWATI / Indikator 5 Bab + MENU
      RR('rgba(10,18,36,.92)', 0, 0, W, 31, 0); R('#ffd454', 0, 30, W, 1.3);
      TU(ch.title, 10, 4.5, 7.8, '#ffd85a');
      TU(STAGE_NAMES[ch.stage] + '  •  ' + ch.arcLabel, 10, 17, 5.8, '#88e8ff');

      // Tombol Peta Alur & Lewati cepat
      RR('rgba(46,96,196,.9)', 262, 6, 52, 18, 4, '#92d8ff', 1);
      TU('ALUR', 288, 11, 6.2, '#fff', 'center', null);
      if (!postWin && (step === 'brief' || step === 'talk')) {
        RR('rgba(148,88,24,.9)', 318, 6, 54, 18, 4, '#ffd478', 1);
        TU('LEWATI ▶', 345, 11, 5.8, '#fff', 'center', null);
      }
      // Mini-dot 5 Bab + Tombol MENU
      for (let i = 0; i < 5; i++) {
        const bx = 378 + i * 11, done = i < chapIdx, cur = i === chapIdx;
        RR(done ? '#42d862' : cur ? '#ff9824' : 'rgba(255,255,255,.22)', bx, 10, 8, 10, 3, cur ? '#fff' : null, 1);
      }
      RR('rgba(148,36,42,.9)', 435, 6, 38, 18, 4, '#ff9898', 1);
      TU('MENU', 454, 11, 5.8, '#fff', 'center', null);

      const km = Prog.karma || { ksatria: 0, garang: 0, cerdik: 0 };

      if (step === 'brief') {
        // KARTU PETA ALUR & SINOPSIS BAB (Memperlihatkan perjalanan 5 Bab secara visual!)
        dim(0.62);
        box(28, 42, 424, 214, '#ffd454');
        // Peta 5 Titik Perjalanan Nusantara (MONAS -> BROMO -> BALI -> IKN -> FINAL)
        G.strokeStyle = 'rgba(255,212,100,.42)'; G.lineWidth = 2;
        G.beginPath(); G.moveTo(70, 68); G.lineTo(410, 68); G.stroke();
        chapters.forEach((c, i) => {
          const nx = 70 + i * 85, done = i < chapIdx, cur = i === chapIdx;
          if (done && i < 4) { G.strokeStyle = '#48e878'; G.lineWidth = 2.6; G.beginPath(); G.moveTo(nx, 68); G.lineTo(nx + 85, 68); G.stroke(); }
          RR(done ? '#38d868' : cur ? '#ffaa28' : '#1c2b52', nx - 24, 57, 48, 22, 6, cur ? '#fff8b8' : 'rgba(255,255,255,.35)', cur ? 2 : 1);
          TU('BAB ' + (i + 1), nx, 60, 5.2, done || cur ? '#180c00' : '#96b4d8', 'center', null);
          TU(c.code, nx, 68.5, 5.4, done || cur ? '#180c00' : '#d8e8ff', 'center', null);
        });

        // Judul & Sinopsis Alur Bab di kiri, Kartu Lawan Bab di kanan!
        RR('rgba(10,18,38,.88)', 40, 88, 268, 122, 6, 'rgba(255,212,100,.45)', 1.1);
        RR('#e88a18', 48, 94, 86, 13, 4);
        TU(ch.arcLabel, 91, 97, 5.4, '#1a0a00', 'center', null);
        TU(ch.title, 48, 111, 7.6, '#ffe468');
        wrapUI(ch.synopsis, 6.4, 250).forEach((ln, k) => TU(ln, 48, 125 + k * 12.5, 6.4, '#eaf4ff'));
        RR('rgba(64,224,148,.16)', 48, 182, 252, 22, 4, 'rgba(100,255,178,.45)', 0.9);
        wrapUI('MISI: ' + ch.objective, 5.4, 240).slice(0, 2).forEach((ln, k) => TU(ln, 54, 186 + k * 9.5, 5.4, '#9effcc'));

        // Kartu Lawan Bab + Preview Summon Lawan
        const rSig = getSignatureLoadout(ch.rival);
        RR('rgba(10,18,38,.88)', 316, 88, 124, 122, 6, '#ff6868', 1.2);
        TU('LAWAN BAB ' + ch.num, 378, 94, 5.8, '#ff9898', 'center');
        drawPortrait(ch.rival, 353, 108, 50, '#ffd858');
        TU(CH[ch.rival].name, 378, 164, 7.4, '#ffffff', 'center');
        TU(CH[ch.rival].title, 378, 175, 5.1, '#ffe488', 'center');
        TU('SUMMON:', 378, 187, 4.8, '#88dcff', 'center');
        TU(rSig.summon.name, 378, 196, 4.8, '#78ffc0', 'center');

        gBtn(142, 220, 196, 26, true, 'MULAI ' + ch.title.slice(0, 5) + '  ▶', '★');
      } else {
        // Kedua karakter KOF MENAPAK PENUH DI LANTAI ARENA ASLI (GROUND = 242) di depan warlok — ZERO mengambang!
        const curLn = step === 'talk' ? lines[li] : null;
        const spkId = step === 'choose' ? heroId : (step === 'reply' ? ch.rival : (curLn ? curLn.id : heroId));
        const heroActive = spkId === heroId;
        const rivalActive = spkId === ch.rival;
        const heroPose = postWin ? 'win' : (step === 'reply' ? (pickedChoice.pose || 'win') : (curLn && curLn.id === heroId ? (curLn.pose || 'idle') : 'idle'));
        const rivalPose = postWin ? (curLn && curLn.id === ch.rival ? (curLn.pose || 'hurt') : 'hurt')
          : (step === 'reply' ? 'taunt' : (curLn && curLn.id === ch.rival ? (curLn.pose || 'idle') : 'idle'));
        const hx = heroActive ? 152 : 138, rx = rivalActive ? 328 : 342;
        const floorY = GROUND; // 242 — menapak tepat di ubin lantai arena persis saat bertarung!

        if (heroActive) {
          G.fillStyle = fxT > 0 ? (fxCol || 'rgba(104,212,255,0.28)') : 'rgba(104,212,255,0.20)';
          G.beginPath(); G.ellipse(hx, floorY + 1, 32, 6, 0, 0, Math.PI * 2); G.fill();
        }
        if (rivalActive) {
          G.fillStyle = 'rgba(255,130,90,0.20)';
          G.beginPath(); G.ellipse(rx, floorY + 1, 32, 6, 0, 0, Math.PI * 2); G.fill();
        }
        G.fillStyle = 'rgba(0,0,0,.46)';
        G.beginPath(); G.ellipse(hx, floorY + 1, 22, 4.5, 0, 0, Math.PI * 2); G.fill();
        G.beginPath(); G.ellipse(rx, floorY + 1, 22, 4.5, 0, 0, Math.PI * 2); G.fill();
        drawKofSprite(heroId, hx, floorY, 1, heroPose, poseT, { h: 86, seed: 0, alpha: heroActive || step === 'choose' ? 1 : 0.84 });
        drawKofSprite(ch.rival, rx, floorY, -1, rivalPose, poseT, { h: 86, seed: 5, alpha: rivalActive ? 1 : 0.84 });

        // Kotak Dialog / 3 Pilihan di AREA LANGIT ATAS (y=36) agar lantai & kaki karakter 100% bebas & menapak utuh!
        if (step === 'choose') {
          box(12, 36, 456, 86, '#68e2ff');
          drawPortrait(heroId, 22, 50, 56, '#ffd85a');
          TU(CH[heroId].name + ' — TENTUKAN SIKAP & TAKTIKMU:', 86, 41, 7.4, '#ffe468');
          const icons = { ksatria: '★', garang: '⚡', cerdik: '✦' };
          const accs = { ksatria: 'gold', garang: 'red', cerdik: 'purple' };
          ch.choices.forEach((c, i) => {
            gBtn(86, 54 + i * 22, 370, 19, sel === i, '[' + c.tag + '] ' + c.t, icons[c.path] || '★', accs[c.path]);
          });
        } else {
          box(12, 36, 456, 72, '#ffaa3a');
          const rawTxt = step === 'reply' ? pickedChoice.reply : lines[li].t;
          const cnt = step === 'reply' ? (replyShown | 0) : (shown | 0);
          const isGuide = spkId !== heroId && spkId !== ch.rival;
          drawPortrait(spkId, 22, 46, 52, spkId === heroId ? '#68d4ff' : (isGuide ? '#ffe058' : '#ff8a6a'));
          TU(CH[spkId].name + (isGuide ? ' (PEMANDU NUSANTARA)' : ''), 84, 42, 8.2, spkId === heroId ? '#78e2ff' : '#ffd85a');
          if (step === 'reply' && pickedChoice) {
            const bStr = (pickedChoice.bonusHP ? '+' + pickedChoice.bonusHP + ' HP ' : '') + (pickedChoice.bonusEN ? '+' + pickedChoice.bonusEN + ' EN ' : '') + (warlokGreeted ? '(+WARLOK)' : '');
            RR('rgba(56,220,148,.22)', 282, 41, 174, 13, 4, '#68ffaa', 0.9);
            TU('BONUS: ' + bStr.trim(), 369, 44, 5.2, '#a8ffd6', 'center', null);
          } else {
            TU((li + 1) + ' / ' + lines.length, 456, 43, 6.0, '#98b8dc', 'right', null);
          }
          let rem = cnt;
          wrapUI(rawTxt, 7.2, 366).forEach((ln, k) => {
            TU(ln.slice(0, Math.max(0, rem)), 84, 57 + k * 13, 7.2, '#f4f8ff');
            rem -= ln.length + 1;
          });
          if (cnt >= rawTxt.length && tick % 40 < 26) {
            const nxtLbl = step === 'reply' ? 'MULAI DUEL! ▶' : (postWin ? (chapIdx + 1 >= chapters.length ? 'LIHAT ENDING ▶' : 'BAB BERIKUTNYA ▶') : 'LANJUT ▼');
            TU(nxtLbl, 456, 93, 7.0, '#ffd85a', 'right');
          }
        }

        // Bar Status Bawah Tipis (di bawah kaki lantai ubin — tidak menghalangi karakter maupun warlok!)
        RR('rgba(10,16,32,.84)', 10, 250, 176, 15, 5, 'rgba(255,212,100,.42)', 0.9);
        TU('KSATRIA:' + km.ksatria + '  •  GARANG:' + km.garang + '  •  CERDIK:' + km.cerdik, 98, 254, 5.1, '#ffe898', 'center', null);
        if (!postWin && !warlokGreeted) {
          RR('rgba(18,52,88,.86)', 286, 250, 184, 15, 5, '#78dcff', 0.9);
          TU('TIPS: KLIK WARLOK (+10 HP & +15 EN)!', 378, 254, 5.0, '#b8f4ff', 'center', null);
        } else if (greetT > 0) {
          RR('rgba(20,96,48,.92)', 266, 250, 204, 15, 5, '#78ffaa', 1.1);
          TU(greetBonusTxt, 368, 254, 5.1, '#ffffff', 'center', null);
        }
      }

      // Overlay Peta Alur 5 Bab lengkap (bisa dibuka kapan saja dari tombol ALUR!)
      if (showArcMap) {
        dim(0.84);
        box(32, 18, 416, 234, '#ffd454');
        TU('ALUR CERITA SAGA PUSAKA NUSANTARA (5 BAB)', 240, 26, 8.8, '#ffe460', 'center');
        chapters.forEach((c, i) => {
          const ry = 46 + i * 34, done = i < chapIdx, cur = i === chapIdx;
          const bg = cur ? 'rgba(255,176,48,.22)' : (done ? 'rgba(64,224,128,.14)' : 'rgba(255,255,255,.06)');
          RR(bg, 44, ry, 392, 30, 5, cur ? '#ffe058' : (done ? '#48d878' : 'rgba(255,255,255,.22)'), cur ? 1.5 : 1);
          const stTxt = done ? '✓ SELESAI' : (cur ? '▶ AKTIF' : 'TERKUNCI');
          RR(done ? '#38c864' : (cur ? '#ff9c24' : '#3a4a6a'), 50, ry + 5, 48, 11, 3);
          TU(stTxt, 74, ry + 7.5, 4.8, done || cur ? '#180c00' : '#d0dff2', 'center', null);
          TU(c.title + '  (vs ' + CH[c.rival].name + ')', 104, ry + 5, 6.2, cur ? '#ffe878' : '#ffffff');
          TU(c.objective, 104, ry + 17, 5.2, '#b8d8f8');
        });
        gBtn(180, 222, 120, 22, true, 'TUTUP', '');
      }
    }
  };
}

function StoryEndingScene(heroId) {
  const endInfo = typeof getStoryEndingInfo === 'function'
    ? getStoryEndingInfo(heroId, Prog.karma)
    : { rank: 'PENDEKAR TERKUAT NUSANTARA', badgeCol: '#ffe048', epilog: 'Selamat! Kamu telah menaklukkan seluruh 5 Bab Story Mode!' };
  let sel = 0;
  const btns = [
    { t: 'PILIH KARAKTER', ic: '★', f: () => { sfx('ok'); go(SelectScene('campaign')); } },
    { t: 'MENU UTAMA', ic: '◀', f: () => { sfx('select'); go(MenuScene()); } }
  ];
  return {
    enter() { musicMode = 'calm'; setTouchMode('none'); sfx('win'); voiceLine(heroId, 'win'); },
    update() {
      if (hit('left') || hit('up')) { sel = (sel + btns.length - 1) % btns.length; sfx('select'); }
      if (hit('right') || hit('down')) { sel = (sel + 1) % btns.length; sfx('select'); }
      if (hit('back')) { btns[1].f(); return; }
      if (mouse.click) {
        if (mouse.x >= 78 && mouse.x <= 232 && mouse.y >= 228 && mouse.y <= 252) { sel = 0; btns[0].f(); return; }
        if (mouse.x >= 248 && mouse.x <= 402 && mouse.y >= 228 && mouse.y <= 252) { sel = 1; btns[1].f(); return; }
      }
      if (hit('ok')) btns[sel].f();
    },
    draw() {
      drawBG('candi', { camX: Math.sin(tick * 0.01) * 1.2, zoom: 1.0, fighters: [] }); dim(.50);
      outlined('TAMAT  •  SAGA NUSANTARA!', 240, 10, 15, '#ffe45a', 'center', '#521e00');
      RR('rgba(10,18,40,.88)', 104, 34, 272, 18, 6, endInfo.badgeCol || '#ffe048', 1.4);
      TU('GELAR: ' + endInfo.rank + '  (' + CH[heroId].name + ')', 240, 39, 6.6, endInfo.badgeCol || '#ffe868', 'center');

      G.fillStyle = 'rgba(255,220,96,0.22)';
      G.beginPath(); G.ellipse(240, 174, 42, 7, 0, 0, Math.PI * 2); G.fill();
      drawKofSprite(heroId, 240, 172, 1, 'win', tick, { h: 88, seed: 0 });

      box(46, 178, 388, 80, endInfo.badgeCol || '#ffd454');
      wrapUI(endInfo.epilog, 6.8, 364).forEach((ln, k) => TU(ln, 240, 185 + k * 12.5, 6.8, '#f2f8ff', 'center'));
      const km = Prog.karma || { ksatria: 0, garang: 0, cerdik: 0 };
      TU('REPUTASI:  KSATRIA ' + km.ksatria + '  •  GARANG ' + km.garang + '  •  CERDIK ' + km.cerdik, 240, 214, 5.6, '#ffe478', 'center');
      gBtn(78, 228, 154, 24, sel === 0, btns[0].t, btns[0].ic, 'purple');
      gBtn(248, 228, 154, 24, sel === 1, btns[1].t, btns[1].ic);
    }
  };
}

// ================= PEMBANTU LATAR DIAGONAL MERAH VS BIRU (PERSIS REFERENSI!) =================
function drawSplitRedBlue(wideCenter) {
  const cTop = wideCenter ? 168 : 196, cBot = wideCenter ? 132 : 156;
  // Dasar navy gelap tengah + pola kotak checkerboard halus
  G.fillStyle = '#0d1428'; G.fillRect(0, 0, W, H);
  G.fillStyle = 'rgba(255,255,255,0.035)';
  for (let y = 0; y < H; y += 14) for (let x = 0; x < W; x += 14) {
    if (((x / 14 + y / 14) | 0) & 1) G.fillRect(x, y, 14, 14);
  }
  // Sayap Merah Kiri (PLAYER 1)
  G.fillStyle = vGrad(0, 0, H, '#c8121a', '#7c060c');
  G.beginPath(); G.moveTo(0, 0); G.lineTo(cTop, 0); G.lineTo(cBot, H); G.lineTo(0, H); G.closePath(); G.fill();
  G.fillStyle = 'rgba(255,90,70,0.16)';
  G.beginPath(); G.moveTo(0, 0); G.lineTo(cTop - 16, 0); G.lineTo(cBot - 16, H); G.lineTo(0, H); G.closePath(); G.fill();
  // Sayap Biru Kanan (CPU / 2P)
  G.fillStyle = vGrad(0, 0, H, '#1246cc', '#081d78');
  G.beginPath(); G.moveTo(W - cTop, 0); G.lineTo(W, 0); G.lineTo(W, H); G.lineTo(W - cBot, H); G.closePath(); G.fill();
  G.fillStyle = 'rgba(80,175,255,0.16)';
  G.beginPath(); G.moveTo(W - cTop + 16, 0); G.lineTo(W, 0); G.lineTo(W, H); G.lineTo(W - cBot + 16, H); G.closePath(); G.fill();
  // Bingkai tepi luar biru-merah terang
  G.strokeStyle = '#ff3838'; G.lineWidth = 2; G.beginPath(); G.moveTo(1, H); G.lineTo(1, 1); G.lineTo(W / 2, 1); G.stroke();
  G.strokeStyle = '#3896ff'; G.lineWidth = 2; G.beginPath(); G.moveTo(W / 2, 1); G.lineTo(W - 1, 1); G.lineTo(W - 1, H); G.stroke();
}

function getFighterStatBars(chId) {
  const d = CH[chId] || CH.ayu;
  const b = (typeof BUFF_BY_ID !== 'undefined' && BUFF_BY_ID[d.buff]) || {};
  const effDmg = d.dmg * (b.dmg || 1) * (1 + (b.crit || 0) * 0.55);
  const effSpd = d.spd * (b.spd || 1);
  const effDef = (d.hp + (b.hp || 0)) / ((d.def || 1) * (b.def || 1)) + (b.vamp || 0) * 45;
  const effTech = (b.en || 1) * 5.2 + (b.crit ? 1.8 : 0) + (b.vamp ? 1.5 : 0) + (d.tech || 1.0) * 2.4;
  return {
    power: Math.round(clamp((effDmg - 0.92) / 0.20 * 6 + 4, 4, 10)),
    speed: Math.round(clamp((effSpd - 0.90) / 0.30 * 6 + 4, 4, 10)),
    tech:  Math.round(clamp(effTech, 5, 10)),
    def:   Math.round(clamp((effDef - 92) / 30 * 6 + 4, 4, 10))
  };
}

function drawStatLEDs(x, y, chId, colOn, colOff, w) {
  w = w || 112;
  const sb = getFighterStatBars(chId);
  const stats = [
    ['POWER',   sb.power],
    ['SPEED',   sb.speed],
    ['TECH',    sb.tech],
    ['DEFENSE', sb.def]
  ];
  const lx = x + 46, step = (w - 52) / 10, bw = Math.max(3.6, step - 1.4);
  RR('rgba(8,14,30,.92)', x, y, w, 46, 5, 'rgba(255,255,255,.34)', 1);
  stats.forEach(([lbl, val], r) => {
    const ry = y + 5 + r * 10;
    TU(lbl, x + 5, ry + 0.5, 5.1, '#dbeaff', 'left', null);
    for (let k = 0; k < 10; k++) {
      G.fillStyle = k < val ? colOn : (colOff || 'rgba(255,255,255,.12)');
      G.fillRect(lx + k * step, ry + 1, bw, 5.2);
    }
  });
}

// ================= PILIH PAHLAWAN KHUSUS STORY MODE (TEMA PETUALANGAN BOROBUDUR EMAS — BEDA DARI P1 VS COM!) =================
function StorySelectScene() {
  const ids = ['ayu', 'raka', 'bayu', 'dimas', 'arga', 'jawara', 'bima', 'pakbos', 'reza', 'fajar', 'rebirth', 'decade', 'bimax', 'torga', 'naruto6', 'baryon', 'sasuke', 'itachi', 'amba_psht', 'amba_jas', 'kratos_old', 'kratos_yng', 'uzero', 'mas_rusdi', 'si_imut', 'king_nasir', 'mas_gatot'];
  const grid = [...ids, 'random'];
  const shortName = { ayu: 'AYU', raka: 'RAKA', bayu: 'BAYU', dimas: 'DIMAS', arga: 'ARGA', jawara: 'JAWARA', bima: 'BIMA', pakbos: 'P.BOS', reza: 'REZA', fajar: 'FAJAR', rebirth: 'REBIRTH', decade: 'DECADE', bimax: 'BIMA-X', torga: 'TORGA', naruto6: 'NARUTO6', baryon: 'BARYON', sasuke: 'SASUKE', itachi: 'ITACHI', amba_psht: 'A.PSHT', amba_jas: 'A.BERJAS', kratos_old: 'KRATOS T', kratos_yng: 'KRATOS M', uzero: 'U.ZERO', mas_rusdi: 'M.RUSDI', si_imut: 'SI IMUT', king_nasir: 'K.NASIR', mas_gatot: 'M.GATOT', random: 'ACAK' };
  const babCodes = ['MONAS', 'BROMO', 'BALI', 'IKN', 'FINAL'];
  let sel = 0, lastCol = 0, showMoves = false, enterT = 0, swapT = 20;

  // Grid 7 kolom x 4 baris penuh (27 Karakter + 1 Slot ACAK di kanan bawah = 28 slot 100% simetris!)
  const gx0 = 174, gy0 = 41.5, cw = 40.0, ch = 25.5, gapX = 2.0, gapY = 2.0;
  const cellRect = i => ({ x: gx0 + (i % 7) * (cw + gapX), y: gy0 + Math.floor(i / 7) * (ch + gapY), w: cw, h: ch });

  function resolvedId(idx) {
    const g = grid[idx];
    return g === 'random' ? ids[(tick >> 3) % ids.length] : g;
  }
  function onSelChange() {
    swapT = 0;
    if (sel < 27) lastCol = sel % 7;
    sfx('select');
    const cid = grid[sel] === 'random' ? pick(ids) : grid[sel];
    voiceLine(cid, 'atk');
  }
  function startStory() {
    const chosen = grid[sel] === 'random' ? pick(ids) : grid[sel];
    sfx('ok'); voiceLine(chosen, 'taunt');
    go(StoryScene(chosen, 0, false));
  }

  return {
    enter() { enterT = 0; swapT = 0; musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null; },
    update() {
      enterT++; swapT++;
      if (showMoves) {
        if (hit('ok') || hit('back') || mouse.click) { showMoves = false; sfx('select'); }
        return;
      }
      if (hit('left')) { sel = (sel + grid.length - 1) % grid.length; onSelChange(); }
      if (hit('right')) { sel = (sel + 1) % grid.length; onSelChange(); }
      if (hit('up')) { sel = (sel + 21) % 28; onSelChange(); }
      if (hit('down')) { sel = (sel + 7) % 28; onSelChange(); }
      if (hit('back')) { go(MenuScene()); return; }

      if (mouse.click) {
        for (let i = 0; i < grid.length; i++) {
          const c = cellRect(i);
          if (mouse.x >= c.x && mouse.x <= c.x + c.w && mouse.y >= c.y && mouse.y <= c.y + c.h) {
            if (sel === i) startStory(); else { sel = i; onSelChange(); }
            return;
          }
        }
        // Tombol MENU (x:10..78), JURUS (x:84..162), MULAI PETUALANGAN (x:170..470) di y:236..260
        if (mouse.x >= 10 && mouse.x <= 78 && mouse.y >= 236 && mouse.y <= 260) { go(MenuScene()); return; }
        if (mouse.x >= 84 && mouse.x <= 162 && mouse.y >= 236 && mouse.y <= 260) { showMoves = true; sfx('select'); return; }
        if (mouse.x >= 170 && mouse.x <= 470 && mouse.y >= 236 && mouse.y <= 260) { startStory(); return; }
      }
      if (hit('ok')) startStory();
    },
    draw() {
      // Latar Petualangan Candi Borobudur Senja + Vignette Elegan (BEDA TOTAL dari Red vs Blue P1 vs COM!)
      drawBG('candi', { camX: Math.sin(tick * 0.006) * 0.6, zoom: 1.0, fighters: [] });
      dim(0.48);

      const curId = resolvedId(sel);
      const actSig = getSignatureLoadout(curId);
      const prof = typeof getHeroProfile === 'function' ? getHeroProfile(curId) : { motto: CH[curId].desc };
      const rivals = typeof pickStoryRivals === 'function' ? pickStoryRivals(curId) : ['reza', 'bayu', 'raka', 'pakbos', 'jawara'];

      // Header Emas Nusantara — meluncur turun mulus
      const hdP = easeOutCubic(animP(enterT, 0, 16));
      withUIAnim(hdP, 0, -(1 - hdP) * 26, 1, 240, 16, () => {
        RR(vGrad(0, 0, 32, 'rgba(18,22,48,.96)', 'rgba(10,14,32,.92)'), 0, 0, W, 32, 0);
        R('#ffd454', 0, 31, W, 1.5);
        TU('★ STORY MODE: SAGA PUSAKA NUSANTARA', 10, 4.5, 8.4, '#ffe460');
        TU('PILIH PAHLAWAN UTAMAMU UNTUK MENAKLUKKAN 5 BAB PETUALANGAN', 10, 18, 5.4, '#96e4ff');
        RR('rgba(255,204,64,.16)', 288, 7, 182, 17, 5, '#ffd454', 1);
        TU('MONAS • BROMO • BALI • IKN • FINAL', 379, 11.5, 5.3, '#ffe898', 'center', null);
      });

      // PANEL KIRI (x:10..162, y:38..230): Kartu Profil Full-Body meluncur dari kiri + pop-in saat ganti pahlawan!
      const lp = easeOutCubic(animP(enterT, 4, 20));
      const sp = easeOutBack(animP(swapT, 0, 12));
      withUIAnim(lp, -(1 - lp) * 58, 0, 1, 86, 134, () => {
        RR(vGrad(10, 38, 192, 'rgba(18,26,54,.94)', 'rgba(8,14,30,.96)'), 10, 38, 152, 192, 7, '#ffd454', 1.5);
        G.fillStyle = 'rgba(255,212,84,0.22)';
        G.beginPath(); G.ellipse(86, 128, 38, 6.5, 0, 0, Math.PI * 2); G.fill();
        G.fillStyle = 'rgba(0,0,0,0.48)';
        G.beginPath(); G.ellipse(86, 128, 24, 4.2, 0, 0, Math.PI * 2); G.fill();
        withUIAnim(1, -(1 - Math.min(1, sp)) * 12, 0, 0.90 + Math.min(1.06, sp) * 0.10, 86, 108, () => {
          drawKofSprite(curId, 86, 127, 1, 'idle', tick, { h: 78, seed: 0 });
        });

        if (Prog.storyDone && Prog.storyDone[curId]) {
          RR('#28b858', 112, 43, 44, 12, 4, '#c8ffd8', 1);
          TU('✓ TAMAT', 134, 46, 4.8, '#ffffff', 'center', null);
        } else {
          RR('rgba(255,190,48,.22)', 16, 43, 52, 12, 4, '#ffd454', 0.9);
          TU('PAHLAWAN', 42, 46, 4.8, '#ffe888', 'center', null);
        }

        // Pita Nama Emas-Oranye + Gelar + Motto Cerita + Summon
        RR(hGrad(18, 132, 136, '#e88814', '#b84208'), 18, 132, 136, 16, 4, '#fff2b0', 1);
        outlined(CH[curId].name, 86, 135.5, 7.2, '#ffffff', 'center', '#381200');
        TU(CH[curId].title.toUpperCase(), 86, 151, 5.1, '#ffe898', 'center');
        wrapUI('"' + prof.motto + '"', 5.3, 136).slice(0, 3).forEach((ln, k) => {
          TU(ln, 86, 162 + k * 9.5, 5.3, '#e4f0ff', 'center');
        });
        const mob = isMobileUI();
        const sSum = actSig.summon.name.length > 21 ? actSig.summon.name.slice(0, 20) + '…' : actSig.summon.name;
        const sSup = actSig.superName.length > 21 ? actSig.superName.slice(0, 20) + '…' : actSig.superName;
        RR('rgba(8,14,28,.82)', 16, 195, 140, 29, 4, 'rgba(100,255,178,.42)', 0.9);
        TU((mob ? 'SUMMON: ' : '[O] ') + sSum, 86, 199, 5.2, '#68ffb8', 'center', null);
        TU((mob ? 'SUPER: ' : '[F] ') + sSup, 86, 211, 5.1, '#ffb0ff', 'center', null);
      });
      const mob = isMobileUI();

      // PANEL KANAN ATAS (x:170..470, y:38..153): Grid 7x4 Pahlawan meluncur dari kanan!
      const rp = easeOutCubic(animP(enterT, 6, 20));
      withUIAnim(rp, (1 - rp) * 58, 0, 1, 320, 95, () => {
        RR('rgba(10,16,36,.92)', 170, 38, 300, 115, 7, '#5890e8', 1.4);
        for (let i = 0; i < 27; i++) {
          const g = grid[i], c = cellRect(i), on = i === sel, done = Prog.storyDone && Prog.storyDone[g];
          RR(on ? 'rgba(46,60,108,.98)' : 'rgba(14,24,48,.96)', c.x, c.y, c.w, c.h, 3.5, on ? '#ffe058' : (done ? '#48d878' : 'rgba(130,170,225,.4)'), on ? 1.8 : 1);
          drawPortrait(g, c.x + 12.5, c.y + 1.8, 15, on ? '#ffe058' : '#587098');
          TU(shortName[g], c.x + c.w / 2, c.y + 19.2, 3.9, on ? '#ffe858' : '#e4efff', 'center', null);
          if (on) { RR('#ff9c24', c.x + 1, c.y + 1, 8, 6, 2); TU('★', c.x + 5, c.y + 1.3, 3.8, '#1a0a00', 'center', null); }
          if (done) { RR('#28b858', c.x + c.w - 8, c.y + 1, 7, 6, 2); TU('✓', c.x + c.w - 4.5, c.y + 1.3, 3.8, '#fff', 'center', null); }
        }
        const rc = cellRect(27), rOn = sel === 27;
        RR(rOn ? vGrad(rc.x, rc.y, rc.h, '#d88818', '#984808') : 'rgba(22,34,68,.96)', rc.x, rc.y, rc.w, rc.h, 4, rOn ? '#fff2a8' : 'rgba(255,210,100,.48)', rOn ? 1.8 : 1);
        TU('? ' + shortName.random, rc.x + rc.w / 2, rc.y + 9.5, 4.9, rOn ? '#1e0c00' : '#ffe490', 'center', null);
      });

      // PANEL KANAN BAWAH + BAR TOMBOL BAWAH — meluncur naik halus!
      const bp = easeOutCubic(animP(enterT, 10, 20));
      withUIAnim(bp, 0, (1 - bp) * 32, 1, 320, 205, () => {
        RR('rgba(10,16,36,.92)', 170, 156, 300, 74, 7, 'rgba(255,212,100,.52)', 1.2);
        RR('rgba(255,204,64,.16)', 172, 158, 296, 12, 3);
        TU('RUTE PETUALANGAN 5 BAB  •  ' + CH[curId].name, 320, 160.8, 5.4, '#ffe468', 'center', null);
        G.strokeStyle = 'rgba(255,212,100,.45)'; G.lineWidth = 1.6;
        G.beginPath(); G.moveTo(203, 198); G.lineTo(437, 198); G.stroke();
        for (let i = 0; i < 5; i++) {
          const rx = 176 + i * 58, rid = rivals[i];
          RR('rgba(18,30,62,.96)', rx, 173, 54, 52, 5, i === 4 ? '#ff7848' : 'rgba(130,180,245,.45)', i === 4 ? 1.4 : 1);
          TU('B' + (i + 1) + ' ' + babCodes[i], rx + 27, 176, 4.6, i === 4 ? '#ffd858' : '#8ce0ff', 'center', null);
          drawPortrait(rid, rx + 17, 185, 20, i === 4 ? '#ff6848' : '#ffd858');
          TU('vs ' + shortName[rid], rx + 27, 209, 4.5, '#ffffff', 'center', null);
          TU(i === 4 ? 'FINAL' : 'DUEL', rx + 27, 217, 4.1, i === 4 ? '#ff9868' : '#a8c8e8', 'center', null);
        }
        RR(vGrad(10, 236, 24, '#6a7486', '#3d4554'), 10, 236, 68, 24, 5, '#cfd8e8', 1.2);
        TU('◀ MENU', 44, 244, 6.8, '#fff', 'center');
        RR(vGrad(84, 236, 24, '#3678d8', '#1a4298'), 84, 236, 78, 24, 5, '#a8d8ff', 1.2);
        TU('JURUS', 123, 244, 6.8, '#fff', 'center');
        gBtn(170, 236, 300, 24, true, 'MULAI PETUALANGAN (5 BAB)  ▶', '★');
      });

      if (showMoves) {
        dim(.82); box(64, 20, 352, 228, '#ffd258');
        TU('DAFTAR JURUS KHAS: ' + CH[curId].name, 240, 28, 9.2, '#ffe460', 'center');
        const rows = mob ? [
          ['PUKUL 3x / PUKUL-TEND', 'Kombo Pukulan & Kombo Jawara'],
          ['BAWAH + PUKUL / TEND', 'Uppercut Pelontar / Sapuan Bawah'],
          ['SKILL 1 (' + actSig.powers[0].cost + ' EN)', actSig.powers[0].name],
          ['SKILL 2 (' + actSig.powers[1].cost + ' EN)', actSig.powers[1].name],
          ['SUMMON (' + actSig.summon.cost + ' EN)', actSig.summon.name],
          ['SUPER (100 EN)', actSig.superName],
          ['ULTIMATE FINISH', actSig.finisherName],
          ['PASIF KHAS', actSig.buff.name]
        ] : [
          ['J-J-J / J-J-K', 'Kombo Pukulan & Kombo Jawara'],
          ['S + J  /  S + K', 'Uppercut Pelontar / Sapuan Bawah'],
          ['[U] SKILL 1 (' + actSig.powers[0].cost + ' EN)', actSig.powers[0].name],
          ['[I] SKILL 2 (' + actSig.powers[1].cost + ' EN)', actSig.powers[1].name],
          ['[O] SUMMON (' + actSig.summon.cost + ' EN)', actSig.summon.name],
          ['[F] SUPER (100 EN)', actSig.superName],
          ['[G] FINISHING', actSig.finisherName],
          ['PASIF KHAS', actSig.buff.name]
        ];
        rows.forEach((r, k) => {
          const isSum = k === 4, isFin = k === 6;
          RR(isFin ? 'rgba(255,90,40,.20)' : (isSum ? 'rgba(64,255,168,.16)' : 'rgba(255,255,255,.07)'), 76, 46 + k * 21, 328, 18, 4);
          TU(r[0], 84, 51 + k * 21, 6.0, isFin ? '#ffd848' : (isSum ? '#64ffb2' : '#88e2ff'));
          TU(r[1], 222, 51 + k * 21, 6.0, isFin ? '#ffe878' : (isSum ? '#a8ffd6' : '#ffffff'));
        });
        gBtn(180, 218, 120, 22, true, 'TUTUP', '');
      }
    }
  };
}

// ================= PILIH KARAKTER KHUSUS PVP ONLINE (TEMA CYBER ESPORTS + USERNAME WAJIB + ROOM CODE) =================
function OnlineSelectScene() {
  const ids = ['ayu', 'raka', 'bayu', 'dimas', 'arga', 'jawara', 'bima', 'pakbos', 'reza', 'fajar', 'rebirth', 'decade', 'bimax', 'torga', 'naruto6', 'baryon', 'sasuke', 'itachi', 'amba_psht', 'amba_jas', 'kratos_old', 'kratos_yng', 'uzero', 'mas_rusdi', 'si_imut', 'king_nasir', 'mas_gatot'];
  const shortName = { ayu: 'AYU', raka: 'RAKA', bayu: 'BAYU', dimas: 'DIMAS', arga: 'ARGA', jawara: 'JAWARA', bima: 'BIMA', pakbos: 'P.BOS', reza: 'REZA', fajar: 'FAJAR', rebirth: 'REBIRTH', decade: 'DECADE', bimax: 'BIMA-X', torga: 'TORGA', naruto6: 'NARUTO6', baryon: 'BARYON', sasuke: 'SASUKE', itachi: 'ITACHI', amba_psht: 'A.PSHT', amba_jas: 'A.BERJAS', kratos_old: 'KRATOS T', kratos_yng: 'KRATOS M', uzero: 'U.ZERO', mas_rusdi: 'M.RUSDI', si_imut: 'SI IMUT', king_nasir: 'K.NASIR', mas_gatot: 'M.GATOT' };
  let sel = 0, showMoves = false, modeHover = -1, enterT = 0, swapT = 20;
  let uname = typeof getPlayerName === 'function' ? getPlayerName() : '';
  let editName = uname.length < 3;
  let nameErr = '';
  let inviteCode = '';
  try {
    const q = new URLSearchParams(location.search).get('room');
    if (q) inviteCode = q.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  } catch (e) { }

  // Grid 7x4 Cyber Cards (27 Karakter + 1 Kartu ACAK di pojok kanan bawah = 28 slot simetris!)
  const gx0 = 170.2, gy0 = 58.5, cw = 40.5, ch = 22.8, gapX = 2.0, gapY = 1.8;
  const cellRect = i => ({ x: gx0 + (i % 7) * (cw + gapX), y: gy0 + Math.floor(i / 7) * (ch + gapY), w: cw, h: ch });

  const modeBtns = [
    { id: 'quick',   x: 172, y: 185, w: 69, h: 47, title: 'CARI ACAK', sub: 'QUICK MATCH', c1: '#1888e8', c2: '#0c3c8a', bd: '#6ce8ff', ic: '⚡' },
    { id: 'friends', x: 246, y: 185, w: 69, h: 47, title: 'MABAR',     sub: 'TEMAN & ID',  c1: '#18a868', c2: '#0a5232', bd: '#78ffb8', ic: '👥' },
    { id: 'create',  x: 320, y: 185, w: 69, h: 47, title: 'BUAT ROOM', sub: 'KODE ROOM',   c1: '#e88e18', c2: '#8a3c0c', bd: '#ffe066', ic: '🏠' },
    { id: 'join',    x: 394, y: 185, w: 69, h: 47, title: 'GABUNG',    sub: inviteCode ? ('KODE:' + inviteCode.slice(0, 5)) : 'MASUK KODE', c1: '#a028e0', c2: '#4c107c', bd: '#e890ff', ic: '🔑' }
  ];

  function submitUsername(rawVal) {
    const v = rawVal != null ? rawVal : (typeof getNameInputVal === 'function' ? getNameInputVal() : '');
    const saved = typeof savePlayerName === 'function' ? savePlayerName(v) : '';
    if (!saved || saved.length < 3) {
      nameErr = 'Username wajib minimal 3 karakter (huruf/angka)!';
      if (typeof setNameInputErr === 'function') setNameInputErr(nameErr);
      sfx('hurt');
      return;
    }
    uname = saved; editName = false; nameErr = '';
    if (typeof setNameInputUI === 'function') setNameInputUI(false);
    sfx('ok');
  }
  function cancelUsername() {
    if (uname && uname.length >= 3) {
      editName = false;
      if (typeof setNameInputUI === 'function') setNameInputUI(false);
      sfx('select');
    } else {
      if (typeof setNameInputUI === 'function') setNameInputUI(false);
      Net.close();
      go(MenuScene());
    }
  }
  function openNamePrompt() {
    editName = true; nameErr = '';
    if (typeof setNameInputUI === 'function') setNameInputUI(true, uname, submitUsername, cancelUsername);
  }
  function pickSel(idx) {
    swapT = 0;
    sel = (idx + ids.length) % ids.length;
    sfx('select');
    voiceLine(ids[sel], 'atk');
    if (Net.isOpen() && Net.registerSelf) Net.registerSelf(ids[sel]);
  }
  function launchOnline(action, extra) {
    if (!uname || uname.length < 3) { openNamePrompt(); sfx('hurt'); return; }
    if (typeof setNameInputUI === 'function') setNameInputUI(false);
    if (action === 'friends') {
      sfx('ok');
      if (typeof openFriendsUI === 'function') {
        openFriendsUI(ids[sel], (toUid, toName) => {
          launchOnline('mabar_invite', { toUid, toName });
        });
      }
      return;
    }
    if (typeof closeFriendsUI === 'function') closeFriendsUI();
    if (typeof hideIncomingInvite === 'function') hideIncomingInvite();
    sfx('lock');
    voiceLine(ids[sel], 'win');
    const opts = Object.assign({ action, initCode: action === 'join' ? inviteCode : '' }, extra || {});
    go(LobbyScene(ids[sel], opts));
  }

  return {
    enter() {
      enterT = 0; swapT = 0;
      musicMode = 'calm'; setTouchMode('none');
      if (typeof setRoomInputUI === 'function') setRoomInputUI(false);
      if (typeof closeFriendsUI === 'function') closeFriendsUI();
      window.onFightEvent = null;
      uname = typeof getPlayerName === 'function' ? getPlayerName() : '';
      editName = uname.length < 3;
      if (typeof setNameInputUI === 'function') setNameInputUI(editName, uname, submitUsername, cancelUsername);
      if (typeof handleSocialMessage === 'function') Net.onsocial = handleSocialMessage;
      if (typeof setInviteAcceptHandler === 'function') {
        setInviteAcceptHandler(inv => {
          if (inv && inv.code) launchOnline('join_direct', { initCode: inv.code });
        });
      }
      if (!Net.isOpen()) Net.connect(() => { if (Net.registerSelf) Net.registerSelf(ids[sel]); }, () => { });
      else if (Net.registerSelf) Net.registerSelf(ids[sel]);
    },
    update() {
      enterT++; swapT++;
      if (typeof isFriendsUIOpen === 'function' && isFriendsUIOpen()) {
        if (hit('back')) { closeFriendsUI(); sfx('select'); }
        return;
      }
      if (editName) {
        if (hit('back')) { cancelUsername(); return; }
        return;
      }
      if (showMoves) {
        if (hit('back') || hit('ok') || mouse.click) { showMoves = false; sfx('select'); }
        return;
      }
      if (hit('left')) pickSel(sel - 1);
      if (hit('right')) pickSel(sel + 1);
      if (hit('up')) pickSel(sel >= 7 ? sel - 7 : Math.min(ids.length - 1, sel + 21));
      if (hit('down')) pickSel(sel + 7 < ids.length ? sel + 7 : sel % 7);
      if (pressed['Digit1']) { launchOnline('quick'); return; }
      if (pressed['Digit2']) { launchOnline('friends'); return; }
      if (pressed['Digit3']) { launchOnline('create'); return; }
      if (pressed['Digit4']) { launchOnline('join'); return; }
      if (hit('back')) { if (typeof setNameInputUI === 'function') setNameInputUI(false); if (typeof closeFriendsUI === 'function') closeFriendsUI(); Net.close(); go(MenuScene()); return; }
      if (hit('ok')) { launchOnline(inviteCode ? 'join' : 'quick'); return; }

      modeHover = -1;
      for (let i = 0; i < modeBtns.length; i++) {
        const b = modeBtns[i];
        if (mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h) modeHover = i;
      }
      if (mouse.click) {
        if (mouse.x >= 6 && mouse.x <= 58 && mouse.y >= 7 && mouse.y <= 27) { if (typeof setNameInputUI === 'function') setNameInputUI(false); if (typeof closeFriendsUI === 'function') closeFriendsUI(); sfx('select'); Net.close(); go(MenuScene()); return; }
        // Pill Username + ID di header kiri (x:63..184, y:7..27) -> Ganti Username
        if (mouse.x >= 63 && mouse.x <= 184 && mouse.y >= 7 && mouse.y <= 27) { openNamePrompt(); sfx('select'); return; }
        if (mouse.x >= 18 && mouse.x <= 150 && mouse.y >= 237 && mouse.y <= 254) { showMoves = true; sfx('ok'); return; }
        for (let i = 0; i < ids.length; i++) {
          const r = cellRect(i);
          if (mouse.x >= r.x && mouse.x <= r.x + r.w && mouse.y >= r.y && mouse.y <= r.y + r.h) {
            pickSel(i); return;
          }
        }
        const randC = cellRect(27);
        if (mouse.x >= randC.x && mouse.x <= randC.x + randC.w && mouse.y >= randC.y && mouse.y <= randC.y + randC.h) {
          pickSel(rndi(0, ids.length - 1)); return;
        }
        for (const b of modeBtns) {
          if (mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h) {
            launchOnline(b.id); return;
          }
        }
      }
    },
    draw() {
      drawBG('ikn', { camX: Math.sin(tick * 0.008) * 0.9, zoom: 1.0, fighters: [] });
      G.fillStyle = vGrad(0, 0, H, 'rgba(4,12,30,.86)', 'rgba(8,18,46,.92)');
      G.fillRect(0, 0, W, H);
      G.strokeStyle = 'rgba(44,232,255,0.08)'; G.lineWidth = 1;
      for (let x = (tick * 0.35) % 24; x < W; x += 24) { G.beginPath(); G.moveTo(x, 0); G.lineTo(x, H); G.stroke(); }
      for (let y = 0; y < H; y += 20) { G.beginPath(); G.moveTo(0, y); G.lineTo(W, y); G.stroke(); }

      // Header Esports Cyber Bar + Pill Username & ID Player — rapi tanpa tumpang tindih!
      const hdP = easeOutCubic(animP(enterT, 0, 16));
      const myUid = typeof getPlayerId === 'function' ? getPlayerId() : 'NM00000';
      withUIAnim(hdP, 0, -(1 - hdP) * 28, 1, 240, 17, () => {
        R('rgba(4,10,26,.94)', 0, 0, W, 34);
        R('#2ce8ff', 0, 33, W, 1.5);
        RR(vGrad(6, 7, 20, '#3a4a6e', '#1c243a'), 6, 7, 52, 20, 5, '#8ad8ff', 1.2);
        TU('◀ MENU', 32, 13.5, 5.6, '#fff', 'center');
        // Pill Username + ID Player (klik untuk ganti nama)
        RR('rgba(28,22,52,.94)', 63, 6, 121, 22, 5, '#ffe066', 1.1);
        TU('✎ ' + (uname || 'BUAT NAMA').slice(0, 12), 123.5, 8.5, 5.1, '#ffe878', 'center', null);
        TU('ID: ' + myUid, 123.5, 18.2, 4.5, '#68f0ff', 'center', null);
        outlinedUI('PVP ONLINE', 255, 4.5, 10.2, '#48f0ff', 'center', '#082458');
        TU('TEMAN • MABAR • ROOM', 255, 20.5, 4.6, '#b8e8ff', 'center', null);
        drawPingBadge(326, 7, 56, 21);
        const onlineCnt = Net.online || 1;
        RR('rgba(8,36,42,.92)', 386, 7, 88, 21, 6, '#34ff9a', 1.2);
        G.fillStyle = (tick >> 4) & 1 ? '#34ff9a' : '#9cffcc';
        G.beginPath(); G.arc(395, 17.5, 3, 0, Math.PI * 2); G.fill();
        TU(onlineCnt + ' ONLINE', 402, 10, 5.8, '#88ffc8');
        TU((Net.rooms || 0) + ' ROOM AKTIF', 402, 18.5, 4.9, '#78d8ff');
      });

      // ===== PANEL KIRI: SHOWCASE FULL-BODY PETARUNG PILIHANMU (meluncur dari kiri) =====
      const cid = ids[sel], cd = CH[cid], sig = getSignatureLoadout(cid), sb = getFighterStatBars(cid);
      const st = [sb.def, sb.speed, sb.power, sb.tech];
      const lp = easeOutCubic(animP(enterT, 4, 20));
      const sp = easeOutBack(animP(swapT, 0, 12));
      withUIAnim(lp, -(1 - lp) * 56, 0, 1, 84, 149, () => {
        RR(vGrad(10, 40, 218, 'rgba(8,22,52,.94)', 'rgba(6,14,34,.96)'), 10, 40, 148, 218, 9, '#2ce8ff', 1.6);
        RR('rgba(44,232,255,.18)', 92, 46, 60, 13, 4, '#2ce8ff', 1);
        TU(ROLE_TAG[cid] || 'PETARUNG', 122, 49, 5.8, '#88f4ff', 'center');
        TU('PETARUNG KAMU', 18, 49, 5.8, '#ffe066');

        const hx = 84, hy = 144;
        G.fillStyle = 'rgba(0,0,0,0.44)';
        G.beginPath(); G.ellipse(hx, hy + 2, 26, 4.5, 0, 0, Math.PI * 2); G.fill();
        withUIAnim(1, -(1 - Math.min(1, sp)) * 10, 0, 0.90 + Math.min(1.06, sp) * 0.10, hx, hy - 32, () => {
          drawKofSprite(cid, hx, hy, 1, 'idle', tick, { h: 80, seed: sel * 3 });
        });

        RR(vGrad(16, 150, 22, '#0c3068', '#081c42'), 16, 150, 136, 22, 5, '#48f0ff', 1);
        TU(cd.name, 84, 152.5, 8.2, '#ffffff', 'center');
        TU(cd.title.toUpperCase(), 84, 163, 5.2, '#8ae8ff', 'center');

        const sLbl = ['DEF', 'SPD', 'ATK', 'TEC'];
        const sCol = ['#34ff9a', '#48e8ff', '#ff9e38', '#c078ff'];
        sLbl.forEach((lb, k) => {
          const sy = 176 + k * 8.5;
          TU(lb, 18, sy, 5.4, '#9ac8e8');
          R('rgba(255,255,255,.10)', 40, sy + 1, 108, 4.5);
          R(sCol[k], 40, sy + 1, Math.round(108 * (st[k] / 10) * easeOutCubic(animP(swapT, k * 2, 14))), 4.5);
        });

        const oSum = sig.summon.name.length > 19 ? sig.summon.name.slice(0, 18) + '…' : sig.summon.name;
        const oSup = cd.superName.length > 19 ? cd.superName.slice(0, 18) + '…' : cd.superName;
        RR('rgba(4,12,28,.82)', 16, 211, 136, 22, 4, 'rgba(72,240,255,.35)', 1);
        TU('SUMMON: ' + oSum.toUpperCase(), 21, 214, 5.1, '#78ffb8');
        TU('SUPER : ' + oSup, 21, 223, 5.1, '#f29eff');

        RR(vGrad(18, 237, 17, '#f2a820', '#b85c08'), 18, 237, 132, 17, 5, '#ffe888', 1.2);
        TU('★ LIHAT DAFTAR JURUS (MOVES)', 84, 241.5, 5.6, '#181008', 'center', null);
      });

      // ===== PANEL KANAN ATAS: ROSTER 27 PETARUNG ONLINE (meluncur dari kanan) =====
      const rp = easeOutCubic(animP(enterT, 6, 20));
      withUIAnim(rp, (1 - rp) * 56, 0, 1, 318, 100, () => {
        RR('rgba(6,16,38,.90)', 166, 40, 304, 120, 8, 'rgba(72,240,255,.45)', 1.2);
        TU('PILIH PETARUNG ONLINE (27 KARAKTER)', 174, 46, 6.4, '#7ceeff');

        for (let i = 0; i < ids.length; i++) {
          const r = cellRect(i), id = ids[i], isSel = i === sel;
          const pulse = isSel ? Math.sin(tick * 0.2) * 0.35 + 0.65 : 0;
          RR(isSel ? vGrad(r.x, r.y, r.h, '#12467c', '#082046') : 'rgba(12,24,52,.92)',
            r.x, r.y, r.w, r.h, 3.5, isSel ? '#48f8ff' : 'rgba(120,170,220,.30)', isSel ? 1.8 : 1);
          const p = Portraits[id];
          if (p) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(p, r.x + 13.2, r.y + 1.2, 14, 14);
          }
          if (isSel) {
            R(`rgba(72,248,255,${pulse * 0.9})`, r.x + 1.2, r.y + 1.2, 10, 6);
            TU('P1', r.x + 6.2, r.y + 1.8, 3.8, '#041428', 'center', null);
          }
          TU(shortName[id], r.x + r.w / 2, r.y + 16.5, 3.7, isSel ? '#ffe85a' : '#d6eaff', 'center');
        }
        const rcO = cellRect(27);
        RR(vGrad(rcO.x, rcO.y, rcO.h, '#1c3a74', '#0e1f48'), rcO.x, rcO.y, rcO.w, rcO.h, 4, 'rgba(255,224,102,.58)', 1.2);
        TU('? ACAK', rcO.x + rcO.w / 2, rcO.y + 8.2, 4.9, '#ffe898', 'center', null);
      });

      // ===== PANEL KANAN BAWAH: 3 MODE PVP ONLINE (kartu memantul naik satu per satu!) =====
      const bp = easeOutCubic(animP(enterT, 10, 18));
      withUIAnim(bp, 0, (1 - bp) * 28, 1, 318, 212, () => {
        RR('rgba(6,16,38,.94)', 166, 165, 304, 93, 8, '#ffe066', 1.4);
        if (inviteCode) {
          TU('UNDANGAN ROOM TERDETEKSI: ' + inviteCode + '  •  KLIK GABUNG ROOM!', 318, 171, 5.8, '#78ffb8', 'center');
        } else {
          TU('PILIH MODE PERTANDINGAN ONLINE', 318, 171, 6.2, '#ffe45a', 'center');
        }

        modeBtns.forEach((b, i) => {
          const mp = animP(enterT, 14 + i * 3, 16);
          const hi = modeHover === i || (inviteCode && b.id === 'join');
          const lift = (1 - easeOutBack(mp)) * 22 + (hi ? -2.2 : 0);
          withUIAnim(easeOutCubic(mp), 0, lift, hi ? 1.03 : 1, b.x + b.w / 2, b.y + b.h / 2, () => {
            RR(vGrad(b.x, b.y, b.h, b.c1, b.c2), b.x, b.y, b.w, b.h, 6, hi ? '#ffffff' : b.bd, hi ? 2.0 : 1.3);
            RR('rgba(255,255,255,.15)', b.x + 3, b.y + 2, b.w - 6, 10, 3);
            TU(b.ic, b.x + b.w / 2, b.y + 5, 9.5, '#ffffff', 'center');
            TU(b.title, b.x + b.w / 2, b.y + 21, 5.5, '#ffffff', 'center', null);
            TU(b.sub, b.x + b.w / 2, b.y + 32.5, 4.4, '#e8f8ff', 'center', null);
          });
        });

        const mob = isMobileUI();
        TU(mob
          ? 'PILIH PETARUNG, LALU TAP CARI ACAK / MABAR / BUAT ROOM / GABUNG'
          : '[1] CARI ACAK   •   [2] MABAR TEMAN   •   [3] BUAT ROOM   •   [4] GABUNG',
          318, 241, 4.5, '#a8d8ff', 'center', null);
      });
      const mob = isMobileUI();

      if (showMoves && !editName) {
        dim(.84); box(36, 18, 408, 234, '#2ce8ff');
        TU('DAFTAR JURUS ONLINE  •  ' + cd.name, 240, 26, 9.2, '#68f4ff', 'center');
        TU('PASIF: ' + (sig.buff ? sig.buff.name : '-') + '   •   HP ' + cd.hp + ' | SPD ' + Math.round(cd.spd * 100) + '% | ATK ' + Math.round(cd.dmg * 100) + '%', 240, 41, 5.6, '#88ffb8', 'center');
        const p1 = sig.powers[0], p2 = sig.powers[1];
        const rows = [
          [mob ? 'SKILL 1 (KANAN)' : 'SKILL 1 [U]', p1.name, 'Energi ' + p1.cost + ' • Jurus khas serangan utama'],
          [mob ? 'SKILL 2 (KANAN)' : 'SKILL 2 [I]', p2.name, 'Energi ' + p2.cost + ' • Jurus taktis & kombo'],
          [mob ? 'SUMMON (KANAN)' : 'SUMMON [O]', sig.summon.name, 'Energi ' + sig.summon.cost + ' • ' + (sig.summon.desc || 'Summon Spesial!')],
          [mob ? 'TOMBOL SUPER' : 'SUPER [F/R]', cd.superName, 'Energi 100 • Jurus Pamungkas dahsyat'],
          [mob ? 'TOMBOL FINISH' : 'FINISHING [G]', sig.finisherName, 'Energi 100 & HP Lawan <= 25% • Habisi lawan!']
        ];
        rows.forEach((rw, i) => {
          const ry = 56 + i * 31;
          RR('rgba(255,255,255,.07)', 48, ry, 384, 26, 5);
          TU(rw[0], 56, ry + 5, 6.0, '#ffe45a');
          TU(rw[1], 144, ry + 4, 6.8, '#68f4ff');
          TU(rw[2], 144, ry + 15, 5.2, '#d8e8ff');
        });
        gBtn(180, 220, 120, 22, true, 'TUTUP', '');
      }

      // Gerbang Username PvP Online kini dirender sebagai modal HTML native #name-ui (z-index 75) agar 100% bisa diklik & diketik di PC/Android/iOS!
    }
  };
}

// ================= PILIH MODE P1 VS COM (DUEL 1 VS 1 ATAU TURNAMEN BOT BRACKET!) =================
function VsModeScene() {
  let sel = 0, tourSize = 8, enterT = 0;
  const cards = [
    { x: 24, y: 54, w: 208, h: 156, title: 'DUEL 1 VS 1', sub: 'SINGLE MATCH VS BOT', ic: '⚡', c1: '#c82028', c2: '#5a0a12', bd: '#ff7078', lines: ['Pilih jagoanmu, pilih lawan bot', 'bebas, lalu tentukan 1 dari', '12 arena Nusantara Multiverse!'] },
    { x: 248, y: 54, w: 208, h: 156, title: 'TURNAMEN BOT', sub: 'SISTEM GUGUR BRACKET', ic: '🏆', c1: '#d88810', c2: '#6a3406', bd: '#ffe066', lines: ['Buat turnamen sistem gugur', 'melawan bot acak hingga', 'meraih Piala Juara Nusantara!'] }
  ];
  function launch(idx) {
    sfx('ok');
    if (idx === 0) go(SelectScene('vs_p1'));
    else go(SelectScene('tourney_p1', { size: tourSize }));
  }
  return {
    enter() { enterT = 0; musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null; },
    update() {
      enterT++;
      if (hit('left') || hit('right')) { sel = 1 - sel; sfx('select'); }
      if (pressed['Digit4']) { tourSize = 4; sel = 1; sfx('select'); }
      if (pressed['Digit8']) { tourSize = 8; sel = 1; sfx('select'); }
      if (hit('back')) { sfx('select'); go(MenuScene()); return; }
      if (hit('ok')) { launch(sel); return; }
      if (mouse.click) {
        if (mouse.x >= 10 && mouse.x <= 72 && mouse.y >= 8 && mouse.y <= 26) { sfx('select'); go(MenuScene()); return; }
        // Pill ukuran turnamen (4 vs 8 petarung) di dalam Card 2 (y: 164..184 — bebas overlap teks!)
        if (mouse.x >= 262 && mouse.x <= 346 && mouse.y >= 164 && mouse.y <= 184) { tourSize = 4; sel = 1; sfx('select'); return; }
        if (mouse.x >= 354 && mouse.x <= 442 && mouse.y >= 164 && mouse.y <= 184) { tourSize = 8; sel = 1; sfx('select'); return; }
        for (let i = 0; i < cards.length; i++) {
          const c = cards[i];
          if (mouse.x >= c.x && mouse.x <= c.x + c.w && mouse.y >= c.y && mouse.y <= c.y + c.h) {
            if (sel === i) launch(i); else { sel = i; sfx('select'); }
            return;
          }
        }
        if (mouse.x >= 136 && mouse.x <= 344 && mouse.y >= 232 && mouse.y <= 258) { launch(sel); return; }
      }
    },
    draw() {
      drawSplitRedBlue(false);
      dim(0.32);
      const hp = easeOutCubic(animP(enterT, 0, 14));
      withUIAnim(hp, 0, -(1 - hp) * 18, 1, 240, 18, () => {
        RR('rgba(8,14,32,.94)', 0, 0, W, 34, 0);
        R('#ffd454', 0, 33, W, 1.4);
        RR(vGrad(10, 8, 18, '#5a6884', '#2c3448'), 10, 8, 62, 18, 4, '#cfd8ec', 1.1);
        TU('◀ MENU', 41, 13.5, 6.0, '#fff', 'center');
        outlinedUI('P1 VS COM  •  PILIH MODE', 240, 10.5, 9.2, '#ffe460', 'center', '#381200');
      });

      cards.forEach((c, i) => {
        const on = sel === i;
        const cp = easeOutBack(animP(enterT, 4 + i * 4, 16));
        const lift = (1 - Math.min(1, cp)) * 22 + (on ? -3 : 0);
        withUIAnim(easeOutCubic(animP(enterT, 4 + i * 4, 14)), 0, lift, on ? 1.02 : 0.99, c.x + c.w / 2, c.y + c.h / 2, () => {
          RR(vGrad(c.x, c.y, c.h, c.c1, c.c2), c.x, c.y, c.w, c.h, 8, on ? '#ffffff' : c.bd, on ? 2.4 : 1.3);
          RR('rgba(255,255,255,.12)', c.x + 4, c.y + 4, c.w - 8, 22, 5);
          outlined(c.ic + '  ' + c.title, c.x + c.w / 2, c.y + 12, 9.5, '#ffffff', 'center', '#1a0808');
          TU(c.sub, c.x + c.w / 2, c.y + 34, 5.6, '#ffe898', 'center', null);
          RR('rgba(8,14,32,.66)', c.x + 12, c.y + 44, c.w - 24, 46, 5, 'rgba(255,255,255,.22)', 1);
          c.lines.forEach((ln, li) => TU(ln, c.x + c.w / 2, c.y + 52 + li * 11, 5.2, '#eef6ff', 'center', null));
          if (i === 0) {
            RR('rgba(255,255,255,.14)', c.x + 24, c.y + 108, c.w - 48, 22, 5, '#ffd4d8', 1);
            TU('BEBAS PILIH LAWAN & 12 ARENA', c.x + c.w / 2, c.y + 115.5, 5.0, '#ffffff', 'center', null);
          } else {
            TU('JUMLAH PESERTA TURNAMEN:', c.x + c.w / 2, c.y + 98, 4.9, '#ffe898', 'center', null);
            RR(tourSize === 4 ? '#28b858' : 'rgba(10,18,38,.78)', 262, 164, 84, 20, 4, tourSize === 4 ? '#c8ffd8' : '#8aa8d8', tourSize === 4 ? 1.5 : 1);
            TU('4 PETARUNG', 304, 170.5, 5.2, '#fff', 'center', null);
            RR(tourSize === 8 ? '#28b858' : 'rgba(10,18,38,.78)', 354, 164, 88, 20, 4, tourSize === 8 ? '#c8ffd8' : '#8aa8d8', tourSize === 8 ? 1.5 : 1);
            TU('8 PETARUNG', 398, 170.5, 5.2, '#fff', 'center', null);
          }
          if (on) {
            RR('#ffe058', c.x + c.w - 58, c.y - 7, 50, 13, 4, '#2a1200', 1);
            TU('TERPILIH', c.x + c.w - 33, c.y - 3.5, 4.6, '#2a1200', 'center', null);
          }
        });
      });

      gBtn(136, 232, 208, 26, true, sel === 0 ? 'MULAI DUEL 1 VS 1 ▶' : ('BUAT TURNAMEN (' + tourSize + ' BOT) ▶'), sel === 0 ? '⚡' : '🏆');
    }
  };
}

function createTournament(playerId, size) {
  const n = size === 4 ? 4 : 8;
  const all = Object.keys(CH).filter(id => id !== playerId);
  for (let i = all.length - 1; i > 0; i--) {
    const j = rndi(0, i);
    const tmp = all[i]; all[i] = all[j]; all[j] = tmp;
  }
  const roster = [playerId, ...all.slice(0, n - 1)];
  const r0 = [];
  for (let i = 0; i < n; i += 2) r0.push({ a: roster[i], b: roster[i + 1], win: null });
  const rounds = [r0];
  let cnt = r0.length / 2;
  while (cnt >= 1) {
    const rm = [];
    for (let i = 0; i < cnt; i++) rm.push({ a: null, b: null, win: null });
    rounds.push(rm);
    cnt = Math.floor(cnt / 2);
  }
  return {
    playerId, size: n, rounds, curRound: 0, status: 'ready',
    champion: null, defeated: [], started: false
  };
}

function advanceTournament(tour, playerWon) {
  tour.started = true;
  const rd = tour.rounds[tour.curRound];
  if (!rd) return;
  // Selesaikan laga pemain (match 0) & auto-simulasikan laga bot lainnya di babak ini!
  for (let i = 0; i < rd.length; i++) {
    const m = rd[i];
    if (m.a === tour.playerId || m.b === tour.playerId) {
      const opp = m.a === tour.playerId ? m.b : m.a;
      m.win = playerWon ? tour.playerId : opp;
      if (playerWon) tour.defeated.push(opp);
    } else if (!m.win && m.a && m.b) {
      const ca = CH[m.a] || {}, cb = CH[m.b] || {};
      const sa = (ca.hp || 100) * 0.4 + (ca.dmg || 1) * 40 + rnd(0, 26);
      const sb = (cb.hp || 100) * 0.4 + (cb.dmg || 1) * 40 + rnd(0, 26);
      m.win = sa >= sb ? m.a : m.b;
    }
  }
  const nextRd = tour.rounds[tour.curRound + 1];
  if (nextRd) {
    for (let i = 0; i < nextRd.length; i++) {
      nextRd[i].a = rd[i * 2] ? rd[i * 2].win : null;
      nextRd[i].b = rd[i * 2 + 1] ? rd[i * 2 + 1].win : null;
    }
  }
  if (!playerWon) {
    tour.status = 'eliminated';
    // Simulasikan sisa babak bot sampai ada juara turnamen
    let rIdx = tour.curRound + 1;
    while (rIdx < tour.rounds.length) {
      const cr = tour.rounds[rIdx];
      for (const m of cr) {
        if (!m.win && m.a && m.b) m.win = Math.random() < 0.5 ? m.a : m.b;
      }
      const nr = tour.rounds[rIdx + 1];
      if (nr) {
        for (let i = 0; i < nr.length; i++) {
          nr[i].a = cr[i * 2] ? cr[i * 2].win : null;
          nr[i].b = cr[i * 2 + 1] ? cr[i * 2 + 1].win : null;
        }
      }
      rIdx++;
    }
    const lastM = tour.rounds[tour.rounds.length - 1][0];
    tour.champion = lastM ? lastM.win : null;
  } else if (tour.curRound >= tour.rounds.length - 1) {
    tour.status = 'champion';
    tour.champion = tour.playerId;
  } else {
    tour.curRound++;
    tour.status = 'ready';
  }
}

function TournamentBracketScene(tour) {
  let enterT = 0;
  const roundNames = tour.size === 4
    ? ['SEMIFINAL', 'GRAND FINAL']
    : ['PEREMPAT FINAL', 'SEMIFINAL', 'GRAND FINAL'];
  const diffLabel = () => {
    const d = typeof getCpuDiff === 'function' ? getCpuDiff() : 'normal';
    const m = { easy: 'MUDAH', normal: 'NORMAL', hard: 'SULIT', master: 'MASTER' };
    return m[d] || 'NORMAL';
  };
  function curPlayerMatch() {
    const rd = tour.rounds[tour.curRound];
    return rd ? rd.find(m => m.a === tour.playerId || m.b === tour.playerId) : null;
  }
  function startNextMatch() {
    if (tour.status !== 'ready') {
      sfx('ok');
      go(SelectScene('tourney_p1', { size: tour.size }));
      return;
    }
    const m = curPlayerMatch();
    if (!m) return;
    const opp = m.a === tour.playerId ? m.b : m.a;
    const stg = STAGE_BY_FOE[opp] || pick(STAGE_LIST);
    const diff = typeof getCpuDiff === 'function' ? getCpuDiff() : 'normal';
    sfx('ok'); voiceLine(tour.playerId, 'taunt');
    go(FightScene({
      mode: 'tournament',
      me: tour.playerId,
      opp,
      stage: stg,
      bonus: 0,
      diff,
      tourRoundLabel: roundNames[tour.curRound] || 'BABAK TURNAMEN',
      onEnd: won => {
        advanceTournament(tour, won);
        go(TournamentBracketScene(tour));
      }
    }));
  }
  return {
    enter() {
      enterT = 0; musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null;
      if (tour.status === 'champion') { sfx('win'); voiceLine(tour.playerId, 'win'); }
    },
    update() {
      enterT++;
      if (hit('back')) { sfx('select'); go(VsModeScene()); return; }
      if (hit('ok')) { startNextMatch(); return; }
      if (mouse.click) {
        if (mouse.x >= 10 && mouse.x <= 84 && mouse.y >= 234 && mouse.y <= 258) { sfx('select'); go(VsModeScene()); return; }
        if (!tour.started && mouse.x >= 90 && mouse.x <= 186 && mouse.y >= 234 && mouse.y <= 258) {
          sfx('roll');
          go(TournamentBracketScene(createTournament(tour.playerId, tour.size)));
          return;
        }
        if (mouse.x >= 192 && mouse.x <= 470 && mouse.y >= 234 && mouse.y <= 258) { startNextMatch(); return; }
      }
    },
    draw() {
      drawBG('candi', { camX: Math.sin(tick * 0.006) * 0.6, zoom: 1.0, fighters: [] });
      dim(0.62);

      // Header Turnamen Emas
      RR('rgba(10,16,38,.95)', 0, 0, W, 34, 0);
      R('#ffd454', 0, 33, W, 1.5);
      const statusTxt = tour.status === 'champion'
        ? '🏆 JUARA TURNAMEN NUSANTARA!'
        : (tour.status === 'eliminated'
          ? 'GUGUR DI ' + (roundNames[tour.curRound] || 'BABAK')
          : (roundNames[tour.curRound] || 'BABAK') + '  •  ' + tour.size + ' PETARUNG');
      TU('🏆 TURNAMEN NUSANTARA  •  ' + statusTxt, 10, 10.5, 7.0, tour.status === 'champion' ? '#ffe858' : '#96e8ff');

      // Gambar Bagan Turnamen (Knockout Bracket Tree)
      const numR = tour.rounds.length;
      const colW = numR === 3 ? 104 : 138;
      const colGap = numR === 3 ? 14 : 20;
      const x0 = 12;
      const boxH = 34;
      const centers = [];

      for (let r = 0; r < numR; r++) {
        const rd = tour.rounds[r];
        const rx = x0 + r * (colW + colGap);
        const curC = [];
        TU(roundNames[r] || ('BABAK ' + (r + 1)), rx + colW / 2, 40, 4.8, r === tour.curRound ? '#ffe858' : '#8cb8e8', 'center', null);

        for (let mIdx = 0; mIdx < rd.length; mIdx++) {
          const m = rd[mIdx];
          let cy;
          if (r === 0) {
            const span = 166 / rd.length;
            cy = 56 + span * mIdx + span / 2;
          } else {
            cy = (centers[r - 1][mIdx * 2] + centers[r - 1][mIdx * 2 + 1]) / 2;
          }
          curC.push(cy);
          const by = Math.round(cy - boxH / 2);
          const isPlayerM = (m.a === tour.playerId || m.b === tour.playerId);
          const isActiveM = isPlayerM && r === tour.curRound && tour.status === 'ready';

          // Garis penghubung bracket dari babak sebelumnya
          if (r > 0) {
            const px = x0 + (r - 1) * (colW + colGap) + colW;
            const cy1 = centers[r - 1][mIdx * 2];
            const cy2 = centers[r - 1][mIdx * 2 + 1];
            const mx = px + colGap / 2;
            G.strokeStyle = isActiveM ? '#ffe058' : 'rgba(130,180,240,.52)';
            G.lineWidth = isActiveM ? 1.8 : 1.1;
            G.beginPath();
            G.moveTo(px, cy1); G.lineTo(mx, cy1); G.lineTo(mx, cy2); G.lineTo(px, cy2);
            G.moveTo(mx, cy); G.lineTo(rx, cy);
            G.stroke();
          }

          // Kotak Match
          const bord = isActiveM ? '#ffe058' : (m.win ? '#48d882' : 'rgba(120,165,225,.42)');
          RR(isActiveM ? 'rgba(38,48,96,.96)' : 'rgba(12,20,44,.92)', rx, by, colW, boxH, 4, bord, isActiveM ? 1.8 : 1);
          R('rgba(255,255,255,.12)', rx + 3, by + boxH / 2, colW - 6, 0.8);

          const drawSlot = (cid, sy, isWin, isLose) => {
            if (!cid) {
              TU('MENUNGGU...', rx + colW / 2, sy + 4.5, 4.2, '#6c82a8', 'center', null);
              return;
            }
            const isMe = cid === tour.playerId;
            if (isWin) R('rgba(40,196,96,.20)', rx + 1.5, sy + 1, colW - 3, 14.5);
            else if (isMe) R('rgba(232,48,58,.18)', rx + 1.5, sy + 1, colW - 3, 14.5);
            drawPortrait(cid, rx + 3, sy + 1.5, 13.5, isMe ? '#ff5258' : (isWin ? '#58ff98' : '#4a6490'));
            const nm = (CH[cid] && CH[cid].name) || cid;
            const col = isLose ? '#6c7c98' : (isMe ? '#ffe858' : '#eef6ff');
            TU((isMe ? '★' : '') + nm.slice(0, numR === 3 ? 10 : 14), rx + 20, sy + 4.8, 4.4, col, 'left', null);
            if (isWin) TU('✓', rx + colW - 5, sy + 4.5, 4.8, '#68ff98', 'right', null);
          };
          drawSlot(m.a, by + 1, m.win && m.win === m.a, m.win && m.win !== m.a);
          drawSlot(m.b, by + 17.5, m.win && m.win === m.b, m.win && m.win !== m.b);
        }
        centers.push(curC);
      }

      // Panel Kanan: Kartu Podium Juara / Info Lawan Berikutnya
      const px = x0 + numR * (colW + colGap) + 2;
      const pw = Math.max(96, W - px - 10);
      RR('rgba(12,20,46,.94)', px, 48, pw, 174, 7, tour.status === 'champion' ? '#ffe058' : '#58a8ff', 1.5);
      const mNow = curPlayerMatch();
      const oppNow = mNow ? (mNow.a === tour.playerId ? mNow.b : mNow.a) : null;
      const showId = tour.status === 'champion' ? tour.playerId : (tour.status === 'eliminated' && tour.champion ? tour.champion : (oppNow || tour.playerId));
      const pTitle = tour.status === 'champion' ? '🏆 JUARA!' : (tour.status === 'eliminated' ? '🏆 JUARA BOT' : 'LAWAN BERIKUT');
      RR('rgba(255,204,64,.16)', px + 3, 51, pw - 6, 13, 3);
      TU(pTitle, px + pw / 2, 54.5, 5.2, '#ffe868', 'center', null);
      drawKofSprite(showId, px + pw / 2, 166, -1, tour.status === 'champion' ? 'win' : 'idle', tick, { h: 74, seed: 2 });
      TU((CH[showId] && CH[showId].name) || showId, px + pw / 2, 174, 5.6, '#ffffff', 'center');
      TU(tour.status === 'champion' ? 'TAK TERKALAHKAN!' : (tour.status === 'eliminated' ? 'COBA LAGI!' : 'ARENA: ' + (STAGE_SHORT[STAGE_BY_FOE[showId] || 'alun'] || 'ARENA')), px + pw / 2, 188, 4.6, '#96e4ff', 'center', null);
      TU('MENANG: ' + tour.defeated.length + ' / ' + numR, px + pw / 2, 202, 4.8, '#78ffb8', 'center', null);

      // Bar Tombol Bawah
      RR(vGrad(10, 234, 24, '#6a7486', '#3d4554'), 10, 234, 74, 24, 5, '#cfd8e8', 1.2);
      TU('◀ MODE', 47, 242, 6.2, '#fff', 'center');
      if (!tour.started) {
        RR(vGrad(90, 234, 24, '#2a5ec8', '#14307c'), 90, 234, 96, 24, 5, '#98d4ff', 1.2);
        TU('🔄 ACAK BAGAN', 138, 242, 5.6, '#fff', 'center');
      }
      const ctaLbl = tour.status === 'ready'
        ? ('MULAI ' + (roundNames[tour.curRound] || 'LAGA') + ' VS ' + ((CH[oppNow] && CH[oppNow].name) || 'BOT') + ' ▶')
        : 'BUAT TURNAMEN BARU ▶';
      gBtn(192, 234, 278, 24, true, ctaLbl, tour.status === 'ready' ? '⚔' : '🏆');
    }
  };
}

// ================= PILIH KARAKTER GAYA RED VS BLUE ARCADE (KHUSUS P1 VS COM!) =================
function SelectScene(mode, opts) {
  if (mode === 'campaign') return StorySelectScene();
  if (mode === 'online') return OnlineSelectScene();
  opts = opts || {};
  const ids = ['ayu', 'raka', 'bayu', 'dimas', 'arga', 'jawara', 'bima', 'pakbos', 'reza', 'fajar', 'rebirth', 'decade', 'bimax', 'torga', 'naruto6', 'baryon', 'sasuke', 'itachi', 'amba_psht', 'amba_jas', 'kratos_old', 'kratos_yng', 'uzero', 'mas_rusdi', 'si_imut', 'king_nasir', 'mas_gatot'];
  const grid = [...ids, 'random'];
  const shortName = { ayu: 'AYU', raka: 'RAKA', bayu: 'BAYU', dimas: 'DIMAS', arga: 'ARGA', jawara: 'JAWARA', bima: 'BIMA', pakbos: 'P.BOS', reza: 'REZA', fajar: 'FAJAR', rebirth: 'REBIRTH', decade: 'DECADE', bimax: 'BIMA-X', torga: 'TORGA', naruto6: 'NARUTO6', baryon: 'BARYON', sasuke: 'SASUKE', itachi: 'ITACHI', amba_psht: 'A.PSHT', amba_jas: 'A.JAS', kratos_old: 'KRAT.T', kratos_yng: 'KRAT.M', uzero: 'U.ZERO', mas_rusdi: 'M.RUSDI', si_imut: 'SI IMUT', king_nasir: 'K.NASIR', mas_gatot: 'M.GATOT', random: 'ACAK' };
  const isPickOpp = mode === 'vs_com' || mode === 'practice_dummy';
  const isPracticeSel = mode === 'practice_p1' || mode === 'practice_dummy';
  const isVsSel = mode === 'vs_p1' || mode === 'vs_com' || mode === 'tourney_p1';
  let sel = isPickOpp ? (ids.indexOf(opts.p1) + 1) % ids.length : 0;
  let lastCol = sel % 7;
  let showMoves = false, enterT = 0, swapT = 20;

  // Grid 7 kolom x 4 baris penuh (27 Karakter + 1 Kartu ACAK di kanan bawah = 28 slot simetris!)
  const gx0 = 127.1, gy0 = 56.5, cw = 30.8, ch = 26.0, gapX = 1.7, gapY = 2.0;
  const cellRect = i => ({ x: gx0 + (i % 7) * (cw + gapX), y: gy0 + Math.floor(i / 7) * (ch + gapY), w: cw, h: ch });

  function resolvedId(idx) {
    const g = grid[idx];
    if (g === 'random') return ids[(tick >> 3) % ids.length];
    return g;
  }
  function onSelChange() {
    swapT = 0;
    if (sel < 27) lastCol = sel % 7;
    sfx('select');
    const cid = grid[sel] === 'random' ? pick(ids) : grid[sel];
    voiceLine(cid, 'atk');
  }
  function pickIt() {
    const chosen = grid[sel] === 'random' ? pick(ids) : grid[sel];
    sfx('ok'); voiceLine(chosen, 'taunt');
    if (mode === 'campaign') go(StoryScene(chosen, 0, false));
    else if (mode === 'online') go(LobbyScene(chosen));
    else if (mode === 'vs_p1') go(SelectScene('vs_com', { p1: chosen }));
    else if (mode === 'vs_com') go(StageSelectScene(opts.p1, chosen, { mode: 'vs' }));
    else if (mode === 'tourney_p1') go(TournamentBracketScene(createTournament(chosen, opts.size || 8)));
    else if (mode === 'practice_p1') go(SelectScene('practice_dummy', { p1: chosen }));
    else if (mode === 'practice_dummy') go(StageSelectScene(opts.p1, chosen, { mode: 'practice' }));
  }
  const subMap = {
    campaign: 'STORY MODE (5 BAB)  •  PILIH PAHLAWAN',
    online: 'PVP ONLINE  •  PILIH PETARUNG',
    vs_p1: 'VERSUS CPU (1/3)  •  PILIH PLAYER 1',
    vs_com: 'VERSUS CPU (2/3)  •  PILIH LAWAN CPU',
    tourney_p1: 'TURNAMEN (' + (opts.size || 8) + ' PETARUNG)  •  PILIH JAGOANMU',
    practice_p1: 'PRAKTIK (1/3)  •  PILIH KARAKTERMU',
    practice_dummy: 'PRAKTIK (2/3)  •  PILIH DUMMY LATIHAN'
  };

  return {
    enter() { enterT = 0; swapT = 0; musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null; },
    update() {
      enterT++; swapT++;
      if (showMoves) {
        if (hit('ok') || hit('back') || mouse.click) { showMoves = false; sfx('select'); }
        return;
      }
      if (hit('left')) { sel = (sel + grid.length - 1) % grid.length; onSelChange(); }
      if (hit('right')) { sel = (sel + 1) % grid.length; onSelChange(); }
      if (hit('up')) { sel = (sel + 21) % 28; onSelChange(); }
      if (hit('down')) { sel = (sel + 7) % 28; onSelChange(); }
      if (hit('back')) { go(mode === 'vs_com' ? SelectScene('vs_p1') : (mode === 'vs_p1' || mode === 'tourney_p1') ? VsModeScene() : mode === 'practice_dummy' ? SelectScene('practice_p1') : MenuScene()); return; }

      if (mouse.click) {
        // Klik kartu di grid 7x4 atau bar RANDOM penuh di bawahnya
        for (let i = 0; i < grid.length; i++) {
          const c = cellRect(i);
          if (mouse.x >= c.x && mouse.x <= c.x + c.w && mouse.y >= c.y && mouse.y <= c.y + c.h) {
            if (sel === i) pickIt(); else { sel = i; onSelChange(); }
            return;
          }
        }
        // Tombol BACK kiri bawah (x: 6..58, y: 236..260)
        if (mouse.x >= 6 && mouse.x <= 58 && mouse.y >= 236 && mouse.y <= 260) { go(mode === 'vs_com' ? SelectScene('vs_p1') : (mode === 'vs_p1' || mode === 'tourney_p1') ? VsModeScene() : mode === 'practice_dummy' ? SelectScene('practice_p1') : MenuScene()); return; }
        // Tombol MOVES kuning kiri bawah (x: 62..118, y: 236..260)
        if (mouse.x >= 62 && mouse.x <= 118 && mouse.y >= 236 && mouse.y <= 260) { showMoves = true; sfx('select'); return; }
        // Tombol SELECT hijau kanan bawah (x: 362..474, y: 236..260)
        if (mouse.x >= 362 && mouse.x <= 474 && mouse.y >= 236 && mouse.y <= 260) { pickIt(); return; }
      }
      if (hit('ok')) pickIt();
    },
    draw() {
      drawSplitRedBlue(false);

      const curId = resolvedId(sel);
      const p1Id = isPickOpp ? opts.p1 : curId;
      const p2Id = isPickOpp ? curId : ids[(ids.indexOf(p1Id) + 1) % ids.length];
      const hdP = easeOutBack(animP(enterT, 0, 18));
      const wingP = easeOutCubic(animP(enterT, 3, 20));
      const midP = easeOutCubic(animP(enterT, 6, 18));
      const botP = easeOutCubic(animP(enterT, 10, 18));
      const swP = easeOutBack(animP(swapT, 0, 12));

      // Logo Tengah Berapi NUSANTARA MULTIVERSE + Subtitle Pill (slam elastis!)
      withUIAnim(easeOutCubic(animP(enterT, 0, 14)), 0, -(1 - easeOutCubic(animP(enterT, 0, 14))) * 16, 0.84 + Math.min(1.06, hdP) * 0.16, 240, 22, () => {
        outlined('NUSANTARA', 240, 5, 11.5, '#ffbb28', 'center', '#8a1408');
        outlined('MULTIVERSE', 240, 20, 10.5, '#ff6818', 'center', '#480804');
        RR('rgba(8,14,30,.78)', 124, 37, 232, 12, 4, 'rgba(255,212,100,.42)', 0.9);
        TU(subMap[mode] || 'PILIH PETARUNG', 240, 40, 5.5, '#ffe898', 'center', null);
      });

      const drawNameplate = (x, y, w, c1, c2, name, sub) => {
        G.fillStyle = '#080c18'; G.fillRect(x - 1, y - 1, w + 2, 17);
        G.fillStyle = hGrad(x, y, w, c1, c2); G.fillRect(x, y, w, 15);
        G.fillStyle = 'rgba(255,255,255,0.28)'; G.fillRect(x, y, w, 3);
        outlined(name, x + w / 2, y + 3, 7.2, '#ffffff', 'center', '#080c18');
        TU(sub.toUpperCase(), x + w / 2, y + 18, 5.0, '#ffe898', 'center');
      };

      // Sayap Kiri PLAYER 1 — setengah badan (bust) beranimasi hidup (napas kuda-kuda + aksi siap tempur!)
      const p1Pop = !isPickOpp ? (1 - Math.min(1, swP)) * -14 : 0;
      const p1Cycle = tick % 210;
      const p1SwapAct = !isPickOpp && swapT < 18;
      const p1Pose = p1SwapAct ? 'taunt' : (p1Cycle >= 162 && p1Cycle < 182 ? 'punch' : (p1Cycle >= 182 && p1Cycle < 198 ? 'taunt' : 'idle'));
      const p1St = p1SwapAct ? swapT : (p1Cycle >= 162 && p1Cycle < 182 ? (p1Cycle - 162) : (p1Cycle >= 182 && p1Cycle < 198 ? (p1Cycle - 182) : tick));
      withUIAnim(wingP, -(1 - wingP) * 68 + p1Pop, 0, 1, 62, 130, () => {
        outlined('PLAYER 1', 62, 8, 8.5, '#ffffff', 'center', '#520608');
        drawAnimatedBust(p1Id, 62, 149, 114, 1, p1Pose, p1St, { clipW: 118, seed: 11, auraCol: 'rgba(255,96,64,0.28)' });
        drawNameplate(6, 150, 112, '#e8222a', '#9c0c14', CH[p1Id].name, CH[p1Id].title);
        drawStatLEDs(6, 180, p1Id, '#ff4238', 'rgba(255,70,70,0.18)', 112);
      });

      // Sayap Kanan CPU/DUMMY — setengah badan (bust) beranimasi hidup bergantian dengan P1!
      const p2Pop = isPickOpp ? (1 - Math.min(1, swP)) * 14 : 0;
      const p2Cycle = (tick + 105) % 210;
      const p2SwapAct = isPickOpp && swapT < 18;
      const p2Pose = p2SwapAct ? 'taunt' : (p2Cycle >= 162 && p2Cycle < 182 ? 'punch' : (p2Cycle >= 182 && p2Cycle < 198 ? 'taunt' : 'idle'));
      const p2St = p2SwapAct ? swapT : (p2Cycle >= 162 && p2Cycle < 182 ? (p2Cycle - 162) : (p2Cycle >= 182 && p2Cycle < 198 ? (p2Cycle - 182) : tick));
      withUIAnim(wingP, (1 - wingP) * 68 + p2Pop, 0, 1, 418, 130, () => {
        outlinedUI(isPracticeSel ? 'DUMMY' : (mode === 'vs_com' ? 'CPU' : 'RIVAL'), 418, 8, 8.2, '#ffffff', 'center', '#061a68');
        drawAnimatedBust(p2Id, 418, 149, 114, -1, p2Pose, p2St, { clipW: 118, seed: 23, auraCol: 'rgba(68,184,255,0.28)' });
        drawNameplate(362, 150, 112, '#1868e8', '#0c2c9c', CH[p2Id].name, CH[p2Id].title);
        drawStatLEDs(362, 180, p2Id, '#42b8ff', 'rgba(70,180,255,0.18)', 112);
      });

      // Kotak Grid Pemilihan 27 Karakter + 1 ACAK + Ringkasan Jurus (zoom-in halus di tengah!)
      const mob = isMobileUI();
      const actSig = getSignatureLoadout(curId);
      const cut = (s, n) => s && s.length > n ? s.slice(0, n - 1) + '…' : (s || '');
      withUIAnim(midP, 0, (1 - midP) * 14, 0.93 + midP * 0.07, 240, 142, () => {
        RR('rgba(8,14,30,.94)', 124, 53, 232, 116, 6, '#5084e0', 1.6);
        for (let i = 0; i < 27; i++) {
          const g = grid[i], c = cellRect(i), on = i === sel;
          const isP1 = isPickOpp ? g === opts.p1 : on;
          const isCPU = isPickOpp && on;
          const bord = isCPU ? '#4cc8ff' : (isP1 ? '#ff4444' : 'rgba(130,165,220,.42)');
          RR(on ? 'rgba(32,48,92,.98)' : 'rgba(14,24,48,.96)', c.x, c.y, c.w, c.h, 3.5, bord, on || isP1 ? 1.8 : 1);
          drawPortrait(g, c.x + 8.1, c.y + 1.8, 14.5, on ? '#ffe058' : '#587098');
          TU(shortName[g], c.x + c.w / 2, c.y + 18.8, 3.6, on ? '#ffe858' : '#e4efff', 'center', null);
          if (isP1) { RR('#e6242a', c.x + 1, c.y + 1, 9, 5.8, 2); TU('1P', c.x + 5.5, c.y + 1.4, 3.4, '#fff', 'center', null); }
          if (isCPU) { RR('#2488ff', c.x + c.w - 12, c.y + 1, 11, 5.8, 2); TU(isPracticeSel ? 'DUM' : 'CPU', c.x + c.w - 6.5, c.y + 1.4, 3.3, '#fff', 'center', null); }
        }
        const rcS = cellRect(27), rOn = sel === 27;
        const rBord = rOn ? (isPickOpp ? '#4cc8ff' : '#ffe058') : 'rgba(130,175,235,.52)';
        RR(rOn ? vGrad(rcS.x, rcS.y, rcS.h, '#2864c8', '#143884') : 'rgba(18,32,64,.96)', rcS.x, rcS.y, rcS.w, rcS.h, 4, rBord, rOn ? 1.8 : 1);
        TU('? ' + shortName.random, rcS.x + rcS.w / 2, rcS.y + 10.2, 4.3, rOn ? '#ffe868' : '#96d4ff', 'center', null);

        RR('rgba(8,14,30,.92)', 124, 173, 232, 59, 5, 'rgba(255,212,100,.48)', 1.2);
        RR('rgba(255,204,64,.16)', 126, 175, 228, 12, 3);
        TU('JURUS KHAS  •  ' + CH[curId].name, 240, 177.5, 5.8, '#ffe468', 'center', null);
        TU((mob ? 'SK1: ' : '[U] ') + cut(actSig.powers[0].name, 16), 130, 190.5, 5.2, '#8ee8ff', 'left', null);
        TU((mob ? 'SK2: ' : '[I] ') + cut(actSig.powers[1].name, 16), 243, 190.5, 5.2, '#8ee8ff', 'left', null);
        TU(mob ? 'SUMMON' : '[O] SUMMON', 130, 200.8, 5.2, '#64ffb2', 'left', null);
        TU(': ' + cut(actSig.summon.name, 26), 178, 200.8, 5.2, '#c8ffe6', 'left', null);
        TU(mob ? 'SUPER' : '[F] SUPER', 130, 210.8, 5.2, '#ff98ff', 'left', null);
        TU(': ' + cut(actSig.superName, 26), 178, 210.8, 5.2, '#ffd6ff', 'left', null);
        TU(mob ? 'FINISH' : '[G] FINISH', 130, 220.8, 5.2, '#ff9c58', 'left', null);
        TU(': ' + cut(actSig.finisherName, 26), 178, 220.8, 5.2, '#ffe2b8', 'left', null);
      });

      // Bar Tombol Bawah meluncur naik mulus!
      withUIAnim(botP, 0, (1 - botP) * 24, 1, 240, 248, () => {
        RR(vGrad(6, 236, 24, '#6a7486', '#3d4554'), 6, 236, 52, 24, 5, '#cfd8e8', 1.2);
        TU('BACK', 32, 244, 6.8, '#fff', 'center');
        RR(vGrad(62, 236, 24, '#ffd038', '#d88c10'), 62, 236, 56, 24, 5, '#fff4b0', 1.2);
        TU('MOVES', 90, 244, 6.8, '#2a1200', 'center', null);

        RR('rgba(8,14,30,.86)', 124, 236, 232, 24, 5, 'rgba(130,175,240,.35)', 1);
        TU(mob ? 'SENTUH KARTU : PILIH   •   TAP LAGI : KONFIRMASI' : 'WASD / PANAH : GESER   •   ENTER / KLIK : PILIH', 240, 241, 5.1, '#eaf4ff', 'center', null);
        TU(mob ? 'TAP [MOVES] UNTUK LIHAT DAFTAR JURUS KHAS' : 'ESC : KEMBALI   •   KLIK [MOVES] LIHAT DETAIL JURUS', 240, 250.5, 4.7, '#98ccff', 'center', null);

        const selTxt = isPickOpp ? 'PILIH ARENA ▶' : 'PILIH ▶';
        RR(vGrad(362, 236, 24, '#28c858', '#148434'), 362, 236, 112, 24, 5, '#a8ffbe', 1.5);
        outlined(selTxt, 418, 244, 7.6, '#ffffff', 'center', '#083a16');
      });

      if (showMoves) {
        dim(.82); box(64, 20, 352, 228, '#ffd258');
        TU('DAFTAR JURUS KHAS: ' + CH[curId].name, 240, 28, 9.2, '#ffe460', 'center');
        const rows = mob ? [
          ['PUKUL 3x / PUKUL-TEND', 'Kombo Pukulan & Kombo Jawara'],
          ['BAWAH + PUKUL / TEND', 'Uppercut Pelontar / Sapuan Bawah'],
          ['SKILL 1 (' + actSig.powers[0].cost + ' EN)', actSig.powers[0].name],
          ['SKILL 2 (' + actSig.powers[1].cost + ' EN)', actSig.powers[1].name],
          ['SUMMON (' + actSig.summon.cost + ' EN)', actSig.summon.name],
          ['SUPER (100 EN)', actSig.superName],
          ['ULTIMATE FINISH', actSig.finisherName],
          ['PASIF KHAS', actSig.buff.name]
        ] : [
          ['J-J-J / J-J-K', 'Kombo Pukulan & Kombo Jawara'],
          ['S + J  /  S + K', 'Uppercut Pelontar / Sapuan Bawah'],
          ['[U] SKILL 1 (' + actSig.powers[0].cost + ' EN)', actSig.powers[0].name],
          ['[I] SKILL 2 (' + actSig.powers[1].cost + ' EN)', actSig.powers[1].name],
          ['[O] SUMMON (' + actSig.summon.cost + ' EN)', actSig.summon.name],
          ['[F] SUPER (100 EN)', actSig.superName],
          ['[G] FINISHING', actSig.finisherName],
          ['PASIF KHAS', actSig.buff.name]
        ];
        rows.forEach((r, k) => {
          const isSum = k === 4, isFin = k === 6;
          RR(isFin ? 'rgba(255,90,40,.20)' : (isSum ? 'rgba(64,255,168,.16)' : 'rgba(255,255,255,.07)'), 76, 46 + k * 21, 328, 18, 4);
          TU(r[0], 84, 51 + k * 21, 6.0, isFin ? '#ffd848' : (isSum ? '#64ffb2' : '#88e2ff'));
          TU(r[1], 222, 51 + k * 21, 6.0, isFin ? '#ffe878' : (isSum ? '#a8ffd6' : '#ffffff'));
        });
        gBtn(180, 218, 120, 22, true, 'TUTUP', '');
      }
    }
  };
}

// ================= PILIH ARENA NUSANTARA & MULTIVERSE (P1 VS COM STEP 3/3 — 10 ARENA 5x2!) =================
function StageSelectScene(p1, opp, opts) {
  opts = opts || {};
  const isPractice = opts.mode === 'practice';
  let sel = Math.max(0, STAGE_LIST.indexOf(STAGE_BY_FOE[opp] || 'alun')), enterT = 0, swapT = 20;
  let previewWarlok = createArenaWarlok(STAGE_LIST[sel], [p1, opp]);
  const cols = 6, cardW = 73, cardH = 31, gapX = 4, gapY = 4;
  const startX = Math.round((W - (cols * cardW + (cols - 1) * gapX)) / 2);
  const startY = 194;
  const cardRect = i => ({
    x: startX + (i % cols) * (cardW + gapX),
    y: startY + Math.floor(i / cols) * (cardH + gapY),
    w: cardW, h: cardH
  });

  function setStage(idx) {
    swapT = 0;
    sel = (idx + STAGE_LIST.length) % STAGE_LIST.length;
    previewWarlok = createArenaWarlok(STAGE_LIST[sel], [p1, opp]);
    sfx('select');
  }
  function launch() {
    sfx('ok');
    voiceLine(p1, 'taunt');
    const diff = typeof getCpuDiff === 'function' ? getCpuDiff() : 'normal';
    go(FightScene({ mode: isPractice ? 'practice' : 'vs', me: p1, opp, stage: STAGE_LIST[sel], bonus: 0, diff }));
  }

  return {
    enter() { enterT = 0; swapT = 0; musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null; },
    update() {
      enterT++; swapT++;
      if (hit('left')) setStage(sel - 1);
      if (hit('right')) setStage(sel + 1);
      if (hit('up') || hit('down')) setStage((sel + cols) % STAGE_LIST.length);
      if (!isPractice && (pressed['KeyQ'] || pressed['Tab'])) { if (typeof cycleCpuDiff === 'function') { cycleCpuDiff(1); sfx('select'); } }
      if (hit('back')) { go(SelectScene(isPractice ? 'practice_dummy' : 'vs_com', { p1 })); return; }
      previewWarlok.update(W / 2);

      if (mouse.click) {
        if (mouse.x > 8 && mouse.x < 72 && mouse.y > 4 && mouse.y < 24) { go(SelectScene(isPractice ? 'practice_dummy' : 'vs_com', { p1 })); return; }
        // Panel 2x2 Difficulty Bot (MUDAH / NORMAL / SULIT / MASTER) di P1 VS COM (x:10..144, y:100..142)
        if (!isPractice && mouse.x >= 10 && mouse.x <= 144 && mouse.y >= 111 && mouse.y <= 142 && typeof CPU_DIFF_LIST !== 'undefined') {
          const colD = mouse.x < 77 ? 0 : 1;
          const rowD = mouse.y < 126 ? 0 : 1;
          const idx = rowD * 2 + colD;
          if (typeof setCpuDiff === 'function') { setCpuDiff(CPU_DIFF_LIST[idx]); sfx('select'); }
          return;
        }
        for (let i = 0; i < STAGE_LIST.length; i++) {
          const r = cardRect(i);
          if (mouse.x >= r.x && mouse.x <= r.x + r.w && mouse.y >= r.y && mouse.y <= r.y + r.h) {
            if (sel === i) launch(); else setStage(i);
            return;
          }
        }
        if (mouse.x >= 10 && mouse.x <= 144 && mouse.y >= 72 && mouse.y <= 98) { launch(); return; }
        previewWarlok.click(mouse.x, mouse.y);
      }
      if (hit('ok')) launch();
    },
    draw() {
      const stg = STAGE_LIST[sel];
      const bgZoom = 1.0 + (1 - easeOutCubic(animP(enterT, 0, 24))) * 0.08 + (1 - easeOutCubic(animP(swapT, 0, 14))) * 0.03;
      const bgOpts = { camX: Math.sin(tick * 0.008) * 0.5, zoom: bgZoom };
      drawBG(stg, bgOpts);
      previewWarlok.draw({ panPx: 0, zoom: bgZoom });
      if (typeof drawStageForeground === 'function') drawStageForeground(stg, bgOpts);

      // Header bar — meluncur turun mulus
      const hdP = easeOutCubic(animP(enterT, 0, 15));
      withUIAnim(hdP, 0, -(1 - hdP) * 24, 1, 240, 13, () => {
        RR(vGrad(0, 0, 26, 'rgba(14,22,44,.94)', 'rgba(8,14,30,.86)'), 0, 0, W, 26, 0);
        R(isPractice ? '#d868ff' : '#ffd258', 0, 25, W, 1.4);
        RR('rgba(255,255,255,.16)', 8, 5, 62, 16, 6, 'rgba(255,255,255,.45)', 1);
        TU('◀ BACK', 39, 8.5, 7.4, '#fff', 'center');
        TU(isPractice ? 'PRAKTIK (3/3)  •  PILIH ARENA LATIHAN (12 MAP)' : 'P1 VS COM (3/3)  •  PILIH ARENA MULTIVERSE (12 MAP)', 260, 7.5, 8.2, isPractice ? '#f0a8ff' : '#ffd85a', 'center');
      });

      // Mini-matchup banner kiri atas + tombol MULAI + pemilih Difficulty Bot — meluncur dari kiri
      const lp = easeOutCubic(animP(enterT, 5, 18));
      withUIAnim(lp, -(1 - lp) * 58, 0, 1, 77, 65, () => {
        RR('rgba(12,20,38,.92)', 10, 31, 134, 37, 7, isPractice ? '#d868ff' : '#6ec8ff', 1.2);
        drawPortrait(p1, 16, 34, 20, '#58c8ff');
        TU('1P', 40, 40.5, 5.2, '#78dcff', 'left', null);
        TU('VS', 77, 38.5, 8.2, '#ffe45a', 'center');
        TU(isPractice ? 'DUM' : 'CPU', 114, 40.5, 5.2, '#ff8e8e', 'right', null);
        drawPortrait(opp, 118, 34, 20, '#ff6a6a');
        RR('rgba(6,10,24,.64)', 13, 56, 128, 10, 3);
        const fmtNm = id => {
          const n = (CH[id] && CH[id].name) || id;
          return n.length > 12 ? n.slice(0, 11) + '…' : n;
        };
        TU(fmtNm(p1), 44, 58.3, 4.5, '#eaf6ff', 'center', null);
        TU('•', 77, 58.0, 4.5, '#ffe45a', 'center', null);
        TU(fmtNm(opp), 110, 58.3, 4.5, '#ffe6e6', 'center', null);
        gBtn(10, 72, 134, 24, true, isPractice ? 'MULAI PRAKTIK! ▶' : 'MULAI LAGA! ▶', isPractice ? '🎯' : '⚔', isPractice ? 'purple' : 'red');
        if (!isPractice && typeof CPU_DIFF_LIST !== 'undefined' && typeof getCpuDiff === 'function') {
          const curD = getCpuDiff();
          RR('rgba(8,14,32,.92)', 10, 100, 134, 42, 6, 'rgba(255,212,100,.52)', 1.1);
          TU('KESULITAN BOT', 77, 103.2, 4.4, '#ffe898', 'center', null);
          CPU_DIFF_LIST.forEach((did, i) => {
            const info = getCpuDiffInfo(did);
            const active = did === curD;
            const bx = 14 + (i % 2) * 64;
            const byD = 112 + Math.floor(i / 2) * 14;
            RR(active ? info.col : 'rgba(18,28,54,.92)', bx, byD, 62, 12, 3.5, active ? '#ffffff' : 'rgba(130,175,235,.40)', active ? 1.2 : 0.8);
            TU(info.label, bx + 31, byD + 3.0, 4.4, active ? '#100c14' : '#d6eaff', 'center', null);
          });
        }
      });

      // Panel info arena terpilih di kanan atas — meluncur dari kanan + pop halus saat ganti map!
      const rp = easeOutCubic(animP(enterT, 7, 18));
      const sp = easeOutCubic(animP(swapT, 0, 10));
      withUIAnim(rp, (1 - rp) * 64 + (1 - sp) * 10, 0, 1, 312, 64, () => {
        RR('rgba(10,16,34,.88)', 154, 32, 316, 64, 8, STAGE_ACCENT[stg] || '#ffaa3a', 1.5);
        RR(STAGE_ACCENT[stg] || '#ffaa3a', 162, 38, 86, 13, 4);
        TU(STAGE_REGIONS[stg], 205, 40.5, 6.0, '#140c00', 'center', null);
        const warlokBadges = {
          alun:        'WARLOK JAKARTA: PENONTON + MOTOR + BAKSO + SEPEDA',
          ikn:         'WARLOK IKN: PENGUNJUNG NUSANTARA + SEPEDA SANTAI',
          bromo:       'WARLOK BROMO: WARGA TENGGER & PENDAKI SUNRISE',
          bali:        'WARLOK BALI: WARGA PURA & WISATAWAN SOPAN',
          candi:       'WARLOK BOROBUDUR: WARGA JAWA & WISATAWAN SENJA',
          padepokan:   'NPC PADEPOKAN: SISWA SILAT PSHT & SESEPUH',
          konoha:      'NPC KONOHA: SHINOBI JONIN & KOKI RAMEN ICHIRAKU',
          marvel_war:  'NPC MARVEL: AGEN S.H.I.E.L.D. & PENJAGA LATVERIA',
          skywall:     'NPC SKYWALL: ILMUWAN LAB TOUTO & WARGA KOTA',
          satria_city: 'NPC SATRIA: FANS SATRIA GARUDA & WARGA JAKARTA',
          nebula_m78:  'NPC M78: PETUGAS ULTRA DEFENSE & PENJAGA PLASMA',
          midgard:     'NPC MIDGARD: PANDAI BESI NORDIK & PRAJURIT SPARTA'
        };
        TU(warlokBadges[stg] || 'WARLOK MULTIVERSE', 255, 41, 5.4, '#96f0ff');
        TU(STAGE_NAMES[stg], 162, 55, 9.8, '#ffe868');
        TU(STAGE_DESCS[stg], 162, 70, 6.4, '#eaf4ff');
        TU(isMobileUI() ? 'SENTUH NPC UNTUK MENYAPA  •  TAP KARTU GANTI ARENA' : 'KLIK NPC DI ARENA UNTUK MENYAPA!  •  WASD GANTI ARENA', 162, 82, 5.7, '#9ad4ff');
      });

      // 12 Kartu Pilihan Arena (Grid 6x2 — bergelombang naik satu-per-satu dari kiri ke kanan!)
      const dkP = easeOutCubic(animP(enterT, 8, 16));
      withUIAnim(dkP, 0, (1 - dkP) * 20, 1, 240, 227, () => {
        RR('rgba(8,12,24,.78)', 8, 190, W - 16, 74, 8, 'rgba(255,210,100,.34)', 1);
      });
      const icons = { alun: '🏛', ikn: '🦅', bromo: '🌋', bali: '⛩', candi: '🛕', padepokan: '🥋', konoha: '🍃', marvel_war: '🌀', skywall: '🗼', satria_city: '💎', nebula_m78: '✦', midgard: '❄' };
      STAGE_LIST.forEach((s, i) => {
        const r = cardRect(i), on = i === sel;
        const cp = animP(enterT, 10 + (i % cols) * 2 + Math.floor(i / cols) * 4, 15);
        const cdy = (1 - easeOutBack(cp)) * 18 + (on ? -1.5 : 0);
        withUIAnim(easeOutCubic(cp), 0, cdy, on ? 1.03 : 1, r.x + r.w / 2, r.y + r.h / 2, () => {
          const acc = STAGE_ACCENT[s] || '#ffaa3a';
          RR(on ? vGrad(r.x, r.y, r.h, '#ffc23a', '#d85c0a') : vGrad(r.x, r.y, r.h, 'rgba(18,28,50,.94)', 'rgba(10,16,32,.96)'),
            r.x, r.y, r.w, r.h, 5, on ? '#fff6b8' : 'rgba(255,255,255,.32)', on ? 1.8 : 1);
          RR(acc, r.x + 2.5, r.y + 3, r.w - 5, 10, 3);
          TU(STAGE_REGIONS[s], r.x + r.w / 2, r.y + 5.2, 4.3, '#140c00', 'center', null);
          TU((icons[s] || '★') + ' ' + STAGE_SHORT[s], r.x + r.w / 2, r.y + 17.5, 5.1, on ? '#1a0c00' : '#f2f7ff', 'center', on ? null : 'rgba(0,0,0,.85)');
        });
      });
    }
  };
}

// ================= DUEL KOF ARCADE (SPRITE 2D PIXEL + ARENA 2.5D INDONESIA + WARLOK SOLID ACAK) =================
function FightScene(cfg) {
  const online = cfg.mode === 'online', vsCom = cfg.mode === 'vs', isTour = cfg.mode === 'tournament', isCamp = cfg.mode === 'campaign', isPractice = cfg.mode === 'practice', side = online ? cfg.side : 0;
  const cpuDiff = cfg.diff || (typeof getCpuDiff === 'function' ? getCpuDiff() : 'normal');
  const me = newFighter(cfg.me, side), opp = newFighter(cfg.opp, 1 - side);
  opp.remote = online; me.opp = opp; opp.opp = me;
  const FS = [null, null]; FS[side] = me; FS[1 - side] = opp;
  const stageName = cfg.stage || 'alun';
  let warlok = createArenaWarlok(stageName, [cfg.me, cfg.opp]);
  let phase = 'vs', pt = 0, round = 1, clock = 60, clockT = 0, roundStartMs = 0, fightElapsedMs = 0, lastClockTs = 0;
  let readySentRd = 0, sendSeq = 0, lastOppSeq = 0, oppLastPktAt = 0, lastSentVxSign = 0, finQueued = 0;
  let roundW = -1, oppLeft = false, resultWin = false, confirm = false, ended = false, endSel = 0;
  let pvpPausedBy = -1, pvpPauseRem = [60, 60], pvpPauseMsg = '', pvpPauseMsgT = 0, surrenderBy = -1;
  let oppAddedFriend = !!(online && cfg.oppUid && typeof isFriend === 'function' && isFriend(cfg.oppUid));
  function addOppAsFriend() {
    if (!online || !cfg.oppUid || oppAddedFriend) return;
    if (typeof addFriendLocal === 'function' && addFriendLocal({ uid: cfg.oppUid, name: cfg.oppName || 'PENANTANG', ch: cfg.opp })) {
      oppAddedFriend = true;
      sfx('ok');
    }
  }
  function isPausedUI() { return !!(confirm || (online && pvpPausedBy >= 0)); }
  function triggerPauseToggle() {
    if (!online) { confirm = !confirm; sfx('select'); return; }
    if (pvpPausedBy === side) { Net.send({ t: 'pause_resume' }); return; }
    if (pvpPausedBy === 1 - side) { sfx('hurt'); return; }
    if (phase !== 'fight') return;
    if (pvpPauseRem[side] <= 0) {
      confirm = !confirm;
      pvpPauseMsg = 'JATAH PAUSE 60 DETIKMU SUDAH HABIS!';
      pvpPauseMsgT = 120;
      sfx('hurt');
      return;
    }
    Net.send({ t: 'pause_req' });
  }
  function triggerSurrender() {
    if (!online) return;
    sfx('lose');
    Net.send({ t: 'surrender' });
  }
  let camX3d = 0, camZoom = 1.0, fatalityDone = false, finishWinner = -1, finishX = 240, crowdCool = 0;
  let finData = null;

  // Statistik & Kontrol Khusus Mode PRAKTIK (TRAINING)
  const pStats = {
    lastDmg: 0, lastMove: '-', lastTag: '', comboHits: 0, comboDmg: 0,
    maxCombo: 0, totalDmg: 0, dummyMode: 'stand', idleT: 0, testFin: false, showMenu: true
  };
  function resetPractice(clearStats) {
    projs = []; parts = []; texts = []; ghosts = []; rings = []; cutIn = null; superFreeze = 0;
    resetFighter(FS[0], 148, 1); resetFighter(FS[1], 320, -1);
    FS[0].inUltimate = false; FS[1].inUltimate = false; finQueued = 0;
    me.en = MAX_EN; me.skillCd = [0, 0]; me.sumCd = 0;
    opp.hp = opp.maxhp; opp.lag = opp.maxhp; opp.guard = MAX_GUARD; opp.guardBroken = 0; opp.aiS = null;
    pStats.idleT = 0; pStats.testFin = false;
    phase = 'fight'; pt = 0; fatalityDone = false; finishWinner = -1;
    if (clearStats) {
      pStats.lastDmg = 0; pStats.lastMove = '-'; pStats.lastTag = '';
      pStats.comboHits = 0; pStats.comboDmg = 0; pStats.maxCombo = 0; pStats.totalDmg = 0;
    }
  }

  function crowdReact(kind) {
    if (crowdCool > 0 && kind !== 'ko' && kind !== 'finish') return;
    crowdCool = kind === 'big' || kind === 'combo' ? 45 : 70;
    warlok.react(kind === 'finish' ? 'big' : kind);
  }

  function isFinisherReady() {
    if (fatalityDone || phase === 'fatality' || phase === 'ko' || phase === 'end') return false;
    if (phase === 'finish' && finishWinner === side) return true;
    if (phase !== 'fight') return false;
    if (opp.state === 'ko' || me.state === 'ko' || me.state === 'dizzy') return false;
    const hpRatio = opp.hp / Math.max(1, opp.maxhp);
    // Universal untuk SEMUA 27 karakter (Offline & Online): HP lawan <= 35% (EN >= 75) ATAU Overdrive EN 200 & HP <= 45%!
    return (hpRatio <= 0.35 && me.en >= 75) || (hpRatio <= 0.45 && me.en >= MAX_EN);
  }
  function launchMyFinisher() {
    if (!isFinisherReady()) return false;
    const cost = (phase === 'finish') ? 0 : 75;
    me.en = Math.max(0, me.en - cost);
    finQueued = 0;
    phase = 'finish'; finishWinner = side;
    if (online) Net.send({ t: 'fin', rd: round, w: side });
    onFatality(me, opp);
    return true;
  }
  function onFatality(winner, loser) {
    if (fatalityDone || phase === 'fatality' || phase === 'end') return;
    fatalityDone = true; phase = 'fatality'; pt = 0; finishWinner = winner.side; finishX = loser.x;
    projs = []; remoteProjs = [];
    winner.inUltimate = true; loser.inUltimate = false;
    winner.vx = 0; winner.vy = 0; winner.y = GROUND; winner.face = loser.x >= winner.x ? 1 : -1;
    winner.state = 'super'; winner.st = 0; winner.wins++;
    loser.state = 'dizzy'; loser.st = 0; loser.vx = 0; loser.vy = 0; loser.y = GROUND; loser.hp = 1;
    const finInfo = getFinisherInfo(winner.id);
    if (typeof loadVfxOne === 'function') loadVfxOne('ult_' + winner.id);
    finData = {
      id: winner.id, info: finInfo, wx0: winner.x, lx0: loser.x, flashA: 0,
      slashes: [], beams: [], pillars: [], clones: [], meteors: [], petals: [],
      bolts: [], crystals: [], fists: [], cards: [], orbs: [], stamp: '', stampT: 0
    };
    const uQuote = (typeof ULTIMATE_QUOTES !== 'undefined' && ULTIMATE_QUOTES[winner.id]) || finInfo.name;
    if (typeof triggerCutIn === 'function') triggerCutIn(winner, 'ultimate', finInfo.name, uQuote, finInfo.cols, 46, 36);
    crowdReact('ko');
    announce('Pamungkas!');
    voiceLine(winner.id, 'super');
  }
  me.onFinishHit = opp.onFinishHit = onFatality;

  // 23 ULTIMATE FINISHING BARU 100% ORIGINAL & UNIK PER KARAKTER (BUKAN gabungan skill/summon lama!)
  function updateFinisherCinematic() {
    if (!finData) return;
    const w = FS[finishWinner], l = FS[1 - finishWinner];
    const id = finData.id, dir = l.x >= w.x ? 1 : -1;
    const c0 = finData.info.cols[0] || '#ff4858', c1 = finData.info.cols[1] || '#ffd848', c2 = finData.info.cols[2] || '#48b8ff';
    if (finData.flashA > 0) finData.flashA = Math.max(0, finData.flashA - 0.055);
    if (finData.stampT > 0) finData.stampT--;

    // Update semua elemen visual sinematik Ultimate baru (60 FPS halus!)
    for (const s of finData.slashes) s.life--;
    finData.slashes = finData.slashes.filter(s => s.life > 0);
    for (const b of finData.beams) b.life--;
    finData.beams = finData.beams.filter(b => b.life > 0);
    for (const pl of finData.pillars) { pl.life--; pl.h = Math.min(pl.maxH, pl.h + pl.grow); }
    finData.pillars = finData.pillars.filter(pl => pl.life > 0);
    for (const cl of finData.clones) { cl.x += cl.vx; cl.y += cl.vy; cl.life--; }
    finData.clones = finData.clones.filter(cl => cl.life > 0);
    for (const m of finData.meteors) { m.x += m.vx; m.y += m.vy; m.life--; }
    finData.meteors = finData.meteors.filter(m => m.life > 0);
    for (const p of finData.petals) { p.x += p.vx; p.y += p.vy; p.ang += p.spin; p.life--; }
    finData.petals = finData.petals.filter(p => p.life > 0);
    for (const bt of finData.bolts) bt.life--;
    finData.bolts = finData.bolts.filter(bt => bt.life > 0);
    for (const cr of finData.crystals) { cr.h = Math.min(cr.maxH, cr.h + 10); cr.life--; }
    finData.crystals = finData.crystals.filter(cr => cr.life > 0);
    for (const fi of finData.fists) { fi.life--; fi.sc += 0.06; }
    finData.fists = finData.fists.filter(fi => fi.life > 0);
    for (const cd of finData.cards) { cd.life--; if (cd.flash > 0) cd.flash--; }
    finData.cards = finData.cards.filter(cd => cd.life > 0);

    function hitFx(col, n, sh, vyKick) {
      l.state = 'hurt'; l.flash = 10; l.st = 0;
      if (vyKick) l.vy = vyKick;
      shake = Math.max(shake, sh || 7);
      spark(l.x, l.y - 40, col || c0, n || 14, 3.8);
      hitBurst(l.x, l.y - 40, col || c1, 'big');
    }
    function koBlast(col1, col2, vy, vxMul) {
      l.hp = 0; l.state = 'ko'; l.st = 0; l.koImpactDone = false;
      l.vy = vy || -6.8; l.vx = dir * (vxMul || 4.8); l.flash = 26;
      finData.flashA = 0.90;
      shake = 16; zoomPulse = 0.24; sfx('fatality'); voiceLine(l.id, 'ko');
      spark(l.x, l.y - 40, col1, 32, 5.4); spark(l.x, l.y - 40, col2, 24, 4.6);
      hitBurst(l.x, l.y - 40, col1, 'chaos');
    }

    if (id === 'ayu') {
      // 1. AYU: GARUDA SUPERNOVA BATIK — Domain Batik Parang Emas -> Tebasan Sayap Silang -> Pilar Phoenix Supernova!
      if (pt >= 8 && pt <= 56 && pt % 4 === 0) {
        finData.petals.push({ x: l.x + rnd(-120, 120), y: rnd(24, 180), vx: dir * rnd(1.5, 3.5), vy: rnd(-1.2, 0.8), sz: 7, ang: rnd(0, 6), spin: 0.16, col: pt % 8 === 0 ? '#ffd848' : '#ff3858', life: 36, max: 36 });
      }
      if (pt === 14 || pt === 30 || pt === 46) {
        const side = pt === 30 ? 1 : -1;
        w.x = clamp(l.x + side * 66, STAGE_L + 16, STAGE_R - 16); w.y = GROUND - (pt === 46 ? 48 : 14);
        w.face = l.x >= w.x ? 1 : -1; w.state = pt === 46 ? 'kick2' : 'dash'; w.st = 4; addGhost(w, '#ffd848');
        sfx('fire'); hitFx('#ffd848', 16, 8, pt === 46 ? -5.8 : 0);
        finData.slashes.push({ x0: w.x, y0: w.y - 38, x1: l.x + w.face * 56, y1: l.y - (pt === 30 ? 18 : 66), col: '#ffd848', core: '#ff3858', w: 12, life: 20, max: 20 });
      }
      if (pt === 66) {
        w.state = 'uppercut'; w.st = 5; w.y = GROUND; w.x = clamp(l.x - dir * 34, STAGE_L + 16, STAGE_R - 16); w.face = dir;
        finData.pillars.push({ x: l.x, w: 78, h: 20, maxH: 270, grow: 26, col: '#ff3858', core: '#ffe878', life: 42, max: 42 });
        koBlast('#ff3858', '#ffd848', -7.6, 5.4);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; w.vx = 0; voiceLine('ayu', 'win'); }
    } else if (id === 'raka') {
      // 2. RAKA: GERHANA SERIBU KERIS — Gerhana Matahari Nila -> 10 Garis Pedang Konvergen -> Tebasan Iaido Pembelah Layar!
      if (pt >= 14 && pt <= 50 && pt % 5 === 0) {
        const ang = (pt - 14) * 0.42;
        const r0 = 96;
        finData.slashes.push({
          x0: l.x + Math.cos(ang) * r0, y0: l.y - 42 + Math.sin(ang) * r0 * 0.72,
          x1: l.x - Math.cos(ang) * r0, y1: l.y - 42 - Math.sin(ang) * r0 * 0.72,
          col: '#78e6ff', core: '#ffffff', w: 5.5, life: 16, max: 16
        });
        w.x = clamp(l.x + ((pt & 1) ? -58 : 58), STAGE_L + 14, STAGE_R - 14); w.face = l.x >= w.x ? 1 : -1;
        w.state = 'dash'; addGhost(w, '#9838ff'); sfx('keris'); hitFx('#78e6ff', 10, 5);
      }
      if (pt === 66) {
        w.x = clamp(l.x + dir * 72, STAGE_L + 18, STAGE_R - 18); w.face = -dir; w.state = 'block'; w.st = 0; addGhost(w, '#78e6ff');
        finData.slashes.push({ x0: l.x - 240, y0: l.y - 120, x1: l.x + 240, y1: l.y + 30, col: '#9838ff', core: '#ffffff', w: 22, life: 32, max: 32 });
        koBlast('#9838ff', '#78e6ff', -4.2, 3.2);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('raka', 'win'); }
    } else if (id === 'bayu') {
      // 3. BAYU: PRALAYA TOPAN ES BROMO — Badai Salju Nol Mutlak -> 7 Puncak Kristal Glasier -> Tendangan Pemecah Es!
      if (pt >= 10 && pt <= 64 && pt % 3 === 0) {
        finData.petals.push({ x: l.x - dir * 160 + rnd(-40, 40), y: rnd(20, 220), vx: dir * rnd(5.5, 9.5), vy: rnd(-0.8, 1.4), sz: 5, ang: 0, spin: 0.25, col: '#d8fbff', life: 28, max: 28 });
      }
      if (pt === 16 || pt === 28 || pt === 40 || pt === 50) {
        const dx = (pt - 34) * 2.2;
        finData.crystals.push({ x: l.x + dx, w: 28, h: 12, maxH: 88 + (pt % 30), col: '#38d4ff', core: '#e8fcff', life: 42, max: 42 });
        w.state = 'uppercut'; w.st = 4; sfx('topan'); hitFx('#58dcff', 14, 7, pt === 50 ? -5.0 : 0);
      }
      if (pt === 68) {
        w.x = clamp(l.x - dir * 28, STAGE_L + 16, STAGE_R - 16); w.face = dir; w.state = 'kick2'; w.st = 5; addGhost(w, '#78f0ff');
        finData.crystals = [];
        for (let k = 0; k < 18; k++) finData.petals.push({ x: l.x, y: l.y - 42, vx: rnd(-7, 7), vy: rnd(-7, 2), sz: 7, ang: rnd(0, 6), spin: 0.3, col: k % 2 ? '#ffffff' : '#58dcff', life: 36, max: 36 });
        koBlast('#58dcff', '#ffffff', -7.2, 5.2);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('bayu', 'win'); }
    } else if (id === 'dimas') {
      // 4. DIMAS: BADAI CAKRA BAYANGAN MALAM — 4 Klon Bayangan Zamrud Menerjang Serentak dari 4 Arah -> Hantaman Taring Malam!
      if (pt === 14 || pt === 34) {
        sfx('tele');
        const dirs = [[-1, 0], [1, 0], [-0.8, -0.6], [0.8, -0.6]];
        for (const [dx, dy] of dirs) {
          finData.clones.push({ id: 'dimas', x: l.x + dx * 96, y: l.y + dy * 78, vx: -dx * 6.8, vy: -dy * 5.2, face: dx < 0 ? 1 : -1, state: 'dash', col: '#38e88a', life: 22, max: 22 });
        }
      }
      if (pt === 26 || pt === 46) {
        sfx('whoosh'); hitFx('#38e88a', 18, 8);
        finData.slashes.push({ x0: l.x - 86, y0: l.y - 84, x1: l.x + 86, y1: l.y + 8, col: '#28e882', core: '#e8fff2', w: 9, life: 18, max: 18 });
        finData.slashes.push({ x0: l.x + 86, y0: l.y - 84, x1: l.x - 86, y1: l.y + 8, col: '#28e882', core: '#e8fff2', w: 9, life: 18, max: 18 });
      }
      if (pt === 66) {
        w.x = clamp(l.x - dir * 24, STAGE_L + 16, STAGE_R - 16); w.y = GROUND - 26; w.face = dir; w.state = 'kick2'; w.st = 6; addGhost(w, '#38e88a');
        finData.pillars.push({ x: l.x, w: 68, h: 16, maxH: 250, grow: 28, col: '#18c868', core: '#b8ffe0', life: 36, max: 36 });
        koBlast('#38e88a', '#b8ffe0', -6.2, 4.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.y = GROUND; w.pw = null; voiceLine('dimas', 'win'); }
    } else if (id === 'arga') {
      // 5. ARGA: INFERNO NAGA METEOR — 7 Meteor Langit Vulkanik Menghujani Arena -> Uppercut Erupsi Pilar Api!
      if (pt >= 14 && pt <= 56 && pt % 6 === 0) {
        sfx('fire');
        finData.meteors.push({ x: l.x - dir * 130 + rnd(-26, 26), y: 12, vx: dir * 6.8, vy: 8.2, r: 16 + (pt % 3) * 4, col: '#ff5818', core: '#ffe868', life: 28, max: 28 });
        if (pt >= 26) hitFx('#ff6818', 14, 8);
      }
      if (pt === 68) {
        w.x = clamp(l.x - dir * 26, STAGE_L + 16, STAGE_R - 16); w.face = dir; w.state = 'uppercut'; w.st = 5; w.vy = -6.8; addGhost(w, '#ff6818');
        finData.pillars.push({ x: l.x, w: 90, h: 24, maxH: 270, grow: 28, col: '#ff4810', core: '#ffe868', life: 42, max: 42 });
        koBlast('#ff5818', '#ffe458', -7.8, 5.6);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('arga', 'win'); }
    } else if (id === 'bima') {
      // 6. BIMA: METEOR OTOT BIMA PERKASA — 8 Hantaman Beruntun Super Cepat -> Bantingan Kawah Tektonik!
      if (pt >= 16 && pt <= 52 && pt % 5 === 0) {
        w.x = clamp(l.x - dir * 26, STAGE_L + 18, STAGE_R - 18); w.face = dir;
        w.state = (pt % 10 === 0) ? 'punch3' : 'punch2'; w.st = 4; addGhost(w, '#ff6818');
        sfx('bimaTitan'); hitFx('#ffd238', 12, 7);
        finData.fists.push({ x: l.x + rnd(-24, 24), y: l.y - 42 + rnd(-22, 16), sc: 0.7, col: pt % 10 === 0 ? '#ff4818' : '#ffd238', life: 14, max: 14 });
      }
      if (pt === 68) {
        w.state = 'uppercut'; w.st = 4; addGhost(w, '#ff3818'); sfx('bimaBesi');
        finData.pillars.push({ x: l.x, w: 96, h: 20, maxH: 250, grow: 28, col: '#ff4818', core: '#ffd848', life: 40, max: 40 });
        koBlast('#ff4818', '#ffd238', -7.8, 6.0);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('bima', 'win'); }
    } else if (id === 'pakbos') {
      // 7. PAK BOS: VONIS EMAS SULTAN NUSANTARA — Hujan Kertas Emas -> Pilar Palu Keadilan Raksasa + Stempel "VONIS FINAL!"
      if (pt >= 10 && pt <= 64 && pt % 3 === 0) {
        finData.petals.push({ x: l.x + rnd(-110, 110), y: 12, vx: rnd(-1.2, 1.2), vy: rnd(3.2, 5.2), sz: 8, ang: rnd(0, 6), spin: 0.14, col: pt % 6 === 0 ? '#38e878' : '#ffd848', life: 48, max: 48 });
      }
      if (pt === 24 || pt === 44) {
        w.state = 'punch3'; w.st = 4; sfx('pakbosDana'); hitFx('#ffd848', 14, 7);
        finData.beams.push({ x: l.x + (pt === 24 ? -36 : 36), y: 0, w: 32, h: GROUND, dir: 0, vert: true, col: '#ffd848', core: '#ffffff', life: 22, max: 22 });
      }
      if (pt === 66) {
        w.state = 'uppercut'; w.st = 4; sfx('pakbosPalu');
        finData.pillars.push({ x: l.x, w: 86, h: 26, maxH: 270, grow: 30, col: '#ffd848', core: '#ffffff', life: 42, max: 42 });
        finData.stamp = '⚖ VONIS FINAL: K.O.! ⚖'; finData.stampT = 56;
        koBlast('#ffd848', '#38e878', -5.4, 4.4);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('pakbos', 'win'); }
    } else if (id === 'reza') {
      // 8. REZA: BADAI SANDAL SERIBU NEON — Arena Grid Synthwave -> 6 Dash Zig-Zag Kilat Neon -> Dropkick Prisma!
      if (pt >= 14 && pt <= 54 && pt % 7 === 0) {
        const side = ((pt / 7) | 0) % 2 === 0 ? -1 : 1;
        const oldX = w.x, oldY = w.y - 36;
        w.x = clamp(l.x + side * 78, STAGE_L + 16, STAGE_R - 16); w.y = GROUND - (pt % 14 === 0 ? 34 : 0);
        w.face = l.x >= w.x ? 1 : -1; w.state = 'dash'; addGhost(w, side > 0 ? '#48c8ff' : '#c058ff');
        finData.slashes.push({ x0: oldX, y0: oldY, x1: w.x, y1: w.y - 36, col: side > 0 ? '#48c8ff' : '#ff48d8', core: '#ffffff', w: 9, life: 22, max: 22 });
        sfx('rezaTongkrong'); hitFx('#c058ff', 14, 7);
      }
      if (pt === 68) {
        w.x = clamp(l.x - dir * 26, STAGE_L + 16, STAGE_R - 16); w.y = GROUND - 16; w.face = dir; w.state = 'kick2'; w.st = 5; addGhost(w, '#ffe048');
        finData.beams.push({ x: w.x, y: l.y - 42, w: 320, h: 42, dir, vert: false, col: '#c058ff', core: '#48f0ff', life: 32, max: 32 });
        koBlast('#48c8ff', '#c058ff', -6.8, 5.6);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.y = GROUND; w.pw = null; voiceLine('reza', 'win'); }
    } else if (id === 'fajar') {
      // 9. FAJAR: EKSTRAKSI ESPRESSO SUPERNOVA — Kafe Slow-Mo Bokeh Emas -> Gelombang Aroma Karamel -> Geyser Uap Supernova!
      if (pt >= 10 && pt <= 60 && pt % 3 === 0) {
        finData.petals.push({ x: l.x + rnd(-100, 100), y: GROUND - rnd(6, 120), vx: rnd(-0.8, 0.8), vy: rnd(-2.6, -1.0), sz: 9, ang: 0, spin: 0.08, col: pt % 6 === 0 ? '#ffe6b8' : '#d88a38', life: 38, max: 38 });
      }
      if (pt === 26 || pt === 46) {
        w.state = 'taunt'; w.st = 6; sfx('fajarSantuy'); hitFx('#ffe6b8', 14, 6);
        finData.slashes.push({ x0: l.x - 80, y0: l.y - 24, x1: l.x + 80, y1: l.y - 54, col: '#d88a38', core: '#fff4dc', w: 10, life: 20, max: 20 });
      }
      if (pt === 66) {
        w.state = 'uppercut'; w.st = 4; sfx('fajarKopi');
        finData.pillars.push({ x: l.x, w: 94, h: 24, maxH: 270, grow: 26, col: '#c87828', core: '#fff2d2', life: 44, max: 44 });
        koBlast('#d88a38', '#ffe6b8', -6.4, 4.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('fajar', 'win'); }
    } else if (id === 'rebirth') {
      // 10. REBIRTH: FORMULA VOLTECH FINISH — Kunci Grafik Parabola Rumus Fisika 3D -> Meluncur di Rel Merah-Biru -> Rider Kick!
      if (pt === 12) { sfx('rebirthBottle'); finData.stamp = 'E=mc²  •  F=ma  •  BEST MATCH!'; finData.stampT = 54; }
      if (pt === 24) {
        w.state = 'jump'; w.y = GROUND - 88; w.x = clamp(l.x - dir * 116, STAGE_L + 16, STAGE_R - 16); w.face = dir; addGhost(w, '#ff2442');
        sfx('rebirthDrill');
      }
      if (pt >= 28 && pt <= 64) {
        const prog = (pt - 28) / 36;
        w.x = lerp(clamp(l.x - dir * 116, STAGE_L + 16, STAGE_R - 16), clamp(l.x - dir * 16, STAGE_L + 16, STAGE_R - 16), prog);
        w.y = GROUND - 88 * (1 - prog * prog) - Math.sin(prog * Math.PI) * 18;
        w.state = 'kick2'; w.st = 6;
        if (pt % 3 === 0) addGhost(w, pt % 6 === 0 ? '#ff2442' : '#1888ff');
      }
      if (pt === 66) {
        w.y = GROUND; sfx('rebirthDrill');
        finData.beams.push({ x: w.x, y: l.y - 42, w: 300, h: 48, dir, vert: false, col: '#ff2442', core: '#48d8ff', life: 34, max: 34 });
        koBlast('#ff2442', '#1888ff', -7.2, 6.0);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.y = GROUND; w.pw = null; voiceLine('rebirth', 'win'); }
    } else if (id === 'decade') {
      // 11. DECADE: FINAL ATTACK RIDE: DECADE — 10 Kartu Dimensi Hologram Sejajar -> Melesat Menembus 10 Kartu -> Dimension Kick!
      if (pt === 10) {
        sfx('decadeWall');
        w.x = clamp(l.x - dir * 145, STAGE_L + 12, STAGE_R - 12); w.face = dir;
        for (let i = 0; i < 10; i++) {
          const f = i / 9;
          finData.cards.push({ x: lerp(w.x + dir * 20, l.x - dir * 10, f), y: GROUND - 56, h: 52 + f * 26, w: 12 + f * 8, col: '#ff2890', flash: 0, life: 74, max: 74 });
        }
      }
      if (pt >= 22 && pt <= 62) {
        const prog = (pt - 22) / 40;
        const x0 = clamp(l.x - dir * 145, STAGE_L + 12, STAGE_R - 12);
        w.x = lerp(x0, clamp(l.x - dir * 14, STAGE_L + 14, STAGE_R - 14), prog);
        w.y = GROUND - 38; w.state = 'kick2'; w.st = 6;
        if (pt % 3 === 0) addGhost(w, '#ff2890');
        const idx = Math.min(9, Math.floor(prog * 10));
        if (finData.cards[idx] && finData.cards[idx].flash === 0) { finData.cards[idx].flash = 16; sfx('decadeSlash'); }
      }
      if (pt === 66) {
        w.y = GROUND;
        finData.slashes.push({ x0: l.x - 160, y0: l.y - 96, x1: l.x + 160, y1: l.y + 12, col: '#ff2890', core: '#38ff88', w: 18, life: 30, max: 30 });
        koBlast('#ff2890', '#38ff88', -7.0, 5.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.y = GROUND; w.pw = null; voiceLine('decade', 'win'); }
    } else if (id === 'bimax') {
      // 12. BIMA-X: GARUDA INFERNO CRUSHER — Sayap Surya Merah Membara -> Spiral Bor Api Surya Membelah Arena!
      if (pt === 14 || pt === 34) {
        w.state = 'uppercut'; w.st = 5; sfx('bimaxBlast'); hitFx('#ff4818', 16, 8);
        finData.slashes.push({ x0: w.x, y0: w.y - 44, x1: l.x + dir * 70, y1: l.y - (pt === 14 ? 86 : 12), col: '#ff2418', core: '#ffe858', w: 15, life: 22, max: 22 });
      }
      if (pt >= 46 && pt <= 66) {
        w.x = lerp(w.x, clamp(l.x - dir * 20, STAGE_L + 16, STAGE_R - 16), 0.28);
        w.state = 'dash'; addGhost(w, '#ff4818');
      }
      if (pt === 66) {
        w.state = 'punch3'; w.st = 5; sfx('bimaxSlash');
        finData.beams.push({ x: w.x, y: l.y - 44, w: 340, h: 56, dir, vert: false, col: '#ff2418', core: '#ffe858', life: 36, max: 36 });
        koBlast('#ff2418', '#ffe458', -7.4, 6.0);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('bimax', 'win'); }
    } else if (id === 'torga') {
      // 13. TORGA: HARIMAU ROARING THUNDER — 6 Sobekan Cakar Petir Diagonal -> Jaring Halilintar Emas Raksasa!
      if (pt === 16 || pt === 32 || pt === 48) {
        const sgn = pt === 32 ? -1 : 1;
        w.x = clamp(l.x + sgn * 64, STAGE_L + 14, STAGE_R - 14); w.face = l.x >= w.x ? 1 : -1;
        w.state = 'punch3'; w.st = 5; addGhost(w, '#ffd428'); sfx('torgaClaw'); hitFx('#ffd428', 16, 8);
        for (let k = -1; k <= 1; k++) {
          finData.slashes.push({ x0: l.x - sgn * 72, y0: l.y - 84 + k * 16, x1: l.x + sgn * 72, y1: l.y - 12 + k * 16, col: '#ffd428', core: '#ffffff', w: 6, life: 20, max: 20 });
        }
      }
      if (pt === 66) {
        w.state = 'uppercut'; w.st = 4; sfx('torgaStrike');
        for (let b = -2; b <= 2; b++) finData.bolts.push({ x0: l.x + b * 24, y0: 0, x1: l.x + b * 8, y1: GROUND, col: '#ffd428', core: '#ffffff', life: 30, max: 30 });
        koBlast('#ffd428', '#ff8418', -7.0, 5.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('torga', 'win'); }
    } else if (id === 'naruto6') {
      // 14. NARUTO SIX PATHS: ULTRA RASENSHURIKEN — 6 Bola Kebenaran Mengorbit & Menyatu Menjadi Bintang Supernova Emas!
      if (pt === 10) {
        sfx('naruto6Gudoudama');
        for (let i = 0; i < 6; i++) finData.orbs.push({ ang: i * Math.PI / 3, rad: 46, tx: w.x, ty: w.y - 54 });
      }
      if (pt >= 12 && pt <= 64) {
        for (const o of finData.orbs) { o.ang += 0.22; o.rad = pt > 42 ? Math.max(4, o.rad * 0.88) : 46; o.tx = pt > 42 ? lerp(o.tx, l.x, 0.16) : w.x; o.ty = pt > 42 ? lerp(o.ty, l.y - 48, 0.16) : w.y - 58; }
      }
      if (pt === 36) { w.state = 'uppercut'; w.st = 5; sfx('naruto6Rasenshuriken'); hitFx('#ffd838', 16, 8); }
      if (pt === 66) {
        finData.orbs = [];
        finData.pillars.push({ x: l.x, w: 112, h: 28, maxH: 270, grow: 30, col: '#ff8818', core: '#fff8c8', life: 44, max: 44 });
        koBlast('#ffd838', '#ff6418', -7.4, 6.0);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('naruto6', 'win'); }
    } else if (id === 'baryon') {
      // 15. NARUTO BARYON: NUCLEAR OVERDRIVE — 9 Hantaman Kilat Baryon dari Segala Arah -> Tinju Fusi Nuklir Merah!
      if (pt >= 12 && pt <= 56 && pt % 5 === 0) {
        const a = (pt * 1.1);
        const nx = clamp(l.x + Math.cos(a) * 54, STAGE_L + 14, STAGE_R - 14);
        const ny = GROUND - Math.abs(Math.sin(a)) * 42;
        finData.slashes.push({ x0: w.x, y0: w.y - 36, x1: nx, y1: ny - 36, col: '#ff2818', core: '#ffe868', w: 10, life: 16, max: 16 });
        w.x = nx; w.y = ny; w.face = l.x >= w.x ? 1 : -1; w.state = 'punch3'; w.st = 4; addGhost(w, '#ff3418');
        sfx('baryonRush'); hitFx('#ff3418', 12, 7);
      }
      if (pt === 66) {
        w.x = clamp(l.x - dir * 22, STAGE_L + 16, STAGE_R - 16); w.y = GROUND; w.face = dir; w.state = 'punch3'; w.st = 5;
        sfx('baryonRasengan');
        finData.pillars.push({ x: l.x, w: 120, h: 30, maxH: 270, grow: 32, col: '#ff1818', core: '#fff4a8', life: 42, max: 42 });
        koBlast('#ff2018', '#ffe458', -7.8, 6.4);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.y = GROUND; w.pw = null; voiceLine('baryon', 'win'); }
    } else if (id === 'sasuke') {
      // 16. SASUKE MUSAFIR: INDRA'S ARROW CATACLYSM — Gravitasi Chibaku Tensei -> Teleport Amenotejikara -> Tombak Petir Langit Ungu!
      if (pt >= 14 && pt <= 54) {
        l.y = lerp(l.y, GROUND - 78, 0.14); l.state = 'hurt';
        if (pt % 6 === 0) { spark(l.x + rnd(-24, 24), l.y - 36, '#9842ff', 8, 2.8); }
      }
      if (pt === 24) { sfx('sasukeChidori'); w.x = clamp(l.x + dir * 72, STAGE_L + 16, STAGE_R - 16); w.face = -dir; addGhost(w, '#9842ff'); }
      if (pt === 44) { sfx('sasukeKagutsuchi'); w.x = clamp(l.x - dir * 72, STAGE_L + 16, STAGE_R - 16); w.face = dir; addGhost(w, '#48e8ff'); }
      if (pt === 64) {
        w.state = 'uppercut'; w.st = 5; sfx('sasukeChidori');
        finData.pillars.push({ x: l.x, w: 84, h: 28, maxH: 270, grow: 34, col: '#8c38ff', core: '#b8f8ff', life: 44, max: 44 });
        for (let b = -1; b <= 1; b++) finData.bolts.push({ x0: l.x + b * 22, y0: 0, x1: l.x, y1: GROUND, col: '#9842ff', core: '#ffffff', life: 34, max: 34 });
        koBlast('#9842ff', '#48e8ff', -5.4, 5.2);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('sasuke', 'win'); }
    } else if (id === 'itachi') {
      // 17. ITACHI: TSUKUYOMI TOTSUKA SEAL — Dunia Ilusi Bulan Darah + Gagak Hitam -> 12 Pedang Ilusi Merah -> Pecah Kaca Mangekyo!
      if (pt >= 8 && pt <= 64 && pt % 4 === 0) {
        finData.petals.push({ x: l.x + rnd(-160, 160), y: rnd(22, 160), vx: dir * rnd(2.2, 4.4), vy: rnd(-0.8, 0.8), sz: 8, ang: 0, spin: 0.12, col: '#12060c', life: 40, max: 40 });
      }
      if (pt >= 18 && pt <= 54 && pt % 6 === 0) {
        sfx('itachiTsukuyomi'); hitFx('#ff1828', 12, 6);
        const sx = l.x + rnd(-54, 54);
        finData.slashes.push({ x0: sx, y0: 14, x1: l.x + rnd(-16, 16), y1: GROUND, col: '#ff1828', core: '#ffd8d8', w: 7, life: 22, max: 22 });
      }
      if (pt === 66) {
        w.state = 'block'; w.st = 0; sfx('itachiAmaterasu');
        finData.pillars.push({ x: l.x, w: 96, h: 24, maxH: 270, grow: 30, col: '#d81020', core: '#ff9848', life: 42, max: 42 });
        koBlast('#ff1828', '#ff7818', -5.8, 4.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('itachi', 'win'); }
    } else if (id === 'amba_psht') {
      // 18. AMBA PSHT: JURUS SAKRAL TERATE AGUNG — Hujan Kelopak Teratai Putih-Emas -> Gelombang Tenaga Dalam Dua Telapak Suci!
      if (pt >= 10 && pt <= 62 && pt % 3 === 0) {
        finData.petals.push({ x: l.x + rnd(-140, 140), y: GROUND - rnd(10, 180), vx: dir * rnd(1.0, 2.8), vy: rnd(-1.4, -0.4), sz: 7, ang: rnd(0, 6), spin: 0.14, col: pt % 6 === 0 ? '#ffffff' : '#ffd858', life: 44, max: 44 });
      }
      if (pt === 22 || pt === 42) {
        w.x = clamp(l.x - dir * (pt === 22 ? 64 : 36), STAGE_L + 16, STAGE_R - 16); w.face = dir;
        w.state = pt === 22 ? 'punch2' : 'kick2'; w.st = 4; addGhost(w, '#fff2cc');
        sfx('ambaMori'); hitFx('#ffd858', 16, 8);
      }
      if (pt === 64) {
        w.state = 'punch3'; w.st = 5; sfx('ambaTenaga');
        finData.beams.push({ x: w.x, y: l.y - 42, w: 350, h: 64, dir, vert: false, col: '#ffd238', core: '#ffffff', life: 38, max: 38 });
        koBlast('#fff2cc', '#ffd238', -7.2, 6.0);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('amba_psht', 'win'); }
    } else if (id === 'amba_jas') {
      // 19. AMBA BERJAS: SIMFONI MAWAR MERAH ELEGAN — Sorot Panggung Ballroom + Hujan Mawar Merah -> Tebasan Elegan Balik Badan!
      if (pt >= 8 && pt <= 66 && pt % 2 === 0) {
        finData.petals.push({ x: l.x + rnd(-150, 150), y: 12, vx: rnd(-1.4, 1.4), vy: rnd(2.2, 4.2), sz: 7, ang: rnd(0, 6), spin: 0.18, col: pt % 4 === 0 ? '#ff1e42' : '#ffd858', life: 52, max: 52 });
      }
      if (pt === 26 || pt === 46) {
        const sgn = pt === 26 ? -1 : 1;
        w.x = clamp(l.x + sgn * 62, STAGE_L + 16, STAGE_R - 16); w.face = l.x >= w.x ? 1 : -1;
        w.state = 'dash'; addGhost(w, '#ff1e42'); sfx('ambaMawar'); hitFx('#ff1e42', 14, 7);
        finData.slashes.push({ x0: w.x, y0: w.y - 36, x1: l.x + w.face * 64, y1: l.y - 48, col: '#ff1e42', core: '#ffd858', w: 10, life: 22, max: 22 });
      }
      if (pt === 66) {
        w.x = clamp(l.x + dir * 68, STAGE_L + 16, STAGE_R - 16); w.face = dir; w.state = 'win'; w.st = 0; sfx('ambaDasi');
        finData.pillars.push({ x: l.x, w: 92, h: 22, maxH: 265, grow: 28, col: '#ff1e42', core: '#ffe898', life: 42, max: 42 });
        koBlast('#ff1e42', '#ffd858', -6.8, 5.4);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('amba_jas', 'win'); }
    } else if (id === 'kratos_old') {
      // 20. KRATOS TUA: RAGNAROK LEVIATHAN CATACLYSM — Badai Fimbulwinter -> 3 Tebasan Kapak Es Raksasa -> Belahan Glasier!
      if (pt === 18 || pt === 36 || pt === 52) {
        w.x = clamp(l.x - dir * 38, STAGE_L + 16, STAGE_R - 16); w.face = dir;
        w.state = pt === 36 ? 'uppercut' : 'punch3'; w.st = 5; addGhost(w, '#38e4ff');
        sfx('kratosLeviathan'); hitFx('#38e4ff', 16, 8, pt === 52 ? -4.8 : 0);
        finData.slashes.push({ x0: l.x - dir * 64, y0: l.y - 94, x1: l.x + dir * 64, y1: l.y - 8, col: '#38e4ff', core: '#ffffff', w: 13, life: 22, max: 22 });
      }
      if (pt === 66) {
        w.state = 'punch3'; w.st = 4; sfx('kratosSpartanOld');
        finData.pillars.push({ x: l.x, w: 104, h: 24, maxH: 270, grow: 30, col: '#28c8ff', core: '#e8fcff', life: 44, max: 44 });
        for (let c = -2; c <= 2; c++) finData.crystals.push({ x: l.x + c * 28, w: 26, h: 12, maxH: 96 - Math.abs(c) * 14, col: '#38e4ff', core: '#ffffff', life: 42, max: 42 });
        koBlast('#38e4ff', '#ff5818', -7.2, 5.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('kratos_old', 'win'); }
    } else if (id === 'kratos_yng') {
      // 21. KRATOS MUDA: WRATH OF OLYMPUS OBLITERATION — Cambukan Rantai Api Sparta -> Pilar Energi Dewa Olympus Membelah Langit!
      if (pt === 16 || pt === 30 || pt === 44) {
        w.x = clamp(l.x - dir * 48, STAGE_L + 16, STAGE_R - 16); w.face = dir;
        w.state = pt === 30 ? 'kick2' : 'punch3'; w.st = 5; addGhost(w, '#ff3418');
        sfx('kratosBlades'); hitFx('#ff3418', 18, 9, -3.2);
        finData.slashes.push({ x0: w.x, y0: w.y - 44, x1: l.x + dir * 58, y1: l.y - (pt % 2 === 0 ? 78 : 16), col: '#ff3418', core: '#ffe868', w: 12, life: 20, max: 20 });
      }
      if (pt === 66) {
        w.state = 'uppercut'; w.st = 4; sfx('kratosOlympus');
        finData.pillars.push({ x: l.x, w: 108, h: 28, maxH: 270, grow: 34, col: '#38b8ff', core: '#ffe878', life: 46, max: 46 });
        for (let b = -1; b <= 1; b++) finData.bolts.push({ x0: l.x + b * 24, y0: 0, x1: l.x, y1: GROUND, col: '#38b8ff', core: '#ffffff', life: 34, max: 34 });
        koBlast('#ff3418', '#38b8ff', -7.6, 6.2);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('kratos_yng', 'win'); }
    } else if (id === 'uzero') {
      // 22. ULTRAMAN ZERO: ULTIMATE ZERO SHINING STREAM — Cahaya Bintang Shining M78 -> Tebasan Silang Plasma -> Meriam Sinar Pelangi!
      if (pt === 16 || pt === 34) {
        const sgn = pt === 16 ? -1 : 1;
        w.x = clamp(l.x + sgn * 72, STAGE_L + 16, STAGE_R - 16); w.face = l.x >= w.x ? 1 : -1;
        w.state = 'dash'; addGhost(w, '#38c8ff'); sfx('uzeroSlugger'); hitFx('#78f0ff', 16, 8);
        finData.slashes.push({ x0: w.x, y0: w.y - 54, x1: l.x + w.face * 74, y1: l.y - 24, col: '#38c8ff', core: '#ffffff', w: 12, life: 20, max: 20 });
      }
      if (pt === 60) {
        w.x = clamp(l.x - dir * 96, STAGE_L + 12, STAGE_R - 12); w.face = dir; w.state = 'super'; w.st = 6;
        sfx('uzeroWide');
        finData.beams.push({ x: w.x + dir * 16, y: l.y - 44, w: 420, h: 72, dir, vert: false, col: '#2898ff', core: '#ffffff', life: 42, max: 42 });
        koBlast('#38c8ff', '#ff2438', -7.2, 6.2);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('uzero', 'win'); }
    } else if (id === 'mas_rusdi') {
      // 24. MAS RUSDI: BARBERSHOP NGAWI: CUKUR RAPIH TOTAL — Tebasan Gunting & Clipper Ngawi -> Ledakan Gelas Segar Kolam!
      if (pt === 16 || pt === 30 || pt === 46) {
        w.x = clamp(l.x - dir * 48, STAGE_L + 16, STAGE_R - 16); w.face = dir;
        w.state = pt === 30 ? 'kick2' : 'punch3'; w.st = 5; addGhost(w, '#ffd438');
        sfx('rusdiCukur'); hitFx('#ffd438', 16, 8, -3.0);
        finData.slashes.push({ x0: l.x - dir * 64, y0: l.y - 84, x1: l.x + dir * 64, y1: l.y - 12, col: pt === 30 ? '#ff3448' : '#ffd438', core: '#ffffff', w: 12, life: 20, max: 20 });
      }
      if (pt === 64) {
        w.state = 'uppercut'; w.st = 4; sfx('rusdiGelas');
        finData.pillars.push({ x: l.x, w: 102, h: 24, maxH: 266, grow: 30, col: '#38a8ff', core: '#ffe878', life: 44, max: 44 });
        finData.bolts.push({ x0: l.x - 24, y0: 0, x1: l.x, y1: GROUND, col: '#ffd438', core: '#ffffff', life: 32, max: 32 });
        koBlast('#ffd438', '#38a8ff', -7.2, 5.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('mas_rusdi', 'win'); }
    } else if (id === 'si_imut') {
      // 25. SI IMUT: BUKU HITAM NGAWI: PUTUSAN KUNCIR — Serangan Kilat Kuncir Dua -> Pilar Segel Buku Hitam Keramat!
      if (pt === 16 || pt === 32 || pt === 48) {
        const sgn = pt === 32 ? 1 : -1;
        w.x = clamp(l.x + sgn * 64, STAGE_L + 16, STAGE_R - 16); w.face = l.x >= w.x ? 1 : -1;
        w.state = pt === 32 ? 'uppercut' : 'dash'; addGhost(w, '#ff48a8');
        sfx('imutKuncir'); hitFx('#ff58c0', 16, 8, -3.2);
        finData.slashes.push({ x0: w.x, y0: w.y - 54, x1: l.x + w.face * 68, y1: l.y - 20, col: pt === 32 ? '#38e878' : '#ff48a8', core: '#ffffff', w: 11, life: 20, max: 20 });
      }
      if (pt === 66) {
        w.state = 'super'; w.st = 5; sfx('imutBuku');
        finData.pillars.push({ x: l.x, w: 104, h: 26, maxH: 268, grow: 32, col: '#7428ff', core: '#ff88d8', life: 46, max: 46 });
        for (let b = -1; b <= 1; b += 2) {
          finData.bolts.push({ x0: l.x + b * 26, y0: 0, x1: l.x, y1: GROUND, col: '#ff48a8', core: '#38e878', life: 34, max: 34 });
        }
        koBlast('#ff48a8', '#38e878', -7.2, 5.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('si_imut', 'win'); }
    } else if (id === 'king_nasir') {
      // 26. KING NASIR: MAHAKARYA FLEX: LAST MAN STANDING — Combo Tinju Phonk Ganda -> Pilar Juara & Ledakan Double Bicep!
      if (pt === 16 || pt === 30 || pt === 46) {
        w.x = clamp(l.x - dir * 48, STAGE_L + 16, STAGE_R - 16); w.face = dir;
        w.state = pt === 30 ? 'uppercut' : 'punch3'; w.st = 5; addGhost(w, '#ffd438');
        sfx('nasirFlex'); hitFx('#ffd438', 18, 9, -3.4);
        finData.slashes.push({ x0: l.x - dir * 64, y0: l.y - 86, x1: l.x + dir * 64, y1: l.y - 12, col: pt === 30 ? '#ff2828' : '#ffd438', core: '#ffffff', w: 13, life: 20, max: 20 });
      }
      if (pt === 66) {
        w.state = 'super'; w.st = 5; sfx('nasirRush');
        finData.pillars.push({ x: l.x, w: 108, h: 26, maxH: 270, grow: 32, col: '#ffd438', core: '#ff4828', life: 46, max: 46 });
        for (let b = -1; b <= 1; b += 2) {
          finData.bolts.push({ x0: l.x + b * 24, y0: 0, x1: l.x, y1: GROUND, col: '#ff2828', core: '#ffd438', life: 34, max: 34 });
        }
        koBlast('#ffd438', '#ff2828', -7.6, 6.0);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('king_nasir', 'win'); }
    } else if (id === 'mas_gatot') {
      // 27. MAS GATOT: SHOWTIME VIP: ROYAL GLAMOUR FINALE — Sorot Blitz Kamera & Hujan Mawar Putih -> Pilar Mahkota Ungu-Emas!
      if (pt >= 8 && pt <= 66 && pt % 2 === 0) {
        finData.petals.push({ x: l.x + rnd(-150, 150), y: 12, vx: rnd(-1.4, 1.4), vy: rnd(2.2, 4.2), sz: 7, ang: rnd(0, 6), spin: 0.18, col: pt % 4 === 0 ? '#ffffff' : '#c858ff', life: 52, max: 52 });
      }
      if (pt === 22 || pt === 42) {
        const sgn = pt === 22 ? -1 : 1;
        w.x = clamp(l.x + sgn * 64, STAGE_L + 16, STAGE_R - 16); w.face = l.x >= w.x ? 1 : -1;
        w.state = 'dash'; addGhost(w, '#b838ff'); sfx('gatotKacamata'); hitFx('#ffe458', 15, 8);
        finData.slashes.push({ x0: w.x, y0: w.y - 42, x1: l.x + w.face * 68, y1: l.y - 36, col: '#b838ff', core: '#ffe458', w: 11, life: 22, max: 22 });
      }
      if (pt === 66) {
        w.x = clamp(l.x + dir * 68, STAGE_L + 16, STAGE_R - 16); w.face = dir; w.state = 'win'; w.st = 0; sfx('gatotBeludru');
        finData.pillars.push({ x: l.x, w: 102, h: 24, maxH: 268, grow: 30, col: '#b838ff', core: '#ffe878', life: 44, max: 44 });
        koBlast('#b838ff', '#ffe458', -7.2, 5.8);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('mas_gatot', 'win'); }
    } else {
      // 23. PAK JAWARA: MURKA PETIR GEMPA NUSANTARA — Hentakan Pembelah Tanah Magma -> 5 Pilar Halilintar Langit Serentak!
      if (pt === 18 || pt === 36) {
        w.state = 'uppercut'; w.st = 5; sfx('quake'); hitFx('#ff9828', 18, 10, -4.6);
        finData.pillars.push({ x: l.x + (pt === 18 ? -38 : 38), w: 48, h: 18, maxH: 180, grow: 24, col: '#ff6418', core: '#ffe868', life: 36, max: 36 });
      }
      if (pt === 64) {
        w.state = 'super'; w.st = 6; sfx('bolt');
        for (let b = -2; b <= 2; b++) {
          finData.bolts.push({ x0: l.x + b * 28, y0: 0, x1: l.x + b * 12, y1: GROUND, col: '#ffd228', core: '#ffffff', life: 38, max: 38 });
        }
        finData.pillars.push({ x: l.x, w: 98, h: 28, maxH: 270, grow: 32, col: '#ffd228', core: '#ffffff', life: 42, max: 42 });
        koBlast('#ffe83a', '#ff5818', -6.8, 5.2);
      }
      if (pt === 104) { w.state = 'win'; w.st = 0; w.pw = null; voiceLine('jawara', 'win'); }
    }
  }

  // Renderer Visual Khusus 23 ULTIMATE FINISHING Baru (60 FPS Sinematik Penuh — Tanpa Gabungan Skill/Summon Lama!)
  function drawUltimateStageFX() {
    if (!finData || phase !== 'fatality') return;
    const id = finData.id, l = FS[1 - finishWinner], w = FS[finishWinner];
    // 1. Latar Domain Khusus Tiap Karakter
    if (id === 'itachi') {
      // Bulan Darah Tsukuyomi Raksasa di langit!
      G.save();
      G.fillStyle = 'rgba(210,16,32,0.85)';
      G.beginPath(); G.arc(l.x, 76, 46, 0, Math.PI * 2); G.fill();
      G.fillStyle = 'rgba(255,96,96,0.45)';
      G.beginPath(); G.arc(l.x, 76, 56, 0, Math.PI * 2); G.fill();
      G.restore();
    } else if (id === 'raka') {
      // Gerhana Matahari Nila Gelap
      G.save();
      G.fillStyle = 'rgba(130,196,255,0.42)';
      G.beginPath(); G.arc(l.x, 70, 38, 0, Math.PI * 2); G.fill();
      G.fillStyle = '#080616';
      G.beginPath(); G.arc(l.x, 70, 30, 0, Math.PI * 2); G.fill();
      G.restore();
    } else if (id === 'rebirth' && pt >= 12 && pt <= 74) {
      // Grafik Parabola & Sinus Rumus Fisika 3D
      G.save(); G.globalCompositeOperation = 'lighter';
      G.strokeStyle = 'rgba(64,216,255,0.48)'; G.lineWidth = 1.4;
      for (let gx = STAGE_L; gx <= STAGE_R; gx += 36) { G.beginPath(); G.moveTo(gx, 24); G.lineTo(gx, GROUND); G.stroke(); }
      for (let gy = 40; gy <= GROUND; gy += 36) { G.beginPath(); G.moveTo(STAGE_L, gy); G.lineTo(STAGE_R, gy); G.stroke(); }
      for (let c = 0; c < 2; c++) {
        G.strokeStyle = c === 0 ? '#ff2442' : '#28c8ff'; G.lineWidth = 3.2;
        G.beginPath();
        for (let px = STAGE_L; px <= STAGE_R; px += 8) {
          const py = GROUND - 56 + Math.sin(px * 0.045 - tick * 0.25 + c * Math.PI) * 42;
          if (px === STAGE_L) G.moveTo(px, py); else G.lineTo(px, py);
        }
        G.stroke();
      }
      G.restore();
    } else if (id === 'reza' && pt >= 10 && pt <= 76) {
      // Grid Synthwave Neon Retro!
      G.save(); G.globalCompositeOperation = 'lighter';
      G.strokeStyle = 'rgba(200,72,255,0.34)'; G.lineWidth = 1.2;
      for (let i = -6; i <= 6; i++) { G.beginPath(); G.moveTo(l.x + i * 24, 140); G.lineTo(l.x + i * 68, GROUND + 12); G.stroke(); }
      G.restore();
    } else if (id === 'amba_jas' && pt >= 8 && pt <= 88) {
      // Sorot Lampu Panggung Ballroom Gentleman!
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let s = -1; s <= 1; s += 2) {
        G.fillStyle = 'rgba(255,216,112,0.16)';
        G.beginPath(); G.moveTo(l.x + s * 110, 0); G.lineTo(l.x - 42, GROUND); G.lineTo(l.x + 42, GROUND); G.closePath(); G.fill();
      }
      G.restore();
    } else if (id === 'sasuke' && pt >= 14 && pt <= 66) {
      // Inti Gravitasi Chibaku Tensei gelap berputar di atas lawan
      G.save();
      G.fillStyle = '#0c041c'; G.beginPath(); G.arc(l.x, l.y - 44, 22 + Math.sin(tick * 0.4) * 3, 0, Math.PI * 2); G.fill();
      G.fillStyle = 'rgba(152,66,255,0.35)'; G.beginPath(); G.arc(l.x, l.y - 44, 38, 0, Math.PI * 2); G.fill();
      G.restore();
    }

    // 1.5. ASET ART DESAIN 32-BIT KOF KHUSUS ULTIMATE (assets/vfx/ult_<id>.png) — Animasi 60 FPS Dinamis Per Karakter!
    const ultSp = typeof VfxSprites !== 'undefined' && VfxSprites['ult_' + id];
    if (ultSp && ultSp.width && pt >= 8 && pt <= 114) {
      const dirU = l.x >= w.x ? 1 : -1;
      const inE = 1 - Math.pow(1 - clamp((pt - 8) / 16, 0, 1), 3);
      const outE = clamp((114 - pt) / 14, 0, 1);
      const climax = pt >= 58 && pt <= 86 ? Math.sin(clamp((pt - 58) / 28, 0, 1) * Math.PI) : 0;
      const baseSc = (0.48 + 0.52 * inE) * (1 + climax * 0.34);
      const baseSize = 136 * baseSc;
      const aspect = ultSp.width / Math.max(1, ultSp.height);
      const uw = aspect >= 1 ? baseSize : baseSize * aspect;
      const uh = aspect >= 1 ? baseSize / aspect : baseSize;
      const spinIds = { dimas: 0.14, naruto6: 0.12, baryon: 0.10, fajar: 0.08, itachi: 0.045, raka: 0.03 };
      const beamIds = { rebirth: 1, decade: 1, sasuke: 1, uzero: 1, bima: 1 };
      const riseIds = { bayu: 1, jawara: 1, amba_psht: 1, kratos_yng: 1, ayu: 1, bimax: 1, mas_rusdi: 1, king_nasir: 1 };
      const ux = beamIds[id] ? lerp(w.x + dirU * 34, l.x, clamp((pt - 16) / 48, 0, 1)) : l.x;
      const uy = riseIds[id] ? (GROUND - uh * 0.44 - climax * 18) : (l.y - 54 - Math.sin(pt * 0.14) * 6);
      const rot = spinIds[id] ? (pt * spinIds[id] * dirU) : (id === 'pakbos' && pt >= 58 ? Math.sin(clamp((pt - 58) / 12, 0, 1) * Math.PI) * 0.45 * dirU : Math.sin(pt * 0.12) * 0.06);
      // Lapisan aura glow lembut di belakang art Ultimate
      G.save();
      G.globalCompositeOperation = 'lighter';
      G.globalAlpha = inE * outE * (0.28 + climax * 0.32);
      G.translate(Math.round(ux), Math.round(uy));
      if (dirU < 0 && !spinIds[id]) G.scale(-1, 1);
      if (rot) G.rotate(rot);
      G.imageSmoothingEnabled = true;
      G.drawImage(ultSp, Math.round(-uw * 0.58), Math.round(-uh * 0.58), Math.round(uw * 1.16), Math.round(uh * 1.16));
      G.restore();
      // Sprite Art Desain 32-Bit KOF utama yang tajam & menyatu mulus!
      G.save();
      G.globalAlpha = inE * outE * 0.94;
      G.translate(Math.round(ux), Math.round(uy));
      if (dirU < 0 && !spinIds[id]) G.scale(-1, 1);
      if (rot) G.rotate(rot);
      G.imageSmoothingEnabled = false;
      G.drawImage(ultSp, Math.round(-uw * 0.5), Math.round(-uh * 0.5), Math.round(uw), Math.round(uh));
      G.restore();
    }

    // 2. Klon Bayangan (Dimas)
    for (const cl of finData.clones) {
      drawKofSprite(cl.id, cl.x, cl.y, cl.face, cl.state, tick, { alpha: (cl.life / cl.max) * 0.65, ghost: true });
    }
    // 3. 10 Kartu Dimensi Hologram (Decade)
    for (const cd of finData.cards) {
      G.save(); G.globalCompositeOperation = 'lighter';
      const a = Math.min(1, cd.life / 12) * (cd.flash > 0 ? 1.0 : 0.72);
      G.globalAlpha = a;
      G.fillStyle = cd.flash > 0 ? '#38ff88' : 'rgba(255,40,144,0.32)';
      G.fillRect(cd.x - cd.w / 2, cd.y - cd.h / 2, cd.w, cd.h);
      G.strokeStyle = cd.flash > 0 ? '#ffffff' : '#ff48a8'; G.lineWidth = 2;
      G.strokeRect(cd.x - cd.w / 2, cd.y - cd.h / 2, cd.w, cd.h);
      G.restore();
    }
    // 4. 6 Bola Kebenaran Rikudou (Naruto Six Paths)
    for (const o of finData.orbs) {
      const ox = o.tx + Math.cos(o.ang) * o.rad, oy = o.ty + Math.sin(o.ang) * o.rad * 0.7;
      G.save();
      G.fillStyle = 'rgba(255,216,56,0.45)'; G.beginPath(); G.arc(ox, oy, 11, 0, Math.PI * 2); G.fill();
      G.fillStyle = '#0e0a14'; G.beginPath(); G.arc(ox, oy, 6.5, 0, Math.PI * 2); G.fill();
      G.restore();
    }
    // 5. Kristal Es Glasier (Bayu & Kratos Tua)
    for (const cr of finData.crystals) {
      G.save(); G.globalAlpha = Math.min(1, cr.life / 10);
      G.fillStyle = cr.col;
      G.beginPath(); G.moveTo(cr.x - cr.w / 2, GROUND); G.lineTo(cr.x, GROUND - cr.h); G.lineTo(cr.x + cr.w / 2, GROUND); G.closePath(); G.fill();
      G.fillStyle = cr.core;
      G.beginPath(); G.moveTo(cr.x - cr.w * 0.2, GROUND); G.lineTo(cr.x, GROUND - cr.h * 0.85); G.lineTo(cr.x + cr.w * 0.12, GROUND); G.closePath(); G.fill();
      G.restore();
    }
    // 6. Meteor Vulkanik (Arga)
    for (const m of finData.meteors) {
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = m.col; G.beginPath(); G.arc(m.x, m.y, m.r, 0, Math.PI * 2); G.fill();
      G.fillStyle = m.core; G.beginPath(); G.arc(m.x, m.y, m.r * 0.55, 0, Math.PI * 2); G.fill();
      G.strokeStyle = m.col; G.lineWidth = m.r * 0.8;
      G.beginPath(); G.moveTo(m.x, m.y); G.lineTo(m.x - m.vx * 4, m.y - m.vy * 4); G.stroke();
      G.restore();
    }
    // 7. Pilar Energi Raksasa
    for (const pl of finData.pillars) {
      G.save(); G.globalCompositeOperation = 'lighter';
      const a = Math.min(1, pl.life / 14);
      G.globalAlpha = a * 0.88;
      const pw = pl.w * (0.85 + Math.sin(tick * 0.8) * 0.12);
      G.fillStyle = pl.col; G.fillRect(pl.x - pw / 2, GROUND - pl.h, pw, pl.h + 4);
      G.fillStyle = pl.core; G.fillRect(pl.x - pw * 0.26, GROUND - pl.h, pw * 0.52, pl.h + 4);
      G.restore();
    }
    // 8. Sinar Meriam Horizontal / Vertikal
    for (const b of finData.beams) {
      G.save(); G.globalCompositeOperation = 'lighter';
      G.globalAlpha = Math.min(1, b.life / 12);
      if (b.vert) {
        G.fillStyle = b.col; G.fillRect(b.x - b.w / 2, b.y, b.w, b.h);
        G.fillStyle = b.core; G.fillRect(b.x - b.w * 0.25, b.y, b.w * 0.5, b.h);
      } else {
        const bx = b.dir >= 0 ? b.x : b.x - b.w;
        const bh = b.h * (0.85 + Math.sin(tick * 0.9) * 0.14);
        G.fillStyle = b.col; G.fillRect(bx, b.y - bh / 2, b.w, bh);
        G.fillStyle = b.core; G.fillRect(bx, b.y - bh * 0.24, b.w, bh * 0.48);
      }
      G.restore();
    }
    // 9. Petir Langit Bercabang
    for (const bt of finData.bolts) {
      G.save(); G.globalCompositeOperation = 'lighter'; G.globalAlpha = Math.min(1, bt.life / 10);
      for (const [lw, col] of [[6.5, bt.col], [2.4, bt.core]]) {
        G.strokeStyle = col; G.lineWidth = lw;
        G.beginPath(); G.moveTo(bt.x0, bt.y0);
        for (let s = 1; s < 8; s++) {
          const f = s / 8;
          G.lineTo(lerp(bt.x0, bt.x1, f) + Math.sin(tick * 1.4 + s * 3.7 + bt.x0) * 14, lerp(bt.y0, bt.y1, f));
        }
        G.lineTo(bt.x1, bt.y1); G.stroke();
      }
      G.restore();
    }
    // 10. Garis Tebasan Tajam Anime
    for (const s of finData.slashes) {
      G.save(); G.globalCompositeOperation = 'lighter';
      const a = s.life / s.max;
      G.globalAlpha = a;
      G.strokeStyle = s.col; G.lineWidth = s.w * a + 2; G.lineCap = 'round';
      G.beginPath(); G.moveTo(s.x0, s.y0); G.lineTo(s.x1, s.y1); G.stroke();
      G.strokeStyle = s.core; G.lineWidth = Math.max(1.5, s.w * a * 0.45);
      G.beginPath(); G.moveTo(s.x0, s.y0); G.lineTo(s.x1, s.y1); G.stroke();
      G.restore();
    }
    // 11. Dampak Tinju Ora-Rush (Bima)
    for (const fi of finData.fists) {
      G.save(); G.globalCompositeOperation = 'lighter'; G.globalAlpha = fi.life / fi.max;
      G.fillStyle = fi.col;
      G.fillRect(fi.x - 14 * fi.sc, fi.y - 10 * fi.sc, 28 * fi.sc, 20 * fi.sc);
      G.fillStyle = '#ffffff';
      G.fillRect(fi.x - 7 * fi.sc, fi.y - 5 * fi.sc, 14 * fi.sc, 10 * fi.sc);
      G.restore();
    }
    // 12. Kelopak Mawar / Teratai / Es / Kertas Emas / Gagak
    for (const p of finData.petals) {
      G.save(); G.globalAlpha = Math.min(1, p.life / 12);
      G.translate(p.x, p.y); G.rotate(p.ang);
      G.fillStyle = p.col;
      G.fillRect(-p.sz * 0.5, -p.sz * 0.28, p.sz, p.sz * 0.56);
      G.restore();
    }
  }

  // Overlay Jeda Sinematik + Foto Karakter + Teks Khusus untuk EVERY SKILL, SUMMON, SUPER & ULTIMATE!
  function drawCutInOverlay() {
    if (!cutIn) return;
    const ci = cutIn;
    const prog = clamp(ci.t / Math.max(1, ci.maxT), 0, 1);
    const inP = clamp(ci.t / 7, 0, 1);
    const outP = clamp((ci.maxT - ci.t) / 7, 0, 1);
    const slide = 1 - Math.pow(1 - inP, 3);
    const alpha = Math.min(1, inP * 1.4) * outP;
    const isLeft = !ci.actor || ci.actor === FS[0];
    const c0 = ci.cols[0] || '#ff4858', c1 = ci.cols[1] || '#ffe878', c2 = ci.cols[2] || '#12102c';
    const isBig = ci.kind === 'ultimate' || ci.kind === 'super';
    const isSum = ci.kind === 'summon';
    const bandY = isBig ? 62 : (isSum ? 70 : 80);
    const bandH = isBig ? 94 : (isSum ? 76 : 58);

    G.save();
    G.globalAlpha = alpha;
    // Gelapkan latar arena selama jeda cut-in (lebih pekat untuk Summon/Super/Ultimate, ringan untuk Skill!)
    R(isBig ? 'rgba(4,4,18,0.74)' : (isSum ? 'rgba(6,8,22,0.58)' : 'rgba(6,10,24,0.34)'), 0, 0, W, H);

    // Pita utama gradasi warna aura karakter + lis cahaya atas-bawah
    RR(hGrad(0, bandY, W, isLeft ? c0 : '#080c22', c2, isLeft ? '#080c22' : c0), 0, bandY, W, bandH, 0);
    R(c1, 0, bandY - 2, W, 2.2);
    R(c1, 0, bandY + bandH, W, 2.2);

    // Garis kecepatan anime bergerak kencang di dalam pita cut-in
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let i = 0; i < (isBig ? 14 : 9); i++) {
      const ly = bandY + 5 + ((i * 17 + tick * 7) % Math.max(12, bandH - 10));
      const lx = ((i * 79 + tick * (isLeft ? 20 : -20)) % W + W) % W;
      G.fillStyle = i % 2 ? 'rgba(255,255,255,0.40)' : 'rgba(255,232,128,0.32)';
      G.fillRect(lx, ly, 46 + (i % 3) * 22, i % 3 === 0 ? 2.4 : 1.2);
    }
    G.restore();

    // Upper-Body Bust TOP-ALIGNED (Kepala utuh anti-terpotong + bahu, dada & tangan pas di dalam pita!)
    G.save(); G.beginPath(); G.rect(0, bandY, W, bandH); G.clip();
    const bustX = isLeft ? lerp(-58, 122, slide) : lerp(W + 58, W - 122, slide);
    const bustMaxW = isBig ? 116 : (isSum ? 100 : 80);
    drawCutInBust(ci.id, bustX, bandY + 3, bandH - 3, isLeft ? 1 : -1, bustMaxW);
    G.restore();

    // Kartu Foto Potret Berbingkai TOP-ALIGNED (kepala utuh + bahu & dada) di sisi luar pita!
    const pSz = isBig ? 52 : (isSum ? 44 : 38);
    const px = isLeft ? lerp(-pSz - 12, 10, slide) : lerp(W + 12, W - pSz - 10, slide);
    const py = bandY + Math.round((bandH - pSz) * 0.5);
    drawCutInPortrait(ci.id, Math.round(px), Math.round(py), pSz, c1, isLeft ? 1 : -1, '#10142a');

    // Blok Teks: Label Kategori + Nama Jurus + Kutipan Dialog Karakter Unik (Font UI Tajam & Pas di Pita!)
    const tx = isLeft ? lerp(W + 80, 326, slide) : lerp(-80, 154, slide);
    const chName = (ci.actor && ci.actor.ch && ci.actor.ch.name) || '';
    const titleShort = ci.title.length > 28 ? ci.title.slice(0, 27) + '…' : ci.title;
    const quoteShort = '"' + (ci.quote.length > 46 ? ci.quote.slice(0, 45) + '…' : ci.quote) + '"';

    TU(ci.tag + '  •  ' + chName, tx, bandY + (isBig ? 10 : (isSum ? 8 : 6)), isBig ? 6.4 : 5.4, c1, 'center');
    outlinedUI(titleShort, tx, bandY + (isBig ? 26 : (isSum ? 22 : 18)), isBig ? 9.6 : (isSum ? 8.2 : 7.4), '#ffffff', 'center', '#0c061c');

    // Kotak Dialog Teks Khas Karakter di bagian bawah pita!
    const qBoxW = 258, qBoxH = isBig ? 24 : 18;
    const qBoxX = Math.round(tx - qBoxW * 0.5);
    const qBoxY = bandY + bandH - qBoxH - (isBig ? 9 : 6);
    RR('rgba(6,10,24,0.84)', qBoxX, qBoxY, qBoxW, qBoxH, 5, c1, 1.1);
    TU(quoteShort, tx, qBoxY + (isBig ? 7.5 : 5.2), isBig ? 5.6 : 5.0, '#f4f8ff', 'center', null);

    // Stempel tambahan bila ada (mis. Vonis Final / Formula)
    if (finData && finData.stampT > 0 && phase === 'fatality') {
      outlined(finData.stamp, W / 2, 46, 9.5, '#ffe858', 'center', '#1c0808');
    }
    G.restore();
  }

  function startRound() {
    projs = []; remoteProjs = []; parts = []; texts = []; ghosts = []; rings = []; shake = 0; hitstop = 0; zoomPulse = 0;
    superFreeze = 0; superBannerT = 0; summonBannerT = 0; summonMoodT = 0; summonFlash = 0; summonCutT = 0; summonActor = null; slowMoT = 0; impactFlash = 0; cutIn = null;
    // Gunakan Skill Spesial Tetap khas masing-masing karakter (BUKAN acak!)
    assignSignatureLoadout(FS[0]); assignSignatureLoadout(FS[1]);
    applyLoadout(me, round === 1 ? cfg.bonus : 0, round === 1 ? cfg.bonusEN : 0);
    applyLoadout(opp, 0, 0);
    resetFighter(FS[0], 118, 1); resetFighter(FS[1], 362, -1);
    FS[0].inUltimate = false; FS[1].inUltimate = false; finQueued = 0;
    if (typeof setFighterHudIcons === 'function') setFighterHudIcons(me);
    me.aiS = opp.aiS = null; opp.tx = opp.x; opp.ty = opp.y;
    // Ronde 1 tampilkan kartu VS & Skill Spesial; mode Praktik langsung siap bertarung!
    phase = isPractice ? 'intro' : (round === 1 ? 'vs' : 'intro');
    pt = isPractice ? 55 : 0;
    clock = isPractice ? 99 : 60; clockT = 0; roundStartMs = 0; fightElapsedMs = 0; lastClockTs = 0;
    readySentRd = 0; lastOppSeq = 0; oppLastPktAt = 0;
    roundW = -1; fatalityDone = false; finishWinner = -1; musicMode = 'calm';
    if (isPractice) { me.en = MAX_EN; pStats.testFin = false; pStats.idleT = 0; }
    camX3d = 0; camZoom = 1.0;
  }
  function endRound(w) {
    if (phase !== 'fight' && phase !== 'finish') return;
    phase = 'ko'; pt = 0; roundW = w;
    if (w >= 0) { FS[w].wins++; FS[w].state = 'win'; FS[w].st = 0; voiceLine(FS[w].id, 'win'); }
    crowdReact('ko');
    if (w < 0) sfx('lose');
  }
  function finishMatch() {
    phase = 'end'; pt = 0; endSel = 0; confirm = false; pvpPausedBy = -1; setTouchMode('none');
    resultWin = oppLeft || (surrenderBy === 1 - side) || (surrenderBy !== side && me.wins > opp.wins);
    sfx(resultWin ? 'win' : 'lose'); musicMode = 'calm';
    announce(resultWin ? 'Kamu menang!' : 'Kamu kalah!');
  }
  function leave() {
    if (ended) return; ended = true; setTouchMode('none'); window.onFightEvent = null; window.onPracticeHit = null;
    if (online || vsCom || isPractice) {
      if (online) { Net.send({ t: 'leave_match' }); Net.close(); }
      go(MenuScene());
    } else cfg.onEnd(phase === 'end' && resultWin);
  }
  function goCharSelect() {
    if (ended) return; ended = true; setTouchMode('none'); window.onFightEvent = null; window.onPracticeHit = null; sfx('ok');
    if (online) { Net.send({ t: 'leave_match' }); Net.close(); }
    if (isTour) { go(SelectScene('tourney_p1', { size: (cfg.tourSize || 8) })); return; }
    go(SelectScene(isPractice ? 'practice_p1' : vsCom ? 'vs_p1' : online ? 'online' : 'campaign'));
  }
  function goMenuNow() {
    if (ended) return; ended = true; setTouchMode('none'); window.onFightEvent = null; window.onPracticeHit = null; sfx('select');
    if (online) { Net.send({ t: 'leave_match' }); Net.close(); }
    go(MenuScene());
  }
  function rematch() {
    if (ended) return; ended = true; sfx('ok'); window.onFightEvent = null; window.onPracticeHit = null;
    if (online) { Net.send({ t: 'leave_match' }); Net.close(); go(LobbyScene(cfg.me, { action: 'quick' })); return; }
    go(FightScene({ mode: isPractice ? 'practice' : 'vs', me: cfg.me, opp: cfg.opp, stage: stageName, bonus: 0, diff: cpuDiff }));
  }
  function endBtnLayout(n) {
    return n >= 4 ? { x: 196, w: 161, y0: 127, step: 17, h: 15 } : { x: 196, w: 161, y0: 128, step: 21, h: 18 };
  }
  function getEndItems() {
    if (isTour) {
      return [
        { label: resultWin ? 'LANJUT BAGAN ▶' : 'HASIL TURNAMEN ▶', ic: '🏆', acc: 'gold', fn: leave },
        { label: 'MENU UTAMA', ic: '◀', acc: 'red', fn: goMenuNow }
      ];
    }
    if (vsCom) {
      return [
        { label: 'MAIN LAGI', ic: '⚔', acc: 'gold', fn: rematch },
        { label: 'GANTI KARAKTER', ic: '★', acc: 'purple', fn: goCharSelect },
        { label: 'MENU UTAMA', ic: '◀', acc: 'red', fn: goMenuNow }
      ];
    }
    if (online) {
      const arr = [{ label: 'CARI LAWAN LAGI', ic: '⚡', acc: 'gold', fn: rematch }];
      if (cfg.oppUid) {
        arr.push({
          label: oppAddedFriend ? '✓ SUDAH BERTEMAN' : ('+ TEMAN (' + cfg.oppUid + ')'),
          ic: oppAddedFriend ? '✓' : '👥',
          acc: oppAddedFriend ? 'purple' : 'gold',
          fn: () => { if (!oppAddedFriend) addOppAsFriend(); }
        });
      }
      arr.push({ label: 'GANTI KARAKTER', ic: '★', acc: 'purple', fn: goCharSelect });
      arr.push({ label: 'MENU UTAMA', ic: '◀', acc: 'red', fn: goMenuNow });
      return arr;
    }
    return [
      { label: resultWin ? 'LANJUT CERITA' : 'ULANGI BAB INI', ic: '▶', acc: 'gold', fn: leave },
      { label: 'GANTI KARAKTER', ic: '★', acc: 'purple', fn: goCharSelect },
      { label: 'MENU UTAMA', ic: '◀', acc: 'red', fn: goMenuNow }
    ];
  }
  function readInput() {
    return {
      l: held('left'), r: held('right'), u: held('up'), d: held('down'), blk: held('block'),
      charge: held('charge'), super: hit('super'), fin: hit('fin'), taunt: hit('taunt'),
      punch: hit('punch'), kick: hit('kick'), throw: hit('throw'), p1: hit('p1'), p2: hit('p2'), p3: hit('p3'),
      tapL: hit('left'), tapR: hit('right')
    };
  }
  let lastSentState = '', lastSentAt = 0;
  function sendState(force) {
    const myProjs = projs.filter(p => p.owner === me);
    const pkt = {
      t: 's', rd: round, sq: ++sendSeq,
      x: +me.x.toFixed(1), y: +me.y.toFixed(1),
      vx: +me.vx.toFixed(2), vy: +me.vy.toFixed(2),
      f: me.face, s: me.state, st: me.st,
      hp: +me.hp.toFixed(1), en: +me.en.toFixed(1),
      gd: Math.round(me.guard == null ? 100 : me.guard),
      pg: typeof Net !== 'undefined' ? Net.ping : null
    };
    if (me.shield > 0) pkt.sh = 1;
    if (me.pw && me.pw.id) pkt.pw = me.pw.id;
    if (myProjs.length) pkt.pr = myProjs.map(p => [p.k, Math.round(p.x), Math.round(p.y), +p.vx.toFixed(2), p.t, p.face, p.warn, p.summonKind || '']);
    Net.send(pkt);
    lastSentState = me.state;
    lastSentVxSign = Math.abs(me.vx) < 0.15 ? 0 : (me.vx > 0 ? 1 : -1);
    lastSentAt = tick;
  }
  function onNet(m) {
    if (m.t === 'pause_state') {
      pvpPausedBy = m.paused ? m.by : -1;
      if (Array.isArray(m.rem) && m.rem.length >= 2) pvpPauseRem = [m.rem[0], m.rem[1]];
      confirm = (pvpPausedBy === side);
      sfx(m.paused ? 'select' : 'go');
      if (m.autoResume) {
        pvpPauseMsg = 'JATAH PAUSE HABIS — LAGA DILANJUTKAN!';
        pvpPauseMsgT = 120;
      }
      return;
    }
    if (m.t === 'pause_tick') {
      if (Array.isArray(m.rem) && m.rem.length >= 2) pvpPauseRem = [m.rem[0], m.rem[1]];
      return;
    }
    if (m.t === 'pause_denied') {
      if (Array.isArray(m.rem) && m.rem.length >= 2) pvpPauseRem = [m.rem[0], m.rem[1]];
      pvpPauseMsg = m.msg || 'JATAH PAUSE 60 DETIKMU SUDAH HABIS!';
      pvpPauseMsgT = 130;
      sfx('hurt');
      return;
    }
    if (m.t === 'surrender_end') {
      pvpPausedBy = -1; confirm = false;
      surrenderBy = m.loser;
      if (m.winner === side) { me.wins = Math.max(me.wins, 2); oppLeft = false; }
      else { opp.wins = Math.max(opp.wins, 2); }
      finishMatch();
      return;
    }
    if (m.t === 'rgo') {
      if (m.rd > round && phase === 'ko') { round = m.rd; startRound(); }
      if (m.rd === round && (phase === 'vs' || phase === 'intro')) {
        phase = 'fight'; pt = 0; musicMode = 'fight';
        clock = typeof m.clk === 'number' ? m.clk : 60;
        roundStartMs = Date.now() - Math.max(0, 60 - clock) * 1000;
        lastClockTs = Date.now();
        sfx('go');
      }
      return;
    }
    if (m.t === 'tick') {
      if (m.rd === round && typeof m.clk === 'number') {
        clock = m.clk;
      }
      return;
    }
    if (m.t === 'fx') {
      if (phase !== 'fight' && phase !== 'finish') return;
      const k = m.kind || 'skill';
      const cols = Array.isArray(m.cols) && m.cols.length >= 2 ? m.cols : ['#48d8ff', '#ffe878', '#141834'];
      if (typeof triggerCutIn === 'function') {
        triggerCutIn(opp, k, m.title || 'JURUS KHAS', m.quote || '', cols, m.maxT || 38, 0);
      }
      if (k === 'summon') {
        const shortSum = String(m.title || 'SUMMON').slice(0, 22);
        summonActor = opp; summonCutT = 0;
        summonBanner = '⚡ ' + shortSum; summonBannerT = 78; summonBannerCol = cols[0] || '#ffd848';
        summonMoodT = 78; summonMoodCol = m.mood || 'rgba(20,12,42,0.38)';
        summonFlash = 0.58; zoomPulse = Math.max(zoomPulse, 0.12); shake = Math.max(shake, 8);
        hitBurst(opp.x, opp.y - 42, cols[0] || '#ffd848', 'chaos');
        spark(opp.x, opp.y - 44, cols[0] || '#ffd848', 20, 4.2);
        texts.push({ x: opp.x, y: opp.y - 84, s: shortSum, life: 46, col: cols[0] || '#64ffb2', big: true });
        sfx('summon', m.sKind || '');
      } else if (k === 'super') {
        const sTxt = String(m.title || 'SUPER').slice(0, 23);
        superActor = opp; superBanner = '★ ' + sTxt; superBannerT = 86;
        sfx('superFreeze'); voiceLine(opp.id, 'super');
      } else {
        addGhost(opp, cols[0]);
        if (typeof TOKU_AUDIO_IDS !== 'undefined' && !TOKU_AUDIO_IDS[opp.id]) voiceLine(opp.id, 'heavy');
        else sfx('charge');
      }
      return;
    }
    if (m.t === 's') {
      if (typeof m.pg === 'number') opp.netPing = m.pg;
      if (typeof m.gd === 'number') opp.guard = clamp(m.gd, 0, MAX_GUARD);
      if (m.rd > round && phase === 'ko') { round = m.rd; startRound(); }
      if (m.rd !== round) return;
      if (typeof m.sq === 'number') {
        if (m.sq <= lastOppSeq) return;
        lastOppSeq = m.sq;
      }
      if (phase === 'vs' || phase === 'intro') return;
      // Kompensasi setengah ping (latency lead) + anti-rewind animasi agar gerakan lawan 100% real-speed (NOL slowmo!)
      const lagF = clamp(((Net.ping || 36) * 0.5) / 16.67, 0, 3.0);
      const rvx = typeof m.vx === 'number' ? m.vx : 0;
      const rvy = typeof m.vy === 'number' ? m.vy : 0;
      opp.tx = clamp(m.x + rvx * lagF, STAGE_L, STAGE_R);
      opp.ty = Math.min(GROUND, m.y + rvy * lagF);
      opp.tvx = rvx; opp.tvy = rvy;
      oppLastPktAt = Date.now();
      const prevState = opp.state;
      opp.face = m.f; opp.state = m.s;
      if (m.s !== prevState || m.st <= 1 || Math.abs(m.st - opp.st) > 6) opp.st = m.st;
      opp.hp = m.hp; opp.en = m.en;
      opp.shield = m.sh ? 60 : 0; opp.pw = m.pw ? (POWERS.find(p => p.id === m.pw) || null) : null;
      opp.flash = (m.s === 'hurt' && m.st < 8) ? 8 - m.st : 0;
      remoteProjs = (m.pr || []).map(a => ({ k: a[0], x: a[1], y: a[2], vx: a[3], t: a[4], face: a[5], warn: a[6], summonKind: a[7] || '' }));
    } else if (m.t === 'hit') {
      if (phase === 'fight') { receiveHit(me, m); sendState(true); }
    }
    else if (m.t === 'fin') {
      if ((phase === 'fight' || phase === 'intro' || phase === 'finish') && m.rd === round && !fatalityDone) {
        const wSide = typeof m.w === 'number' ? m.w : (1 - side);
        phase = 'finish'; finishWinner = wSide;
        onFatality(FS[wSide], FS[1 - wSide]);
      }
    }
    else if (m.t === 'ko') { if ((phase === 'fight' || phase === 'intro') && m.rd === round) endRound(side); }
    else if (m.t === 'time') { if ((phase === 'fight' || phase === 'intro') && m.rd === round) { clock = 0; endRound(m.w); } }
    else if (m.t === 'left') { if (phase !== 'end' && !ended) { oppLeft = true; phase = 'ko'; pt = 140; roundW = side; } }
  }
  function lagUpdate(f) { if (f.hp < f.lag) f.lag = Math.max(f.hp, f.lag - .5); else f.lag = f.hp; }

  return {
    enter() {
      window.onFightEvent = kind => crowdReact(kind);
      window.onPracticeHit = isPractice ? (info => {
        pStats.lastDmg = info.dmg || 0;
        pStats.lastMove = String(info.move || 'HIT').slice(0, 14);
        pStats.lastTag = info.guardBreak ? 'GUARD BREAK!' : (info.res === 'block' ? 'BLOK' : (info.crit ? 'CRIT!' : ''));
        pStats.totalDmg += info.dmg || 0;
        pStats.idleT = 0;
        if (info.res === 'block') {
          pStats.comboHits = 0; pStats.comboDmg = 0;
        } else {
          if (info.combo <= 1) { pStats.comboHits = 1; pStats.comboDmg = info.dmg || 0; }
          else { pStats.comboHits = info.combo; pStats.comboDmg += info.dmg || 0; }
          if (pStats.comboHits > pStats.maxCombo) pStats.maxCombo = pStats.comboHits;
        }
      }) : null;
      if (online) {
        Net.attachHandler(onNet);
        Net.onclose = () => { if (phase !== 'end' && !ended) { oppLeft = true; phase = 'ko'; pt = 140; roundW = side; } };
      }
      startRound();
    },
    update() {
      // HUD tombol (joystick & tombol aksi) otomatis tersembunyi saat menu pause terbuka (P1 vs COM, PVP, Praktik, Story)
      setTouchMode(!isPausedUI() && (phase === 'fight' || phase === 'finish' || phase === 'intro') ? 'fight' : 'none');
      const smCost = (me.summon && me.summon.cost) || 75;
      const cd1 = (me.skillCd && me.skillCd[0]) || 0;
      const cd2 = (me.skillCd && me.skillCd[1]) || 0;
      const cdSum = me.sumCd || 0;
      const finReady = isFinisherReady();
      // Buffer input tombol FINISH [G]/[X]/tombol HP sebelum hitstop/cutIn agar sentuhan tidak pernah terlewat!
      if (hit('fin')) finQueued = 15;
      if (!isMobileUI() && mouse.click && finReady && mouse.x >= 144 && mouse.x <= 172 && mouse.y >= 235 && mouse.y <= 263) {
        finQueued = 15;
      }
      if (finQueued > 0) finQueued--;
      if (me.powers[0] && me.powers[1]) {
        const lbl1 = cd1 > 0 ? Math.ceil(cd1 / 60) + 's' : me.powers[0].cost;
        const lbl2 = cd2 > 0 ? Math.ceil(cd2 / 60) + 's' : me.powers[1].cost;
        const lbl3 = cdSum > 0 ? Math.ceil(cdSum / 60) + 's' : smCost;
        setPowerReadyUI(cd1 <= 0 && me.en >= me.powers[0].cost, cd2 <= 0 && me.en >= me.powers[1].cost, me.en >= 100, lbl1, lbl2, cdSum <= 0 && me.en >= smCost, lbl3, finReady);
      }
      // Klik tombol II (Pause), CHAT (Taunt), 🔊/🔇 (Silent Musik BGM), & Toolbar Mode PRAKTIK!
      if (isPractice && (phase === 'fight' || phase === 'finish')) {
        const cycleDummy = () => {
          pStats.dummyMode = pStats.dummyMode === 'stand' ? 'block' : (pStats.dummyMode === 'block' ? 'cpu' : 'stand');
          sfx('select');
        };
        const setFinTest = () => {
          opp.hp = Math.max(2, Math.round(opp.maxhp * 0.20)); opp.lag = opp.hp;
          me.en = MAX_EN; pStats.testFin = true; pStats.idleT = 0; sfx('ok');
        };
        const fillEn = () => {
          me.en = MAX_EN; me.skillCd = [0, 0]; me.sumCd = 0; sfx('ok');
        };
        if (pressed['Digit1']) cycleDummy();
        if (pressed['Digit2']) setFinTest();
        if (pressed['Digit3']) fillEn();
        if (pressed['Digit4']) { resetPractice(true); sfx('select'); }
        if (pressed['KeyH']) { pStats.showMenu = !pStats.showMenu; sfx('select'); }
        if (mouse.click) {
          // Tombol HIDE / MUNCULKAN menu praktik tepat di bawah Bar Blok (x: 426..474, y: 54..66)
          if (mouse.x >= 426 && mouse.x <= 474 && mouse.y >= 54 && mouse.y <= 66) {
            pStats.showMenu = !pStats.showMenu; sfx('select'); return;
          }
          if (pStats.showMenu) {
            if (mouse.x >= 358 && mouse.x <= 422 && mouse.y >= 54 && mouse.y <= 66) { cycleDummy(); return; }
            if (mouse.x >= 358 && mouse.x <= 395 && mouse.y >= 69 && mouse.y <= 81) { setFinTest(); return; }
            if (mouse.x >= 398 && mouse.x <= 435 && mouse.y >= 69 && mouse.y <= 81) { fillEn(); return; }
            if (mouse.x >= 438 && mouse.x <= 474 && mouse.y >= 69 && mouse.y <= 81) { resetPractice(true); sfx('select'); return; }
          }
        }
      }
      if (pvpPauseMsgT > 0) pvpPauseMsgT--;
      if (mouse.click && (phase === 'fight' || phase === 'finish') && !(online && pvpPausedBy >= 0)) {
        if (mouse.x >= 197 && mouse.x <= 219 && mouse.y >= 28 && mouse.y <= 42) { triggerPauseToggle(); return; }
        else if (mouse.x >= 224 && mouse.x <= 254 && mouse.y >= 28 && mouse.y <= 42 && me.state === 'idle') startTaunt(me);
        else if (mouse.x >= 259 && mouse.x <= 283 && mouse.y >= 28 && mouse.y <= 42) { if (typeof toggleBGM === 'function') toggleBGM(); }
      }
      if (hit('back')) {
        if (phase === 'end') { leave(); return; }
        triggerPauseToggle();
        return;
      }
      // ===== PENANGANAN MENU PAUSE: DIBEDAKAN TEGAS ANTARA PVP ONLINE vs OFFLINE (P1 vs COM) =====
      if (online && (pvpPausedBy >= 0 || confirm)) {
        if (mouse.click) {
          if (pvpPausedBy === side) {
            // Hanya 2 tombol kompak: LANJUT (132..236) & SURRENDER (244..348) di y:148..170
            if (mouse.x >= 132 && mouse.x <= 236 && mouse.y >= 148 && mouse.y <= 170) { Net.send({ t: 'pause_resume' }); return; }
            if (mouse.x >= 244 && mouse.x <= 348 && mouse.y >= 148 && mouse.y <= 170) { triggerSurrender(); return; }
          } else if (pvpPausedBy === 1 - side) {
            // POV Lawan sedang pause: opsional SURRENDER (170..310, y:158..180)
            if (mouse.x >= 170 && mouse.x <= 310 && mouse.y >= 158 && mouse.y <= 180) { triggerSurrender(); return; }
          } else if (confirm) {
            // Jatah pause 60 dtk sudah habis (0 dtk) -> tidak membekukan laga, hanya TUTUP / SURRENDER
            if (mouse.x >= 140 && mouse.x <= 236 && mouse.y >= 136 && mouse.y <= 158) { confirm = false; sfx('select'); return; }
            if (mouse.x >= 244 && mouse.x <= 340 && mouse.y >= 136 && mouse.y <= 158) { confirm = false; triggerSurrender(); return; }
          }
        }
        if (pvpPausedBy === side && hit('ok')) { Net.send({ t: 'pause_resume' }); return; }
        if (confirm && pvpPausedBy < 0 && hit('ok')) { confirm = false; sfx('select'); return; }
        if (pvpPausedBy >= 0) return; // Bekukan laga PVP sepenuhnya selama timer pause berlangsung!
      }
      if (!online && confirm) {
        if (mouse.click) {
          // Grid kompak 2x3 tepat di tengah layar (col1: 132..236, col2: 244..348)
          // Row 1 (y: 84..106): LANJUTKAN | GANTI CHAR
          if (mouse.x >= 132 && mouse.x <= 236 && mouse.y >= 84 && mouse.y <= 106) { confirm = false; sfx('select'); return; }
          if (mouse.x >= 244 && mouse.x <= 348 && mouse.y >= 84 && mouse.y <= 106) { confirm = false; goCharSelect(); return; }
          // Row 2 (y: 114..136): ATUR HUD | GANTI BGM
          if (mouse.x >= 132 && mouse.x <= 236 && mouse.y >= 114 && mouse.y <= 136) { if (typeof openHudEditor === 'function') openHudEditor(); return; }
          if (mouse.x >= 244 && mouse.x <= 348 && mouse.y >= 114 && mouse.y <= 136) { if (typeof nextBGM === 'function') nextBGM(); return; }
          // Row 3 (y: 144..166): MUSIK ON/OFF | KELUAR
          if (mouse.x >= 132 && mouse.x <= 236 && mouse.y >= 144 && mouse.y <= 166) { if (typeof toggleBGM === 'function') toggleBGM(); return; }
          if (mouse.x >= 244 && mouse.x <= 348 && mouse.y >= 144 && mouse.y <= 166) { confirm = false; leave(); return; }
        }
        if (hit('ok')) { confirm = false; sfx('select'); return; }
        return;
      }

      if (crowdCool > 0) crowdCool--;
      const stagePanPx = typeof getStagePanPx === 'function' ? getStagePanPx(camX3d) : 0;
      warlok.update((me.x + opp.x) / 2);
      if (mouse.click && phase === 'fight') warlok.click(mouse.x, mouse.y, stagePanPx);

      // Kamera mengikuti titik tengah kedua petarung dengan halus melintasi arena lebar kanan-kiri (±72px)!
      if (phase === 'fight' || phase === 'finish' || phase === 'fatality' || phase === 'ko') {
        const midX = (FS[0].x + FS[1].x) * 0.5;
        const targetCamX = clamp((midX - W / 2) / 14, -72 / 14, 72 / 14);
        camX3d = lerp(camX3d, targetCamX, 0.14);
      }
      const introZoom = phase === 'intro' ? (pt < 60 ? 0.055 * (1 - pt / 60) : (pt < 72 ? 0.035 * (1 - (pt - 60) / 12) : 0)) : 0;
      const targetZoom = 1.0 + zoomPulse + introZoom + (phase === 'finish' ? 0.10 : phase === 'fatality' ? 0.16 : 0);
      camZoom = lerp(camZoom, targetZoom, 0.12);
      if (Math.abs(camZoom - 1.0) < 0.002 && targetZoom === 1.0) camZoom = 1.0;

      // Jeda Sinematik Cut-In (Foto + Teks Khas Karakter untuk Skill, Summon, Super, & Ultimate!)
      if (cutIn) {
        cutIn.t++;
        const done = cutIn.t >= cutIn.maxT;
        const shouldFreeze = !online && cutIn.freezeT > 0;
        if (shouldFreeze) cutIn.freezeT--;
        if (done) cutIn = null;
        if (shouldFreeze) { updateFX(); return; }
      }
      if (superFreeze > 0) { superFreeze--; updateFX(); return; }

      pt++;
      switch (phase) {
        case 'vs':
          if (pt === 10) sfx('lock');
          // Di PVP Online jangan izinkan klik skip lokal agar Android APK & Chrome mulai ronde bersama!
          if (pt >= 105 || (!online && pt > 20 && (hit('ok') || mouse.click))) { phase = 'intro'; pt = 0; }
          break;
        case 'intro':
          FS[0].st++; FS[1].st++;
          if (pt === 5) {
            announce(isPractice ? 'Praktik!' : ((round >= 3 || (me.wins === 1 && opp.wins === 1)) ? 'Ronde Final!' : ('Ronde ' + round)));
            FS[0].state = 'taunt'; FS[0].st = 0;
            FS[1].state = 'taunt'; FS[1].st = 0;
          }
          if (pt === 34) {
            sfx('select');
            FS[0].state = 'idle'; FS[0].st = 0;
            FS[1].state = 'idle'; FS[1].st = 0;
          }
          if (pt === 60) {
            sfx('go'); announce(isPractice ? 'Latihan!' : 'Laga!');
            shake = Math.max(shake, 5);
            if (round === 1 && typeof pickRandomBGM === 'function') pickRandomBGM();
            musicMode = 'fight'; crowdReact('idle');
          }
          if (online) {
            if (pt >= 95 && readySentRd !== round) {
              readySentRd = round;
              Net.send({ t: 'ready', rd: round });
            }
            // Fallback aman jika server versi lama belum mengirim 'rgo' dalam 2.2 detik
            if (pt >= 230) {
              phase = 'fight'; pt = 0;
              roundStartMs = Date.now(); lastClockTs = roundStartMs; fightElapsedMs = 0;
            }
          } else if (pt >= 100) {
            phase = 'fight'; pt = 0;
            roundStartMs = Date.now(); lastClockTs = roundStartMs; fightElapsedMs = 0;
          }
          break;
        case 'fight': {
          if (hitstop > 0) { hitstop--; break; }
          const myInp = readInput();
          // Tombol khusus ULTIMATE FINISHING [G]/[X] / tombol FINISH HP / klik ikon [G] FIN (dengan buffer anti-drop!):
          if ((myInp.fin || finQueued > 0) && finReady) {
            if (launchMyFinisher()) break;
          }
          fUpdate(me, myInp, opp);
          if (isPractice) {
            const dInp = pStats.dummyMode === 'cpu'
              ? aiInput(opp, me, cpuDiff)
              : (pStats.dummyMode === 'block' ? { blk: 1 } : {});
            fUpdate(opp, dInp, me);
            // Auto-pulihkan HP & Energi di Mode Praktik saat kombo selesai (kecuali saat uji HP 20% Finishing!)
            if (opp.hp <= 1 && !pStats.testFin) { opp.hp = 1; opp.state = 'hurt'; }
            if (me.hp < me.maxhp * 0.35) me.hp = Math.min(me.maxhp, me.hp + 0.8);
            if (me.comboT <= 0 && opp.state !== 'hurt' && opp.state !== 'knockdown' && opp.state !== 'dizzy') {
              pStats.idleT++;
              if (pStats.idleT > 65) {
                if (!pStats.testFin && opp.hp < opp.maxhp) opp.hp = Math.min(opp.maxhp, opp.hp + 2.5);
                if (me.en < MAX_EN) me.en = Math.min(MAX_EN, me.en + 3.0);
              }
            } else {
              pStats.idleT = 0;
            }
          } else if (!online) {
            fUpdate(opp, aiInput(opp, me, (vsCom || isTour) ? cpuDiff : 'normal'), me);
          } else {
            // Prediksi kecepatan penuh 1:1 real-speed (anti-slowmo!) + gravitasi lompatan + snap halus
            const pktAge = oppLastPktAt ? (Date.now() - oppLastPktAt) : 999;
            if (pktAge < 180) {
              if (opp.tvx) opp.tx = clamp(opp.tx + opp.tvx * 0.94, STAGE_L, STAGE_R);
              if (opp.ty < GROUND || opp.tvy < 0) {
                opp.ty = Math.min(GROUND, opp.ty + opp.tvy * 0.94);
                opp.tvy += 0.36;
                if (opp.ty >= GROUND) opp.tvy = 0;
              }
            }
            const dxErr = opp.tx - opp.x, dyErr = opp.ty - opp.y;
            if (Math.abs(dxErr) > 44) opp.x = opp.tx; else opp.x += dxErr * 0.76;
            if (Math.abs(dyErr) > 44) opp.y = opp.ty; else opp.y += dyErr * 0.76;
            opp.vx = pktAge < 180 ? opp.tvx : 0;
            opp.vy = pktAge < 180 ? opp.tvy : 0;
            opp.st++; lagUpdate(opp);
            if (opp.state !== 'hurt') opp.flash = 0; else if (opp.flash > 0) opp.flash--;
            if (opp.shield > 0) opp.shield = 60;
          }
          separate(me, opp); updateProjs(); updateFX();
          const curVxSign = Math.abs(me.vx) < 0.15 ? 0 : (me.vx > 0 ? 1 : -1);
          if (online && (me.state !== lastSentState || curVxSign !== lastSentVxSign || (tick - lastSentAt) >= 2)) sendState();
          if (isPractice) {
            clock = 99;
            if (opp.state === 'dizzy' && pStats.testFin) {
              phase = 'finish'; pt = 0; finishWinner = side; me.en = Math.max(me.en, 100); break;
            }
            if (opp.state === 'ko' || me.state === 'ko') { resetPractice(false); break; }
            break;
          }
          if (!online && (opp.state === 'dizzy' || me.state === 'dizzy')) {
            phase = 'finish'; pt = 0; finishWinner = opp.state === 'dizzy' ? side : 1 - side;
            // Isi energi pemenang penuh agar bisa langsung memicu Ultimate Finishing dengan P / K / SUPER!
            FS[finishWinner].en = Math.max(FS[finishWinner].en, 100);
            musicMode = 'calm'; crowdReact('finish'); break;
          }
          if (me.state === 'ko') { if (online) Net.send({ t: 'ko', rd: round }); endRound(1 - side); break; }
          if (!online && opp.state === 'ko') { endRound(side); break; }

          // Di PVP Online: 100% dikendalikan oleh timer otoritatif server ('tick' & 'time') -> NOL loncat ronde mendadak!
          if (!online) {
            const nowMs = Date.now();
            const dtMs = Math.min(80, Math.max(0, nowMs - (lastClockTs || nowMs)));
            lastClockTs = nowMs;
            fightElapsedMs += dtMs;
            clock = Math.max(0, 60 - Math.floor(fightElapsedMs / 1000));
            if (clock <= 0) {
              const w = me.hp > opp.hp ? side : opp.hp > me.hp ? 1 - side : -1;
              endRound(w);
            }
          }
          break;
        }
        case 'finish': {
          if (hitstop > 0) { hitstop--; break; }
          const myInp = me.state === 'dizzy' ? {} : readInput();
          // Di fase HABISI DIA! (dizzy), tombol FINISH / SUPER / SKILL langsung memicu Ultimate Finishing dari jarak manapun!
          if ((myInp.fin || finQueued > 0 || myInp.super || myInp.p1 || myInp.p2 || myInp.p3) && finishWinner === side) {
            launchMyFinisher();
            break;
          }
          fUpdate(me, myInp, opp);
          fUpdate(opp, opp.state === 'dizzy' ? {} : (isPractice ? {} : aiInput(opp, me, (vsCom || isTour) ? cpuDiff : 'normal')), me);
          separate(me, opp); updateProjs(); updateFX();
          if (pt >= 240) {
            if (isPractice) { resetPractice(false); break; }
            const loser = FS[1 - finishWinner];
            loser.hp = 0; loser.state = 'ko'; loser.st = 0; sfx('ko');
            endRound(finishWinner);
          }
          break;
        }
        case 'fatality': {
          if (hitstop > 0) { hitstop--; break; }
          updateFinisherCinematic();
          updateFX(); updateProjs();
          fUpdate(me, {}, opp); fUpdate(opp, {}, me);
          const finMatchDone = oppLeft || me.wins >= 2 || opp.wins >= 2 || round >= 5;
          if (!finMatchDone) {
            if (pt === 145 || pt === 175) sfx('select');
            if (pt === 205) sfx('ok');
          }
          if (pt >= (finMatchDone ? 225 : 235)) {
            if (isPractice) { resetPractice(false); break; }
            if (finMatchDone) finishMatch();
            else { round++; startRound(); }
          }
          break;
        }
        case 'ko': {
          if (hitstop > 0) { hitstop--; break; }
          updateFX();
          if (slowMoT > 0 && (tick & 1)) break;
          updateProjs();
          if (!online) { fUpdate(me, {}, opp); fUpdate(opp, {}, me); } else { fUpdate(me, {}, opp); sendState(); opp.x += (opp.tx - opp.x) * .45; opp.y += (opp.ty - opp.y) * .45; opp.st++; lagUpdate(opp); }
          lagUpdate(me);
          const matchDone = oppLeft || me.wins >= 2 || opp.wins >= 2 || round >= 5;
          if (!matchDone) {
            // Bunyi hitungan 1 -> 2 -> 3 saat jeda menuju ronde berikutnya
            if (pt === 68 || pt === 102) sfx('select');
            if (pt === 136) sfx('ok');
            if (pt >= 172) { round++; startRound(); }
          } else {
            // Jeda selebrasi kemenangan sebelum menu hasil muncul!
            if (pt === 76 && roundW >= 0) {
              FS[roundW].state = 'win'; FS[roundW].st = 0;
              sfx('win');
            }
            if (pt >= 180) finishMatch();
          }
          break;
        }
        case 'end': {
          const items = getEndItems();
          if (pt >= 14) {
            if (hit('up') || hit('left')) { endSel = (endSel + items.length - 1) % items.length; sfx('select'); }
            if (hit('down') || hit('right')) { endSel = (endSel + 1) % items.length; sfx('select'); }
          }
          if (mouse.click) {
            const lay = endBtnLayout(items.length);
            for (let i = 0; i < items.length; i++) {
              const by = lay.y0 + i * lay.step;
              if (mouse.x >= lay.x && mouse.x <= lay.x + lay.w && mouse.y >= by && mouse.y <= by + lay.h) {
                endSel = i; items[i].fn(); break;
              }
            }
          }
          if (hit('ok')) items[endSel].fn();
          break;
        }
      }
    },
    draw() {
      const sx = shake ? rnd(-shake, shake) : 0, sy = shake ? rnd(-shake, shake) : 0;
      const mood = superFreeze > 0 || phase === 'finish' ? 'finish' : phase === 'fatality' ? 'fatality' : 'normal';
      const centerW = ((me.x + opp.x) / 2 - 240) * 0.0255;
      // Render latar 3D murni tanpa model NPC 3D lama — seluruh penonton kini memakai sprite KOF 2D pixel art!
      drawBG(stageName, { camX: camX3d, zoom: camZoom, shakeX: sx, shakeY: sy, mood, fighters: [], projs: [] });

      ctx.save();
      if (shake) ctx.translate(Math.round(sx), Math.round(sy));
      const stagePanPx = typeof getStagePanPx === 'function' ? getStagePanPx(camX3d) : 0;
      if (superFreeze > 0) {
        // ANIME VIDEO CUT-IN SINEMATIK SUPER (Pita Berwarna Aura + Speedlines + Bust Karakter Besar + Nama Jurus!)
        const p = clamp(1 - superFreeze / 26, 0, 1);
        const ease = 1 - Math.pow(1 - Math.min(1, p * 2.4), 3);
        const sig = superActor ? getSignatureLoadout(superActor.id) : { superCols: ['#ff3888', '#ffd848', '#a838ff'], superName: 'SUPER!' };
        const c0 = sig.superCols[0] || '#ff3888', c1 = sig.superCols[1] || '#ffd848', c2 = sig.superCols[2] || '#a838ff';
        const isLeft = !superActor || superActor === FS[0];
        R('rgba(6,4,22,.78)', 0, 0, W, H);
        RR(hGrad(0, 68, W, isLeft ? c0 : '#080c24', c2, isLeft ? '#080c24' : c0), 0, 68, W, 86, 0);
        R(c1, 0, 66, W, 2.5); R(c1, 0, 154, W, 2.5);
        G.save(); G.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 14; i++) {
          const ly = 72 + ((i * 19 + tick * 7) % 78);
          const lx = ((i * 83 + tick * (isLeft ? 22 : -22)) % W + W) % W;
          G.fillStyle = i % 2 ? 'rgba(255,255,255,0.42)' : 'rgba(255,232,128,0.34)';
          G.fillRect(lx, ly, 54 + (i % 3) * 24, i % 3 === 0 ? 2.5 : 1.3);
        }
        G.restore();
        if (superActor) {
          G.save(); G.beginPath(); G.rect(0, 68, W, 86); G.clip();
          const bx = isLeft ? lerp(-60, 96, ease) : lerp(W + 60, W - 96, ease);
          drawCutInBust(superActor.id, bx, 71, 83, isLeft ? 1 : -1, 110);
          G.restore();
          const tx = isLeft ? lerp(W + 80, 294, ease) : lerp(-80, 186, ease);
          TU('★  JURUS PAMUNGKAS  ★', tx, 82, 7.2, '#ffe878', 'center');
          outlined(sig.superName.slice(0, 22), tx, 98, 11.2, '#ffffff', 'center', '#100422');
          TU(superActor.ch.name + '  •  ' + superActor.ch.title.toUpperCase(), tx, 126, 6.2, '#d8f4ff', 'center');
        }
      } else if (phase === 'finish') R('rgba(16,4,22,.32)', 0, 0, W, H);
      else if (phase === 'fatality') {
        const bgC = (finData && finData.info && finData.info.bg) || 'rgba(40,6,14,0.72)';
        R(bgC, 0, 0, W, H);
        // Garis kecepatan sinematik selama Ultimate Finishing (f=0..90)
        if (pt < 92) {
          G.strokeStyle = 'rgba(255,255,255,0.22)'; G.lineWidth = 1.5;
          for (let i = 0; i < 12; i++) {
            const ly = ((i * 23 + tick * 12) % H);
            G.beginPath(); G.moveTo(0, ly); G.lineTo(W, ly); G.stroke();
          }
        }
        if (finData && finData.flashA > 0.02) {
          R('rgba(255,250,230,' + finData.flashA.toFixed(2) + ')', 0, 0, W, H);
        }
      } else if (summonMoodT > 0) {
        // Atmosfer dramatis WAH! saat Summon aktif + Anime Summon Cut-In Bar!
        R(summonMoodCol || 'rgba(18,10,36,0.38)', 0, 0, W, H);
        if (summonMoodT > 46) {
          G.strokeStyle = 'rgba(255,255,255,0.18)'; G.lineWidth = 1.4;
          for (let i = 0; i < 8; i++) {
            const ly = ((i * 34 + tick * 14) % H);
            G.beginPath(); G.moveTo(0, ly); G.lineTo(W, ly); G.stroke();
          }
        }
        if (summonFlash > 0.02) {
          R('rgba(255,252,232,' + summonFlash.toFixed(2) + ')', 0, 0, W, H);
        }
      }

      // Gambar NPC Warlok Indonesia 32-bit terkunci pada posisi stage (stay saat layar bergeser!)
      warlok.draw({ panPx: stagePanPx, zoom: camZoom });

      // Gambar petarung 2D Pixel Art KOF + proyektil + FX + Ultimate Baru dalam koordinat arena lebar!
      ctx.save();
      ctx.translate(stagePanPx, 0);
      const order = [FS[0], FS[1]].sort((a, b) => (a.state === 'ko' || a.state === 'knockdown' ? -1 : 0) - (b.state === 'ko' || b.state === 'knockdown' ? -1 : 0));
      order.forEach(drawFighter);
      projs.forEach(drawProj); remoteProjs.forEach(drawProj);
      drawUltimateStageFX();
      drawFX();
      ctx.restore();
      if (typeof drawStageForeground === 'function') drawStageForeground(stageName, { camX: camX3d, zoom: camZoom, shakeX: sx, shakeY: sy });
      if (impactFlash > 0.02) {
        R('rgba(255,252,240,' + impactFlash.toFixed(2) + ')', 0, 0, W, H);
      }
      ctx.restore();
      drawHUD();
      drawCutInOverlay();
      overlays();
    }
  };

  // ---- HUD ARCADE KOF / NEO GEO SOLID ----
  function sideHUD(f, right) {
    const px = right ? W - 38 : 8, py = 12, ps = 30;
    const supReady = f.en >= 100;
    drawPortrait(f.id, px, py, ps, supReady ? '#ffe048' : '#ffffff');
    // Nama Karakter / Username PvP Online Outlined Tajam + Bintang Kemenangan (★★)
    const tagP = f === me ? (online && cfg.myName ? cfg.myName : '1P') : (online ? (cfg.oppName || '2P') : 'CPU');
    outlinedUI(tagP, right ? W - 8 : 8, 2.0, online ? 6.0 : 6.8, '#ffffff', right ? 'right' : 'left', '#0b1e58');

    // Bar Nyawa Beveled Emas-Putih Tajam + Kilau Atas (Lega di tengah 92px agar tombol II/CHAT/MUSIK bebas dempet!)
    const bx = right ? 286 : 42, bw = 152, by = 12, bh = 11;
    RR('#080c18', bx - 2.5, by - 2.5, bw + 5, bh + 5, 6);
    RR(supReady ? '#ffd84a' : '#eef4ff', bx - 1.2, by - 1.2, bw + 2.4, bh + 2.4, 5);
    RR('#261a24', bx, by, bw, bh, 4);
    const pct = clamp(f.hp / f.maxhp, 0, 1), lpct = clamp(f.lag / f.maxhp, 0, 1);
    const fw = Math.round(bw * pct), lw = Math.round(bw * lpct);
    const hg = right ? hGrad(bx, by, bw, '#e82424', '#ffd020', '#24d63a') : hGrad(bx, by, bw, '#24d63a', '#ffd020', '#e82424');
    if (!right) {
      if (lw > 0) RR('#ff9494', bx, by, lw, bh, 4);
      if (fw > 0) RR(hg, bx, by, fw, bh, 4);
    } else {
      if (lw > 0) RR('#ff9494', bx + bw - lw, by, lw, bh, 4);
      if (fw > 0) RR(hg, bx + bw - fw, by, fw, bh, 4);
    }
    RR('rgba(255,255,255,0.28)', bx + 2, by + 1, bw - 4, 3.2, 2);

    // Nama Karakter Font UI Tegas & Bersih (anti-dempet!) + Bintang Kemenangan (★★)
    outlinedUI(f.ch.name, right ? bx + bw : bx, by + 13.8, 6.8, '#ffffff', right ? 'right' : 'left', '#0b1c54');
    const starStr = (f.wins >= 1 ? '★' : '☆') + (f.wins >= 2 ? '★' : '☆');
    TU(starStr, right ? bx : bx + bw, by + 12.8, 8.4, '#ffe44a', right ? 'left' : 'right');

    // Bar Energi / Mana Super (0..200) — berjarak lega dari Bar Tangkis!
    const ex = right ? 358 : 42, ew = 80, ey = by + 24.5;
    RR('#080c18', ex - 1.2, ey - 1.2, ew + 2.4, 6.4, 3); RR('#182442', ex, ey, ew, 4, 2);
    const ef = Math.round(ew * clamp(f.en / MAX_EN, 0, 1));
    if (ef > 0) RR(supReady ? '#ffe038' : '#3ca8ff', right ? ex + ew - ef : ex, ey, ef, 4, 2);
    R('#000', ex + ew / 2, ey, 1.5, 4);
    outlinedUI('⚡' + Math.floor(f.en), right ? ex - 4 : ex + ew + 4, ey - 0.8, 4.8, supReady ? '#ffe44a' : '#9eeeff', right ? 'right' : 'left', '#081638');

    // Bar Blok / Tangkis tepat di bawah Bar Mana dengan jarak vertikal lega (0 dempet!)
    const gv = f.guard == null ? MAX_GUARD : f.guard;
    const gPct = clamp(gv / (f.maxGuard || MAX_GUARD), 0, 1);
    const gy = ey + 8.0, gh = 3.6;
    const gBroken = f.guardBroken > 0 || gv <= 0;
    const gCol = gBroken ? (tick % 12 < 6 ? '#ff4858' : '#ff98a0') : (gPct < 0.25 ? '#ff5864' : (gPct < 0.5 ? '#ffd848' : '#4ef2ff'));
    RR('#080c18', ex - 1.0, gy - 1.0, ew + 2.0, gh + 2.0, 2.5);
    RR('#121c34', ex, gy, ew, gh, 2);
    const gf = Math.round(ew * gPct);
    if (gf > 0) RR(gCol, right ? ex + ew - gf : ex, gy, gf, gh, 2);
    outlinedUI(gBroken ? 'PECAH' : ('🛡' + Math.round(gv)), right ? ex - 4 : ex + ew + 4, gy - 0.7, 4.6, gCol, right ? 'right' : 'left', '#081638');

    // Indikator Ping Sinyal HANYA muncul di mode PVP Online!
    if (online) {
      const pInfo = f === me
        ? (typeof Net !== 'undefined' && typeof Net.getPingInfo === 'function' ? Net.getPingInfo() : null)
        : (typeof Net !== 'undefined' && typeof Net.pingToInfo === 'function' ? Net.pingToInfo(f.netPing != null ? f.netPing : null) : null);
      drawPingBadge(right ? W - 56 : 8, gy + 5.8, 48, 11.5, pInfo);
    }

    const rdyX = (!right && isPractice && pStats.showMenu) ? 118 : (right ? W - 60 : 60);
    if (supReady && tick % 30 < 20) TU('SUPER SIAP!', rdyX, gy + 7.5, 5.2, '#ffe860', right ? 'right' : 'left');
    if (f === me && isFinisherReady() && tick % 20 < 14) {
      TU(isMobileUI() ? 'FINISH SIAP!' : '[G] FINISHING SIAP!', rdyX, gy + 15.0, 5.3, '#ff7848', right ? 'right' : 'left');
    }

    // Combo Counter kuning retro besar (turun rapi di bawah panel praktik agar tidak bertabrakan!)
    if (f.combo >= 2) {
      const cy = (isPractice && pStats.showMenu) ? 92 : 71;
      outlined(f.combo + ' HITS!', right ? W - 44 : 44, cy, 11, '#ffe44a', right ? 'right' : 'left', '#1a2040');
    }
  }
  function drawDesktopSkillDock() {
    if (isMobileUI() || isPausedUI() || (phase !== 'fight' && phase !== 'finish')) return;
    const p1 = me.powers && me.powers[0], p2 = me.powers && me.powers[1];
    if (!p1 || !p2) return;
    const sm = me.summon || (typeof getSummonSkill === 'function' ? getSummonSkill(me.id) : null);
    const sumId = sm && typeof _SUMMON_VFX_MAP !== 'undefined' ? _SUMMON_VFX_MAP[sm.kind] : null;
    const supId = (typeof SUPER_VFX_MAP !== 'undefined' && SUPER_VFX_MAP[me.id]) || p1.id;
    const sig = typeof getSignatureLoadout === 'function' ? getSignatureLoadout(me.id) : null;
    const cd1 = (me.skillCd && me.skillCd[0]) || 0;
    const cd2 = (me.skillCd && me.skillCd[1]) || 0;
    const cdSum = me.sumCd || 0;
    const smCost = (sm && sm.cost) || 75;
    const finOn = isFinisherReady();
    const slots = [
      { key: 'U', vfx: p1.id, col: p1.col || '#ff9828', ready: cd1 <= 0 && me.en >= p1.cost, cd: cd1, cost: p1.cost },
      { key: 'I', vfx: p2.id, col: p2.col || '#28a8ff', ready: cd2 <= 0 && me.en >= p2.cost, cd: cd2, cost: p2.cost },
      { key: 'O', vfx: sumId, col: (sm && sm.col) || '#38e898', ready: cdSum <= 0 && me.en >= smCost, cd: cdSum, cost: smCost },
      { key: 'F', vfx: supId, col: (sig && sig.superCols && sig.superCols[1]) || '#e868ff', ready: me.en >= 100, cd: 0, cost: 100 },
      { key: 'G', vfx: 'ult_' + me.id, col: '#ff4828', ready: finOn, cd: 0, cost: 'FIN' }
    ];
    const startX = 8, startY = 235, sw = 28, sh = 28, gap = 6;
    RR('rgba(6,11,24,0.72)', startX - 3, startY - 3, slots.length * sw + (slots.length - 1) * gap + 6, sh + 6, 7, 'rgba(255,220,120,0.32)', 1);
    slots.forEach((sl, idx) => {
      const x = startX + idx * (sw + gap), y = startY;
      const border = sl.ready ? sl.col : 'rgba(120,145,185,0.45)';
      RR(sl.ready ? 'rgba(18,28,54,0.94)' : 'rgba(10,14,28,0.86)', x, y, sw, sh, 5, border, sl.ready ? 1.5 : 1);
      if (sl.ready) {
        G.save(); G.globalAlpha = 0.22;
        RR(sl.col, x + 1, y + 1, sw - 2, sh - 2, 4);
        G.restore();
      }
      const sp = sl.vfx && typeof VfxSprites !== 'undefined' ? VfxSprites[sl.vfx] : null;
      if (sp && sp.width) {
        G.save();
        if (!sl.ready) G.globalAlpha = 0.42;
        G.imageSmoothingEnabled = true;
        const pad = 4, boxSz = sw - pad * 2;
        const sc = Math.min(boxSz / sp.width, boxSz / sp.height);
        const dw = sp.width * sc, dh = sp.height * sc;
        G.drawImage(sp, x + (sw - dw) * 0.5, y + (sh - dh) * 0.5 - 1, dw, dh);
        G.restore();
      }
      // Badge tombol keyboard di pojok kiri atas & biaya/cooldown di bawah
      RR('rgba(6,10,22,0.88)', x + 1, y + 1, 9, 8, 2);
      TU(sl.key, x + 5.5, y + 2.2, 4.8, sl.ready ? '#ffe878' : '#8fa4c8', 'center', null);
      if (sl.cd > 0) {
        RR('rgba(8,10,22,0.68)', x + 1, y + 1, sw - 2, sh - 2, 4);
        outlined(Math.ceil(sl.cd / 60) + 's', x + sw * 0.5, y + 9, 7.5, '#ff8a78', 'center', '#080c18');
      } else {
        TU(String(sl.cost), x + sw - 2, y + sh - 7.5, 4.8, sl.ready ? '#fff098' : '#7c90b4', 'right', null);
      }
    });
  }
  function drawPracticeHUD() {
    if (!isPractice || (phase !== 'fight' && phase !== 'finish')) return;
    // Tombol HIDE / MUNCULKAN mini tepat DI BAWAH Bar Blok (y: 54..66 — 0 tumpang tindih HUD!)
    RR(pStats.showMenu ? 'rgba(42,18,46,0.86)' : 'rgba(14,30,62,0.88)', 426, 54, 48, 12, 3.5, pStats.showMenu ? '#ff96c0' : '#78e8ff', 1);
    TU(pStats.showMenu ? '✕ HIDE' : '👁 MENU', 450, 57.2, 4.1, pStats.showMenu ? '#ffd0e4' : '#b8f4ff', 'center', null);
    if (!pStats.showMenu) return;

    // Panel Kiri Ramping tepat DI BAWAH Bar Blok (y: 54..88)
    RR('rgba(8,14,32,0.74)', 6, 54, 108, 34, 4.5, 'rgba(216,120,255,0.75)', 1);
    TU('HIT ' + pStats.lastDmg.toFixed(1) + (pStats.lastTag ? ' ' + pStats.lastTag : '') + '  •  CMB ' + pStats.comboHits, 10, 57.5, 4.2, pStats.lastTag === 'CRIT!' ? '#ffe44a' : '#8ee8ff', 'left', null);
    TU('MAX ' + pStats.maxCombo + '  •  TOT ' + Math.round(pStats.totalDmg), 10, 67.0, 4.2, '#78ffb8', 'left', null);
    TU('JURUS: ' + String(pStats.lastMove || '-').slice(0, 15), 10, 76.5, 4.0, '#e6f0ff', 'left', null);

    // Panel Kanan Ramping tepat DI BAWAH Bar Blok (y: 54..81)
    const dmLbl = pStats.dummyMode === 'stand' ? 'BOT:DIAM' : (pStats.dummyMode === 'block' ? 'BOT:BLOK' : 'BOT:CPU');
    const dmCol = pStats.dummyMode === 'stand' ? '#58e0ff' : (pStats.dummyMode === 'block' ? '#ffe058' : '#ff6868');
    RR('rgba(10,18,40,0.84)', 358, 54, 64, 12, 3.5, dmCol, 1);
    TU(dmLbl, 390, 57.2, 4.1, dmCol, 'center', null);

    RR(pStats.testFin ? 'rgba(130,28,16,0.90)' : 'rgba(42,16,24,0.84)', 358, 69, 37, 12, 3.5, '#ff7848', 1);
    TU('HP20%', 376.5, 72.2, 3.9, '#ffd088', 'center', null);
    RR('rgba(12,34,54,0.84)', 398, 69, 37, 12, 3.5, '#48f0a8', 1);
    TU('EN MAX', 416.5, 72.2, 3.9, '#8effc8', 'center', null);
    RR('rgba(28,22,52,0.84)', 438, 69, 36, 12, 3.5, '#b8c8ff', 1);
    TU('RESET', 456, 72.2, 3.9, '#e6f0ff', 'center', null);
  }
  function drawHUD() {
    sideHUD(FS[0], false); sideHUD(FS[1], true);
    // Timer Retro Biru-Putih (∞ di mode Praktik) + 3 Tombol Berjarak Lega (II Pause, CHAT Taunt, 🔊/🔇 Silent BGM)
    outlined(isPractice ? '∞' : String(Math.max(0, clock)), 240, 6, 16.5, (!isPractice && clock <= 10) ? '#ff4a4a' : '#ffffff', 'center', '#1634a8');
    const bgmOff = typeof isBgmMuted === 'function' && isBgmMuted();
    RR('#162044', 197, 28, 22, 13, 4, '#dfeaff', 1); TU('II', 208, 30.8, 6.5, '#fff', 'center', null);
    RR('#1c7c94', 224, 28, 30, 13, 4, '#dfeaff', 1); TU('CHAT', 239, 30.8, 6.0, '#fff', 'center', null);
    RR(bgmOff ? '#6a1824' : '#1b5a4e', 259, 28, 24, 13, 4, bgmOff ? '#ff7878' : '#78ffd0', 1);
    TU(bgmOff ? '🔇' : '🔊', 271, 30.4, 6.8, bgmOff ? '#ffa8a8' : '#b8ffe8', 'center', null);

    drawPracticeHUD();
    if (isTour && cfg.tourRoundLabel) {
      RR('rgba(16,22,48,0.82)', 186, 44, 108, 12, 3.5, '#ffd454', 1);
      TU('🏆 ' + cfg.tourRoundLabel, 240, 47.2, 4.3, '#ffe868', 'center', null);
    }
    drawDesktopSkillDock();

    const drawCompactBanner = (txt, bg, border, col, stroke, alpha) => {
      const clean = String(txt || '').slice(0, 28);
      G.save();
      if (alpha != null) G.globalAlpha = alpha;
      G.font = '800 6px "Segoe UI",system-ui,sans-serif';
      const tw = G.measureText ? G.measureText(clean).width : clean.length * 4.5;
      const bw = clamp(Math.round(tw + 26), 104, 224);
      const bx = Math.round(240 - bw / 2);
      RR(bg, bx, 46, bw, 14, 5, border, 1.3);
      if (stroke) outlined(clean, 240, 49.4, 5.8, col, 'center', stroke);
      else TU(clean, 240, 49.6, 5.5, col, 'center', null);
      G.restore();
    };
    if (summonBannerT > 0) {
      drawCompactBanner(summonBanner, 'rgba(10,18,40,.92)', summonBannerCol || '#ffd848', '#fff8c8', '#221004');
    } else if (typeof bgmBannerT !== 'undefined' && bgmBannerT > 0 && typeof getCurrentBGM === 'function') {
      const tr = getCurrentBGM();
      drawCompactBanner('♪ ' + tr.name, 'rgba(10,18,40,.90)', '#58e0ff', '#96f4ff', null, Math.min(1, bgmBannerT / 30));
    }
  }
  function overlays() {
    if (phase === 'vs') {
      // LAYAR VS SCREEN DRAMATIS MERAH VS BIRU + API VS (PERSIS REFERENSI #2!)
      drawSplitRedBlue(true);
      const slide = Math.max(0, 1 - pt / 14);
      const s0 = getSignatureLoadout(FS[0].id), s1 = getSignatureLoadout(FS[1].id);
      const vsPose0 = pt < 24 ? 'taunt' : (pt >= 34 && pt < 56 ? 'punch' : 'idle');
      const vsPose1 = pt < 24 ? 'taunt' : (pt >= 46 && pt < 68 ? 'punch' : 'idle');
      const vsSt0 = pt < 24 ? pt : (pt >= 34 && pt < 56 ? pt - 34 : tick);
      const vsSt1 = pt < 24 ? pt : (pt >= 46 && pt < 68 ? pt - 46 : tick);
      drawAnimatedBust(FS[0].id, 110 - slide * 70, 205, 166, 1, vsPose0, vsSt0, { clipW: 210, seed: 31, auraCol: 'rgba(255,84,48,0.34)' });
      drawAnimatedBust(FS[1].id, 370 + slide * 70, 205, 166, -1, vsPose1, vsSt1, { clipW: 210, seed: 47, auraCol: 'rgba(56,178,255,0.34)' });

      // Emblem VS Raksasa Berapi di Tengah!
      const vsPulse = 1 + Math.sin(tick * 0.25) * 0.04;
      G.save(); G.translate(240, 110); G.scale(vsPulse, vsPulse);
      // Lidah api merah-oranye di belakang huruf VS
      for (let i = -3; i <= 3; i++) {
        const fh = 16 + Math.sin(tick * 0.35 + i * 1.5) * 6;
        G.fillStyle = i % 2 ? '#ff4a18' : '#ffb820';
        G.beginPath(); G.moveTo(i * 11 - 8, -10); G.lineTo(i * 11, -24 - fh); G.lineTo(i * 11 + 8, -10); G.closePath(); G.fill();
      }
      outlined('VS', 0, -20, 34, '#ffe038', 'center', '#9a1408');
      outlined('VS', 0, -23, 34, '#fff4a8', 'center', null);
      G.restore();

      // Pita Nama Miring Merah (1P) & Biru (CPU/2P) + Nama Jurus Pamungkas
      const drawVSPlate = (x, y, w, c1, c2, name, sub, skills) => {
        G.fillStyle = '#080c18'; G.fillRect(x - 1, y - 1, w + 2, 22);
        G.fillStyle = hGrad(x, y, w, c1, c2); G.fillRect(x, y, w, 20);
        G.fillStyle = 'rgba(255,255,255,0.28)'; G.fillRect(x, y, w, 3);
        outlined(name, x + w / 2, y + 4.5, 9.5, '#ffffff', 'center', '#080c18');
        TU(sub, x + w / 2, y + 24, 6.2, '#ffe888', 'center');
        TU(skills, x + w / 2, y + 34, 5.4, '#b8e8ff', 'center');
      };
      const mobVS = isMobileUI();
      const n0 = online ? ((FS[0] === me ? cfg.myName : cfg.oppName) || FS[0].ch.name) + ' (' + FS[0].ch.name + ')' : FS[0].ch.name;
      const n1 = online ? ((FS[1] === me ? cfg.myName : cfg.oppName) || FS[1].ch.name) + ' (' + FS[1].ch.name + ')' : FS[1].ch.name;
      drawVSPlate(20, 206, 186, '#e8222a', '#9c0c14', n0, s0.superName, (mobVS ? '' : '[U] ') + FS[0].powers[0].name + (mobVS ? ' • ' : ' • [I] ') + FS[0].powers[1].name);
      drawVSPlate(274, 206, 186, '#1868e8', '#0c2c9c', n1, s1.superName, (mobVS ? '' : '[U] ') + FS[1].powers[0].name + (mobVS ? ' • ' : ' • [I] ') + FS[1].powers[1].name);

      RR('rgba(8,14,30,.85)', 120, 251, 240, 14, 6, 'rgba(255,212,100,.45)', 1);
      TU((STAGE_NAMES[stageName] || 'ARENA NUSANTARA') + (mobVS ? '  •  SENTUH LAYAR LANJUT' : '  •  ENTER / KLIK LANJUT'), 240, 254.5, 5.4, '#ffe890', 'center', null);
    } else if (phase === 'intro') {
      // ===== ANIMASI MULAI RONDE 1, 2, 3 (FINAL) & LAGA! GAYA ARCADE SINEMATIK =====
      const isFinalRd = !isPractice && (round >= 3 || (me.wins === 1 && opp.wins === 1));
      const rdTheme = isPractice
        ? { c1: '#2e1058', c2: '#6e1cb8', bd: '#e490ff', glow: '#c858ff', title: 'MODE PRAKTIK', sub: 'BEBAS LATIH KOMBO, SKILL & FINISHING', num: '∞' }
        : isFinalRd
        ? { c1: '#620810', c2: '#c81422', bd: '#ffe458', glow: '#ff4438', title: 'RONDE FINAL!', sub: 'RONDE ' + round + '  •  PENENTUAN JUARA NUSANTARA!', num: String(round) }
        : round === 2
        ? { c1: '#5a1e04', c2: '#c45208', bd: '#ffe066', glow: '#ff9428', title: 'RONDE 2', sub: 'PERTARUNGAN MEMANAS  •  SIAPKAN KUDA-KUDA!', num: '2' }
        : { c1: '#0a2058', c2: '#1454b8', bd: '#58f0ff', glow: '#2ce8ff', title: 'RONDE 1', sub: 'BABAK PEMBUKA  •  TUNJUKKAN JURUSMU!', num: '1' };

      if (pt < 60) {
        // Fase 1: Pita Sinematik + Watermark Angka Ronde + Slam Judul + Pill SIAP!
        const inP = easeOutCubic(clamp(pt / 11, 0, 1));
        const outP = pt > 52 ? clamp((pt - 52) / 8, 0, 1) : 0;
        const hasScore = !isPractice && round >= 2;
        const fullBarH = hasScore ? 70 : 54;
        const barH = Math.round(fullBarH * inP * (1 - outP * 0.72));
        const cy = 108;
        const barTop0 = cy - fullBarH / 2;

        G.save();
        G.globalAlpha = (1 - outP * 0.85);
        // Pita gelap bergradien simetris + garis tepi neon atas & bawah
        G.fillStyle = hGrad(0, cy - barH / 2, W, 'rgba(4,8,20,0.92)', rdTheme.c2, 'rgba(4,8,20,0.92)');
        G.fillRect(0, cy - barH / 2, W, barH);
        // Garis kilat neon melesat dari kiri & kanan
        const lineW = Math.round(W * easeOutCubic(clamp(pt / 14, 0, 1)));
        R(rdTheme.bd, Math.round((W - lineW) / 2), cy - barH / 2, lineW, 2.2);
        R(rdTheme.bd, Math.round((W - lineW) / 2), cy + barH / 2 - 2.2, lineW, 2.2);

        // Speedlines lembut + watermark angka ronde di dalam pita (di-clip agar tidak keluar pita)
        G.save();
        G.beginPath(); G.rect(0, cy - barH / 2 + 2, W, Math.max(0, barH - 4)); G.clip();
        G.fillStyle = 'rgba(255,255,255,0.12)';
        for (let k = 0; k < 10; k++) {
          const sy = barTop0 + 5 + k * ((fullBarH - 10) / 10);
          const sw = 38 + (k % 3) * 28;
          const sx = ((k * 97 + pt * (k % 2 ? 14 : -14)) % (W + 120) + (W + 120)) % (W + 120) - 60;
          G.fillRect(sx, sy, sw, 1.5);
        }
        G.globalAlpha *= 0.12 * inP * (1 - outP);
        outlined(rdTheme.num, 240, cy - 24, 48, rdTheme.bd, 'center', null);
        G.restore();

        // Judul utama RONDE 1 / 2 / FINAL masuk dengan slam elastis (baris pertama di dalam pita)
        const slam = easeOutBack(clamp(pt / 14, 0, 1));
        const sc = (1.55 - 0.55 * Math.min(1.06, slam)) * (1 + outP * 0.22);
        G.save();
        G.translate(240, barTop0 + 18);
        G.scale(sc, sc);
        outlined(rdTheme.title, 0, -10, 20, '#ffffff', 'center', rdTheme.c1);
        outlined(rdTheme.title, 0, -11.5, 20, isFinalRd ? '#ffe858' : '#ffffff', 'center', '#081430');
        // Efek kilau cahaya menyapu judul pada pt 14..34
        if (pt >= 14 && pt <= 34) {
          const shX = -100 + ((pt - 14) / 20) * 200;
          G.fillStyle = 'rgba(255,255,255,0.34)';
          G.beginPath(); G.moveTo(shX, -14); G.lineTo(shX + 16, -14); G.lineTo(shX + 5, 10); G.lineTo(shX - 11, 10); G.closePath(); G.fill();
        }
        G.restore();

        // Sub-judul (baris kedua) & papan skor ronde (baris ketiga, hanya Ronde 2+) — jarak vertikal lega, tidak berdempet
        if (pt >= 8 && pt < 54) {
          const subA = clamp((pt - 8) / 8, 0, 1) * (1 - outP);
          G.save();
          G.globalAlpha *= subA;
          TU(rdTheme.sub, 240, barTop0 + 36, 5.6, '#ffe898', 'center');
          if (hasScore) {
            RR('rgba(6,12,28,0.88)', 186, barTop0 + 49, 108, 13, 5, rdTheme.bd, 1);
            TU('SKOR:  ' + FS[0].wins + '  -  ' + FS[1].wins, 240, barTop0 + 52.2, 5.4, '#ffffff', 'center', null);
          }
          G.restore();
        }

        // Pill "SIAP!" terpisah di BAWAH pita (jarak 10px dari pita, tidak menempel teks lain) menjelang LAGA!
        if (pt >= 32 && pt < 57) {
          const sp = easeOutBack(clamp((pt - 32) / 9, 0, 1));
          const pulse = 1 + Math.sin((pt - 32) * 0.5) * 0.04;
          G.save();
          G.translate(240, barTop0 + fullBarH + 18);
          G.scale(sp * pulse, sp * pulse);
          RR(vGrad(-46, -8, 16, '#ffd848', '#d47008'), -46, -8, 92, 16, 6, '#ffffff', 1.3);
          R('#7a3200', -37, -2, 4, 4);
          R('#7a3200', 33, -2, 4, 4);
          TU('SIAP!', 0, -3.4, 7.0, '#1c0c00', 'center', null);
          G.restore();
        }
        G.restore();
      } else {
        // Fase 2 (pt >= 60): LEDAKAN SINEMATIK "LAGA!" / "LATIHAN!" + SHOCKWAVE + PARTIKEL!
        const fp = pt - 60;
        const fadeOut = fp > 24 ? clamp(1 - (fp - 24) / 16, 0, 1) : 1;
        const cy = 112;

        // Kilat putih-emas sekejap saat fp 0..7
        if (fp < 8) {
          G.fillStyle = `rgba(255,244,188,${(1 - fp / 8) * 0.52})`;
          G.fillRect(0, 0, W, H);
        }

        G.save();
        G.globalAlpha = fadeOut;

        // 2 Cincin Shockwave membesar dari pusat
        if (fp < 24) {
          const r1 = 18 + fp * 9.5;
          const r2 = 8 + fp * 6.4;
          G.strokeStyle = `rgba(255,224,88,${(1 - fp / 24) * 0.85})`; G.lineWidth = 3.2;
          G.beginPath(); G.arc(240, cy, r1, 0, Math.PI * 2); G.stroke();
          G.strokeStyle = `rgba(255,82,42,${(1 - fp / 24) * 0.72})`; G.lineWidth = 2.0;
          G.beginPath(); G.arc(240, cy, r2, 0, Math.PI * 2); G.stroke();
        }

        // Garis percikan radial memancar dari tengah
        if (fp < 22) {
          const aSpark = 1 - fp / 22;
          for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2 + 0.14;
            const d0 = 22 + fp * 5.2, d1 = d0 + 18 + (k % 3) * 8;
            G.strokeStyle = k % 2 ? `rgba(255,232,96,${aSpark})` : `rgba(255,90,48,${aSpark})`;
            G.lineWidth = k % 2 ? 2.4 : 1.6;
            G.beginPath();
            G.moveTo(240 + Math.cos(ang) * d0, cy + Math.sin(ang) * d0 * 0.55);
            G.lineTo(240 + Math.cos(ang) * d1, cy + Math.sin(ang) * d1 * 0.55);
            G.stroke();
          }
        }

        // Pita api merah-emas menyala simetris di belakang teks LAGA!
        const stripH = Math.round(46 * (fp < 6 ? (0.4 + fp * 0.1) : 1) * fadeOut);
        G.fillStyle = hGrad(0, cy - stripH / 2, W, 'rgba(40,4,8,0.12)', 'rgba(235,64,20,0.92)', 'rgba(40,4,8,0.12)');
        G.fillRect(0, cy - stripH / 2, W, stripH);
        R('#ffe458', 0, cy - stripH / 2, W, 2);
        R('#ffe458', 0, cy + stripH / 2 - 2, W, 2);

        // Teks LAGA! / LATIHAN! dengan impact slam kuat + sedikit getar awal
        const slamF = fp < 10 ? (1.82 - easeOutCubic(fp / 10) * 0.82) : (1.0 + Math.sin(fp * 0.4) * 0.025);
        const jx = fp < 6 ? rnd(-2.5, 2.5) : 0;
        const jy = fp < 6 ? rnd(-2.0, 2.0) : 0;
        const goTxt = isPractice ? 'LATIHAN!' : 'LAGA!';
        G.save();
        G.translate(240 + jx, cy + jy);
        G.scale(slamF, slamF);
        outlined(goTxt, 0, -15, 28, '#ff2c18', 'center', '#ffffff');
        outlined(goTxt, 0, -17, 28, '#ffe858', 'center', '#780804');
        G.restore();

        G.restore();
      }
    } else if (phase === 'finish') {
      const fName = getFinisherInfo(FS[finishWinner].id).name;
      if (tick % 24 < 18) outlined('HABISI DIA!', 240, 74, 20, '#ff2a2a', 'center', '#ffe45a');
      RR('rgba(14,8,28,.88)', 58, 104, 364, 26, 6, '#ffd848', 1.4);
      TU('ULTIMATE FINISHING: ' + fName, 240, 108, 6.8, '#ffe868', 'center');
      TU(isMobileUI() ? 'TEKAN TOMBOL [FINISH] YANG BERKOBAR!' : 'TEKAN TOMBOL [FINISH / G] (ATAU P / K / U / I / O / F)!', 240, 119, 5.6, '#ffffff', 'center');
    } else if (phase === 'fatality') {
      const fin = finData && finData.info ? finData.info : getFinisherInfo(FS[finishWinner].id);
      const finMatchDone = oppLeft || me.wins >= 2 || opp.wins >= 2 || round >= 5;
      if (pt > 72 && (finMatchDone || pt < 142)) {
        outlined('PAMUNGKAS!', 240, 72, 22, '#ffe45a', 'center', '#a81018');
        TU(fin.name + '  •  ' + FS[finishWinner].ch.name + ' MENANG TELAK!', 240, 104, 7.6, '#ffffff', 'center');
      } else if (!finMatchDone && pt >= 142) {
        const cdNum = pt < 175 ? 1 : (pt < 205 ? 2 : 3);
        const cdP = clamp(((pt - 142) % 30) / 10, 0, 1);
        const sc = 1.45 - easeOutBack(cdP) * 0.45;
        RR('rgba(8,14,34,0.86)', 136, 84, 208, 72, 8, '#ffe066', 1.4);
        TU('RONDE ' + (round + 1) + ' DIMULAI DALAM HITUNGAN', 240, 92, 5.6, '#8ee8ff', 'center');
        G.save(); G.translate(240, 126); G.scale(sc, sc);
        outlined(String(cdNum), 0, -14, 24, cdNum === 3 ? '#78ffb8' : '#ffe458', 'center', '#102048');
        G.restore();
      }
    } else if (phase === 'ko') {
      const matchDone = oppLeft || me.wins >= 2 || opp.wins >= 2 || round >= 5;
      if (pt > 10 && pt < (matchDone ? 74 : 66)) {
        const txt = roundW < 0 ? 'SERI!' : (oppLeft ? 'LAWAN KABUR!' : 'K.O.');
        outlined(txt, 240, 86, oppLeft ? 16 : 30, '#ff4232', 'center', '#fff');
        if (roundW >= 0 && !oppLeft) {
          TU(FS[roundW].ch.name + ' MENANG RONDE!', 240, 128, 9.5, '#ffe45a', 'center');
          if (FS[roundW].hp >= FS[roundW].maxhp) TU('KEMENANGAN SEMPURNA!', 240, 144, 8.5, '#7affd0', 'center');
        }
      } else if (!matchDone && pt >= 66) {
        // Jeda pergantian ronde berikut + hitungan 1, 2, 3 yang jelas!
        const cdNum = pt < 102 ? 1 : (pt < 136 ? 2 : 3);
        const localT = pt < 102 ? (pt - 66) : (pt < 136 ? (pt - 102) : (pt - 136));
        const sc = 1.55 - Math.min(1.06, easeOutBack(clamp(localT / 11, 0, 1))) * 0.55;
        RR('rgba(8,14,34,0.88)', 132, 80, 216, 82, 9, '#58e8ff', 1.5);
        TU('BERSIAP MENUJU RONDE ' + (round + 1), 240, 88, 6.2, '#ffe458', 'center');
        TU('SKOR SEMENTARA:  ' + FS[0].wins + '  -  ' + FS[1].wins, 240, 100, 5.2, '#b8e8ff', 'center', null);
        // Lingkaran angka 1, 2, 3 berdenyut di tengah
        G.save(); G.translate(240, 129); G.scale(sc, sc);
        G.fillStyle = cdNum === 3 ? 'rgba(40,200,110,0.22)' : 'rgba(255,212,72,0.18)';
        G.beginPath(); G.arc(0, 0, 18, 0, Math.PI * 2); G.fill();
        G.strokeStyle = cdNum === 3 ? '#68ffaa' : '#ffe458'; G.lineWidth = 2;
        G.beginPath(); G.arc(0, 0, 18, 0, Math.PI * 2); G.stroke();
        outlined(String(cdNum), 0, -12, 22, cdNum === 3 ? '#78ffb8' : '#ffe858', 'center', '#0c1c48');
        G.restore();
        // 3 titik progres hitungan 1 - 2 - 3
        for (let k = 1; k <= 3; k++) {
          const onDot = k <= cdNum;
          G.fillStyle = onDot ? (cdNum === 3 ? '#68ffaa' : '#ffe458') : 'rgba(255,255,255,0.22)';
          G.beginPath(); G.arc(240 + (k - 2) * 14, 154, 3.2, 0, Math.PI * 2); G.fill();
        }
      } else if (matchDone && pt >= 74) {
        // Jeda selebrasi kemenangan sebelum kartu menu hasil muncul!
        const winF = (oppLeft || me.wins > opp.wins) ? me : (opp.wins > me.wins ? opp : (roundW >= 0 ? FS[roundW] : me));
        const celP = easeOutCubic(clamp((pt - 74) / 14, 0, 1));
        G.save();
        G.globalAlpha = celP;
        RR('rgba(8,14,34,0.86)', 106, 62, 268, 36, 8, '#ffd84a', 1.5);
        outlined('★ ' + winF.ch.name + ' MEMENANGKAN LAGA! ★', 240, 69, 8.6, '#ffe868', 'center', '#381200');
        TU('MENYIAPKAN HASIL PERTANDINGAN...', 240, 84, 5.2, '#b8e8ff', 'center', null);
        G.restore();
      }
    } else if (phase === 'end') {
      const isDraw = !resultWin && me.wins === opp.wins;
      const winF = resultWin ? me : opp;
      const borderCol = resultWin ? '#ffd84a' : (isDraw ? '#68c8ff' : '#ff5a5a');
      const items = getEndItems();
      const lay = endBtnLayout(items.length);
      const pop = easeOutBack(animP(pt, 0, 14));
      const cut = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '\u2026' : s; };

      // Menu hasil ringkas 246x144 tepat di tengah layar (pusat 240,135) — arena & pemenang tetap terlihat lega!
      dim(.46);
      withUIAnim(easeOutCubic(animP(pt, 0, 12)), 0, (1 - Math.min(1, pop)) * 12, 0.92 + Math.min(1.03, pop) * 0.08, 240, 135, () => {
        box(117, 63, 246, 144, borderCol);

        // Pita header ramping (238x23)
        RR(vGrad(121, 67, 23, resultWin ? '#e88a12' : (isDraw ? '#2058a8' : '#a81c24'), resultWin ? '#8a3404' : (isDraw ? '#0c2458' : '#580a10')), 121, 67, 238, 23, 5, borderCol, 1.1);
        const headTxt = resultWin ? '\u2605  KEMENANGAN!  \u2605' : (isDraw ? 'PERTANDINGAN SERI' : 'KALAH!');
        outlined(headTxt, 240, 69, 8.8, resultWin ? '#fff088' : (isDraw ? '#c8ecff' : '#ffd0d0'), 'center', '#1c0804');
        const subTxt = surrenderBy === side
          ? 'KAMU MENYERAH (SURRENDER)'
          : surrenderBy === 1 - side
          ? 'LAWAN MENYERAH \u2014 KAMU MENANG!'
          : fatalityDone
          ? 'PAMUNGKAS: ' + getFinisherInfo(FS[finishWinner].id).name
          : (oppLeft ? 'LAWAN MENINGGALKAN ARENA' : (resultWin ? 'MENANG DI ' + (STAGE_SHORT[stageName] || 'ARENA') + '!' : 'BALAS KEKALAHANMU!'));
        TU(cut(subTxt, 42), 240, 81.2, 4.1, '#ffffff', 'center', null);

        // Panel kiri mini: showcase pemenang (68x102)
        RR('rgba(10,18,38,.92)', 123, 93, 68, 102, 5, resultWin ? 'rgba(255,212,84,.65)' : 'rgba(130,175,240,.45)', 1.1);
        G.fillStyle = 'rgba(0,0,0,0.46)';
        G.beginPath(); G.ellipse(157, 165, 17, 3.2, 0, 0, Math.PI * 2); G.fill();
        drawKofSprite(winF.id, 157, 163, 1, 'win', pt, { h: 58, seed: 0 });
        RR(hGrad(126, 168, 62, resultWin ? '#e8222a' : '#1868e8', resultWin ? '#980c14' : '#0c2c9c'), 126, 168, 62, 12, 3, '#fff4b8', 0.8);
        outlined(cut(winF.ch.name, 9), 157, 170.5, 5.0, '#ffffff', 'center', '#080c18');
        TU(isDraw ? 'SERI' : (resultWin ? '\u2605 PEMENANG \u2605' : '\u2605 JUARA \u2605'), 157, 184, 4.0, '#ffe468', 'center', null);

        // Panel kanan atas mini: papan skor (161x31)
        RR('rgba(10,18,38,.92)', 196, 93, 161, 31, 5, 'rgba(160,200,255,.42)', 1.1);
        drawPortrait(me.id, 200, 96.5, 18, '#ff5858');
        TU('1P', 209, 116, 3.8, '#ff9898', 'center', null);
        drawPortrait(opp.id, 335, 96.5, 18, '#4cc8ff');
        TU(online ? '2P' : 'CPU', 344, 116, 3.8, '#88d8ff', 'center', null);
        TU(cut(me.ch.name, 9), 245, 96.5, 4.1, '#ffe898', 'center', null);
        TU(cut(online && cfg.oppName ? cfg.oppName : opp.ch.name, 9), 308, 96.5, 4.1, '#b8e4ff', 'center', null);
        outlined(me.wins + ' - ' + opp.wins, 276.5, 103.5, 10.2, '#ffffff', 'center', '#1634a8');
        TU(online && cfg.oppUid ? ('ID: ' + cfg.oppUid + ' \u2022 ' + (STAGE_SHORT[stageName] || 'ARENA')) : ('ARENA: ' + (STAGE_SHORT[stageName] || 'NUSANTARA')), 276.5, 116.5, 3.8, '#9ad4ff', 'center', null);

        // Tombol aksi rapi (2-4 tombol, proporsional anti-dempet)
        items.forEach((it, i) => {
          gBtn(lay.x, lay.y0 + i * lay.step, lay.w, lay.h, endSel === i, it.label, it.ic, it.acc);
        });
        TU(isMobileUI() ? 'TAP TOMBOL UNTUK LANJUT' : 'W/S: PILIH  \u2022  ENTER/KLIK: OK  \u2022  ESC: KELUAR', 240, 198.5, 3.9, '#bcd4f4', 'center', null);
      });
    }

    // Toast notifikasi pause PVP (misal jatah pause habis / auto-resume)
    if (pvpPauseMsgT > 0 && pvpPauseMsg) {
      RR('rgba(24,10,16,0.92)', 116, 48, 248, 16, 5, '#ff7878', 1.2);
      TU(pvpPauseMsg, 240, 52.5, 5.4, '#ffd8a8', 'center', null);
    }

    // ===== MENU PAUSE (KOMPAK & TEPAT DI TENGAH LAYAR 480x270 -> pusat x:240, y:135) =====
    const drawPauseCard = (x, y, w, h, label, remSec, running, col, bg, note, noteCol) => {
      const low = remSec <= 10;
      RR(bg, x, y, w, h, 5, col, running ? 1.6 : 1.1);
      TU(label, x + w / 2, y + 4, 4.4, '#e8f4ff', 'center', null);
      outlinedUI(remSec + ' DTK', x + w / 2, y + 11.5, 9.4, low ? '#ff7070' : '#ffffff', 'center', '#0a1430');
      R('rgba(255,255,255,0.14)', x + 8, y + h - 13, w - 16, 3.2);
      R(low ? '#ff4a4a' : col, x + 8, y + h - 13, Math.round((w - 16) * (remSec / 60)), 3.2);
      TU(note, x + w / 2, y + h - 8, 4.0, noteCol, 'center', null);
    };
    if (online && (pvpPausedBy >= 0 || confirm)) {
      const myRem = Math.max(0, Math.min(60, pvpPauseRem[side] != null ? pvpPauseRem[side] : 60));
      const oppRem = Math.max(0, Math.min(60, pvpPauseRem[1 - side] != null ? pvpPauseRem[1 - side] : 60));
      dim(.62);
      if (pvpPausedBy === side) {
        // POV pemain yang mem-pause: hanya LANJUT & SURRENDER (kotak 240x114, pusat layar)
        box(120, 78, 240, 114, '#48e8ff');
        outlinedUI('\u23f8  JEDA PVP ONLINE', 240, 86, 8.6, '#ffe45a', 'center', '#0c1c48');
        drawPauseCard(132, 102, 104, 38, 'JATAHMU', myRem, true, '#ffe066', 'rgba(40,24,8,0.94)', '\u25cf BERJALAN', '#ffd278');
        drawPauseCard(244, 102, 104, 38, 'JATAH LAWAN', oppRem, false, '#58c8ff', 'rgba(10,24,48,0.94)', '\u2713 TERSIMPAN', '#78ffb8');
        gBtn(132, 148, 104, 22, true, 'LANJUT', '\u25b6', 'gold');
        gBtn(244, 148, 104, 22, false, 'SURRENDER', '\ud83c\udff3', 'red');
        TU('Sisa waktumu otomatis tersimpan untuk pause berikutnya.', 240, 177, 4.4, '#b8e8ff', 'center', null);
      } else if (pvpPausedBy === 1 - side) {
        // POV lawan sedang pause: jatah kita tidak terpotong
        box(120, 77, 240, 116, '#ff9848');
        outlinedUI('\u23f8  LAWAN SEDANG PAUSE', 240, 85, 8.4, '#ffe45a', 'center', '#381200');
        drawPauseCard(132, 101, 104, 38, 'JATAHMU', myRem, false, '#58ff9c', 'rgba(10,36,28,0.94)', '\u2713 TIDAK TERPOTONG', '#78ffb8');
        drawPauseCard(244, 101, 104, 38, 'JATAH LAWAN', oppRem, true, '#ff9448', 'rgba(46,20,10,0.94)', '\u25cf WAKTU TURUN', '#ffc888');
        TU('Menunggu ' + String(cfg.oppName || 'LAWAN').slice(0, 14) + ' melanjutkan...', 240, 146, 5.0, '#e6f4ff', 'center', null);
        gBtn(170, 158, 140, 22, false, 'SURRENDER', '\ud83c\udff3', 'red');
      } else if (confirm) {
        // Jatah pause habis (0 dtk): laga tetap berjalan
        box(130, 94, 220, 82, '#ff6868');
        outlinedUI('JATAH PAUSE HABIS (0 DTK)', 240, 102, 7.8, '#ff9090', 'center', '#300808');
        TU('Laga tetap berjalan. Pilih TUTUP atau SURRENDER.', 240, 117, 5.0, '#d8ecff', 'center', null);
        gBtn(140, 136, 96, 22, true, 'TUTUP', '\u25b6', 'gold');
        gBtn(244, 136, 96, 22, false, 'SURRENDER', '\ud83c\udff3', 'red');
      }
    } else if (!online && confirm) {
      // Menu pause offline (P1 vs COM / Praktik / Story / Turnamen) — kompak 240x152, tepat di tengah layar
      const curTr = typeof getCurrentBGM === 'function' ? getCurrentBGM() : { name: 'GARUDA ROCK', sub: '' };
      const bgmOff = typeof isBgmMuted === 'function' && isBgmMuted();
      dim(.62);
      box(120, 59, 240, 152, '#ffd454');
      outlinedUI('JEDA PERTANDINGAN', 240, 67, 8.6, '#ffe45a', 'center', '#281000');
      gBtn(132, 84,  104, 22, true,   'LANJUTKAN',  '\u25b6',  'gold');
      gBtn(244, 84,  104, 22, false,  'GANTI CHAR', '\ud83d\udd04', 'purple');
      gBtn(132, 114, 104, 22, false,  'ATUR HUD',   '\u2699',  'purple');
      gBtn(244, 114, 104, 22, false,  'GANTI BGM',  '\u266a');
      gBtn(132, 144, 104, 22, bgmOff, bgmOff ? 'MUSIK OFF' : 'MUSIK ON', bgmOff ? '\ud83d\udd07' : '\ud83d\udd0a', bgmOff ? 'red' : 'purple');
      gBtn(244, 144, 104, 22, false,  'KELUAR',     '\u2715',  'red');
      R('rgba(255,255,255,0.14)', 132, 173, 216, 1);
      TU('\u266a ' + String(curTr.name).slice(0, 22) + (curTr.sub ? '  \u2022  ' + String(curTr.sub).slice(0, 14) : ''), 240, 179, 5.0, '#8ee8ff', 'center', null);
      TU(isMobileUI() ? 'TAP LANJUTKAN UNTUK KEMBALI KE ARENA' : 'ESC / ENTER : LANJUTKAN PERTANDINGAN', 240, 193, 4.5, '#b8d4f4', 'center', null);
    }
  }
}

// ================= LOBBY ONLINE (QUICK MATCH + CREATE ROOM CODE + JOIN ROOM CODE) =================
function LobbyScene(hero, opts) {
  opts = opts || {};
  const action = opts.action || 'quick'; // 'quick' | 'create' | 'join' | 'mabar_invite' | 'join_direct'
  const stageChoices = [
    { idx: -1, label: 'ACAK' },
    { idx: 0, label: 'MONAS' },
    { idx: 1, label: 'IKN' },
    { idx: 2, label: 'BROMO' },
    { idx: 3, label: 'BALI' },
    { idx: 4, label: 'CANDI' }
  ];
  let st = 'connect', msg = '', found = false;
  let roomCode = '', stagePick = -1, copyToast = '', copyT = 0, joinErr = '', invitedName = opts.toName || '';
  let initJoinCode = String(opts.initCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);

  function goBack() {
    if (found) return;
    if (typeof setRoomInputUI === 'function') setRoomInputUI(false);
    Net.send({ t: 'cancel' });
    sfx('select');
    go(OnlineSelectScene());
  }

  function onServerMsg(m) {
    if (m.t === 'room_created') {
      roomCode = m.code || '';
      if (m.invitedName) invitedName = m.invitedName;
      st = 'room_wait';
      sfx('ok');
      return;
    }
    if (m.t === 'mabar_declined') {
      st = 'fail';
      msg = (m.byName || 'Teman') + ' menolak undangan mabar.';
      sfx('hurt');
      return;
    }
    if (m.t === 'room_err') {
      joinErr = m.msg || 'Kode room tidak valid.';
      st = 'join_form';
      sfx('hurt');
      if (typeof setRoomInputUI === 'function') setRoomInputUI(true, null, submitJoin);
      return;
    }
    if (m.t === 'match' && !found) {
      found = true; st = 'found';
      if (typeof setRoomInputUI === 'function') setRoomInputUI(false);
      // Tahan pesan masuk selama transisi fade agar nol paket hilang sebelum FightScene terpasang!
      if (typeof Net.holdMessages === 'function') Net.holdMessages();
      sfx('lock');
      // WAJIB force=true agar match cepat (saat fade.dir masih -1) TIDAK PERNAH dibatalkan oleh fade!
      go(FightScene({
        mode: 'online', me: hero, opp: m.opp, side: m.side, seed: m.seed,
        stage: STAGE_LIST[m.stage % STAGE_LIST.length], bonus: 0, room: m.room || '',
        myName: (typeof getPlayerName === 'function' && getPlayerName()) || 'PLAYER',
        oppName: m.oppName || 'PENANTANG',
        oppUid: m.oppUid || ''
      }), true);
    }
  }

  function submitJoin(codeVal) {
    const raw = codeVal != null ? codeVal : (typeof getRoomInputVal === 'function' ? getRoomInputVal() : '');
    const code = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (code.length < 4) {
      joinErr = 'Masukkan kode room 5 huruf/angka dari temanmu!';
      sfx('hurt');
      return;
    }
    joinErr = '';
    st = 'joining';
    if (typeof setRoomInputUI === 'function') setRoomInputUI(false);
    sfx('ok');
    Net.send({ t: 'join_room', code, ch: hero, uid: typeof getPlayerId === 'function' ? getPlayerId() : '', name: (typeof getPlayerName === 'function' && getPlayerName()) || 'PLAYER' });
  }

  function requestCreateRoom() {
    roomCode = '';
    st = 'creating';
    sfx('ok');
    Net.send({ t: 'create_room', ch: hero, stage: stagePick, uid: typeof getPlayerId === 'function' ? getPlayerId() : '', name: (typeof getPlayerName === 'function' && getPlayerName()) || 'PLAYER' });
  }

  function copyText(txt, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => { copyToast = label; copyT = 120; }).catch(() => { copyToast = label; copyT = 120; });
      } else { copyToast = label; copyT = 120; }
    } catch (e) { copyToast = label; copyT = 120; }
    sfx('ok');
  }

  function connect() {
    st = 'connect'; msg = ''; joinErr = ''; roomCode = '';
    if (typeof setRoomInputUI === 'function') setRoomInputUI(false);
    const onReady = () => {
      Net.attachHandler(onServerMsg);
      if (Net.registerSelf) Net.registerSelf(hero);
      Net.onclose = () => { if (!found) { st = 'fail'; msg = 'Koneksi ke server terputus.'; if (typeof setRoomInputUI === 'function') setRoomInputUI(false); } };
      if (action === 'quick') {
        st = 'search';
        Net.send({ t: 'find', ch: hero, uid: typeof getPlayerId === 'function' ? getPlayerId() : '', name: (typeof getPlayerName === 'function' && getPlayerName()) || 'PLAYER' });
      } else if (action === 'mabar_invite') {
        st = 'creating';
        Net.send({ t: 'mabar_invite', toUid: opts.toUid || '', ch: hero, stage: -1, uid: typeof getPlayerId === 'function' ? getPlayerId() : '', name: (typeof getPlayerName === 'function' && getPlayerName()) || 'PLAYER' });
      } else if (action === 'join_direct' && initJoinCode.length >= 4) {
        submitJoin(initJoinCode);
      } else if (action === 'create') {
        st = 'create_setup';
      } else {
        st = 'join_form';
        if (typeof setRoomInputUI === 'function') setRoomInputUI(true, initJoinCode, submitJoin);
      }
    };
    if (Net.isOpen()) onReady();
    else if (typeof Net.whenReady === 'function') Net.whenReady(onReady, err => { st = 'fail'; msg = err; if (typeof setRoomInputUI === 'function') setRoomInputUI(false); });
    else Net.connect(onReady, err => { st = 'fail'; msg = err; if (typeof setRoomInputUI === 'function') setRoomInputUI(false); });
  }

  return {
    enter() { musicMode = 'calm'; setTouchMode('none'); window.onFightEvent = null; connect(); },
    update() {
      if (found) return;
      if (copyT > 0) copyT--;
      if (hit('back')) { goBack(); return; }
      if (st === 'fail' && hit('ok')) { connect(); return; }
      if (st === 'create_setup') {
        if (hit('left')) { const i = stageChoices.findIndex(s => s.idx === stagePick); stagePick = stageChoices[(i + stageChoices.length - 1) % stageChoices.length].idx; sfx('select'); }
        if (hit('right')) { const i = stageChoices.findIndex(s => s.idx === stagePick); stagePick = stageChoices[(i + 1) % stageChoices.length].idx; sfx('select'); }
        if (hit('ok')) { requestCreateRoom(); return; }
      }
      if (mouse.click) {
        if (mouse.x >= 10 && mouse.x <= 78 && mouse.y >= 8 && mouse.y <= 28) { goBack(); return; }
        if (st === 'fail') {
          if (mouse.x >= 170 && mouse.x <= 310 && mouse.y >= 198 && mouse.y <= 222) { connect(); return; }
          if (mouse.x >= 170 && mouse.x <= 310 && mouse.y >= 228 && mouse.y <= 252) { goBack(); return; }
        } else if (st === 'search' || st === 'creating' || st === 'joining') {
          if (mouse.x >= 170 && mouse.x <= 310 && mouse.y >= 224 && mouse.y <= 248) { goBack(); return; }
        } else if (st === 'create_setup') {
          stageChoices.forEach((sc, i) => {
            const bx = 54 + i * 62;
            if (mouse.x >= bx && mouse.x <= bx + 58 && mouse.y >= 138 && mouse.y <= 164) {
              stagePick = sc.idx; sfx('select');
            }
          });
          if (mouse.x >= 132 && mouse.x <= 348 && mouse.y >= 182 && mouse.y <= 208) { requestCreateRoom(); return; }
          if (mouse.x >= 170 && mouse.x <= 310 && mouse.y >= 218 && mouse.y <= 242) { goBack(); return; }
        } else if (st === 'room_wait') {
          if (mouse.x >= 112 && mouse.x <= 234 && mouse.y >= 174 && mouse.y <= 198) {
            copyText(roomCode, 'KODE ROOM ' + roomCode + ' DISALIN!'); return;
          }
          if (mouse.x >= 246 && mouse.x <= 368 && mouse.y >= 174 && mouse.y <= 198) {
            const link = location.origin + location.pathname + '?room=' + roomCode;
            copyText(link, 'LINK UNDANGAN DISALIN! KIRIM KE WA TEMAN'); return;
          }
          if (mouse.x >= 165 && mouse.x <= 315 && mouse.y >= 222 && mouse.y <= 246) { goBack(); return; }
        } else if (st === 'join_form') {
          if (mouse.x >= 130 && mouse.x <= 278 && mouse.y >= 194 && mouse.y <= 218) { submitJoin(); return; }
          if (mouse.x >= 286 && mouse.x <= 350 && mouse.y >= 194 && mouse.y <= 218) {
            try {
              if (navigator.clipboard && navigator.clipboard.readText) {
                navigator.clipboard.readText().then(t => {
                  const cleaned = String(t || '').replace(/.*[?&]room=/i, '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
                  if (cleaned) { if (typeof setRoomInputUI === 'function') setRoomInputUI(true, cleaned, submitJoin); sfx('ok'); }
                }).catch(() => { });
              }
            } catch (e) { }
            return;
          }
          if (mouse.x >= 170 && mouse.x <= 310 && mouse.y >= 226 && mouse.y <= 250) { goBack(); return; }
        }
      }
    },
    draw() {
      drawBG('ikn', { camX: Math.sin(tick * 0.008) * 0.6, zoom: 1.0, fighters: [] });
      G.fillStyle = vGrad(0, 0, H, 'rgba(4,12,30,.86)', 'rgba(8,18,46,.93)');
      G.fillRect(0, 0, W, H);
      G.strokeStyle = 'rgba(44,232,255,0.08)'; G.lineWidth = 1;
      for (let x = (tick * 0.35) % 24; x < W; x += 24) { G.beginPath(); G.moveTo(x, 0); G.lineTo(x, H); G.stroke(); }

      R('rgba(4,10,26,.94)', 0, 0, W, 34);
      R('#2ce8ff', 0, 33, W, 1.5);
      RR(vGrad(10, 8, 20, '#3a4a6e', '#1c243a'), 10, 8, 68, 20, 5, '#8ad8ff', 1.2);
      TU('◀ KEMBALI', 44, 13.5, 6.4, '#fff', 'center');
      const titleTxt = action === 'create' ? 'BUAT ROOM ONLINE' : action === 'mabar_invite' ? 'MABAR TEMAN' : (action === 'join' || action === 'join_direct') ? 'GABUNG ROOM ONLINE' : 'CARI LAWAN ACAK';
      outlinedUI(titleTxt, 240, 10, 10.5, action === 'create' ? '#ffe066' : action === 'mabar_invite' ? '#78ffb8' : (action === 'join' || action === 'join_direct') ? '#e890ff' : '#48f0ff', 'center', '#081e48');
      drawPingBadge(404, 8, 66, 20);

      const accent = action === 'create' ? '#ffe066' : action === 'mabar_invite' ? '#58ff9c' : (action === 'join' || action === 'join_direct') ? '#d888ff' : '#48f0ff';
      RR('rgba(8,18,42,.92)', 36, 44, 408, 214, 10, accent, 1.6);

      drawPortrait(hero, 54, 54, 44, accent);
      const myU = (typeof getPlayerName === 'function' && getPlayerName()) || 'PENANTANG';
      const myUidL = (typeof getPlayerId === 'function' && getPlayerId()) || 'NM00000';
      TU('PEMAIN: ' + myU.toUpperCase() + '   •   ID: ' + myUidL, 108, 58, 5.6, '#ffe066');
      TU(CH[hero].name + '  •  ' + CH[hero].title.toUpperCase(), 108, 69, 8.2, '#ffffff');
      TU('PEMAIN ONLINE: ' + (Net.online || 1) + '   •   ROOM AKTIF: ' + (Net.rooms || 0), 108, 84, 6.0, '#78ffb8');
      R('rgba(255,255,255,.12)', 48, 106, 384, 1);

      const dots = '.'.repeat((tick >> 4) % 4);

      if (st === 'connect' || st === 'creating' || st === 'joining') {
        const lbl = st === 'creating' ? 'MEMBUAT KODE ROOM' : st === 'joining' ? 'MASUK KE ROOM' : 'MENGHUBUNGKAN KE SERVER';
        TU(lbl + dots, 240, 152, 9.5, '#7ceeff', 'center');
        gBtn(170, 224, 140, 24, true, '◀ BATAL', '');
      } else if (st === 'search') {
        TU('MENCARI LAWAN ACAK' + dots, 240, 134, 10.5, '#78ffb8', 'center');
        TU('Menunggu pemain lain yang juga menekan Cari Acak.', 240, 158, 7.2, '#d8eaff', 'center');
        TU('Ingin main bareng teman? Gunakan menu BUAT ROOM / GABUNG ROOM!', 240, 174, 6.5, '#ffe066', 'center');
        const rad = 10 + ((tick * 0.6) % 24);
        G.strokeStyle = `rgba(72,240,255,${1 - (rad - 10) / 24})`; G.lineWidth = 1.6;
        G.beginPath(); G.arc(240, 202, rad * 0.55, 0, Math.PI * 2); G.stroke();
        gBtn(170, 224, 140, 24, true, '◀ BATAL CARI', '');
      } else if (st === 'create_setup') {
        TU('PILIH ARENA PERTANDINGAN UNTUK ROOM INI:', 240, 118, 7.2, '#ffe45a', 'center');
        stageChoices.forEach((sc, i) => {
          const bx = 54 + i * 62, active = stagePick === sc.idx;
          RR(active ? vGrad(bx, 138, 26, '#f2a820', '#b85c08') : 'rgba(20,34,68,.92)',
            bx, 138, 58, 26, 5, active ? '#ffffff' : 'rgba(120,170,220,.45)', active ? 1.8 : 1);
          TU(sc.label, bx + 29, 147, 6.4, active ? '#181008' : '#e6f4ff', 'center', active ? null : 'rgba(0,0,0,.7)');
        });
        gBtn(132, 182, 216, 26, true, 'BUAT ROOM & DAPATKAN KODE ▶', '🏠');
        gBtn(170, 218, 140, 24, false, '◀ KEMBALI', '');
      } else if (st === 'room_wait') {
        TU(invitedName ? ('UNDANGAN MABAR TERKIRIM KE ' + invitedName.toUpperCase() + '!') : 'BAGIKAN KODE ROOM INI KE TEMANMU:', 240, 114, 6.6, invitedName ? '#78ffb8' : '#ffe45a', 'center');
        RR(vGrad(128, 128, 38, '#081d42', '#040e24'), 128, 128, 224, 38, 8, '#ffe066', 2);
        outlined(roomCode.split('').join(' '), 240, 138, 15, '#68f8ff', 'center', '#081838');
        RR(vGrad(112, 174, 24, '#1888e8', '#0c428a'), 112, 174, 122, 24, 6, '#7ceeff', 1.2);
        TU('📋 SALIN KODE', 173, 182, 6.4, '#fff', 'center');
        RR(vGrad(246, 174, 24, '#24a862', '#105c34'), 246, 174, 122, 24, 6, '#88ffb8', 1.2);
        TU('🔗 SALIN LINK', 307, 182, 6.4, '#fff', 'center');
        const stgLbl = (stageChoices.find(s => s.idx === stagePick) || stageChoices[0]).label;
        if (copyT > 0) TU(copyToast, 240, 204, 6.4, '#78ffb8', 'center');
        else TU('MENUNGGU LAWAN MASUK ROOM' + dots + '  (ARENA: ' + stgLbl + ')', 240, 204, 6.4, '#b8e8ff', 'center');
        gBtn(165, 222, 150, 24, false, '◀ TUTUP ROOM', '');
      } else if (st === 'join_form') {
        TU('KETIK ATAU TEMPEL KODE ROOM DARI TEMANMU:', 240, 118, 7.2, '#e890ff', 'center');
        if (joinErr) TU(joinErr, 240, 179, 6.2, '#ff7878', 'center');
        else TU('Contoh: K7M9P (5 huruf/angka, bebas huruf besar/kecil)', 240, 179, 6.0, '#9ac8e8', 'center');
        gBtn(130, 194, 148, 24, true, 'MASUK ROOM ▶', '🔑');
        RR(vGrad(286, 194, 24, '#3a4a78', '#1c2646'), 286, 194, 64, 24, 6, '#9ac8ff', 1.2);
        TU('📋 TEMPEL', 318, 202, 6.0, '#fff', 'center');
        gBtn(170, 226, 140, 24, false, '◀ KEMBALI', '');
      } else if (st === 'found') {
        TU('LAWAN DITEMUKAN! MEMASUKI ARENA' + dots, 240, 156, 10, '#ffe45a', 'center');
      } else {
        wrapUI(msg, 7.6, 360).forEach((l, i) => TU(l, 240, 142 + i * 13, 7.6, '#ff8a8a', 'center'));
        gBtn(170, 198, 140, 24, true, 'COBA LAGI', '↻');
        gBtn(170, 228, 140, 24, false, '◀ KEMBALI', '');
      }
    }
  };
}

// ================= LOOP (60 FPS STABIL, ANTI SPIRAL LAG DI HP & PC) =================
let lastT = 0, acc = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  if (!lastT) { lastT = ts; }
  const dt = Math.min(50, Math.max(0, ts - lastT));
  lastT = ts;
  acc += dt;
  let n = 0;
  while (acc >= 1000 / 60 && n < 2) {
    acc -= 1000 / 60; n++; tick++;
    if (typeof bgmBannerT !== 'undefined' && bgmBannerT > 0) bgmBannerT--;
    if (hit('mute')) { muted = !muted; }
    if (hit('nextbgm') && typeof nextBGM === 'function') { nextBGM(); }
    if (typeof _hudEditing !== 'undefined' && _hudEditing) { clearPressed(); continue; }
    if (fade.dir === 1) { fade.a += .09; if (fade.a >= 1) { fade.a = 1; setNow(fade.next); fade.dir = -1; } }
    else { if (fade.dir === -1) { fade.a -= .09; if (fade.a <= 0) { fade.a = 0; fade.dir = 0; } } scene.update(); }
    clearPressed();
  }
  if (n >= 2 && acc > 34) acc = 0;
  if (ctx.setTransform) ctx.setTransform(UI_SCALE, 0, 0, UI_SCALE, 0, 0);
  ctx.imageSmoothingEnabled = false;
  scene.draw();
  if (muted) TU('MUTE', 8, 254, 7.5, '#ff8a8a');
  if (fade.a > 0) { ctx.globalAlpha = fade.a; R('#000', 0, 0, W, H); ctx.globalAlpha = 1; }
}
let _initRoom = '';
try { _initRoom = (new URLSearchParams(location.search).get('room') || '').replace(/[^A-Za-z0-9]/g, ''); } catch (e) { }
setNow(_initRoom.length >= 4 ? OnlineSelectScene() : MenuScene());
requestAnimationFrame(frame);
