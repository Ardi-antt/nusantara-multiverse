'use strict';
// ===== STAGES: 10 Arena Nusantara & Multiverse 32-Bit KOF Pixel Art (100% Aset Resmi assets/stages/*.jpg) =====

const StageImages = {};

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

  if (StageImages[key] && StageImages[key].width) {
    // Render langsung aset arena KOF 32-bit resolusi penuh yang diperlebar kanan-kiri dengan pan kamera halus
    const sx = -78 + panPx;
    const sw = W + 156;
    G.imageSmoothingEnabled = true;
    G.drawImage(StageImages[key], sx, 0, sw, H);

    // Efek atmosfer hidup halus di atas arena (kilau api Monas, asap Bromo, kelopak Bali, pendar obor Borobudur)
    if (key === 'alun') {
      const mx = sx + sw * 0.5;
      const glow = 0.28 + Math.sin(tick * 0.12) * 0.16;
      G.fillStyle = _rGrad(mx, 28, 2, 24, [[0, `rgba(255,240,145,${glow})`], [1, 'rgba(255,190,40,0)']]);
      G.beginPath(); G.arc(mx, 28, 24, 0, Math.PI * 2); G.fill();
    } else if (key === 'bromo') {
      const kx = sx + Math.round(sw * 0.67);
      for (let i = 0; i < 5; i++) {
        const p = ((tick * 0.007 + i / 5) % 1);
        G.fillStyle = `rgba(255,244,230,${(1 - p) * 0.22})`;
        G.beginPath(); G.arc(kx + Math.sin(tick * 0.028 + i * 2) * 10 + p * 26, 108 - p * 58, 7 + p * 16, 0, Math.PI * 2); G.fill();
      }
    } else if (key === 'bali') {
      G.fillStyle = 'rgba(255,252,226,0.85)';
      for (let i = 0; i < 8; i++) {
        G.fillRect(Math.round(((i * 68 + tick * 0.42) % (W + 20)) - 10), Math.round(((i * 37 + tick * 0.32 + Math.sin(tick * 0.06 + i) * 8) % 210) + 12), 2.2, 2.2);
      }
    } else if (key === 'candi') {
      for (const frac of [0.203, 0.805]) {
        const tx = Math.round(sx + sw * frac);
        const pulse = 0.34 + Math.sin(tick * 0.32 + tx) * 0.14;
        G.fillStyle = _rGrad(tx, 156, 2, 24, [[0, `rgba(255,198,82,${pulse})`], [1, 'rgba(255,110,20,0)']]);
        G.beginPath(); G.arc(tx, 156, 24, 0, Math.PI * 2); G.fill();
      }
    } else if (key === 'konoha') {
      // Daun Konoha melayang lembut & pendar hangat lampion ramen Ichiraku!
      for (let i = 0; i < 8; i++) {
        const lx = Math.round(((i * 72 + tick * 0.55) % (W + 24)) - 12);
        const ly = Math.round(((i * 39 + tick * 0.36 + Math.sin(tick * 0.05 + i) * 9) % 205) + 14);
        G.fillStyle = i % 2 ? 'rgba(130,232,112,0.85)' : 'rgba(255,168,72,0.82)';
        G.fillRect(lx, ly, 2.8, 1.8);
      }
      const glow = 0.24 + Math.sin(tick * 0.14) * 0.10;
      G.fillStyle = _rGrad(sx + sw * 0.92, 146, 2, 26, [[0, `rgba(255,212,110,${glow})`], [1, 'rgba(255,150,40,0)']]);
      G.beginPath(); G.arc(sx + sw * 0.92, 146, 26, 0, Math.PI * 2); G.fill();
    } else if (key === 'marvel_war') {
      // Kilau portal emas Endgame & pendar kastil zamrud Latveria!
      const pg = 0.24 + Math.sin(tick * 0.16) * 0.12;
      G.fillStyle = _rGrad(sx + sw * 0.65, 118, 4, 34, [[0, `rgba(255,204,72,${pg})`], [1, 'rgba(255,112,24,0)']]);
      G.beginPath(); G.arc(sx + sw * 0.65, 118, 34, 0, Math.PI * 2); G.fill();
      G.fillStyle = _rGrad(sx + sw * 0.82, 74, 4, 30, [[0, `rgba(56,255,148,${pg * 0.85})`], [1, 'rgba(16,180,96,0)']]);
      G.beginPath(); G.arc(sx + sw * 0.82, 74, 30, 0, Math.PI * 2); G.fill();
      for (let i = 0; i < 6; i++) {
        const px = Math.round(((i * 88 + tick * 0.7) % (W + 16)) - 8);
        const py = Math.round(188 - ((tick * 0.55 + i * 28) % 92));
        G.fillStyle = i % 2 ? 'rgba(255,196,68,0.82)' : 'rgba(255,96,36,0.75)';
        G.fillRect(px, py, 2.2, 2.2);
      }
    } else if (key === 'skywall') {
      // Aurora tirai dimensi magenta-cyan berkilau halus!
      for (let i = 0; i < 4; i++) {
        const ax = sx + sw * (0.18 + i * 0.21);
        const a = 0.12 + Math.sin(tick * 0.09 + i * 1.4) * 0.06;
        G.fillStyle = i % 2 ? `rgba(255,72,196,${a})` : `rgba(56,232,255,${a})`;
        G.fillRect(Math.round(ax), 16, 10, 120);
      }
    } else if (key === 'satria_city') {
      // Pendar kristal Power Stone Merah-Emas di atas menara Jakarta!
      const cx = sx + sw * 0.50;
      const g = 0.30 + Math.sin(tick * 0.15) * 0.14;
      G.fillStyle = _rGrad(cx, 44, 4, 38, [[0, `rgba(255,96,48,${g})`], [1, 'rgba(255,32,24,0)']]);
      G.beginPath(); G.arc(cx, 44, 38, 0, Math.PI * 2); G.fill();
    } else if (key === 'nebula_m78') {
      // Sinar Menara Plasma Spark M78 & partikel cahaya kosmik zamrud!
      const cx = sx + sw * 0.50;
      const g = 0.34 + Math.sin(tick * 0.12) * 0.14;
      G.fillStyle = _rGrad(cx, 40, 4, 46, [[0, `rgba(148,255,224,${g})`], [1, 'rgba(32,224,168,0)']]);
      G.beginPath(); G.arc(cx, 40, 46, 0, Math.PI * 2); G.fill();
      for (let i = 0; i < 8; i++) {
        const mx = Math.round(((i * 64 + Math.sin(tick * 0.04 + i) * 14) % W));
        const my = Math.round(196 - ((tick * 0.45 + i * 24) % 165));
        G.fillStyle = i % 2 ? 'rgba(136,255,220,0.82)' : 'rgba(255,255,255,0.78)';
        G.fillRect(mx, my, 2, 2);
      }
    } else if (key === 'midgard') {
      // Salju halus Midgard + kilau aurora biru-zamrud + pendar tungku api Olympus!
      const ag = 0.18 + Math.sin(tick * 0.08) * 0.08;
      G.fillStyle = _rGrad(sx + sw * 0.28, 42, 4, 54, [[0, `rgba(72,255,212,${ag})`], [1, 'rgba(32,180,255,0)']]);
      G.beginPath(); G.arc(sx + sw * 0.28, 42, 54, 0, Math.PI * 2); G.fill();
      const fg = 0.26 + Math.sin(tick * 0.28) * 0.12;
      G.fillStyle = _rGrad(sx + sw * 0.92, 140, 3, 28, [[0, `rgba(255,178,56,${fg})`], [1, 'rgba(255,88,18,0)']]);
      G.beginPath(); G.arc(sx + sw * 0.92, 140, 28, 0, Math.PI * 2); G.fill();
      G.fillStyle = 'rgba(232,248,255,0.82)';
      for (let i = 0; i < 10; i++) {
        const fx = Math.round(((i * 54 + tick * 0.35 + Math.sin(tick * 0.04 + i) * 10) % (W + 16)) - 8);
        const fy = Math.round(((i * 31 + tick * 0.48) % 218));
        G.fillRect(fx, fy, 2, 2);
      }
    } else if (key === 'padepokan') {
      // Pendar hangat lampu gantung Pendopo & obor batu Padepokan + kunang-kunang senja!
      for (const frac of [0.075, 0.245, 0.50]) {
        const lx = Math.round(sx + sw * frac);
        const ly = frac === 0.50 ? 132 : 172;
        const pulse = 0.26 + Math.sin(tick * 0.24 + lx) * 0.11;
        G.fillStyle = _rGrad(lx, ly, 2, 26, [[0, `rgba(255,210,96,${pulse})`], [1, 'rgba(255,120,24,0)']]);
        G.beginPath(); G.arc(lx, ly, 26, 0, Math.PI * 2); G.fill();
      }
      for (let i = 0; i < 6; i++) {
        const ex = Math.round(((i * 82 + tick * 0.32 + Math.sin(tick * 0.06 + i) * 12) % W));
        const ey = Math.round(188 - ((tick * 0.38 + i * 26) % 98));
        G.fillStyle = i % 2 ? 'rgba(255,232,120,0.84)' : 'rgba(255,164,64,0.78)';
        G.fillRect(ex, ey, 2.2, 2.2);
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

function drawStageForeground() {
  // Tidak ada layer pagar prosedural lama — seluruh foreground sudah menyatu pada aset 32-bit resmi
}
