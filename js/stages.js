'use strict';
// ===== STAGES: 10 Arena Nusantara & Multiverse 32-Bit KOF Pixel Art (100% Aset Resmi assets/stages/*.jpg) =====

const StageImages = {};
// Dukungan otomatis Arena Video AI (.webm/.mp4 loop 60 FPS) — isi daftar ini bila file video arena ditaruh di assets/stages/
const STAGE_VIDEO_LIST = []; // Contoh: ['marvel_war', 'konoha', 'midgard'] -> otomatis muat assets/stages/<id>.mp4
const StageVideos = {};

function registerStageVideo(id, srcUrl) {
  if (typeof document === 'undefined' || !document.createElement) return;
  try {
    const v = document.createElement('video');
    if (!v || typeof v.play !== 'function') return;
    v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = 'auto';
    v.src = srcUrl || ('assets/stages/' + id + '.mp4?v=36');
    v.oncanplay = () => { StageVideos[id] = v; try { v.play().catch(() => {}); } catch (e) { } };
  } catch (e) { }
}

(function loadStageImages() {
  for (const id of ['alun', 'ikn', 'bromo', 'bali', 'candi', 'padepokan', 'konoha', 'marvel_war', 'skywall', 'satria_city', 'nebula_m78', 'midgard']) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (img.width > 0) {
        if (img.decode) img.decode().catch(() => {}).then(() => { StageImages[id] = img; });
        else StageImages[id] = img;
      }
    };
    img.src = 'assets/stages/' + id + '.jpg?v=32';
  }
  for (const vidId of STAGE_VIDEO_LIST) registerStageVideo(vidId);
})();

function _rGrad(x, y, r0, r1, stops) {
  const gr = G.createRadialGradient && G.createRadialGradient(x, y, r0, x, y, r1);
  if (!gr || !gr.addColorStop) return stops[0][1];
  for (const [p, c] of stops) gr.addColorStop(p, c);
  return gr;
}

// ===== PRE-BAKED SPRITE PARTIKEL ARENA 32-BIT HD (Salju Kristal, Daun, Sakura, Teratai, Bara Api, Kunang-Kunang, Plasma, Kabut!) =====
const StageParticles = {};
(function buildStageParticles() {
  if (typeof document === 'undefined' || !document.createElement) return;
  function mk(sz, fn) {
    const c = document.createElement('canvas'); c.width = sz; c.height = sz;
    const g = c.getContext && c.getContext('2d');
    if (!g || !g.beginPath) return c;
    fn(g, sz * 0.5);
    return c;
  }
  function rad(g, cx, cy, r0, r1, stops) {
    const gr = g.createRadialGradient && g.createRadialGradient(cx, cy, r0, cx, cy, r1);
    if (!gr || !gr.addColorStop) return stops[0][1];
    for (const [p, col] of stops) gr.addColorStop(p, col);
    return gr;
  }
  // 1. Kristal Salju 6-Sisi (Midgard)
  StageParticles.snow = mk(24, (g, c) => {
    g.fillStyle = rad(g, c, c, 1, c, [[0, 'rgba(255,255,255,0.95)'], [0.45, 'rgba(180,238,255,0.55)'], [1, 'rgba(140,220,255,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 1.4; g.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = i * (Math.PI / 3);
      g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * 8.5, c + Math.sin(a) * 8.5); g.stroke();
    }
  });
  // 2. Daun Konoha Melengkung + Tulang Daun
  StageParticles.leaf_green = mk(24, (g, c) => {
    g.translate(c, c);
    g.fillStyle = '#5ee872';
    g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(0, -6.5, 9, 0); g.quadraticCurveTo(0, 6.5, -9, 0); g.closePath(); g.fill();
    g.fillStyle = '#a8ff9e';
    g.beginPath(); g.moveTo(-6, -1); g.quadraticCurveTo(0, -4.5, 6, -1); g.quadraticCurveTo(0, -1, -6, -1); g.closePath(); g.fill();
    g.strokeStyle = '#1b6c30'; g.lineWidth = 1.0;
    g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.stroke();
  });
  // 3. Kelopak Sakura (Konoha)
  StageParticles.sakura = mk(22, (g, c) => {
    g.translate(c, c);
    g.fillStyle = '#ffb8d4';
    g.beginPath(); g.moveTo(-7, 0); g.quadraticCurveTo(-2, -6, 7, -2); g.lineTo(4.5, 0); g.lineTo(7, 2); g.quadraticCurveTo(-2, 6, -7, 0); g.closePath(); g.fill();
    g.fillStyle = '#fff0f6';
    g.beginPath(); g.ellipse(-1, -1, 3.5, 1.8, -0.2, 0, Math.PI * 2); g.fill();
  });
  // 4. Kelopak Kamboja Putih-Emas (Bali)
  StageParticles.kamboja = mk(22, (g, c) => {
    g.translate(c, c);
    g.fillStyle = '#fffdf0';
    g.beginPath(); g.ellipse(0, 0, 7.5, 4.2, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffd43b';
    g.beginPath(); g.ellipse(-3, 0, 3.2, 2.2, 0, 0, Math.PI * 2); g.fill();
  });
  // 5. Kelopak Teratai Putih-Emas (Padepokan PSHT)
  StageParticles.lotus = mk(24, (g, c) => {
    g.translate(c, c);
    g.fillStyle = '#fff8e8';
    g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(0, -6, 8, 0); g.quadraticCurveTo(0, 6, -8, 0); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,212,96,0.75)';
    g.beginPath(); g.ellipse(-2.5, 0, 3.5, 2.0, 0, 0, Math.PI * 2); g.fill();
  });
  // 6. Bara Api Berpijar + Ekor Cahaya (Marvel War, Borobudur, Satria, Bromo)
  StageParticles.ember = mk(24, (g, c) => {
    g.fillStyle = rad(g, c, c, 1, c, [[0, 'rgba(255,255,235,1)'], [0.28, 'rgba(255,204,64,0.92)'], [0.62, 'rgba(255,88,24,0.45)'], [1, 'rgba(255,40,0,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
  });
  // 7. Kunang-Kunang / Cahaya Emas Berpendar (Padepokan, Candi, Alun, IKN)
  StageParticles.firefly = mk(24, (g, c) => {
    g.fillStyle = rad(g, c, c, 1, c, [[0, 'rgba(255,255,240,1)'], [0.3, 'rgba(255,232,102,0.85)'], [0.65, 'rgba(255,180,48,0.28)'], [1, 'rgba(255,160,20,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
  });
  // 8. Bintang Plasma Zamrud (Nebula M78 & Kastil Latveria)
  StageParticles.plasma_green = mk(26, (g, c) => {
    g.fillStyle = rad(g, c, c, 1, c, [[0, 'rgba(255,255,255,1)'], [0.28, 'rgba(110,255,205,0.88)'], [0.62, 'rgba(32,224,148,0.32)'], [1, 'rgba(16,180,110,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.fillRect(c - 7, c - 0.8, 14, 1.6); g.fillRect(c - 0.8, c - 7, 1.6, 14);
  });
  // 9. Kilau Bintang Cyan & Magenta (Skywall & IKN)
  StageParticles.cyan_star = mk(24, (g, c) => {
    g.fillStyle = rad(g, c, c, 1, c, [[0, 'rgba(255,255,255,1)'], [0.32, 'rgba(88,236,255,0.86)'], [0.7, 'rgba(32,168,255,0.25)'], [1, 'rgba(0,120,255,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.fillRect(c - 6, c - 0.7, 12, 1.4); g.fillRect(c - 0.7, c - 6, 1.4, 12);
  });
  StageParticles.magenta_star = mk(24, (g, c) => {
    g.fillStyle = rad(g, c, c, 1, c, [[0, 'rgba(255,255,255,1)'], [0.32, 'rgba(255,88,204,0.86)'], [0.7, 'rgba(200,32,255,0.25)'], [1, 'rgba(160,0,220,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.fillRect(c - 6, c - 0.7, 12, 1.4); g.fillRect(c - 0.7, c - 6, 1.4, 12);
  });
  // 10. Gumpalan Kabut / Asap Halus (Bromo, Bali, Awan)
  StageParticles.mist = mk(36, (g, c) => {
    g.fillStyle = rad(g, c, c, 2, c, [[0, 'rgba(255,250,244,0.52)'], [0.55, 'rgba(236,242,255,0.22)'], [1, 'rgba(220,232,255,0)']]);
    g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill();
  });
})();

function drawStagePart(kind, x, y, sz, rot, alpha, additive) {
  const sp = StageParticles[kind];
  if (!sp || !sp.width) return;
  G.save();
  if (additive) G.globalCompositeOperation = 'lighter';
  if (alpha != null) G.globalAlpha = alpha;
  G.translate(Math.round(x), Math.round(y));
  if (rot) G.rotate(rot);
  G.imageSmoothingEnabled = true;
  G.drawImage(sp, -sz * 0.5, -sz * 0.5, sz, sz);
  G.restore();
}

function resolveStageKey(name) {
  return (name === 'keraton') ? 'ikn' : (name === 'halaman') ? 'alun' : (name === 'marmer') ? 'bali' : (name === 'sunset') ? 'candi' : (name || 'ikn');
}

function getStagePanPx(camX) {
  return clamp(Math.round(-(camX || 0) * 14), -72, 72);
}

function drawArcadeStage(name, opts) {
  opts = opts || {};
  const key = resolveStageKey(name);
  const camX = opts.camX || 0, zoom = opts.zoom || 1.0;
  const panPx = getStagePanPx(camX);

  G.save();
  if (zoom !== 1.0) {
    G.translate(W / 2, H * 0.65); G.scale(zoom, zoom); G.translate(-W / 2, -H * 0.65);
  }
  if (opts.shakeX || opts.shakeY) G.translate(Math.round(opts.shakeX || 0), Math.round(opts.shakeY || 0));

  const stageVid = StageVideos[key];
  const hasVid = stageVid && stageVid.readyState >= 2 && stageVid.videoWidth > 0;
  if (hasVid || (StageImages[key] && StageImages[key].width)) {
    // Render langsung Video Arena AI (jika ada) atau aset arena KOF 32-bit resolusi penuh dengan pan kamera halus
    const sx = -78 + panPx;
    const sw = W + 156;
    G.imageSmoothingEnabled = true;
    G.drawImage(hasVid ? stageVid : StageImages[key], sx, 0, sw, H);

    // Efek atmosfer hidup 60 FPS bergaya animasi video (awan bergerak, cahaya menyapu, portal berputar, salju, daun, bara!)
    const mobFx = typeof isMobileUI === 'function' && isMobileUI();
    const drawSunbeams = (ox, col, cnt, spread) => {
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let i = 0; i < cnt; i++) {
        const bx = ox + (i - (cnt - 1) * 0.5) * spread + Math.sin(tick * 0.015 + i) * 14;
        const a = 0.06 + Math.sin(tick * 0.04 + i * 1.7) * 0.03;
        G.fillStyle = col.replace('{a}', a.toFixed(3));
        G.beginPath(); G.moveTo(bx - 10, 0); G.lineTo(bx + 14, 0); G.lineTo(bx + 54, H); G.lineTo(bx + 12, H); G.closePath(); G.fill();
      }
      G.restore();
    };
    const drawClouds = (cnt, yBase, spd, alpha) => {
      for (let i = 0; i < cnt; i++) {
        const cx = ((i * 155 + tick * spd + panPx * 0.35) % (W + 150)) - 75;
        const cy = yBase + (i % 2) * 14 + Math.sin(tick * 0.02 + i) * 2.5;
        const w = 88 + (i % 3) * 24, h = 24 + (i % 2) * 8;
        const sp = StageParticles.mist;
        if (sp && sp.width) {
          G.save(); G.globalAlpha = alpha || 0.38;
          G.drawImage(sp, Math.round(cx - w * 0.5), Math.round(cy - h * 0.5), w, h);
          G.restore();
        }
      }
    };

    if (key === 'alun') {
      drawClouds(mobFx ? 3 : 4, 30, 0.22, 0.36);
      drawSunbeams(sx + sw * 0.5, 'rgba(255,232,140,{a})', mobFx ? 2 : 3, 92);
      const mx = sx + sw * 0.5;
      const glow = 0.34 + Math.sin(tick * 0.14) * 0.18;
      G.fillStyle = _rGrad(mx, 28, 2, 28, [[0, `rgba(255,244,160,${glow})`], [1, 'rgba(255,190,40,0)']]);
      G.beginPath(); G.arc(mx, 28, 28, 0, Math.PI * 2); G.fill();
      for (let i = 0; i < (mobFx ? 4 : 7); i++) {
        const px = ((i * 86 + Math.sin(tick * 0.04 + i) * 14) % W);
        const py = 186 - ((tick * 0.38 + i * 28) % 120);
        const al = 0.45 + Math.sin(tick * 0.12 + i * 1.9) * 0.35;
        drawStagePart('firefly', px, py, 7 + (i % 3) * 2, 0, al, true);
      }
    } else if (key === 'ikn') {
      drawClouds(mobFx ? 3 : 4, 28, 0.26, 0.32);
      // Sorot lampu panggung futuristik Istana Garuda menyapu langit!
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 2; i++) {
        const baseX = sx + sw * (i === 0 ? 0.32 : 0.68);
        const sway = Math.sin(tick * 0.025 + i * 2.2) * 58;
        G.fillStyle = 'rgba(88,224,255,0.08)';
        G.beginPath(); G.moveTo(baseX - 6, 175); G.lineTo(baseX + 6, 175); G.lineTo(baseX + sway + 34, 0); G.lineTo(baseX + sway - 34, 0); G.closePath(); G.fill();
      }
      G.restore();
      for (let i = 0; i < (mobFx ? 6 : 10); i++) {
        const px = ((i * 58 + Math.sin(tick * 0.03 + i) * 16) % W);
        const py = 204 - ((tick * 0.48 + i * 24) % 156);
        const al = 0.52 + Math.sin(tick * 0.14 + i) * 0.32;
        drawStagePart(i % 2 ? 'cyan_star' : 'firefly', px, py, 8 + (i % 3) * 2.5, tick * 0.04 + i, al, true);
      }
    } else if (key === 'bromo') {
      drawClouds(mobFx ? 3 : 4, 34, 0.18, 0.42);
      drawSunbeams(sx + sw * 0.25, 'rgba(255,196,120,{a})', mobFx ? 2 : 3, 86);
      const kx = sx + Math.round(sw * 0.67);
      for (let i = 0; i < (mobFx ? 5 : 8); i++) {
        const p = ((tick * 0.0075 + i / 8) % 1);
        const sz = 20 + p * 46;
        drawStagePart('mist', kx + Math.sin(tick * 0.03 + i * 2) * 12 + p * 34, 112 - p * 72, sz, i, (1 - p) * 0.56, false);
      }
      for (let i = 0; i < 3; i++) {
        const mx = ((i * 190 + tick * 0.35) % (W + 180)) - 90;
        const sp = StageParticles.mist;
        if (sp && sp.width) { G.save(); G.globalAlpha = 0.28; G.drawImage(sp, mx - 78, 152 + i * 7, 156, 26); G.restore(); }
      }
      for (let i = 0; i < (mobFx ? 4 : 7); i++) {
        const ex = ((i * 78 + tick * 0.45) % W);
        const ey = 196 - ((tick * 0.52 + i * 26) % 130);
        drawStagePart('ember', ex, ey, 6 + (i % 3) * 2, 0, 0.65, true);
      }
    } else if (key === 'bali') {
      drawSunbeams(sx + sw * 0.52, 'rgba(255,178,96,{a})', mobFx ? 2 : 3, 104);
      // Kelopak kamboja putih-emas melayang & berputar alami!
      for (let i = 0; i < (mobFx ? 8 : 13); i++) {
        const px = ((i * 54 + tick * 0.52 + Math.sin(tick * 0.05 + i) * 10) % (W + 24)) - 12;
        const py = ((i * 31 + tick * 0.38 + Math.cos(tick * 0.06 + i) * 8) % 214) + 8;
        const sz = 7.5 + (i % 3) * 2.2;
        drawStagePart('kamboja', px, py, sz, tick * 0.07 + i * 1.4, 0.86, false);
      }
    } else if (key === 'candi') {
      drawSunbeams(sx + sw * 0.5, 'rgba(255,156,88,{a})', mobFx ? 2 : 3, 98);
      for (const frac of [0.203, 0.805]) {
        const tx = Math.round(sx + sw * frac);
        const flk = Math.sin(tick * 0.38 + tx) * 3;
        const pulse = 0.40 + Math.sin(tick * 0.32 + tx) * 0.16;
        G.fillStyle = _rGrad(tx, 156, 2, 30, [[0, `rgba(255,204,88,${pulse})`], [1, 'rgba(255,110,20,0)']]);
        G.beginPath(); G.arc(tx, 156, 30, 0, Math.PI * 2); G.fill();
        drawStagePart('ember', tx + flk * 0.3, 150 - Math.abs(flk) * 0.6, 15 + Math.abs(flk), 0, 0.92, true);
      }
      for (let i = 0; i < (mobFx ? 6 : 11); i++) {
        const fx = ((i * 64 + Math.sin(tick * 0.05 + i) * 18) % W);
        const fy = 204 - ((tick * 0.44 + i * 22) % 128);
        const al = 0.52 + Math.sin(tick * 0.14 + i * 2) * 0.35;
        drawStagePart(i % 2 ? 'firefly' : 'ember', fx, fy, 7.5 + (i % 3) * 2.5, 0, al, true);
      }
    } else if (key === 'konoha') {
      drawClouds(mobFx ? 2 : 3, 26, 0.24, 0.34);
      // Daun Konoha hijau & kelopak sakura merah muda tertiup angin melayang!
      for (let i = 0; i < (mobFx ? 9 : 15); i++) {
        const lx = ((i * 52 + tick * (0.72 + (i % 3) * 0.14)) % (W + 28)) - 14;
        const ly = ((i * 33 + tick * 0.44 + Math.sin(tick * 0.07 + i) * 11) % 216) + 8;
        const sz = 7.5 + (i % 3) * 2.5;
        drawStagePart(i % 3 === 0 ? 'sakura' : 'leaf_green', lx, ly, sz, tick * 0.08 + i * 1.3, 0.88, false);
      }
      const rx = sx + sw * 0.92;
      const glow = 0.28 + Math.sin(tick * 0.16) * 0.12;
      G.fillStyle = _rGrad(rx, 146, 2, 28, [[0, `rgba(255,212,110,${glow})`], [1, 'rgba(255,150,40,0)']]);
      G.beginPath(); G.arc(rx, 146, 28, 0, Math.PI * 2); G.fill();
    } else if (key === 'marvel_war') {
      // PORTAL EMAS ENDGAME BERPUTAR HIDUP + PERCIKAN API BERSINAR + PETIR ZAMRUD KASTIL LATVERIA!
      const px0 = sx + sw * 0.65, py0 = 118;
      const pg = 0.30 + Math.sin(tick * 0.18) * 0.12;
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = _rGrad(px0, py0, 4, 42, [[0, `rgba(255,212,84,${pg})`], [1, 'rgba(255,112,24,0)']]);
      G.beginPath(); G.arc(px0, py0, 42, 0, Math.PI * 2); G.fill();
      G.strokeStyle = 'rgba(255,204,64,0.58)'; G.lineWidth = 2.0;
      G.beginPath(); G.ellipse(px0, py0, 22 + Math.sin(tick * 0.2) * 1.5, 28, 0, tick * 0.14, tick * 0.14 + 4.8); G.stroke();
      const lx0 = sx + sw * 0.82, ly0 = 74;
      G.fillStyle = _rGrad(lx0, ly0, 4, 34, [[0, `rgba(56,255,148,${pg * 0.92})`], [1, 'rgba(16,180,96,0)']]);
      G.beginPath(); G.arc(lx0, ly0, 34, 0, Math.PI * 2); G.fill();
      if (tick % 44 < 5) {
        G.strokeStyle = 'rgba(128,255,184,0.88)'; G.lineWidth = 1.6;
        G.beginPath(); G.moveTo(lx0, 0); G.lineTo(lx0 - 6, 36); G.lineTo(lx0 + 4, 54); G.lineTo(lx0, ly0); G.stroke();
      }
      G.restore();
      // Percikan bara menyala di sekeliling portal Sling Ring!
      const ringN = mobFx ? 5 : 8;
      for (let i = 0; i < ringN; i++) {
        const a = tick * 0.16 + i * (Math.PI * 2 / ringN);
        drawStagePart('ember', px0 + Math.cos(a) * 24, py0 + Math.sin(a) * 29, 7.5, a, 0.92, true);
      }
      // Hujan bara api perang & percikan energi zamrud Latveria!
      for (let i = 0; i < (mobFx ? 8 : 14); i++) {
        const ex = ((i * 58 + tick * 0.88) % (W + 20)) - 10;
        const ey = 216 - ((tick * 0.68 + i * 22) % 148);
        drawStagePart(i % 4 === 0 ? 'plasma_green' : 'ember', ex, ey, 7 + (i % 3) * 2.5, 0, 0.85, true);
      }
    } else if (key === 'skywall') {
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let i = 0; i < (mobFx ? 4 : 6); i++) {
        const ax = sx + sw * (0.14 + i * 0.15) + Math.sin(tick * 0.04 + i) * 8;
        const a = 0.14 + Math.sin(tick * 0.11 + i * 1.4) * 0.07;
        G.fillStyle = i % 2 ? `rgba(255,72,196,${a})` : `rgba(56,232,255,${a})`;
        G.fillRect(Math.round(ax), 10, 12, 134);
      }
      const scanY = (tick * 1.6) % 180;
      G.fillStyle = 'rgba(110,236,255,0.14)'; G.fillRect(0, scanY, W, 2.5);
      G.restore();
      for (let i = 0; i < (mobFx ? 6 : 10); i++) {
        const dx = ((i * 62 + Math.sin(tick * 0.04 + i) * 14) % W);
        const dy = 204 - ((tick * 0.52 + i * 24) % 162);
        drawStagePart(i % 2 ? 'magenta_star' : 'cyan_star', dx, dy, 8.5 + (i % 3) * 2, tick * 0.05 + i, 0.80, true);
      }
    } else if (key === 'satria_city') {
      drawSunbeams(sx + sw * 0.5, 'rgba(255,96,48,{a})', mobFx ? 2 : 3, 94);
      const cx = sx + sw * 0.50;
      const g = 0.34 + Math.sin(tick * 0.16) * 0.15;
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = _rGrad(cx, 44, 4, 44, [[0, `rgba(255,96,48,${g})`], [1, 'rgba(255,32,24,0)']]);
      G.beginPath(); G.arc(cx, 44, 44, 0, Math.PI * 2); G.fill();
      const rp = (tick * 0.025) % 1;
      G.strokeStyle = `rgba(255,168,72,${(1 - rp) * 0.58})`; G.lineWidth = 1.8;
      G.beginPath(); G.arc(cx, 44, 12 + rp * 54, 0, Math.PI * 2); G.stroke();
      G.restore();
      for (let i = 0; i < (mobFx ? 6 : 10); i++) {
        const px = ((i * 64 + tick * 0.55) % W);
        const py = 206 - ((tick * 0.58 + i * 24) % 156);
        drawStagePart(i % 2 ? 'ember' : 'firefly', px, py, 8 + (i % 3) * 2.2, 0, 0.82, true);
      }
    } else if (key === 'nebula_m78') {
      const cx = sx + sw * 0.50;
      const g = 0.38 + Math.sin(tick * 0.14) * 0.15;
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = _rGrad(cx, 40, 4, 52, [[0, `rgba(148,255,224,${g})`], [1, 'rgba(32,224,168,0)']]);
      G.beginPath(); G.arc(cx, 40, 52, 0, Math.PI * 2); G.fill();
      for (let r = 0; r < (mobFx ? 3 : 5); r++) {
        const ang = tick * 0.012 + r * (Math.PI / (mobFx ? 3 : 5));
        G.strokeStyle = 'rgba(136,255,224,0.16)'; G.lineWidth = 6;
        G.beginPath(); G.moveTo(cx, 40); G.lineTo(cx + Math.cos(ang) * 180, 40 + Math.sin(ang) * 120); G.stroke();
      }
      G.restore();
      for (let i = 0; i < (mobFx ? 8 : 14); i++) {
        const mx = ((i * 48 + Math.sin(tick * 0.04 + i) * 16) % W);
        const my = 208 - ((tick * 0.56 + i * 19) % 180);
        const al = 0.55 + Math.sin(tick * 0.12 + i * 1.5) * 0.35;
        drawStagePart(i % 3 === 0 ? 'cyan_star' : 'plasma_green', mx, my, 8.5 + (i % 3) * 2.8, tick * 0.04 + i, al, true);
      }
    } else if (key === 'midgard') {
      // TIRAI AURORA NORDIK BERGELOMBANG + KRISTAL SALJU 6-SISI BERPUTAR + BARA OLYMPUS!
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let i = 0; i < (mobFx ? 3 : 5); i++) {
        const ax = sx + sw * (0.14 + i * 0.14) + Math.sin(tick * 0.03 + i) * 16;
        const ag = 0.16 + Math.sin(tick * 0.07 + i * 1.2) * 0.08;
        G.fillStyle = _rGrad(ax, 42, 4, 54, [[0, `rgba(72,255,212,${ag})`], [1, 'rgba(32,180,255,0)']]);
        G.beginPath(); G.ellipse(ax, 42, 54, 24, -0.15, 0, Math.PI * 2); G.fill();
      }
      const fx0 = sx + sw * 0.92;
      const fg = 0.32 + Math.sin(tick * 0.30) * 0.14;
      G.fillStyle = _rGrad(fx0, 140, 3, 32, [[0, `rgba(255,178,56,${fg})`], [1, 'rgba(255,88,18,0)']]);
      G.beginPath(); G.arc(fx0, 140, 32, 0, Math.PI * 2); G.fill();
      G.restore();
      drawStagePart('ember', fx0 + Math.sin(tick * 0.25) * 3, 134, 14, 0, 0.85, true);
      for (let i = 0; i < (mobFx ? 11 : 20); i++) {
        const spd = 0.42 + (i % 3) * 0.18;
        const fx = ((i * 38 + tick * (spd * 0.95) + Math.sin(tick * 0.05 + i) * 14) % (W + 20)) - 10;
        const fy = ((i * 25 + tick * spd) % 230);
        const sz = 5.5 + (i % 3) * 2.6;
        drawStagePart('snow', fx, fy, sz, tick * 0.05 + i, 0.78 + (i % 2) * 0.16, true);
      }
    } else if (key === 'padepokan') {
      drawSunbeams(sx + sw * 0.5, 'rgba(255,212,110,{a})', mobFx ? 2 : 3, 108);
      for (const frac of [0.075, 0.245, 0.50]) {
        const lx = Math.round(sx + sw * frac);
        const ly = frac === 0.50 ? 132 : 172;
        const pulse = 0.30 + Math.sin(tick * 0.26 + lx) * 0.13;
        G.fillStyle = _rGrad(lx, ly, 2, 30, [[0, `rgba(255,214,98,${pulse})`], [1, 'rgba(255,120,24,0)']]);
        G.beginPath(); G.arc(lx, ly, 30, 0, Math.PI * 2); G.fill();
      }
      // Kelopak teratai putih-emas & kunang-kunang senja bersinar lembut!
      for (let i = 0; i < (mobFx ? 7 : 12); i++) {
        const ex = ((i * 58 + tick * 0.42 + Math.sin(tick * 0.06 + i) * 14) % W);
        const ey = 208 - ((tick * 0.44 + i * 22) % 124);
        const isLotus = i % 3 === 0;
        drawStagePart(isLotus ? 'lotus' : 'firefly', ex, ey, isLotus ? 9.5 : 8.0, isLotus ? tick * 0.07 + i : 0, 0.85, !isLotus);
      }
    }
  } else {
    // Latar gelap bersih sementara 1-2 frame saat gambar arena sedang dimuat (tanpa arena lama!)
    G.fillStyle = '#0d1630';
    G.fillRect(0, 0, W, H);
  }

  if (opts.mood === 'finish') { G.fillStyle = 'rgba(26,8,38,0.42)'; G.fillRect(0, 0, W, H); }
  else if (opts.mood === 'fatality') { G.fillStyle = 'rgba(92,10,20,0.38)'; G.fillRect(0, 0, W, H); }
  G.restore();
  return true;
}

function drawStageForeground(name, opts) {
  // Lapisan kedalaman parallax depan memakai sprite partikel HD bercahaya (1.45x kecepatan kamera -> depth-of-field hidup!)
  opts = opts || {};
  const key = resolveStageKey(name);
  const panPx = getStagePanPx(opts.camX || 0) * 1.45;
  const mobFx = typeof isMobileUI === 'function' && isMobileUI();
  const cnt = mobFx ? 3 : 6;
  if (key === 'midgard') {
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 110 + tick * 1.45 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = ((i * 49 + tick * 1.15) % H);
      drawStagePart('snow', x, y, 11 + (i % 2) * 3, tick * 0.08 + i, 0.72, true);
    }
  } else if (key === 'konoha' || key === 'bali' || key === 'padepokan') {
    const kind = key === 'konoha' ? 'leaf_green' : (key === 'bali' ? 'kamboja' : 'lotus');
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 124 + tick * 1.35 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = ((i * 53 + tick * 0.75 + Math.sin(tick * 0.08 + i) * 12) % (H - 20)) + 10;
      drawStagePart(key === 'konoha' && i % 2 === 0 ? 'sakura' : kind, x, y, 12 + (i % 2) * 3, tick * 0.09 + i, 0.74, false);
    }
  } else if (key === 'marvel_war' || key === 'candi' || key === 'bromo' || key === 'satria_city') {
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 108 + tick * 1.1 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = H - ((tick * 1.2 + i * 44) % H);
      drawStagePart(key === 'marvel_war' && i % 3 === 0 ? 'plasma_green' : 'ember', x, y, 11 + (i % 2) * 3, 0, 0.72, true);
    }
  } else if (key === 'nebula_m78' || key === 'skywall' || key === 'ikn') {
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 116 + tick * 0.9 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = H - ((tick * 0.95 + i * 48) % H);
      const kind = key === 'skywall' ? (i % 2 ? 'magenta_star' : 'cyan_star') : (key === 'nebula_m78' ? 'plasma_green' : 'cyan_star');
      drawStagePart(kind, x, y, 11 + (i % 2) * 3, tick * 0.06 + i, 0.68, true);
    }
  }
}
