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
    const drawClouds = (col, cnt, yBase, spd) => {
      G.fillStyle = col;
      for (let i = 0; i < cnt; i++) {
        const cx = ((i * 155 + tick * spd + panPx * 0.35) % (W + 140)) - 70;
        const cy = yBase + (i % 2) * 14 + Math.sin(tick * 0.02 + i) * 2.5;
        G.beginPath(); G.ellipse(cx, cy, 44 + (i % 3) * 12, 9 + (i % 2) * 4, 0, 0, Math.PI * 2); G.fill();
      }
    };

    if (key === 'alun') {
      drawClouds('rgba(255,250,240,0.16)', mobFx ? 3 : 4, 30, 0.22);
      drawSunbeams(sx + sw * 0.5, 'rgba(255,232,140,{a})', mobFx ? 2 : 3, 92);
      const mx = sx + sw * 0.5;
      const glow = 0.32 + Math.sin(tick * 0.14) * 0.18;
      G.fillStyle = _rGrad(mx, 28, 2, 28, [[0, `rgba(255,244,160,${glow})`], [1, 'rgba(255,190,40,0)']]);
      G.beginPath(); G.arc(mx, 28, 28, 0, Math.PI * 2); G.fill();
      // Kilatan burung/lampu kota halus melintas
      for (let i = 0; i < (mobFx ? 3 : 5); i++) {
        const bx = ((tick * 0.85 + i * 118) % (W + 40)) - 20;
        const by = 46 + (i % 3) * 14 + Math.sin(tick * 0.16 + i * 2) * 3;
        G.fillStyle = 'rgba(255,248,220,0.48)';
        G.fillRect(Math.round(bx), Math.round(by), 3, 1.2);
      }
    } else if (key === 'ikn') {
      drawClouds('rgba(200,240,255,0.14)', mobFx ? 3 : 4, 28, 0.26);
      // Sorot lampu panggung futuristik Istana Garuda menyapu langit!
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 2; i++) {
        const baseX = sx + sw * (i === 0 ? 0.32 : 0.68);
        const sway = Math.sin(tick * 0.025 + i * 2.2) * 58;
        G.fillStyle = 'rgba(88,224,255,0.08)';
        G.beginPath(); G.moveTo(baseX - 6, 175); G.lineTo(baseX + 6, 175); G.lineTo(baseX + sway + 34, 0); G.lineTo(baseX + sway - 34, 0); G.closePath(); G.fill();
      }
      G.restore();
      for (let i = 0; i < (mobFx ? 5 : 9); i++) {
        const px = Math.round(((i * 64 + Math.sin(tick * 0.03 + i) * 14) % W));
        const py = Math.round(200 - ((tick * 0.45 + i * 26) % 150));
        G.fillStyle = i % 2 ? 'rgba(110,238,255,0.68)' : 'rgba(255,224,110,0.65)';
        G.fillRect(px, py, 2, 2);
      }
    } else if (key === 'bromo') {
      drawClouds('rgba(255,228,200,0.15)', mobFx ? 3 : 4, 34, 0.18);
      drawSunbeams(sx + sw * 0.25, 'rgba(255,196,120,{a})', mobFx ? 2 : 3, 86);
      const kx = sx + Math.round(sw * 0.67);
      for (let i = 0; i < (mobFx ? 5 : 7); i++) {
        const p = ((tick * 0.0075 + i / 7) % 1);
        G.fillStyle = `rgba(255,244,230,${(1 - p) * 0.26})`;
        G.beginPath(); G.arc(kx + Math.sin(tick * 0.03 + i * 2) * 12 + p * 32, 108 - p * 68, 7 + p * 20, 0, Math.PI * 2); G.fill();
      }
      // Lapisan kabut lembah mengalir perlahan
      G.fillStyle = 'rgba(220,235,255,0.10)';
      for (let i = 0; i < 3; i++) {
        const mx = ((i * 190 + tick * 0.35) % (W + 180)) - 90;
        G.beginPath(); G.ellipse(mx, 168 + i * 8, 74, 10, 0, 0, Math.PI * 2); G.fill();
      }
    } else if (key === 'bali') {
      drawSunbeams(sx + sw * 0.52, 'rgba(255,178,96,{a})', mobFx ? 2 : 3, 104);
      // Kelopak kamboja berputar + asap dupa halus
      for (let i = 0; i < (mobFx ? 7 : 12); i++) {
        const px = ((i * 58 + tick * 0.52) % (W + 24)) - 12;
        const py = ((i * 33 + tick * 0.36 + Math.sin(tick * 0.07 + i) * 9) % 210) + 12;
        G.save(); G.translate(px, py); G.rotate(tick * 0.08 + i);
        G.fillStyle = i % 3 === 0 ? 'rgba(255,220,96,0.88)' : 'rgba(255,252,232,0.88)';
        G.fillRect(-1.8, -1.0, 3.6, 2.0); G.restore();
      }
    } else if (key === 'candi') {
      drawSunbeams(sx + sw * 0.5, 'rgba(255,156,88,{a})', mobFx ? 2 : 3, 98);
      for (const frac of [0.203, 0.805]) {
        const tx = Math.round(sx + sw * frac);
        const flk = Math.sin(tick * 0.38 + tx) * 3;
        const pulse = 0.38 + Math.sin(tick * 0.32 + tx) * 0.16;
        G.fillStyle = _rGrad(tx, 156, 2, 28, [[0, `rgba(255,204,88,${pulse})`], [1, 'rgba(255,110,20,0)']]);
        G.beginPath(); G.arc(tx, 156, 28, 0, Math.PI * 2); G.fill();
        // Lidah api obor hidup
        G.fillStyle = 'rgba(255,232,110,0.88)';
        G.beginPath(); G.moveTo(tx - 3.5, 158); G.lineTo(tx + flk * 0.4, 146 - Math.abs(flk)); G.lineTo(tx + 3.5, 158); G.closePath(); G.fill();
      }
      for (let i = 0; i < (mobFx ? 5 : 9); i++) {
        const fx = ((i * 72 + Math.sin(tick * 0.05 + i) * 16) % W);
        const fy = 198 - ((tick * 0.42 + i * 24) % 116);
        G.fillStyle = i % 2 ? 'rgba(255,226,112,0.85)' : 'rgba(255,124,48,0.78)';
        G.fillRect(Math.round(fx), Math.round(fy), 2.2, 2.2);
      }
    } else if (key === 'konoha') {
      drawClouds('rgba(255,248,236,0.14)', mobFx ? 2 : 3, 26, 0.24);
      // Daun Konoha tertiup angin & uap panas ramen Ichiraku!
      for (let i = 0; i < (mobFx ? 8 : 13); i++) {
        const lx = ((i * 58 + tick * 0.78) % (W + 24)) - 12;
        const ly = ((i * 35 + tick * 0.42 + Math.sin(tick * 0.08 + i) * 10) % 210) + 12;
        G.save(); G.translate(lx, ly); G.rotate(tick * 0.1 + i);
        G.fillStyle = i % 3 === 0 ? 'rgba(255,176,204,0.85)' : (i % 2 ? 'rgba(130,238,112,0.88)' : 'rgba(255,174,72,0.85)');
        G.fillRect(-2.0, -1.0, 4.0, 2.0); G.restore();
      }
      const rx = sx + sw * 0.92;
      const glow = 0.28 + Math.sin(tick * 0.16) * 0.12;
      G.fillStyle = _rGrad(rx, 146, 2, 28, [[0, `rgba(255,212,110,${glow})`], [1, 'rgba(255,150,40,0)']]);
      G.beginPath(); G.arc(rx, 146, 28, 0, Math.PI * 2); G.fill();
    } else if (key === 'marvel_war') {
      // PORTAL EMAS ENDGAME BERPUTAR HIDUP + PETIR ZAMRUD KASTIL LATVERIA + HUJAN BARA PERANG!
      const px0 = sx + sw * 0.65, py0 = 118;
      const pg = 0.28 + Math.sin(tick * 0.18) * 0.12;
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = _rGrad(px0, py0, 4, 40, [[0, `rgba(255,212,84,${pg})`], [1, 'rgba(255,112,24,0)']]);
      G.beginPath(); G.arc(px0, py0, 40, 0, Math.PI * 2); G.fill();
      // Cincin percikan api Sling Ring berputar 60 FPS!
      G.strokeStyle = 'rgba(255,204,64,0.62)'; G.lineWidth = 2.0;
      G.beginPath(); G.ellipse(px0, py0, 22 + Math.sin(tick * 0.2) * 1.5, 28, 0, tick * 0.14, tick * 0.14 + 4.8); G.stroke();
      for (let i = 0; i < (mobFx ? 5 : 8); i++) {
        const a = tick * 0.16 + i * (Math.PI * 2 / (mobFx ? 5 : 8));
        const spx = px0 + Math.cos(a) * 24, spy = py0 + Math.sin(a) * 29;
        G.fillStyle = i % 2 ? '#fff098' : '#ff8818';
        G.fillRect(Math.round(spx), Math.round(spy), 2.5, 2.5);
      }
      // Pendar & kilat zamrud Kastil Latveria
      const lx0 = sx + sw * 0.82, ly0 = 74;
      G.fillStyle = _rGrad(lx0, ly0, 4, 34, [[0, `rgba(56,255,148,${pg * 0.92})`], [1, 'rgba(16,180,96,0)']]);
      G.beginPath(); G.arc(lx0, ly0, 34, 0, Math.PI * 2); G.fill();
      if (tick % 44 < 5) {
        G.strokeStyle = 'rgba(128,255,184,0.88)'; G.lineWidth = 1.6;
        G.beginPath(); G.moveTo(lx0, 0); G.lineTo(lx0 - 6, 36); G.lineTo(lx0 + 4, 54); G.lineTo(lx0, ly0); G.stroke();
      }
      G.restore();
      for (let i = 0; i < (mobFx ? 7 : 12); i++) {
        const ex = Math.round(((i * 62 + tick * 0.85) % (W + 16)) - 8);
        const ey = Math.round(210 - ((tick * 0.65 + i * 24) % 135));
        G.fillStyle = i % 3 === 0 ? 'rgba(92,255,164,0.78)' : (i % 2 ? 'rgba(255,204,68,0.86)' : 'rgba(255,96,36,0.80)');
        G.fillRect(ex, ey, 2.4, 2.4);
      }
    } else if (key === 'skywall') {
      // Aurora tirai dimensi magenta-cyan bergelombang hidup + sinyal energi menara!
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
    } else if (key === 'satria_city') {
      drawSunbeams(sx + sw * 0.5, 'rgba(255,96,48,{a})', mobFx ? 2 : 3, 94);
      // Cincin gelombang Power Stone Merah-Emas memancar dari puncak menara!
      const cx = sx + sw * 0.50;
      const g = 0.34 + Math.sin(tick * 0.16) * 0.15;
      G.save(); G.globalCompositeOperation = 'lighter';
      G.fillStyle = _rGrad(cx, 44, 4, 44, [[0, `rgba(255,96,48,${g})`], [1, 'rgba(255,32,24,0)']]);
      G.beginPath(); G.arc(cx, 44, 44, 0, Math.PI * 2); G.fill();
      const rp = (tick * 0.025) % 1;
      G.strokeStyle = `rgba(255,168,72,${(1 - rp) * 0.58})`; G.lineWidth = 1.8;
      G.beginPath(); G.arc(cx, 44, 12 + rp * 54, 0, Math.PI * 2); G.stroke();
      G.restore();
    } else if (key === 'nebula_m78') {
      // Sinar berputar Menara Plasma Spark M78 + hujan cahaya bintang kosmik!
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
      for (let i = 0; i < (mobFx ? 7 : 12); i++) {
        const mx = Math.round(((i * 54 + Math.sin(tick * 0.04 + i) * 16) % W));
        const my = Math.round(204 - ((tick * 0.55 + i * 20) % 175));
        G.fillStyle = i % 2 ? 'rgba(136,255,220,0.88)' : 'rgba(255,255,255,0.82)';
        G.fillRect(mx, my, 2.2, 2.2);
      }
    } else if (key === 'midgard') {
      // TIRAI AURORA NORDIK BERGELOMBANG + SALJU MULTI-DEPTH + TUNGKU API OLYMPUS!
      G.save(); G.globalCompositeOperation = 'lighter';
      for (let i = 0; i < (mobFx ? 3 : 5); i++) {
        const ax = sx + sw * (0.14 + i * 0.14) + Math.sin(tick * 0.03 + i) * 16;
        const ag = 0.16 + Math.sin(tick * 0.07 + i * 1.2) * 0.08;
        G.fillStyle = _rGrad(ax, 42, 4, 54, [[0, `rgba(72,255,212,${ag})`], [1, 'rgba(32,180,255,0)']]);
        G.beginPath(); G.ellipse(ax, 42, 54, 24, -0.15, 0, Math.PI * 2); G.fill();
      }
      const fx0 = sx + sw * 0.92;
      const fg = 0.30 + Math.sin(tick * 0.30) * 0.14;
      G.fillStyle = _rGrad(fx0, 140, 3, 32, [[0, `rgba(255,178,56,${fg})`], [1, 'rgba(255,88,18,0)']]);
      G.beginPath(); G.arc(fx0, 140, 32, 0, Math.PI * 2); G.fill();
      G.restore();
      G.fillStyle = 'rgba(232,248,255,0.86)';
      for (let i = 0; i < (mobFx ? 10 : 18); i++) {
        const spd = i % 2 ? 0.65 : 0.42;
        const fx = Math.round(((i * 42 + tick * (spd * 0.9) + Math.sin(tick * 0.05 + i) * 12) % (W + 16)) - 8);
        const fy = Math.round(((i * 27 + tick * spd) % 224));
        const sz = i % 3 === 0 ? 2.5 : 1.8;
        G.fillRect(fx, fy, sz, sz);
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
      // Kelopak teratai & kunang-kunang senja berayun lembut
      for (let i = 0; i < (mobFx ? 6 : 10); i++) {
        const ex = Math.round(((i * 68 + tick * 0.40 + Math.sin(tick * 0.06 + i) * 14) % W));
        const ey = Math.round(202 - ((tick * 0.42 + i * 24) % 116));
        G.fillStyle = i % 3 === 0 ? 'rgba(255,250,240,0.88)' : (i % 2 ? 'rgba(255,232,120,0.88)' : 'rgba(255,164,64,0.82)');
        G.fillRect(ex, ey, 2.4, 2.4);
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
  // Lapisan kedalaman parallax depan (daun/salju/bara/partikel cahaya melintas lebih cepat dari latar -> efek video 2.5D hidup!)
  opts = opts || {};
  const key = resolveStageKey(name);
  const panPx = getStagePanPx(opts.camX || 0) * 1.45;
  const mobFx = typeof isMobileUI === 'function' && isMobileUI();
  const cnt = mobFx ? 3 : 6;
  G.save();
  if (key === 'midgard') {
    G.fillStyle = 'rgba(235,250,255,0.52)';
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 110 + tick * 1.45 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = ((i * 49 + tick * 1.15) % H);
      G.fillRect(Math.round(x), Math.round(y), 3.2, 3.2);
    }
  } else if (key === 'konoha' || key === 'bali' || key === 'padepokan') {
    const col = key === 'konoha' ? 'rgba(138,242,118,0.58)' : (key === 'bali' ? 'rgba(255,246,210,0.55)' : 'rgba(255,232,140,0.58)');
    G.fillStyle = col;
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 124 + tick * 1.35 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = ((i * 53 + tick * 0.75 + Math.sin(tick * 0.08 + i) * 12) % (H - 20)) + 10;
      G.beginPath(); G.ellipse(x, y, 3.6, 1.7, tick * 0.09 + i, 0, Math.PI * 2); G.fill();
    }
  } else if (key === 'marvel_war' || key === 'candi' || key === 'bromo' || key === 'satria_city') {
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 108 + tick * 1.1 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = H - ((tick * 1.2 + i * 44) % H);
      G.fillStyle = i % 2 ? 'rgba(255,198,68,0.56)' : 'rgba(255,98,38,0.52)';
      G.fillRect(Math.round(x), Math.round(y), 2.8, 2.8);
    }
  } else if (key === 'nebula_m78' || key === 'skywall' || key === 'ikn') {
    for (let i = 0; i < cnt; i++) {
      const x = ((i * 116 + tick * 0.9 + panPx) % (W + 40) + W + 40) % (W + 40) - 20;
      const y = H - ((tick * 0.95 + i * 48) % H);
      G.fillStyle = key === 'skywall' ? (i % 2 ? 'rgba(255,88,200,0.48)' : 'rgba(88,236,255,0.48)') : 'rgba(136,255,228,0.50)';
      G.fillRect(Math.round(x), Math.round(y), 2.6, 2.6);
    }
  }
  G.restore();
}
