'use strict';
// ===== ART: karakter, sprite 32-bit KOF & engine volumetrik 60 FPS =====
let tick = 0;

// ===== KARAKTER (10 PETARUNG SEIMBANG — POWER BUDGET SETARA < 3% SPREAD SESUAI ARKETIPE STAT) =====
const CH = {
  ayu: {
    id: 'ayu', name: 'AYU', title: 'Si Jaket Jeans',
    hp: 102, spd: 1.11, dmg: 1.00, def: 0.99, tech: 1.05,
    skills: ['garuda', 'tameng'], buff: 'gesit',
    superName: 'BOLA CAOS DENIM', superCols: ['#2568ff', '#ff3468', '#c638ff'],
    ai: { react: [20, 36], block: 0.36, power: 0.015, aggr: 0.62 },
    desc: 'Gesit & lincah. Jurus khas Tendangan Garuda & Tameng Batik.'
  },
  raka: {
    id: 'raka', name: 'RAKA', title: 'Si Jubah Hitam',
    hp: 104, spd: 1.00, dmg: 1.01, def: 0.99, tech: 1.00,
    skills: ['keris', 'bayangan'], buff: 'kuat',
    superName: 'BADAI JUBAH NUSANTARA', superCols: ['#1c2898', '#8c1aff', '#48b8ff'],
    ai: { react: [18, 34], block: 0.40, power: 0.016, aggr: 0.68 },
    desc: 'Kuat & tenang. Jurus khas Keris Terbang & Tebasan Bayangan.'
  },
  bayu: {
    id: 'bayu', name: 'BAYU', title: 'Si Syal Bromo',
    hp: 104, spd: 1.04, dmg: 1.02, def: 0.98, tech: 1.15,
    skills: ['topan', 'es_bromo'], buff: 'energi',
    superName: 'LEDAKAN KAWAH BROMO', superCols: ['#30c8ff', '#a6f4ff', '#ffd83a'],
    ai: { react: [18, 34], block: 0.42, power: 0.018, aggr: 0.64 },
    desc: 'Seimbang & cerdik. Jurus khas Angin Topan & Badai Embun Bromo.'
  },
  dimas: {
    id: 'dimas', name: 'DIMAS', title: 'Si Masker Bromo',
    hp: 102, spd: 1.14, dmg: 1.01, def: 1.00, tech: 1.12,
    skills: ['kabut', 'cakra'], buff: 'jitu',
    superName: 'TEBASAN ANGIN MALAM', superCols: ['#18984c', '#1c2840', '#7affaa'],
    ai: { react: [17, 32], block: 0.44, power: 0.018, aggr: 0.70 },
    desc: 'Cepat & misterius. Jurus khas Kabut Siluman & Cakra Angin Malam.'
  },
  arga: {
    id: 'arga', name: 'ARGA', title: 'Si Jaket Puffer',
    hp: 103, spd: 0.98, dmg: 1.05, def: 1.00, tech: 0.92,
    skills: ['api', 'naga'], buff: 'baja',
    superName: 'SUPER PUFFER BLAZE', superCols: ['#ff381a', '#ffd038', '#48e878'],
    ai: { react: [18, 34], block: 0.38, power: 0.017, aggr: 0.74 },
    desc: 'Gaya & bertenaga. Jurus khas Bola Api Bara & Pukulan Naga Emas.'
  },
  jawara: {
    id: 'jawara', name: 'PAK JAWARA', title: 'Pendekar Blangkon',
    hp: 105, spd: 0.93, dmg: 1.04, def: 1.00, tech: 1.05,
    skills: ['gempa', 'petir'], buff: 'kebal',
    superName: 'BOLA CAOS JAWARA', superCols: ['#e8242a', '#ffd238', '#ff6a1a'],
    ai: { react: [16, 32], block: 0.46, power: 0.018, aggr: 0.76 },
    desc: 'Tangguh & sakti. Jurus khas Gempa Nusantara & Petir Gledek.'
  },
  bima: {
    id: 'bima', name: 'BIMA', title: 'Si Kekar Perkasa',
    hp: 104, spd: 0.94, dmg: 1.07, def: 1.00, tech: 0.85,
    skills: ['besi', 'titan'], buff: 'baja',
    superName: 'HANTAMAN HERCULES', superCols: ['#ff4818', '#ffd238', '#ff8828'],
    ai: { react: [18, 34], block: 0.38, power: 0.017, aggr: 0.76 },
    desc: 'Bertenaga otot baja. Jurus khas Bantingan Besi & Teriakan Titan.'
  },
  pakbos: {
    id: 'pakbos', name: 'PAK BOS', title: 'Si Jas Eksekutif',
    hp: 104, spd: 0.97, dmg: 1.03, def: 0.98, tech: 1.15,
    skills: ['dana', 'palu'], buff: 'energi',
    superName: 'KEPUTUSAN MUTLAK', superCols: ['#ffd238', '#28d868', '#3888ff'],
    ai: { react: [17, 32], block: 0.44, power: 0.019, aggr: 0.68 },
    desc: 'Berwibawa & kaya jurus. Jurus khas Hujan Dana & Ketok Palu Sakti.'
  },
  reza: {
    id: 'reza', name: 'REZA', title: 'Si Kemeja Kotak',
    hp: 101, spd: 1.11, dmg: 1.01, def: 0.99, tech: 1.08,
    skills: ['sandal', 'tongkrong'], buff: 'gesit',
    superName: 'KOMBO WARKOP NEON', superCols: ['#38c8ff', '#a848ff', '#ffe048'],
    ai: { react: [17, 32], block: 0.36, power: 0.018, aggr: 0.74 },
    desc: 'Lincah & usil. Jurus khas Lemparan Sandal Jepit & Sapuan Tongkrongan.'
  },
  fajar: {
    id: 'fajar', name: 'FAJAR', title: 'Si Jaket Khaki',
    hp: 104, spd: 1.03, dmg: 1.02, def: 0.99, tech: 1.05,
    skills: ['kopi', 'santuy'], buff: 'vampir',
    superName: 'TSUNAMI KOPI SENJA', superCols: ['#c87a38', '#ffe0a8', '#58c8ff'],
    ai: { react: [18, 34], block: 0.44, power: 0.017, aggr: 0.66 },
    desc: 'Tenang & santuy mematikan. Jurus khas Semburan Es Kopi & Aura Santuy.'
  },
  rebirth: {
    id: 'rebirth', name: 'REBIRTH', title: 'Ksatria Rabbit-Tank',
    hp: 104, spd: 1.04, dmg: 1.02, def: 0.99, tech: 1.15,
    skills: ['drill', 'bottle'], buff: 'energi',
    superName: 'VORTEX FINISH!', superCols: ['#ff2442', '#1888ff', '#68f4ff'],
    ai: { react: [17, 32], block: 0.42, power: 0.019, aggr: 0.72 },
    desc: 'Ksatria zirah merah-biru jenius. Jurus Bor Vortex, Fullbottle & Grafik Vortex!'
  },
  decade: {
    id: 'decade', name: 'DECADE', title: 'Pengembara Dimensi',
    hp: 102, spd: 1.04, dmg: 1.02, def: 0.99, tech: 1.12,
    skills: ['card_slash', 'dim_wall'], buff: 'jitu',
    superName: 'DIMENSION KICK!', superCols: ['#ff2888', '#38ff88', '#ffffff'],
    ai: { react: [16, 31], block: 0.44, power: 0.019, aggr: 0.74 },
    desc: 'Pengembara lintas dimensi. Jurus Ride Booker, Tirai Dimensi & 10 Kartu Dimensi!'
  },
  bimax: {
    id: 'bimax', name: 'BIMA-X', title: 'Satria Garuda Api',
    hp: 105, spd: 1.03, dmg: 1.02, def: 0.99, tech: 1.15,
    skills: ['helios_slash', 'helios_blast'], buff: 'kuat',
    superName: 'GARUDA STRIKE!', superCols: ['#ff2418', '#ff9418', '#ffe458'],
    ai: { react: [16, 31], block: 0.43, power: 0.019, aggr: 0.75 },
    desc: 'Satria Garuda penjaga Nusantara! Jurus Garuda Flaming Slash, Helios Blaster & Spirit Garuda Helios!'
  },
  torga: {
    id: 'torga', name: 'TORGA', title: 'Satria Harimau Petir',
    hp: 102, spd: 1.01, dmg: 1.02, def: 1.00, tech: 1.12,
    skills: ['torga_claw', 'torga_strike'], buff: 'kebal',
    superName: 'THUNDER CRUSHER!', superCols: ['#ffd428', '#ff8818', '#fff8a0'],
    ai: { react: [17, 32], block: 0.45, power: 0.019, aggr: 0.74 },
    desc: 'Satria Harimau penguasa petir emas! Jurus Ultimate Thunder, Lightning Strike & Atlas Roaring Thunder!'
  },
  naruto6: {
    id: 'naruto6', name: 'NARUTO 6P', title: 'Rikudou Sennin Mode',
    hp: 104, spd: 1.04, dmg: 1.02, def: 0.99, tech: 1.15,
    skills: ['rasenshuriken', 'gudoudama'], buff: 'energi',
    superName: 'SIX PATHS RASENSHURIKEN!', superCols: ['#ffd838', '#ff5818', '#ffffff'],
    ai: { react: [16, 31], block: 0.43, power: 0.019, aggr: 0.74 },
    desc: 'Naruto Mode Petapa Enam Jalan! Jurus Lava Rasenshuriken, Gudoudama & Kurama Avatar Six Paths!'
  },
  baryon: {
    id: 'baryon', name: 'BARYON', title: 'Naruto Baryon Mode',
    hp: 103, spd: 1.08, dmg: 1.03, def: 0.99, tech: 1.12,
    skills: ['baryon_rush', 'baryon_rasengan'], buff: 'gesit',
    superName: 'BARYON OVERDRIVE!', superCols: ['#ff2418', '#ff7818', '#ffe458'],
    ai: { react: [15, 30], block: 0.42, power: 0.019, aggr: 0.78 },
    desc: 'Naruto Baryon Mode tercepat! Jurus Baryon Tail Blitz, Baryon Rasengan & Kurama Baryon Nova!'
  },
  sasuke: {
    id: 'sasuke', name: 'SASUKE', title: 'Musafir Rinnegan',
    hp: 103, spd: 1.06, dmg: 1.02, def: 0.99, tech: 1.14,
    skills: ['chidori', 'amaterasu_s'], buff: 'jitu',
    superName: "INDRA'S ARROW!", superCols: ['#9842ff', '#48e4ff', '#ffffff'],
    ai: { react: [16, 30], block: 0.45, power: 0.019, aggr: 0.75 },
    desc: 'Sasuke Mode Musafir bermata Rinnegan! Jurus Chidori Nagashi, Kagutsuchi & Perfect Susanoo!'
  },
  itachi: {
    id: 'itachi', name: 'ITACHI', title: 'Mangekyo Akatsuki',
    hp: 102, spd: 1.05, dmg: 1.02, def: 0.99, tech: 1.15,
    skills: ['amaterasu_i', 'tsukuyomi'], buff: 'vampir',
    superName: 'TSUKUYOMI TOTSUKA!', superCols: ['#ff1828', '#ff6418', '#140812'],
    ai: { react: [16, 30], block: 0.46, power: 0.019, aggr: 0.72 },
    desc: 'Legenda Akatsuki bermata Mangekyo! Jurus Amaterasu, Tsukuyomi Crow Storm & Susanoo Totsuka!'
  },
  amba_psht: {
    id: 'amba_psht', name: 'AMBA PSHT', title: 'Pendekar Sakral Terate',
    hp: 104, spd: 1.03, dmg: 1.03, def: 0.99, tech: 1.12,
    skills: ['jur_mori', 'tenaga_dalam'], buff: 'kuat',
    superName: 'SAKRAL TERATE AGUNG!', superCols: ['#fff4d8', '#ffd238', '#ff8818'],
    ai: { react: [16, 31], block: 0.45, power: 0.019, aggr: 0.75 },
    desc: 'Mas Amba Mode Pendekar PSHT! Jurus Sabetan Mori Putih, Pukulan Tenaga Dalam & Aura Harimau Terate!'
  },
  amba_jas: {
    id: 'amba_jas', name: 'AMBA BERJAS', title: 'Gentleman Mawar Merah',
    hp: 103, spd: 1.06, dmg: 1.02, def: 0.99, tech: 1.14,
    skills: ['mawar_merah', 'dasi_kupu'], buff: 'jitu',
    superName: 'SIMFONI MAWAR MERAH!', superCols: ['#ff1e42', '#ffd248', '#ffffff'],
    ai: { react: [16, 30], block: 0.43, power: 0.019, aggr: 0.74 },
    desc: 'Mas Amba Mode Berjas Elegan! Jurus Lemparan Mawar Merah, Pesona Jas Gentleman & Badai Mawar Rizz!'
  },
  kratos_old: {
    id: 'kratos_old', name: 'KRATOS TUA', title: 'Dewa Perang Nordik',
    hp: 105, spd: 0.99, dmg: 1.05, def: 1.00, tech: 1.10,
    skills: ['leviathan', 'spartan_old'], buff: 'kebal',
    superName: 'RAGNAROK FROST FURY!', superCols: ['#38e4ff', '#ff5818', '#ffffff'],
    ai: { react: [16, 30], block: 0.46, power: 0.019, aggr: 0.76 },
    desc: 'Kratos era Nordik bersenjata Kapak Es Leviathan! Jurus Leviathan Frost Axe, Spartan Rage & Jormungandr!'
  },
  kratos_yng: {
    id: 'kratos_yng', name: 'KRATOS MUDA', title: 'Ghost of Sparta',
    hp: 103, spd: 1.06, dmg: 1.05, def: 0.99, tech: 1.12,
    skills: ['blades_chaos', 'olympus_blade'], buff: 'kuat',
    superName: 'RAGE OF OLYMPUS!', superCols: ['#ff3418', '#38b8ff', '#ffe458'],
    ai: { react: [15, 29], block: 0.42, power: 0.019, aggr: 0.80 },
    desc: 'Kratos Muda penuh amarah Yunani! Jurus Blades of Chaos, Blade of Olympus & Army of Sparta!'
  },
  uzero: {
    id: 'uzero', name: 'ULTRAMAN ZERO', title: 'Ksatria Cahaya M78',
    hp: 104, spd: 1.07, dmg: 1.02, def: 0.99, tech: 1.16,
    skills: ['zero_slugger', 'wide_zero'], buff: 'energi',
    superName: 'ULTIMATE ZERO STREAM!', superCols: ['#2898ff', '#ff2438', '#9cf8ff'],
    ai: { react: [15, 29], block: 0.44, power: 0.019, aggr: 0.76 },
    desc: 'Ksatria Ultra terkuat dari Nebula M78! Jurus Zero Twin Slugger, Wide Zero Shot & Ultimate Aegis!'
  },
  mas_rusdi: {
    id: 'mas_rusdi', name: 'MAS RUSDI', title: 'Kapten Barbershop Ngawi',
    hp: 105, spd: 1.03, dmg: 1.04, def: 1.00, tech: 1.12,
    skills: ['rusdi_cukur', 'rusdi_gelas'], buff: 'kuat',
    superName: 'BARBERSHOP KIAMAT!', superCols: ['#ffd438', '#ff3448', '#38a8ff'],
    ai: { react: [16, 30], block: 0.44, power: 0.019, aggr: 0.76 },
    desc: 'Tukang Cukur Legendaris Ngawi Barbershop! Jurus Cukur Rapih, Gelas Segar Rusdi & Kursi Barbershop Sakral!'
  },
  si_imut: {
    id: 'si_imut', name: 'SI IMUT', title: 'Pendekar Kuncir Ngawi',
    hp: 102, spd: 1.09, dmg: 1.01, def: 0.98, tech: 1.15,
    skills: ['imut_kuncir', 'imut_buku'], buff: 'gesit',
    superName: 'BUKU HITAM SAKRAL!', superCols: ['#ff48a8', '#38e878', '#ffd848'],
    ai: { react: [15, 29], block: 0.42, power: 0.019, aggr: 0.78 },
    desc: 'Si Kuncir Dua bertaring manis pembawa Buku Hitam Ngawi! Jurus Sabetan Kuncir Dua & Vonis Buku Hitam!'
  },
  king_nasir: {
    id: 'king_nasir', name: 'KING NASIR', title: 'Raja Flex & Phonk Ngawi',
    hp: 107, spd: 1.03, dmg: 1.06, def: 1.00, tech: 1.13,
    skills: ['nasir_flex', 'nasir_rush'], buff: 'kuat',
    superName: 'JERSEY OVERDRIVE!!', superCols: ['#ffd438', '#ff2828', '#1c1c28'],
    ai: { react: [15, 29], block: 0.44, power: 0.019, aggr: 0.80 },
    desc: 'Petarung berotot Raja Flex berdurag hitam! Jurus Sigma Flex Slam, Durag Phonk Rush & Tahta King Ngawi!'
  },
  mas_gatot: {
    id: 'mas_gatot', name: 'MAS GATOT', title: 'Sultan Glamour VIP Ngawi',
    hp: 104, spd: 1.05, dmg: 1.03, def: 0.99, tech: 1.16,
    skills: ['gatot_beludru', 'gatot_kacamata'], buff: 'jitu',
    superName: 'PESONA SULTAN VIP!', superCols: ['#b838ff', '#ffd848', '#ffffff'],
    ai: { react: [15, 29], block: 0.43, power: 0.019, aggr: 0.75 },
    desc: 'Bintang Panggung Ngawi berjas beludru ungu-emas! Jurus Jas Beludru Emas, Kilau Kacamata VIP & Panggung Glamour!'
  }
};

function drawShadow(x, gy) {
  R('rgba(0,0,0,.18)', x - 11, gy - 3, 26, 2);
  R('rgba(0,0,0,.32)', x - 10, gy - 1, 24, 3);
  R('rgba(0,0,0,.20)', x - 7, gy + 2, 18, 2);
}

// ===== SPRITE 2D/2.5D VOLUMETRIK 3D SKELETAL ENGINE (60 FPS, Putar Badan 3D, Bayangan Siluet 3D) =====
const Portraits = {};
const Sprites = {};
const WhiteSprites = {};
const DarkSprites = {};
const MotionStrips = {};
const WhiteMotion = {};
const DarkMotion = {};
// Dukungan otomatis Strip Multi-Frame hasil AI Video (mis. assets/sprites/<id>_<pose>_anim.png via tools/video_to_sprite.py)
const AnimStrips = {};
const ANIM_STRIP_MANIFEST = {}; // Contoh: { raka: { idle: { frames: 8, fps: 12 }, punch: { frames: 6, fps: 18 } } }
function registerAnimStrip(id, pose, frames, fps, url) {
  if (!id || !pose || !frames) return;
  if (!AnimStrips[id]) AnimStrips[id] = {};
  _loadImgDecode(url || ('assets/sprites/' + id + '_' + pose + '_anim.png' + _ASSET_V), img => {
    if (img.width > 0) AnimStrips[id][pose] = { img, frames, fw: Math.round(img.width / frames), fh: img.height, fps: fps || 14 };
  });
}

function makeTintedSilhouette(img, col) {
  const cn = document.createElement('canvas');
  cn.width = img.width; cn.height = img.height;
  const g = cn.getContext('2d');
  if (!g || !g.drawImage) return cn;
  g.imageSmoothingEnabled = false;
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = col;
  g.fillRect(0, 0, cn.width, cn.height);
  return cn;
}

function makeWhiteSilhouette(img) { return makeTintedSilhouette(img, '#ffffff'); }

// Renderer 32-Bit KOF Cepat & Stabil 60 FPS (Jalur Cepat 1x drawImage + Putar Badan Ringan 5-Irisan!)
function drawVolumetric3DSprite(img, darkImg, sx, sy, sw, sh, dw, dh, footPad, opts) {
  opts = opts || {};
  const face = opts.face || 1;
  const oldFace = opts.oldFace || face;
  const turnProg = opts.turnProg != null ? opts.turnProg : 1;
  const turning = turnProg < 0.99 && oldFace !== face;
  const dx = Math.round(-dw / 2);
  const dy = Math.round(-dh + footPad);
  const rdw = Math.round(dw), rdh = Math.round(dh);

  // 1. Bayangan Lantai Optimal (siluet cepat di PC, elips GPU super ringan di HP Android/iOS agar 60 FPS anti-ngandat!)
  if (opts.castShadow) {
    const mobLow = typeof isMobileUI === 'function' && isMobileUI();
    if (!mobLow && darkImg && darkImg.width) {
      G.save();
      G.globalAlpha = opts.shadowAlpha != null ? opts.shadowAlpha : 0.22;
      G.translate(0, Math.round(opts.shadowDy || 1));
      G.scale(face, 1);
      G.transform(1, 0, -0.32 * face, 0.22, 0, 0);
      G.drawImage(darkImg, sx, sy, sw, sh, dx, dy, rdw, rdh);
      G.restore();
    } else {
      G.save();
      G.globalAlpha = (opts.shadowAlpha != null ? opts.shadowAlpha : 0.24) * 1.45;
      G.fillStyle = '#080c18';
      G.beginPath();
      G.ellipse(0, Math.round((opts.shadowDy || 0) + 1), Math.max(16, Math.round(rdw * 0.38)), 4.6, 0, 0, Math.PI * 2);
      G.fill();
      G.restore();
    }
  }

  // 2. Render Karakter Tajam & Halus 60 FPS (Stand/Jalan kokoh anti-goyang, Aksi/Jurus tetap berdinamika mulus!)
  if (!turning) {
    const lag = opts.clothLag || 0;
    const stName = opts.state || 'idle';
    const stF = opts.st || 0;
    // HANYA pakai dorongan bahu-kepala saat aksi tempur cepat (punch/kick/uppercut/cast/super/hurt) — diam & jalan 100% solid anti-goyang!
    const isActionArtic = !opts.noRim && (opts.isAtk || stName === 'hurt' || stName === 'cast' || stName === 'super');
    G.save();
    G.scale(face, 1);
    if (!isActionArtic) {
      G.drawImage(img, sx, sy, sw, sh, dx, dy, rdw, rdh);
    } else {
      // 4 Zona Anatomi Khusus Aksi Tempur: 0=Kepala, 1=Dada/Lengan, 2=Pinggang, 3=Kaki Menapak
      const cuts = [0, 0.24, 0.56, 0.78, 1.0];
      const isHurt = stName === 'hurt';
      const isCast = stName === 'cast' || stName === 'super';
      const easeLunge = p => Math.sin(clamp(p, 0, 1) * Math.PI);
      const lunge = opts.isAtk ? easeLunge(stF / 12) : (isCast ? easeLunge(stF / 16) * 0.75 : 0);
      for (let i = 0; i < 4; i++) {
        const y0f = cuts[i], y1f = cuts[i + 1];
        const sy0 = sy + y0f * sh, sH = (y1f - y0f) * sh;
        const dy0 = dy + y0f * dh, dH = (y1f - y0f) * dh;
        const bend = (3 - i) / 3;
        let ox = lag * 0.24 * bend * face;
        let oy = 0, zSx = 1.0;
        if (i === 0) {
          ox += (isHurt ? -3.2 : (opts.isAtk ? lunge * 3.4 : (isCast ? lunge * 2.4 : 0)));
          oy += (isHurt ? -1.0 : 0);
        } else if (i === 1) {
          ox += (isHurt ? -1.8 : (opts.isAtk ? lunge * 4.4 : (isCast ? lunge * 3.0 : 0)));
          zSx = 1 + (isCast ? lunge * 0.025 : 0);
        } else if (i === 2) {
          ox += (isHurt ? -0.5 : (opts.isAtk ? lunge * 1.6 : 0));
        } else {
          ox = 0;
        }
        const zW = rdw * zSx;
        const zDx = dx + (rdw - zW) * 0.5 + ox;
        G.drawImage(img, sx, sy0, sw, sH + 0.6, Math.round(zDx), Math.round(dy0 + oy), Math.round(zW), Math.round(dH + 1.0));
      }
    }
    G.restore();
    return;
  }

  // 3. Animasi Putar Badan Ringan (5 irisan saja — mulus tanpa lag di HP!)
  const bands = 5;
  const srcBandH = sh / bands, dstBandH = dh / bands;
  const ep = turnProg * turnProg * (3 - 2 * turnProg);
  const bFace = ep < 0.5 ? oldFace : face;
  const midSpin = Math.sin(ep * Math.PI);
  const bScaleX = 0.82 + 0.18 * Math.abs(Math.cos(ep * Math.PI));
  const drawW = dw * bScaleX;
  const drawH = dstBandH + 1.0;

  G.save();
  G.scale(bFace, 1);
  for (let i = 0; i < bands; i++) {
    const f = (i + 0.5) / bands;
    const arcX = midSpin * 4.5 * Math.cos(f * Math.PI * 0.5) * face * bFace;
    G.drawImage(img, sx, sy + i * srcBandH, sw, srcBandH + 0.5, Math.round(-drawW / 2 + arcX), -dh + footPad + i * dstBandH, drawW, drawH);
  }
  G.restore();
}

// Renderer K.O. Cepat & Stabil 60 FPS (Semua 12 char konsisten kepala-kiri & menapak pas di lantai!)
function drawVolumetric3DKO(img, darkImg, whiteImg, sx, sy, sw, sh, dw, dh, opts) {
  opts = opts || {};
  const id = opts.id || 'ayu';
  const drawFace = opts.face || 1;
  const st = opts.st || 0;
  const t = opts.t || 0;
  const liftY = Math.max(0, opts.liftY || 0);
  const noRim = !!opts.noRim;

  const settle = clamp((st - 6) / 20, 0, 1);
  const impactWave = Math.sin(settle * Math.PI) * (1 - settle);
  const bounceAmp = 5.0;
  const bounceZ = impactWave * bounceAmp;
  const totalLift = liftY + bounceZ;
  const shadowFade = Math.max(0.28, 1 - totalLift * 0.012);

  // 1. Bayangan Kontak Lantai Ringan (tepat di bawah tubuh rebah — bersih tanpa garis cincin!)
  if (!noRim) {
    G.save();
    G.globalAlpha = 0.36 * shadowFade;
    G.fillStyle = '#0c1020';
    G.beginPath(); G.ellipse(0, Math.round(liftY + 2), Math.round(dw * 0.46), 5.2, 0, 0, Math.PI * 2); G.fill();
    G.restore();
  }

  // 3. Render Tubuh K.O. Utuh 1x drawImage + Napas Halus (menapak pas di lantai tanpa tenggelam!)
  const breath = Math.sin(t * 0.95) * 0.02;
  const dy = Math.round(3 - bounceZ - dh);
  G.save();
  G.transform(1, 0, -0.06 * drawFace, 1 + breath, 0, 0);
  G.scale(drawFace, 1);
  G.drawImage(img, sx, sy, sw, sh, Math.round(-dw / 2), dy, Math.round(dw), Math.round(dh));
  G.restore();
}

// Efek 3D Orbiting Dizzy / Asap KO dengan Z-Sorting nyata (separuh belakang & separuh depan kepala!)
function drawKO3DFx(id, st, dw, dh, face, frontPass) {
  if (st <= 14) return;
  G.save();
  G.scale(face, 1);
  if (id === 'ayu' || id === 'bayu') {
    const cx = -dw * 0.34, cy = -dh * 0.58;
    for (let i = 0; i < 3; i++) {
      const a = tick * 0.14 + i * (Math.PI * 2 / 3);
      const isFront = Math.sin(a) >= 0;
      if (isFront !== frontPass) continue;
      const sx = cx + Math.cos(a) * 15;
      const sy = cy + Math.sin(a) * 5.2;
      const sc = isFront ? 1.2 : 0.78;
      G.globalAlpha = isFront ? 0.96 : 0.55;
      G.fillStyle = id === 'ayu' ? '#ff94d8' : '#ffe858';
      G.fillRect(sx - 2.4 * sc, sy - 0.8 * sc, 4.8 * sc, 1.6 * sc);
      G.fillRect(sx - 0.8 * sc, sy - 2.4 * sc, 1.6 * sc, 4.8 * sc);
      if (isFront) {
        G.fillStyle = '#ffffff';
        G.fillRect(sx - 0.9, sy - 0.9, 1.8, 1.8);
      }
    }
  } else if (id === 'dimas') {
    for (let i = 0; i < 2; i++) {
      const isFront = i === 1;
      if (isFront !== frontPass) continue;
      const ph = ((tick * 0.85 + i * 14) % 28);
      G.globalAlpha = (1 - ph / 28) * (isFront ? 0.48 : 0.28);
      G.fillStyle = '#48f09c';
      G.beginPath();
      G.ellipse(-dw * 0.18 + Math.sin(tick * 0.1 + i * 2) * 8, -dh * 0.35 - ph, 7 + ph * 0.18, 3.2, 0, 0, Math.PI * 2);
      G.fill();
    }
  } else if (frontPass && (id === 'raka' || id === 'arga' || id === 'jawara')) {
    // Efek napas/uap/kilau halus khas tiap karakter saat rebah 3D
    if (id === 'raka') {
      const ph = (tick * 0.7) % 24;
      G.globalAlpha = (1 - ph / 24) * 0.35;
      G.fillStyle = '#9260ff';
      G.beginPath(); G.ellipse(-dw * 0.28, -dh * 0.45 - ph * 0.8, 5.5, 2.5, 0, 0, Math.PI * 2); G.fill();
    } else if (id === 'arga' && tick % 56 < 16) {
      const gl = Math.sin((tick % 56) / 16 * Math.PI) * 6.5;
      const gx = -dw * 0.34, gy = -dh * 0.40;
      G.fillStyle = '#ffffff';
      G.fillRect(gx - gl, gy - 0.7, gl * 2, 1.4); G.fillRect(gx - 0.7, gy - gl, 1.4, gl * 2);
    } else if (id === 'jawara') {
      const ph = (tick * 0.65) % 26;
      G.globalAlpha = (1 - ph / 26) * 0.32;
      G.fillStyle = '#ffe088';
      G.beginPath(); G.ellipse(-dw * 0.24 + Math.sin(tick * 0.12) * 4, -dh * 0.48 - ph * 0.9, 5, 2.6, 0, 0, Math.PI * 2); G.fill();
    }
  }
  G.restore();
}

const _loadedFighterFull = {};
const _FIGHTER_POSES = ['punch', 'kick', 'upper', 'hurt', 'walk1', 'walk2', 'block', 'jump', 'crouch', 'win', 'ko'];
const _ALL_FIGHTER_IDS = ['ayu', 'raka', 'bayu', 'dimas', 'arga', 'jawara', 'bima', 'pakbos', 'reza', 'fajar', 'rebirth', 'decade', 'bimax', 'torga', 'naruto6', 'baryon', 'sasuke', 'itachi', 'amba_psht', 'amba_jas', 'kratos_old', 'kratos_yng', 'uzero', 'mas_rusdi', 'si_imut', 'king_nasir', 'mas_gatot'];
const _ASSET_V = '?v=27';

function _loadImgDecode(url, onReady) {
  const img = new Image();
  img.decoding = 'async';
  img.onload = () => {
    if (img.width > 0) {
      if (img.decode) img.decode().catch(() => {}).then(() => onReady(img));
      else onReady(img);
    }
  };
  img.src = url;
}

// Prioritas Tier-2: muat & pre-decode 11 pose + motion strip hanya untuk petarung aktif (hemat bandwidth & anti-ngandat di Android/iOS!)
function preloadFighterAssets(id) {
  if (!id || _loadedFighterFull[id] || !_ALL_FIGHTER_IDS.includes(id)) return;
  _loadedFighterFull[id] = true;
  if (!Sprites[id]) Sprites[id] = {};
  if (!Sprites[id].idle) {
    _loadImgDecode('assets/sprites/' + id + '.png' + _ASSET_V, img => { Sprites[id].idle = img; });
  }
  for (const p of _FIGHTER_POSES) {
    _loadImgDecode('assets/sprites/' + id + '_' + p + '.png' + _ASSET_V, img => {
      if (!Sprites[id]) Sprites[id] = {};
      Sprites[id][p] = img;
    });
  }
  _loadImgDecode('assets/sprites/' + id + '_motion.png' + _ASSET_V, mimg => {
    if (mimg.width > 0) MotionStrips[id] = { img: mimg, fw: Math.round(mimg.width / 8), fh: mimg.height };
  });
  if (typeof preloadVfxForFighter === 'function') preloadVfxForFighter(id);
}

function buildPortraits() {
  // Tier-1 Boot Cepat (hanya 18 potret wajah + 18 pose idle = 36 file kecil -> layar pilih karakter 100% langsung tampil!)
  for (const id of _ALL_FIGHTER_IDS) {
    if (!CH[id]) continue;
    _loadImgDecode('assets/sprites/' + id + '_face.png' + _ASSET_V, fp => { Portraits[id] = fp; });
    _loadImgDecode('assets/sprites/' + id + '.png' + _ASSET_V, img => {
      if (!Sprites[id]) Sprites[id] = {};
      Sprites[id].idle = img;
    });
  }
  // Background trickle halus (2 karakter per batch setelah boot selesai agar antrean jaringan HP tidak macet!)
  if (typeof setTimeout === 'function' && typeof window !== 'undefined' && window.addEventListener) {
    let qIdx = 0;
    function trickleNext() {
      let loaded = 0;
      while (qIdx < _ALL_FIGHTER_IDS.length && loaded < 2) {
        const fid = _ALL_FIGHTER_IDS[qIdx++];
        if (!_loadedFighterFull[fid]) { preloadFighterAssets(fid); loaded++; }
      }
      if (qIdx < _ALL_FIGHTER_IDS.length) setTimeout(trickleNext, 900);
    }
    setTimeout(trickleNext, 1600);
  }
}

// Pembuatan siluet secara LAZY (di HP Android/iOS lewati pembuatan siluet bayangan berat agar 0 stutter & hemat RAM!)
function getLazyPoseTint(store, id, pose, img, col) {
  if (!img || !img.width) return null;
  if (store === DarkSprites && typeof isMobileUI === 'function' && isMobileUI()) return null;
  if (!store[id]) store[id] = {};
  if (!store[id][pose]) {
    try { store[id][pose] = makeTintedSilhouette(img, col); } catch (e) { store[id][pose] = null; }
  }
  return store[id][pose];
}
function getLazyMotionTint(store, id, img, col) {
  if (!img || !img.width) return null;
  if (store === DarkMotion && typeof isMobileUI === 'function' && isMobileUI()) return null;
  if (!store[id]) {
    try { store[id] = makeTintedSilhouette(img, col); } catch (e) { store[id] = null; }
  }
  return store[id];
}
function drawPortrait(id, x, y, size, border) {
  const p = Portraits[id]; if (!p) return;
  R('#000', x - 2.5, y - 2.5, size + 5, size + 5);
  R(border || '#ffffff', x - 1.5, y - 1.5, size + 3, size + 3);
  R('#16306e', x, y, size, size);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(p, x, y, size, size);
}
// Potret besar setengah-badan (bust) transparan beranimasi hidup (pakai drawKofSprite ter-clip setengah badan!)
function drawAnimatedBust(id, cx, botY, h, face, pose, st, o) {
  o = o || {};
  const clipW = Math.round(o.clipW || h * 1.45);
  const clipTop = Math.round(botY - h - 18);
  const fullH = Math.round(h * 1.58);
  const footY = Math.round(botY - h + 5 + fullH);
  const ph = (typeof tick !== 'undefined' ? tick : 0) * 0.095 + (face < 0 ? 2.1 : 0);
  const breath = Math.sin(ph);
  const swayX = Math.sin(ph * 0.5) * 1.6 * (face < 0 ? -1 : 1);

  G.save();
  G.beginPath();
  G.rect(Math.round(cx - clipW / 2), clipTop, clipW, Math.round(botY - clipTop));
  G.clip();

  // Pendar aura dinamis di belakang bahu petarung
  if (o.auraCol && G.createRadialGradient) {
    const grd = G.createRadialGradient(cx, botY - h * 0.42, 6, cx, botY - h * 0.42, h * 0.62);
    if (grd && grd.addColorStop) {
      grd.addColorStop(0, o.auraCol);
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      G.fillStyle = grd;
      G.fillRect(cx - clipW / 2, clipTop, clipW, botY - clipTop);
    }
  }

  G.translate(Math.round(cx + swayX), Math.round(footY + breath * 1.1));
  G.scale(1 - breath * 0.010, 1 + breath * 0.020);
  drawKofSprite(id, 0, 0, face || 1, pose || 'idle', st != null ? st : tick, { h: fullH, seed: o.seed || (face < 0 ? 23 : 11) });
  G.restore();
}

// Potret setengah-badan kompatibel (otomatis beranimasi via drawAnimatedBust!)
function drawFighterBust(id, cx, botY, h, face, pose, st, o) {
  drawAnimatedBust(id, cx, botY, h, face, pose || 'idle', st != null ? st : (typeof tick !== 'undefined' ? tick : 0), o);
}

// Koordinat crop Upper-Body Bust [sx, sy, sw, sh] per karakter (Kepala utuh dari puncak + bahu + dada + tangan, 0% kepala terpotong!)
const FIGHTER_BUST_CROP = {
  ayu:        [20, 2, 115, 118],
  raka:       [41, 2, 114, 115],
  bayu:       [42, 2, 98, 112],
  dimas:      [20, 2, 125, 117],
  arga:       [27, 2, 128, 123],
  jawara:     [34, 2, 162, 110],
  bima:       [22, 0, 107, 114],
  pakbos:     [11, 0, 131, 114],
  reza:       [19, 0, 84, 114],
  fajar:      [18, 0, 95, 114],
  rebirth:    [24, 2, 105, 117],
  decade:     [12, 2, 128, 117],
  bimax:      [11, 2, 124, 117],
  torga:      [32, 2, 155, 117],
  naruto6:    [1,  1, 128, 118],
  baryon:     [3,  1, 143, 118],
  sasuke:     [38, 1, 109, 118],
  itachi:     [25, 1, 106, 118],
  amba_psht:  [25, 1, 110, 118],
  amba_jas:   [17, 1, 118, 118],
  kratos_old: [0,  0, 174, 118],
  kratos_yng: [0,  0, 215, 118],
  uzero:      [21, 0, 110, 118],
  mas_rusdi:  [14, 0, 114, 118],
  si_imut:    [0,  0, 118, 118],
  king_nasir: [12, 0, 118, 118],
  mas_gatot:  [16, 0, 126, 118]
};

// Renderer Upper-Body Cut-In TOP-ALIGNED (kepala utuh anti-terpotong + bahu, dada & tangan pas di dalam pita!)
function drawCutInBust(id, cx, topY, targetH, face, maxW) {
  const set = Sprites[id];
  const sp = set && set.idle;
  if (!sp || !sp.width) return;
  const box = FIGHTER_BUST_CROP[id];
  let sx = 0, sy = 0, sw = sp.width, sh = Math.round(sp.height * 0.54);
  if (box) {
    sx = clamp(box[0], 0, Math.max(0, sp.width - 2));
    sy = clamp(box[1], 0, Math.max(0, sp.height - 2));
    sw = clamp(box[2], 2, sp.width - sx);
    sh = clamp(box[3], 2, sp.height - sy);
  }
  let dh = Math.round(targetH);
  let dw = Math.round(dh * (sw / Math.max(1, sh)));
  if (maxW && dw > maxW) {
    const sc = maxW / dw;
    dw = Math.round(maxW);
    dh = Math.round(dh * sc);
  }
  G.save();
  G.translate(Math.round(cx), Math.round(topY));
  G.scale(face < 0 ? -1 : 1, 1);
  G.imageSmoothingEnabled = false;
  G.drawImage(sp, sx, sy, sw, sh, Math.round(-dw / 2), 0, dw, dh);
  G.restore();
}

// Kartu Foto Potret Berbingkai Cut-In TOP-ALIGNED (kepala penuh tidak terpotong + bahu, dada & tangan!)
function drawCutInPortrait(id, x, y, size, border, face, bgCol) {
  R('#000', x - 2.5, y - 2.5, size + 5, size + 5);
  R(border || '#ffffff', x - 1.5, y - 1.5, size + 3, size + 3);
  R(bgCol || '#121c3a', x, y, size, size);
  const set = Sprites[id];
  const sp = set && set.idle;
  if (!sp || !sp.width) {
    const p = Portraits[id];
    if (p) { ctx.imageSmoothingEnabled = false; ctx.drawImage(p, x, y, size, size); }
    return;
  }
  G.save();
  G.beginPath(); G.rect(x, y, size, size); G.clip();
  drawCutInBust(id, x + size * 0.5, y + 2, size - 2, face || 1, size * 1.15);
  G.restore();
}

// Pilih pose/frame 60 FPS mulus (6-frame siklus jalan + windup tonjok + chamber tendang + pose aksi!)
function resolveFighterFrame(id, state, st, pw, o, anim) {
  const set = Sprites[id];
  const ms = MotionStrips[id];
  const flash = !!o.flash;

  function fromMotion(idx) {
    if (!ms || !ms.img || !ms.img.width) return null;
    const img = (flash && getLazyMotionTint(WhiteMotion, id, ms.img, '#ffffff')) || ms.img;
    const dms = !o.ghost ? getLazyMotionTint(DarkMotion, id, ms.img, '#101426') : null;
    const idleH = (set && set.idle && set.idle.height) || 214;
    const hMul = ms.fh / Math.max(1, idleH);
    return {
      key: 'm' + idx, img, darkImg: dms, sx: idx * ms.fw, sy: 0, sw: ms.fw, sh: ms.fh,
      hMul: clamp(hMul, 1.00, 1.16), footPad: 3, isMotion: true
    };
  }
  function fromPose(pose) {
    const usePose = (set && set[pose]) ? pose : 'idle';
    // Cek terlebih dahulu apakah tersedia Strip Multi-Frame hasil AI Video untuk pose ini!
    const aStrip = AnimStrips[id] && AnimStrips[id][usePose];
    if (aStrip && aStrip.img && aStrip.img.width) {
      const idx = (usePose === 'idle' || usePose === 'win' || usePose === 'block')
        ? Math.floor((tick * aStrip.fps) / 60) % aStrip.frames
        : Math.min(aStrip.frames - 1, Math.floor(((st || 0) * aStrip.fps) / 60));
      const idleH = (set && set.idle && set.idle.height) || aStrip.fh || 218;
      return {
        key: 'a_' + usePose + '_' + idx, img: aStrip.img, darkImg: null, whiteImg: null,
        sx: idx * aStrip.fw, sy: 0, sw: aStrip.fw, sh: aStrip.fh,
        hMul: clamp(aStrip.fh / Math.max(1, idleH), 0.34, usePose === 'win' ? 1.28 : 1.18),
        footPad: usePose === 'ko' ? 2 : 0, isMotion: true, pose: usePose, hasReal: true
      };
    }
    const raw = set && set[usePose];
    if (!raw || !raw.width) return null;
    const img = (flash && getLazyPoseTint(WhiteSprites, id, usePose, raw, '#ffffff')) || raw;
    const darkImg = !o.ghost ? getLazyPoseTint(DarkSprites, id, usePose, raw, '#101426') : null;
    const whiteImg = null;
    const hasReal = pose !== 'idle' && set && !!set[pose];
    const idleH = (set && set.idle && set.idle.height) || raw.height || 214;
    // Kunci skala piksel 100% seragam terhadap tinggi idle!
    // Mencegah bug karakter mendadak membesar saat lompat (jump), jongkok (crouch), uppercut, atau rebah KO!
    const isUniformSheet = (id === 'bima' || id === 'pakbos' || id === 'reza' || id === 'fajar' || id === 'rebirth' || id === 'decade' || id === 'bimax' || id === 'torga' || id === 'naruto6' || id === 'baryon' || id === 'sasuke' || id === 'itachi' || id === 'amba_psht' || id === 'amba_jas' || id === 'kratos_old' || id === 'kratos_yng' || id === 'uzero' || id === 'mas_rusdi' || id === 'si_imut' || id === 'king_nasir' || id === 'mas_gatot');
    let hMul = 1.0;
    if (hasReal) {
      if (pose === 'ko') {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.32, 0.48);
      } else if (isUniformSheet) {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.34, pose === 'win' ? 1.28 : 1.16);
      } else if (pose === 'jump') {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.82, 0.92);
      } else if (pose === 'crouch') {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.80, 0.90);
      } else if (pose === 'block') {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.88, 0.96);
      } else if (pose === 'upper' || pose === 'win') {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.98, 1.10);
      } else {
        hMul = clamp(raw.height / Math.max(1, idleH), 0.96, 1.06);
      }
    }
    return {
      key: 'p_' + pose, img, darkImg: darkImg || null, whiteImg: whiteImg || null, sx: 0, sy: 0, sw: img.width, sh: img.height,
      hMul, footPad: pose === 'ko' && hasReal ? 2 : 0, isMotion: false, pose, hasReal
    };
  }

  switch (state) {
    case 'walk': {
      const idx = ((Math.floor(anim.walkPh) % 6) + 6) % 6;
      return fromMotion(idx) || fromPose((idx % 3 === 0) ? 'walk1' : (idx % 3 === 1 ? 'idle' : 'walk2'));
    }
    case 'dash':
      return fromMotion(1) || fromPose('walk1');
    case 'jump':
      return fromPose('jump');
    case 'crouch':
      return fromPose('crouch');
    case 'block': case 'cblock':
      return fromPose('block');
    case 'punch': case 'punch2': case 'punch3': case 'airpunch': case 'throw':
      if (st < 3) return fromMotion(6) || fromPose('walk1');
      if (st <= 12) return fromPose('punch');
      if (st <= 15) return fromMotion(6) || fromPose('idle');
      return fromPose('idle');
    case 'kick': case 'kick2': case 'airkick':
      if (st < 3) return fromMotion(7) || fromPose('walk2');
      if (st <= 14) return fromPose('kick');
      if (st <= 17) return fromMotion(7) || fromPose('idle');
      return fromPose('idle');
    case 'sweep':
      if (st < 3) return fromPose('crouch');
      if (st <= 15) return fromPose('kick');
      return fromPose('crouch');
    case 'uppercut':
      if (st < 3) return fromPose('crouch');
      if (st <= 17) return fromPose('upper');
      return fromPose('jump');
    case 'hurt': case 'dizzy':
      return fromPose('hurt');
    case 'knockdown': case 'ko': {
      // Transisi 3D mulus: saat melambung di udara atau stagger awal tetap gunakan tubuh 3D penuh (tidak gepeng di udara!),
      // lalu saat menyentuh lantai baru masuk pose rebah 3D volumetrik unik tiap karakter!
      const airLift = o.y != null ? (GROUND - o.y) : 0;
      if (state === 'ko' && airLift > 10 && st < 18) return fromPose('hurt');
      return fromPose('ko');
    }
    case 'super':
      return st < 4 ? fromPose('upper') : fromPose('punch');
    case 'cast': {
      const pid = pw ? pw.id : '';
      if (pid === 'garuda' || pid === 'es_bromo' || pid === 'tongkrong') return st < 3 ? (fromMotion(7) || fromPose('idle')) : fromPose('kick');
      if (pid === 'naga' || pid === 'petir' || pid === 'tameng' || pid === 'gempa' || pid === 'besi' || pid === 'palu' || pid === 'santuy') return st < 3 ? fromPose('crouch') : fromPose('upper');
      return st < 3 ? (fromMotion(6) || fromPose('idle')) : fromPose('punch');
    }
    case 'win': {
      // Tahap pembuka selebrasi multi-stage (ancang-ancang unik -> pose menang unik!)
      if (st < 10) {
        if (id === 'ayu' || id === 'jawara' || id === 'bima' || id === 'bimax') return fromPose('crouch');
        if (id === 'raka' || id === 'dimas' || id === 'fajar' || id === 'torga') return fromPose('block');
        if (id === 'bayu' || id === 'arga' || id === 'pakbos' || id === 'reza' || id === 'rebirth' || id === 'decade') return fromMotion(6) || fromPose('idle');
      }
      return fromPose('win');
    }
    case 'taunt': case 'cheer':
      return fromPose('upper');
    default:
      return fromPose('idle');
  }
}

const _FallbackAnim = {};
function drawKofSprite(id, x, y, face, state, st, o) {
  o = o || {};
  const seed = o.seed || 0;
  const animKey = id + '_' + seed;
  const anim = o.anim || (_FallbackAnim[animKey] || (_FallbackAnim[animKey] = {
    sx: 1, sy: 1, ox: 0, oy: 0, rot: 0, skx: 0, lastFace: face || 1, oldFace: face || 1, turnProg: 1,
    clothLag: 0, walkPh: 0, landSquash: 0, wasAir: false, curKey: '', prevFrame: null, blend: 1, lastTick: -1
  }));
  if (anim.turnProg == null) { anim.lastFace = face || 1; anim.oldFace = face || 1; anim.turnProg = 1; anim.clothLag = 0; }

  const isGhost = !!o.ghost;
  const dtStep = !isGhost && anim.lastTick !== tick;
  if (dtStep) {
    anim.lastTick = tick;
    // Deteksi putar badan 3D (staggered head -> shoulders -> hips -> legs, TANPA gepeng!)
    if (face !== anim.lastFace) {
      anim.oldFace = anim.lastFace;
      anim.lastFace = face;
      anim.turnProg = 0.0;
    }
    if (anim.turnProg < 1) anim.turnProg = Math.min(1, anim.turnProg + 0.15);
    // Fisika kain / jubah / hijab mengikuti kecepatan gerak (vx) secara kontinu!
    const tgtCloth = clamp(-(o.vx || 0) * 1.65, -4.8, 4.8);
    anim.clothLag = lerp(anim.clothLag || 0, tgtCloth, 0.16);
    // Siklus jalan terikat mulus dengan kecepatan gerak nyata (vx) -> 60 FPS natural tanpa patah-patah!
    if (state === 'walk') {
      const v = o.vx || 0;
      const dirSign = (v * face) >= 0 ? 1 : -1;
      anim.walkPh += Math.max(0.11, Math.abs(v) * 0.118) * dirSign;
    } else if (state === 'dash') {
      anim.walkPh += 0.30;
    }
    // Deteksi mendarat untuk squash-and-stretch mulus seperti Nusantara Fighter!
    const inAir = (o.y != null ? o.y : y) < GROUND - 2;
    if (anim.wasAir && !inAir && state !== 'ko' && state !== 'knockdown') {
      anim.landSquash = 1.0;
    }
    anim.wasAir = inAir;
    if (anim.landSquash > 0.01) anim.landSquash *= 0.78; else anim.landSquash = 0;
  }

  const fr = resolveFighterFrame(id, state, st || 0, o.pw, o, anim);
  if (!fr || !fr.img || !fr.img.width) return;

  // Hitung target transformasi halus 60 FPS untuk tiap state!
  const t = (tick + seed * 11) * 0.105;
  let tSx = 1, tSy = 1, tRot = 0, tOx = 0, tOy = 0, tSkx = 0;
  let smooth = 0.24; // Responsif lembut (spring-damped!)

  switch (state) {
    case 'idle': case 'spectate':
      // Kuda-kuda kokoh anti-goyang (kaki menapak mantap, hanya napas dada vertikal super halus!)
      tSx = 1 - Math.sin(t * 0.85) * 0.007;
      tSy = 1 + Math.sin(t * 0.85) * 0.011;
      tSkx = 0;
      tRot = 0;
      tOy = 0;
      smooth = 0.22;
      break;
    case 'walk': {
      // Jalan mulus 6-frame tegak mantap (0 miring/goyang kiri-kanan!)
      const ph = anim.walkPh * (Math.PI / 3);
      tOy = -Math.abs(Math.sin(ph)) * 0.65;
      tSkx = 0;
      tRot = 0;
      tSx = 1;
      tSy = 1;
      smooth = 0.28;
      break;
    }
    case 'jump': {
      const vy = o.vy || 0;
      tSy = vy < -1.2 ? 1.06 : (vy > 1.5 ? 1.03 : 0.99);
      tSx = vy < -1.2 ? 0.95 : (vy > 1.5 ? 0.97 : 1.01);
      tSkx = 0.03;
      smooth = 0.24;
      break;
    }
    case 'dash':
      tSkx = 0.16; tSx = 1.07; tSy = 0.94; tOx = 7; smooth = 0.34; break;
    case 'crouch': case 'cblock':
      tSy = fr.hasReal ? 0.98 : 0.74; tSx = fr.hasReal ? 1.02 : 1.12; smooth = 0.26; break;
    case 'block':
      tSx = 0.98; tSy = 0.98; tSkx = -0.035; tOx = -2.5; smooth = 0.28; break;
    case 'charge':
      tSy = 0.96 + Math.sin(tick * 0.45) * 0.016; tSx = 1.03 - Math.sin(tick * 0.45) * 0.014;
      tOx = 0; smooth = 0.26; break;
    case 'taunt':
      tOy = -Math.abs(Math.sin(st * 0.22)) * 3.2; smooth = 0.24; break;
    case 'punch': case 'punch2': case 'punch3': {
      const easeOut = p => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
      const k = st < 3 ? -easeOut(st / 3) * 0.36 : (st < 11 ? easeOut((st - 2) / 4.2) : Math.max(0, 1 - easeOut((st - 11) / 8)));
      tOx = k * (state === 'punch3' ? 16 : (state === 'punch2' ? 12 : 10));
      tOy = state === 'punch2' && st >= 3 && st <= 11 ? -1.8 : 0;
      tSkx = k * (state === 'punch3' ? 0.065 : 0.040);
      tSx = 1 + k * (state === 'punch3' ? 0.048 : 0.028);
      smooth = 0.36;
      break;
    }
    case 'kick': case 'kick2': {
      const easeOut = p => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
      const k = st < 3 ? -easeOut(st / 3) * 0.22 : (st < 14 ? easeOut((st - 2) / 4.5) : Math.max(0, 1 - easeOut((st - 14) / 9)));
      tOx = k * (state === 'kick2' ? 14 : 11);
      tOy = -Math.max(0, k) * (state === 'kick2' ? 7.0 : 2.5);
      tRot = fr.hasReal ? -k * (state === 'kick2' ? 0.055 : 0.024) : -k * 0.18;
      smooth = 0.34;
      break;
    }
    case 'uppercut': {
      const easeOut = p => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
      const k = st < 3 ? 0 : (st < 14 ? easeOut((st - 2) / 4.5) : Math.max(0, 1 - easeOut((st - 14) / 11)));
      if (st < 3) { tOy = 2.5; tSy = 0.94; tSx = 1.05; }
      else { tOy = -k * 16; tOx = k * 7; tSy = 1 + k * 0.055; tSx = 1 - k * 0.028; }
      smooth = 0.34;
      break;
    }
    case 'sweep': {
      const easeOut = p => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
      const k = st < 4 ? easeOut(st / 4) : (st < 14 ? 1 : Math.max(0, 1 - easeOut((st - 14) / 10)));
      tSy = fr.hasReal ? 0.92 : 0.74; tSx = fr.hasReal ? 1.06 : 1.12; tOx = k * 10; tRot = k * 0.09; smooth = 0.32; break;
    }
    case 'airkick': case 'airpunch':
      tOx = 7; tRot = fr.hasReal ? -0.05 : -0.15; smooth = 0.32; break;
    case 'throw':
      tSkx = st < 8 ? 0.12 : -0.14; tOx = st < 8 ? 5 : -4; smooth = 0.32; break;
    case 'super': case 'cast': {
      const easeOut = p => 1 - Math.pow(1 - clamp(p, 0, 1), 3);
      const castK = st < 4 ? -easeOut(st / 4) * 0.3 : (st < 18 ? easeOut((st - 3) / 5.5) : Math.max(0, 1 - (st - 18) / 10));
      tSx = 1 + Math.max(0, castK) * 0.048; tSy = 1 - Math.max(0, castK) * 0.02;
      tOx = castK * 8.5; tSkx = castK * 0.045; smooth = 0.32; break;
    }
    case 'hurt':
      tOx = -5.5; tSkx = fr.hasReal ? -0.06 : -0.22; smooth = 0.48; break;
    case 'dizzy':
      tSkx = Math.sin(tick * 0.15) * 0.14; tOy = Math.abs(Math.sin(tick * 0.15)) * 2; smooth = 0.24; break;
    case 'knockdown': case 'ko':
      // Animasi K.O. 3D Volumetrik multi-tahap smooth & BERBEDA-BEDA untuk tiap karakter (ZERO efek gepeng!)
      if (fr.pose === 'ko' && fr.hasReal) {
        const settle = clamp((st - 6) / 18, 0, 1);
        // Pertahankan skala 3D utuh & gerakan mendarat seragam untuk seluruh 14 karakter (ZERO gepeng!)
        tSx = 1.0; tSy = 1.0;
        tRot = (1 - settle) * -0.14;
        tOy = 1;
      } else {
        // Fase melambung / stagger 3D sebelum mendarat ke lantai (rotasi mundur 3D proporsional!)
        const fallP = clamp(st / 16, 0, 1);
        const airLift = o.y != null ? Math.max(0, GROUND - o.y) : 0;
        tRot = -0.22 - fallP * (airLift > 6 ? 0.72 : 0.42);
        tOx = -4 - fallP * 4;
        tOy = airLift > 6 ? -2 : 2;
        tSx = 1.0; tSy = 1.0;
      }
      smooth = 0.26; break;
    case 'win': {
      // Animasi Menang 3-tahap smooth & BERBEDA-BEDA sesuai kepribadian tiap karakter!
      const wEase = clamp((st - 10) / 16, 0, 1);
      if (st < 10) {
        tSy = (id === 'ayu' || id === 'jawara') ? 0.90 : 0.96;
        tSx = (id === 'ayu' || id === 'jawara') ? 1.09 : 1.03;
        tOy = (id === 'ayu' || id === 'jawara') ? 3 : 1;
      } else if (id === 'ayu') {
        // Lompatan ceria tinggi + ayunan bintang
        const hop = Math.abs(Math.sin((st - 10) * 0.16));
        tOy = -hop * 12.5; tRot = Math.sin((st - 10) * 0.16) * 0.055;
        tSy = 1 + hop * 0.04; tSx = 1 - hop * 0.03;
      } else if (id === 'raka') {
        // Sikap tegap tenang berwibawa + jubah berkibar halus
        tOy = -wEase * 2; tSy = 1.02 + Math.sin(t * 0.85) * 0.022; tSx = 0.99;
        anim.clothLag = lerp(anim.clothLag || 0, -4.2 + Math.sin(t * 1.3) * 1.4, 0.14);
      } else if (id === 'bayu') {
        // Tinju ke atas bersemangat + miring energik diterpa angin Bromo
        const pump = Math.abs(Math.sin((st - 10) * 0.14));
        tOy = -pump * 7.5; tSkx = 0.04 + Math.sin((st - 10) * 0.14) * 0.04; tSy = 1 + pump * 0.03;
      } else if (id === 'dimas') {
        // Tenang misterius tanpa loncat-loncat, sedikit condong keren
        tOy = 0; tSkx = -0.04 * wEase; tSy = 1 + Math.sin(t * 0.7) * 0.015;
      } else if (id === 'arga') {
        // Bergaya condong belakang keren + kilauan kacamata
        tRot = -0.055 * wEase + Math.sin(t * 1.0) * 0.022; tOy = -1.5; tSx = 1.02;
      } else if (id === 'bima') {
        // BIMA: Pamer otot kekar memompa semangat bertenaga!
        const flex = Math.sin((st - 10) * 0.20);
        tSx = 1.04 + flex * 0.04; tSy = 1.03 - flex * 0.02; tOy = -Math.max(0, flex) * 3.5;
      } else if (id === 'pakbos') {
        // PAK BOS: Sikap tegap berwibawa + anggukan pimpinan mantap
        tOy = -wEase * 2; tSy = 1.02 + Math.sin(t * 0.9) * 0.02; tSx = 1.01;
      } else if (id === 'reza') {
        // REZA: Goyang santai warkop + lompatan ceria lincah
        const bop = Math.abs(Math.sin((st - 10) * 0.18));
        tOy = -bop * 9.0; tSkx = Math.sin((st - 10) * 0.18) * 0.06;
      } else if (id === 'fajar') {
        // FAJAR: Santuy tenang berayun lembut menikmati kemenangan
        tRot = -0.035 * wEase + Math.sin(t * 0.8) * 0.018; tSy = 1.01 + Math.sin(t * 0.7) * 0.015;
      } else if (id === 'rebirth') {
        // REBIRTH: Pose tunjuk langit jenius Rabbit-Tank + aura merah-biru!
        tOy = -wEase * 2.5; tSy = 1.02 + Math.sin(t * 1.1) * 0.02; tSx = 1.0;
      } else if (id === 'decade') {
        // DECADE: Pose dingin memamerkan kartu dimensi + aura magenta!
        tOy = -wEase * 1.5; tSkx = -0.03 * wEase; tSy = 1.02 + Math.sin(t * 0.9) * 0.018;
      } else if (id === 'amba_psht') {
        // AMBA PSHT: Salam hormat pendekar kokoh + napas tenaga dalam berwibawa!
        tOy = -wEase * 2.0; tSy = 1.03 + Math.sin(t * 0.95) * 0.02; tSx = 1.02;
      } else if (id === 'amba_jas') {
        // AMBA BERJAS: Gaya gentleman menawan + anggukan rizz halus!
        tRot = -0.03 * wEase + Math.sin(t * 0.85) * 0.018; tOy = -wEase * 1.8; tSy = 1.02;
      } else if (id === 'kratos_old') {
        // KRATOS TUA: Sikap kokoh Dewa Perang Nordik mengangkat Kapak Leviathan!
        tOy = -wEase * 2.0; tSy = 1.03 + Math.sin(t * 0.85) * 0.018; tSx = 1.03;
      } else if (id === 'kratos_yng') {
        // KRATOS MUDA: Raungan penuh amarah Sparta mengangkat Blades of Chaos!
        const rage = Math.sin((st - 10) * 0.24);
        tSy = 1.04 + rage * 0.035; tSx = 1.03; tOy = -Math.max(0, rage) * 3.0;
      } else if (id === 'uzero') {
        // ULTRAMAN ZERO: Pose gagah ksatria cahaya M78!
        tOy = -wEase * 2.5; tSy = 1.02 + Math.sin(t * 1.0) * 0.02; tSx = 1.0;
      } else if (id === 'mas_rusdi') {
        // MAS RUSDI: Angkat gelas segar penuh kemenangan & goyangan santuy!
        tRot = -0.025 * wEase + Math.sin(t * 0.9) * 0.02; tOy = -wEase * 2.0; tSy = 1.02 + Math.sin(t * 0.85) * 0.02;
      } else if (id === 'si_imut') {
        // SI IMUT: Kuncir dua berayun imut sambil memamerkan Buku Hitam Ngawi!
        tRot = 0.028 * wEase * Math.sin(t * 1.05); tOy = -wEase * 2.4; tSy = 1.02 + Math.sin(t * 1.15) * 0.022;
      } else if (id === 'king_nasir') {
        // KING NASIR: Double Bicep Flex gagah membusungkan otot kejuaraan!
        tOy = -wEase * 2.0; tSx = 1.03 + Math.sin(t * 0.9) * 0.02; tSy = 1.03;
      } else if (id === 'mas_gatot') {
        // MAS GATOT: Pose tangan terbuka VIP panggung glamour + anggukan superstar!
        tRot = -0.025 * wEase + Math.sin(t * 0.85) * 0.02; tOy = -wEase * 2.2; tSy = 1.02 + Math.sin(t * 0.95) * 0.018;
      } else {
        // Pak Jawara: dada membusung tertawa gagah berirama
        const laugh = Math.sin((st - 10) * 0.24);
        tSy = 1.03 + laugh * 0.045; tSx = 1.03 - laugh * 0.025; tOy = -Math.max(0, laugh) * 2.5;
      }
      smooth = 0.20; break;
    }
    case 'cheer':
      tOy = -Math.abs(Math.sin(t * 2.1)) * 7.5; smooth = 0.24; break;
  }

  // Tambahkan kompresi mendarat (landing squash) yang lembut!
  if (anim.landSquash > 0.01 && state !== 'ko' && state !== 'knockdown') {
    tSy *= (1 - anim.landSquash * 0.13);
    tSx *= (1 + anim.landSquash * 0.13);
    tOy += anim.landSquash * 2.0;
  }

  if (dtStep) {
    anim.sx = lerp(anim.sx, tSx, smooth);
    anim.sy = lerp(anim.sy, tSy, smooth);
    anim.ox = lerp(anim.ox, tOx, smooth);
    anim.oy = lerp(anim.oy, tOy, smooth);
    anim.rot = lerp(anim.rot, tRot, smooth);
    anim.skx = lerp(anim.skx, tSkx, smooth);

    if (anim.curKey && anim.curKey !== fr.key && anim.lastFrame) {
      anim.prevFrame = anim.lastFrame;
      anim.blend = 0.18;
    }
    anim.curKey = fr.key;
    anim.lastFrame = fr;
    if (anim.blend < 1) anim.blend = Math.min(1, anim.blend + 0.19);
  }

  const useSx = isGhost ? tSx : anim.sx;
  const useSy = isGhost ? tSy : anim.sy;
  const useOx = isGhost ? tOx : anim.ox;
  const useOy = isGhost ? tOy : anim.oy;
  const useRot = isGhost ? tRot : anim.rot;
  const useSkx = isGhost ? tSkx : anim.skx;

  const baseH = o.h || 78;
  let dh = baseH * fr.hMul;
  let dw = dh * (fr.sw / Math.max(1, fr.sh));
  // Pengaman anti-raksasa: lebar KO tidak boleh melebihi 1.18x tinggi badan berdiri!
  if ((state === 'ko' || state === 'knockdown') && fr.pose === 'ko' && dw > baseH * 1.18) {
    const kCap = (baseH * 1.18) / dw;
    dw *= kCap; dh *= kCap;
  }
  const fastAtk = state === 'punch' || state === 'punch2' || state === 'punch3' || state === 'kick' || state === 'kick2' || state === 'uppercut' || state === 'dash' || state === 'cast' || state === 'super';
  const smoothBlendState = fastAtk || state === 'walk' || state === 'jump' || state === 'crouch' || state === 'block' || state === 'cblock' || state === 'sweep' || state === 'hurt' || state === 'idle';
  const liftY = Math.max(0, GROUND - (o.y != null ? o.y : y));

  G.save();
  G.translate(Math.round(x + useOx * face), Math.round(y + useOy));
  if (o.alpha != null) G.globalAlpha = o.alpha;
  if (useRot) G.rotate(useRot * face);
  if (useSkx) G.transform(1, 0, -useSkx * face, 1, 0, 0);
  G.scale(useSx, useSy);
  // Crisp 32-bit pixel art rendering (persis gaya tajam Raka tanpa blur!)
  G.imageSmoothingEnabled = false;

  // Crossfade Optik Halus ala Nusantara Fighter (transisi antar pose & gerak aksi mengalir mulus tanpa patah-patah!)
  if (!isGhost && !o.flash && smoothBlendState && anim.blend < 0.94 && anim.prevFrame && anim.prevFrame.img && anim.prevFrame.key !== fr.key) {
    const pf = anim.prevFrame;
    const pdh = baseH * pf.hMul, pdw = pdh * (pf.sw / Math.max(1, pf.sh));
    const fadeOut = Math.pow(1 - anim.blend, 1.4);
    const trailDx = fastAtk ? -5.5 * (1 - anim.blend) : 0;
    G.save(); G.scale(face, 1); G.globalAlpha *= fadeOut * (fastAtk ? 0.44 : 0.34);
    G.drawImage(pf.img, pf.sx, pf.sy, pf.sw, pf.sh, Math.round(-pdw / 2 + trailDx), Math.round(-pdh + (pf.footPad || 0)), Math.round(pdw), Math.round(pdh));
    if (fastAtk && fadeOut > 0.25) {
      G.globalAlpha *= 0.42;
      G.drawImage(pf.img, pf.sx, pf.sy, pf.sw, pf.sh, Math.round(-pdw / 2 + trailDx * 2.1), Math.round(-pdh + (pf.footPad || 0)), Math.round(pdw), Math.round(pdh));
    }
    G.restore();
  }

  // Render 3D Volumetrik Khusus K.O. (20 Kolom Tulang Belakang + Ekstrusi Z-3D + Z-Sorted Dizzy FX!)
  const isGroundedKO = (state === 'ko' || state === 'knockdown') && fr.pose === 'ko' && fr.hasReal;
  if (isGroundedKO) {
    if (!isGhost) drawKO3DFx(id, st || 0, dw, dh, face, false);
    drawVolumetric3DKO(fr.img, fr.darkImg, fr.whiteImg, fr.sx, fr.sy, fr.sw, fr.sh, dw, dh, {
      id, face, st: st || 0, t, liftY, noRim: isGhost || !!o.flash
    });
    if (!isGhost) drawKO3DFx(id, st || 0, dw, dh, face, true);
  } else {
    // Render 60 FPS mulus: diam & jalan kokoh stabil tanpa goyang, serangan & jurus bertenaga mengalir!
    drawVolumetric3DSprite(fr.img, fr.darkImg, fr.sx, fr.sy, fr.sw, fr.sh, dw, dh, fr.footPad || 0, {
      face,
      oldFace: isGhost ? face : anim.oldFace,
      turnProg: isGhost ? 1 : anim.turnProg,
      t,
      state,
      st: st || 0,
      clothLag: isGhost ? 0 : anim.clothLag,
      waveAmt: 0,
      isAtk: fastAtk,
      castShadow: !isGhost && !o.noShadow,
      shadowDy: liftY,
      shadowAlpha: Math.max(0.08, 0.26 - liftY * 0.0025),
      noRim: isGhost || !!o.flash
    });
  }

  // Efek partikel halus saja (bersih 100% tanpa bulatan atau garis melengkung pada semua karakter!)
  if (!isGhost) {
    G.scale(face, 1);
    if (state === 'win') {
      if (id === 'ayu') {
        for (let i = 0; i < 4; i++) {
          const a = tick * 0.12 + i * Math.PI * 0.5;
          const px = Math.cos(a) * 28, py = -dh * 0.65 + Math.sin(a * 1.5) * 14;
          G.fillStyle = i % 2 ? '#ffe458' : '#ff82c8';
          G.fillRect(px - 2.5, py - 0.8, 5, 1.6); G.fillRect(px - 0.8, py - 2.5, 1.6, 5);
        }
      } else if (id === 'dimas') {
        G.fillStyle = 'rgba(82,255,168,0.65)';
        for (let i = 0; i < 4; i++) {
          const ly = -((tick * 1.4 + i * 22) % Math.round(dh));
          G.fillRect(Math.sin(tick * 0.1 + i * 2) * 22, ly, 3, 2);
        }
      } else if (id === 'arga') {
        // Kilauan bintang anime di kacamata hitam Arga!
        if (tick % 48 < 18) {
          const gl = Math.sin((tick % 48) / 18 * Math.PI) * 9;
          const gx = 6, gy = -dh * 0.82;
          G.fillStyle = '#ffffff';
          G.fillRect(gx - gl, gy - 0.9, gl * 2, 1.8); G.fillRect(gx - 0.9, gy - gl, 1.8, gl * 2);
        }
      } else if (id === 'amba_jas') {
        for (let i = 0; i < 4; i++) {
          const py = -((tick * 1.2 + i * 22) % Math.round(dh));
          const px = Math.sin(tick * 0.11 + i * 1.8) * 24;
          G.fillStyle = i % 2 ? '#ff2448' : '#ffd858';
          G.fillRect(px - 2.2, py - 1.2, 4.4, 2.4);
        }
      } else if (id === 'kratos_yng') {
        for (let i = 0; i < 5; i++) {
          const py = -((tick * 1.6 + i * 19) % Math.round(dh));
          const px = Math.sin(tick * 0.15 + i * 1.7) * 26;
          G.fillStyle = i % 2 ? '#ff4818' : '#ffe458';
          G.fillRect(px - 2, py - 2, 4, 4);
        }
      } else if (id === 'mas_rusdi') {
        for (let i = 0; i < 4; i++) {
          const py = -((tick * 1.3 + i * 21) % Math.round(dh));
          const px = Math.sin(tick * 0.12 + i * 1.9) * 22;
          G.fillStyle = i % 2 ? '#ffd438' : '#58d8ff';
          G.fillRect(px - 2, py - 2, 3.6, 3.6);
        }
      } else if (id === 'si_imut') {
        for (let i = 0; i < 4; i++) {
          const py = -((tick * 1.4 + i * 20) % Math.round(dh));
          const px = Math.cos(tick * 0.14 + i * 1.6) * 22;
          G.fillStyle = i % 2 ? '#ff62b8' : '#38e878';
          G.fillRect(px - 2, py - 2, 3.5, 3.5);
        }
      } else if (id === 'king_nasir') {
        for (let i = 0; i < 4; i++) {
          const py = -((tick * 1.5 + i * 21) % Math.round(dh));
          const px = Math.sin(tick * 0.14 + i * 1.8) * 24;
          G.fillStyle = i % 2 ? '#ffd438' : '#ff3428';
          G.fillRect(px - 2, py - 2, 4, 4);
        }
      } else if (id === 'mas_gatot') {
        for (let i = 0; i < 4; i++) {
          const py = -((tick * 1.3 + i * 22) % Math.round(dh));
          const px = Math.sin(tick * 0.12 + i * 2.0) * 24;
          G.fillStyle = i % 2 ? '#c858ff' : '#ffe458';
          G.fillRect(px - 2.2, py - 1.2, 4.4, 2.4);
        }
      }
    } else if (state === 'charge') {
      for (let i = 0; i < 6; i++) {
        const ax = Math.sin(tick * 0.6 + i * 1.1) * (dw * 0.42);
        const ay = -((tick * 3 + i * 14) % Math.round(dh));
        R(i % 2 ? 'rgba(90,220,255,.78)' : 'rgba(255,220,70,.82)', ax - 3, ay, 6, 12);
      }
    }
  }
  G.restore();
}
buildPortraits();
