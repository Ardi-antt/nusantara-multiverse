'use strict';
// ===== WARLOK: NPC Warga Lokal Indonesia Khusus (TIDAK memakai sprite karakter utama!) =====
// Mendukung pemuatan aset PNG khusus di assets/sprites/warlok/*.png + sprite 16-bit pixel-art independen.

const WARLOK_CHEERS = {
  idle: [
    'SEMANGAT BANG!', 'GAS TERUS!', 'SERU BANGET NIH!', 'AYO ADU JURUS!',
    'MANTAP JIWA!', 'NONTON DULU AH!', 'HIDUP NUSANTARA!', 'KEREN BANGET!'
  ],
  combo: ['ASEK KOMBO!', 'MANTAP KANG!', 'TERUS HAJAR!', 'GILA GERAKANNYA!', 'KASIH PAHAM!'],
  big:   ['WADUH KERAS!', 'GOKIL BANGET!', 'DUARRR!!', 'EDAN TENAN!', 'WOHOO!!'],
  power: ['KELUAR JURUS!', 'SAKTI MANDRAGUNA!', 'AWAS KENA!', 'MENYALA ABANGKU!'],
  block: ['TANGKISAN KUAT!', 'AMAN KANG!', 'RAPIH PERTAHANANNYA!'],
  ko:    ['KO!! MENANG!!', 'JUARA SEJATI!', 'LUAR BIASA!!', 'TEPUK TANGAN!!'],
  tap:   ['AYO MENANGKAN!', 'KAMI DUKUNG KAMU!', 'SEMANGAT TERUS!', 'GAS POL!']
};

const PASSER_LINES = {
  motor:   ['TIN! TIN!', 'PERMISI KANG!', 'NGEBUT DULU!', 'OJOL LEWAT!', 'GAS POL!'],
  jalan:   ['WAH ADA LAGA!', 'SERU BANGET!', 'MANTAP KANG!', 'LIAT BENTAR AH!'],
  gerobak: ['BAKSO! BAKSO!', 'MIE AYAM PANAS!', 'BAKSO URAT!', 'ES TEH MANIS!'],
  sepeda:  ['KRING! KRING!', 'MINGGIR KANG!', 'SEHAT TERUS!']
};

// Loader aset PNG khusus Warlok 32-bit KOF + Strip Jalan 6-Frame (Ringan tanpa 33 offscreen canvas siluet!)
const WarlokAssets = {};
const WarlokWalkStrips = {};
(function preloadWarlokAssets() {
  const npcIds = [
    'pak_rt', 'pak_haji', 'bu_sari', 'teh_rina', 'mbak_dewi', 'mas_budi', 'mas_andi', 'bang_udin', 'bli_made', 'mas_bromo',
    'shinobi_konoha', 'koki_ramen', 'agen_shield', 'ilmuwan_touto', 'warga_satria', 'petugas_m78', 'penjaga_m78', 'pandai_nordik',
    'warga_sparta', 'siswa_psht', 'pelatih_silat', 'warga_latveria'
  ];
  const allKeys = [];
  for (const id of npcIds) {
    allKeys.push(id, id + '_2');
    const wimg = new Image();
    wimg.decoding = 'async';
    wimg.onload = () => {
      if (wimg.width > 0) WarlokWalkStrips[id] = { img: wimg, fw: Math.round(wimg.width / 6), fh: wimg.height };
    };
    wimg.src = 'assets/sprites/warlok/' + id + '_walk.png?v=32';
  }
  allKeys.push('motor', 'gerobak', 'sepeda');
  for (const key of allKeys) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => { if (img.width > 0) WarlokAssets[key] = img; };
    img.src = 'assets/sprites/warlok/' + key + '.png?v=32';
  }
})();

// 22 Profil NPC Warlok resmi (10 Indonesia + 12 Multiverse & Padepokan Tematik!)
const WARLOK_ARCHETYPES = [
  { id: 'pak_rt',         name: 'Pak RT' },
  { id: 'pak_haji',       name: 'Pak Haji' },
  { id: 'bu_sari',        name: 'Bu Sari' },
  { id: 'teh_rina',       name: 'Teh Rina' },
  { id: 'mbak_dewi',      name: 'Mbak Dewi' },
  { id: 'mas_budi',       name: 'Mas Budi' },
  { id: 'mas_andi',       name: 'Mas Andi' },
  { id: 'bang_udin',      name: 'Bang Udin' },
  { id: 'bli_made',       name: 'Bli Made' },
  { id: 'mas_bromo',      name: 'Mas Tengger' },
  { id: 'shinobi_konoha', name: 'Shinobi Konoha' },
  { id: 'koki_ramen',     name: 'Koki Ichiraku' },
  { id: 'agen_shield',    name: 'Agen S.H.I.E.L.D.' },
  { id: 'ilmuwan_touto',  name: 'Ilmuwan Touto' },
  { id: 'warga_satria',   name: 'Fans Satria' },
  { id: 'petugas_m78',    name: 'Petugas M78' },
  { id: 'penjaga_m78',    name: 'Penjaga Plasma' },
  { id: 'pandai_nordik',  name: 'Pandai Besi Nordik' },
  { id: 'warga_sparta',   name: 'Prajurit Sparta' },
  { id: 'siswa_psht',     name: 'Siswa Silat PSHT' },
  { id: 'pelatih_silat',  name: 'Sesepuh Padepokan' },
  { id: 'warga_latveria', name: 'Penjaga Latveria' }
];

function drawNpcWarlok(arch, x, y, face, opts) {
  opts = opts || {};
  const sp1 = WarlokAssets[arch.id];
  if (!sp1 || !sp1.width) return; // Hanya render aset PNG 32-bit resmi (tanpa NPC kotak-kotak lama!)
  const sp2 = WarlokAssets[arch.id + '_2'] || sp1;
  // Kanvas PNG Warlok seragam 160x268 (tinggi kepala-ke-kaki identik 192px) -> targetH 102 = tinggi manusia seragam 73px!
  const targetH = 102;
  const cheer = opts.cheer || 0;
  const shock = opts.shock || 0;
  const walking = !!opts.walking;
  const walkPh = opts.walkPh || 0;
  const seed = opts.seed || 0;

  // Rig 2.5D Artikulasi Bersegmen per NPC (kepala menoleh lebih dulu, bahu & tangan berayun alami, kaki menapak!)
  const anim = opts.anim || (opts._fallbackAnim = { mix: 0, oy: 0, sx: 1, sy: 1, rot: 0, skx: 0, lastFace: face || 1, oldFace: face || 1, turnProg: 1, lastTick: -1 });
  if (anim.turnProg == null) { anim.lastFace = face || 1; anim.oldFace = face || 1; anim.turnProg = 1; }

  const t = tick * 0.095 + seed * 1.7;
  const cheerWave = Math.sin(tick * 0.28 + seed * 1.3);
  const idleWave = Math.sin(tick * 0.06 + seed * 2.1);
  const targetMix = walking
    ? (0.5 - 0.5 * Math.sin(walkPh))
    : ((cheer > 0 || shock > 0) ? (cheerWave > -0.15 ? 1 : 0) : (idleWave > 0.15 ? 1 : 0));

  let tOy = 0, tSx = 1, tSy = 1, tRot = 0, tSkx = 0;
  if (walking) {
    tOy = -Math.abs(Math.sin(walkPh)) * 2.6;
    tRot = Math.sin(walkPh) * 0.026;
    tSkx = 0.032 + Math.sin(walkPh) * 0.022;
    tSy = 1 - Math.abs(Math.sin(walkPh)) * 0.018;
    tSx = 1 + Math.abs(Math.sin(walkPh)) * 0.015;
  } else if (shock > 0) {
    // Reaksi kaget / terpental ringan saat ada Super, Summon, atau KO di arena!
    const jumpArc = Math.sin(clamp(shock / 18, 0, 1) * Math.PI);
    tOy = -jumpArc * (6.5 + (seed % 3));
    tSy = 1 + jumpArc * 0.055;
    tSx = 1 - jumpArc * 0.035;
    tRot = Math.sin(tick * 0.45 + seed) * 0.035;
  } else if (cheer > 0) {
    const hop = Math.max(0, Math.sin(tick * 0.28 + seed));
    tOy = -hop * (4.6 + (seed % 2.4));
    tSy = 1 + (hop > 0.2 ? hop * 0.036 : -0.028);
    tSx = 2 - tSy;
    tRot = Math.sin(tick * 0.20 + seed) * 0.024;
    tSkx = Math.sin(tick * 0.20 + seed) * 0.020;
  } else {
    tOy = -Math.abs(Math.sin(t * 0.72)) * 0.9;
    tSy = 1 + Math.sin(t) * 0.018;
    tSx = 1 - Math.sin(t) * 0.014;
    tSkx = Math.sin(t * 0.5) * 0.016;
    tRot = Math.sin(t * 0.5) * 0.012;
  }

  if (anim.lastTick !== tick) {
    anim.lastTick = tick;
    // Putar badan 3D berurutan (kepala -> bahu -> pinggang -> kaki) ketika NPC menoleh mengikuti laga!
    if (face !== anim.lastFace) {
      anim.oldFace = anim.lastFace;
      anim.lastFace = face;
      anim.turnProg = 0.0;
    }
    if (anim.turnProg < 1) anim.turnProg = Math.min(1, anim.turnProg + 0.12);
    const mixSpd = walking ? 0.26 : (cheer > 0 ? 0.22 : 0.12);
    anim.mix = lerp(anim.mix, targetMix, mixSpd);
    anim.oy = lerp(anim.oy, tOy, 0.22);
    anim.sx = lerp(anim.sx, tSx, 0.20);
    anim.sy = lerp(anim.sy, tSy, 0.20);
    anim.rot = lerp(anim.rot, tRot, 0.18);
    anim.skx = lerp(anim.skx, tSkx, 0.18);
  }

  G.fillStyle = 'rgba(0,0,0,0.34)';
  G.beginPath(); G.ellipse(Math.round(x), Math.round(y), 15, 3.3, 0, 0, Math.PI * 2); G.fill();
  if (!sp1 || !sp1.width) return;

  const walkStrip = walking ? WarlokWalkStrips[arch.id] : null;
  const m = clamp(anim.mix, 0, 1);
  const useF2 = sp2 !== sp1 && m >= 0.5;
  const activeSp = walkStrip ? walkStrip.img : (useF2 ? sp2 : sp1);
  const srcX = walkStrip ? (((Math.floor(walkPh * 1.15) % 6) + 6) % 6) * walkStrip.fw : 0;
  const srcW = walkStrip ? walkStrip.fw : activeSp.width;
  const srcH = walkStrip ? walkStrip.fh : activeSp.height;

  // Render 3-Zona Artikulasi (Kepala menoleh/mengangguk + Badan atas berayun + Kaki menapak alami -> nol kaku PNG!)
  const sc = targetH / srcH;
  const dw = Math.round(srcW * sc), dh = Math.round(targetH);
  const mobLow = typeof isMobileUI === 'function' && isMobileUI();
  const turning = anim.turnProg < 0.98 && anim.oldFace !== face;
  G.save(); G.globalAlpha = 1; G.imageSmoothingEnabled = false;
  G.translate(Math.round(x), Math.round(y + anim.oy));
  if (anim.rot) G.rotate(anim.rot);
  if (anim.skx) G.transform(1, 0, -anim.skx, 1, 0, 0);
  if (mobLow && !turning && !cheer && !shock) {
    G.scale(anim.sx * (face < 0 ? -1 : 1), anim.sy);
    G.drawImage(activeSp, srcX, 0, srcW, srcH, Math.round(-dw / 2), -dh + 3, dw, dh);
  } else {
    // 3 zona tubuh: 0=Kepala(0..32%), 1=Tubuh/Lengan(32..68%), 2=Kaki(68..100%)
    const cuts = [0, 0.32, 0.68, 1.0];
    const tp = anim.turnProg;
    const headSway = Math.sin(t * 1.15 - 0.7) * (cheer > 0 ? 1.8 : 0.9);
    const bodySway = Math.sin(t * 1.15) * (cheer > 0 ? 1.4 : 0.6);
    for (let i = 0; i < 3; i++) {
      const f0 = cuts[i], f1 = cuts[i + 1];
      // Kepala menoleh lebih cepat (threshold 0.30), badan (0.52), kaki (0.72)!
      const turnFace = turning ? (tp >= (0.30 + i * 0.21) ? face : anim.oldFace) : face;
      const ox = i === 0 ? headSway : (i === 1 ? bodySway : 0);
      const oy = i === 0 ? Math.sin(t * 1.3) * 0.6 : 0;
      G.save();
      G.scale(anim.sx * (turnFace < 0 ? -1 : 1), anim.sy);
      G.drawImage(activeSp, srcX, f0 * srcH, srcW, (f1 - f0) * srcH + 0.6,
        Math.round(-dw / 2 + ox), Math.round(-dh + 3 + f0 * dh + oy),
        dw, Math.round((f1 - f0) * dh + 1.0));
      G.restore();
    }
  }
  G.restore();
}

// ===== KENDARAAN WARLOK (100% ASET PNG 32-BIT RESMI assets/sprites/warlok/*.png) =====
function drawMotorWarlok(p) {
  const sp = WarlokAssets.motor;
  if (!sp || !sp.width) return;
  const sc = p.scale || 1.16;
  const bounce = Math.sin(tick * 0.38 + p.seed) * 0.75 + Math.sin(tick * 0.16 + p.seed * 2) * 0.45;
  const pitch = Math.sin(tick * 0.22 + p.seed) * 0.018;
  const dh = Math.round(74 * (sc / 1.16)), dw = Math.round(dh * (sp.width / Math.max(1, sp.height)));
  G.fillStyle = 'rgba(0,0,0,0.40)';
  G.beginPath(); G.ellipse(Math.round(p.x), Math.round(p.y + 1), Math.round(dw * 0.42), 4.2, 0, 0, Math.PI * 2); G.fill();
  G.save(); G.globalAlpha = 1; G.imageSmoothingEnabled = true;
  G.translate(Math.round(p.x), Math.round(p.y - bounce));
  G.scale(p.dir < 0 ? -1 : 1, 1);
  G.rotate(pitch);
  G.fillStyle = 'rgba(255,248,165,0.22)';
  G.beginPath(); G.moveTo(dw * 0.34, -dh * 0.46); G.lineTo(dw * 0.78, -dh * 0.58); G.lineTo(dw * 0.78, -dh * 0.22); G.lineTo(dw * 0.34, -dh * 0.36); G.closePath(); G.fill();
  G.drawImage(sp, Math.round(-dw / 2), -dh + 2, dw, dh);
  G.restore();
}

function drawGerobakWarlok(p) {
  const sp = WarlokAssets.gerobak;
  if (!sp || !sp.width) return;
  const sc = p.scale || 1.12;
  const dh = Math.round(82 * (sc / 1.12)), dw = Math.round(dh * (sp.width / Math.max(1, sp.height)));
  const rollBob = Math.abs(Math.sin(p.walkPh * 0.85)) * 1.1;
  const rollTilt = Math.sin(p.walkPh * 0.85) * 0.016;
  G.fillStyle = 'rgba(0,0,0,0.40)';
  G.beginPath(); G.ellipse(Math.round(p.x + p.dir * 4), Math.round(p.y + 1), Math.round(dw * 0.42), 4.2, 0, 0, Math.PI * 2); G.fill();
  G.save(); G.globalAlpha = 1; G.imageSmoothingEnabled = true;
  G.translate(Math.round(p.x), Math.round(p.y - rollBob));
  G.scale(p.dir < 0 ? -1 : 1, 1);
  G.rotate(rollTilt);
  G.drawImage(sp, Math.round(-dw / 2), -dh + 2, dw, dh);
  for (let i = 0; i < 2; i++) {
    const stY = ((tick + i * 12) % 24) * 0.42;
    G.fillStyle = `rgba(255,255,255,${0.65 - stY * 0.055})`;
    G.fillRect(Math.round(dw * 0.22 + i * 4), Math.round(-dh * 0.88 - stY), 2.5, 2.5);
  }
  G.restore();
}

function drawSepedaWarlok(p) {
  const sp = WarlokAssets.sepeda;
  if (!sp || !sp.width) return;
  const sc = p.scale || 1.16;
  const dh = Math.round(74 * (sc / 1.16)), dw = Math.round(dh * (sp.width / Math.max(1, sp.height)));
  const pedalBob = Math.abs(Math.sin(p.walkPh)) * 1.3;
  const pedalTilt = Math.sin(p.walkPh) * 0.022;
  G.fillStyle = 'rgba(0,0,0,0.40)';
  G.beginPath(); G.ellipse(Math.round(p.x), Math.round(p.y + 1), Math.round(dw * 0.40), 4.0, 0, 0, Math.PI * 2); G.fill();
  G.save(); G.globalAlpha = 1; G.imageSmoothingEnabled = true;
  G.translate(Math.round(p.x), Math.round(p.y - pedalBob));
  G.scale(p.dir < 0 ? -1 : 1, 1);
  G.rotate(pedalTilt);
  G.drawImage(sp, Math.round(-dw / 2), -dh + 2, dw, dh);
  G.restore();
}

// ============================================================
// MANAGER WARLOK ARENA (Penonton & Pelintas Disesuaikan Autentik Tiap Stage!)
// ============================================================
const STAGE_WARLOK_CONFIG = {
  // Alun-Alun Monas Jakarta: Ramai khas kota — warga Jakarta + motor, gerobak bakso, sepeda, pejalan kaki
  alun: {
    crowd: ['pak_rt', 'bu_sari', 'mas_budi', 'bang_udin', 'mas_andi', 'mbak_dewi'],
    passers: ['motor', 'gerobak', 'sepeda', 'jalan', 'jalan'],
    maxPassers: 3
  },
  // Istana Garuda IKN: Teras ibu kota hijau — pengunjung modern & pesepeda (TANPA motor bising / gerobak)
  ikn: {
    crowd: ['mas_andi', 'teh_rina', 'mbak_dewi', 'pak_rt', 'mas_budi', 'bu_sari'],
    passers: ['jalan', 'jalan', 'sepeda'],
    maxPassers: 2
  },
  // Penanjakan Gunung Bromo: Puncak wisata sunrise — warga Tengger & pendaki berjaket (TANPA motor / gerobak / sepeda!)
  bromo: {
    crowd: ['mas_bromo', 'mas_andi', 'teh_rina', 'mbak_dewi', 'pak_rt', 'mas_budi'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['DINGIN BANGET!', 'INDAHNYA BROMO!', 'WAH ADA LAGA!', 'SEMANGAT KANG!']
  },
  // Pura Candi Bentar Bali: Pelataran Pura — warga Bali (Bli Made) & wisatawan sopan (TANPA motor / gerobak!)
  bali: {
    crowd: ['bli_made', 'bu_sari', 'teh_rina', 'mbak_dewi', 'pak_rt', 'mas_andi'],
    passers: ['jalan', 'jalan', 'sepeda'],
    maxPassers: 2,
    walkLines: ['OM SWASTIASTU!', 'SERU BANGET!', 'MANTAP BLI!', 'KEREN JURUSNYA!']
  },
  // Candi Borobudur Senja: Pelataran Candi suci — warga Jawa & wisatawan senja pejalan kaki saja (TANPA kendaraan/jualan!)
  candi: {
    crowd: ['pak_rt', 'pak_haji', 'bu_sari', 'teh_rina', 'mbak_dewi', 'mas_budi'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['MAGIS BANGET!', 'SENJA BOROBUDUR!', 'LUAR BIASA!', 'MANTAP KANG!']
  },
  // 6. Padepokan Silat Nusantara (PSHT & Pendekar): Siswa PSHT bersabuk Mori & Sesepuh Padepokan!
  padepokan: {
    crowd: ['siswa_psht', 'pelatih_silat', 'siswa_psht', 'pelatih_silat', 'siswa_psht', 'pelatih_silat'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['SALAM PERSAUDARAAN!', 'MANTAP JURUSNYA!', 'KUATKAN KUDA-KUDA!', 'TERATE JAYA!'],
    cheers: ['SALAM PERSAUDARAAN!', 'KELUAR TENAGA DALAM!', 'SABETAN MORI!', 'HEBAT PENDEKAR!', 'JAYA NUSANTARA!']
  },
  // 7. Desa Konohagakure (Naruto): Shinobi rompi Jonin & Koki Ramen Ichiraku!
  konoha: {
    crowd: ['shinobi_konoha', 'koki_ramen', 'shinobi_konoha', 'koki_ramen', 'shinobi_konoha', 'koki_ramen'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['DATTEBAYO!!', 'RAMEN ICHIRAKU!', 'HEBAT CHAKRANYA!', 'SHINOBI SEJATI!'],
    cheers: ['DATTEBAYO!!', 'KELUAR CHAKRANYA!', 'RASENGAN!!', 'RAMEN GRATIS KALAU MENANG!', 'SHINOBI KONOHA!']
  },
  // 8. Medan Endgame & Kastil Latveria (Marvel): Agen S.H.I.E.L.D. & Penjaga Latveria!
  marvel_war: {
    crowd: ['agen_shield', 'warga_latveria', 'agen_shield', 'warga_latveria', 'agen_shield', 'warga_latveria'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['PORTAL TERBUKA!', 'SIAGA MULTIVERSE!', 'DEMI LATVERIA!', 'BERTAHAN!!'],
    cheers: ['AVENGERS BERKUMPUL!', 'PORTAL MENYALA!', 'DAHSYAT BANGET!', 'SIHIR LATVERIA!', 'EPIC MULTIVERSE!']
  },
  // 9. Menara Skywall Dimensi (Kamen Rider): Ilmuwan Lab Touto & warga kota futuristik!
  skywall: {
    crowd: ['ilmuwan_touto', 'agen_shield', 'ilmuwan_touto', 'mas_andi', 'ilmuwan_touto', 'teh_rina'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['BEST MATCH!!', 'TIRAI DIMENSI!', 'EKSPERIMEN DIMULAI!', 'HENSHIN KEREN!'],
    cheers: ['BEST MATCH!!', 'ARE YOU READY?!', 'FINAL ATTACK RIDE!', 'EKSPERIMEN SUKSES!', 'HENSHIN!!']
  },
  // 10. Kota Satria & Portal Vudo (Satria Bima-X): Fans Satria Garuda & warga Jakarta modern!
  satria_city: {
    crowd: ['warga_satria', 'mas_andi', 'teh_rina', 'warga_satria', 'mbak_dewi', 'warga_satria'],
    passers: ['jalan', 'jalan', 'sepeda'],
    maxPassers: 2,
    walkLines: ['BERUBAH BIMA-X!', 'POWER STONE MERAH!', 'SATRIA GARUDA!', 'LINDUNGI JAKARTA!'],
    cheers: ['BERUBAH!!', 'SATRIA GARUDA!!', 'POWER STONE MENYALA!', 'MANTAP SATRIA!', 'LINDUNGI DUNIA!']
  },
  // 11. Land of Light Nebula M78 (Ultraman): Petugas Ultra Defense & Penjaga Plasma Spark!
  nebula_m78: {
    crowd: ['petugas_m78', 'penjaga_m78', 'petugas_m78', 'penjaga_m78', 'petugas_m78', 'penjaga_m78'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['SHUWATCH!!', 'PLASMA SPARK!', 'CAHAYA M78!', 'ULTRA BEAM!!'],
    cheers: ['SHUWATCH!!', 'CAHAYA NEBULA M78!', 'WIDE ZERO SHOT!', 'PLASMA SPARK BERSINAR!', 'KSATRIA ULTRA!']
  },
  // 12. Puncak Midgard & Kuil Olympus (God of War): Pandai Besi Nordik & Prajurit Sparta!
  midgard: {
    crowd: ['pandai_nordik', 'warga_sparta', 'pandai_nordik', 'warga_sparta', 'pandai_nordik', 'warga_sparta'],
    passers: ['jalan'],
    maxPassers: 2,
    walkLines: ['DEMI SPARTA!!', 'KAPAK LEVIATHAN!', 'DINGINNYA MIDGARD!', 'MURKA OLYMPUS!'],
    cheers: ['SPARTAN RAGE!!', 'DEMI OLYMPUS!!', 'TEMPAAN NORDIK!', 'HANCURKAN DEWA!', 'RAGNAROK!!']
  }
};

function createArenaWarlok(stageName) {
  const archById = Object.fromEntries(WARLOK_ARCHETYPES.map(a => [a.id, a]));
  const cfg = STAGE_WARLOK_CONFIG[stageName] || STAGE_WARLOK_CONFIG.alun;
  const pool = cfg.crowd.map(id => archById[id]).filter(Boolean);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const slots = [34, 78, 122, 358, 402, 446];
  const spectators = slots.map((sx, idx) => ({
    arch: pool[idx % pool.length],
    x: sx,
    y: 222,
    h: 102,
    face: sx < W / 2 ? 1 : -1,
    cheer: 0, shock: 0, msg: '', msgT: 0,
    seed: idx * 2.1 + Math.random() * 4,
    anim: { mix: idx & 1, oy: 0, sx: 1, sy: 1, rot: 0, skx: 0, faceScale: sx < W / 2 ? 1 : -1, lastTick: -1 }
  }));

  const typeBag = cfg.passers;
  const maxPassers = cfg.maxPassers || 2;
  const bikeSets = [
    ['#28a848', '#186c2c', '#62ea80', '#28a848', true],
    ['#d82828', '#8e1418', '#ff645a', '#1e222c', false],
    ['#2468d8', '#143c90', '#64a8ff', '#f2f4f8', false]
  ];

  function spawnPasser(initialX) {
    const kind = pick(typeBag);
    const dir = Math.random() < 0.5 ? 1 : -1;
    const x = initialX != null ? initialX : (dir > 0 ? -58 : W + 58);
    const y = kind === 'motor' ? 218 : 220;
    const spd = kind === 'motor' ? rnd(1.9, 2.7) : (kind === 'sepeda' ? rnd(1.1, 1.45) : (kind === 'gerobak' ? rnd(0.58, 0.85) : rnd(0.68, 1.02)));
    const bs = pick(bikeSets);
    return {
      kind, dir, x, y, spd, curSpd: spd,
      bikeCol: bs[0], bikeDark: bs[1], bikeHi: bs[2], helmCol: bs[3], ojol: bs[4],
      arch: pick(pool),
      scale: kind === 'motor' ? 1.16 : 1.12,
      walkPh: Math.random() * 6, pauseT: 0, cheer: 0,
      msg: '', msgT: 0, seed: Math.random() * 10, honked: false,
      anim: { mix: 0, oy: 0, sx: 1, sy: 1, rot: 0, skx: 0, faceScale: dir, lastTick: -1 }
    };
  }

  const passers = maxPassers >= 3
    ? [spawnPasser(rndi(155, 220)), spawnPasser(rndi(265, 330))]
    : [spawnPasser(rndi(180, 300))];
  let spawnTimer = rndi(115, 210);

  function activeBubbleCount() {
    let n = 0;
    for (const s of spectators) if (s.msgT > 0) n++;
    for (const p of passers) if (p.msgT > 0) n++;
    return n;
  }

  return {
    spectators, passers,
    react(kind) {
      const baseLines = WARLOK_CHEERS[kind] || WARLOK_CHEERS.idle;
      const lines = (cfg.cheers && (kind === 'idle' || kind === 'power' || kind === 'big' || Math.random() < 0.65)) ? cfg.cheers : baseLines;
      const dur = kind === 'ko' ? 140 : (kind === 'big' || kind === 'power' ? 95 : 65);
      if (typeof warlokCheerVoice === 'function' && (kind === 'ko' || kind === 'big' || kind === 'power' || kind === 'combo')) {
        warlokCheerVoice(kind === 'ko' || kind === 'big');
      }
      for (let si = 0; si < spectators.length; si++) {
        const s = spectators[si];
        if (kind === 'ko' || kind === 'big' || kind === 'power' || Math.random() < 0.65) {
          s.cheer = Math.max(s.cheer, dur);
          if (kind === 'ko' || kind === 'big' || kind === 'power') s.shock = Math.max(s.shock || 0, 18 + (si % 3) * 3);
        }
      }
      if (activeBubbleCount() < 2) {
        const speaker = pick(spectators);
        if (speaker) { speaker.msg = pick(lines); speaker.msgT = 88; speaker.cheer = Math.max(speaker.cheer, dur); }
      }
      if (kind === 'big' || kind === 'power' || kind === 'ko') {
        for (const p of passers) {
          if (p.kind === 'jalan' && p.x > 40 && p.x < W - 40) {
            p.pauseT = 55; p.cheer = 55;
            if (activeBubbleCount() < 2) { p.msg = pick(lines); p.msgT = 72; }
          }
        }
      }
    },
    click(mx, my, panPx) {
      const wx = mx - (panPx || 0);
      for (const s of spectators) {
        if (Math.abs(wx - s.x) < 24 && my > s.y - 78 && my < s.y + 8) {
          s.cheer = 90; s.msg = pick(cfg.cheers || WARLOK_CHEERS.tap); s.msgT = 92; sfx('select'); return true;
        }
      }
      for (const p of passers) {
        if (Math.abs(wx - p.x) < 34 && my > p.y - 74 && my < p.y + 8) {
          p.msg = pick(PASSER_LINES[p.kind] || WARLOK_CHEERS.tap); p.msgT = 82;
          if (p.kind === 'motor') sfx('horn'); else sfx('select');
          return true;
        }
      }
      return false;
    },
    update(focusX) {
      for (const s of spectators) {
        if (focusX != null) s.face = focusX >= s.x ? 1 : -1;
        if (s.cheer > 0) s.cheer--;
        if (s.shock > 0) s.shock--;
        if (s.msgT > 0) s.msgT--;
        else if (Math.random() < 0.0018 && activeBubbleCount() < 1) { s.msg = pick(cfg.cheers || WARLOK_CHEERS.idle); s.msgT = 80; s.cheer = 40; }
      }
      for (const p of passers) {
        if (p.msgT > 0) p.msgT--;
        if (p.cheer > 0) p.cheer--;
        if (p.pauseT > 0) p.pauseT--;
        // Ease-in/ease-out kecepatan pejalan kaki agar berhenti & jalan lagi dengan mulus!
        const tgtSpd = p.pauseT > 0 ? 0 : p.spd;
        p.curSpd = lerp(p.curSpd != null ? p.curSpd : p.spd, tgtSpd, 0.16);
        p.x += p.dir * p.curSpd;
        p.walkPh += p.curSpd * 0.26;
        if (!p.honked && p.x > 110 && p.x < W - 110 && Math.random() < 0.008) {
          p.honked = true;
          const lines = (p.kind === 'jalan' && cfg.walkLines) ? cfg.walkLines : PASSER_LINES[p.kind];
          if (activeBubbleCount() < 2) { p.msg = pick(lines); p.msgT = 70; }
          if (p.kind === 'motor' && Math.random() < 0.55) sfx('horn');
        }
      }
      for (let i = passers.length - 1; i >= 0; i--) if (passers[i].x < -68 || passers[i].x > W + 68) passers.splice(i, 1);
      if (passers.length < maxPassers) {
        spawnTimer--;
        if (spawnTimer <= 0) { passers.push(spawnPasser()); spawnTimer = rndi(110, 210); }
      }
    },
    draw(opts) {
      opts = opts || {};
      const quiet = !!opts.quiet;
      const panPx = opts.panPx || 0;
      const zoom = opts.zoom || 1.0;
      // Kunci posisi NPC ke koordinat dunia stage (panPx + zoom) agar NPC stay di tempatnya saat layar bergeser!
      G.save();
      if (zoom !== 1.0) {
        G.translate(W / 2, H * 0.65); G.scale(zoom, zoom); G.translate(-W / 2, -H * 0.65);
      }
      if (panPx) G.translate(panPx, 0);
      for (const p of passers) {
        if (p.kind === 'motor') drawMotorWarlok(p);
        else if (p.kind === 'gerobak') drawGerobakWarlok(p);
        else if (p.kind === 'sepeda') drawSepedaWarlok(p);
        else drawNpcWarlok(p.arch, p.x, p.y, p.dir, { h: 102, walking: p.curSpd > 0.12, walkPh: p.walkPh, cheer: p.cheer, seed: p.seed, anim: p.anim });
        if (!quiet && p.msgT > 0) drawWarlokBubble(p.x, p.y - 78, p.msg);
      }
      for (const s of spectators) {
        drawNpcWarlok(s.arch, s.x, s.y, s.face, { h: 102, cheer: s.cheer, shock: s.shock || 0, seed: s.seed, anim: s.anim });
        if (!quiet && s.msgT > 0) drawWarlokBubble(s.x, s.y - 80, s.msg);
      }
      G.restore();
    }
  };
}

function drawWarlokBubble(x, y, msg) {
  const bx = clamp(x, 60, W - 64);
  const bw = Math.min(118, Math.max(48, msg.length * 4.8 + 14));
  RR('rgba(255,252,242,0.97)', bx - bw / 2, y - 14, bw, 13, 4.5, '#181822', 1.2);
  G.fillStyle = '#fffcf2';
  G.beginPath(); G.moveTo(bx - 3, y - 1); G.lineTo(bx + 3, y - 1); G.lineTo(bx, y + 3); G.closePath(); G.fill();
  TU(msg, bx, y - 10.5, 5.4, '#141824', 'center', null);
}
