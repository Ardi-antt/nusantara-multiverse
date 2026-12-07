'use strict';
// ===== FIGHTER: Duel Arcade KOF/MK (Kombo, Dash, Uppercut, Sweep, Charge, Bola Caos Super, Taunt, Suara Karakter) =====
const STAGE_L = -56, STAGE_R = W + 56, MAX_EN = 200, MAX_GUARD = 100;
let parts = [], texts = [], projs = [], remoteProjs = [], ghosts = [], rings = [], shake = 0, hitstop = 0, zoomPulse = 0;
let superFreeze = 0, superBanner = '', superBannerT = 0, superActor = null;
let summonBanner = '', summonBannerT = 0, summonBannerCol = '#ffd848', summonMoodT = 0, summonMoodCol = 'rgba(20,10,40,0.35)', summonFlash = 0;
let summonActor = null, summonCutT = 0, slowMoT = 0, impactFlash = 0;
let cutIn = null; // Jeda Sinematik + Foto Karakter + Teks Khusus tiap Skill, Summon, Super & Ultimate!

const ATK = {
  punch:    { dur: 14, s: 3, e: 8,  rng: 32, dmg: 5,  hs: 14, kb: 1.8, y0: -58, y1: -26, sfx: 'punch' },
  punch2:   { dur: 15, s: 3, e: 8,  rng: 34, dmg: 6,  hs: 16, kb: 2.2, y0: -58, y1: -26, sfx: 'punch' },
  punch3:   { dur: 20, s: 5, e: 11, rng: 37, dmg: 9,  hs: 22, kb: 4.8, launch: 2.4, y0: -60, y1: -24, sfx: 'kick', tag: 'KOMBO!', heavy: true },
  kick:     { dur: 22, s: 6, e: 13, rng: 41, dmg: 8,  hs: 18, kb: 3.4, y0: -40, y1: -4,  sfx: 'kick' },
  kick2:    { dur: 24, s: 6, e: 14, rng: 44, dmg: 11, hs: 24, kb: 5.4, launch: 3.2, y0: -60, y1: -12, sfx: 'kick', tag: 'KOMBO JAWARA!', heavy: true },
  uppercut: { dur: 26, s: 4, e: 13, rng: 34, dmg: 15, hs: 32, kb: 3.6, launch: 9.2, y0: -72, y1: -10, sfx: 'uppercut', tag: 'UPPERCUT!', big: true, heavy: true },
  sweep:    { dur: 24, s: 5, e: 13, rng: 41, dmg: 10, hs: 28, kb: 2.6, y0: -20, y1: 2,   low: true, trip: true, sfx: 'sweep', tag: 'SAPUAN!', heavy: true },
  airpunch: { dur: 18, s: 3, e: 13, rng: 35, dmg: 9,  hs: 18, kb: 3.2, y0: -54, y1: -14, over: true, sfx: 'punch' },
  airkick:  { dur: 20, s: 4, e: 15, rng: 41, dmg: 11, hs: 20, kb: 4.4, y0: -48, y1: -2,  over: true, sfx: 'kick' },
  throw:    { dur: 24, s: 6, e: 10, rng: 30, dmg: 13, hs: 28, kb: 6.2, launch: 5.2, y0: -60, y1: -8, ub: true, grab: true, sfx: 'throw', tag: 'BANTING!', heavy: true }
};

// 28 Skill Spesial UNIK (2 per karakter untuk 14 Karakter Utama, TIDAK ADA YANG SAMA antar karakter!)
const POWERS = [
  { id: 'garuda',       name: 'TENDANGAN GARUDA',     cost: 30, col: '#ff5a22', dur: 32 },
  { id: 'tameng',       name: 'TAMENG BATIK',         cost: 40, col: '#ffd24a', dur: 26 },
  { id: 'keris',        name: 'KERIS TERBANG',        cost: 25, col: '#7ce6ff', dur: 28 },
  { id: 'bayangan',     name: 'TEBASAN BAYANGAN',     cost: 35, col: '#9a4aff', dur: 30 },
  { id: 'topan',        name: 'ANGIN TOPAN',          cost: 35, col: '#6ce4ff', dur: 30 },
  { id: 'es_bromo',     name: 'BADAI EMBUN BROMO',    cost: 30, col: '#78d8ff', dur: 30 },
  { id: 'kabut',        name: 'KABUT SILUMAN',        cost: 30, col: '#38e88a', dur: 30 },
  { id: 'cakra',        name: 'CAKRA ANGIN MALAM',    cost: 35, col: '#48ffaa', dur: 28 },
  { id: 'api',          name: 'BOLA API BARA',        cost: 30, col: '#ff7818', dur: 24 },
  { id: 'naga',         name: 'PUKULAN NAGA EMAS',    cost: 35, col: '#3ce868', dur: 34 },
  { id: 'gempa',        name: 'GEMPA NUSANTARA',      cost: 40, col: '#e87c2a', dur: 36 },
  { id: 'petir',        name: 'PETIR GLEDEK',         cost: 40, col: '#ffe83a', dur: 36 },
  { id: 'besi',         name: 'BANTINGAN BESI',       cost: 30, col: '#ff6424', dur: 32 },
  { id: 'titan',        name: 'TERIAKAN TITAN',       cost: 35, col: '#ffd038', dur: 28 },
  { id: 'dana',         name: 'HUJAN DANA',           cost: 30, col: '#38e878', dur: 28 },
  { id: 'palu',         name: 'KETOK PALU SAKTI',     cost: 40, col: '#ffd848', dur: 34 },
  { id: 'sandal',       name: 'SANDAL JEPIT',         cost: 25, col: '#48b8ff', dur: 26 },
  { id: 'tongkrong',    name: 'SAPUAN TONGKRONGAN',   cost: 35, col: '#b858ff', dur: 30 },
  { id: 'kopi',         name: 'SEMBURAN ES KOPI',     cost: 30, col: '#d89858', dur: 28 },
  { id: 'santuy',       name: 'AURA SANTUY',          cost: 35, col: '#ffe0a8', dur: 28 },
  { id: 'drill',        name: 'BOR VORTEX',           cost: 30, col: '#ff2848', dur: 30 },
  { id: 'bottle',       name: 'TEMBAKAN FULLBOTTLE',  cost: 30, col: '#2898ff', dur: 28 },
  { id: 'card_slash',   name: 'TEBASAN RIDE BOOKER',  cost: 30, col: '#ff3898', dur: 28 },
  { id: 'dim_wall',     name: 'TIRAI DIMENSI',        cost: 35, col: '#d878ff', dur: 30 },
  { id: 'helios_slash', name: 'GARUDA FLAMING SLASH', cost: 30, col: '#ff4818', dur: 30 },
  { id: 'helios_blast', name: 'HELIOS BLASTER',       cost: 30, col: '#ffa424', dur: 28 },
  { id: 'torga_claw',     name: 'ULTIMATE THUNDER',     cost: 30, col: '#ffd428', dur: 30 },
  { id: 'torga_strike',   name: 'LIGHTNING STRIKE',     cost: 35, col: '#ffe868', dur: 28 },
  { id: 'rasenshuriken',  name: 'LAVA RASENSHURIKEN',   cost: 30, col: '#ff6818', dur: 30 },
  { id: 'gudoudama',      name: 'GUDOUDAMA ORB',        cost: 35, col: '#ffd838', dur: 28 },
  { id: 'baryon_rush',    name: 'BARYON TAIL BLITZ',    cost: 30, col: '#ff3418', dur: 28 },
  { id: 'baryon_rasengan',name: 'BARYON RASENGAN',      cost: 35, col: '#ff5218', dur: 30 },
  { id: 'chidori',        name: 'CHIDORI NAGASHI',      cost: 30, col: '#48e4ff', dur: 28 },
  { id: 'amaterasu_s',    name: 'KAGUTSUCHI FLAME',     cost: 35, col: '#b048ff', dur: 30 },
  { id: 'amaterasu_i',    name: 'AMATERASU',            cost: 30, col: '#ff1e28', dur: 30 },
  { id: 'tsukuyomi',      name: 'TSUKUYOMI CROW STORM', cost: 35, col: '#ff3858', dur: 30 },
  { id: 'jur_mori',       name: 'SABETAN MORI PUTIH',   cost: 30, col: '#fff2cc', dur: 28 },
  { id: 'tenaga_dalam',   name: 'PUKULAN TENAGA DALAM', cost: 35, col: '#ffd238', dur: 30 },
  { id: 'mawar_merah',    name: 'LEMPARAN MAWAR MERAH', cost: 30, col: '#ff1e42', dur: 28 },
  { id: 'dasi_kupu',      name: 'PESONA JAS GENTLEMAN', cost: 35, col: '#ffd858', dur: 30 },
  { id: 'leviathan',      name: 'LEVIATHAN FROST AXE',  cost: 30, col: '#48e8ff', dur: 28 },
  { id: 'spartan_old',    name: 'SPARTAN RAGE BURST',   cost: 35, col: '#ff6418', dur: 30 },
  { id: 'blades_chaos',   name: 'BLADES OF CHAOS',      cost: 30, col: '#ff3818', dur: 28 },
  { id: 'olympus_blade',  name: 'BLADE OF OLYMPUS',     cost: 35, col: '#38b8ff', dur: 30 },
  { id: 'zero_slugger',   name: 'ZERO TWIN SLUGGER',    cost: 30, col: '#78f0ff', dur: 28 },
  { id: 'wide_zero',      name: 'WIDE ZERO SHOT',       cost: 35, col: '#38c8ff', dur: 30 },
  { id: 'rusdi_cukur',    name: 'CUKUR RAPIH BARBER',   cost: 30, col: '#ffd438', dur: 28 },
  { id: 'rusdi_gelas',    name: 'GELAS SEGAR RUSDI',    cost: 35, col: '#38c8ff', dur: 30 },
  { id: 'imut_kuncir',    name: 'SABETAN KUNCIR DUA',   cost: 30, col: '#ff52b8', dur: 28 },
  { id: 'imut_buku',      name: 'BUKU HITAM NGAWI',     cost: 35, col: '#7428ff', dur: 30 },
  { id: 'nasir_flex',     name: 'SIGMA FLEX SLAM',      cost: 30, col: '#ffd438', dur: 28 },
  { id: 'nasir_rush',     name: 'DURAG PHONK RUSH',     cost: 35, col: '#ff2828', dur: 30 },
  { id: 'gatot_beludru',  name: 'JAS BELUDRU EMAS',     cost: 30, col: '#b838ff', dur: 28 },
  { id: 'gatot_kacamata', name: 'KILAU KACAMATA VIP',   cost: 35, col: '#ffe458', dur: 30 }
];

// Aset VFX 32-bit KOF di assets/vfx/*.png — Pemuatan Prioritas On-Demand + Decode Async (Anti-Ngandat di HP/PC!)
const VfxSprites = {};
const _vfxReq = {};
function loadVfxOne(id) {
  if (!id || _vfxReq[id]) return;
  _vfxReq[id] = true;
  const img = new Image();
  img.decoding = 'async';
  img.onload = () => {
    if (img.width > 0) {
      if (img.decode) img.decode().catch(() => {}).then(() => { VfxSprites[id] = img; });
      else VfxSprites[id] = img;
    }
  };
  img.src = 'assets/vfx/' + id + '.png?v=50';
}
const _SUMMON_VFX_MAP = {
  garuda: 'garuda', naga: 'summon_naga', erupsi: 'summon_erupsi', komodo: 'summon_komodo', krakatau: 'summon_krakatau',
  gempa: 'summon_gempa_sum', longsor: 'summon_longsor', badai: 'summon_badai', beliung: 'summon_beliung', tsunami: 'summon_tsunami',
  vortex: 'summon_vortex', cards: 'summon_cards', bimax: 'summon_bimax', torga: 'summon_torga',
  kurama6: 'summon_kurama6', baryon: 'summon_baryon', susanoo_s: 'summon_susanoo_s', susanoo_i: 'summon_susanoo_i',
  psht: 'summon_psht', mawar: 'summon_mawar',
  jormungandr: 'summon_jormungandr', spartan_army: 'summon_spartan_army', aegis_zero: 'summon_aegis_zero',
  rusdi_barber: 'summon_rusdi_barber', si_imut: 'summon_si_imut',
  nasir_throne: 'summon_nasir_throne', gatot_stage: 'summon_gatot_stage'
};
const SUPER_VFX_MAP = {
  ayu: 'garuda', raka: 'bayangan', bayu: 'topan', dimas: 'cakra', arga: 'api', jawara: 'petir',
  bima: 'besi', pakbos: 'dana', reza: 'tongkrong', fajar: 'kopi', rebirth: 'drill', decade: 'card_slash',
  bimax: 'helios_slash', torga: 'torga_strike', naruto6: 'rasenshuriken', baryon: 'baryon_rasengan',
  sasuke: 'chidori', itachi: 'tsukuyomi', amba_psht: 'tenaga_dalam', amba_jas: 'mawar_merah',
  kratos_old: 'leviathan', kratos_yng: 'olympus_blade', uzero: 'wide_zero',
  mas_rusdi: 'rusdi_cukur', si_imut: 'imut_kuncir', king_nasir: 'nasir_flex', mas_gatot: 'gatot_beludru'
};
function preloadVfxForFighter(chId) {
  const c = CH[chId];
  if (c && c.skills) for (const sk of c.skills) loadVfxOne(sk);
  const sm = typeof getSummonSkill === 'function' ? getSummonSkill(chId) : null;
  if (sm && _SUMMON_VFX_MAP[sm.kind]) loadVfxOne(_SUMMON_VFX_MAP[sm.kind]);
  if (SUPER_VFX_MAP[chId]) loadVfxOne(SUPER_VFX_MAP[chId]);
  if (chId) loadVfxOne('ult_' + chId);
}
(function preloadCoreVfx() {
  for (const id of ['melee_punch', 'melee_kick', 'melee_upper', 'melee_sweep']) loadVfxOne(id);
})();
const BUFFS = [
  { id: 'kuat', name: 'KUAT +8% SERANGAN', dmg: 1.08 },
  { id: 'gesit', name: 'GESIT +8% LAJU & ENERGI', spd: 1.08, en: 1.15 },
  { id: 'kebal', name: 'KEBAL -9% DAMAGE', def: 0.91 },
  { id: 'vampir', name: 'VAMPIR SEDOT 14% HP', vamp: 0.14 },
  { id: 'energi', name: 'ENERGI +20% LEBIH CEPAT', en: 1.20 },
  { id: 'jitu', name: 'JITU KRITIS 12%', crit: 0.12 },
  { id: 'baja', name: 'BAJA +8 NYAWA', hp: 8 }
];

function newFighter(chId, side) {
  return {
    ch: CH[chId], id: chId, side, x: 140, y: GROUND, vx: 0, vy: 0, face: 1, hp: 100, maxhp: 100, en: 50,
    state: 'idle', st: 0, hitstun: 0, invuln: 0, shield: 0, pw: null, powers: [], buff: BUFFS[0],
    dmgMul: 1, defMul: 1, spd: 1, vamp: 0, crit: 0, enRate: 1, hitDone: false, combo: 0, comboT: 0,
    remote: false, flash: 0, wins: 0, seed: side * 5, lag: 100,
    nextAtk: null, dashDir: 1, dashCool: 0, tapL: 0, tapR: 0, onFinishHit: null,
    skillCd: [0, 0], sumCd: 0,
    guard: MAX_GUARD, maxGuard: MAX_GUARD, guardDelay: 0, guardBroken: 0, wantBlk: false,
    tauntMsg: '', tauntT: 0
  };
}
const POWER_BY_ID = Object.fromEntries(POWERS.map(p => [p.id, p]));
const BUFF_BY_ID = Object.fromEntries(BUFFS.map(b => [b.id, b]));

// 10 Ultimate Finishing Sinematik UNIK (1 per karakter saat fase HABISI DIA! / Pamungkas!)
const ULTIMATE_FINISHERS = {
  ayu:    { name: 'GARUDA SUPERNOVA BATIK',       cols: ['#ff3858', '#ffd848', '#ff7828'], bg: 'rgba(42,8,24,0.72)' },
  raka:   { name: 'GERHANA SERIBU KERIS',         cols: ['#3858ff', '#9838ff', '#78e6ff'], bg: 'rgba(6,8,34,0.78)' },
  bayu:   { name: 'PRALAYA TOPAN ES BROMO',       cols: ['#38d4ff', '#d8fbff', '#5898ff'], bg: 'rgba(6,24,42,0.74)' },
  dimas:  { name: 'BADAI CAKRA BAYANGAN MALAM',   cols: ['#28e882', '#68ffca', '#145840'], bg: 'rgba(4,24,18,0.76)' },
  arga:   { name: 'INFERNO NAGA METEOR',          cols: ['#ff5818', '#ffe038', '#3ce868'], bg: 'rgba(38,14,6,0.74)' },
  jawara: { name: 'MURKA PETIR GEMPA NUSANTARA',  cols: ['#ffd228', '#ff4818', '#fff8a0'], bg: 'rgba(36,16,4,0.76)' },
  bima:   { name: 'METEOR OTOT BIMA PERKASA',     cols: ['#ff4818', '#ffd238', '#ff9448'], bg: 'rgba(44,12,8,0.76)' },
  pakbos: { name: 'VONIS EMAS SULTAN NUSANTARA',  cols: ['#ffd848', '#38e878', '#48a8ff'], bg: 'rgba(10,20,42,0.78)' },
  reza:   { name: 'BADAI SANDAL SERIBU NEON',     cols: ['#48c8ff', '#c058ff', '#ffe048'], bg: 'rgba(20,8,44,0.78)' },
  fajar:   { name: 'EKSTRAKSI ESPRESSO SUPERNOVA', cols: ['#d88a38', '#ffe6b8', '#68d4ff'], bg: 'rgba(34,20,10,0.76)' },
  rebirth: { name: 'FORMULA VOLTECH FINISH',       cols: ['#ff2442', '#1888ff', '#68f8ff'], bg: 'rgba(10,16,44,0.78)' },
  decade:  { name: 'FINAL ATTACK RIDE: DECADE',    cols: ['#ff2890', '#38ff88', '#ffe468'], bg: 'rgba(36,6,32,0.78)' },
  bimax:   { name: 'GARUDA INFERNO CRUSHER',             cols: ['#ff2418', '#ff9818', '#ffe858'], bg: 'rgba(48,10,6,0.78)' },
  torga:   { name: 'HARIMAU ROARING THUNDER',            cols: ['#ffd428', '#ff8418', '#fff8a8'], bg: 'rgba(40,24,6,0.78)' },
  naruto6: { name: 'SIX PATHS: ULTRA RASENSHURIKEN',     cols: ['#ffd838', '#ff6418', '#ffffff'], bg: 'rgba(44,24,4,0.78)' },
  baryon:  { name: 'BARYON MODE: NUCLEAR OVERDRIVE',     cols: ['#ff2018', '#ff7418', '#ffe868'], bg: 'rgba(54,8,8,0.80)' },
  sasuke:    { name: "RINNEGAN: INDRA'S ARROW CATACLYSM",  cols: ['#9842ff', '#48e8ff', '#ffffff'], bg: 'rgba(20,8,48,0.80)' },
  itachi:    { name: 'MANGEKYO: TSUKUYOMI TOTSUKA SEAL',   cols: ['#ff1828', '#ff6818', '#2a0610'], bg: 'rgba(46,4,12,0.82)' },
  amba_psht:  { name: 'JURUS SAKRAL TERATE AGUNG',          cols: ['#fff4d8', '#ffd238', '#ff8818'], bg: 'rgba(32,20,6,0.80)' },
  amba_jas:   { name: 'SIMFONI MAWAR MERAH ELEGAN',         cols: ['#ff1e42', '#ffd858', '#ffffff'], bg: 'rgba(42,6,18,0.80)' },
  kratos_old: { name: 'RAGNAROK LEVIATHAN CATACLYSM',       cols: ['#38e4ff', '#ff5818', '#ffffff'], bg: 'rgba(8,22,42,0.82)' },
  kratos_yng: { name: 'WRATH OF OLYMPUS OBLITERATION',      cols: ['#ff3418', '#38b8ff', '#ffe458'], bg: 'rgba(48,10,8,0.82)' },
  uzero:      { name: 'ULTIMATE ZERO SHINING STREAM',       cols: ['#38c8ff', '#ff2438', '#ffffff'], bg: 'rgba(6,18,52,0.82)' },
  mas_rusdi:  { name: 'BARBERSHOP NGAWI: CUKUR RAPIH TOTAL', cols: ['#ffd438', '#ff3448', '#38a8ff'], bg: 'rgba(34,20,8,0.80)' },
  si_imut:    { name: 'BUKU HITAM NGAWI: PUTUSAN KUNCIR',   cols: ['#ff48a8', '#38e878', '#ffd848'], bg: 'rgba(32,8,44,0.80)' },
  king_nasir: { name: 'MAHAKARYA FLEX: LAST MAN STANDING',  cols: ['#ffd438', '#ff2828', '#ffffff'], bg: 'rgba(28,12,8,0.82)' },
  mas_gatot:  { name: 'SHOWTIME VIP: ROYAL GLAMOUR FINALE', cols: ['#b838ff', '#ffd848', '#ffffff'], bg: 'rgba(34,8,48,0.82)' }
};
function getFinisherInfo(chId) {
  return ULTIMATE_FINISHERS[chId] || ULTIMATE_FINISHERS.ayu;
}

// ===== DIALOG & TEKS KHUSUS TIAP SKILL (46), SUMMON (23), SUPER (23), & ULTIMATE (23) =====
const SKILL_QUOTES = {
  garuda:        'Terimalah Tendangan Garuda Nusantara!',
  tameng:        'Tameng Batik melindungiku — tak ada yang tembus!',
  keris:         'Meluncurlah, Keris Pusaka Luk-7!',
  bayangan:      'Tebasan Bayangan Gerhana... menghilanglah!',
  topan:         'Rasakan pusaran Angin Topan Bromo!',
  es_bromo:      'Membekulah diterjang Badai Embun Bromo!',
  kabut:         'Kau tak bisa menangkap Kabut Siluman!',
  cakra:         'Berputarlah Cakra Angin Malam!',
  api:           'Bola Api Bara, hanguskan semuanya!',
  naga:          'Hantaman Pukulan Naga Emas!',
  gempa:         'Bumi bergetar! Gempa Nusantara!',
  petir:         'Langit murka! Sambaran Petir Gledek!',
  besi:          'Bantingan Besi Bima — siap-siap terpental!',
  titan:         'RASAKAN TERIAKAN TITAN NUSANTARA!!',
  dana:          'Anggaran cair! Hujan Dana Sultan!',
  palu:          'Sidang ditutup! Ketok Palu Sakti!',
  sandal:        'Awas kena bumerang Sandal Jepit maut!',
  tongkrong:     'Melesat gaya anak tongkrongan — Sapuan Neon!',
  kopi:          'Nikmati dulu Semburan Es Kopi Susu!',
  santuy:        'Tarik napas... Aura Santuy menyegarkan!',
  drill:         'Eksperimen selesai! Bor Vortex Rabbit-Tank!',
  bottle:        'Best Match! Tembakan Ganda Fullbottle!',
  card_slash:    'Tebasan Ride Booker — melintas dimensi!',
  dim_wall:      'Tirai Dimensi terbuka! Aku di belakangmu!',
  helios_slash:  'Pedang Api Helios! Garuda Flaming Slash!',
  helios_blast:  'Power Stone Merah menyala! Helios Blaster!',
  torga_claw:    'Cakaran Petir Harimau — Ultimate Thunder!',
  torga_strike:  'Kilat Emas menembus! Lightning Strike!',
  rasenshuriken: 'Rasakan chakra Enam Jalan — Lava Rasenshuriken!',
  gudoudama:     'Bola Kebenaran Gudoudama, hancurkan dia!',
  baryon_rush:   'Kecepatan puncak! Baryon Tail Blitz!',
  baryon_rasengan:'Energi fusi membara — Baryon Rasengan!',
  chidori:       'Petir biru menyambar — Chidori Nagashi!',
  amaterasu_s:   'Api hitam abadi — Kagutsuchi Flame!',
  amaterasu_i:   'Pandangan Mangekyo... terbakarlah Amaterasu!',
  tsukuyomi:     'Kau sudah masuk ilusi — Tsukuyomi Crow Storm!',
  jur_mori:      'Salam Persaudaraan! Sabetan Mori Putih!',
  tenaga_dalam:  'Himpun tenaga dalam... Pukulan Terate!',
  mawar_merah:   'Terimalah mawar merah penuh pesona ini!',
  dasi_kupu:     'Gaya gentleman tak terkalahkan — Pesona Jas!',
  leviathan:     'Rasakan dinginnya Kapak Leviathan!',
  spartan_old:   'Amarah Sparta belum padam — Spartan Rage!',
  blades_chaos:  'Terbakarlah oleh rantai Blades of Chaos!',
  olympus_blade: 'Kekuatan para dewa — Blade of Olympus!',
  zero_slugger:  'Tebasan kembar Nebula M78 — Zero Twin Slugger!',
  wide_zero:     'Tembakan Cahaya Ultra — Wide Zero Shot!',
  rusdi_cukur:   'Waduh! Sini Mas Rusdi cukur rapih gratis!',
  rusdi_gelas:   'Minum dulu bro! Biwir berem berem Bang Rusdi!',
  imut_kuncir:   'Rasakan Sabetan Kuncir Dua mautku! Hihi!',
  imut_buku:     'Loh kok ilang?! Namamu resmi masuk Buku Hitam Ngawi!',
  nasir_flex:    'AYAYAYA!! Rasakan Sigma Flex Slam King Nasir!!',
  nasir_rush:    'Durag Phonk berputar! Siap-siap mental di 1v1 ini!',
  gatot_beludru: 'Slay banget! Terima pesona Jas Beludru Emas VIP!',
  gatot_kacamata:'Cekrek paparazzi! Silau oleh Kilau Kacamata VIP!'
};

const SUMMON_QUOTES = {
  ayu:        'Bangkitlah Garuda Nusantara! Terbang tinggi membela tanah air!',
  raka:       'Dari balik gerhana, datanglah Naga Basuki Gerhana!',
  bayu:       'Kawah Bromo bergemuruh! Erupsi Lahar Bromo!',
  dimas:      'Keluarlah dari kabut malam — Naga Komodo Zamrud!',
  arga:       'Langit membara! Hujan Meteor Krakatau turunlah!',
  jawara:     'Guncangkan seluruh pulau! Gempa Tektonik Nusantara!',
  bima:       'Tebing Merapi runtuh! Longsor Batu Merapi!',
  pakbos:     'Perintah eksekutif! Turunkan Badai Halilintar!',
  reza:       'Puting Beliung tongkrongan menggulung arena!',
  fajar:      'Santuy dulu... Ombak Tsunami Samudra menyapu!',
  rebirth:    'Hukum fisika telah ditetapkan! Grafik Vortex Rabbit-Tank!',
  decade:     'Final Attack Ride! Gerbang 10 Kartu Dimensi terbuka!',
  bimax:      'Roh Api Satria! Spirit Garuda Helios bangkitlah!',
  torga:      'Atlas Combine! Meriam Harimau Roaring Thunder!',
  naruto6:    'Ayo Kurama! Kurama Avatar Six Paths bangkit!',
  baryon:     'Pertaruhan terakhir kita — Kurama Baryon Nova!',
  sasuke:     'Saksikan puncak Rinnegan — Perfect Susanoo: Indra\'s Arrow!',
  itachi:     'Tak ada jalan kabur — Susanoo: Totsuka & Yata!',
  amba_psht:  'Persaudaraan abadi! Aura Pendekar Terate bangkitlah!',
  amba_jas:   'Malam yang sempurna... Badai Mawar Sang Gentleman!',
  kratos_old: 'Dengarkan panggilan Midgard... Jormungandr, World Serpent!',
  kratos_yng: 'Prajurit Sparta, serbu! Army of Sparta Phalanx!',
  uzero:      'Cahaya lintas semesta! Ultimate Aegis: Final Zero!',
  mas_rusdi:  'Buka cabang VIP! Kursi Barbershop Ngawi memanggil pelanggan!',
  si_imut:    'Jangan berkedip... Buku Hitam Keramat terbuka sekarang!',
  king_nasir: 'Panggung juara dibuka! Tahta King Ngawi bangkitlah!!',
  mas_gatot:  'Sorot lampu! Panggung Glamour Ngawi siap menyambut VIP!'
};

const SUPER_QUOTES = {
  ayu:        'Semangat Garuda menyala! Ini dia jurus pamungkasku!',
  raka:       'Seluruh bayangan menyatu di bawah cahaya gerhana!',
  bayu:       'Badai es puncak Bromo akan menghentikanmu!',
  dimas:      'Dari gelapnya malam, cakraku menembus segalanya!',
  arga:       'Bara naga membakar seluruh arena!',
  jawara:     'Rasakan puncak tenaga dalam Jawara Nusantara!',
  bima:       'Otot baja Nusantara — kekuatan penuh 100%!',
  pakbos:     'Keputusan mutlak Sultan Nusantara tak terbantahkan!',
  reza:       'Gas pol gaya tongkrongan — kena kombo maut!',
  fajar:      'Seduhan espresso murni dengan kekuatan penuh!',
  rebirth:    'Formula kemenangan sudah 100% pasti! Are you ready?!',
  decade:     'Aku cuma Rider yang lewat... ingat kekuatanku!',
  bimax:      'Power Stone Merah menyala penuh! Api Satria Garuda!',
  torga:      'Raungan petir Satria Harimau menggelegar!',
  naruto6:    'Ini kekuatan seluruh Bijuu dan Rikudou Sennin!',
  baryon:     'Seluruh chakra terbakar dalam satu hantaman Baryon!',
  sasuke:     'Mataku telah melihat akhir pertarungan ini!',
  itachi:     'Dalam sekejap mata, dunia ilusiku menguasaimu!',
  amba_psht:  'Tenaga dalam Terate Putih meledak seketika!',
  amba_jas:   'Rizz tingkat dewa — terimalah pesona pamungkasku!',
  kratos_old: 'Fokus, disiplin, dan amarah Dewa Perang Nordik!',
  kratos_yng: 'ZEUUUUS!! Tak ada yang selamat dari murka Sparta!',
  uzero:      'Kau 20.000 tahun terlalu cepat! Ultimate Zero Stream!',
  mas_rusdi:  'Anjay! Pelanggan VIP Barbershop Ngawi — cukur total!',
  si_imut:    'Sok imut cil! Jangan lari dari catatan Buku Hitam!',
  king_nasir: 'Last Man Standing!! Saksikan tarian Jersey Overdrive King Nasir!',
  mas_gatot:  'Fabulous tiada tanding! Pesona Sultan VIP menguasai arena!'
};

const ULTIMATE_QUOTES = {
  ayu:        'Motif Batik Emas & Sayap Supernova — GARUDA SUPERNOVA BATIK!',
  raka:       'Gerhana menutup langit... tebasan sunyi GERHANA SERIBU KERIS!',
  bayu:       'Suhu nol mutlak! Membekulah dalam PRALAYA TOPAN ES BROMO!',
  dimas:      'Empat bayangan dari empat penjuru — BADAI CAKRA BAYANGAN MALAM!',
  arga:       'Langit runtuh membara! INFERNO NAGA METEOR!',
  jawara:     'Bumi terbelah, langit menyambar — MURKA PETIR GEMPA NUSANTARA!',
  bima:       'Hantaman beruntun tanpa henti — METEOR OTOT BIMA PERKASA!',
  pakbos:     'Palu keadilan emas jatuh! VONIS EMAS SULTAN NUSANTARA!',
  reza:       'Kecepatan kilat neon! BADAI SANDAL SERIBU NEON!',
  fajar:      'Waktu melambat, aroma memuncak — EKSTRAKSI ESPRESSO SUPERNOVA!',
  rebirth:    'Kunci kurva koordinat! FORMULA VOLTECH FINISH!',
  decade:     'Sepuluh kartu dimensi sejajar! FINAL ATTACK RIDE: DECADE!',
  bimax:      'Sayap surya membara menembus langit — GARUDA INFERNO CRUSHER!',
  torga:      'Cakaran petir membelah angkasa — HARIMAU ROARING THUNDER!',
  naruto6:    'Enam Bola Kebenaran menyatu — SIX PATHS: ULTRA RASENSHURIKEN!',
  baryon:     'Sembilan hantaman fusi nuklir — BARYON MODE: NUCLEAR OVERDRIVE!',
  sasuke:     'Chibaku Tensei & Tombak Petir Langit — INDRA\'S ARROW CATACLYSM!',
  itachi:     'Bulan darah abadi... segel selamanya — TSUKUYOMI TOTSUKA SEAL!',
  amba_psht:  'Teratai Putih bersinar suci — JURUS SAKRAL TERATE AGUNG!',
  amba_jas:   'Sorotan panggung & hujan mawar — SIMFONI MAWAR MERAH ELEGAN!',
  kratos_old: 'Fimbulwinter membelah bumi — RAGNAROK LEVIATHAN CATACLYSM!',
  kratos_yng: 'Api Sparta & Pilar Dewa — WRATH OF OLYMPUS OBLITERATION!',
  uzero:      'Cahaya Shining M78 melintasi waktu — ULTIMATE ZERO SHINING STREAM!',
  mas_rusdi:  'A barbershop haircut that costs a quarter! CUKUR RAPIH TOTAL!',
  si_imut:    'Tapi boong hahaha! Namamu terkunci di PUTUSAN BUKU HITAM KUNCIR!',
  king_nasir: 'Double Bicep Mahkota Raja!! MAHAKARYA FLEX: LAST MAN STANDING!',
  mas_gatot:  'Cekrek kamera seluruh dunia — SHOWTIME VIP: ROYAL GLAMOUR FINALE!'
};

function triggerCutIn(actor, kind, title, quote, cols, maxT, freezeT) {
  if (!actor) return;
  const tagMap = {
    skill:    '⚡ JURUS KHAS',
    summon:   '✦ SUMMON NUSANTARA',
    super:    '★ SUPER PAMUNGKAS',
    ultimate: '☠ ULTIMATE FINISHING'
  };
  const chCol = (actor.ch && actor.ch.superCols) || ['#ff4858', '#ffd848', '#48b8ff'];
  const cArr = Array.isArray(cols) && cols.length >= 2 ? cols : [cols || chCol[0], chCol[1] || '#ffe878', chCol[2] || '#1a1038'];
  cutIn = {
    actor,
    id: actor.id,
    kind: kind || 'skill',
    tag: tagMap[kind] || '⚡ JURUS',
    title: String(title || 'JURUS KHAS'),
    quote: String(quote || (actor.ch && actor.ch.name) || ''),
    cols: cArr,
    t: 0,
    maxT: maxT || 34,
    freezeT: freezeT || 0
  };
  // Di PVP Online, langsung siarkan animasi cut-in Skill/Summon/Super ke layar lawan! (Ultimate sudah disinkronkan via paket 'fin')
  if (kind !== 'ultimate' && !actor.remote && actor.opp && actor.opp.remote && typeof Net !== 'undefined' && Net.isOpen()) {
    const sm = (kind === 'summon' && actor.pw && actor.pw.summon) ? actor.pw.summon : null;
    Net.send({
      t: 'fx',
      kind: cutIn.kind,
      title: cutIn.title,
      quote: cutIn.quote,
      cols: cArr,
      maxT: cutIn.maxT,
      sKind: sm ? sm.kind : '',
      mood: sm ? (sm.mood || '') : ''
    });
  }
}

// 10 Skill SUMMON HEWAN & BENCANA ALAM INDONESIA (100% UNIK & SEIMBANG per karakter — ZERO kendaraan!)
const SUMMON_SKILLS = {
  ayu:        { id: 'garuda_sum',   kind: 'garuda',       name: 'GARUDA NUSANTARA',               cost: 75, dmg: 10.2, spd: 5.0, launch: 5.8, kb: 5.5, r: 34, col: '#ffd238', mood: 'rgba(64,22,4,0.34)',  desc: 'Memanggil Garuda Api Nusantara menukik dari langit emas!' },
  raka:       { id: 'naga_sum',     kind: 'naga',         name: 'NAGA BASUKI GERHANA',            cost: 75, dmg: 10.2, spd: 4.7, launch: 5.6, kb: 5.8, r: 34, col: '#b84aff', mood: 'rgba(24,6,52,0.42)',  desc: 'Memanggil Naga Basuki Gerhana menerjang penuh aura mistis!' },
  bayu:       { id: 'erupsi_sum',   kind: 'erupsi',       name: 'ERUPSI LAHAR BROMO',             cost: 75, dmg: 10.4, spd: 4.8, launch: 6.2, kb: 6.0, r: 36, col: '#ff6420', mood: 'rgba(58,14,6,0.40)',  desc: 'Memicu Erupsi Gunung Bromo, awan panas & lahar pijar!' },
  dimas:      { id: 'komodo_sum',   kind: 'komodo',       name: 'NAGA KOMODO ZAMRUD',             cost: 75, dmg: 10.0, spd: 5.1, launch: 5.2, kb: 5.8, r: 34, col: '#48ff9c', mood: 'rgba(6,38,24,0.38)',  desc: 'Memanggil Naga Komodo Zamrud NTT berkabut racun!' },
  arga:       { id: 'krakatau_sum', kind: 'krakatau',     name: 'HUJAN METEOR KRAKATAU',          cost: 75, dmg: 10.2, spd: 5.4, launch: 5.8, kb: 6.0, r: 35, col: '#ff5218', mood: 'rgba(64,18,6,0.40)',  desc: 'Menghujani arena dengan 3 Meteor Magma Letusan Krakatau!' },
  jawara:     { id: 'gempa_sum',    kind: 'gempa',        name: 'GEMPA TEKTONIK NUSANTARA',       cost: 75, dmg: 10.5, spd: 4.4, launch: 6.2, kb: 6.2, r: 38, col: '#ffba28', mood: 'rgba(48,24,4,0.40)', ub: true, desc: 'Mengguncang bumi dengan Gempa Tektonik & Petir Emas!' },
  bima:       { id: 'longsor_sum',  kind: 'longsor',      name: 'LONGSOR BATU MERAPI',            cost: 75, dmg: 10.5, spd: 4.5, launch: 6.2, kb: 6.4, r: 37, col: '#e8a858', mood: 'rgba(44,26,10,0.40)', ub: true, desc: 'Menggulung arena dengan Longsoran Batu & Tebing Merapi!' },
  pakbos:     { id: 'badai_sum',    kind: 'badai',        name: 'BADAI HALILINTAR',               cost: 75, dmg: 10.3, spd: 4.8, launch: 6.0, kb: 5.8, r: 36, col: '#58d4ff', mood: 'rgba(8,18,52,0.46)', ub: true, desc: 'Menurunkan Awan Badai Supercell & 3 Pilar Halilintar!' },
  reza:       { id: 'beliung_sum',  kind: 'beliung',      name: 'ANGIN PUTING BELIUNG',           cost: 75, dmg: 10.0, spd: 5.1, launch: 6.6, kb: 5.8, r: 35, col: '#68e8ff', mood: 'rgba(18,12,48,0.40)', desc: 'Memanggil Puting Beliung raksasa menerbangkan lawan!' },
  fajar:      { id: 'tsunami_sum',  kind: 'tsunami',      name: 'OMBAK TSUNAMI SAMUDRA',          cost: 75, dmg: 10.4, spd: 4.8, launch: 6.0, kb: 6.6, r: 38, col: '#38dcff', mood: 'rgba(6,30,58,0.40)',  desc: 'Menyapu seluruh arena dengan Dinding Ombak Tsunami Raksasa!' },
  rebirth:    { id: 'vortex_sum',   kind: 'vortex',       name: 'GRAFIK VORTEX RABBIT-TANK',      cost: 75, dmg: 10.3, spd: 5.2, launch: 6.2, kb: 6.2, r: 36, col: '#ff3458', mood: 'rgba(18,12,48,0.44)', desc: 'Memanggil kurva formula fisika & energi Rabbit-Tank raksasa!' },
  decade:     { id: 'card_sum',     kind: 'cards',        name: 'GERBANG 10 KARTU DIMENSI',       cost: 75, dmg: 10.4, spd: 5.1, launch: 6.2, kb: 6.4, r: 38, col: '#ff38a8', mood: 'rgba(42,6,36,0.44)',  desc: 'Memanggil barisan 10 Kartu Hologram Final Attack Ride menembus dimensi!' },
  bimax:      { id: 'bimax_sum',    kind: 'bimax',        name: 'SPIRIT GARUDA HELIOS',           cost: 75, dmg: 10.4, spd: 5.2, launch: 6.2, kb: 6.2, r: 38, col: '#ff4818', mood: 'rgba(56,14,4,0.44)',  desc: 'Memanggil Roh Garuda Api Emas membawa pedang Helios menukik membakar lawan!' },
  torga:      { id: 'torga_sum',    kind: 'torga',        name: 'ATLAS COMBINE: ROARING THUNDER', cost: 75, dmg: 10.5, spd: 5.0, launch: 6.2, kb: 6.4, r: 38, col: '#ffd428', mood: 'rgba(44,26,4,0.44)', ub: true, desc: 'Memanggil Meriam Harimau Emas Atlas menembakkan sinar Petir Roaring Thunder!' },
  naruto6:    { id: 'kurama6_sum',  kind: 'kurama6',      name: 'KURAMA AVATAR SIX PATHS',        cost: 75, dmg: 10.4, spd: 5.0, launch: 6.2, kb: 6.4, r: 38, col: '#ffd838', mood: 'rgba(56,28,4,0.44)', ub: true, desc: 'Memanggil Avatar Kurama Emas Six Paths menembakkan Bijuu Dama raksasa!' },
  baryon:     { id: 'baryon_sum',   kind: 'baryon',       name: 'KURAMA BARYON NOVA',             cost: 75, dmg: 10.5, spd: 5.4, launch: 6.2, kb: 6.4, r: 38, col: '#ff2818', mood: 'rgba(62,8,8,0.46)',  desc: 'Memanggil Roh Kurama Baryon Merah menyapu arena dengan 9 ekor plasma nuklir!' },
  sasuke:     { id: 'susanoo_s_sum',kind: 'susanoo_s',    name: "PERFECT SUSANOO: INDRA'S ARROW", cost: 75, dmg: 10.4, spd: 5.1, launch: 6.2, kb: 6.4, r: 38, col: '#9848ff', mood: 'rgba(26,8,56,0.46)', ub: true, desc: 'Memanggil Perfect Susanoo Ungu bersayap menembakkan Panah Petir Indra!' },
  itachi:     { id: 'susanoo_i_sum',kind: 'susanoo_i',    name: 'SUSANOO: TOTSUKA & YATA',        cost: 75, dmg: 10.4, spd: 4.9, launch: 6.0, kb: 6.4, r: 38, col: '#ff3818', mood: 'rgba(54,8,12,0.46)', ub: true, desc: 'Memanggil Susanoo Merah Itachi menusukkan Pedang Totsuka & Perisai Yata!' },
  amba_psht:  { id: 'psht_sum',     kind: 'psht',         name: 'AURA PENDEKAR TERATE',           cost: 75, dmg: 10.5, spd: 5.0, launch: 6.2, kb: 6.4, r: 38, col: '#ffe068', mood: 'rgba(40,26,8,0.44)', ub: true, desc: 'Memanggil Roh Harimau Putih & Teratai Emas PSHT mengguncang seluruh arena!' },
  amba_jas:   { id: 'mawar_sum',    kind: 'mawar',        name: 'BADAI MAWAR SANG GENTLEMAN',     cost: 75, dmg: 10.4, spd: 5.2, launch: 6.2, kb: 6.2, r: 38, col: '#ff2448', mood: 'rgba(48,8,24,0.44)', desc: 'Memanggil Badai Buket Mawar Merah Membara & Sorot Emas Pesona Gentleman!' },
  kratos_old: { id: 'jorm_sum',     kind: 'jormungandr',  name: 'JORMUNGANDR: WORLD SERPENT',     cost: 75, dmg: 10.5, spd: 4.9, launch: 6.2, kb: 6.4, r: 38, col: '#48e8ff', mood: 'rgba(8,28,52,0.46)', ub: true, desc: 'Memanggil Ular Dunia Jormungandr dari kabut es Nordik mengaum menerjang lawan!' },
  kratos_yng: { id: 'sparta_sum',   kind: 'spartan_army', name: 'ARMY OF SPARTA PHALANX',         cost: 75, dmg: 10.5, spd: 5.2, launch: 6.2, kb: 6.4, r: 38, col: '#ff6418', mood: 'rgba(54,14,6,0.46)', ub: true, desc: 'Memanggil Pasukan Roh Sparta membara menghujani arena dengan tombak api!' },
  uzero:      { id: 'zero_sum',     kind: 'aegis_zero',   name: 'ULTIMATE AEGIS: FINAL ZERO',     cost: 75, dmg: 10.5, spd: 5.3, launch: 6.2, kb: 6.4, r: 38, col: '#68f0ff', mood: 'rgba(8,20,58,0.46)', ub: true, desc: 'Memanggil Busur Sayap Ultimate Aegis menembakkan panah plasma lintas dimensi!' },
  mas_rusdi:  { id: 'rusdi_sum',    kind: 'rusdi_barber', name: 'KURSI BARBERSHOP NGAWI',         cost: 75, dmg: 10.4, spd: 5.1, launch: 6.2, kb: 6.2, r: 38, col: '#ffd438', mood: 'rgba(42,24,8,0.44)', ub: true, desc: 'Memanggil Kursi Cukur & Lampu Barbershop Ngawi meluncur menggiling lawan dengan gunting sakti!' },
  si_imut:    { id: 'imut_sum',     kind: 'si_imut',      name: 'BUKU HITAM KERAMAT',             cost: 75, dmg: 10.4, spd: 5.2, launch: 6.0, kb: 6.4, r: 38, col: '#ff48a8', mood: 'rgba(38,8,48,0.44)', ub: true, desc: 'Memanggil Buku Hitam Keramat Ngawi raksasa bercahaya memburu dan mengunci nasib lawan!' },
  king_nasir: { id: 'nasir_sum',    kind: 'nasir_throne', name: 'TAHTA KING NGAWI',               cost: 75, dmg: 10.5, spd: 5.1, launch: 6.2, kb: 6.4, r: 38, col: '#ffd438', mood: 'rgba(44,18,6,0.46)', ub: true, desc: 'Memanggil Tahta Raja & Barbel Emas Champion King Nasir memancarkan gelombang Phonk mematikan!' },
  mas_gatot:  { id: 'gatot_sum',    kind: 'gatot_stage',  name: 'PANGGUNG GLAMOUR NGAWI',         cost: 75, dmg: 10.4, spd: 5.0, launch: 6.0, kb: 6.2, r: 38, col: '#b838ff', mood: 'rgba(38,10,54,0.44)', ub: true, desc: 'Memanggil Cermin Panggung VIP Ungu-Emas berhiaskan mahkota & hujan mawar putih glamour!' }
};
function getSummonSkill(chId) {
  return SUMMON_SKILLS[chId] || SUMMON_SKILLS.ayu;
}

function getSignatureLoadout(chId) {
  const c = CH[chId] || CH.ayu;
  const sk = c.skills || ['api', 'garuda'];
  return {
    powers: [POWER_BY_ID[sk[0]] || POWERS[0], POWER_BY_ID[sk[1]] || POWERS[1]],
    summon: getSummonSkill(chId),
    buff: BUFF_BY_ID[c.buff] || BUFFS[0],
    superName: c.superName || 'BOLA CAOS NUSANTARA',
    superCols: c.superCols || ['#1c3ce8', '#e81c38', '#a822f0'],
    finisherName: getFinisherInfo(chId).name
  };
}
function assignSignatureLoadout(f) {
  const sig = getSignatureLoadout(f.id);
  f.powers = sig.powers.slice();
  f.summon = sig.summon;
  f.buff = sig.buff;
  if (typeof preloadFighterAssets === 'function') preloadFighterAssets(f.id);
}
function rollLoadout(f) {
  assignSignatureLoadout(f);
}
function applyLoadout(f, bonusHP, bonusEN) {
  const b = f.buff, c = f.ch;
  f.maxhp = c.hp + (b.hp || 0) + (bonusHP || 0); f.hp = f.maxhp;
  f.dmgMul = c.dmg * (b.dmg || 1); f.spd = c.spd * (b.spd || 1); f.defMul = (c.def || 1) * (b.def || 1);
  f.vamp = b.vamp || 0; f.crit = b.crit || 0; f.enRate = b.en || 1; f.lag = f.maxhp;
  f.en = Math.min(MAX_EN, 20 + (bonusEN || 0));
}
function resetFighter(f, x, face) {
  f.x = x; f.y = GROUND; f.vx = f.vy = 0; f.face = face; f.state = 'idle'; f.st = 0;
  f.invuln = 0; f.shield = 0; f.hitstun = 0; f.pw = null; f.combo = 0; f.comboT = 0; f.flash = 0;
  f.hitDone = false; f.nextAtk = null; f.dashCool = 0; f.tapL = 0; f.tapR = 0; f.tauntT = 0;
  f.skillCd = [0, 0]; f.sumCd = 0;
  f.guard = f.maxGuard || MAX_GUARD; f.guardDelay = 0; f.guardBroken = 0; f.wantBlk = false;
  f._anim = null;
}

// ---------- efek (batas adaptif PC/Mobile agar 60 FPS mulus tanpa lag spike di Android & iOS!) ----------
function spark(x, y, col, n, spd) {
  const cap = (typeof isMobileUI === 'function' && isMobileUI()) ? 56 : 90;
  const room = Math.max(0, cap - parts.length);
  const cnt = Math.min(n, room);
  for (let i = 0; i < cnt; i++) {
    const a = Math.random() * Math.PI * 2, v = rnd(.5, 1.1) * (spd || 2.8);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.6, life: rndi(14, 26), max: 26, col, sz: Math.random() < .45 ? 3.5 : 2, g: .11 });
  }
}
function smoke(x, y, col, n) {
  const cap = (typeof isMobileUI === 'function' && isMobileUI()) ? 56 : 90;
  const room = Math.max(0, cap - parts.length);
  const cnt = Math.min(n, room);
  for (let i = 0; i < cnt; i++) parts.push({ x: x + rnd(-8, 8), y: y - rnd(0, 50), vx: rnd(-.4, .4), vy: rnd(-.6, -.1), life: rndi(20, 36), max: 36, col, sz: 5, g: 0 });
}
function addGhost(f, col) {
  if (ghosts.length >= 8) ghosts.shift();
  const aura = col || (CH[f.id] && CH[f.id].superCols && CH[f.id].superCols[0]) || '#78dcff';
  ghosts.push({ id: f.id, x: f.x, y: f.y, face: f.face, state: f.state, st: f.st, life: 11, max: 11, col: aura });
}
function hitBurst(x, y, col, kind) {
  const big = kind === 'big' || kind === 'chaos';
  if (rings.length >= 14) rings.shift();
  rings.push({ x, y, r: big ? 8 : 5, maxR: kind === 'chaos' ? 58 : (big ? 36 : 22), life: big ? 16 : 11, max: big ? 16 : 11, col, kind: kind || 'hit' });
}
function updateFX() {
  for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life--; }
  parts = parts.filter(p => p.life > 0);
  for (const r of rings) { r.r += (r.maxR - r.r) * 0.28; r.life--; }
  rings = rings.filter(r => r.life > 0);
  for (const t of texts) { t.y -= .55; t.life--; }
  texts = texts.filter(t => t.life > 0);
  for (const g of ghosts) g.life--;
  ghosts = ghosts.filter(g => g.life > 0);
  shake *= 0.85; if (shake < .3) shake = 0;
  zoomPulse *= 0.9; if (zoomPulse < 0.004) zoomPulse = 0;
  if (superBannerT > 0) superBannerT--;
  if (summonBannerT > 0) summonBannerT--;
  if (summonMoodT > 0) summonMoodT--;
  if (summonCutT > 0) summonCutT--;
  if (slowMoT > 0) slowMoT--;
  if (summonFlash > 0) summonFlash = Math.max(0, summonFlash - 0.07);
  if (impactFlash > 0) impactFlash = Math.max(0, impactFlash - 0.08);
}
function drawFX() {
  for (const g of ghosts) {
    drawKofSprite(g.id, g.x, g.y, g.face, g.state, g.st, { alpha: (g.life / g.max) * 0.42, ghost: true });
  }
  // KOF Hit-Sparks, Shockwave Rings & Anime Impact Slash Lines!
  for (const r of rings) {
    const a = r.life / r.max;
    G.save(); G.globalAlpha = a;
    if (r.kind === 'block') {
      // Perisai heksagonal biru saat tangkis
      G.strokeStyle = '#78dcff'; G.lineWidth = 2.4;
      G.beginPath();
      for (let i = 0; i < 6; i++) {
        const ang = i * Math.PI / 3;
        const px = r.x + Math.cos(ang) * r.r, py = r.y + Math.sin(ang) * r.r;
        i ? G.lineTo(px, py) : G.moveTo(px, py);
      }
      G.closePath(); G.stroke();
    } else {
      // Cincin kejut mengembang + bintang benturan tajam + garis anime impact!
      G.strokeStyle = r.col; G.lineWidth = r.kind === 'chaos' ? 3.5 : 2.2;
      G.beginPath(); G.arc(r.x, r.y, r.r, 0, Math.PI * 2); G.stroke();
      if (r.kind === 'big' || r.kind === 'chaos') {
        G.save(); G.globalCompositeOperation = 'lighter';
        const rays = r.kind === 'chaos' ? 8 : 5;
        G.strokeStyle = '#ffffff'; G.lineWidth = 1.6;
        for (let i = 0; i < rays; i++) {
          const ang = i * (Math.PI * 2 / rays) + r.max * 0.3;
          const r0 = r.r * 0.45, r1 = r.r * (r.kind === 'chaos' ? 1.85 : 1.55);
          G.beginPath(); G.moveTo(r.x + Math.cos(ang) * r0, r.y + Math.sin(ang) * r0);
          G.lineTo(r.x + Math.cos(ang) * r1, r.y + Math.sin(ang) * r1); G.stroke();
        }
        G.restore();
      }
      if (a > 0.45) {
        const spikes = r.kind === 'chaos' ? 10 : 6;
        G.fillStyle = '#ffffff';
        G.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const ang = i * Math.PI / spikes + r.life * 0.12;
          const rad = i % 2 === 0 ? r.r * 1.15 : r.r * 0.34;
          const px = r.x + Math.cos(ang) * rad, py = r.y + Math.sin(ang) * rad;
          i ? G.lineTo(px, py) : G.moveTo(px, py);
        }
        G.closePath(); G.fill();
        G.strokeStyle = r.col; G.lineWidth = 1.4; G.stroke();
      }
    }
    G.restore();
  }
  for (const p of parts) {
    G.globalAlpha = Math.min(1, p.life / 12);
    G.fillStyle = p.col;
    G.fillRect(Math.round(p.x - p.sz / 2), Math.round(p.y - p.sz / 2), p.sz, p.sz);
  }
  G.globalAlpha = 1;
  for (const t of texts) {
    const str = String(t.s);
    const sz = t.big ? (str.length > 14 ? 7.2 : 8.8) : (str.length > 12 ? 6.6 : 7.6);
    T(str, t.x, t.y, sz, t.col, 'center');
  }
}

// ---------- hit ----------
function hurtBox(o) {
  const lowH = (o.state === 'crouch' || o.state === 'cblock' || o.state === 'sweep') ? 44 : (o.state === 'ko' || o.state === 'knockdown') ? 16 : 68;
  return { x0: o.x - 13, x1: o.x + 13, y0: o.y - lowH, y1: o.y };
}
function tryMelee(f, opp, a) {
  if (f.hitDone || opp.state === 'ko' || opp.state === 'knockdown') return false;
  const x0 = f.face > 0 ? f.x + 2 : f.x - a.rng, x1 = f.face > 0 ? f.x + a.rng : f.x - 2;
  const y0 = f.y + a.y0, y1 = f.y + a.y1, h = hurtBox(opp);
  if (x1 > h.x0 && x0 < h.x1 && y1 > h.y0 && y0 < h.y1) {
    return dealHit(f, opp, {
      dmg: a.dmg, kb: a.kb, hs: a.hs, launch: a.launch, ub: a.ub,
      low: a.low, over: a.over, trip: a.trip, grab: a.grab, big: a.big, tag: a.tag, dir: f.face, melee: true
    });
  }
  return false;
}
function dealHit(f, opp, h) {
  let dmg = h.dmg * f.dmgMul, crit = false;
  if (f.crit && Math.random() < f.crit) { dmg *= 1.55; crit = true; }
  const moveLabel = h.tag || (h.chaos ? 'SUPER' : (h.isSummon ? 'SUMMON' : (h.grab ? 'BANTING' : (h.trip ? 'SAPUAN' : (h.launch ? 'UPPERCUT' : (h.melee ? (f.state === 'kick' || f.state === 'kick2' || f.state === 'airkick' ? 'TENDANG' : 'PUKUL') : 'SKILL'))))));
  const pkt = {
    dmg, kb: h.kb, hs: h.hs, launch: h.launch || 0, dir: h.dir,
    ub: h.ub ? 1 : 0, low: h.low ? 1 : 0, over: h.over ? 1 : 0,
    trip: h.trip ? 1 : 0, grab: h.grab ? 1 : 0, big: h.big ? 1 : 0, crit: crit ? 1 : 0,
    chaos: h.chaos ? 1 : 0, isSummon: h.isSummon ? 1 : 0, melee: h.melee ? 1 : 0,
    moveLabel
  };
  let res;
  const hpBefore = opp.hp;
  if (opp.remote) {
    Net.send(Object.assign({ t: 'hit' }, pkt)); res = 'hit';
    spark(opp.x, opp.y - 36, '#fff', 10, 3.5); hitstop = Math.max(hitstop, crit || h.big ? 8 : 4); sfx('hit');
  } else {
    res = receiveHit(opp, pkt); if (!res) return false;
  }
  const actualDmg = Math.max(0, hpBefore - opp.hp);
  if (typeof window !== 'undefined' && typeof window.onPracticeHit === 'function' && f.side === 0) {
    window.onPracticeHit({
      dmg: actualDmg > 0 ? actualDmg : dmg,
      res,
      crit,
      guardBreak: opp.guardBroken > 85,
      move: moveLabel,
      combo: res === 'block' ? 0 : (f.combo + 1)
    });
  }
  if (h.melee) f.hitDone = true;
  if (res === 'fatality') {
    if (f.onFinishHit) f.onFinishHit(f, opp);
    return true;
  }
  if (h.grab && res === 'hit') {
    opp.x = clamp(f.x - f.face * 26, STAGE_L, STAGE_R);
    opp.vx = -f.face * 5.2; opp.vy = -5.6;
  }
  if (h.tag && res === 'hit') texts.push({ x: (f.x + opp.x) / 2, y: opp.y - 84, s: h.tag, life: 48, col: '#ffe45a', big: !!h.big });
  if (h.big && res === 'hit') { zoomPulse = Math.max(zoomPulse, 0.16); shake = Math.max(shake, 8); }
  // Hadiah chakra seimbang: serang tangan-kaki (melee) cepat isi chakra, skill/proyektil kecil, Summon/Super NOL refund!
  const enGain = (h.chaos || h.isSummon) ? 0 : (h.melee ? (res === 'block' ? 4 : 12) * (f.enRate || 1) : (res === 'block' ? 1 : 2));
  if (enGain > 0) f.en = Math.min(MAX_EN, f.en + enGain);
  if (res !== 'block') { f.combo++; f.comboT = 95; }
  if (window.onFightEvent) {
    if (res === 'block') window.onFightEvent('block', f);
    else if (h.chaos || h.big) window.onFightEvent('big', f);
    else if (f.combo >= 3) window.onFightEvent('combo', f);
    else if (h.trip || h.grab) window.onFightEvent('special', f);
  }
  if (f.vamp && res !== 'block') f.hp = Math.min(f.maxhp, f.hp + dmg * f.vamp);
  return true;
}
function receiveHit(d, p) {
  if (d.state === 'ko' || d.state === 'knockdown' || d.invuln > 0) return false;
  if (d.state === 'dizzy') {
    // Serangan penghabisan memicu ULTIMATE FINISHING sinematik unik sesuai karakter pemenang!
    d.hp = 1; d.flash = 16; d.vx = 0; d.vy = 0;
    shake = 10; hitstop = 10; zoomPulse = 0.16; sfx('superFreeze');
    if (d.onFinishHit) d.onFinishHit(d.opp, d);
    return 'fatality';
  }
  // Blokir responsif 0-frame untuk pukul, tendang, skill, summon, dan super selama Bar Blok > 0 (hanya Banting/Grab yang menembus blok!)
  const canGuardNow = (d.guard == null ? MAX_GUARD : d.guard) > 0 && !(d.guardBroken > 0);
  const inGuardState = d.state === 'block' || d.state === 'cblock';
  const instantGuard = !!d.wantBlk && d.state !== 'hurt' && d.state !== 'knockdown' && d.state !== 'ko' && d.state !== 'dizzy' && d.state !== 'super';
  const blocking = (inGuardState || instantGuard) && canGuardNow && !p.grab;
  let dmg = p.dmg * d.defMul; if (d.shield > 0) dmg *= 0.3;
  const cx = d.x, cy = d.y - (d.state === 'cblock' ? 24 : 38);
  if (blocking) {
    // Pastikan langsung masuk pose blok & menghadap arah serangan agar visual & hitbox 100% sinkron!
    if (d.y >= GROUND && d.state !== 'cblock') d.state = 'block';
    if (p.dir) d.face = -p.dir;
    const guardCost = p.chaos ? 34 : (p.isSummon ? 24 : (p.melee ? (p.big || p.dmg > 8 ? 14 : 8) : 16));
    d.guard = Math.max(0, (d.guard == null ? MAX_GUARD : d.guard) - guardCost);
    d.guardDelay = 42;
    if (d.guard <= 0) {
      // GUARD BREAK! Bar blok habis -> pertahanan pecah seketika!
      d.guard = 0; d.guardBroken = 92; d.guardDelay = 75;
      const brkDmg = Math.max(2, dmg * 0.45);
      d.hp = Math.max(1, d.hp - brkDmg);
      d.state = 'hurt'; d.st = 0; d.hitstun = 34; d.vx = p.dir * Math.max(2.8, (p.kb || 3) * 0.7);
      d.flash = 14; d.combo = 0;
      sfx('block'); sfx('hit');
      spark(cx, cy, '#58e8ff', 18, 4.0); spark(cx, cy, '#ff4a5a', 12, 3.6);
      hitBurst(cx, cy, '#ff5a68', 'big');
      shake = Math.max(shake, 7); hitstop = Math.max(hitstop, 7);
      texts.push({ x: cx, y: d.y - 78, s: 'GUARD BREAK!', life: 44, col: '#ff6470', big: true });
      return 'hit';
    }
    const chip = (p.chaos || p.isSummon) ? 0.14 : 0.08;
    dmg *= chip; d.hp -= dmg; d.vx = p.dir * 1.6; d.en = Math.min(MAX_EN, d.en + 4);
    sfx('block'); spark(cx + p.dir * -10, cy, '#8ad0ff', 10, 2.8); hitBurst(cx + p.dir * -10, cy, '#78dcff', 'block'); hitstop = Math.max(hitstop, 3);
    texts.push({ x: cx, y: d.y - 72, s: 'BLOK', life: 24, col: '#8ee8ff' });
    if (d.hp <= 0) d.hp = 1;
    return 'block';
  }
  d.hp -= dmg; d.hitDone = false; d.nextAtk = null;
  d.en = Math.min(MAX_EN, d.en + 7);
  d.flash = p.chaos ? 22 : (p.big ? 14 : 10);
  d.combo = 0;
  if (p.trip) {
    d.state = 'knockdown'; d.st = 0; d.hitstun = 34; d.vx = p.dir * p.kb; d.vy = -3.4; sfx('sweep');
  } else {
    d.state = 'hurt'; d.st = 0; d.hitstun = p.hs; d.vx = p.dir * p.kb;
    if (p.launch) d.vy = -p.launch;
    sfx(p.chaos ? 'chaosBlast' : (p.big ? 'uppercut' : 'hit'));
  }
  voiceLine(d.id, 'hurt');
  spark(cx, cy, p.chaos ? '#e84aff' : (p.crit || p.big ? '#ffe83a' : '#fff'), p.chaos ? 24 : (p.crit || p.big ? 16 : 9), p.chaos ? 4.8 : 3.4);
  hitBurst(cx, cy, p.chaos ? '#e84aff' : (p.crit || p.big ? '#ffe038' : '#ff9a3a'), p.chaos ? 'chaos' : (p.crit || p.big ? 'big' : 'hit'));
  if (p.chaos) spark(cx, cy, '#48c6ff', 18, 4.4);
  if (p.chaos || p.isSummon) { impactFlash = Math.max(impactFlash, 0.32); zoomPulse = Math.max(zoomPulse, 0.09); }
  hitstop = Math.max(hitstop, p.chaos ? 12 : (p.crit || p.big ? 9 : 4));
  shake = Math.max(shake, p.chaos ? 11 : (p.crit || p.big ? 7 : 3));
  texts.push({ x: cx, y: d.y - 74, s: (p.crit ? 'CRIT ' : '') + Math.round(dmg), life: 40, col: p.crit || p.big || p.chaos ? '#ffe83a' : '#ff9a6a', big: !!(p.crit || p.big || p.chaos) });
  if (d.hp <= 0) {
    d.hp = 0;
    if (d.opp && d.opp.wins >= 1 && !d.remote && !d.opp.remote) {
      d.hp = 1; d.state = 'dizzy'; d.st = 0; d.vx = p.dir * 2.2; d.vy = 0; d.y = GROUND;
      sfx('finish'); voiceLine(d.id, 'hurt'); announce('Habisi dia!'); shake = 8; hitstop = 10; zoomPulse = 0.14; impactFlash = 0.42;
      return 'hit';
    }
    // Fisika K.O. sinematik slow-motion + kilat dampak anime!
    d.state = 'ko'; d.st = 0; d.koImpactDone = false;
    d.vy = -3.8; d.vx = p.dir * 2.8;
    sfx('ko'); voiceLine(d.id, 'ko'); shake = 10; hitstop = 10; slowMoT = 22; impactFlash = 0.48; zoomPulse = Math.max(zoomPulse, 0.15);
  }
  return 'hit';
}

// ---------- proyektil (termasuk BOLA CAOS RAKSASA merah+biru+ungu!) ----------
function spawnProj(o) {
  const p = Object.assign({
    x: 0, y: 0, vx: 0, vy: 0, t: 0, life: 120, dmg: 10, kb: 3, hs: 18, launch: 0, r: 6,
    owner: null, k: 'api', face: 1, gnd: false, warn: 0, hit: false, pierce: false, dead: false, chaos: false
  }, o);
  p.prevX = p.x; p.prevY = p.y; p.prevX2 = p.x; p.prevY2 = p.y;
  projs.push(p);
}
function updateProjs() {
  for (const p of projs) {
    p.prevX2 = p.prevX != null ? p.prevX : p.x;
    p.prevY2 = p.prevY != null ? p.prevY : p.y;
    p.prevX = p.x; p.prevY = p.y;
    p.t++;
    // Akselerasi luncur mulus (cubic ease-out) pada 7 frame awal agar jurus & summon meluncur halus ala Nusantara Fighter!
    const launchRamp = p.t <= 7 ? (0.58 + 0.42 * (1 - Math.pow(1 - p.t / 7, 3))) : 1.0;
    p.x += p.vx * launchRamp;
    p.y += p.vy * launchRamp;
    if (p.hitCool > 0) p.hitCool--;
    // Lintasan bumerang Sandal Jepit Reza!
    if (p.k === 'sandal' && p.t === 28) { p.vx = -p.vx * 0.92; p.hit = false; }
    // Lintasan dinamis & efek guncangan untuk 10 Summon Hewan & Bencana Alam Indonesia!
    if (p.k === 'summon' && (p.summonKind === 'garuda' || p.summonKind === 'bimax')) {
      const swoop = Math.sin(clamp(p.t / 76, 0, 1) * Math.PI);
      p.y = GROUND - 122 + swoop * 82;
    } else if (p.k === 'summon' && (p.summonKind === 'torga' || p.summonKind === 'kurama6' || p.summonKind === 'baryon' || p.summonKind === 'susanoo_s' || p.summonKind === 'susanoo_i')) {
      p.y = GROUND - 6;
      if (p.t % 6 === 0) { shake = Math.max(shake, 4.4); summonFlash = Math.max(summonFlash, 0.25); }
    } else if (p.k === 'summon' && p.summonKind === 'krakatau') {
      const dive = Math.sin(clamp(p.t / 72, 0, 1) * Math.PI);
      p.y = GROUND - 108 + dive * 80;
      if (p.t % 6 === 0) shake = Math.max(shake, 4.2);
    } else if (p.k === 'summon' && (p.summonKind === 'naga' || p.summonKind === 'komodo')) {
      p.y = GROUND - 8 - Math.abs(Math.sin(p.t * 0.18)) * 16;
    } else if (p.k === 'summon' && (p.summonKind === 'erupsi' || p.summonKind === 'gempa' || p.summonKind === 'longsor')) {
      if (p.t % 6 === 0) { shake = Math.max(shake, 4.8); smoke(p.x + rnd(-26, 26), GROUND, p.summonKind === 'longsor' ? '#c89a68' : '#ff8838', 4); }
    } else if (p.k === 'summon' && p.summonKind === 'badai') {
      if (p.t % 12 === 0) { shake = Math.max(shake, 4.2); summonFlash = Math.max(summonFlash, 0.35); spark(p.x + rnd(-28, 28), GROUND - 6, '#8ce8ff', 10, 3.8); }
    } else if (p.k === 'summon' && p.summonKind === 'tsunami') {
      if (p.t % 5 === 0) { shake = Math.max(shake, 3.4); spark(p.x + sign(p.vx) * 26, GROUND - rnd(8, 68), '#c8f8ff', 5, 3.2); }
    } else if (p.k === 'summon' && p.summonKind === 'beliung') {
      if (p.t % 6 === 0) { shake = Math.max(shake, 3.2); }
    }
    const opp = p.owner.opp;
    if (opp && opp.state !== 'ko') {
      if (p.k === 'bolt' || p.k === 'palu') {
        if (p.t === p.warn) {
          sfx(p.k === 'palu' ? 'pakbosPalu' : 'bolt'); shake = Math.max(shake, 7); spark(p.x, GROUND - 8, '#ffe83a', 16, 3.4);
          if (Math.abs(opp.x - p.x) < (p.k === 'palu' ? 28 : 20)) dealHit(p.owner, opp, { dmg: p.dmg, kb: p.kb, hs: p.hs, launch: p.launch, dir: sign(opp.x - p.owner.x), ub: true, big: true, tag: p.k === 'palu' ? 'KETOK PALU!' : null });
        }
      } else if (p.k === 'summon') {
        if (p.hitCool <= 0 && (p.hitCount || 0) < (p.maxHits || 2)) {
          const h = hurtBox(opp);
          const inx = Math.abs(p.x - opp.x) < p.r + 18;
          const iny = (p.summonKind === 'garuda' || p.summonKind === 'bimax' || p.summonKind === 'krakatau') ? (p.y > h.y0 - 44 && p.y < h.y1 + 32)
            : (p.summonKind === 'badai' || p.summonKind === 'beliung' || p.summonKind === 'tsunami' || p.summonKind === 'torga' || p.summonKind === 'kurama6' || p.summonKind === 'baryon' || p.summonKind === 'susanoo_s' || p.summonKind === 'susanoo_i' || p.summonKind === 'psht' || p.summonKind === 'mawar' || p.summonKind === 'jormungandr' || p.summonKind === 'spartan_army' || p.summonKind === 'aegis_zero') ? true
            : (opp.y >= GROUND - 62);
          if (inx && iny) {
            const dir = sign(p.vx || p.face);
            const lastHit = ((p.hitCount || 0) + 1) >= (p.maxHits || 2);
            if (dealHit(p.owner, opp, { dmg: p.dmg, kb: lastHit ? p.kb : p.kb * 0.45, hs: 24, launch: lastHit ? p.launch : 2.2, dir, ub: !!p.ub, big: true, isSummon: true, tag: lastHit ? (p.tag || 'SUMMON!') : null })) {
              p.hitCount = (p.hitCount || 0) + 1;
              p.hitCool = 10;
              spark(opp.x, opp.y - 36, p.col || '#ffe058', 16, 4.0);
              smoke(opp.x, GROUND, '#e6d8c0', 5);
            }
          }
        }
      } else if (!p.hit) {
        const h = hurtBox(opp);
        const inx = Math.abs(p.x - opp.x) < p.r + 12;
        const iny = p.gnd ? opp.y >= GROUND - 4 : (p.y > h.y0 - p.r && p.y < h.y1 + p.r);
        if (inx && iny) {
          const dir = sign(p.vx || p.face);
          if (dealHit(p.owner, opp, { dmg: p.dmg, kb: p.kb, hs: p.hs, launch: p.launch, dir, ub: p.chaos, big: p.chaos, chaos: p.chaos, tag: p.chaos ? (p.tag || 'SUPER!') : null })) {
            p.hit = true; spark(p.x, p.y, p.k === 'chaos' ? ((p.cols && p.cols[2]) || '#e84aff') : (p.k === 'api' ? '#ff9a3a' : '#fff'), p.k === 'chaos' ? 24 : 8, 3.8);
            if (!p.pierce) p.dead = true;
          }
        }
      }
    }
    const maxBound = p.k === 'summon' ? 140 : 65;
    if (p.t >= p.life || p.x < STAGE_L - maxBound || p.x > STAGE_R + maxBound) p.dead = true;
    if (p.k === 'summon' && p.t % 2 === 0) {
      const dir = sign(p.vx || p.face || 1);
      if (p.summonKind === 'garuda' || p.summonKind === 'bimax') {
        parts.push({ x: p.x - dir * 24 + rnd(-16, 16), y: p.y + rnd(-18, 18), vx: -dir * 1.8, vy: rnd(-.6, .9), life: 18, max: 18, col: pick(['#ffd848', '#ff3818', '#fff4b8']), sz: 3.8, g: .03 });
      } else if (p.summonKind === 'torga') {
        parts.push({ x: p.x + dir * rnd(-12, 34), y: GROUND - rnd(22, 86), vx: dir * 2.2, vy: rnd(-.6, .6), life: 16, max: 16, col: pick(['#ffe848', '#ff9818', '#ffffff']), sz: 3.8, g: 0 });
      } else if (p.summonKind === 'naga') {
        parts.push({ x: p.x - dir * 18 + rnd(-16, 16), y: p.y - 42 + rnd(-26, 26), vx: -dir * 1.5, vy: -.5, life: 17, max: 17, col: pick(['#b84aff', '#ffd848', '#78e8ff']), sz: 3.6, g: 0 });
      } else if (p.summonKind === 'erupsi' || p.summonKind === 'krakatau') {
        parts.push({ x: p.x + rnd(-34, 34), y: p.y - rnd(12, 76), vx: -dir * rnd(1.0, 2.8), vy: rnd(-2.4, -.5), life: 22, max: 22, col: pick(['#ff4818', '#ffb828', '#ffe868', '#523438']), sz: 4.4, g: .09 });
      } else if (p.summonKind === 'komodo') {
        parts.push({ x: p.x - dir * 18 + rnd(-18, 18), y: p.y - rnd(12, 64), vx: -dir * 1.4, vy: rnd(-.9, .2), life: 19, max: 19, col: pick(['#38e882', '#b8ff68', '#1c7848']), sz: 4.2, g: 0 });
      } else if (p.summonKind === 'gempa') {
        parts.push({ x: p.x + rnd(-38, 38), y: GROUND - rnd(2, 26), vx: rnd(-1.6, 1.6), vy: rnd(-3.2, -1.0), life: 20, max: 20, col: pick(['#ffba28', '#ff6420', '#fff498', '#684430']), sz: 4.2, g: .14 });
      } else if (p.summonKind === 'longsor') {
        parts.push({ x: p.x + rnd(-36, 36), y: GROUND - rnd(4, 48), vx: -dir * rnd(1.0, 2.6), vy: rnd(-2.6, -.6), life: 22, max: 22, col: pick(['#d8a868', '#8a623c', '#543c2c', '#f2dcb8']), sz: 4.6, g: .14 });
      } else if (p.summonKind === 'badai') {
        parts.push({ x: p.x + rnd(-40, 40), y: rnd(34, GROUND - 8), vx: -dir * 1.2, vy: rnd(1.8, 4.2), life: 14, max: 14, col: pick(['#68dcff', '#ffe848', '#ffffff']), sz: 3.4, g: 0 });
      } else if (p.summonKind === 'beliung') {
        const ang = p.t * 0.45;
        parts.push({ x: p.x + Math.cos(ang) * 34, y: GROUND - rnd(14, 118), vx: Math.sin(ang) * 2.8, vy: -1.4, life: 18, max: 18, col: pick(['#78f0ff', '#c878ff', '#58dc82', '#ffffff']), sz: 3.6, g: -.02 });
      } else if (p.summonKind === 'tsunami') {
        parts.push({ x: p.x + rnd(-32, 36), y: GROUND - rnd(8, 86), vx: dir * rnd(.6, 2.4), vy: rnd(-2.2, .4), life: 18, max: 18, col: pick(['#38c8ff', '#8ef4ff', '#ffffff', '#1878d8']), sz: 4.0, g: .10 });
      } else if (p.summonKind === 'vortex') {
        parts.push({ x: p.x + rnd(-34, 34), y: GROUND - rnd(14, 98), vx: -dir * rnd(1.8, 3.6), vy: rnd(-1.2, 1.2), life: 16, max: 16, col: pick(['#ff2858', '#28c4ff', '#ffffff', '#ff78a8']), sz: 3.6, g: 0 });
      } else if (p.summonKind === 'cards') {
        parts.push({ x: p.x + rnd(-30, 38), y: GROUND - rnd(18, 108), vx: -dir * rnd(1.4, 3.0), vy: rnd(-1.0, 1.0), life: 16, max: 16, col: pick(['#ff329a', '#50ff98', '#ffe868', '#ffffff']), sz: 3.8, g: 0 });
      } else if (p.summonKind === 'kurama6') {
        parts.push({ x: p.x + rnd(-38, 42), y: GROUND - rnd(14, 112), vx: -dir * rnd(1.4, 3.2), vy: rnd(-1.4, 0.6), life: 18, max: 18, col: pick(['#ffd838', '#ff8818', '#ffffff', '#ffe888']), sz: 4.0, g: 0 });
      } else if (p.summonKind === 'baryon') {
        parts.push({ x: p.x + rnd(-42, 36), y: GROUND - rnd(12, 108), vx: -dir * rnd(2.2, 4.0), vy: rnd(-1.6, 0.8), life: 18, max: 18, col: pick(['#ff1818', '#ff6418', '#ffe458', '#ffffff']), sz: 4.2, g: 0 });
      } else if (p.summonKind === 'susanoo_s') {
        parts.push({ x: p.x + rnd(-36, 48), y: GROUND - rnd(18, 126), vx: dir * rnd(1.4, 3.4), vy: rnd(-1.0, 1.0), life: 18, max: 18, col: pick(['#9842ff', '#d888ff', '#58e8ff', '#ffffff']), sz: 3.8, g: 0 });
      } else if (p.summonKind === 'susanoo_i') {
        parts.push({ x: p.x + rnd(-36, 44), y: GROUND - rnd(16, 122), vx: -dir * rnd(1.2, 2.8), vy: rnd(-1.6, 0.4), life: 18, max: 18, col: pick(['#ff2418', '#ff8818', '#ffe058', '#140812']), sz: 4.0, g: 0 });
      } else if (p.summonKind === 'psht') {
        parts.push({ x: p.x + rnd(-38, 44), y: GROUND - rnd(14, 118), vx: -dir * rnd(1.6, 3.2), vy: rnd(-1.6, 0.6), life: 18, max: 18, col: pick(['#ffffff', '#fff2cc', '#ffd238', '#ff9818']), sz: 4.0, g: 0 });
      } else if (p.summonKind === 'mawar') {
        parts.push({ x: p.x + rnd(-36, 42), y: GROUND - rnd(18, 124), vx: -dir * rnd(1.2, 2.8), vy: rnd(-1.4, 0.8), life: 20, max: 20, col: pick(['#ff1e42', '#ff5878', '#ffd858', '#ffffff']), sz: 3.8, g: .04 });
      } else if (p.summonKind === 'jormungandr') {
        parts.push({ x: p.x + rnd(-42, 46), y: GROUND - rnd(14, 124), vx: -dir * rnd(1.4, 3.0), vy: rnd(-1.2, 0.8), life: 20, max: 20, col: pick(['#48e8ff', '#a8f8ff', '#ffffff', '#2888e8']), sz: 4.0, g: .02 });
      } else if (p.summonKind === 'spartan_army') {
        parts.push({ x: p.x + rnd(-42, 42), y: GROUND - rnd(10, 110), vx: -dir * rnd(1.8, 3.4), vy: rnd(-2.0, 0.4), life: 18, max: 18, col: pick(['#ff4818', '#ff9818', '#ffe458', '#ffffff']), sz: 4.2, g: .06 });
      } else if (p.summonKind === 'aegis_zero') {
        parts.push({ x: p.x + rnd(-36, 52), y: GROUND - rnd(22, 128), vx: dir * rnd(1.8, 3.8), vy: rnd(-0.8, 0.8), life: 16, max: 16, col: pick(['#68f0ff', '#2898ff', '#ffffff', '#ff3458']), sz: 3.8, g: 0 });
      }
    }
    if (p.k === 'api' && p.t % 3 === 0) parts.push({ x: p.x - sign(p.vx) * 10, y: p.y + rnd(-6, 6), vx: -sign(p.vx) * 0.8, vy: -.3, life: 12, max: 12, col: '#ffb02a', sz: 3, g: 0 });
    if (p.k === 'es_bromo' && p.t % 3 === 0) parts.push({ x: p.x - sign(p.vx) * 8, y: p.y + rnd(-5, 5), vx: 0, vy: .25, life: 12, max: 12, col: '#b8f4ff', sz: 2.5, g: 0 });
    if (p.k === 'cakra' && p.t % 2 === 0) parts.push({ x: p.x + rnd(-10, 10), y: p.y + rnd(-10, 10), vx: -sign(p.vx) * 0.9, vy: rnd(-.4, .4), life: 11, max: 11, col: '#58ffaa', sz: 2.5, g: 0 });
    if (p.k === 'bayangan' && p.t % 2 === 0) parts.push({ x: p.x + rnd(-12, 12), y: p.y + rnd(-18, 18), vx: -sign(p.vx) * 0.7, vy: rnd(-.5, .5), life: 14, max: 14, col: '#9a4aff', sz: 3, g: 0 });
    if (p.k === 'chaos' && p.t % 2 === 0) {
      const cc = p.cols || ['#ff2e6a', '#2e88ff', '#d842ff'];
      parts.push({ x: p.x + rnd(-22, 22), y: p.y + rnd(-22, 22), vx: -sign(p.vx) * rnd(1, 3), vy: rnd(-1.5, 1.5), life: 18, max: 18, col: pick([cc[0], cc[1], cc[2], '#ffffff']), sz: 4, g: 0 });
    }
    if (p.k === 'topan' && p.t % 4 === 0) parts.push({ x: p.x + rnd(-10, 10), y: GROUND - rnd(0, 14), vx: 0, vy: -.6, life: 14, max: 14, col: '#dff', sz: 2.5, g: 0 });
  }
  projs = projs.filter(p => !p.dead);
  for (const p of remoteProjs) { p.x += p.vx; p.t++; }
}
function drawVfxCentered(id, x, y, w, h, opts) {
  const sp = VfxSprites[id];
  if (!sp || !sp.width) return false;
  opts = opts || {};
  G.save();
  G.translate(Math.round(x), Math.round(y));
  if (opts.flip) G.scale(opts.flip < 0 ? -1 : 1, 1);
  if (opts.rot) G.rotate(opts.rot);
  if (opts.alpha != null) G.globalAlpha = opts.alpha;
  G.imageSmoothingEnabled = true;
  G.drawImage(sp, Math.round(-w / 2), Math.round(-h / 2), Math.round(w), Math.round(h));
  G.restore();
  return true;
}
function drawProj(p) {
  const dir = sign(p.vx || p.face || 1), t = p.t;
  // Envelope masuk & keluar super halus untuk setiap jurus (NOL muncul/hilang mendadak patah-patah!)
  const isEnvProj = p.k !== 'summon' && p.k !== 'bolt' && p.k !== 'palu';
  const envIn = isEnvProj ? (1 - Math.pow(1 - clamp(t / 6, 0, 1), 3)) : 1;
  const envOut = isEnvProj ? clamp(((p.life || 80) - t) / 8, 0, 1) : 1;
  const envAlpha = (0.35 + 0.65 * envIn) * envOut;
  const envSc = 0.62 + 0.38 * envIn;

  // Jejak energi & 2 afterimage motion-echo halus di belakang proyektil melesat (rasa animasi video 60 FPS!)
  if (p.k !== 'summon' && p.k !== 'bolt' && p.k !== 'palu' && p.k !== 'quake' && p.k !== 'dim_wall' && Math.abs(p.vx) > 0.5) {
    const pwInfo = typeof POWER_BY_ID !== 'undefined' && POWER_BY_ID[p.k];
    const tCol = (p.cols && p.cols[0]) || (pwInfo && pwInfo.col) || p.col || '#78dcff';
    const echoId = p.k === 'chaos' ? (SUPER_VFX_MAP[p.owner && p.owner.id] || 'api') : p.k;
    if (VfxSprites[echoId] && p.prevX != null && Math.abs(p.vx) > 1.2) {
      drawVfxCentered(echoId, p.prevX2 != null ? p.prevX2 : p.prevX - dir * 10, p.prevY2 != null ? p.prevY2 : p.prevY, 54 * envSc, 42 * envSc, { flip: dir, alpha: 0.14 * envAlpha });
      drawVfxCentered(echoId, p.prevX, p.prevY, 60 * envSc, 46 * envSc, { flip: dir, alpha: 0.28 * envAlpha });
    }
    G.save();
    G.globalCompositeOperation = 'lighter';
    for (let i = 1; i <= 3; i++) {
      const len = 14 + i * 12;
      G.globalAlpha = (0.32 - i * 0.08) * envAlpha;
      G.strokeStyle = i === 1 ? '#ffffff' : tCol;
      G.lineWidth = Math.max(1.2, 4.2 - i * 1.0);
      const oy = Math.sin(t * 0.45 + i * 2.1) * (3.5 + i * 1.6);
      G.beginPath();
      G.moveTo(p.x - dir * (i * 5), p.y + oy);
      G.lineTo(p.x - dir * (i * 5 + len), p.y + oy * 0.4);
      G.stroke();
    }
    G.restore();
  }
  if (isEnvProj && (envAlpha < 0.99 || envSc < 0.99)) {
    G.save();
    G.globalAlpha *= envAlpha;
    G.translate(Math.round(p.x), Math.round(p.y));
    G.scale(envSc, envSc);
    G.translate(-Math.round(p.x), -Math.round(p.y));
  }
  switch (p.k) {
    case 'chaos': {
      // JURUS PAMUNGKAS SPESIAL KHAS KARAKTER (Emblem VFX 32-bit + Cincin Plasma + Petir!)
      const cc = p.cols || ['#1c3ce8', '#e81c38', '#a822f0'];
      const r = 27 + Math.sin(t * 0.55) * 3;
      const vid = SUPER_VFX_MAP[p.owner && p.owner.id] || 'api';
      G.save(); G.translate(Math.round(p.x), Math.round(p.y));
      G.globalAlpha = 0.30; G.fillStyle = cc[2];
      G.beginPath(); G.arc(0, 0, r + 15, 0, Math.PI * 2); G.fill();
      for (let i = 1; i <= 6; i++) {
        G.globalAlpha = Math.max(0.14, 0.65 - i * 0.08);
        G.fillStyle = i % 2 ? cc[1] : cc[0];
        G.beginPath(); G.arc(-dir * i * 9, Math.sin(t * 0.6 + i) * 6, Math.max(5, r - i * 3.2), 0, Math.PI * 2); G.fill();
      }
      G.globalAlpha = 1;
      G.strokeStyle = cc[1]; G.lineWidth = 2.6;
      G.beginPath(); G.ellipse(0, 0, r + 9, r * 0.44, t * 0.24, 0, Math.PI * 2); G.stroke();
      G.restore();
      if (!drawVfxCentered(vid, p.x, p.y, 76 + Math.sin(t * 0.5) * 6, 70 + Math.sin(t * 0.5) * 6, { flip: dir, rot: vid === 'cakra' ? t * 0.45 : 0 })) {
        G.fillStyle = cc[0]; G.beginPath(); G.arc(p.x, p.y, r, 0, Math.PI * 2); G.fill();
      }
      G.save(); G.translate(Math.round(p.x), Math.round(p.y));
      G.strokeStyle = '#ffffff'; G.lineWidth = 2;
      for (let k = 0; k < 5; k++) {
        const a = t * 0.3 + k * (Math.PI * 2 / 5);
        G.beginPath(); G.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
        G.lineTo(Math.cos(a + 0.22) * (r + 10), Math.sin(a + 0.22) * (r + 10));
        G.lineTo(Math.cos(a - 0.16) * (r + 18), Math.sin(a - 0.16) * (r + 18));
        G.stroke();
      }
      G.restore();
      break;
    }
    case 'api': {
      // BOLA API BARA (Sprite VFX 32-bit KOF!)
      const pulse = 1 + Math.sin(t * 0.65) * 0.08;
      if (!drawVfxCentered('api', p.x - dir * 6, p.y, 56 * pulse, 28 * pulse, { flip: dir })) {
        G.fillStyle = '#ff7818'; G.beginPath(); G.arc(p.x, p.y, 11, 0, Math.PI * 2); G.fill();
      }
      break;
    }
    case 'keris': {
      // KERIS TERBANG LUK-7 (Sprite VFX 32-bit KOF!)
      if (!drawVfxCentered('keris', p.x, p.y, 56, 18, { flip: dir })) {
        G.fillStyle = '#7ce6ff'; G.fillRect(p.x - 14, p.y - 3, 28, 6);
      }
      break;
    }
    case 'bayangan': {
      // TEBASAN BAYANGAN (Sabitan Energi Bayangan 32-bit KOF!)
      const sc = 1 + Math.sin(t * 0.45) * 0.07;
      if (!drawVfxCentered('bayangan', p.x, p.y, 58 * sc, 56 * sc, { flip: dir })) {
        G.fillStyle = '#9a4aff'; G.beginPath(); G.arc(p.x, p.y, 18, 0, Math.PI * 2); G.fill();
      }
      break;
    }
    case 'topan': {
      // ANGIN TOPAN BROMO (Pusaran Tornado 32-bit KOF!)
      const sway = Math.sin(t * 0.5) * 3;
      const w = 52 + Math.sin(t * 0.6) * 4;
      if (!drawVfxCentered('topan', p.x + sway, GROUND - 35, w, 72, { flip: (t >> 2) & 1 ? 1 : -1 })) {
        G.strokeStyle = '#6ce4ff'; G.lineWidth = 3; G.beginPath(); G.ellipse(p.x, GROUND - 30, 16, 28, 0, 0, Math.PI * 2); G.stroke();
      }
      break;
    }
    case 'es_bromo': {
      // BADAI EMBUN BROMO (Tombak Kristal Es 32-bit KOF!)
      const pulse = 1 + Math.sin(t * 0.7) * 0.06;
      if (!drawVfxCentered('es_bromo', p.x, p.y, 58 * pulse, 28 * pulse, { flip: dir })) {
        G.fillStyle = '#78d8ff'; G.fillRect(p.x - 16, p.y - 4, 32, 8);
      }
      break;
    }
    case 'cakra': {
      // CAKRA ANGIN MALAM (Cakram Berputar Cepat 32-bit KOF!)
      if (!drawVfxCentered('cakra', p.x, p.y, 44, 44, { rot: t * 0.48 * dir })) {
        G.strokeStyle = '#48ffaa'; G.lineWidth = 4; G.beginPath(); G.arc(p.x, p.y, 15, 0, Math.PI * 2); G.stroke();
      }
      break;
    }
    case 'bolt': {
      // PETIR GLEDEK (Target Awan -> Sambaran Petir Emas 32-bit KOF!)
      if (t < p.warn) {
        const g = t / p.warn;
        G.save();
        G.strokeStyle = `rgba(255,236,80,${0.45 + g * 0.55})`; G.lineWidth = 2.2;
        G.beginPath(); G.ellipse(p.x, GROUND - 1, 22, 5.5, 0, 0, Math.PI * 2); G.stroke();
        if (tick % 6 < 3) {
          G.fillStyle = 'rgba(255,240,110,0.45)'; G.fillRect(p.x - 1.5, 10, 3, GROUND - 10);
        }
        G.restore();
      } else {
        const w = 66 + Math.sin(t * 1.4) * 6;
        if (!drawVfxCentered('petir', p.x, GROUND * 0.5, w, GROUND + 10, { flip: (t & 2) ? 1 : -1 })) {
          G.fillStyle = '#ffe83a'; G.fillRect(p.x - 6, 0, 12, GROUND);
        }
      }
      break;
    }
    case 'quake': {
      // GEMPA NUSANTARA (Pilar Batu Magma Meletus 32-bit KOF!)
      const rise = Math.min(1, t / 6);
      const h = 44 * rise + Math.sin(t * 0.6) * 3;
      if (!drawVfxCentered('gempa', p.x, GROUND - h * 0.46, 54, h, { flip: dir })) {
        G.fillStyle = '#c86a28'; G.fillRect(p.x - 10, GROUND - 26, 20, 26);
      }
      break;
    }
    case 'titan': {
      // TERIAKAN TITAN (Sprite VFX AI 32-bit Gelombang Sonik Merah-Emas Bima!)
      const sc = 1 + t * 0.022;
      if (!drawVfxCentered('titan', p.x, p.y, 58 * sc, 52 * sc, { flip: dir })) {
        G.strokeStyle = '#ffd038'; G.lineWidth = 3; G.beginPath(); G.arc(p.x, p.y, 16 * sc, -1, 1); G.stroke();
      }
      break;
    }
    case 'dana': {
      // HUJAN DANA (Sprite VFX AI 32-bit Koper Emas & Uang Terbang Pak Bos!)
      if (!drawVfxCentered('dana', p.x, p.y, 64, 36, { flip: dir, rot: Math.sin(t * 0.35) * 0.12 })) {
        R('#ffd238', p.x - 10, p.y - 7, 20, 14);
      }
      break;
    }
    case 'palu': {
      // KETOK PALU SAKTI (Sprite VFX AI 32-bit Palu Sidang Emas Raksasa jatuh dari langit!)
      if (t < p.warn) {
        const g = t / p.warn;
        G.save();
        G.strokeStyle = `rgba(255,220,72,${0.45 + g * 0.55})`; G.lineWidth = 2.4;
        G.beginPath(); G.ellipse(p.x, GROUND - 1, 30, 7, 0, 0, Math.PI * 2); G.stroke();
        const dropY = -20 + g * (GROUND - 48);
        drawVfxCentered('palu', p.x, dropY, 76, 70, { alpha: 0.82 });
        G.restore();
      } else {
        drawVfxCentered('palu', p.x, GROUND - 38, 86, 78, { rot: 0.08 });
      }
      break;
    }
    case 'sandal': {
      // LEMPARAN SANDAL JEPIT BUMERANG (Sprite VFX AI 32-bit Berputar kencang!)
      if (!drawVfxCentered('sandal', p.x, p.y, 48, 46, { rot: t * 0.52 * dir })) {
        R('#48b8ff', p.x - 10, p.y - 5, 20, 10);
      }
      break;
    }
    case 'kopi': {
      // SEMBURAN ES KOPI SUSU (Sprite VFX AI 32-bit Ombak Es Kopi Bergelombang Fajar!)
      const bob = Math.sin(t * 0.45) * 3;
      if (!drawVfxCentered('kopi', p.x, p.y + bob, 74, 56, { flip: dir })) {
        R('#c88848', p.x - 16, p.y - 12, 32, 24);
      }
      break;
    }
    case 'drill': {
      // REBIRTH: BOR VORTEX (Drill Crusher energi merah-biru berputar cepat!)
      const sc = 1 + Math.sin(t * 0.8) * 0.06;
      if (!drawVfxCentered('drill', p.x, p.y, 68 * sc, 44 * sc, { flip: dir })) {
        R('#ff2848', p.x - 16, p.y - 8, 32, 16);
      }
      break;
    }
    case 'bottle': {
      // REBIRTH: TEMBAKAN FULLBOTTLE (Kapsul energi ganda merah & biru!)
      const pulse = 1 + Math.sin(t * 0.7) * 0.08;
      if (!drawVfxCentered('bottle', p.x, p.y, 64 * pulse, 42 * pulse, { flip: dir })) {
        R('#2898ff', p.x - 14, p.y - 7, 28, 14);
      }
      break;
    }
    case 'card_slash': {
      // DECADE: TEBASAN RIDE BOOKER (Sabitan pedang energi magenta-putih tajam!)
      const sc = 1 + Math.sin(t * 0.55) * 0.07;
      if (!drawVfxCentered('card_slash', p.x, p.y, 66 * sc, 64 * sc, { flip: dir })) {
        R('#ff3898', p.x - 14, p.y - 14, 28, 28);
      }
      break;
    }
    case 'dim_wall': {
      // DECADE: TIRAI DIMENSI (Aurora Curtain abu-magenta berdiri!)
      if (!drawVfxCentered('dim_wall', p.x, GROUND - 42, 48, 86, { alpha: Math.min(1, p.life / 12) })) {
        R('#d878ff', p.x - 10, GROUND - 80, 20, 80);
      }
      break;
    }
    case 'helios_slash': {
      // BIMA-X: GARUDA FLAMING SLASH (Sabitan sabit pedang api Helios membara!)
      const sc = 1 + Math.sin(t * 0.55) * 0.08;
      if (!drawVfxCentered('helios_slash', p.x, p.y, 70 * sc, 66 * sc, { flip: dir })) {
        R('#ff4818', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'helios_blast': {
      // BIMA-X: HELIOS BLASTER (Tembakan bola plasma api surya Garuda!)
      const pulse = 1 + Math.sin(t * 0.7) * 0.08;
      if (!drawVfxCentered('helios_blast', p.x, p.y, 72 * pulse, 44 * pulse, { flip: dir })) {
        R('#ff9818', p.x - 16, p.y - 8, 32, 16);
      }
      break;
    }
    case 'torga_claw': {
      // TORGA: ULTIMATE THUNDER (Tiga tebasan cakar petir harimau emas!)
      const sc = 1 + Math.sin(t * 0.6) * 0.07;
      if (!drawVfxCentered('torga_claw', p.x, p.y, 68 * sc, 66 * sc, { flip: dir })) {
        R('#ffd428', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'torga_strike': {
      // TORGA: LIGHTNING STRIKE (Sinar tombak petir harimau berkecepatan kilat!)
      const pulse = 1 + Math.sin(t * 0.75) * 0.08;
      if (!drawVfxCentered('torga_strike', p.x, p.y, 74 * pulse, 46 * pulse, { flip: dir })) {
        R('#ffe848', p.x - 16, p.y - 8, 32, 16);
      }
      break;
    }
    case 'rasenshuriken': {
      // NARUTO SIX PATHS: LAVA RASENSHURIKEN (Shuriken angin magma berputar kencang!)
      const sc = 1 + Math.sin(t * 0.6) * 0.08;
      if (!drawVfxCentered('rasenshuriken', p.x, p.y, 70 * sc, 70 * sc, { flip: dir, rot: t * 0.52 * dir })) {
        R('#ff6818', p.x - 18, p.y - 18, 36, 36);
      }
      break;
    }
    case 'gudoudama': {
      // NARUTO SIX PATHS: GUDOUDAMA ORB (Formasi bola kebenaran hitam-emas + ledakan Six Paths!)
      const pulse = 1 + Math.sin(t * 0.55) * 0.08;
      if (!drawVfxCentered('gudoudama', p.x, p.y, 74 * pulse, 64 * pulse, { flip: dir })) {
        R('#ffd838', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'baryon_rush': {
      // NARUTO BARYON: BARYON TAIL BLITZ (Sabetan ekor plasma nuklir merah-oranye melesat!)
      const pulse = 1 + Math.sin(t * 0.7) * 0.08;
      if (!drawVfxCentered('baryon_rush', p.x, p.y, 78 * pulse, 58 * pulse, { flip: dir })) {
        R('#ff3418', p.x - 18, p.y - 12, 36, 24);
      }
      break;
    }
    case 'baryon_rasengan': {
      // NARUTO BARYON: BARYON RASENGAN (Bola spiral plasma merah membara berputar!)
      const sc = 1 + Math.sin(t * 0.75) * 0.09;
      if (!drawVfxCentered('baryon_rasengan', p.x, p.y, 68 * sc, 54 * sc, { flip: dir, rot: t * 0.35 * dir })) {
        R('#ff5218', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'chidori': {
      // SASUKE MUSAFIR: CHIDORI NAGASHI (Tombak petir biru-putih menyambar kilat!)
      const pulse = 1 + Math.sin(t * 0.9) * 0.10;
      if (!drawVfxCentered('chidori', p.x, p.y, 82 * pulse, 40 * pulse, { flip: dir })) {
        R('#48e4ff', p.x - 20, p.y - 8, 40, 16);
      }
      break;
    }
    case 'amaterasu_s': {
      // SASUKE MUSAFIR: KAGUTSUCHI FLAME (Sabitan api hitam berbingkai ungu mematikan!)
      const sc = 1 + Math.sin(t * 0.6) * 0.08;
      if (!drawVfxCentered('amaterasu_s', p.x, p.y, 76 * sc, 50 * sc, { flip: dir })) {
        R('#a842ff', p.x - 18, p.y - 12, 36, 24);
      }
      break;
    }
    case 'amaterasu_i': {
      // ITACHI: AMATERASU (Gelombang api hitam abadi berpinggir merah darah!)
      const sc = 1 + Math.sin(t * 0.65) * 0.08;
      if (!drawVfxCentered('amaterasu_i', p.x, p.y, 78 * sc, 52 * sc, { flip: dir })) {
        R('#ff1828', p.x - 18, p.y - 12, 36, 24);
      }
      break;
    }
    case 'tsukuyomi': {
      // ITACHI: TSUKUYOMI CROW STORM (Bulan darah Mangekyo + kawanan gagak Sharingan!)
      const sc = 1 + Math.sin(t * 0.5) * 0.07;
      if (!drawVfxCentered('tsukuyomi', p.x, p.y, 72 * sc, 68 * sc, { flip: dir })) {
        R('#ff2848', p.x - 18, p.y - 18, 36, 36);
      }
      break;
    }
    case 'jur_mori': {
      // AMBA PSHT: SABETAN MORI PUTIH (Cambukan sabuk Mori putih-emas melesat tajam!)
      const sc = 1 + Math.sin(t * 0.65) * 0.08;
      if (!drawVfxCentered('jur_mori', p.x, p.y, 80 * sc, 58 * sc, { flip: dir })) {
        R('#fff2cc', p.x - 18, p.y - 10, 36, 20);
      }
      break;
    }
    case 'tenaga_dalam': {
      // AMBA PSHT: PUKULAN TENAGA DALAM (Gelombang ki Terate putih-emas berdenyut dahsyat!)
      const pulse = 1 + Math.sin(t * 0.72) * 0.10;
      if (!drawVfxCentered('tenaga_dalam', p.x, p.y, 74 * pulse, 72 * pulse, { flip: dir })) {
        R('#ffd238', p.x - 18, p.y - 18, 36, 36);
      }
      break;
    }
    case 'mawar_merah': {
      // AMBA BERJAS: LEMPARAN MAWAR MERAH (Pusaran mawar merah membara & kilau emas rizz!)
      const sc = 1 + Math.sin(t * 0.6) * 0.08;
      if (!drawVfxCentered('mawar_merah', p.x, p.y, 70 * sc, 68 * sc, { flip: dir, rot: t * 0.22 * dir })) {
        R('#ff1e42', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'dasi_kupu': {
      // AMBA BERJAS: PESONA JAS GENTLEMAN (Sabetan kilau emas & dasi kupu-kupu mempesona!)
      const pulse = 1 + Math.sin(t * 0.75) * 0.09;
      if (!drawVfxCentered('dasi_kupu', p.x, p.y, 82 * pulse, 50 * pulse, { flip: dir })) {
        R('#ffd858', p.x - 18, p.y - 10, 36, 20);
      }
      break;
    }
    case 'leviathan': {
      // KRATOS TUA: LEVIATHAN FROST AXE (Kapak Es Nordik berputar membekukan jalur!)
      const sc = 1 + Math.sin(t * 0.65) * 0.08;
      if (!drawVfxCentered('leviathan', p.x, p.y, 76 * sc, 60 * sc, { flip: dir, rot: t * 0.36 * dir })) {
        R('#48e8ff', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'spartan_old': {
      // KRATOS TUA: SPARTAN RAGE BURST (Tinju gelombang magma amarah Sparta!)
      const pulse = 1 + Math.sin(t * 0.72) * 0.10;
      if (!drawVfxCentered('spartan_old', p.x, p.y, 80 * pulse, 66 * pulse, { flip: dir })) {
        R('#ff6418', p.x - 18, p.y - 14, 36, 28);
      }
      break;
    }
    case 'blades_chaos': {
      // KRATOS MUDA: BLADES OF CHAOS (Sepasang pedang rantai api melesat membakar!)
      const sc = 1 + Math.sin(t * 0.7) * 0.08;
      if (!drawVfxCentered('blades_chaos', p.x, p.y, 82 * sc, 72 * sc, { flip: dir })) {
        R('#ff3818', p.x - 18, p.y - 14, 36, 28);
      }
      break;
    }
    case 'olympus_blade': {
      // KRATOS MUDA: BLADE OF OLYMPUS (Tebasan pedang dewa biru-emas raksasa!)
      const sc = 1 + Math.sin(t * 0.65) * 0.09;
      if (!drawVfxCentered('olympus_blade', p.x, p.y, 82 * sc, 76 * sc, { flip: dir })) {
        R('#38b8ff', p.x - 18, p.y - 16, 36, 32);
      }
      break;
    }
    case 'zero_slugger': {
      // ULTRAMAN ZERO: ZERO TWIN SLUGGER (Bumerang plasma kembar berputar super cepat!)
      const sc = 1 + Math.sin(t * 0.7) * 0.08;
      if (!drawVfxCentered('zero_slugger', p.x, p.y, 70 * sc, 60 * sc, { flip: dir, rot: t * 0.44 * dir })) {
        R('#78f0ff', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'wide_zero': {
      // ULTRAMAN ZERO: WIDE ZERO SHOT (Tembakan sinar laser plasma Ultra biru-emas!)
      const pulse = 1 + Math.sin(t * 0.8) * 0.09;
      if (!drawVfxCentered('wide_zero', p.x, p.y, 92 * pulse, 62 * pulse, { flip: dir })) {
        R('#38c8ff', p.x - 22, p.y - 10, 44, 20);
      }
      break;
    }
    case 'rusdi_cukur': {
      // MAS RUSDI: CUKUR RAPIH BARBERSHOP (Mesin cukur + lampu barbershop melesat berputar!)
      const sc = 1 + Math.sin(t * 0.72) * 0.08;
      if (!drawVfxCentered('rusdi_cukur', p.x, p.y, 76 * sc, 72 * sc, { flip: dir, rot: t * 0.30 * dir })) {
        R('#ffd438', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'rusdi_gelas': {
      // MAS RUSDI: GELAS SEGAR RUSDI (Gelombang cipratan gelas kolam menyegarkan!)
      const pulse = 1 + Math.sin(t * 0.75) * 0.09;
      if (!drawVfxCentered('rusdi_gelas', p.x, p.y, 78 * pulse, 76 * pulse, { flip: dir })) {
        R('#38c8ff', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'imut_kuncir': {
      // SI IMUT: SABETAN KUNCIR DUA (Pusaran energi pink & hijau neon Kuncir Dua!)
      const sc = 1 + Math.sin(t * 0.74) * 0.08;
      if (!drawVfxCentered('imut_kuncir', p.x, p.y, 76 * sc, 74 * sc, { flip: dir, rot: t * 0.28 * dir })) {
        R('#ff52b8', p.x - 16, p.y - 16, 32, 32);
      }
      break;
    }
    case 'imut_buku': {
      // SI IMUT: BUKU HITAM NGAWI (Gelombang kutukan buku hitam menembus!)
      const pulse = 1 + Math.sin(t * 0.78) * 0.09;
      if (!drawVfxCentered('imut_buku', p.x, p.y, 88 * pulse, 50 * pulse, { flip: dir })) {
        R('#7428ff', p.x - 20, p.y - 12, 40, 24);
      }
      break;
    }
    case 'nasir_flex': {
      // KING NASIR: SIGMA FLEX SLAM (Tinju emas berotot dengan kilat amber!)
      const pulse = 1 + Math.sin(t * 0.78) * 0.09;
      if (!drawVfxCentered('nasir_flex', p.x, p.y, 82 * pulse, 76 * pulse, { flip: dir })) {
        R('#ffd438', p.x - 18, p.y - 16, 36, 32);
      }
      break;
    }
    case 'nasir_rush': {
      // KING NASIR: DURAG PHONK RUSH (Tornado durag hitam-merah-emas berputar cepat!)
      const sc = 1 + Math.sin(t * 0.72) * 0.08;
      if (!drawVfxCentered('nasir_rush', p.x, p.y, 78 * sc, 78 * sc, { flip: dir, rot: t * 0.24 * dir })) {
        R('#ff2828', p.x - 18, p.y - 18, 36, 36);
      }
      break;
    }
    case 'gatot_beludru': {
      // MAS GATOT: JAS BELUDRU EMAS (Lambang jas ungu-emas & proyektil mawar putih!)
      const pulse = 1 + Math.sin(t * 0.72) * 0.08;
      if (!drawVfxCentered('gatot_beludru', p.x, p.y, 80 * pulse, 72 * pulse, { flip: dir })) {
        R('#b838ff', p.x - 18, p.y - 16, 36, 32);
      }
      break;
    }
    case 'gatot_kacamata': {
      // MAS GATOT: KILAU KACAMATA VIP (Kacamata hitam VIP menembakkan sinar berlian!)
      const pulse = 1 + Math.sin(t * 0.78) * 0.09;
      if (!drawVfxCentered('gatot_kacamata', p.x, p.y, 84 * pulse, 74 * pulse, { flip: dir })) {
        R('#ffe458', p.x - 18, p.y - 14, 36, 28);
      }
      break;
    }
    case 'summon':
      drawSummonEntity(p);
      break;
  }
  if (isEnvProj && (envAlpha < 0.99 || envSc < 0.99)) {
    G.restore();
  }
}

// Renderer 32-Bit KOF Pixel-Art AAA + Animasi Hidup 60 FPS (Strip-Mesh, Petir Prosedural, & Partikel Energi) untuk 24 SUMMON!
function drawSummonEntity(p) {
  const dir = sign(p.vx || p.face || 1), t = p.t;
  const k = p.summonKind || 'garuda';
  const life = p.life || 76;
  const intro = clamp(t / 14, 0, 1);
  const outro = clamp((life - t) / 14, 0, 1);
  const easeIntro = 1 - Math.pow(1 - intro, 3);
  const easeOutro = 1 - Math.pow(1 - outro, 2);
  const envA = easeIntro * easeOutro;
  const popSc = 0.72 + 0.28 * easeIntro;

  G.save();
  // Bayangan & cincin aura lantai dinamis di bawah summon
  const lift = Math.max(0, GROUND - p.y);
  const shW = ((k === 'erupsi' || k === 'gempa' || k === 'longsor' || k === 'tsunami' || k === 'badai') ? 66 : 50) * popSc;
  G.fillStyle = 'rgba(0,0,0,' + (Math.max(0.16, 0.48 - lift * 0.0025) * envA) + ')';
  G.beginPath(); G.ellipse(Math.round(p.x), GROUND + 2, shW, 8.5, 0, 0, Math.PI * 2); G.fill();

  G.globalAlpha = envA;
  G.translate(Math.round(p.x), Math.round(p.y));
  G.scale(dir * popSc, popSc);
  G.imageSmoothingEnabled = false;

  const drawGlow = (cx, cy, rx, ry, col) => {
    G.fillStyle = col;
    G.beginPath(); G.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); G.fill();
  };
  const drawShockArc = (cx, cy, rad, col) => {
    G.strokeStyle = col; G.lineWidth = 2.6;
    G.beginPath(); G.arc(cx, cy, rad + Math.sin(t * 0.5) * 4, -0.95, 0.95); G.stroke();
  };
  const isMobSum = typeof isMobileUI === 'function' && isMobileUI();
  // Animasi deformasi strip vertikal adaptif (10 strip di HP, 18 strip di PC -> mulus 60 FPS di semua perangkat!)
  const drawVStrips = (sp, dx, dy, dw, dh, n, fn) => {
    if (!sp || !sp.width) return;
    const cnt = isMobSum ? Math.max(8, Math.round(n * 0.56)) : n;
    const sw = sp.width / cnt, dwS = dw / cnt;
    for (let i = 0; i < cnt; i++) {
      const u = (i + 0.5) / cnt;
      const m = fn(u, i);
      const oy = m.oy || 0, ox = m.ox || 0, sy = m.sy || 1;
      const h = dh * sy;
      G.drawImage(sp, i * sw, 0, sw + 0.4, sp.height,
        dx + i * dwS + ox, dy + oy + (dh - h) * (m.anchor != null ? m.anchor : 0.5),
        dwS + 0.9, h);
    }
  };
  // Animasi deformasi strip horizontal adaptif (10 strip di HP, 18-20 strip di PC -> bebas lag!)
  const drawHStrips = (sp, dx, dy, dw, dh, n, fn) => {
    if (!sp || !sp.width) return;
    const cnt = isMobSum ? Math.max(8, Math.round(n * 0.56)) : n;
    const sh = sp.height / cnt, dhS = dh / cnt;
    for (let i = 0; i < cnt; i++) {
      const v = (i + 0.5) / cnt;
      const m = fn(v, i);
      const ox = m.ox || 0, oy = m.oy || 0, sx = m.sx || 1;
      const w = dw * sx;
      G.drawImage(sp, 0, i * sh, sp.width, sh + 0.4,
        dx + ox + (dw - w) * 0.5, dy + i * dhS + oy,
        w, dhS + 0.9);
    }
  };
  // Petir bercabang prosedural hidup 60 FPS (anti-gambar diam!)
  const drawBolt = (x0, y0, x1, y1, col, core, segs, jit, seed) => {
    const pts = [[x0, y0]];
    for (let i = 1; i < segs; i++) {
      const f = i / segs;
      const h = Math.sin((seed + i * 19.7 + Math.floor(t / 2) * 7.3) * 12.9898) * 43758.5453;
      const r = (h - Math.floor(h)) * 2 - 1;
      pts.push([x0 + (x1 - x0) * f + r * jit, y0 + (y1 - y0) * f + r * jit * 0.25]);
    }
    pts.push([x1, y1]);
    G.save(); G.lineCap = 'round'; G.lineJoin = 'round';
    G.strokeStyle = col; G.lineWidth = 5.2;
    G.beginPath(); G.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) G.lineTo(pts[i][0], pts[i][1]);
    G.stroke();
    G.strokeStyle = core || '#ffffff'; G.lineWidth = 2.0;
    G.beginPath(); G.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) G.lineTo(pts[i][0], pts[i][1]);
    G.stroke();
    G.restore();
  };
  // Pilar cahaya & kilat garis anime pembuka sinematik saat Summon meluncur masuk arena (bersih tanpa garis cincin bulat!)
  if (t < 18) {
    const gp = clamp(t / 18, 0, 1);
    const gateA = Math.sin(gp * Math.PI);
    G.save();
    G.globalCompositeOperation = 'lighter';
    G.globalAlpha = gateA * 0.62;
    G.fillStyle = p.col || '#ffe878';
    const colW = 34 * (1 - gp * 0.45);
    G.fillRect(-colW * 0.5, -210, colW, 214);
    G.fillStyle = '#ffffff';
    G.fillRect(-colW * 0.22, -210, colW * 0.44, 214);
    for (let s = 0; s < 5; s++) {
      const sx = -26 + s * 13;
      const sy = -10 - ((gp * 180 + s * 34) % 165);
      G.fillStyle = s % 2 ? '#ffffff' : (p.col || '#ffe878');
      G.fillRect(sx, sy, 2.4, 22);
    }
    G.restore();
  }

  if (k === 'garuda' || k === 'bimax') {
    // 1. AYU (GARUDA NUSANTARA) & 13. BIMA-X (GARUDA HELIOS) — Kepakan Sayap Strip 18-Segmen + Ekor Bulu Api!
    const isBx = k === 'bimax';
    const sp = isBx ? (VfxSprites.summon_bimax || VfxSprites.garuda) : VfxSprites.garuda;
    const dw = isBx ? 156 : 138, dh = isBx ? 132 : 110;
    const dx = -dw * 0.5, dy = -dh * 0.5;
    const flapPh = t * 0.44;
    drawGlow(0, 0, isBx ? 76 : 64, isBx ? 58 : 48, isBx ? 'rgba(255,96,24,0.34)' : 'rgba(255,180,40,0.28)');
    drawShockArc(32, -4, isBx ? 50 : 44, isBx ? 'rgba(255,232,96,0.9)' : 'rgba(255,232,120,0.82)');
    // Jejak bulu api beterbangan di belakang sayap
    for (let f = 0; f < 5; f++) {
      const fx = -52 - ((t * 4.5 + f * 21) % 62);
      const fy = -22 + f * 11 + Math.sin(t * 0.35 + f * 1.4) * 9;
      G.fillStyle = f % 2 ? '#ffe858' : '#ff4818';
      G.beginPath(); G.ellipse(fx, fy, 9, 2.6, -0.25, 0, Math.PI * 2); G.fill();
    }
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 18, dy + Math.sin(flapPh - 0.7) * 6, dw, dh); G.restore();
      // Sayap kiri/belakang (u < 0.55) mengepak lebar naik-turun, paruh/dada (u > 0.65) menukik tajam!
      drawVStrips(sp, dx, dy, dw, dh, 18, u => {
        const wingW = Math.max(0, 1 - u * 1.45);
        return {
          oy: Math.sin(flapPh - u * 1.6) * (20 * wingW + 3.5),
          sy: 1 + Math.sin(flapPh) * (0.18 * wingW)
        };
      });
    }
    // Kilau pedang Helios di bawah cakar untuk BIMA-X
    if (isBx) {
      G.save(); G.globalCompositeOperation = 'lighter';
      G.strokeStyle = 'rgba(255,244,158,0.85)'; G.lineWidth = 3.2;
      const sx = -26 + Math.sin(t * 0.5) * 6;
      G.beginPath(); G.moveTo(sx - 28, 34); G.lineTo(sx + 38, 12); G.stroke();
      G.restore();
    }
  } else if (k === 'naga' || k === 'komodo') {
    // 2. RAKA (NAGA BASUKI GERHANA) & 4. DIMAS (NAGA KOMODO ZAMRUD) — Gerak Meliuk S-Wave 18-Baris + Semburan Energi!
    const isNaga = k === 'naga';
    const sp = isNaga ? (VfxSprites.summon_naga || VfxSprites.naga) : (VfxSprites.summon_komodo || VfxSprites.naga);
    const dw = isNaga ? 106 : 136, dh = isNaga ? 124 : 114;
    const dx = -dw * 0.5, dy = -dh + 4;
    drawGlow(-4, -52, isNaga ? 56 : 62, 54, isNaga ? 'rgba(148,48,255,0.32)' : 'rgba(48,240,148,0.30)');
    // Aura gerhana / kabut zamrud berputar di belakang tubuh naga
    G.save(); G.strokeStyle = isNaga ? 'rgba(210,120,255,0.68)' : 'rgba(110,255,175,0.68)'; G.lineWidth = 2.4;
    for (let r = 0; r < 2; r++) {
      const a = t * 0.22 + r * Math.PI;
      G.beginPath(); G.ellipse(0, -54, 42 + r * 14, 16 + r * 6, Math.sin(a) * 0.25, a, a + 2.4); G.stroke();
    }
    G.restore();
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26;
      drawHStrips(sp, dx - 16, dy, dw, dh, 14, v => ({ ox: Math.sin(t * 0.34 - v * 5.2 - 0.6) * 8 }));
      G.restore();
      drawHStrips(sp, dx, dy, dw, dh, 18, v => ({
        ox: Math.sin(t * 0.38 - v * 5.4) * (7 + (1 - v) * 6.5),
        sx: 1 + Math.sin(t * 0.42 + v * 3.0) * 0.05
      }));
    }
    // Semburan petir gerhana / napas racun zamrud dari rahang naga
    const breathW = 36 + Math.sin(t * 0.65) * 14;
    G.save(); G.globalCompositeOperation = 'lighter';
    G.fillStyle = isNaga ? 'rgba(186,98,255,0.55)' : 'rgba(72,255,148,0.52)';
    G.beginPath();
    G.moveTo(22, -82); G.lineTo(22 + breathW, -96); G.lineTo(22 + breathW, -64); G.closePath();
    G.fill();
    if (isNaga && t % 4 < 2) drawBolt(24, -80, 24 + breathW + 18, -76, 'rgba(196,108,255,0.85)', '#fff', 5, 8, 31);
    G.restore();
  } else if (k === 'erupsi' || k === 'gempa' || k === 'longsor') {
    // 3. ERUPSI BROMO, 6. GEMPA TEKTONIK, 7. LONGSOR MERAPI — Bangkit dari Retakan Tanah + Asap/Batu Berputar!
    const sp = k === 'erupsi' ? VfxSprites.summon_erupsi : (k === 'gempa' ? VfxSprites.summon_gempa_sum : VfxSprites.summon_longsor);
    const dw = k === 'erupsi' ? 156 : 162, dh = k === 'longsor' ? 114 : 122;
    const dx = -dw * 0.5, dy = -dh + 4;
    const rise = clamp(t / 12, 0.12, 1);
    const jx = Math.sin(t * 1.35) * 2.4;
    // Retakan lantai bercahaya di bawah pilar
    G.save();
    G.strokeStyle = k === 'longsor' ? 'rgba(232,190,128,0.85)' : 'rgba(255,180,48,0.92)'; G.lineWidth = 2.6;
    G.beginPath(); G.ellipse(0, 2, 58 * rise, 9, 0, 0, Math.PI * 2); G.stroke();
    G.restore();
    drawGlow(0, -44 * rise, 74, 48, k === 'longsor' ? 'rgba(218,162,92,0.30)' : (k === 'gempa' ? 'rgba(255,196,42,0.32)' : 'rgba(255,88,24,0.32)'));
    // Kilat emas prosedural menyambar dari langit ke pilar gempa!
    if (k === 'gempa') {
      drawBolt(-4, -225, 0, -92 * rise, 'rgba(255,212,48,0.90)', '#ffffff', 8, 12, 71);
      if (t % 5 < 3) drawBolt(18, -210, 10, -76 * rise, 'rgba(255,148,32,0.75)', '#fff8c0', 7, 10, 93);
    }
    // Clip di garis tanah agar pilar magma/batu benar-benar MUNCUL NAIK dari dalam tanah!
    G.save();
    G.beginPath(); G.rect(-140, -240, 280, 246); G.clip();
    const riseOff = (1 - rise) * dh;
    if (sp && sp.width) {
      drawHStrips(sp, dx + jx, dy + riseOff, dw, dh, 16, v => {
        const topWave = (1 - v) * (k === 'erupsi' ? 5.5 : 3.2);
        return {
          ox: Math.sin(t * 0.55 - v * 6.0) * topWave,
          sx: 1 + Math.sin(t * 0.45 + v * 4.0) * 0.045 * (1 - v)
        };
      });
    }
    G.restore();
    // Batu / bara api beterbangan mengitari erupsi/longsor
    for (let b = 0; b < 5; b++) {
      const ph = ((t * 0.14 + b * 0.2) % 1);
      const bx = Math.sin(b * 2.1 + t * 0.12) * (36 + ph * 28);
      const by = -10 - ph * 86 + ph * ph * 48;
      G.fillStyle = k === 'longsor' ? (b % 2 ? '#8a6440' : '#d8b078') : (b % 2 ? '#ffe458' : '#ff4818');
      G.fillRect(bx - 3.5, by - 3.5, 7, 7);
    }
  } else if (k === 'krakatau') {
    // 5. ARGA — HUJAN METEOR KRAKATAU (Ekor Plasma Berkibar + Meteor Berputar + Shockwave Api!)
    const sp = VfxSprites.summon_krakatau;
    const dw = 160, dh = 112, dx = -80, dy = -56;
    drawGlow(10, -8, 72, 48, 'rgba(255,96,24,0.34)');
    drawShockArc(42, -4, 48, 'rgba(255,224,96,0.88)');
    // Lidah api berkibar di belakang meteor
    for (let f = 0; f < 4; f++) {
      const fx = -56 - ((t * 5.2 + f * 24) % 58);
      const fy = -26 + f * 16 + Math.sin(t * 0.6 + f) * 6;
      G.fillStyle = f % 2 ? '#ffaa28' : '#ff3814';
      G.beginPath(); G.ellipse(fx, fy, 12, 4, 0.28, 0, Math.PI * 2); G.fill();
    }
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 18, dy - 8, dw, dh); G.restore();
      drawVStrips(sp, dx, dy, dw, dh, 16, u => ({
        oy: Math.sin(t * 0.65 - u * 5.4) * (8.5 * (1 - u * 0.7)),
        sy: 1 + Math.sin(t * 0.55 + u * 3) * 0.06
      }));
    }
  } else if (k === 'badai') {
    // 8. PAK BOS — BADAI HALILINTAR NUSANTARA (Awan Bergolak + 3 Sambaran Petir Prosedural Hidup!)
    const sp = VfxSprites.summon_badai;
    const dw = 168, dh = 140, dx = -84, dy = -138;
    const flash = (t % 5 < 2);
    drawGlow(0, -68, 78, 68, flash ? 'rgba(110,224,255,0.40)' : 'rgba(255,232,88,0.28)');
    if (sp && sp.width) {
      // Bagian awan atas bergolak, petir bawah bergetar cepat
      drawHStrips(sp, dx, dy, dw, dh, 16, v => ({
        ox: v < 0.42 ? Math.sin(t * 0.28 + v * 5) * 4.5 : Math.sin(t * 1.6 + v * 12) * 3.2,
        sx: 1 + (v < 0.42 ? Math.sin(t * 0.25) * 0.05 : (flash ? 0.07 : -0.04))
      }));
    }
    // 3 Sambaran petir hidup bercabang dari awan ke lantai!
    drawBolt(-34, -92, -38 + Math.sin(t) * 6, 2, 'rgba(92,224,255,0.88)', '#ffffff', 7, 11, 11);
    drawBolt(2, -88, 0 + Math.cos(t) * 6, 4, 'rgba(255,224,64,0.92)', '#ffffff', 7, 12, 43);
    if (t % 3 !== 0) drawBolt(36, -90, 40, 2, 'rgba(92,224,255,0.85)', '#ffffff', 7, 10, 79);
    // Cincin listrik di tanah
    G.strokeStyle = flash ? '#ffffff' : '#68e4ff'; G.lineWidth = 2.4;
    G.beginPath(); G.ellipse(0, 2, 44 + (t % 6) * 5, 7, 0, 0, Math.PI * 2); G.stroke();
  } else if (k === 'beliung') {
    // 9. REZA — PUTING BELIUNG (Corong Tornado Berputar 3D 20-Lapis + Puing Mengorbit Z-Sorted!)
    const sp = VfxSprites.summon_beliung || VfxSprites.topan;
    const dw = 140, dh = 142, dx = -70, dy = -138;
    const tilt = Math.sin(t * 0.35) * 0.07;
    G.rotate(tilt);
    drawGlow(0, -68, 60, 70, 'rgba(98,224,255,0.28)');
    // Puing & cincin angin BELAKANG corong
    for (let r = 0; r < 4; r++) {
      const a = t * 0.42 + r * 1.57;
      if (Math.sin(a) < 0) {
        const rad = 22 + r * 10, ry = -20 - r * 30;
        G.fillStyle = r % 2 ? '#8cf4ff' : '#c882ff';
        G.fillRect(Math.cos(a) * rad - 3, ry - 2, 6, 4);
      }
    }
    if (sp && sp.width) {
      drawHStrips(sp, dx, dy, dw, dh, 20, v => ({
        ox: Math.sin(t * 0.72 + v * 7.8) * (4 + (1 - v) * 10),
        sx: 1 + Math.sin(t * 0.85 - v * 6.0) * 0.13
      }));
    }
    // Cincin pusaran kecepatan & puing DEPAN corong
    G.strokeStyle = 'rgba(190,250,255,0.78)'; G.lineWidth = 2.2;
    for (let r = 0; r < 3; r++) {
      const ry = -22 - r * 36 + Math.sin(t * 0.45 + r) * 5;
      const rx = 28 + r * 13 + Math.sin(t * 0.6 + r) * 4;
      G.beginPath(); G.ellipse(0, ry, rx, 6.5, 0, 0, Math.PI); G.stroke();
    }
    for (let r = 0; r < 4; r++) {
      const a = t * 0.42 + r * 1.57;
      if (Math.sin(a) >= 0) {
        const rad = 24 + r * 11, ry = -20 - r * 30;
        G.fillStyle = '#ffffff';
        G.fillRect(Math.cos(a) * rad - 3.5, ry - 2, 7, 4);
      }
    }
  } else if (k === 'vortex') {
    // 11. REBIRTH — GRAFIK VORTEX RABBIT-TANK (Kurva Rumus Fisika Merah-Biru Hidup + Pusaran Energi!)
    const sp = VfxSprites.summon_vortex || VfxSprites.drill;
    const dw = 160, dh = 132, dx = -80, dy = -124;
    drawGlow(0, -56, 74, 58, 'rgba(255,36,88,0.28)');
    // Grid & kurva sinus/parabola rumus fisika hidup bergerak di belakang!
    G.save(); G.globalCompositeOperation = 'lighter';
    G.strokeStyle = 'rgba(64,210,255,0.55)'; G.lineWidth = 1.6;
    G.beginPath(); G.moveTo(-78, -56); G.lineTo(78, -56); G.moveTo(0, -118); G.lineTo(0, 0); G.stroke();
    // Kurva Merah (Rabbit) & Biru (Tank) berdenyut 60 FPS
    for (let c = 0; c < 2; c++) {
      G.strokeStyle = c === 0 ? 'rgba(255,48,96,0.92)' : 'rgba(48,200,255,0.92)';
      G.lineWidth = 2.6;
      G.beginPath();
      for (let x = -74; x <= 74; x += 6) {
        const y = -56 + Math.sin((x * 0.08) - t * 0.45 + c * Math.PI) * 32;
        if (x === -74) G.moveTo(x, y); else G.lineTo(x, y);
      }
      G.stroke();
    }
    G.restore();
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 18, dy, dw, dh); G.restore();
      drawVStrips(sp, dx, dy, dw, dh, 16, u => ({
        oy: Math.sin(t * 0.55 - u * 5.0) * 5.5,
        sy: 1 + Math.sin(t * 0.6 + u * 4.0) * 0.07
      }));
    }
    drawShockArc(36, -54, 52, 'rgba(64,210,255,0.90)');
  } else if (k === 'cards') {
    // 12. DECADE — GERBANG 10 KARTU DIMENSI (Proyeksi 6 Kartu Hologram Melesat 3D + Petir Dimensi!)
    const sp = VfxSprites.summon_cards || VfxSprites.card_slash;
    const dw = 156, dh = 148, dx = -78, dy = -132;
    drawGlow(6, -58, 76, 60, 'rgba(255,40,148,0.32)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26; G.drawImage(sp, dx - 16, dy, dw, dh); G.restore();
      drawVStrips(sp, dx, dy, dw, dh, 16, u => ({
        oy: Math.sin(t * 0.52 - u * 4.5) * 4.5,
        sy: 1 + Math.sin(t * 0.58 - u * 5.0) * 0.08
      }));
    }
    // 6 Kartu Hologram Dimensi melesat berurutan maju dalam perspektif 3D!
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let c = 0; c < 6; c++) {
      const prog = ((t * 0.055 + c / 6) % 1);
      const cx = -58 + prog * 124;
      const cw = 10 + prog * 20, ch = 22 + prog * 44;
      G.globalAlpha = Math.sin(prog * Math.PI) * 0.85;
      G.strokeStyle = c % 2 ? '#ff42a8' : '#ffe468'; G.lineWidth = 2.2;
      G.fillStyle = 'rgba(255,40,148,0.22)';
      G.fillRect(cx - cw * 0.5, -58 - ch * 0.5, cw, ch);
      G.strokeRect(cx - cw * 0.5, -58 - ch * 0.5, cw, ch);
    }
    // Petir hijau-magenta hidup menyambar dari gerbang kartu!
    if (t % 3 < 2) {
      drawBolt(28, -58, 86, -98, 'rgba(80,255,150,0.9)', '#ffffff', 5, 9, 17);
      drawBolt(28, -58, 86, -18, 'rgba(255,64,168,0.9)', '#ffffff', 5, 9, 53);
    }
    G.restore();
  } else if (k === 'torga') {
    // 14. TORGA — ATLAS COMBINE: ROARING THUNDER (Kepala Harimau Atlas Mengaum + Meriam Laser Petir Hidup!)
    const sp = VfxSprites.summon_torga || VfxSprites.torga_strike;
    const dw = 186, dh = 114, dx = -88, dy = -112;
    const roarRec = Math.sin(t * 0.72) * 3.5;
    drawGlow(14, -54, 84, 54, 'rgba(255,212,40,0.36)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 16, dy, dw, dh); G.restore();
      // Kepala harimau (u < 0.45) menggetar gagah, pancaran laser mulut (u >= 0.45) berdenyut & bergelombang!
      drawVStrips(sp, dx + roarRec, dy, dw, dh, 18, u => {
        const isBeam = u >= 0.44;
        return {
          oy: isBeam ? Math.sin(t * 0.9 - u * 8.0) * 5.0 : Math.sin(t * 0.6) * 2.0,
          sy: isBeam ? (1 + Math.sin(t * 0.95 - u * 6.0) * 0.22) : (1 + Math.sin(t * 0.5) * 0.04)
        };
      });
    }
    // Meriam Petir Emas Berlapis + Helix Listrik Hidup keluar dari mulut Atlas!
    G.save(); G.globalCompositeOperation = 'lighter';
    const bLen = 88 + Math.sin(t * 0.8) * 16;
    const bH = 14 + Math.sin(t * 1.1) * 5;
    G.fillStyle = 'rgba(255,212,40,0.52)';
    G.fillRect(-4, -56 - bH, bLen, bH * 2);
    G.fillStyle = 'rgba(255,255,220,0.88)';
    G.fillRect(-2, -56 - bH * 0.42, bLen, bH * 0.84);
    drawBolt(-4, -56, bLen + 14, -56, 'rgba(255,228,64,0.95)', '#ffffff', 7, 11, 29);
    // Cincin shockwave merambat sepanjang meriam petir!
    for (let r = 0; r < 3; r++) {
      const rx = 6 + ((t * 6.5 + r * 32) % 92);
      G.strokeStyle = 'rgba(255,248,160,0.85)'; G.lineWidth = 2.2;
      G.beginPath(); G.ellipse(rx, -56, 5, 16 + Math.sin(t * 0.5 + r) * 4, 0, 0, Math.PI * 2); G.stroke();
    }
    G.restore();
  } else if (k === 'kurama6') {
    // 15. NARUTO SIX PATHS — KURAMA AVATAR SIX PATHS (Ekor Emas Berkibar + Bijuu Dama Berdenyut + Cincin Rikudou!)
    const sp = VfxSprites.summon_kurama6 || VfxSprites.rasenshuriken;
    const dw = 186, dh = 132, dx = -92, dy = -128;
    const roar = Math.sin(t * 0.55) * 3.0;
    drawGlow(10, -62, 86, 62, 'rgba(255,200,36,0.34)');
    // Cincin chakra Six Paths & Gudoudama mengorbit di belakang Kurama
    G.save();
    for (let o = 0; o < 5; o++) {
      const a = t * 0.14 + o * (Math.PI * 2 / 5);
      const ox = -18 + Math.cos(a) * 58, oy = -70 + Math.sin(a) * 38;
      G.fillStyle = '#0e0c14'; G.strokeStyle = '#ffe868'; G.lineWidth = 2.0;
      G.beginPath(); G.arc(ox, oy, 5.5, 0, Math.PI * 2); G.fill(); G.stroke();
    }
    G.restore();
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26; G.drawImage(sp, dx - 16, dy, dw, dh); G.restore();
      // Ekor kiri berkibar hebat, kepala kanan mengaum + Bijuu Dama berdenyut!
      drawVStrips(sp, dx + roar, dy, dw, dh, 18, u => {
        const tailW = Math.max(0, 1 - u * 1.8);
        return {
          oy: Math.sin(t * 0.52 - u * 4.8) * (12 * tailW + 2.5),
          sy: u > 0.72 ? (1 + Math.sin(t * 0.85) * 0.14) : (1 + Math.sin(t * 0.45) * 0.05)
        };
      });
    }
    // Bola Bijuu Dama & sinar chakra emas menyembur di depan rahang!
    G.save(); G.globalCompositeOperation = 'lighter';
    const orbR = 16 + Math.sin(t * 0.9) * 5;
    G.fillStyle = 'rgba(255,220,72,0.55)'; G.beginPath(); G.arc(76, -68, orbR + 8, 0, Math.PI * 2); G.fill();
    G.fillStyle = 'rgba(255,255,230,0.92)'; G.beginPath(); G.arc(76, -68, orbR * 0.58, 0, Math.PI * 2); G.fill();
    drawShockArc(76, -68, orbR + 14, 'rgba(255,232,120,0.88)');
    G.restore();
  } else if (k === 'baryon') {
    // 16. NARUTO BARYON — KURAMA BARYON NOVA (9 Ekor Plasma Nuklir Merah Menyala + Gelombang Kejut!)
    const sp = VfxSprites.summon_baryon || VfxSprites.baryon_rasengan;
    const dw = 190, dh = 128, dx = -94, dy = -124;
    drawGlow(0, -60, 88, 60, 'rgba(255,32,18,0.38)');
    // Lidah plasma nuklir merah memanjang di belakang 9 ekor
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let f = 0; f < 6; f++) {
      const fx = -56 - ((t * 6.0 + f * 18) % 68);
      const fy = -98 + f * 17 + Math.sin(t * 0.65 + f * 1.3) * 8;
      G.fillStyle = f % 2 ? 'rgba(255,68,20,0.85)' : 'rgba(255,212,68,0.75)';
      G.beginPath(); G.ellipse(fx, fy, 15, 3.8, -0.18, 0, Math.PI * 2); G.fill();
    }
    G.restore();
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.30; G.drawImage(sp, dx - 20, dy, dw, dh); G.restore();
      drawVStrips(sp, dx, dy, dw, dh, 18, u => {
        const tailW = Math.max(0, 1 - u * 1.55);
        return {
          oy: Math.sin(t * 0.68 - u * 5.6) * (15 * tailW + 3.0),
          sy: 1 + Math.sin(t * 0.65 + u * 3.0) * (0.12 * tailW + 0.04)
        };
      });
    }
    // Gelombang kejut nuklir Baryon berdenyut di depan taring Kurama!
    G.save(); G.globalCompositeOperation = 'lighter';
    drawShockArc(56, -54, 46 + Math.sin(t * 0.8) * 6, 'rgba(255,110,48,0.92)');
    drawBolt(38, -54, 98, -54, 'rgba(255,64,28,0.90)', '#fff4a8', 6, 10, 61);
    G.restore();
  } else if (k === 'susanoo_s') {
    // 17. SASUKE MUSAFIR — PERFECT SUSANOO: INDRA'S ARROW (Sayap Ungu Mengepak + Panah Petir Indra Hidup!)
    const sp = VfxSprites.summon_susanoo_s || VfxSprites.chidori;
    const dw = 186, dh = 152, dx = -92, dy = -146;
    const rise = clamp(t / 10, 0.2, 1);
    drawGlow(12, -74, 86, 68, 'rgba(152,64,255,0.36)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26; G.drawImage(sp, dx - 16, dy + (1 - rise) * 32, dw, dh); G.restore();
      // Sayap kiri mengepak anggun, busur & panah kanan bergetar bermuatan petir!
      drawVStrips(sp, dx, dy + (1 - rise) * 32, dw, dh, 18, u => {
        const wingW = Math.max(0, 1 - u * 2.1);
        return {
          oy: wingW > 0 ? Math.sin(t * 0.44 - u * 3.0) * (16 * wingW) : Math.sin(t * 0.85) * 2.2,
          sy: 1 + (wingW > 0 ? Math.sin(t * 0.44) * 0.12 * wingW : 0.03)
        };
      });
    }
    // Panah Petir Indra berlapis & sambaran petir ungu-putih melesat dari busur!
    G.save(); G.globalCompositeOperation = 'lighter';
    const aLen = 92 + Math.sin(t * 0.9) * 18;
    drawBolt(10, -76, 10 + aLen, -76, 'rgba(168,72,255,0.95)', '#ffffff', 7, 11, 83);
    drawBolt(28, -118, 28, -32, 'rgba(104,228,255,0.75)', '#ffffff', 6, 8, 41);
    for (let r = 0; r < 3; r++) {
      const rx = 24 + ((t * 7.0 + r * 28) % 86);
      G.strokeStyle = 'rgba(218,160,255,0.9)'; G.lineWidth = 2.0;
      G.beginPath(); G.ellipse(rx, -76, 4.5, 15, 0, 0, Math.PI * 2); G.stroke();
    }
    G.restore();
  } else if (k === 'susanoo_i') {
    // 18. ITACHI UCHIHA — SUSANOO: TOTSUKA & YATA (Api Susanoo Merah Membara + Tusukan Pedang Totsuka + Gagak!)
    const sp = VfxSprites.summon_susanoo_i || VfxSprites.amaterasu_i;
    const dw = 180, dh = 154, dx = -90, dy = -148;
    const rise = clamp(t / 10, 0.2, 1);
    const thrust = Math.sin(t * 0.48) * 6;
    drawGlow(10, -72, 86, 68, 'rgba(255,44,24,0.38)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 16, dy + (1 - rise) * 34, dw, dh); G.restore();
      drawHStrips(sp, dx + thrust, dy + (1 - rise) * 34, dw, dh, 18, v => ({
        ox: Math.sin(t * 0.48 - v * 5.0) * (5.5 * (1 - v) + 1.5),
        sx: 1 + Math.sin(t * 0.52 + v * 3.5) * 0.045
      }));
    }
    // Aura Pedang Totsuka menyala & perisai cermin Yata + gagak Sharingan berterbangan!
    G.save(); G.globalCompositeOperation = 'lighter';
    G.strokeStyle = 'rgba(255,212,72,0.92)'; G.lineWidth = 4.2;
    G.beginPath(); G.moveTo(-18 + thrust, -46); G.lineTo(96 + thrust, -46); G.stroke();
    drawShockArc(74 + thrust, -64, 44 + Math.sin(t * 0.7) * 5, 'rgba(255,96,36,0.90)');
    G.restore();
    for (let c = 0; c < 4; c++) {
      const cx = -56 + ((t * 5.0 + c * 38) % 156);
      const cy = -118 + c * 22 + Math.sin(t * 0.4 + c * 2) * 10;
      G.fillStyle = '#0e060c';
      G.beginPath(); G.moveTo(cx - 7, cy - 3); G.lineTo(cx, cy + 2); G.lineTo(cx + 7, cy - 3); G.lineTo(cx, cy - 1); G.closePath(); G.fill();
      G.fillStyle = '#ff2030'; G.fillRect(cx + 1, cy - 2, 2, 2);
    }
  } else if (k === 'psht') {
    // 19. MAS AMBA MODE PSHT — AURA PENDEKAR TERATE (Roh Harimau Putih-Emas + Teratai Mekar + Pita Mori Hidup!)
    const sp = VfxSprites.summon_psht || VfxSprites.tenaga_dalam;
    const dw = 174, dh = 152, dx = -87, dy = -146;
    const rise = clamp(t / 10, 0.22, 1);
    const roar = Math.sin(t * 0.52) * 5;
    drawGlow(4, -70, 86, 66, 'rgba(255,224,118,0.36)');
    // Cincin Tenaga Dalam emas-putih berdenyut dari lantai
    G.save();
    for (let r = 0; r < 2; r++) {
      const rp = ((t * 0.09 + r * 0.5) % 1);
      G.globalAlpha = (1 - rp) * 0.78;
      G.strokeStyle = r === 0 ? '#ffd848' : '#ffffff'; G.lineWidth = 2.6;
      G.beginPath(); G.ellipse(0, -6, 30 + rp * 64, 7 + rp * 11, 0, 0, Math.PI * 2); G.stroke();
    }
    G.restore();
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 16, dy + (1 - rise) * 32, dw, dh); G.restore();
      drawVStrips(sp, dx + roar * 0.5, dy + (1 - rise) * 32, dw, dh, 18, u => {
        const edge = Math.abs(u - 0.5) * 2;
        return {
          oy: Math.sin(t * 0.44 - u * 4.2) * (5.0 + edge * 5.5),
          sy: 1 + Math.sin(t * 0.48 + u * 3.0) * 0.065
        };
      });
    }
    // Pita kain Mori putih bercahaya berkibar melingkari harimau + gelombang kejut depan!
    G.save(); G.globalCompositeOperation = 'lighter';
    G.strokeStyle = 'rgba(255,250,224,0.88)'; G.lineWidth = 3.2;
    for (let m = 0; m < 2; m++) {
      const my = -48 - m * 36;
      G.beginPath();
      for (let s = 0; s <= 12; s++) {
        const sx = -76 + s * 14;
        const sy = my + Math.sin(t * 0.42 + s * 0.7 + m * 2.2) * 11;
        s ? G.lineTo(sx, sy) : G.moveTo(sx, sy);
      }
      G.stroke();
    }
    drawShockArc(62 + roar, -68, 46 + Math.sin(t * 0.65) * 5, 'rgba(255,228,112,0.92)');
    G.restore();
  } else if (k === 'mawar') {
    // 20. MAS AMBA BERJAS — BADAI MAWAR SANG GENTLEMAN (Sorot Cahaya Emas + Buket Mawar Membara + Hujan Kelopak!)
    const sp = VfxSprites.summon_mawar || VfxSprites.mawar_merah;
    const dw = 158, dh = 162, dx = -79, dy = -156;
    const rise = clamp(t / 10, 0.20, 1);
    const sway = Math.sin(t * 0.36) * 5;
    // Pilar sorot lampu panggung emas gentleman dari langit
    G.save(); G.globalCompositeOperation = 'lighter';
    G.fillStyle = 'rgba(255,216,96,0.20)';
    G.beginPath(); G.moveTo(-26, -240); G.lineTo(26, -240); G.lineTo(74, 4); G.lineTo(-74, 4); G.closePath(); G.fill();
    G.restore();
    drawGlow(0, -78, 82, 68, 'rgba(255,34,76,0.34)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26; G.drawImage(sp, dx - 14, dy + (1 - rise) * 34, dw, dh); G.restore();
      drawHStrips(sp, dx + sway, dy + (1 - rise) * 34, dw, dh, 18, v => ({
        ox: Math.sin(t * 0.42 - v * 5.2) * (6.2 * (1 - v) + 2.0),
        sx: 1 + Math.sin(t * 0.46 + v * 3.4) * 0.055
      }));
    }
    // Hujan kelopak mawar merah & kilauan bintang rizz emas berputar!
    for (let rp = 0; rp < 7; rp++) {
      const a = t * 0.24 + rp * (Math.PI * 2 / 7);
      const px = Math.cos(a) * (46 + (rp % 3) * 14);
      const py = -22 - ((t * 2.2 + rp * 24) % 126);
      G.fillStyle = rp % 3 === 0 ? '#ffe468' : (rp % 2 ? '#ff1e46' : '#ff6888');
      G.beginPath(); G.ellipse(px, py, 5.2, 2.8, a * 1.4, 0, Math.PI * 2); G.fill();
    }
    G.save(); G.globalCompositeOperation = 'lighter';
    drawShockArc(56, -74, 44 + Math.sin(t * 0.6) * 5, 'rgba(255,88,128,0.88)');
    G.restore();
  } else if (k === 'jormungandr') {
    // 21. KRATOS TUA — JORMUNGANDR: WORLD SERPENT (Ular Dunia Nordik Meliuk + Semburan Badai Es & Rune!)
    const sp = VfxSprites.summon_jormungandr || VfxSprites.leviathan;
    const dw = 176, dh = 152, dx = -88, dy = -146;
    const rise = clamp(t / 11, 0.18, 1);
    drawGlow(4, -74, 88, 68, 'rgba(56,216,255,0.36)');
    // Kabut es Nordik berputar di dasar
    G.save();
    G.strokeStyle = 'rgba(136,242,255,0.82)'; G.lineWidth = 2.6;
    G.beginPath(); G.ellipse(0, -4, 62 * rise + Math.sin(t * 0.4) * 5, 10, 0, 0, Math.PI * 2); G.stroke();
    G.restore();
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26; G.drawImage(sp, dx - 16, dy + (1 - rise) * 34, dw, dh); G.restore();
      drawHStrips(sp, dx, dy + (1 - rise) * 34, dw, dh, 18, v => ({
        ox: Math.sin(t * 0.42 - v * 5.2) * (7.0 * (1 - v) + 2.5),
        sx: 1 + Math.sin(t * 0.46 + v * 3.2) * 0.05
      }));
    }
    // Semburan nafas badai salju dari rahang Jormungandr + kilau kristal es!
    G.save(); G.globalCompositeOperation = 'lighter';
    const bLen = 68 + Math.sin(t * 0.7) * 14;
    G.fillStyle = 'rgba(128,244,255,0.46)';
    G.beginPath(); G.moveTo(42, -92); G.lineTo(42 + bLen, -118); G.lineTo(42 + bLen, -58); G.closePath(); G.fill();
    drawShockArc(62, -88, 42 + Math.sin(t * 0.65) * 5, 'rgba(176,248,255,0.92)');
    G.restore();
  } else if (k === 'spartan_army') {
    // 22. KRATOS MUDA — ARMY OF SPARTA PHALANX (Barisan Roh Sparta Membara + Hujan Tombak Api!)
    const sp = VfxSprites.summon_spartan_army || VfxSprites.blades_chaos;
    const dw = 184, dh = 148, dx = -92, dy = -142;
    const march = Math.abs(Math.sin(t * 0.55)) * 6;
    drawGlow(4, -68, 90, 62, 'rgba(255,88,24,0.38)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 18, dy + 2, dw, dh); G.restore();
      drawVStrips(sp, dx, dy - march * 0.5, dw, dh, 18, u => ({
        oy: Math.sin(t * 0.52 - u * 4.6) * 5.2,
        sy: 1 + Math.sin(t * 0.48 + u * 3.0) * 0.055,
        anchor: 1.0
      }));
    }
    // Hujan tombak api Sparta meluncur diagonal ke depan + gelombang bara!
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let s = 0; s < 5; s++) {
      const ph = ((t * 0.14 + s * 0.2) % 1);
      const sx = -40 + s * 22 + ph * 86;
      const sy = -152 + ph * 116;
      G.strokeStyle = s % 2 ? '#ffe458' : '#ff5818'; G.lineWidth = 3.0;
      G.beginPath(); G.moveTo(sx - 18, sy - 12); G.lineTo(sx + 10, sy + 7); G.stroke();
    }
    drawShockArc(64, -68, 46 + Math.sin(t * 0.7) * 5, 'rgba(255,180,58,0.90)');
    G.restore();
  } else if (k === 'aegis_zero') {
    // 23. ULTRAMAN ZERO — ULTIMATE AEGIS: FINAL ZERO (Sayap Aegis Mengepak + Panah Plasma Lintas Dimensi!)
    const sp = VfxSprites.summon_aegis_zero || VfxSprites.wide_zero;
    const dw = 172, dh = 152, dx = -86, dy = -148;
    const rise = clamp(t / 9, 0.25, 1);
    drawGlow(8, -76, 86, 68, 'rgba(56,204,255,0.40)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 16, dy + (1 - rise) * 24, dw, dh); G.restore();
      drawVStrips(sp, dx, dy + (1 - rise) * 24, dw, dh, 18, u => {
        const wingW = Math.max(0, 1 - u * 1.4);
        return {
          oy: Math.sin(t * 0.46 - u * 2.8) * (14 * wingW + 2.5),
          sy: 1 + Math.sin(t * 0.46) * (0.12 * wingW)
        };
      });
    }
    // Sinar Panah Final Zero menembus dengan cincin dimensi + petir plasma cyan-putih!
    G.save(); G.globalCompositeOperation = 'lighter';
    const bLen = 104 + Math.sin(t * 0.85) * 18;
    drawBolt(12, -74, 12 + bLen, -74, 'rgba(56,212,255,0.96)', '#ffffff', 7, 9, 57);
    for (let r = 0; r < 3; r++) {
      const rx = 20 + ((t * 7.5 + r * 30) % 92);
      G.strokeStyle = r % 2 ? 'rgba(136,248,255,0.92)' : 'rgba(255,232,120,0.85)'; G.lineWidth = 2.2;
      G.beginPath(); G.ellipse(rx, -74, 5, 18, 0, 0, Math.PI * 2); G.stroke();
    }
    G.restore();
  } else if (k === 'rusdi_barber') {
    // 24. MAS RUSDI — KURSI BARBERSHOP NGAWI (Kursi Cukur VIP + Lampu Tiang Merah-Biru Berputar + Gunting!)
    const sp = VfxSprites.summon_rusdi_barber || VfxSprites.rusdi_cukur;
    const dw = 166, dh = 156, dx = -83, dy = -152;
    const bounce = Math.abs(Math.sin(t * 0.44)) * 6;
    drawGlow(0, -76, 86, 70, 'rgba(255,212,56,0.34)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 16, dy - bounce * 0.4, dw, dh); G.restore();
      drawHStrips(sp, dx, dy - bounce, dw, dh, 18, v => ({
        ox: Math.sin(t * 0.46 - v * 4.2) * 3.8,
        sx: 1 + Math.sin(t * 0.42 + v * 3.0) * 0.045
      }));
    }
    // Lampu neon barber merah-putih-biru berkilau + kilatan gunting cukur!
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      const a = t * 0.28 + i * (Math.PI / 3);
      const gx = Math.cos(a) * 56, gy = -78 + Math.sin(a) * 38;
      G.fillStyle = i % 3 === 0 ? '#ff3448' : (i % 3 === 1 ? '#38a8ff' : '#ffd858');
      G.fillRect(gx - 3, gy - 3, 6, 6);
    }
    drawShockArc(56, -74, 44 + Math.sin(t * 0.65) * 5, 'rgba(255,218,88,0.92)');
    G.restore();
  } else if (k === 'si_imut') {
    // 25. SI IMUT — BUKU HITAM KERAMAT (Buku Hitam Terbuka Melayang + Rune Pink-Hijau + Kilau Mempesona!)
    const sp = VfxSprites.summon_si_imut || VfxSprites.imut_buku;
    const dw = 164, dh = 156, dx = -82, dy = -152;
    const hover = Math.sin(t * 0.38) * 6;
    drawGlow(0, -78, 86, 68, 'rgba(255,72,168,0.34)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 14, dy + hover * 0.5, dw, dh); G.restore();
      drawVStrips(sp, dx, dy + hover, dw, dh, 18, u => ({
        oy: Math.sin(t * 0.42 - u * 4.8) * 5.2,
        sy: 1 + Math.sin(t * 0.44 + u * 2.8) * 0.045
      }));
    }
    // Rune tinta hitam & kilauan bintang pink-hijau menyapu arena!
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      const a = t * 0.30 + i * (Math.PI / 3);
      const bx = Math.cos(a) * 58, by = -80 + Math.sin(a * 1.3) * 36;
      G.fillStyle = i % 2 ? '#ff58c0' : '#38e878';
      G.beginPath(); G.arc(bx, by, 3.6, 0, Math.PI * 2); G.fill();
    }
    drawShockArc(58, -76, 44 + Math.sin(t * 0.65) * 5, 'rgba(255,96,192,0.90)');
    G.restore();
  } else if (k === 'nasir_throne') {
    // 26. KING NASIR — TAHTA KING NGAWI (Tahta Emas & Barbel Raksasa + Gelombang Phonk!)
    const sp = VfxSprites.summon_nasir_throne || VfxSprites.nasir_flex;
    const dw = 170, dh = 160, dx = -85, dy = -156;
    const slam = Math.abs(Math.sin(t * 0.45)) * 5;
    drawGlow(0, -76, 90, 72, 'rgba(255,180,32,0.38)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 16, dy - slam * 0.4, dw, dh); G.restore();
      drawHStrips(sp, dx, dy - slam, dw, dh, 18, v => ({
        ox: Math.sin(t * 0.46 - v * 4.0) * 3.5,
        sx: 1 + Math.sin(t * 0.44 + v * 3.2) * 0.045
      }));
    }
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) {
      const a = t * 0.30 + i * (Math.PI / 3);
      const gx = Math.cos(a) * 58, gy = -78 + Math.sin(a) * 38;
      G.fillStyle = i % 2 ? '#ffd438' : '#ff2828';
      G.fillRect(gx - 3, gy - 3, 6, 6);
    }
    drawShockArc(60, -74, 46 + Math.sin(t * 0.7) * 5, 'rgba(255,212,56,0.92)');
    G.restore();
  } else if (k === 'gatot_stage') {
    // 27. MAS GATOT — PANGGUNG GLAMOUR NGAWI (Cermin Panggung VIP Ungu-Emas + Mawar Putih & Blitz!)
    const sp = VfxSprites.summon_gatot_stage || VfxSprites.gatot_beludru;
    const dw = 164, dh = 162, dx = -82, dy = -158;
    const sway = Math.sin(t * 0.36) * 5;
    drawGlow(0, -80, 88, 70, 'rgba(184,56,255,0.36)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.28; G.drawImage(sp, dx - 14, dy + 2, dw, dh); G.restore();
      drawVStrips(sp, dx + sway, dy, dw, dh, 18, u => ({
        oy: Math.sin(t * 0.40 - u * 4.4) * 4.5,
        sy: 1 + Math.sin(t * 0.42 + u * 2.8) * 0.045
      }));
    }
    G.save(); G.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const a = t * 0.25 + i * (Math.PI * 2 / 7);
      const px = Math.cos(a) * 56, py = -30 - ((t * 2.4 + i * 22) % 116);
      G.fillStyle = i % 2 ? '#ffe458' : '#ffffff';
      G.fillRect(px - 2.5, py - 2.5, 5, 5);
    }
    drawShockArc(58, -78, 44 + Math.sin(t * 0.65) * 5, 'rgba(216,120,255,0.92)');
    G.restore();
  } else {
    // 10. FAJAR — OMBAK TSUNAMI SAMUDRA (Puncak Ombak Menggulung 18-Segmen + Buih Semprotan Air!)
    const sp = VfxSprites.summon_tsunami;
    const dw = 172, dh = 124, dx = -86, dy = -120;
    drawGlow(4, -52, 76, 54, 'rgba(48,208,255,0.32)');
    drawShockArc(42, -48, 52, 'rgba(216,252,255,0.85)');
    if (sp && sp.width) {
      G.save(); G.globalAlpha = 0.26; G.drawImage(sp, dx - 16, dy + 2, dw, dh); G.restore();
      drawVStrips(sp, dx, dy, dw, dh, 18, u => ({
        oy: Math.sin(t * 0.36 - u * 4.4) * 6.5,
        sy: 1 + Math.sin(t * 0.40 - u * 3.2) * 0.075,
        anchor: 1.0
      }));
    }
    // Buih & semprotan ombak menyapu lantai + puncak ombak
    for (let s = 0; s < 6; s++) {
      const sx = -42 + ((t * 5.2 + s * 22) % 128);
      const sy = -6 - Math.abs(Math.sin(t * 0.3 + s)) * 16;
      G.fillStyle = s % 2 ? 'rgba(232,252,255,0.9)' : 'rgba(88,220,255,0.75)';
      G.beginPath(); G.arc(sx, sy, 4 + (s % 3) * 1.8, 0, Math.PI * 2); G.fill();
    }
  }
  G.restore();
}

// ---------- update fighter (Interaktif: Kombo, Dash, Charge Ki, Super Bola Caos, Taunt, Suara) ----------
function startAtk(f, name) {
  f.state = name; f.st = 0; f.hitDone = false; f.nextAtk = null;
  if (name === 'punch3' || name === 'kick2' || name === 'uppercut') addGhost(f);
  const a = ATK[name];
  if (a && a.heavy) voiceLine(f.id, 'heavy');
  else if (Math.random() < 0.45) voiceLine(f.id, 'atk');
}
function startDash(f, dir) {
  f.state = 'dash'; f.st = 0; f.dashDir = dir; f.dashCool = 22; f.vx = dir * 5.2 * f.spd;
  sfx('dash'); smoke(f.x, GROUND, '#e6dcc8', 4); addGhost(f);
}
const TOKU_AUDIO_IDS = { rebirth: 1, decade: 1, bimax: 1, torga: 1, naruto6: 1, baryon: 1, sasuke: 1, itachi: 1, amba_psht: 1, amba_jas: 1, kratos_old: 1, kratos_yng: 1, uzero: 1, mas_rusdi: 1, si_imut: 1, king_nasir: 1, mas_gatot: 1 };
function trySuper(f) {
  if (f.en < 100) return false;
  f.en -= 100; f.state = 'super'; f.st = 0; f.hitDone = false; f.vx = 0; f.nextAtk = null;
  superFreeze = 0; superActor = f;
  const sName = (f.ch && f.ch.superName) || 'BOLA CAOS';
  const sCols = (f.ch && f.ch.superCols) || ['#ff3888', '#ffd848', '#a838ff'];
  superBanner = '★ ' + (sName.length > 24 ? sName.slice(0, 23) + '…' : sName);
  superBannerT = 92;
  triggerCutIn(f, 'super', sName, SUPER_QUOTES[f.id] || sName, sCols, 44, 30);
  if (typeof stopSkillAudio === 'function') stopSkillAudio(f.id);
  sfx('superFreeze'); voiceLine(f.id, 'super');
  if (window.onFightEvent) window.onFightEvent('power', f);
  return true;
}
function startTaunt(f) {
  f.state = 'taunt'; f.st = 0; f.vx = 0;
  f.en = Math.min(MAX_EN, f.en + 6);
  const v = VOICE[f.id] || VOICE.bayu;
  f.tauntMsg = pick(v.taunts || ['Ayo maju!']); f.tauntT = 95;
  sfx('taunt'); voiceLine(f.id, 'taunt', f.tauntMsg);
  if (window.onFightEvent) window.onFightEvent('tap', f);
}
function tryPower(f, i) {
  const p = f.powers[i];
  if (!p || f.en < p.cost) return;
  if (f.skillCd && f.skillCd[i] > 0) return;
  f.en -= p.cost; f.state = 'cast'; f.pw = p; f.st = 0; f.hitDone = false; f.vx = 0; f.nextAtk = null;
  addGhost(f, p.col);
  if (!f.skillCd) f.skillCd = [0, 0];
  f.skillCd[i] = 180; // Cooldown 3 detik per slot skill (anti-spam!)
  const chCols = (f.ch && f.ch.superCols) || [p.col || '#48d8ff', '#ffe878', '#141834'];
  triggerCutIn(f, 'skill', p.name, SKILL_QUOTES[p.id] || p.name, [p.col || chCols[0], '#ffe888', chCols[2] || '#121834'], 34, 15);
  if (typeof stopSkillAudio === 'function') stopSkillAudio(f.id);
  if (p.id === 'petir') sfx('charge');
  // 4 Hero Tokusatsu langsung memutar SFX asli khas skill masing-masing di castUpdate (ANTI bertumpuk dengan voiceLine!)
  if (!TOKU_AUDIO_IDS[f.id]) voiceLine(f.id, 'heavy');
  if (window.onFightEvent) window.onFightEvent('power', f);
}
function trySummon(f) {
  const sm = f.summon || getSummonSkill(f.id);
  if (!sm || f.en < sm.cost || (f.sumCd || 0) > 0) return false;
  f.en -= sm.cost;
  f.sumCd = 480; // Cooldown 8 detik Summon (eksklusif & taktis, anti-spam!)
  f.state = 'cast';
  f.pw = { id: 'summon', dur: 22, summon: sm };
  f.st = 0; f.hitDone = false; f.vx = 0; f.nextAtk = null;
  if (typeof stopSkillAudio === 'function') stopSkillAudio(f.id);
  // Putar HANYA suara Summon khas (ANTI bertumpuk dengan voiceLine super!)
  sfx('summon', sm.kind);
  // Efek sinematik WAH!: jeda anime cut-in + foto karakter + teks khas Summon + atmosfer langit!
  const shortSum = sm.name.length > 22 ? sm.name.slice(0, 21) + '…' : sm.name;
  const chCols = (f.ch && f.ch.superCols) || [sm.col || '#ffd848', '#ffffff', '#140c2c'];
  triggerCutIn(f, 'summon', sm.name, SUMMON_QUOTES[f.id] || sm.desc, [sm.col || chCols[0], '#ffe878', chCols[2] || '#160c30'], 42, 24);
  summonActor = f;
  summonCutT = 0;
  summonBanner = '⚡ ' + shortSum;
  summonBannerT = 82;
  summonBannerCol = sm.col || '#ffd848';
  summonMoodT = 82;
  summonMoodCol = sm.mood || 'rgba(20,12,42,0.38)';
  summonFlash = 0.65;
  zoomPulse = Math.max(zoomPulse, 0.14);
  shake = Math.max(shake, 9);
  hitBurst(f.x, f.y - 42, sm.col || '#ffd848', 'chaos');
  spark(f.x, f.y - 44, sm.col || '#ffd848', 22, 4.4);
  texts.push({ x: f.x, y: f.y - 84, s: shortSum, life: 48, col: sm.col || '#64ffb2', big: true });
  if (window.onFightEvent) window.onFightEvent('big', f);
  return true;
}
function control(f, inp, opp, grounded) {
  const sp = 2.15 * f.spd;
  if (grounded) {
    if (f.state === 'jump') f.state = 'idle';
    if (opp.x > f.x) f.face = 1; else if (opp.x < f.x) f.face = -1;
    if (inp.tapL && f.dashCool <= 0) { if (f.tapL > 0) { f.tapL = 0; startDash(f, -1); return; } else f.tapL = 14; }
    if (inp.tapR && f.dashCool <= 0) { if (f.tapR > 0) { f.tapR = 0; startDash(f, 1); return; } else f.tapR = 14; }

    if (inp.blk && (f.guard == null ? MAX_GUARD : f.guard) > 0 && !(f.guardBroken > 0)) {
      f.state = inp.d ? 'cblock' : 'block'; f.vx *= 0.55; return;
    }
    if (inp.charge && f.en < MAX_EN) {
      f.state = 'charge'; f.vx *= 0.65;
      // Pengisian chakra manual seimbang (~21.6/dtk, tidak instan agar duel tangan-kaki tetap utama!)
      f.en = Math.min(MAX_EN, f.en + 0.36 * f.enRate);
      if (tick % 10 === 0) { sfx('chargeTick'); spark(f.x + rnd(-16, 16), GROUND - rnd(8, 56), pick(['#58d8ff', '#ffe45a']), 2, 1.5); }
      if (f.st === 0) voiceLine(f.id, 'charge');
      f.st++; return;
    }
    if (inp.super && trySuper(f)) return;
    if (inp.taunt) { startTaunt(f); return; }

    if (inp.d) {
      f.state = 'crouch'; f.vx *= 0.68;
      if (inp.punch) startAtk(f, 'uppercut');
      else if (inp.kick) startAtk(f, 'sweep');
      else if (inp.p1) tryPower(f, 0);
      else if (inp.p2) tryPower(f, 1);
      else if (inp.p3) trySummon(f);
      return;
    }
    if (inp.l || inp.r) {
      // Akselerasi jalan halus ala Nusantara Fighter (tidak langsung loncat dari 0!)
      const targetVx = ((inp.r ? 1 : 0) - (inp.l ? 1 : 0)) * sp;
      f.vx = lerp(f.vx, targetVx, 0.34);
      f.state = 'walk';
    } else {
      f.state = 'idle';
    }
    if (inp.u) { f.vy = -7.7; f.state = 'jump'; sfx('jump'); smoke(f.x, GROUND, '#e6dcc8', 3); }

    if ((inp.throw || (inp.punch && inp.kick)) && Math.abs(opp.x - f.x) < 34) startAtk(f, 'throw');
    else if (inp.punch) startAtk(f, 'punch');
    else if (inp.kick) startAtk(f, 'kick');
    else if (inp.p1) tryPower(f, 0);
    else if (inp.p2) tryPower(f, 1);
    else if (inp.p3) trySummon(f);
  } else {
    f.state = 'jump';
    if (inp.l || inp.r) f.vx = lerp(f.vx, ((inp.r ? 1 : 0) - (inp.l ? 1 : 0)) * sp * .95, 0.22);
    if (inp.punch) startAtk(f, 'airpunch');
    else if (inp.kick) startAtk(f, 'airkick');
  }
}
function castUpdate(f, opp) {
  const p = f.pw, s = f.st, fx = f.x + f.face * 20;
  switch (p.id) {
    case 'api': if (s === 8) { spawnProj({ owner: f, k: 'api', x: fx, y: f.y - 40, vx: 4.1 * f.face, face: f.face, dmg: 13, kb: 4.5, hs: 20, r: 12, life: 150 }); sfx('fire'); } break;
    case 'keris': if (s === 6 || s === 12 || s === 18) { spawnProj({ owner: f, k: 'keris', x: fx, y: f.y - 42 + (s - 12) * 1.2, vx: 6.6 * f.face, face: f.face, dmg: 7, kb: 2.2, hs: 12, r: 9, life: 85 }); sfx('keris'); } break;
    case 'bayangan':
      if (s === 6) {
        smoke(f.x, f.y, '#6b28cc', 10); sfx('tele'); addGhost(f);
        spawnProj({ owner: f, k: 'bayangan', x: fx + f.face * 8, y: f.y - 42, vx: 5.4 * f.face, face: f.face, dmg: 14, kb: 5.2, hs: 24, launch: 3.5, r: 18, life: 60 });
      }
      break;
    case 'topan': if (s === 10) { spawnProj({ owner: f, k: 'topan', x: fx, y: f.y - 34, vx: 1.9 * f.face, face: f.face, dmg: 11, kb: 5, hs: 26, launch: 5.2, r: 17, life: 170 }); sfx('topan'); } break;
    case 'es_bromo':
      if (s === 7 || s === 15) {
        spawnProj({ owner: f, k: 'es_bromo', x: fx, y: f.y - (s === 7 ? 46 : 30), vx: 5.6 * f.face, face: f.face, dmg: 8, kb: 3.2, hs: 22, r: 11, life: 115 });
        sfx('keris'); spark(fx, f.y - 38, '#9cf0ff', 8, 2.5);
      }
      break;
    case 'cakra':
      if (s === 8) {
        spawnProj({ owner: f, k: 'cakra', x: fx, y: f.y - 40, vx: 5.0 * f.face, face: f.face, dmg: 13, kb: 4.2, hs: 22, r: 16, pierce: true, life: 88 });
        sfx('whoosh'); spark(fx, f.y - 40, '#58ffaa', 10, 2.8);
      }
      break;
    case 'petir': if (s === 8) spawnProj({ owner: f, k: 'bolt', x: opp.x, y: 0, warn: 28, life: 44, dmg: 14.5, kb: 3, hs: 26, launch: 3.5 }); break;
    case 'gempa': if (s === 12) {
      for (const d of [-1, 1]) spawnProj({ owner: f, k: 'quake', x: f.x + d * 18, y: GROUND, vx: 2.9 * d, face: d, gnd: true, dmg: 12, kb: 4.2, hs: 24, launch: 5.2, r: 14, life: 56 });
      shake = 8; sfx('quake'); spark(f.x, GROUND - 2, '#ff8a2a', 14, 3);
    } break;
    case 'garuda':
      if (s === 3) sfx('whoosh');
      if (s >= 4 && s <= 24) {
        f.vx = f.face * 6.5; f.vy = 0; f.y = GROUND - 14;
        if (s % 4 === 0) addGhost(f);
        tryMelee(f, opp, { rng: 38, y0: -52, y1: 8, dmg: 13.5, kb: 6, hs: 24, launch: 3.2, big: true });
        if (s % 3 === 0) spark(f.x - f.face * 12, f.y - 16, '#ff8a2a', 3, 1.4);
      }
      if (s > 24) f.vx = 0;
      break;
    case 'naga':
      if (s === 5) { f.vy = -8.2; sfx('whoosh'); addGhost(f); }
      if (s >= 5 && s <= 20) { tryMelee(f, opp, { rng: 32, y0: -80, y1: -8, dmg: 14, kb: 3.2, hs: 26, launch: 8.2, big: true }); if (s % 2 === 0) spark(f.x + f.face * 8, f.y - 52, '#4adf7a', 3, 1.8); }
      break;
    case 'tameng':
      if (s === 6) { f.hp = Math.min(f.maxhp, f.hp + 10); f.shield = 180; sfx('heal'); spark(f.x, f.y - 38, '#ffd858', 16, 2.2); texts.push({ x: f.x, y: f.y - 78, s: '+10 TAMENG', life: 44, col: '#ffe868' }); }
      break;
    case 'kabut':
      if (s === 6) {
        smoke(f.x, f.y, '#38e88a', 10); sfx('tele');
        const side = sign(f.x - opp.x);
        f.x = clamp(opp.x - side * 32, STAGE_L, STAGE_R); f.face = opp.x > f.x ? 1 : -1;
        smoke(f.x, f.y, '#38e88a', 10);
      }
      if (s >= 9 && s <= 15) tryMelee(f, opp, { rng: 34, y0: -56, y1: -4, dmg: 11.5, kb: 4.5, hs: 20, launch: 3.2 });
      break;
    case 'besi':
      // BIMA: BANTINGAN BESI (Lompatan hantaman otot bertenaga baja + dentuman besi berat!)
      if (s === 4) { f.vy = -5.8; f.vx = f.face * 5.2; sfx('charAtk', { id: 'bima', kind: 'kick' }); addGhost(f); }
      if (s >= 10 && s <= 22) {
        tryMelee(f, opp, { rng: 44, y0: -56, y1: 6, dmg: 14, kb: 6.4, hs: 28, launch: 6.0, big: true, tag: 'BANTINGAN BESI!' });
        if (s === 14) { shake = 7; sfx('bimaBesi'); spark(f.x + f.face * 18, GROUND - 8, '#ff7828', 14, 3.2); }
      }
      if (s > 22) f.vx = 0;
      break;
    case 'titan':
      // BIMA: TERIAKAN TITAN (Gelombang sonik berat berdenyut menembus arena!)
      if (s === 8) {
        spawnProj({ owner: f, k: 'titan', x: fx, y: f.y - 42, vx: 5.4 * f.face, face: f.face, dmg: 13, kb: 6.2, hs: 24, launch: 3.4, r: 18, pierce: true, life: 68 });
        sfx('bimaTitan'); shake = 6; spark(fx, f.y - 42, '#ffd038', 12, 3.0);
      }
      break;
    case 'dana':
      // PAK BOS: HUJAN DANA (3 Koper & Koin Emas berdenting jernih!)
      if (s === 6 || s === 12 || s === 18) {
        spawnProj({ owner: f, k: 'dana', x: fx, y: f.y - 44 + (s - 12) * 1.4, vx: 5.8 * f.face, face: f.face, dmg: 5.2, kb: 2.5, hs: 14, r: 13, life: 95 });
        if (s === 6 || s === 18) sfx('pakbosDana');
        spark(fx, f.y - 42, '#38e878', 6, 2.2);
      }
      break;
    case 'palu':
      // PAK BOS: KETOK PALU SAKTI (Palu sidang raksasa emas jatuh di atas kepala lawan, unblockable!)
      if (s === 8) {
        spawnProj({ owner: f, k: 'palu', x: opp.x, y: 0, warn: 26, life: 44, dmg: 14.5, kb: 4.5, hs: 28, launch: 5.2 });
        sfx('pakbosDana');
      }
      break;
    case 'sandal':
      // REZA: LEMPARAN SANDAL JEPIT BUMERANG (Desing bumerang SWISH-PLAK!, bisa kena 2x!)
      if (s === 7) {
        spawnProj({ owner: f, k: 'sandal', x: fx, y: f.y - 40, vx: 6.4 * f.face, face: f.face, dmg: 8.5, kb: 3.2, hs: 18, r: 13, pierce: true, life: 68 });
        sfx('rezaSandal'); spark(fx, f.y - 40, '#48b8ff', 8, 2.5);
      }
      break;
    case 'tongkrong':
      // REZA: SAPUAN TONGKRONGAN (Dash meluncur cepat + neon synth whip!)
      if (s === 4) { sfx('rezaTongkrong'); addGhost(f); }
      if (s >= 5 && s <= 20) {
        f.vx = f.face * 6.8;
        if (s % 4 === 0) addGhost(f);
        tryMelee(f, opp, { rng: 40, y0: -52, y1: 6, dmg: 13, kb: 5.2, hs: 24, launch: 4.2, big: true, tag: 'TONGKRONGAN!' });
        if (s % 3 === 0) spark(f.x, f.y - 24, '#b858ff', 3, 1.8);
      }
      if (s > 20) f.vx = 0;
      break;
    case 'kopi':
      // FAJAR: SEMBURAN ES KOPI SUSU (Desis espresso + ombak es kopi dingin!)
      if (s === 8) {
        spawnProj({ owner: f, k: 'kopi', x: fx, y: f.y - 34, vx: 4.6 * f.face, face: f.face, dmg: 12.5, kb: 4.8, hs: 24, launch: 4.5, r: 16, life: 120 });
        sfx('fajarKopi'); spark(fx, f.y - 34, '#ffe0a8', 10, 2.6);
      }
      break;
    case 'santuy':
      // FAJAR: AURA SANTUY (Chime lo-fi hangat + pulihkan +9 HP + ledakan uap kopi panas!)
      if (s === 7) {
        f.hp = Math.min(f.maxhp, f.hp + 9); sfx('fajarSantuy');
        spark(f.x, f.y - 38, '#ffe0a8', 18, 2.8);
        texts.push({ x: f.x, y: f.y - 78, s: '+9 SANTUY!', life: 44, col: '#ffe6b8' });
        if (Math.abs(opp.x - f.x) < 62) {
          dealHit(f, opp, { dmg: 9.5, kb: 6.5, hs: 24, launch: 4.0, dir: sign(opp.x - f.x) || f.face, ub: true, big: true, tag: 'UAP KOPI!' });
        }
      }
      break;
    case 'drill':
      // REBIRTH: BOR VORTEX (Tusukan meluncur cepat + proyektil bor energi Drill Crusher!)
      if (s === 5) {
        f.vx = f.face * 5.6; sfx('rebirthDrill'); addGhost(f);
        spawnProj({ owner: f, k: 'drill', x: fx + f.face * 10, y: f.y - 38, vx: 6.2 * f.face, face: f.face, dmg: 13.5, kb: 5.5, hs: 24, launch: 3.6, r: 17, life: 56 });
        spark(fx, f.y - 38, '#ff2848', 10, 2.8); spark(fx, f.y - 38, '#38c8ff', 8, 2.6);
      }
      if (s > 16) f.vx *= 0.6;
      break;
    case 'bottle':
      // REBIRTH: TEMBAKAN FULLBOTTLE (Tembakan ganda plasma Merah-Biru Rabbit + Tank!)
      if (s === 6 || s === 14) {
        spawnProj({ owner: f, k: 'bottle', x: fx, y: f.y - (s === 6 ? 44 : 34), vx: 6.4 * f.face, face: f.face, dmg: 7.2, kb: 3.4, hs: 18, r: 14, life: 92 });
        if (s === 6) sfx('rebirthBottle');
        spark(fx, f.y - 38, s === 6 ? '#ff3458' : '#2898ff', 8, 2.5);
      }
      break;
    case 'card_slash':
      // DECADE: TEBASAN RIDE BOOKER (Sabitan pedang energi magenta cepat!)
      if (s === 6) {
        sfx('decadeSlash'); addGhost(f);
        spawnProj({ owner: f, k: 'card_slash', x: fx + f.face * 8, y: f.y - 40, vx: 6.6 * f.face, face: f.face, dmg: 13.5, kb: 5.2, hs: 24, launch: 3.2, r: 18, life: 58 });
        spark(fx, f.y - 40, '#ff3898', 10, 2.8); spark(fx, f.y - 40, '#38ff88', 6, 2.4);
      }
      break;
    case 'dim_wall':
      // DECADE: TIRAI DIMENSI (Teleport menembus tirai Aurora Curtain ke belakang lawan + hantaman kartu!)
      if (s === 6) {
        sfx('decadeWall');
        spawnProj({ owner: f, k: 'dim_wall', x: f.x, y: GROUND - 40, vx: 0, face: f.face, dmg: 0, kb: 0, hs: 0, r: 1, life: 22 });
        const side = sign(f.x - opp.x) || 1;
        f.x = clamp(opp.x - side * 34, STAGE_L, STAGE_R); f.face = opp.x > f.x ? 1 : -1;
        spawnProj({ owner: f, k: 'dim_wall', x: f.x, y: GROUND - 40, vx: 0, face: f.face, dmg: 0, kb: 0, hs: 0, r: 1, life: 22 });
        spark(f.x, f.y - 38, '#ff48b8', 12, 2.6);
      }
      if (s >= 10 && s <= 17) tryMelee(f, opp, { rng: 38, y0: -58, y1: -4, dmg: 13.0, kb: 5.0, hs: 24, launch: 4.0, big: true, tag: 'DIMENSI!' });
      break;
    case 'helios_slash':
      // BIMA-X: GARUDA FLAMING SLASH (Tebasan sabit api Helios melesat maju!)
      if (s === 6) {
        f.vx = f.face * 5.2; sfx('bimaxSlash'); addGhost(f);
        spawnProj({ owner: f, k: 'helios_slash', x: fx + f.face * 10, y: f.y - 40, vx: 6.4 * f.face, face: f.face, dmg: 13.5, kb: 5.4, hs: 24, launch: 3.6, r: 18, life: 58 });
        spark(fx, f.y - 40, '#ff4818', 12, 2.8); spark(fx, f.y - 40, '#ffe458', 8, 2.4);
      }
      if (s > 16) f.vx *= 0.6;
      break;
    case 'helios_blast':
      // BIMA-X: HELIOS BLASTER (Tembakan ganda plasma api surya Power Stone Merah!)
      if (s === 6 || s === 14) {
        spawnProj({ owner: f, k: 'helios_blast', x: fx, y: f.y - (s === 6 ? 44 : 34), vx: 6.5 * f.face, face: f.face, dmg: 7.3, kb: 3.4, hs: 18, r: 14, life: 92 });
        if (s === 6) sfx('bimaxBlast');
        spark(fx, f.y - 38, '#ff9818', 10, 2.6);
      }
      break;
    case 'torga_claw':
      // TORGA: ULTIMATE THUNDER (Tiga cakaran petir harimau menerjang maju!)
      if (s === 5) {
        f.vx = f.face * 5.8; sfx('torgaClaw'); addGhost(f);
        spawnProj({ owner: f, k: 'torga_claw', x: fx + f.face * 10, y: f.y - 40, vx: 6.0 * f.face, face: f.face, dmg: 13.8, kb: 5.5, hs: 24, launch: 3.8, r: 18, life: 56 });
        spark(fx, f.y - 40, '#ffd428', 12, 3.0);
      }
      if (s > 16) f.vx *= 0.6;
      break;
    case 'torga_strike':
      // TORGA: LIGHTNING STRIKE (Sinar tombak petir harimau menembus cepat!)
      if (s === 7) {
        sfx('torgaStrike'); shake = Math.max(shake, 5);
        spawnProj({ owner: f, k: 'torga_strike', x: fx + f.face * 6, y: f.y - 38, vx: 7.4 * f.face, face: f.face, dmg: 14.0, kb: 5.6, hs: 24, launch: 3.4, r: 16, pierce: true, life: 64 });
        spark(fx, f.y - 38, '#ffe868', 14, 3.2);
      }
      break;
    case 'rasenshuriken':
      // NARUTO SIX PATHS: LAVA RASENSHURIKEN (Shuriken angin magma berputar menembus lawan!)
      if (s === 7) {
        sfx('naruto6Rasenshuriken'); shake = Math.max(shake, 5);
        spawnProj({ owner: f, k: 'rasenshuriken', x: fx + f.face * 8, y: f.y - 42, vx: 6.4 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.6, r: 19, life: 68 });
        spark(fx, f.y - 42, '#ff6818', 14, 3.0); spark(fx, f.y - 42, '#ffd838', 8, 2.4);
      }
      break;
    case 'gudoudama':
      // NARUTO SIX PATHS: GUDOUDAMA ORB (Rentetan Bola Kebenaran hitam-emas!)
      if (s === 6 || s === 14) {
        spawnProj({ owner: f, k: 'gudoudama', x: fx + f.face * 6, y: f.y - (s === 6 ? 44 : 34), vx: 6.8 * f.face, face: f.face, dmg: 7.4, kb: 3.6, hs: 18, r: 15, life: 84 });
        if (s === 6) sfx('naruto6Gudoudama');
        spark(fx, f.y - 40, '#ffd838', 10, 2.8);
      }
      break;
    case 'baryon_rush':
      // NARUTO BARYON: BARYON TAIL BLITZ (Terjangan kecepatan kilat + sabetan ekor plasma!)
      if (s === 5) {
        f.vx = f.face * 6.4; sfx('baryonRush'); addGhost(f);
        spawnProj({ owner: f, k: 'baryon_rush', x: fx + f.face * 10, y: f.y - 40, vx: 6.8 * f.face, face: f.face, dmg: 13.6, kb: 5.4, hs: 24, launch: 3.8, r: 18, life: 54 });
        spark(fx, f.y - 40, '#ff3418', 14, 3.2);
      }
      if (s > 15) f.vx *= 0.58;
      break;
    case 'baryon_rasengan':
      // NARUTO BARYON: BARYON RASENGAN (Bola spiral nuklir Baryon menghantam keras!)
      if (s === 7) {
        sfx('baryonRasengan'); shake = Math.max(shake, 5.5);
        spawnProj({ owner: f, k: 'baryon_rasengan', x: fx + f.face * 8, y: f.y - 40, vx: 6.6 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 24, launch: 3.6, r: 18, life: 64 });
        spark(fx, f.y - 40, '#ff5218', 14, 3.2); spark(fx, f.y - 40, '#ffe458', 8, 2.6);
      }
      break;
    case 'chidori':
      // SASUKE MUSAFIR: CHIDORI NAGASHI (Tusukan petir Chidori kilat menembus!)
      if (s === 5) {
        f.vx = f.face * 6.0; sfx('sasukeChidori'); addGhost(f);
        spawnProj({ owner: f, k: 'chidori', x: fx + f.face * 8, y: f.y - 40, vx: 7.6 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.2, r: 16, pierce: true, life: 58 });
        spark(fx, f.y - 40, '#48e4ff', 16, 3.4);
      }
      if (s > 15) f.vx *= 0.6;
      break;
    case 'amaterasu_s':
      // SASUKE MUSAFIR: KAGUTSUCHI FLAME (Sabitan api hitam ungu meluncur!)
      if (s === 7) {
        sfx('sasukeKagutsuchi'); shake = Math.max(shake, 4.5);
        spawnProj({ owner: f, k: 'amaterasu_s', x: fx + f.face * 8, y: f.y - 38, vx: 6.2 * f.face, face: f.face, dmg: 14.0, kb: 5.6, hs: 24, launch: 3.8, r: 18, life: 66 });
        spark(fx, f.y - 38, '#b048ff', 14, 3.0);
      }
      break;
    case 'amaterasu_i':
      // ITACHI: AMATERASU (Gelombang api hitam abadi membakar jalur!)
      if (s === 7) {
        sfx('itachiAmaterasu'); shake = Math.max(shake, 4.8);
        spawnProj({ owner: f, k: 'amaterasu_i', x: fx + f.face * 10, y: f.y - 36, vx: 6.0 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.6, r: 18, life: 68 });
        spark(fx, f.y - 36, '#ff1828', 14, 3.0);
      }
      break;
    case 'tsukuyomi':
      // ITACHI: TSUKUYOMI CROW STORM (Bulan darah & serbuan gagak Mangekyo!)
      if (s === 6) {
        sfx('itachiTsukuyomi'); addGhost(f);
        spawnProj({ owner: f, k: 'tsukuyomi', x: fx + f.face * 8, y: f.y - 42, vx: 6.4 * f.face, face: f.face, dmg: 14.0, kb: 5.6, hs: 25, launch: 3.8, r: 19, life: 66 });
        spark(fx, f.y - 42, '#ff3858', 14, 3.0);
      }
      break;
    case 'jur_mori':
      // AMBA PSHT: SABETAN MORI PUTIH (Cambukan silat Mori putih meluncur cepat!)
      if (s === 5) {
        f.vx = f.face * 5.8; sfx('ambaMori'); addGhost(f);
        spawnProj({ owner: f, k: 'jur_mori', x: fx + f.face * 10, y: f.y - 40, vx: 6.6 * f.face, face: f.face, dmg: 13.8, kb: 5.5, hs: 24, launch: 3.6, r: 18, life: 60 });
        spark(fx, f.y - 40, '#fff2cc', 14, 3.2);
      }
      if (s > 15) f.vx *= 0.6;
      break;
    case 'tenaga_dalam':
      // AMBA PSHT: PUKULAN TENAGA DALAM (Gelombang ki Terate putih-emas menembus lawan!)
      if (s === 7) {
        sfx('ambaTenaga'); shake = Math.max(shake, 5.5);
        spawnProj({ owner: f, k: 'tenaga_dalam', x: fx + f.face * 8, y: f.y - 40, vx: 6.2 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 25, launch: 3.8, r: 19, pierce: true, life: 66 });
        spark(fx, f.y - 40, '#ffd238', 16, 3.2); spark(fx, f.y - 40, '#ffffff', 8, 2.4);
      }
      break;
    case 'mawar_merah':
      // AMBA BERJAS: LEMPARAN MAWAR MERAH (Pusaran mawar merah membara & kilau emas!)
      if (s === 6) {
        sfx('ambaMawar'); addGhost(f);
        spawnProj({ owner: f, k: 'mawar_merah', x: fx + f.face * 8, y: f.y - 42, vx: 6.4 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.6, r: 18, life: 68 });
        spark(fx, f.y - 42, '#ff1e42', 14, 3.0); spark(fx, f.y - 42, '#ffd858', 8, 2.4);
      }
      break;
    case 'dasi_kupu':
      // AMBA BERJAS: PESONA JAS GENTLEMAN (Terjangan rizz + gelombang dasi kupu-kupu emas!)
      if (s === 5) {
        f.vx = f.face * 6.0; sfx('ambaDasi'); shake = Math.max(shake, 4.8); addGhost(f);
        spawnProj({ owner: f, k: 'dasi_kupu', x: fx + f.face * 8, y: f.y - 38, vx: 7.0 * f.face, face: f.face, dmg: 14.0, kb: 5.6, hs: 24, launch: 3.6, r: 17, pierce: true, life: 62 });
        spark(fx, f.y - 38, '#ffd858', 14, 3.2);
      }
      if (s > 15) f.vx *= 0.6;
      break;
    case 'leviathan':
      // KRATOS TUA: LEVIATHAN FROST AXE (Lemparan kapak es Nordik berputar membekukan!)
      if (s === 6) {
        sfx('kratosLeviathan'); addGhost(f);
        spawnProj({ owner: f, k: 'leviathan', x: fx + f.face * 8, y: f.y - 42, vx: 6.6 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.6, r: 18, life: 68 });
        spark(fx, f.y - 42, '#48e8ff', 14, 3.2);
      }
      break;
    case 'spartan_old':
      // KRATOS TUA: SPARTAN RAGE BURST (Hantaman tinju api amarah Nordik menembus!)
      if (s === 6) {
        f.vx = f.face * 5.6; sfx('kratosSpartanOld'); shake = Math.max(shake, 6.0); addGhost(f);
        spawnProj({ owner: f, k: 'spartan_old', x: fx + f.face * 8, y: f.y - 40, vx: 6.4 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 25, launch: 3.8, r: 19, pierce: true, life: 62 });
        spark(fx, f.y - 40, '#ff6418', 16, 3.4);
      }
      if (s > 16) f.vx *= 0.58;
      break;
    case 'blades_chaos':
      // KRATOS MUDA: BLADES OF CHAOS (Cambukan rantai pedang api ganda menerjang!)
      if (s === 5) {
        f.vx = f.face * 6.0; sfx('kratosBlades'); addGhost(f);
        spawnProj({ owner: f, k: 'blades_chaos', x: fx + f.face * 10, y: f.y - 40, vx: 6.8 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.8, r: 19, life: 58 });
        spark(fx, f.y - 40, '#ff3818', 16, 3.4);
      }
      if (s > 15) f.vx *= 0.58;
      break;
    case 'olympus_blade':
      // KRATOS MUDA: BLADE OF OLYMPUS (Tebasan pedang dewa biru-emas menembus arena!)
      if (s === 7) {
        sfx('kratosOlympus'); shake = Math.max(shake, 5.8);
        spawnProj({ owner: f, k: 'olympus_blade', x: fx + f.face * 8, y: f.y - 40, vx: 6.8 * f.face, face: f.face, dmg: 14.4, kb: 5.8, hs: 25, launch: 4.0, r: 20, pierce: true, life: 64 });
        spark(fx, f.y - 40, '#38b8ff', 16, 3.4);
      }
      break;
    case 'zero_slugger':
      // ULTRAMAN ZERO: ZERO TWIN SLUGGER (Bumerang energi kembar meluncur cepat!)
      if (s === 6) {
        sfx('uzeroSlugger'); addGhost(f);
        spawnProj({ owner: f, k: 'zero_slugger', x: fx + f.face * 8, y: f.y - 42, vx: 7.0 * f.face, face: f.face, dmg: 13.6, kb: 5.2, hs: 24, launch: 3.4, r: 18, life: 70 });
        spark(fx, f.y - 42, '#78f0ff', 14, 3.2);
      }
      break;
    case 'wide_zero':
      // ULTRAMAN ZERO: WIDE ZERO SHOT (Sinar laser plasma Ultra menembus lurus!)
      if (s === 7) {
        sfx('uzeroWide'); shake = Math.max(shake, 5.4);
        spawnProj({ owner: f, k: 'wide_zero', x: fx + f.face * 10, y: f.y - 40, vx: 7.6 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 25, launch: 3.6, r: 18, pierce: true, life: 64 });
        spark(fx, f.y - 40, '#38c8ff', 16, 3.4); spark(fx, f.y - 40, '#ffffff', 8, 2.6);
      }
      break;
    case 'rusdi_cukur':
      // MAS RUSDI: CUKUR RAPIH BARBERSHOP (Terjangan mesin cukur & tiang barbershop!)
      if (s === 6) {
        sfx('rusdiCukur'); shake = Math.max(shake, 5.0); addGhost(f);
        spawnProj({ owner: f, k: 'rusdi_cukur', x: fx + f.face * 8, y: f.y - 42, vx: 6.7 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.6, r: 18, life: 68 });
        spark(fx, f.y - 42, '#ffd438', 14, 3.2); spark(fx, f.y - 42, '#ff3448', 8, 2.4);
      }
      break;
    case 'rusdi_gelas':
      // MAS RUSDI: GELAS SEGAR RUSDI (Lemparan gelas segar meledak jadi ombak kolam!)
      if (s === 7) {
        f.vx = f.face * 4.8; sfx('rusdiGelas'); shake = Math.max(shake, 5.2); addGhost(f);
        spawnProj({ owner: f, k: 'rusdi_gelas', x: fx + f.face * 8, y: f.y - 40, vx: 6.3 * f.face, face: f.face, dmg: 14.0, kb: 5.6, hs: 25, launch: 3.8, r: 19, pierce: true, life: 64 });
        spark(fx, f.y - 40, '#38c8ff', 16, 3.2); spark(fx, f.y - 40, '#ffffff', 8, 2.4);
      }
      if (s > 15) f.vx *= 0.6;
      break;
    case 'imut_kuncir':
      // SI IMUT: SABETAN KUNCIR DUA (Pusaran energi pink-hijau berkecepatan tinggi!)
      if (s === 5) {
        f.vx = f.face * 5.8; sfx('imutKuncir'); addGhost(f);
        spawnProj({ owner: f, k: 'imut_kuncir', x: fx + f.face * 8, y: f.y - 42, vx: 7.0 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.8, r: 18, life: 66 });
        spark(fx, f.y - 42, '#ff52b8', 14, 3.2); spark(fx, f.y - 42, '#38e878', 8, 2.4);
      }
      if (s > 15) f.vx *= 0.58;
      break;
    case 'imut_buku':
      // SI IMUT: BUKU HITAM NGAWI (Gelombang kutukan buku hitam menembus pertahanan!)
      if (s === 7) {
        sfx('imutBuku'); shake = Math.max(shake, 5.4);
        spawnProj({ owner: f, k: 'imut_buku', x: fx + f.face * 8, y: f.y - 40, vx: 6.8 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 25, launch: 3.8, r: 19, pierce: true, life: 64 });
        spark(fx, f.y - 40, '#7428ff', 16, 3.4); spark(fx, f.y - 40, '#ff48a8', 8, 2.6);
      }
      break;
    case 'nasir_flex':
      // KING NASIR: SIGMA FLEX SLAM (Hantaman tinju emas berotot menembus arena!)
      if (s === 6) {
        f.vx = f.face * 5.6; sfx('nasirFlex'); shake = Math.max(shake, 5.8); addGhost(f);
        spawnProj({ owner: f, k: 'nasir_flex', x: fx + f.face * 8, y: f.y - 40, vx: 6.7 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 25, launch: 3.8, r: 19, pierce: true, life: 64 });
        spark(fx, f.y - 40, '#ffd438', 16, 3.4); spark(fx, f.y - 40, '#ffffff', 8, 2.4);
      }
      if (s > 16) f.vx *= 0.58;
      break;
    case 'nasir_rush':
      // KING NASIR: DURAG PHONK RUSH (Tornado durag hitam-merah berputar melesat cepat!)
      if (s === 6) {
        sfx('nasirRush'); shake = Math.max(shake, 5.2); addGhost(f);
        spawnProj({ owner: f, k: 'nasir_rush', x: fx + f.face * 8, y: f.y - 42, vx: 6.9 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.8, r: 19, life: 68 });
        spark(fx, f.y - 42, '#ff2828', 14, 3.2); spark(fx, f.y - 42, '#ffd438', 8, 2.4);
      }
      break;
    case 'gatot_beludru':
      // MAS GATOT: JAS BELUDRU EMAS (Gelombang mawar putih & jas beludru VIP!)
      if (s === 6) {
        sfx('gatotBeludru'); shake = Math.max(shake, 5.0); addGhost(f);
        spawnProj({ owner: f, k: 'gatot_beludru', x: fx + f.face * 8, y: f.y - 42, vx: 6.6 * f.face, face: f.face, dmg: 13.8, kb: 5.4, hs: 24, launch: 3.6, r: 18, life: 68 });
        spark(fx, f.y - 42, '#b838ff', 14, 3.2); spark(fx, f.y - 42, '#ffd848', 8, 2.4);
      }
      break;
    case 'gatot_kacamata':
      // MAS GATOT: KILAU KACAMATA VIP (Tembakan laser berlian kacamata hitam!)
      if (s === 7) {
        sfx('gatotKacamata'); shake = Math.max(shake, 5.4);
        spawnProj({ owner: f, k: 'gatot_kacamata', x: fx + f.face * 8, y: f.y - 40, vx: 7.2 * f.face, face: f.face, dmg: 14.2, kb: 5.8, hs: 25, launch: 3.8, r: 19, pierce: true, life: 64 });
        spark(fx, f.y - 40, '#ffe458', 16, 3.4); spark(fx, f.y - 40, '#68e8ff', 8, 2.6);
      }
      break;
    case 'summon': {
      const sm = p.summon || getSummonSkill(f.id);
      if (s === 6) {
        const startX = f.x - f.face * 110;
        const startY = (sm.kind === 'garuda' || sm.kind === 'bimax') ? GROUND - 122 : (sm.kind === 'krakatau' ? GROUND - 108 : GROUND);
        spawnProj({
          owner: f, k: 'summon', summonKind: sm.kind, x: startX, y: startY,
          vx: sm.spd * f.face, vy: 0, face: f.face,
          dmg: sm.dmg, kb: sm.kb, hs: 26, launch: sm.launch, r: sm.r,
          life: 195, maxHits: 2, hitCount: 0, hitCool: 0, ub: !!sm.ub,
          col: sm.col, tag: sm.name + '!'
        });
        spark(f.x, f.y - 44, sm.col || '#64ffb2', 18, 3.6);
        shake = Math.max(shake, 7);
      }
      break;
    }
  }
  f.st++;
  if (f.st >= p.dur) { f.state = f.y >= GROUND ? 'idle' : 'jump'; f.vx = 0; }
}
function fUpdate(f, inp, opp) {
  if (f.flash > 0) f.flash--; if (f.invuln > 0) f.invuln--; if (f.shield > 0) f.shield--;
  if (f.dashCool > 0) f.dashCool--; if (f.tapL > 0) f.tapL--; if (f.tapR > 0) f.tapR--;
  if (f.tauntT > 0) f.tauntT--;
  if (f.skillCd) { if (f.skillCd[0] > 0) f.skillCd[0]--; if (f.skillCd[1] > 0) f.skillCd[1]--; }
  if (f.sumCd > 0) f.sumCd--;
  if (f.guard == null) f.guard = MAX_GUARD;
  if (f.guardDelay > 0) f.guardDelay--;
  if (f.guardBroken > 0) {
    f.guardBroken--;
    if (f.guardBroken === 0 && f.guard < 45) f.guard = 45;
  }
  f.wantBlk = !!inp.blk && f.guard > 0 && !(f.guardBroken > 0);
  if (f.state !== 'block' && f.state !== 'cblock' && f.guardDelay <= 0 && !(f.guardBroken > 0) && f.guard < (f.maxGuard || MAX_GUARD)) {
    f.guard = Math.min(f.maxGuard || MAX_GUARD, f.guard + 0.42);
  }
  if (f.comboT > 0 && --f.comboT === 0) f.combo = 0;
  // Regen chakra pasif tipis (~0.9/dtk) agar pemain fokus main kombo tangan & kaki!
  f.en = Math.min(MAX_EN, f.en + 0.015 * f.enRate);
  if (f.hp < f.lag) f.lag = Math.max(f.hp, f.lag - 0.5); else f.lag = f.hp;
  const grounded = f.y >= GROUND;
  const nextIdle = () => (grounded ? (f.wantBlk ? (inp.d ? 'cblock' : 'block') : (inp.d ? 'crouch' : 'idle')) : 'jump');

  switch (f.state) {
    case 'ko':
      f.st++;
      // Efek fisika K.O. lanjutan unik per karakter saat menyentuh lantai!
      if (f.y >= GROUND && !f.koImpactDone && f.st > 4) {
        f.koImpactDone = true;
        if (f.id === 'jawara') { shake = Math.max(shake, 7); smoke(f.x, GROUND, '#d8c4a4', 8); sfx('quake'); }
        else if (f.id === 'bayu') { f.vy = -2.4; smoke(f.x, GROUND, '#d8eef8', 4); }
        else if (f.id === 'arga') { smoke(f.x, GROUND, '#e6dcc8', 6); }
        else { smoke(f.x, GROUND, '#e6dcc8', 4); }
      }
      if (f.id === 'arga' && f.st < 26 && Math.abs(f.vx) > 0.6 && f.st % 4 === 0) smoke(f.x, GROUND, '#e0d8c8', 2);
      break;
    case 'win': f.st++; break;
    case 'dizzy': f.st++; f.vx *= 0.85; break;
    case 'hurt':
      f.st++;
      if (--f.hitstun <= 0) { f.state = nextIdle(); f.invuln = Math.max(f.invuln, 8); }
      break;
    case 'knockdown':
      f.st++;
      if (grounded && --f.hitstun <= 0) { f.state = nextIdle(); f.invuln = 18; }
      break;
    case 'taunt':
      if (grounded && f.wantBlk) { f.state = inp.d ? 'cblock' : 'block'; f.vx *= 0.4; break; }
      f.st++;
      if (f.st >= 28) f.state = nextIdle();
      break;
    case 'super':
      f.st++;
      if (f.st === 6 && !f.inUltimate) {
        sfx('chaosBlast'); shake = 9; zoomPulse = 0.14;
        const sig = getSignatureLoadout(f.id);
        spawnProj({ owner: f, k: 'chaos', chaos: true, cols: sig.superCols, tag: sig.superName.slice(0, 18), x: f.x + f.face * 32, y: f.y - 38, vx: 4.4 * f.face, face: f.face, dmg: 26, kb: 7.2, hs: 34, launch: 4.5, r: 24, life: 130 });
      }
      if (f.st >= 30 && !f.inUltimate) f.state = nextIdle();
      break;
    case 'dash':
      if (grounded && f.wantBlk) { f.state = inp.d ? 'cblock' : 'block'; f.vx *= 0.4; break; }
      f.st++;
      if (f.st % 3 === 0) addGhost(f);
      if (f.st >= 9) { f.state = nextIdle(); f.vx *= 0.35; }
      else if (inp.punch) startAtk(f, 'punch');
      else if (inp.kick) startAtk(f, 'kick');
      break;
    case 'punch': case 'punch2': case 'punch3': case 'kick': case 'kick2':
    case 'uppercut': case 'sweep': case 'airpunch': case 'airkick': case 'throw': {
      const a = ATK[f.state];
      if ((f.state === 'uppercut' || f.state === 'punch3' || f.state === 'kick2') && (f.st === 4 || f.st === 8)) addGhost(f);
      if (f.st >= a.s && f.st <= a.e) {
        if (f.st === a.s) sfx('charAtk', { id: f.id, kind: a.sfx });
        tryMelee(f, opp, a);
      }
      // Guard-Cancel instan saat fase recovery setelah serangan selesai agar respon blok sangat cepat!
      if (grounded && f.wantBlk && f.st > a.e) {
        f.state = inp.d ? 'cblock' : 'block'; f.nextAtk = null; f.vx *= 0.4; break;
      }
      if (f.st >= a.s + 1) {
        if (f.state === 'punch' && inp.punch) f.nextAtk = 'punch2';
        else if (f.state === 'punch2' && inp.punch) f.nextAtk = 'punch3';
        else if (f.state === 'punch2' && inp.kick) f.nextAtk = 'kick2';
        else if (f.state === 'kick' && inp.kick) f.nextAtk = 'kick2';
      }
      f.st++;
      if ((f.state === 'airpunch' || f.state === 'airkick') && grounded && f.st > 3) { f.state = nextIdle(); f.nextAtk = null; break; }
      if (f.nextAtk && f.st >= a.e + 2) { const nxt = f.nextAtk; startAtk(f, nxt); f.vx = f.face * 1.4; break; }
      if (f.st >= a.dur) f.state = nextIdle();
      break;
    }
    case 'cast':
      castUpdate(f, opp);
      if (f.state === 'idle' && grounded && f.wantBlk) f.state = inp.d ? 'cblock' : 'block';
      break;
    default: control(f, inp, opp, grounded);
  }
  const wasAir = f.y < GROUND - 2;
  if (f.y < GROUND || f.vy < 0) f.vy += 0.45;
  f.y += f.vy; f.x += f.vx;
  if (f.y >= GROUND) {
    if (wasAir && f.vy > 2.5) smoke(f.x, GROUND, '#e6dcc8', 3);
    f.y = GROUND; f.vy = 0;
  }
  f.x = clamp(f.x, STAGE_L, STAGE_R);
  if (f.y >= GROUND && f.state !== 'walk' && f.state !== 'dash') f.vx *= 0.74;
  if (Math.abs(f.vx) < .05) f.vx = 0;
}
function separate(a, b) {
  const d = b.x - a.x;
  // Batas jarak maksimum agar kedua petarung tetap nyaman terlihat di layar meski arena diperlebar!
  const maxDist = W - 64;
  if (Math.abs(d) > maxDist) {
    const pull = (Math.abs(d) - maxDist) / 2 * (d >= 0 ? 1 : -1);
    if (!a.remote) a.x = clamp(a.x + pull, STAGE_L, STAGE_R);
    if (!b.remote) b.x = clamp(b.x - pull, STAGE_L, STAGE_R);
  }
  if (a.y < GROUND - 8 || b.y < GROUND - 8) return;
  const d2 = b.x - a.x;
  if (Math.abs(d2) < 18) {
    const push = (18 - Math.abs(d2)) / 2 * (d2 >= 0 ? 1 : -1);
    if (!a.remote) a.x = clamp(a.x - push, STAGE_L, STAGE_R);
    if (!b.remote) b.x = clamp(b.x + push, STAGE_L, STAGE_R);
  }
}

// ---------- AI ala KOF / Mortal Kombat (Mendukung 4 Tingkat Kesulitan: MUDAH / NORMAL / SULIT / MASTER) ----------
function aiInput(f, opp, diffId) {
  const a = f.ch.ai || { react: [18, 36], block: .35, power: .015, aggr: .65 };
  const d = (typeof getCpuDiffInfo === 'function') ? getCpuDiffInfo(diffId) : { reactMul: 1, blockMul: 1, powerMul: 1, aggrMul: 1, chainProb: 0.62, throwProb: 0.45, superMul: 1, aaMul: 1 };
  const ai = f.aiS || (f.aiS = { cool: Math.round(30 * d.reactMul), blockT: 0, mode: 0, modeT: 0, chain: 0, chargeT: 0 });
  const inp = { l: 0, r: 0, u: 0, d: 0, blk: 0, punch: 0, kick: 0, throw: 0, charge: 0, super: 0, taunt: 0, p1: 0, p2: 0, p3: 0, tapL: 0, tapR: 0 };
  if (f.state === 'ko' || f.state === 'dizzy' || opp.state === 'ko') return inp;
  const dx = opp.x - f.x, dist = Math.abs(dx), dir = sign(dx);

  if (opp.state === 'dizzy') {
    if (dist > 34) { if (dir > 0) inp.r = 1; else inp.l = 1; }
    else if (f.en >= 100) inp.super = 1;
    else { inp.d = 1; inp.punch = 1; }
    return inp;
  }

  ai.cool--; if (ai.blockT > 0) ai.blockT--; if (ai.chargeT > 0) ai.chargeT--;
  if (ai.chain > 0 && (f.state === 'punch' || f.state === 'punch2' || f.state === 'kick') && f.st === 6) {
    ai.chain--;
    if (f.state === 'punch2' && Math.random() < .5) inp.kick = 1;
    else if (f.state === 'kick') inp.kick = 1;
    else inp.punch = 1;
    return inp;
  }

  const threat = ['punch', 'punch2', 'punch3', 'kick', 'kick2', 'uppercut', 'sweep', 'airkick', 'airpunch', 'super'].includes(opp.state) ||
    (opp.state === 'cast' && dist < 95) ||
    projs.some(p => p.owner === opp && p.k !== 'quake' && Math.abs(p.x - f.x) < 88 && sign(p.vx) === sign(f.x - p.x));
  if (threat && ai.blockT <= 0 && Math.random() < Math.min(0.65, a.block * 0.14 * d.blockMul)) ai.blockT = rndi(12, 26);
  if (ai.blockT > 0 && f.y >= GROUND) { inp.blk = 1; if (opp.state === 'sweep') inp.d = 1; return inp; }

  // Lepaskan Jurus Super jika energi cukup & jarak aman!
  if (f.en >= 100 && dist > 60 && dist < 245 && f.y >= GROUND && Math.random() < 0.012 * d.superMul) { inp.super = 1; ai.cool = Math.round(38 * d.reactMul); return inp; }
  // Charge energi sesekali jika jauh sekali
  if (dist > 195 && f.en < 75 && ai.chargeT <= 0 && Math.random() < 0.003 * d.powerMul) ai.chargeT = 26;
  if (ai.chargeT > 0 && dist > 135) { inp.charge = 1; return inp; }

  // Anti-air Uppercut saat lawan melompat mendekat
  if (opp.y < GROUND - 20 && dist < 48 && ai.cool <= 8 && f.y >= GROUND && Math.random() < Math.min(0.45, 0.14 * d.aaMul)) {
    inp.d = 1; inp.punch = 1; ai.cool = Math.max(10, Math.round(rndi(22, 38) * d.reactMul)); return inp;
  }
  const aggr = clamp(a.aggr * d.aggrMul, 0.35, 0.94);
  if (--ai.modeT <= 0) { ai.mode = Math.random() < aggr ? 0 : (Math.random() < .5 ? 1 : 2); ai.modeT = rndi(24, 62); }
  if (ai.mode === 0 && dist > 32) {
    if (dir > 0) inp.r = 1; else inp.l = 1;
    if (dist > 105 && f.dashCool <= 0 && Math.random() < 0.02 * d.aggrMul) { if (dir > 0) inp.tapR = 1; else inp.tapL = 1; f.tapL = dir < 0 ? 10 : 0; f.tapR = dir > 0 ? 10 : 0; }
  } else if (ai.mode === 2 && dist < 120) { if (dir > 0) inp.l = 1; else inp.r = 1; }

  if (ai.cool <= 0 && dist < 44) {
    const r = Math.random();
    if ((opp.state === 'block' || opp.state === 'cblock') && dist < 32 && r < d.throwProb) inp.throw = 1;
    else if (r < 0.34) { inp.punch = 1; ai.chain = Math.random() < d.chainProb ? 2 : (Math.random() < d.chainProb ? 1 : 0); }
    else if (r < 0.60) { inp.kick = 1; ai.chain = Math.random() < d.chainProb ? 1 : 0; }
    else if (r < 0.80) { inp.d = 1; inp.kick = 1; }
    else { inp.d = 1; inp.punch = 1; }
    ai.cool = Math.max(7, Math.round(rndi(a.react[0], a.react[1]) * d.reactMul));
  }
  if ((f.state === 'idle' || f.state === 'walk') && ai.cool < 22) {
    const sm = f.summon || getSummonSkill(f.id);
    if (sm && !(f.sumCd > 0) && f.en >= sm.cost + 10 && dist > 62 && Math.random() < a.power * 0.22 * d.powerMul) {
      inp.p3 = 1; ai.cool = Math.max(22, Math.round(rndi(50, 80) * d.reactMul)); return inp;
    }
    for (let i = 0; i < 2; i++) {
      const p = f.powers[i];
      if (!p || f.en < p.cost || (f.skillCd && f.skillCd[i] > 0) || Math.random() > a.power * 0.65 * d.powerMul) continue;
      const melee = p.id === 'garuda' || p.id === 'naga' || p.id === 'kabut';
      const ok = p.id === 'tameng' ? f.hp < f.maxhp * .65 : melee ? dist < 92 : (p.id === 'gempa' || p.id === 'bayangan') ? dist < 135 : dist > 38;
      if (ok) { inp[i ? 'p2' : 'p1'] = 1; ai.cool = Math.max(14, Math.round(rndi(30, 50) * d.reactMul)); break; }
    }
  }
  if (Math.random() < .006 * d.aggrMul && dist > 48 && f.y >= GROUND) inp.u = 1;
  if (f.y < GROUND - 16 && dist < 46 && Math.random() < 0.08 * d.aggrMul) inp.kick = 1;
  return inp;
}

// ---------- gambar petarung 2D Pixel Art KOF + aura jurus spesial + slash arc ----------
function drawFighter(f) {
  const lift = Math.max(0, GROUND - f.y);
  const sw = Math.max(12, 24 - lift * 0.14);
  // Bayangan elips lantai 3D (melebar mengikuti panjang tubuh saat K.O. 3D — bersih tanpa cincin bulatan!)
  const isKOState = f.state === 'ko' || f.state === 'knockdown';
  const koGroundFactor = isKOState ? clamp((f.st - 8) / 14, 0, 1) * Math.max(0, 1 - lift / 28) : 0;
  const shadowRx = lerp(sw, 52, koGroundFactor);
  const shadowRy = lerp(4.5, 8.2, koGroundFactor);
  G.fillStyle = 'rgba(0,0,0,' + Math.max(0.18, (0.44 - koGroundFactor * 0.08) - lift * 0.004) + ')';
  G.beginPath(); G.ellipse(Math.round(f.x), GROUND + 2, shadowRx, shadowRy, 0, 0, Math.PI * 2); G.fill();

  // Aura CHARGE KI partikel vertikal menyala di belakang tubuh (tanpa bulatan/cincin!)
  if (f.state === 'charge') {
    G.save();
    for (let i = 0; i < 4; i++) {
      const h = 44 + Math.sin(tick * 0.45 + i * 1.7) * 14;
      G.globalAlpha = 0.34; G.fillStyle = i % 2 ? '#58e2ff' : '#ffe048';
      G.fillRect(Math.round(f.x + (i - 1.5) * 9 - 3), Math.round(f.y - h), 6, Math.round(h));
    }
    G.restore();
  }

  // Garis Kecepatan Dash & Serangan Berat (tanpa bulatan atau garis bulat!)
  if (f.state === 'dash' || f.state === 'punch3' || f.state === 'kick2' || f.state === 'uppercut') {
    const dCol = (CH[f.id] && CH[f.id].superCols && CH[f.id].superCols[0]) || '#78e8ff';
    G.save(); G.globalCompositeOperation = 'lighter'; G.globalAlpha = 0.52;
    G.strokeStyle = dCol; G.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      const sy = f.y - 22 - i * 18;
      G.beginPath(); G.moveTo(f.x - f.face * 10, sy); G.lineTo(f.x - f.face * (34 + i * 8), sy); G.stroke();
    }
    G.restore();
  }

  // Efek Sprite VFX 32-Bit KOF untuk Skill Tubuh (Tendangan Garuda, Pukulan Naga Emas, Kabut Siluman)!
  if (f.state === 'cast' && f.pw) {
    if (f.pw.id === 'garuda') {
      const sc = 1 + Math.sin(tick * 0.5) * 0.08;
      drawVfxCentered('garuda', f.x + f.face * 10, f.y - 44, 96 * sc, 78 * sc, { flip: f.face, alpha: 0.92 });
    } else if (f.pw.id === 'naga') {
      const sc = Math.min(1.1, 0.5 + f.st * 0.05);
      drawVfxCentered('naga', f.x + f.face * 8, f.y - 46, 68 * sc, 98 * sc, { flip: f.face, alpha: 0.95 });
    } else if (f.pw.id === 'kabut') {
      const sc = 1 + Math.sin(tick * 0.45) * 0.12;
      drawVfxCentered('kabut', f.x, f.y - 42, 86 * sc, 62 * sc, { flip: f.face, alpha: 0.88 });
    } else if (f.pw.id === 'besi') {
      const sc = 0.92 + Math.sin(tick * 0.5) * 0.10;
      drawVfxCentered('besi', f.x + f.face * 24, f.y - 48, 92 * sc, 68 * sc, { flip: f.face, alpha: 0.96 });
    } else if (f.pw.id === 'tongkrong') {
      const sc = 0.98 + Math.sin(tick * 0.6) * 0.10;
      drawVfxCentered('tongkrong', f.x + f.face * 22, f.y - 44, 96 * sc, 82 * sc, { flip: f.face, alpha: 0.95 });
    } else if (f.pw.id === 'santuy') {
      const sc = 0.92 + Math.sin(tick * 0.35) * 0.08;
      drawVfxCentered('santuy', f.x, f.y - 46, 98 * sc, 90 * sc, { flip: f.face, alpha: 0.92 });
    }
  }

  const flash = f.flash > 0 && (f.flash > 10 || f.flash % 4 < 2);
  const alpha = f.invuln > 0 && f.state !== 'hurt' && tick % 4 < 2 ? .55 : 1;
  if (!f._anim) f._anim = { sx: 1, sy: 1, ox: 0, oy: 0, rot: 0, skx: 0, lastFace: f.face || 1, oldFace: f.face || 1, turnProg: 1, clothLag: 0, walkPh: 0, landSquash: 0, wasAir: false, curKey: '', prevFrame: null, blend: 1, lastTick: -1 };
  drawKofSprite(f.id, f.x, f.y, f.face, f.state, f.st, { flash, alpha, y: f.y, vy: f.vy, seed: f.seed, vx: f.vx, pw: f.pw, h: 92, anim: f._anim });

  // Efek Sprite VFX 32-Bit KOF untuk Tonjok, Tendang, Uppercut, & Sapuan (100% serasi art style game!)
  const a = ATK[f.state];
  if (a && f.st >= a.s && f.st <= a.e + 1) {
    const prog = (f.st - a.s) / Math.max(1, a.e - a.s + 1);
    const fadeA = prog < 0.7 ? 0.92 : Math.max(0.2, 1 - (prog - 0.7) / 0.3);
    const pop = 0.85 + Math.sin(Math.min(1, prog) * Math.PI) * 0.22;
    if (f.state === 'punch' || f.state === 'punch2' || f.state === 'punch3' || f.state === 'airpunch') {
      const sz = f.state === 'punch3' ? 1.15 : (f.state === 'punch2' ? 0.96 : 0.82);
      drawVfxCentered('melee_punch', f.x + f.face * 48, f.y - 68, 44 * sz * pop, 24 * sz * pop, { flip: f.face, alpha: fadeA });
    } else if (f.state === 'kick' || f.state === 'kick2' || f.state === 'airkick') {
      const sz = f.state === 'kick2' ? 1.12 : 0.96;
      drawVfxCentered('melee_kick', f.x + f.face * 36, f.y - 66, 34 * sz * pop, 64 * sz * pop, { flip: f.face, alpha: fadeA });
    } else if (f.state === 'uppercut') {
      drawVfxCentered('melee_upper', f.x + f.face * 26, f.y - 72, 54 * pop, 66 * pop, { flip: f.face, alpha: fadeA });
    } else if (f.state === 'sweep') {
      drawVfxCentered('melee_sweep', f.x + f.face * 30, f.y - 11, 62 * pop, 21 * pop, { flip: f.face, alpha: fadeA });
    }
  }

  // Tameng Batik Mandala 32-Bit KOF Berputar!
  if (f.shield > 0) {
    const rad = 84 + Math.sin(tick * 0.18) * 4;
    const al = f.shield < 60 && tick % 6 < 3 ? 0.35 : 0.78;
    if (!drawVfxCentered('tameng', f.x, f.y - 44, rad, rad * 0.88, { rot: tick * 0.035, alpha: al })) {
      G.save(); G.strokeStyle = '#ffd858'; G.lineWidth = 2.4; G.globalAlpha = al;
      G.beginPath(); G.arc(f.x, f.y - 44, 34, 0, Math.PI * 2); G.stroke(); G.restore();
    }
  }

  if (f.state === 'dizzy') {
    for (let i = 0; i < 3; i++) {
      const ang = tick * 0.14 + i * (Math.PI * 2 / 3);
      R('#ffe83a', f.x + Math.cos(ang) * 14 - 1, f.y - 84 + Math.sin(ang) * 4, 3.5, 3.5);
    }
  }
  if (f.tauntT > 0 && f.tauntMsg && typeof drawBubble === 'function') {
    drawBubble(f.x, f.y - 84, f.ch.name, f.tauntMsg);
  }
}
