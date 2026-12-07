'use strict';
// ===== CORE: util, input, audio, teks =====
const W = 480, H = 270, GROUND = 242;
const cv = document.getElementById('game');
const ctx = (cv.getContext && (cv.getContext('2d', { alpha: false, desynchronized: true }) || cv.getContext('2d', { alpha: false }) || cv.getContext('2d')));
const UI_SCALE = (cv.width && cv.width >= W * 2) ? cv.width / W : 1;
if (ctx) ctx.imageSmoothingEnabled = false;
let G = ctx; // konteks gambar aktif (bisa offscreen)

const shellEl = document.getElementById('shell');
const wrapEl = document.getElementById('wrap');
function fit() {
  const vv = typeof window !== 'undefined' && window.visualViewport;
  const vw = Math.round((vv && vv.width) || (document.documentElement && document.documentElement.clientWidth) || innerWidth || W);
  const vh = Math.round((vv && vv.height) || (document.documentElement && document.documentElement.clientHeight) || innerHeight || H);
  const s = Math.min(vw / W, vh / H);
  let w = Math.floor(W * s), h = Math.floor(H * s);
  // Di Android/iOS landscape, perlebar area bezel kiri-kanan (~12.5% per sisi) secara proporsional tanpa bar hitam atas-bawah!
  const mob = typeof isMobileUI === 'function' ? isMobileUI() : false;
  if (mob && vw > vh && vw / vh >= 1.55) {
    const minSide = Math.round(vw * 0.125);
    const targetW = vw - minSide * 2;
    const minSafeW = Math.floor(w * 0.86);
    if (targetW < w) {
      w = Math.max(minSafeW, targetW);
      h = vh;
    }
  }
  if (wrapEl && wrapEl.style) { wrapEl.style.width = w + 'px'; wrapEl.style.height = h + 'px'; }
  else if (cv && cv.style) { cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
  const showSide = (vw - w) >= 12;
  if (shellEl && shellEl.classList) shellEl.classList.toggle('no-bezel', !showSide);
  if (wrapEl && wrapEl.classList) wrapEl.classList.toggle('has-bezel', showSide);
}
addEventListener('resize', fit);
addEventListener('orientationchange', () => { fit(); setTimeout(fit, 140); setTimeout(fit, 360); });
if (typeof window !== 'undefined' && window.visualViewport && window.visualViewport.addEventListener) {
  window.visualViewport.addEventListener('resize', fit);
}
fit();

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const rndi = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const sign = v => v < 0 ? -1 : 1;
const lerp = (a, b, t) => a + (b - a) * t;
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hex2rgb(h) {
  if (h[0] === 'r') return h.match(/\d+/g).slice(0, 3).map(Number);
  const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255];
}
function mix(c1, c2, t) {
  const a = hex2rgb(c1), b = hex2rgb(c2);
  return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';
}
const _shadeCache = {};
function shade(c, kind) { // 'd' gelap, 'D' sangat gelap, 'l' terang
  const k = c + kind; if (_shadeCache[k]) return _shadeCache[k];
  return _shadeCache[k] = kind === 'l' ? mix(c, '#ffffff', .32) : kind === 'D' ? mix(c, '#0a0614', .62) : mix(c, '#0a0614', .3);
}
function R(c, x, y, w, h) { G.fillStyle = c; G.fillRect(Math.round(x), Math.round(y), w, h); }
function build(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const old = G; G = c.getContext('2d'); G.imageSmoothingEnabled = false;
  fn(); G = old; return c;
}

// ---- teks & bentuk UI mobile HD ----
const FONT = "'Press Start 2P','Courier New',monospace";
const UIFONT = "800 {s}px 'Segoe UI',system-ui,sans-serif";
function T(s, x, y, size, col, align, sh) {
  size = size || 8; col = col || '#fff'; align = align || 'left';
  G.font = size + 'px ' + FONT; G.textAlign = align; G.textBaseline = 'top';
  x = Math.round(x); y = Math.round(y);
  if (sh !== null) { G.fillStyle = sh || 'rgba(0,0,0,.85)'; G.fillText(s, x + 1, y + 1); }
  G.fillStyle = col; G.fillText(s, x, y);
}
function TU(s, x, y, size, col, align, sh) {
  size = size || 9; col = col || '#fff'; align = align || 'left';
  G.font = UIFONT.replace('{s}', size); G.textAlign = align; G.textBaseline = 'top';
  if (sh !== null) { G.fillStyle = sh || 'rgba(0,0,0,.78)'; G.fillText(s, x + 1, y + 1); }
  G.fillStyle = col; G.fillText(s, x, y);
}
function RR(col, x, y, w, h, r, stroke, sw) {
  r = Math.min(r || 4, w / 2, h / 2);
  G.beginPath(); G.moveTo(x + r, y); G.lineTo(x + w - r, y); G.quadraticCurveTo(x + w, y, x + w, y + r);
  G.lineTo(x + w, y + h - r); G.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  G.lineTo(x + r, y + h); G.quadraticCurveTo(x, y + h, x, y + h - r);
  G.lineTo(x, y + r); G.quadraticCurveTo(x, y, x + r, y); G.closePath();
  if (col) { G.fillStyle = col; G.fill(); }
  if (stroke) { G.strokeStyle = stroke; G.lineWidth = sw || 1.2; G.stroke(); }
}
function TW(s, size) { ctx.font = size + 'px ' + FONT; return ctx.measureText(s).width; }
function TWU(s, size) { ctx.font = UIFONT.replace('{s}', size); return ctx.measureText(s).width; }
function wrap(s, size, maxw) {
  const words = s.split(' '), lines = []; let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (TW(t, size) > maxw && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur); return lines;
}
function wrapUI(s, size, maxw) {
  const words = String(s || '').split(' '), lines = []; let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (TWU(t, size) > maxw && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur); return lines;
}
if (document.fonts && document.fonts.load) document.fonts.load("8px 'Press Start 2P'");

// ---- input ----
const keys = {}, pressed = {};
const K = {
  left: ['KeyA', 'ArrowLeft', 'T_left'], right: ['KeyD', 'ArrowRight', 'T_right'],
  up: ['KeyW', 'ArrowUp', 'T_up'], down: ['KeyS', 'ArrowDown', 'T_down'],
  punch: ['KeyJ', 'KeyZ', 'T_punch'], kick: ['KeyK', 'KeyX', 'T_kick'],
  block: ['KeyL', 'ShiftLeft', 'ShiftRight', 'KeyB', 'T_block'],
  throw: ['KeyH', 'T_throw'],
  charge: ['KeyQ', 'T_charge'],
  super: ['KeyF', 'KeyR', 'T_super'],
  taunt: ['KeyT', 'T_taunt'],
  p1: ['KeyU', 'KeyC', 'T_p1'], p2: ['KeyI', 'KeyV', 'T_p2'], p3: ['KeyO', 'KeyB', 'T_p3'],
  fin: ['KeyG', 'KeyX', 'T_fin'],
  ok: ['Enter', 'Space', 'T_ok'], talk: ['KeyE', 'Enter', 'Space', 'T_ok'],
  back: ['Escape', 'T_back'], mute: ['KeyM'], nextbgm: ['KeyN']
};
const held = a => K[a].some(c => keys[c]);
const hit = a => K[a].some(c => pressed[c]);
addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
    if (e.code === 'Escape' && e.target.blur) e.target.blur();
    return;
  }
  if (!keys[e.code]) pressed[e.code] = true;
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  initAudio();
});
addEventListener('keyup', e => { keys[e.code] = false; });

const roomUiEl = document.getElementById('room-ui');
const roomInputEl = document.getElementById('room-code-input');
let _roomSubmitCb = null;
if (roomInputEl && roomInputEl.addEventListener) {
  roomInputEl.addEventListener('input', () => {
    roomInputEl.value = roomInputEl.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  });
  roomInputEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' && _roomSubmitCb) { e.preventDefault(); _roomSubmitCb(roomInputEl.value); }
  });
}
function setRoomInputUI(show, initCode, onSubmit) {
  _roomSubmitCb = show ? (onSubmit || null) : null;
  if (roomUiEl && roomUiEl.classList) roomUiEl.classList.toggle('show', !!show);
  if (roomInputEl) {
    if (show) {
      if (initCode != null) roomInputEl.value = String(initCode).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      setTimeout(() => { try { roomInputEl.focus(); } catch (e) { } }, 60);
    } else {
      try { roomInputEl.blur(); } catch (e) { }
    }
  }
}
function getRoomInputVal() {
  return roomInputEl ? String(roomInputEl.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) : '';
}

const nameUiEl = document.getElementById('name-ui');
const nameInputEl = document.getElementById('pvp-name-input');
const nameErrEl = document.getElementById('pvp-name-err');
const nameSaveEl = document.getElementById('pvp-name-save');
const nameCancelEl = document.getElementById('pvp-name-cancel');
let _nameSubmitCb = null;
let _nameCancelCb = null;
function cleanUsername(s) {
  return String(s || '').replace(/[^A-Za-z0-9 _-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
}
function getPlayerName() {
  try { return cleanUsername(localStorage.getItem('laga_pvp_name') || ''); } catch (e) { return ''; }
}
function getPlayerId() {
  try {
    let id = String(localStorage.getItem('laga_pvp_uid') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
    if (id.length < 6) {
      id = 'NM' + String(10000 + Math.floor(Math.random() * 89999));
      localStorage.setItem('laga_pvp_uid', id);
    }
    return id;
  } catch (e) { return 'NM10001'; }
}
function savePlayerName(n) {
  const c = cleanUsername(n);
  if (c.length < 3) return '';
  try { localStorage.setItem('laga_pvp_name', c); } catch (e) { }
  if (typeof Net !== 'undefined' && Net.isOpen && Net.isOpen() && Net.registerSelf) Net.registerSelf();
  return c;
}
const MAX_FRIENDS = 30;
function getFriends() {
  try {
    const raw = JSON.parse(localStorage.getItem('laga_pvp_friends') || '[]');
    return Array.isArray(raw) ? raw.filter(f => f && f.uid).slice(0, MAX_FRIENDS) : [];
  } catch (e) { return []; }
}
function saveFriends(list) {
  try { localStorage.setItem('laga_pvp_friends', JSON.stringify((list || []).slice(0, MAX_FRIENDS))); } catch (e) { }
}
function isFriend(uid) {
  const u = String(uid || '').toUpperCase();
  if (!u) return false;
  return getFriends().some(f => f.uid === u);
}
function addFriendLocal(info, silent) {
  if (!info || !info.uid) return false;
  const uid = String(info.uid).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  if (!uid || uid === getPlayerId()) return false;
  const list = getFriends();
  const idx = list.findIndex(f => f.uid === uid);
  if (idx < 0 && list.length >= MAX_FRIENDS) return false;
  const rec = { uid, name: cleanUsername(info.name || '') || uid, ch: info.ch || 'ayu', addedAt: Date.now() };
  if (idx >= 0) list[idx] = Object.assign({}, list[idx], rec);
  else list.unshift(rec);
  saveFriends(list);
  if (!silent && typeof Net !== 'undefined' && Net.isOpen && Net.isOpen()) {
    Net.send({ t: 'friend_add', toUid: uid, uid: getPlayerId(), name: getPlayerName() || 'PENANTANG' });
  }
  return true;
}
function removeFriendLocal(uid) {
  const u = String(uid || '').toUpperCase();
  saveFriends(getFriends().filter(f => f.uid !== u));
}

// ===== UI MODAL TEMAN, SISTEM SLOT RAPI, CARI USERNAME/ID & UNDANGAN MABAR =====
const frUiEl = document.getElementById('friends-ui');
const frCloseEl = document.getElementById('fr-close-btn');
const frMyNameEl = document.getElementById('fr-my-name');
const frMyIdEl = document.getElementById('fr-my-id');
const frCopyIdEl = document.getElementById('fr-copy-id');
const frTabListEl = document.getElementById('fr-tab-list');
const frTabSearchEl = document.getElementById('fr-tab-search');
const frSearchBoxEl = document.getElementById('fr-search-box');
const frSearchInEl = document.getElementById('fr-search-input');
const frSearchBtnEl = document.getElementById('fr-search-btn');
const frMsgEl = document.getElementById('fr-msg');
const frPanelListEl = document.getElementById('fr-panel-list');
const frPanelSearchEl = document.getElementById('fr-panel-search');
const frOnlineSumEl = document.getElementById('fr-online-summary');
const frSlotCapEl = document.getElementById('fr-slot-cap');
const frResCountEl = document.getElementById('fr-res-count');
const frResListEl = document.getElementById('fr-res-list');
const frListEl = document.getElementById('fr-list');
const frCountEl = document.getElementById('fr-count');
const invUiEl = document.getElementById('invite-ui');
const invNameEl = document.getElementById('inv-name');
const invUidEl = document.getElementById('inv-uid');
const invChEl = document.getElementById('inv-ch');
const invCodeEl = document.getElementById('inv-code');
const invStageEl = document.getElementById('inv-stage');
const invAvatarEl = document.getElementById('inv-avatar');
const invCloseEl = document.getElementById('inv-close');
const invTimerFillEl = document.getElementById('inv-timer-fill');
const invAcceptEl = document.getElementById('inv-accept');
const invDeclineEl = document.getElementById('inv-decline');

let _frStatusMap = {};
let _frSearchResults = [];
let _frHeroId = 'ayu';
let _frOnInviteMabar = null;
let _pendingInvite = null;
let _onAcceptInviteCb = null;
let _frActiveTab = 'list'; // 'list' | 'search'
let _frLastAddedUid = '';

function setFriendsMsg(txt, isErr) {
  if (!frMsgEl) return;
  frMsgEl.textContent = txt || '';
  if (frMsgEl.classList) frMsgEl.classList.toggle('err', !!isErr);
}
function setFriendsTab(tab) {
  _frActiveTab = tab === 'search' ? 'search' : 'list';
  if (frTabListEl && frTabListEl.classList) frTabListEl.classList.toggle('active', _frActiveTab === 'list');
  if (frTabSearchEl && frTabSearchEl.classList) frTabSearchEl.classList.toggle('active', _frActiveTab === 'search');
  if (frSearchBoxEl && frSearchBoxEl.style) frSearchBoxEl.style.display = _frActiveTab === 'search' ? 'flex' : 'none';
  if (frPanelListEl && frPanelListEl.style) frPanelListEl.style.display = _frActiveTab === 'list' ? 'block' : 'none';
  if (frPanelSearchEl && frPanelSearchEl.style) frPanelSearchEl.style.display = _frActiveTab === 'search' ? 'block' : 'none';
  if (_frActiveTab === 'search') {
    setFriendsMsg(_frSearchResults.length ? ('Ditemukan ' + _frSearchResults.length + ' pemain.') : 'Ketik Username atau ID Player, lalu tekan CARI.', false);
  }
  renderFriendsUI();
}
function _getFriendRank(u) {
  const st = _frStatusMap[u.uid] || u;
  if (st.online && !st.inMatch) return 0; // Online & siap mabar paling atas
  if (st.online && st.inMatch) return 1;  // Dalam laga di tengah
  return 2;                               // Offline di bawah
}
function _makeFriendRow(u, isSearch, slotNum) {
  const st = _frStatusMap[u.uid] || u;
  const isOn = !!st.online;
  const isBusy = !!st.inMatch;
  const dispName = (st.name || u.name || u.uid);
  const chId = st.ch || u.ch || '';
  const chName = (typeof CH !== 'undefined' && CH[chId] && CH[chId].name) ? CH[chId].name : '';

  const row = document.createElement('div');
  row.className = 'fr-slot' + (isBusy ? ' busy' : (isOn ? ' on' : '')) + (!isSearch && _frLastAddedUid === u.uid ? ' just-added' : '');

  // Kolom 1: Badge Nomor Slot (#01, #02, ...) + titik indikator status
  const numBox = document.createElement('div');
  numBox.className = 'fr-num';
  numBox.textContent = String(slotNum).padStart(2, '0');
  const dot = document.createElement('span');
  dot.className = 'fr-dot' + (isBusy ? ' busy' : (isOn ? ' on' : ''));
  numBox.appendChild(dot);

  // Kolom 2: Info Pemain (Baris 1: Nama + Chip ID | Baris 2: Pill Status + Petarung)
  const info = document.createElement('div');
  info.className = 'fr-info';
  const topRow = document.createElement('div');
  topRow.className = 'fr-top-row';
  const nm = document.createElement('span');
  nm.className = 'fr-name';
  nm.textContent = dispName;
  const idChip = document.createElement('span');
  idChip.className = 'fr-uid-chip';
  idChip.textContent = u.uid;
  topRow.appendChild(nm); topRow.appendChild(idChip);

  const sub = document.createElement('div');
  sub.className = 'fr-sub';
  const stPill = document.createElement('span');
  stPill.className = 'fr-st-pill' + (isBusy ? ' busy' : (isOn ? ' on' : ''));
  stPill.textContent = isBusy ? 'DALAM LAGA' : (isOn ? 'ONLINE' : 'OFFLINE');
  sub.appendChild(stPill);
  if (chName) {
    const chTxt = document.createElement('span');
    chTxt.textContent = '• ' + chName;
    sub.appendChild(chTxt);
  }
  info.appendChild(topRow); info.appendChild(sub);

  // Kolom 3: Aksi Teratur Rata Kanan
  const acts = document.createElement('div');
  acts.className = 'fr-acts';
  if (isSearch) {
    const already = isFriend(u.uid);
    const bAdd = document.createElement('button');
    bAdd.type = 'button'; bAdd.className = 'fr-btn ' + (already ? 'added' : 'add');
    bAdd.textContent = already ? '✓ TEMAN' : '+ TAMBAH';
    bAdd.disabled = already;
    bAdd.onclick = () => {
      const ok = addFriendLocal({ uid: u.uid, name: dispName, ch: chId || 'ayu' });
      if (!ok) {
        setFriendsMsg('Slot Daftar Teman penuh (maks ' + MAX_FRIENDS + ' slot)!', true);
        return;
      }
      _frLastAddedUid = u.uid;
      setFriendsMsg(dispName + ' (' + u.uid + ') masuk ke Slot Daftar Teman!', false);
      setFriendsTab('list');
    };
    acts.appendChild(bAdd);
  }
  const bMab = document.createElement('button');
  bMab.type = 'button'; bMab.className = 'fr-btn mabar';
  bMab.textContent = '⚔ MABAR';
  bMab.disabled = !isOn || isBusy;
  bMab.onclick = () => {
    if (!isOn || isBusy) return;
    if (_frOnInviteMabar) {
      closeFriendsUI();
      _frOnInviteMabar(u.uid, dispName);
    }
  };
  acts.appendChild(bMab);
  if (!isSearch) {
    const bDel = document.createElement('button');
    bDel.type = 'button'; bDel.className = 'fr-btn del';
    bDel.textContent = '✕';
    bDel.title = 'Hapus dari Slot Teman';
    bDel.onclick = () => {
      removeFriendLocal(u.uid);
      if (_frLastAddedUid === u.uid) _frLastAddedUid = '';
      setFriendsMsg(dispName + ' dihapus dari Daftar Teman.', false);
      renderFriendsUI();
    };
    acts.appendChild(bDel);
  }
  row.appendChild(numBox); row.appendChild(info); row.appendChild(acts);
  return row;
}
function renderFriendsUI() {
  if (!frListEl) return;
  if (frMyNameEl) frMyNameEl.textContent = getPlayerName() || 'PENANTANG';
  if (frMyIdEl) frMyIdEl.textContent = getPlayerId();
  const friends = getFriends().slice().sort((a, b) => {
    const ra = _getFriendRank(a), rb = _getFriendRank(b);
    if (ra !== rb) return ra - rb;
    return String(a.name || a.uid).localeCompare(String(b.name || b.uid));
  });
  const onCnt = friends.filter(f => { const s = _frStatusMap[f.uid]; return s && s.online; }).length;
  if (frCountEl) frCountEl.textContent = String(friends.length);
  if (frOnlineSumEl) frOnlineSumEl.textContent = 'ONLINE: ' + onCnt + '  •  OFFLINE: ' + (friends.length - onCnt);
  if (frSlotCapEl) frSlotCapEl.textContent = friends.length + ' / ' + MAX_FRIENDS + ' SLOT';

  frListEl.innerHTML = '';
  if (!friends.length) {
    const em = document.createElement('div');
    em.className = 'fr-empty';
    em.textContent = 'Belum ada teman di slot. Tekan tab CARI untuk mencari lewat Username / ID Player, atau tambah lawan saat Random Match!';
    frListEl.appendChild(em);
    const goSearch = document.createElement('button');
    goSearch.type = 'button'; goSearch.className = 'fr-btn add';
    goSearch.style.cssText = 'margin-top:8px;padding:7px 14px;';
    goSearch.textContent = '\ud83d\udd0d CARI TEMAN';
    goSearch.onclick = () => setFriendsTab('search');
    em.appendChild(document.createElement('br'));
    em.appendChild(goSearch);
  } else {
    friends.forEach((f, idx) => frListEl.appendChild(_makeFriendRow(f, false, idx + 1)));
  }

  if (frResListEl) {
    if (frResCountEl) frResCountEl.textContent = _frSearchResults.length + ' DITEMUKAN';
    frResListEl.innerHTML = '';
    if (!_frSearchResults.length) {
      const em2 = document.createElement('div');
      em2.className = 'fr-empty';
      em2.textContent = 'Hasil pencarian akan muncul di sini. Ketik Username atau ID Player (contoh: NM48291) lalu tekan CARI.';
      frResListEl.appendChild(em2);
    } else {
      _frSearchResults.forEach((u, idx) => frResListEl.appendChild(_makeFriendRow(u, true, idx + 1)));
    }
  }
}
function requestFriendsStatus() {
  if (typeof Net === 'undefined' || !Net.isOpen || !Net.isOpen()) return;
  const uids = getFriends().map(f => f.uid);
  if (uids.length) Net.send({ t: 'friends_status', uids });
}
function doFriendSearch() {
  const q = frSearchInEl ? String(frSearchInEl.value || '').trim() : '';
  if (q.length < 2) {
    _frSearchResults = [];
    setFriendsMsg('Ketik minimal 2 karakter Username atau ID Player dulu, lalu tekan CARI.', true);
    renderFriendsUI();
    return;
  }
  if (typeof Net === 'undefined' || !Net.isOpen || !Net.isOpen()) {
    setFriendsMsg('Menghubungkan ke server online...', true);
    if (typeof Net !== 'undefined' && Net.connect) {
      Net.connect(() => {
        setFriendsMsg('Terhubung! Mencari pemain...', false);
        Net.send({ t: 'search_user', q });
        requestFriendsStatus();
      }, () => setFriendsMsg('Gagal terhubung ke server online.', true));
    }
    return;
  }
  setFriendsMsg(('Mencari "' + q + '"...'), false);
  Net.send({ t: 'search_user', q });
}
function openFriendsUI(heroId, onInviteMabar) {
  _frHeroId = heroId || 'ayu';
  _frOnInviteMabar = onInviteMabar || null;
  _frSearchResults = [];
  _frLastAddedUid = '';
  setFriendsMsg('', false);
  if (frSearchInEl) frSearchInEl.value = '';
  setFriendsTab('list');
  if (frUiEl && frUiEl.classList) frUiEl.classList.add('show');
  if (typeof Net !== 'undefined') {
    if (Net.isOpen && Net.isOpen()) {
      Net.registerSelf(_frHeroId);
      requestFriendsStatus();
    } else if (Net.whenReady) {
      Net.whenReady(() => {
        Net.registerSelf(_frHeroId);
        requestFriendsStatus();
      }, () => setFriendsMsg('Server online belum tersambung.', true));
    }
  }
}
function closeFriendsUI() {
  if (frUiEl && frUiEl.classList) frUiEl.classList.remove('show');
  if (frSearchInEl) { try { frSearchInEl.blur(); } catch (e) { } }
}
function isFriendsUIOpen() {
  return !!(frUiEl && frUiEl.classList && frUiEl.classList.contains('show'));
}
const INV_TTL_MS = 20000;
let _invTimerId = null, _invDeadline = 0;
function _sendInviteDecline(inv) {
  if (inv && inv.code && typeof Net !== 'undefined' && Net.isOpen && Net.isOpen()) {
    Net.send({ t: 'mabar_decline', code: inv.code, toUid: inv.fromUid });
  }
}
function showIncomingInvite(inv, onAccept) {
  if (_pendingInvite && _pendingInvite.code !== inv.code) _sendInviteDecline(_pendingInvite);
  _pendingInvite = inv;
  _onAcceptInviteCb = onAccept || _onAcceptInviteCb;
  if (!invUiEl) return;
  const nm = String(inv.fromName || 'Teman');
  if (invNameEl) invNameEl.textContent = nm;
  if (invAvatarEl) invAvatarEl.textContent = nm.charAt(0) || '?';
  if (invUidEl) invUidEl.textContent = inv.fromUid || '-';
  const chName = (typeof CH !== 'undefined' && CH[inv.fromCh] && CH[inv.fromCh].name) ? CH[inv.fromCh].name : '';
  if (invChEl) invChEl.textContent = chName ? ('main sebagai ' + chName) : 'mengajakmu bertarung';
  if (invCodeEl) invCodeEl.textContent = inv.code;
  let stg = 'ARENA ACAK';
  if (typeof inv.stage === 'number' && inv.stage >= 0 && typeof STAGE_LIST !== 'undefined' && STAGE_LIST[inv.stage]) {
    stg = (typeof STAGE_SHORT !== 'undefined' && STAGE_SHORT[STAGE_LIST[inv.stage]]) || String(STAGE_LIST[inv.stage]).toUpperCase();
  }
  if (invStageEl) invStageEl.textContent = stg;
  if (invUiEl.classList) invUiEl.classList.add('show');
  if (_invTimerId) clearInterval(_invTimerId);
  _invDeadline = Date.now() + INV_TTL_MS;
  if (invTimerFillEl && invTimerFillEl.style) invTimerFillEl.style.width = '100%';
  _invTimerId = setInterval(() => {
    const left = _invDeadline - Date.now();
    if (invTimerFillEl && invTimerFillEl.style) invTimerFillEl.style.width = Math.max(0, Math.min(100, left / INV_TTL_MS * 100)) + '%';
    if (left <= 0) {
      const exp = _pendingInvite;
      hideIncomingInvite();
      _sendInviteDecline(exp);
    }
  }, 100);
}
function hideIncomingInvite() {
  _pendingInvite = null;
  if (_invTimerId) { clearInterval(_invTimerId); _invTimerId = null; }
  if (invUiEl && invUiEl.classList) invUiEl.classList.remove('show');
}
function setInviteAcceptHandler(fn) { _onAcceptInviteCb = fn || null; }

if (frCloseEl && frCloseEl.addEventListener) frCloseEl.addEventListener('click', e => { e.stopPropagation(); closeFriendsUI(); });
if (frTabListEl && frTabListEl.addEventListener) frTabListEl.addEventListener('click', e => { e.stopPropagation(); setFriendsTab('list'); requestFriendsStatus(); });
if (frTabSearchEl && frTabSearchEl.addEventListener) frTabSearchEl.addEventListener('click', e => { e.stopPropagation(); setFriendsTab('search'); });
if (frSearchBtnEl && frSearchBtnEl.addEventListener) frSearchBtnEl.addEventListener('click', e => { e.stopPropagation(); doFriendSearch(); });
if (frSearchInEl && frSearchInEl.addEventListener) {
  frSearchInEl.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') { e.preventDefault(); doFriendSearch(); }
    else if (e.key === 'Escape') { e.preventDefault(); closeFriendsUI(); }
  });
  frSearchInEl.addEventListener('pointerdown', e => e.stopPropagation());
}
if (frCopyIdEl && frCopyIdEl.addEventListener) {
  frCopyIdEl.addEventListener('click', e => {
    e.stopPropagation();
    const myId = getPlayerId();
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(myId); } catch (err) { }
    setFriendsMsg('ID Player ' + myId + ' disalin! Bagikan ke temanmu.', false);
  });
}
if (invAcceptEl && invAcceptEl.addEventListener) {
  invAcceptEl.addEventListener('click', e => {
    e.stopPropagation();
    const inv = _pendingInvite;
    hideIncomingInvite();
    closeFriendsUI();
    if (inv && _onAcceptInviteCb) _onAcceptInviteCb(inv);
  });
}
if (invDeclineEl && invDeclineEl.addEventListener) {
  invDeclineEl.addEventListener('click', e => {
    e.stopPropagation();
    const inv = _pendingInvite;
    hideIncomingInvite();
    _sendInviteDecline(inv);
  });
}
if (invCloseEl && invCloseEl.addEventListener) {
  invCloseEl.addEventListener('click', e => {
    e.stopPropagation();
    const inv = _pendingInvite;
    hideIncomingInvite();
    _sendInviteDecline(inv);
  });
}
function handleSocialMessage(m) {
  if (!m) return;
  if (m.t === 'search_res') {
    _frSearchResults = Array.isArray(m.list) ? m.list : [];
    for (const u of _frSearchResults) _frStatusMap[u.uid] = u;
    if (isFriendsUIOpen()) {
      if (_frActiveTab === 'search') {
        setFriendsMsg(_frSearchResults.length ? ('Ditemukan ' + _frSearchResults.length + ' pemain.') : 'Pemain tidak ditemukan. Pastikan ID/Username benar atau pemain sedang online.', !_frSearchResults.length);
      }
      renderFriendsUI();
    }
  } else if (m.t === 'friends_res' && m.map) {
    Object.assign(_frStatusMap, m.map);
    const list = getFriends();
    let changed = false;
    for (const f of list) {
      const live = m.map[f.uid];
      if (live && live.name && live.name !== f.name) { f.name = live.name; changed = true; }
      if (live && live.ch && live.ch !== f.ch) { f.ch = live.ch; changed = true; }
    }
    if (changed) saveFriends(list);
    if (isFriendsUIOpen()) renderFriendsUI();
  } else if (m.t === 'friend_added' && m.from) {
    addFriendLocal(m.from, true);
    _frLastAddedUid = m.from.uid;
    if (isFriendsUIOpen()) {
      setFriendsMsg(m.from.name + ' (' + m.from.uid + ') menambahkanmu sebagai teman!', false);
      renderFriendsUI();
    }
  } else if (m.t === 'mabar_invite' && m.code) {
    if (typeof sfx === 'function') sfx('ok');
    showIncomingInvite(m);
  } else if (m.t === 'mabar_err') {
    if (isFriendsUIOpen()) setFriendsMsg(m.msg || 'Gagal mengajak mabar.', true);
  }
}
function setNameInputErr(msg) {
  if (nameErrEl) nameErrEl.textContent = msg || '';
}
if (nameInputEl && nameInputEl.addEventListener) {
  nameInputEl.addEventListener('input', () => {
    nameInputEl.value = nameInputEl.value.replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 14);
    setNameInputErr('');
  });
  nameInputEl.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter' && _nameSubmitCb) { e.preventDefault(); _nameSubmitCb(nameInputEl.value); }
    else if (e.key === 'Escape' && _nameCancelCb) { e.preventDefault(); _nameCancelCb(); }
  });
  nameInputEl.addEventListener('pointerdown', e => { e.stopPropagation(); });
}
if (nameSaveEl && nameSaveEl.addEventListener) {
  nameSaveEl.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    initAudio();
    if (_nameSubmitCb) _nameSubmitCb(nameInputEl ? nameInputEl.value : '');
  });
}
if (nameCancelEl && nameCancelEl.addEventListener) {
  nameCancelEl.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    if (_nameCancelCb) _nameCancelCb();
  });
}
function setNameInputUI(show, initVal, onSubmit, onCancel) {
  _nameSubmitCb = show ? (onSubmit || null) : null;
  _nameCancelCb = show ? (onCancel || null) : null;
  setNameInputErr('');
  if (nameUiEl && nameUiEl.classList) nameUiEl.classList.toggle('show', !!show);
  if (nameInputEl) {
    if (show) {
      if (initVal != null) nameInputEl.value = cleanUsername(initVal);
      setTimeout(() => { try { nameInputEl.focus(); nameInputEl.select && nameInputEl.select(); } catch (e) { } }, 60);
    } else {
      try { nameInputEl.blur(); } catch (e) { }
    }
  }
}
function getNameInputVal() {
  return nameInputEl ? cleanUsername(nameInputEl.value) : '';
}
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function clearPressed() { for (const k in pressed) delete pressed[k]; mouse.click = false; }

// mouse / sentuh pada kanvas
const mouse = { x: -1, y: -1, click: false };
function mpos(e) {
  const r = cv.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * W / r.width; mouse.y = (e.clientY - r.top) * H / r.height;
}
cv.addEventListener('pointermove', mpos);
cv.addEventListener('pointerdown', e => { mpos(e); mouse.click = true; initAudio(); });

// kontrol mobile modern (virtual joystick + tombol aksi bela diri)
const touchEl = document.getElementById('touch');
const padEl = document.getElementById('pad');
const knobEl = document.getElementById('pad-knob');
const btnP1El = document.getElementById('btn-p1');
const btnP2El = document.getElementById('btn-p2');
const btnP3El = document.getElementById('btn-p3');
const btnSupEl = document.getElementById('btn-sup');
const btnFinEl = document.getElementById('btn-fin');
const cP1El = document.getElementById('c-p1');
const cP2El = document.getElementById('c-p2');
const cP3El = document.getElementById('c-p3');
const icP1El = document.getElementById('ic-p1');
const icP2El = document.getElementById('ic-p2');
const icP3El = document.getElementById('ic-p3');
const icSupEl = document.getElementById('ic-sup');

function isMobileUI() {
  try {
    const qs = typeof URLSearchParams === 'function' && location && location.search ? new URLSearchParams(location.search) : null;
    if (qs && qs.get('mobile') === '0') return false;
    if (qs && qs.get('mobile') === '1') return true;
    if (document.body && document.body.classList && document.body.classList.contains('is-mobile')) return true;
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    const isMobileUA = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk/i.test(ua) ||
      (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isMobileUA) return true;
    if (typeof matchMedia === 'function' && matchMedia('(pointer: coarse) and (hover: none)').matches) return true;
  } catch (e) { }
  return false;
}
if (typeof document !== 'undefined' && document.body && document.body.classList && isMobileUI()) {
  document.body.classList.add('is-mobile');
}
function setTouchMode(m) {
  if (!touchEl || !touchEl.classList) return;
  touchEl.classList.remove('fight', 'hub');
  if (!isMobileUI()) return;
  if (m === 'fight' || m === 'hub') touchEl.classList.add(m);
}
function setPowerReadyUI(r1, r2, rSup, c1, c2, r3, c3, rFin) {
  const cd1 = typeof c1 === 'string' && c1.endsWith('s');
  const cd2 = typeof c2 === 'string' && c2.endsWith('s');
  const cd3 = typeof c3 === 'string' && c3.endsWith('s');
  if (btnP1El && btnP1El.classList) { btnP1El.classList.toggle('ready-p1', !!r1); btnP1El.classList.toggle('on-cd', cd1); }
  if (btnP2El && btnP2El.classList) { btnP2El.classList.toggle('ready-p2', !!r2); btnP2El.classList.toggle('on-cd', cd2); }
  if (btnP3El && btnP3El.classList) { btnP3El.classList.toggle('ready-p3', !!r3); btnP3El.classList.toggle('on-cd', cd3); }
  if (btnSupEl && btnSupEl.classList) btnSupEl.classList.toggle('ready-sup', !!rSup);
  if (btnFinEl && btnFinEl.classList) btnFinEl.classList.toggle('ready-fin', !!rFin);
  if (cP1El && c1 != null) cP1El.textContent = c1;
  if (cP2El && c2 != null) cP2El.textContent = c2;
  if (cP3El && c3 != null) cP3El.textContent = c3;
}
function setFighterHudIcons(f) {
  if (!f) return;
  const applyIcon = (btn, imgEl, vfxId, accentCol) => {
    if (!btn || !imgEl) return;
    if (accentCol && btn.style) btn.style.borderColor = accentCol;
    const cls = btn.classList;
    if (!vfxId) { if (cls) cls.remove('has-ic'); return; }
    imgEl.onload = () => { if (cls) cls.add('has-ic'); };
    imgEl.onerror = () => { if (cls) cls.remove('has-ic'); };
    const nextSrc = 'assets/vfx/' + vfxId + '.png?v=27';
    const curSrc = imgEl.getAttribute ? imgEl.getAttribute('src') : imgEl.src;
    if (curSrc !== nextSrc) {
      if (cls) cls.remove('has-ic');
      imgEl.src = nextSrc;
    } else if (imgEl.complete && imgEl.naturalWidth > 0) {
      if (cls) cls.add('has-ic');
    }
  };
  const p1 = f.powers && f.powers[0];
  const p2 = f.powers && f.powers[1];
  const sm = f.summon || (typeof getSummonSkill === 'function' ? getSummonSkill(f.id) : null);
  const sumId = sm && typeof _SUMMON_VFX_MAP !== 'undefined' ? _SUMMON_VFX_MAP[sm.kind] : null;
  const supId = (typeof SUPER_VFX_MAP !== 'undefined' && SUPER_VFX_MAP[f.id]) || (p1 && p1.id) || 'api';
  const sig = typeof getSignatureLoadout === 'function' ? getSignatureLoadout(f.id) : null;
  applyIcon(btnP1El, icP1El, p1 && p1.id, p1 && p1.col);
  applyIcon(btnP2El, icP2El, p2 && p2.id, p2 && p2.col);
  applyIcon(btnP3El, icP3El, sumId, sm && sm.col);
  applyIcon(btnSupEl, icSupEl, supId, sig && sig.superCols && sig.superCols[1]);
}

if (touchEl && touchEl.querySelectorAll) {
  touchEl.querySelectorAll('.mb').forEach(b => {
    const k = b.dataset.k;
    const on = e => {
      if (typeof _hudEditing !== 'undefined' && _hudEditing) return;
      e.preventDefault(); e.stopPropagation(); if (!keys[k]) pressed[k] = true; keys[k] = true; b.classList.add('d'); initAudio();
    };
    const off = e => {
      if (typeof _hudEditing !== 'undefined' && _hudEditing) return;
      e.preventDefault(); keys[k] = false; b.classList.remove('d');
    };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
  });
}
if (padEl && padEl.addEventListener) {
  let pid = null;
  const setDir = (l, r, u, d) => {
    const map = [['T_left', l], ['T_right', r], ['T_up', u], ['T_down', d]];
    for (const [k, v] of map) { if (v && !keys[k]) pressed[k] = true; keys[k] = !!v; }
  };
  const updPad = e => {
    const rc = padEl.getBoundingClientRect(), cx = rc.left + rc.width / 2, cy = rc.top + rc.height / 2, rad = rc.width * 0.36;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > rad) { dx = dx / dist * rad; dy = dy / dist * rad; }
    if (knobEl) knobEl.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    const dead = rad * 0.32;
    setDir(dx < -dead, dx > dead, dy < -dead, dy > dead);
  };
  const endPad = () => {
    pid = null; setDir(0, 0, 0, 0);
    if (knobEl) knobEl.style.transform = 'translate(-50%,-50%)';
  };
  padEl.addEventListener('pointerdown', e => {
    if (typeof _hudEditing !== 'undefined' && _hudEditing) return;
    e.preventDefault(); e.stopPropagation(); pid = e.pointerId; if (padEl.setPointerCapture) padEl.setPointerCapture(pid); initAudio(); updPad(e);
  });
  padEl.addEventListener('pointermove', e => { if (e.pointerId === pid && !(typeof _hudEditing !== 'undefined' && _hudEditing)) updPad(e); });
  padEl.addEventListener('pointerup', e => { if (e.pointerId === pid) endPad(); });
  padEl.addEventListener('pointercancel', e => { if (e.pointerId === pid) endPad(); });
}

// ===== MENU SETTING HUD INTERAKTIF (Geser Posisi, Ubah Ukuran & Transparansi Tombol) =====
const HUD_CFG_KEY = 'laga_hud_cfg';
const HUD_ITEM_LABELS = {
  'pad': 'JOYSTICK', 'T_punch': 'PUKUL', 'T_kick': 'TENDANG', 'T_super': 'SUPER',
  'T_fin': 'FINISH', 'T_charge': 'AURA', 'T_p1': 'SKILL 1', 'T_p2': 'SKILL 2',
  'T_p3': 'SUMMON', 'T_throw': 'BANTING', 'T_block': 'TANGKIS'
};
let _hudEditing = false;
let _hudSelectedId = null;
let _hudApplyAll = true;
let _hudPrevTouchCls = '';
let _hudCfg = { scale: 1.0, opacity: 0.92, items: {} };

function loadHudConfig() {
  try {
    const raw = localStorage.getItem(HUD_CFG_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        _hudCfg = {
          scale: clamp(Number(p.scale) || 1.0, 0.70, 1.45),
          opacity: clamp(Number(p.opacity) || 0.92, 0.35, 1.0),
          items: (p.items && typeof p.items === 'object') ? p.items : {}
        };
      }
    }
  } catch (e) { }
}
function saveHudConfig() {
  try { localStorage.setItem(HUD_CFG_KEY, JSON.stringify(_hudCfg)); } catch (e) { }
}
function getHudEditableNodes() {
  if (!touchEl || !touchEl.querySelectorAll) return [];
  const list = [];
  if (padEl) list.push({ id: 'pad', el: padEl });
  touchEl.querySelectorAll('.mb.f-only').forEach(el => {
    const id = el.dataset.k || el.id;
    if (id) list.push({ id, el });
  });
  return list;
}
function applyHudConfig() {
  const nodes = getHudEditableNodes();
  const vw = Math.max(320, innerWidth || 800);
  const vh = Math.max(200, innerHeight || 400);
  for (const { id, el } of nodes) {
    const it = (_hudCfg.items && _hudCfg.items[id]) || {};
    const sc = clamp(it.s != null ? Number(it.s) : _hudCfg.scale, 0.70, 1.45);
    const dx = Math.round((Number(it.dx) || 0) * vw);
    const dy = Math.round((Number(it.dy) || 0) * vh);
    el.style.setProperty('--hud-dx', dx + 'px');
    el.style.setProperty('--hud-dy', dy + 'px');
    el.style.setProperty('--hud-s', sc.toFixed(3));
    el.style.setProperty('--hud-op', _hudCfg.opacity.toFixed(2));
    el.classList.toggle('hud-sel', _hudEditing && _hudSelectedId === id);
  }
}
function resetHudConfig() {
  _hudCfg = { scale: 1.0, opacity: 0.92, items: {} };
  saveHudConfig();
  applyHudConfig();
  syncHudEditorUI();
  sfx('select');
}
function syncHudEditorUI() {
  const lbl = document.getElementById('hud-sel-name');
  const rngS = document.getElementById('hud-scale');
  const valS = document.getElementById('hud-scale-val');
  const rngO = document.getElementById('hud-opacity');
  const valO = document.getElementById('hud-opacity-val');
  const tog = document.getElementById('hud-scope-btn');
  const activeSc = (!_hudApplyAll && _hudSelectedId && _hudCfg.items[_hudSelectedId] && _hudCfg.items[_hudSelectedId].s != null)
    ? _hudCfg.items[_hudSelectedId].s : _hudCfg.scale;
  if (lbl) lbl.textContent = _hudSelectedId ? ('DIPILIH: ' + (HUD_ITEM_LABELS[_hudSelectedId] || _hudSelectedId)) : 'SERET TOMBOL UNTUK GESER POSISI';
  if (rngS) rngS.value = Math.round(activeSc * 100);
  if (valS) valS.textContent = Math.round(activeSc * 100) + '%';
  if (rngO) rngO.value = Math.round(_hudCfg.opacity * 100);
  if (valO) valO.textContent = Math.round(_hudCfg.opacity * 100) + '%';
  if (tog) tog.textContent = _hudApplyAll ? 'UKURAN: SEMUA' : 'UKURAN: 1 TOMBOL';
}
function openHudEditor() {
  if (_hudEditing) return;
  _hudEditing = true;
  _hudSelectedId = 'pad';
  const ed = document.getElementById('hud-editor');
  if (touchEl) {
    _hudPrevTouchCls = touchEl.className;
    touchEl.classList.remove('hub');
    touchEl.classList.add('fight', 'hud-editing');
  }
  if (ed) ed.classList.add('show');
  applyHudConfig();
  syncHudEditorUI();
  sfx('ok');
}
function closeHudEditor(doSave) {
  if (!_hudEditing) return;
  if (doSave) saveHudConfig(); else loadHudConfig();
  _hudEditing = false;
  _hudSelectedId = null;
  const ed = document.getElementById('hud-editor');
  if (ed) ed.classList.remove('show');
  if (touchEl) {
    touchEl.classList.remove('hud-editing');
    touchEl.className = _hudPrevTouchCls || '';
  }
  applyHudConfig();
  sfx(doSave ? 'lock' : 'select');
}
function initHudEditor() {
  loadHudConfig();
  applyHudConfig();
  addEventListener('resize', applyHudConfig);
  const nodes = getHudEditableNodes();
  for (const { id, el } of nodes) {
    let dragPid = null, startX = 0, startY = 0, baseDx = 0, baseDy = 0;
    el.addEventListener('pointerdown', e => {
      if (!_hudEditing) return;
      e.preventDefault(); e.stopPropagation();
      _hudSelectedId = id;
      dragPid = e.pointerId;
      if (el.setPointerCapture) try { el.setPointerCapture(dragPid); } catch (err) { }
      startX = e.clientX; startY = e.clientY;
      const it = (_hudCfg.items && _hudCfg.items[id]) || {};
      baseDx = Number(it.dx) || 0;
      baseDy = Number(it.dy) || 0;
      applyHudConfig();
      syncHudEditorUI();
    }, true);
    el.addEventListener('pointermove', e => {
      if (!_hudEditing || e.pointerId !== dragPid) return;
      e.preventDefault(); e.stopPropagation();
      const vw = Math.max(320, innerWidth || 800);
      const vh = Math.max(200, innerHeight || 400);
      const ndx = clamp(baseDx + (e.clientX - startX) / vw, -0.75, 0.75);
      const ndy = clamp(baseDy + (e.clientY - startY) / vh, -0.75, 0.75);
      if (!_hudCfg.items[id]) _hudCfg.items[id] = {};
      _hudCfg.items[id].dx = +ndx.toFixed(4);
      _hudCfg.items[id].dy = +ndy.toFixed(4);
      applyHudConfig();
    }, true);
    const endDrag = e => { if (e.pointerId === dragPid) dragPid = null; };
    el.addEventListener('pointerup', endDrag, true);
    el.addEventListener('pointercancel', endDrag, true);
  }
  const rngS = document.getElementById('hud-scale');
  if (rngS) rngS.addEventListener('input', () => {
    const v = clamp(Number(rngS.value) / 100, 0.70, 1.45);
    if (_hudApplyAll || !_hudSelectedId) {
      _hudCfg.scale = v;
      for (const k in _hudCfg.items) delete _hudCfg.items[k].s;
    } else {
      if (!_hudCfg.items[_hudSelectedId]) _hudCfg.items[_hudSelectedId] = {};
      _hudCfg.items[_hudSelectedId].s = v;
    }
    applyHudConfig();
    syncHudEditorUI();
  });
  const rngO = document.getElementById('hud-opacity');
  if (rngO) rngO.addEventListener('input', () => {
    _hudCfg.opacity = clamp(Number(rngO.value) / 100, 0.35, 1.0);
    applyHudConfig();
    syncHudEditorUI();
  });
  const tog = document.getElementById('hud-scope-btn');
  if (tog) tog.addEventListener('click', () => { _hudApplyAll = !_hudApplyAll; syncHudEditorUI(); sfx('select'); });
  const btnReset = document.getElementById('hud-reset-btn');
  if (btnReset) btnReset.addEventListener('click', resetHudConfig);
  const btnSave = document.getElementById('hud-save-btn');
  if (btnSave) btnSave.addEventListener('click', () => closeHudEditor(true));
  const btnCancel = document.getElementById('hud-cancel-btn');
  if (btnCancel) btnCancel.addEventListener('click', () => closeHudEditor(false));
}
if (typeof document !== 'undefined') initHudEditor();

// ---- audio studio nyata (Soundbank JSON tunggal -> Decode di Memori, ANTI terunduh IDM/Download Manager!) ----
let AC = null, master = null, muted = false, musicMode = 'calm', noiseBuf = null;
const AudioBufs = {};
const AudioDecoding = {};
let SoundBankData = null, SoundBankLoading = false;

function b64ToArrayBuffer(b64) {
  const clean = (typeof b64 === 'string' && b64.includes(',')) ? b64.split(',')[1] : b64;
  const bin = atob(clean);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function decodeClip(file) {
  if (!AC || !SoundBankData || !SoundBankData[file] || AudioBufs[file] || AudioDecoding[file]) return;
  AudioDecoding[file] = true;
  try {
    const ab = b64ToArrayBuffer(SoundBankData[file]);
    AC.decodeAudioData(ab).then(buf => {
      if (buf) AudioBufs[file] = buf;
    }).catch(() => { });
  } catch (e) { }
}

function loadSoundBank() {
  if (SoundBankData || SoundBankLoading || typeof fetch !== 'function') return;
  SoundBankLoading = true;
  fetch('assets/audio/soundbank.json?v=25')
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (!data) return;
      SoundBankData = data;
      // Decode cepat Foley SFX inti, announcer, & suara pilihan karakter (*_atk / *_taunt) dulu!
      const keys = Object.keys(data);
      const priority = keys.filter(k => k.startsWith('sfx_') || k.startsWith('ann_') || k.endsWith('_atk.mp3') || k.endsWith('_taunt.mp3'));
      const pSet = new Set(priority);
      const rest = keys.filter(k => !pSet.has(k));
      priority.forEach(decodeClip);
      let idx = 0;
      function pump() {
        for (let n = 0; n < 4 && idx < rest.length; n++, idx++) decodeClip(rest[idx]);
        if (idx < rest.length) setTimeout(pump, 35);
      }
      setTimeout(pump, 40);
    })
    .catch(() => { SoundBankLoading = false; });
}

const _voiceCh = {};
const _lastFilePlayAt = {};
function stopChannel(ch) {
  if (!ch || !_voiceCh[ch]) return;
  try { _voiceCh[ch].stop(); } catch (e) { }
  delete _voiceCh[ch];
}
function stopSkillAudio(charId) {
  stopChannel('skill');
  stopChannel('summon');
  if (charId) stopChannel(charId);
}
function playSample(file, vol, rate, interruptChannel, maxDur) {
  if (!AC || muted) return false;
  if (!AudioBufs[file]) {
    if (SoundBankData) decodeClip(file); else loadSoundBank();
    return false;
  }
  const now = Date.now();
  if (_lastFilePlayAt[file] && now - _lastFilePlayAt[file] < 130) return true;
  _lastFilePlayAt[file] = now;
  try {
    if (interruptChannel) stopChannel(interruptChannel);
    const src = AC.createBufferSource();
    const g = AC.createGain();
    src.buffer = AudioBufs[file];
    src.playbackRate.value = rate || 1.0;
    const v = vol != null ? vol : 0.85;
    g.gain.setValueAtTime(v, AC.currentTime);
    src.connect(g); g.connect(master);
    src.start(0);
    if (maxDur && maxDur > 0.15) {
      const stopT = AC.currentTime + maxDur;
      g.gain.setValueAtTime(v, Math.max(AC.currentTime + 0.05, stopT - 0.12));
      g.gain.exponentialRampToValueAtTime(0.0008, stopT);
      src.stop(stopT + 0.02);
    }
    if (interruptChannel) _voiceCh[interruptChannel] = src;
    return true;
  } catch (e) { return false; }
}

let _musicStarted = false, bgmBus = null;
let bgmMuted = false;
try { bgmMuted = localStorage.getItem('nm_bgm_muted') === '1'; } catch (e) { bgmMuted = false; }
function isBgmMuted() { return !!bgmMuted || !!muted; }
function setBgmMuted(val) {
  bgmMuted = !!val;
  try { localStorage.setItem('nm_bgm_muted', bgmMuted ? '1' : '0'); } catch (e) { }
  if (bgmBus && AC) {
    try { bgmBus.gain.setTargetAtTime(bgmMuted ? 0.0001 : 0.78, AC.currentTime, 0.02); } catch (e) { }
  }
  return bgmMuted;
}
function toggleBGM() {
  initAudio();
  setBgmMuted(!bgmMuted);
  sfx('select');
  return bgmMuted;
}
function initAudio() {
  if (AC) {
    if (AC.state === 'suspended') { try { AC.resume(); } catch (e) { } }
    if (!SoundBankData) loadSoundBank();
    if (!_musicStarted) { _musicStarted = true; musicLoop(); }
    return;
  }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') { try { AC.resume(); } catch (e) { } }
    master = AC.createGain(); master.gain.value = 0.80; master.connect(AC.destination);
    bgmBus = AC.createGain(); bgmBus.gain.value = bgmMuted ? 0.0001 : 0.78;
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4600;
    bgmBus.connect(lp); lp.connect(master);
    noiseBuf = AC.createBuffer(1, AC.sampleRate * 0.5, AC.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // Muat 1 paket soundbank.json tunggal (ZERO request .mp3/.wav!)
    loadSoundBank();
    if (!_musicStarted) { _musicStarted = true; musicLoop(); }
  } catch (e) { AC = null; }
}
// Pastikan audio & musik langsung aktif saat klik/sentuh pertama di mana saja (termasuk tombol HTML & HP!)
if (typeof document !== 'undefined' && document.addEventListener) {
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(ev => {
    document.addEventListener(ev, () => { try { initAudio(); } catch (e) { } }, { capture: true, passive: true });
  });
}
function tone(f, d, type, vol, slide, delay) {
  if (!AC || muted) return;
  const t = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + d);
  g.gain.setValueAtTime(vol || 0.1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03);
}
function noise(d, vol, hp) {
  if (!AC || muted) return;
  const t = AC.currentTime, s = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = hp || 1200;
  g.gain.setValueAtTime(vol || 0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + d);
}
const SFX = {
  select() { tone(620, .05, 'triangle', .07); },
  ok() { tone(520, .06, 'triangle', .08); tone(780, .09, 'triangle', .08, 0, .05); },
  punch() { if (!playSample('sfx_punch.wav', 0.78, rnd(0.95, 1.06))) noise(.06, .18, 1400); },
  kick() { if (!playSample('sfx_kick.wav', 0.84, rnd(0.94, 1.05))) noise(.09, .22, 900); },
  hit() { if (!playSample('sfx_hit.wav', 0.92, rnd(0.94, 1.06))) noise(.1, .28, 700); },
  block() { if (!playSample('sfx_block.wav', 0.80, rnd(0.96, 1.04))) tone(520, .05, 'triangle', .08); },
  jump() { playSample('sfx_punch.wav', 0.42, 1.32); },
  whoosh() { playSample('sfx_kick.wav', 0.65, 1.18); },
  fire() { if (!playSample('sfx_fire.wav', 0.84, rnd(0.96, 1.04), 'skill', 1.8)) noise(.26, .2, 500); },
  keris() { if (!playSample('sfx_keris.wav', 0.78, rnd(0.95, 1.07), 'skill', 1.2)) tone(1400, .07, 'triangle', .08, -400); },
  topan() { if (!playSample('sfx_topan.wav', 0.80, 1.0, 'skill', 2.0)) noise(.42, .2, 600); },
  charge() { playSample('sfx_topan.wav', 0.42, 1.35, 'skill', 1.0); },
  bolt() { if (!playSample('sfx_bolt.wav', 0.90, rnd(0.95, 1.04), 'skill', 2.0)) noise(.32, .38, 300); },
  quake() { if (!playSample('sfx_quake.wav', 0.90, rnd(0.95, 1.03), 'skill', 2.0)) noise(.42, .38, 120); },
  heal() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .14, 'sine', .075, 0, i * .06)); },
  tele() { playSample('sfx_punch.wav', 0.65, 1.48); },
  roll() { tone(rndi(420, 760), .035, 'triangle', .045); },
  lock() { tone(784, .08, 'triangle', .08); tone(1046, .14, 'triangle', .08, 0, .07); },
  ko() { playSample('sfx_ko.wav', 0.98, 1.0); playSample('ann_ko.mp3', 0.95, 1.0, 'ann'); },
  win() { playSample('sfx_crowd.wav', 0.78, 1.0); [523, 659, 784, 1046].forEach((f, i) => tone(f, .18, 'triangle', .07, 0, i * .11)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, .24, 'sine', .08, 0, i * .18)); },
  go() { playSample('sfx_heavy.wav', 0.65, 1.15); },
  uppercut() { playSample('sfx_heavy.wav', 0.95, 1.08); },
  sweep() { playSample('sfx_kick.wav', 0.85, 0.85); },
  dash() { playSample('sfx_punch.wav', 0.58, 1.28); },
  throw() { playSample('sfx_heavy.wav', 0.92, 0.92); },
  finish() { playSample('sfx_ko.wav', 0.85, 0.85); },
  fatality() { playSample('sfx_ko.wav', 1.0, 0.78); playSample('sfx_bolt.wav', 0.85, 0.9); },
  // Sound efek KHAS & UNIK untuk seluruh karakter (semua masuk channel 'skill' eksklusif -> NOL suara bertumpuk!)
  bimaBesi()      { if (!playSample('sfx_bima_besi.wav', 0.90, rnd(0.96, 1.04), 'skill', 2.2)) noise(.32, .34, 180); },
  bimaTitan()     { if (!playSample('sfx_bima_titan.wav', 0.90, rnd(0.96, 1.04), 'skill', 2.2)) noise(.38, .34, 240); },
  pakbosDana()    { if (!playSample('sfx_pakbos_dana.wav', 0.86, rnd(0.96, 1.05), 'skill', 1.8)) tone(2800, .14, 'triangle', .09, 600); },
  pakbosPalu()    { if (!playSample('sfx_pakbos_palu.wav', 0.92, rnd(0.97, 1.03), 'skill', 2.0)) noise(.28, .35, 380); },
  rezaSandal()    { if (!playSample('sfx_reza_sandal.wav', 0.88, rnd(0.95, 1.06), 'skill', 1.6)) noise(.18, .26, 1800); },
  rezaTongkrong() { if (!playSample('sfx_reza_tongkrong.wav', 0.88, rnd(0.95, 1.06), 'skill', 1.8)) tone(680, .18, 'sawtooth', .08, -320); },
  fajarKopi()     { if (!playSample('sfx_fajar_kopi.wav', 0.88, rnd(0.96, 1.04), 'skill', 1.8)) noise(.30, .24, 2400); },
  fajarSantuy()   { if (!playSample('sfx_fajar_santuy.wav', 0.88, 1.0, 'skill', 2.0)) [262, 330, 392, 494].forEach((f, i) => tone(f, .22, 'sine', .07, 0, i * .06)); },
  rebirthDrill()  { if (!playSample('sfx_rebirth_drill.wav', 0.92, 1.0, 'skill', 2.8)) noise(.28, .28, 1200); },
  rebirthBottle() { if (!playSample('sfx_rebirth_bottle.wav', 0.92, 1.0, 'skill', 2.4)) tone(740, .14, 'triangle', .09, -320); },
  decadeSlash()   { if (!playSample('sfx_decade_slash.wav', 0.92, 1.0, 'skill', 2.2)) tone(1100, .12, 'sawtooth', .09, -620); },
  decadeWall()    { if (!playSample('sfx_decade_wall.wav', 0.90, 1.0, 'skill', 2.8)) [523, 784, 1046].forEach((f, i) => tone(f, .16, 'sine', .06, 0, i * .05)); },
  bimaxSlash()    { if (!playSample('sfx_bimax_slash.wav', 0.92, 1.0, 'skill', 2.4)) noise(.28, .32, 1100); },
  bimaxBlast()    { if (!playSample('sfx_bimax_blast.wav', 0.92, 1.0, 'skill', 2.2)) noise(.32, .34, 620); },
  torgaClaw()            { if (!playSample('sfx_torga_claw.wav', 0.92, 1.0, 'skill', 2.0)) noise(.28, .32, 1300); },
  torgaStrike()          { if (!playSample('sfx_torga_strike.wav', 0.92, 1.0, 'skill', 2.4)) noise(.34, .36, 480); },
  naruto6Rasenshuriken() { if (!playSample('sfx_naruto6_rasenshuriken.wav', 0.94, 1.0, 'skill', 2.8)) noise(.32, .34, 1500); },
  naruto6Gudoudama()     { if (!playSample('sfx_naruto6_gudoudama.wav', 0.92, 1.0, 'skill', 2.4)) tone(520, .24, 'sawtooth', .12, 240); },
  baryonRush()           { if (!playSample('sfx_baryon_rush.wav', 0.92, 1.0, 'skill', 2.2)) noise(.24, .32, 1700); },
  baryonRasengan()       { if (!playSample('sfx_baryon_rasengan.wav', 0.94, 1.0, 'skill', 2.6)) noise(.30, .34, 1200); },
  sasukeChidori()        { if (!playSample('sfx_sasuke_chidori.wav', 0.94, 1.0, 'skill', 2.6)) noise(.30, .34, 2400); },
  sasukeKagutsuchi()     { if (!playSample('sfx_sasuke_kagutsuchi.wav', 0.92, 1.0, 'skill', 2.4)) noise(.32, .34, 620); },
  itachiAmaterasu()      { if (!playSample('sfx_itachi_amaterasu.wav', 0.94, 1.0, 'skill', 2.6)) noise(.34, .32, 540); },
  itachiTsukuyomi()      { if (!playSample('sfx_itachi_tsukuyomi.wav', 0.92, 1.0, 'skill', 2.4)) tone(760, .20, 'sawtooth', .09, -420); },
  ambaMori()             { if (!playSample('sfx_amba_mori.wav', 0.94, 1.0, 'skill', 2.4)) noise(.24, .30, 1450); },
  ambaTenaga()           { if (!playSample('sfx_amba_tenaga.wav', 0.94, 1.0, 'skill', 2.8)) noise(.34, .36, 360); },
  ambaMawar()            { if (!playSample('sfx_amba_mawar.wav', 0.94, 1.0, 'skill', 2.6)) tone(640, .20, 'triangle', .10, 220); },
  ambaDasi()             { if (!playSample('sfx_amba_dasi.wav', 0.94, 1.0, 'skill', 2.4)) noise(.30, .34, 240); },
  kratosLeviathan()      { if (!playSample('sfx_kratos_leviathan.wav', 0.94, 1.0, 'skill', 2.6)) noise(.28, .34, 1200); },
  kratosSpartanOld()     { if (!playSample('sfx_kratos_spartan_old.wav', 0.94, 1.0, 'skill', 2.8)) noise(.36, .36, 420); },
  kratosBlades()         { if (!playSample('sfx_kratos_blades.wav', 0.94, 1.0, 'skill', 2.4)) noise(.28, .34, 1400); },
  kratosOlympus()        { if (!playSample('sfx_kratos_olympus.wav', 0.94, 1.0, 'skill', 2.6)) noise(.34, .36, 980); },
  uzeroSlugger()         { if (!playSample('sfx_uzero_slugger.wav', 0.94, 1.0, 'skill', 2.4)) tone(980, .18, 'triangle', .10, 420); },
  uzeroWide()            { if (!playSample('sfx_uzero_wide.wav', 0.94, 1.0, 'skill', 2.8)) noise(.34, .34, 2200); },
  rusdiCukur()           { if (!playSample('sfx_rusdi_cukur.wav', 0.94, 1.0, 'skill', 2.4)) noise(.28, .32, 1600); },
  rusdiGelas()           { if (!playSample('sfx_rusdi_gelas.wav', 0.94, 1.0, 'skill', 2.2)) noise(.26, .28, 2200); },
  imutKuncir()           { if (!playSample('sfx_imut_kuncir.wav', 0.94, 1.0, 'skill', 2.2)) tone(680, .18, 'triangle', .10, 260); },
  imutBuku()             { if (!playSample('sfx_imut_buku.wav', 0.94, 1.0, 'skill', 2.2)) noise(.24, .28, 1300); },
  nasirFlex()            { if (!playSample('sfx_nasir_flex.wav', 0.94, 1.0, 'skill', 2.4)) noise(.30, .34, 900); },
  nasirRush()            { if (!playSample('sfx_nasir_rush.wav', 0.94, 1.0, 'skill', 2.4)) noise(.28, .32, 1450); },
  gatotBeludru()         { if (!playSample('sfx_gatot_beludru.wav', 0.94, 1.0, 'skill', 2.2)) tone(720, .18, 'triangle', .10, 220); },
  gatotKacamata()        { if (!playSample('sfx_gatot_kacamata.wav', 0.94, 1.0, 'skill', 2.2)) noise(.22, .26, 2400); },
  charAtk(info) {
    const id = info && info.id, kind = (info && info.kind) || 'punch';
    if (id === 'bima') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.88, 0.78 + rnd(-0.03, 0.03))) noise(.10, .28, 320);
      tone(98, .08, 'triangle', .07, -48);
    } else if (id === 'pakbos') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.82, 0.92 + rnd(-0.03, 0.03))) noise(.07, .20, 950);
      tone(440, .045, 'triangle', .055, -180);
    } else if (id === 'reza') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.80, 1.18 + rnd(-0.04, 0.04))) noise(.06, .18, 1950);
      tone(760, .04, 'sawtooth', .035, -260);
    } else if (id === 'fajar') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.76, 1.05 + rnd(-0.03, 0.03))) noise(.07, .16, 1600);
      noise(.05, .06, 2800);
    } else if (id === 'rebirth') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.86, 1.08 + rnd(-0.03, 0.03))) noise(.07, .22, 1300);
      tone(520, .05, 'triangle', .05, 180);
    } else if (id === 'decade') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.86, 0.96 + rnd(-0.03, 0.03))) noise(.07, .22, 1750);
      tone(880, .05, 'sawtooth', .04, -360);
    } else if (id === 'bimax') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.88, 1.04 + rnd(-0.03, 0.03))) noise(.08, .24, 1050);
      tone(620, .05, 'sawtooth', .045, 220);
    } else if (id === 'torga') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.90, 0.86 + rnd(-0.03, 0.03))) noise(.09, .26, 650);
      tone(145, .07, 'sawtooth', .06, -55);
    } else if (id === 'naruto6' || id === 'baryon') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.88, (id === 'baryon' ? 1.12 : 1.04) + rnd(-0.03, 0.03))) noise(.07, .22, 1200);
      tone(id === 'baryon' ? 540 : 480, .05, 'triangle', .045, 160);
    } else if (id === 'sasuke' || id === 'itachi') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.86, (id === 'sasuke' ? 1.10 : 0.98) + rnd(-0.03, 0.03))) noise(.06, .20, 1850);
      tone(id === 'sasuke' ? 920 : 660, .045, 'sawtooth', .04, -320);
    } else if (id === 'amba_psht') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.90, 0.92 + rnd(-0.03, 0.03))) noise(.08, .24, 920);
      tone(220, .055, 'triangle', .055, -80);
    } else if (id === 'amba_jas') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.86, 1.06 + rnd(-0.03, 0.03))) noise(.06, .20, 1650);
      tone(580, .045, 'sine', .045, 180);
    } else if (id === 'kratos_old' || id === 'kratos_yng') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.92, (id === 'kratos_old' ? 0.84 : 0.94) + rnd(-0.03, 0.03))) noise(.09, .28, 620);
      tone(id === 'kratos_old' ? 120 : 165, .07, 'sawtooth', .06, -50);
    } else if (id === 'uzero') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.88, 1.12 + rnd(-0.03, 0.03))) noise(.07, .22, 1750);
      tone(740, .05, 'triangle', .045, 240);
    } else if (id === 'mas_rusdi') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.90, 0.94 + rnd(-0.03, 0.03))) noise(.08, .24, 1050);
      tone(210, .06, 'triangle', .05, -70);
    } else if (id === 'si_imut') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.86, 1.14 + rnd(-0.03, 0.03))) noise(.06, .20, 1850);
      tone(780, .045, 'sine', .045, 260);
    } else if (id === 'king_nasir') {
      if (!playSample(kind === 'punch' ? 'sfx_heavy.wav' : 'sfx_kick.wav', 0.92, 0.88 + rnd(-0.03, 0.03))) noise(.09, .26, 780);
      tone(155, .065, 'triangle', .06, -55);
    } else if (id === 'mas_gatot') {
      if (!playSample(kind === 'punch' ? 'sfx_punch.wav' : 'sfx_kick.wav', 0.88, 1.02 + rnd(-0.03, 0.03))) noise(.07, .20, 1650);
      tone(620, .05, 'sine', .048, 220);
    } else if (SFX[kind]) {
      SFX[kind]();
    }
  },
  summon(kind) {
    // 14 Sound Efek Foley Studio UNIK untuk 14 Summon!
    const map = {
      garuda:   ['sfx_sum_garuda.wav',   'sfx_topan.wav'],
      naga:     ['sfx_sum_naga.wav',     'sfx_quake.wav'],
      erupsi:   ['sfx_sum_erupsi.wav',   'sfx_quake.wav'],
      komodo:   ['sfx_sum_komodo.wav',   'sfx_fire.wav'],
      krakatau: ['sfx_sum_krakatau.wav', 'sfx_fire.wav'],
      gempa:    ['sfx_sum_gempa.wav',    'sfx_bolt.wav'],
      longsor:  ['sfx_sum_longsor.wav',  'sfx_quake.wav'],
      badai:    ['sfx_sum_badai.wav',    'sfx_bolt.wav'],
      beliung:  ['sfx_sum_beliung.wav',  'sfx_topan.wav'],
      tsunami:  ['sfx_sum_tsunami.wav',  'sfx_topan.wav'],
      vortex:   ['sfx_sum_vortex.wav',   'sfx_bolt.wav'],
      cards:    ['sfx_sum_cards.wav',    'sfx_keris.wav'],
      bimax:     ['sfx_sum_bimax.wav',     'sfx_fire.wav'],
      torga:     ['sfx_sum_torga.wav',     'sfx_bolt.wav'],
      kurama6:   ['sfx_sum_kurama6.wav',   'sfx_fire.wav'],
      baryon:    ['sfx_sum_baryon.wav',    'sfx_fire.wav'],
      susanoo_s: ['sfx_sum_susanoo_s.wav', 'sfx_bolt.wav'],
      susanoo_i: ['sfx_sum_susanoo_i.wav', 'sfx_fire.wav'],
      psht:         ['sfx_sum_psht.wav',         'sfx_quake.wav'],
      mawar:        ['sfx_sum_mawar.wav',        'sfx_topan.wav'],
      jormungandr:  ['sfx_sum_jormungandr.wav',  'sfx_quake.wav'],
      spartan_army: ['sfx_sum_spartan_army.wav', 'sfx_fire.wav'],
      aegis_zero:   ['sfx_sum_aegis_zero.wav',   'sfx_bolt.wav'],
      rusdi_barber: ['sfx_sum_rusdi_barber.wav', 'sfx_quake.wav'],
      si_imut:      ['sfx_sum_si_imut.wav',      'sfx_topan.wav'],
      nasir_throne: ['sfx_sum_nasir_throne.wav', 'sfx_quake.wav'],
      gatot_stage:  ['sfx_sum_gatot_stage.wav',  'sfx_topan.wav']
    };
    const pair = map[kind] || map.garuda;
    stopChannel('skill');
    if (!playSample(pair[0], 0.94, 1.0, 'summon', 4.0)) {
      playSample(pair[1], 0.88, 0.95, 'summon', 3.0);
    }
  },
  superFreeze() { tone(520, .12, 'triangle', .14, 380); tone(880, .16, 'sine', .10, 440, .06); },
  chaosBlast() { playSample('sfx_bolt.wav', 0.85, 0.92, 'skill', 1.8); },
  chargeTick() { tone(280 + (tick % 12) * 18, .07, 'sine', .045, 30); },
  taunt() { tone(587, .07, 'triangle', .06); },
  crowd() { playSample('sfx_crowd.wav', 0.62, rnd(0.95, 1.05)); },
  horn() { tone(440, .06, 'triangle', .04); tone(554, .06, 'triangle', .035); tone(440, .08, 'triangle', .04, 0, .10); tone(554, .08, 'triangle', .035, 0, .10); }
};
function sfx(n, arg) { if (!muted && SFX[n]) SFX[n](arg); }

// ---- Suara Karakter Manusia Asli Indonesia (Rekaman MP3 Neural — TANPA TTS Robotik!) ----
const VOICE = {
  ayu:    { taunts: ['Ayo maju, jangan ragu!', 'Jaket jeans anti kalah!'], clip: 'ayu', pitch: 1.0 },
  raka:   { taunts: ['Tunjukkan jurus terbaikmu.', 'Tenang, jangan gegabah.'], clip: 'raka', pitch: 1.0 },
  bayu:   { taunts: ['Siap-siap kena kombo!', 'Gas terus, jangan kendor!'], clip: 'bayu', pitch: 1.0 },
  dimas:  { taunts: ['Lihat baik-baik gerakanku.', 'Terlalu lambat.'], clip: 'dimas', pitch: 1.0 },
  arga:   { taunts: ['Jaket putih nggak boleh kotor!', 'Ayo sini lawan aku!'], clip: 'arga', pitch: 1.0 },
  jawara: { taunts: ['Majulah anak muda!', 'Silat Nusantara tak terkalahkan!'], clip: 'jawara', pitch: 1.0 },
  bima:   { taunts: ['Rasakan tenaga otot Nusantara!', 'Ayo adu kekuatan denganku!'], clip: 'bima', pitch: 1.0 },
  pakbos: { taunts: ['Keputusan sudah bulat, siap-siap!', 'Anggaran sudah disetujui!'], clip: 'pakbos', pitch: 1.0 },
  reza:   { taunts: ['Santai dulu bro, baru kena sandal!', 'Jagoan tongkrongan hadir!'], clip: 'reza', pitch: 1.0 },
  fajar:   { taunts: ['Ngopi dulu biar santuy.', 'Pelan-pelan tapi mematikan.'], clip: 'fajar', pitch: 1.0 },
  rebirth: { taunts: ['Hukum kemenangan sudah kutentukan!', 'Rabbit-Tank! Mari kita eksperimen!'], clip: 'rebirth', pitch: 1.0 },
  decade:  { taunts: ['Aku cuma Rider yang kebetulan lewat!', 'Ingat baik-baik kekuatan dimensi ini!'], clip: 'decade', pitch: 1.0 },
  bimax:   { taunts: ['Berubah! BIMA-X! Api Satria Garuda!', 'Hadapi kekuatan Power Stone Merah!'], clip: 'bimax', pitch: 1.0 },
  torga:   { taunts: ['Berubah! TORGA! Petir Sang Harimau!', 'Atlas Combine! Rasakan raungan petirku!'], clip: 'torga', pitch: 1.0 },
  naruto6: { taunts: ['Dattebayo! Rasakan kekuatan Rikudou Sennin!', 'Aku tidak akan pernah mundur!'], clip: 'naruto6', pitch: 1.0 },
  baryon:  { taunts: ['Ini kekuatan terakhir kami... Baryon Mode!', 'Kurama, ayo kita selesaikan ini!'], clip: 'baryon', pitch: 1.0 },
  sasuke:    { taunts: ['Mataku melihat segalanya. Chidori!', 'Jangan menghalangi jalanku.'], clip: 'sasuke', pitch: 1.0 },
  itachi:    { taunts: ['Kau sudah terjebak dalam genjutsuku.', 'Mangekyo Sharingan... Amaterasu!'], clip: 'itachi', pitch: 1.0 },
  amba_psht:  { taunts: ['Salam persaudaraan! Rasakan silat Terate!', 'Mori putih menyala, maju kalau berani!'], clip: 'amba_psht', pitch: 1.0 },
  amba_jas:   { taunts: ['Hai manis... terima mawar merah elegan ini!', 'Rizz tingkat dewa, jangan sampai terpana!'], clip: 'amba_jas', pitch: 1.0 },
  kratos_old: { taunts: ['Boy... siapkan dirimu untuk bertarung.', 'Kapak Leviathan ini akan membekukanmu!'], clip: 'kratos_old', pitch: 1.0 },
  kratos_yng: { taunts: ['ZEUUUUS!! Rasakan amarah Ghost of Sparta!', 'Blades of Chaos akan membakar segalanya!'], clip: 'kratos_yng', pitch: 1.0 },
  uzero:      { taunts: ['Kau 20.000 tahun terlalu cepat melawanku!', 'Ultraman Zero siap melindungimu! Shuwatch!'], clip: 'uzero', pitch: 1.0 },
  mas_rusdi:  { taunts: ['Waduh! Mau cukur model apa nih di Barbershop Ngawi?!', 'Biwir berem berem Bang Rusdi! Minum dulu bro!'], clip: 'mas_rusdi', pitch: 1.0 },
  si_imut:    { taunts: ['Sok imut cil! Kuncir dua siap meluncur!', 'Loh kok ilang?! Sudah kucatat di Buku Hitam Ngawi!'], clip: 'si_imut', pitch: 1.0 },
  king_nasir: { taunts: ['LAST MAN STANDING!! Sini adu bicep sama King Nasir!', 'Durag hitam menyala! Siapkan mentalmu di 1v1 ini!'], clip: 'king_nasir', pitch: 1.0 },
  mas_gatot:  { taunts: ['Fabulous!! Tunjukkan gaya VIP dengan jas beludru emas!', 'Showtime Ngawi! Kacamata hitamku melihat segalanya!'], clip: 'mas_gatot', pitch: 1.0 }
};

const _lastVoiceAt = {};
function voiceLine(chId, kind) {
  if (muted || !AC) return;
  const id = (chId && VOICE[chId]) ? chId : 'bayu';
  const vc = VOICE[id] || VOICE.bayu;
  const clipId = vc.clip || id;
  const basePitch = vc.pitch || 1.0;
  const now = Date.now();
  const isPriority = kind === 'super' || kind === 'win' || kind === 'taunt' || kind === 'ko';
  const cd = isPriority ? 180 : 380;
  if (!isPriority && _lastVoiceAt[id] && now - _lastVoiceAt[id] < cd) return;
  _lastVoiceAt[id] = now;

  if (kind === 'ko') {
    playSample(clipId + '_hurt.mp3', 0.95, 0.86 * basePitch, id, 2.2);
  } else if (kind === 'charge') {
    playSample(clipId + '_atk.mp3', 0.52, 0.92 * basePitch, id, 1.5);
  } else if (['atk', 'heavy', 'hurt', 'super', 'win', 'taunt'].includes(kind)) {
    const vol = isPriority ? 0.96 : 0.76;
    const rate = (isPriority ? 1.0 : rnd(0.97, 1.04)) * basePitch;
    const dur = (kind === 'super' || kind === 'win' || kind === 'taunt') ? 4.2 : (kind === 'heavy' ? 2.6 : 1.8);
    playSample(clipId + '_' + kind + '.mp3', vol, rate, id, dur);
  }
}

function announce(text) {
  if (muted || !AC || !text) return;
  const t = String(text).toLowerCase();
  if (t.includes('ronde 1')) playSample('ann_r1.mp3', 0.98, 1.0, 'ann');
  else if (t.includes('ronde 2')) playSample('ann_r2.mp3', 0.98, 1.0, 'ann');
  else if (t.includes('ronde')) playSample('ann_r3.mp3', 0.98, 1.0, 'ann');
  else if (t.includes('laga')) playSample('ann_fight.mp3', 1.0, 1.0, 'ann');
  else if (t.includes('habisi')) playSample('ann_finish.mp3', 1.0, 1.0, 'ann');
  else if (t.includes('pamungkas')) playSample('ann_pamungkas.mp3', 1.0, 1.0, 'ann');
  else if (t.includes('menang')) playSample('ann_win.mp3', 0.98, 1.0, 'ann');
  else if (t.includes('kalah')) playSample('ann_lose.mp3', 0.98, 1.0, 'ann');
}

let _lastCrowdVoice = 0;
function warlokCheerVoice(big) {
  if (muted || !AC) return;
  playSample('sfx_crowd.wav', big ? 0.65 : 0.36, rnd(0.95, 1.05));
  const now = Date.now();
  if (big && now - _lastCrowdVoice > 3200) {
    _lastCrowdVoice = now;
    playSample(Math.random() < 0.5 ? 'warlok_cheer1.mp3' : 'warlok_cheer2.mp3', 0.68, rnd(0.97, 1.03), 'crowd');
  }
}

// ===== SISTEM BGM MUSIK RANDOM IN-GAME (7 Track Arcade, Tokusatsu Rock, Electro-Koplo & Synth-Funk — TANPA GAMELAN!) =====
function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

const BGM_TRACKS = [
  {
    id: 'garuda_rock', name: 'GARUDA ROCK', sub: 'Indo Hero Tokusatsu', ms: 104, wave: 'sawtooth', bassWave: 'sawtooth',
    lead: [64,0,67,69, 71,0,74,71, 69,67,64,0, 62,64,67,0, 64,0,67,71, 76,0,74,71, 69,0,71,69, 67,64,62,64],
    bass: [40,40,52,40, 43,43,55,43, 45,45,57,45, 38,38,50,43, 40,40,52,40, 48,48,60,48, 45,45,57,45, 47,47,59,47],
    kick: [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,1,0,0],
    snare:[0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
    hat:  [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
    chord:[52,55,59]
  },
  {
    id: 'koplo_arena', name: 'KOPLO ARENA', sub: 'Nusantara Electro-Beat', ms: 106, wave: 'square', bassWave: 'sawtooth',
    lead: [69,72,74,0, 76,74,72,69, 71,0,72,74, 76,0,79,76, 74,72,69,0, 67,69,72,74, 72,71,69,67, 69,0,76,0],
    bass: [45,0,45,57, 45,0,52,45, 43,0,43,55, 48,0,55,48, 41,0,41,53, 43,0,50,43, 40,0,47,40, 45,45,52,57],
    kick: [1,0,0,1, 0,1,1,0, 1,0,0,1, 0,1,0,1],
    snare:[0,0,1,0, 1,0,0,1, 0,0,1,0, 1,0,1,0],
    hat:  [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,1,1,0],
    chord:[57,60,64], koplo: true
  },
  {
    id: 'kof_neon', name: "KOF '98 NEON", sub: 'Arcade Synth-Rock', ms: 98, wave: 'sawtooth', bassWave: 'square',
    lead: [67,0,70,72, 74,0,72,70, 67,0,65,67, 0,70,72,74, 79,0,77,74, 72,0,70,72, 74,72,70,67, 65,67,70,0],
    bass: [43,55,43,0, 46,58,46,48, 43,55,41,53, 43,0,46,48, 50,62,48,60, 46,58,43,55, 41,53,43,55, 46,48,50,0],
    kick: [1,0,0,0, 0,0,1,0, 1,0,1,0, 0,0,1,0],
    snare:[0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
    hat:  [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
    chord:[55,58,62]
  },
  {
    id: 'rider_overdrive', name: 'RIDER OVERDRIVE', sub: 'J-Rock Henshin Hyper', ms: 94, wave: 'sawtooth', bassWave: 'sawtooth',
    lead: [74,0,76,77, 81,77,76,74, 72,0,74,76, 79,76,74,72, 70,0,72,74, 77,74,72,70, 69,72,74,76, 77,76,74,76],
    bass: [38,38,50,38, 38,50,38,50, 48,48,60,48, 48,60,48,60, 46,46,58,46, 46,58,46,58, 45,45,57,45, 45,57,48,50],
    kick: [1,0,1,0, 0,0,1,1, 1,0,1,0, 0,1,1,0],
    snare:[0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
    hat:  [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
    chord:[50,53,57]
  },
  {
    id: 'bromo_metal', name: 'BROMO METAL', sub: 'Cyber-Metal Riff', ms: 106, wave: 'sawtooth', bassWave: 'sawtooth',
    lead: [62,63,67,0, 74,72,67,63, 62,0,67,69, 74,0,75,74, 72,67,63,62, 67,0,63,62, 60,62,63,67, 69,67,63,62],
    bass: [38,38,38,50, 39,39,39,51, 38,38,43,43, 45,45,50,45, 38,38,38,50, 39,39,38,38, 36,36,38,38, 43,43,45,45],
    kick: [1,1,0,0, 1,0,1,0, 1,1,0,0, 1,0,1,1],
    snare:[0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
    hat:  [1,0,1,0, 1,0,1,1, 1,0,1,0, 1,1,1,0],
    chord:[50,55,57]
  },
  {
    id: 'bali_funk', name: 'BALI FUNK', sub: 'Tropical City-Pop', ms: 110, wave: 'square', bassWave: 'triangle',
    lead: [72,0,76,79, 81,0,79,76, 74,0,72,74, 76,0,79,0, 81,0,79,76, 74,72,69,72, 74,0,76,74, 72,0,67,0],
    bass: [48,0,60,48, 45,0,57,45, 41,0,53,41, 43,0,55,43, 45,0,57,45, 41,0,53,41, 43,0,50,55, 48,0,55,48],
    kick: [1,0,0,0, 0,0,1,0, 1,0,0,1, 0,0,0,0],
    snare:[0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
    hat:  [1,0,1,0, 1,1,1,0, 1,0,1,0, 1,1,1,1],
    chord:[60,64,67]
  },
  {
    id: 'nusantara_clash', name: 'NUSANTARA CLASH', sub: 'Epic Heroic Anthem', ms: 100, wave: 'square', bassWave: 'sawtooth',
    lead: [72,0,74,76, 79,0,84,79, 81,0,79,76, 74,0,76,74, 72,0,76,79, 84,0,83,81, 79,76,74,72, 74,76,79,0],
    bass: [48,48,60,48, 43,43,55,43, 45,45,57,45, 40,40,52,40, 41,41,53,41, 48,48,60,48, 41,41,53,41, 43,43,55,43],
    kick: [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,0,1,0],
    snare:[0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0],
    hat:  [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
    chord:[60,64,67]
  }
];
let currentBgmIdx = Math.floor(Math.random() * BGM_TRACKS.length);
let bgmBannerT = 0;
function getCurrentBGM() { return BGM_TRACKS[currentBgmIdx % BGM_TRACKS.length]; }
function pickRandomBGM() {
  if (BGM_TRACKS.length <= 1) return getCurrentBGM();
  let nxt = currentBgmIdx;
  for (let tries = 0; tries < 6 && nxt === currentBgmIdx; tries++) {
    nxt = Math.floor(Math.random() * BGM_TRACKS.length);
  }
  currentBgmIdx = nxt;
  mstep = 0;
  bgmBannerT = 180;
  initAudio();
  return getCurrentBGM();
}
function nextBGM() {
  currentBgmIdx = (currentBgmIdx + 1) % BGM_TRACKS.length;
  mstep = 0;
  bgmBannerT = 180;
  initAudio();
  if (bgmMuted) setBgmMuted(false);
  sfx('select');
  return getCurrentBGM();
}

let mstep = 0;
function bgmNote(f, d, type, vol, slide) {
  if (!AC || muted || bgmMuted || AC.state !== 'running') return;
  const t = AC.currentTime;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'sawtooth';
  o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(24, f + slide), t + d);
  g.gain.setValueAtTime(0.001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  o.connect(g); g.connect(bgmBus || master);
  o.start(t); o.stop(t + d + 0.02);
}
function bgmNoise(d, vol, hp) {
  if (!AC || muted || bgmMuted || AC.state !== 'running' || !noiseBuf) return;
  const t = AC.currentTime, s = AC.createBufferSource(), g = AC.createGain(), flt = AC.createBiquadFilter();
  s.buffer = noiseBuf; flt.type = 'bandpass'; flt.frequency.value = hp || 1800;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  s.connect(flt); flt.connect(g); g.connect(bgmBus || master);
  s.start(t); s.stop(t + d + 0.01);
}
function bgmKick(vol) {
  if (!AC || muted || bgmMuted || AC.state !== 'running') return;
  const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(156, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.09);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.12);
  o.connect(g); g.connect(bgmBus || master); o.start(t); o.stop(t + 0.13);
}
function bgmSnare(vol) {
  bgmNoise(0.085, vol, 1900);
  bgmNote(215, 0.06, 'triangle', vol * 0.65, -95);
}
function bgmKendang(hi, mul) {
  if (hi) { bgmNote(440, 0.06, 'triangle', 0.16 * mul, -165); bgmNoise(0.03, 0.08 * mul, 2500); }
  else { bgmNote(168, 0.09, 'sine', 0.22 * mul, -74); }
}
// ================= PENGATURAN TINGKAT KESULITAN BOT (P1 VS COM & PRAKTIK) =================
const CPU_DIFF_LIST = ['easy', 'normal', 'hard', 'master'];
const CPU_DIFF_INFO = {
  easy:   { id: 'easy',   label: 'MUDAH',  col: '#48f098', reactMul: 1.75, blockMul: 0.28, powerMul: 0.35, aggrMul: 0.72, chainProb: 0.22, throwProb: 0.10, superMul: 0.30, aaMul: 0.25 },
  normal: { id: 'normal', label: 'NORMAL', col: '#ffe058', reactMul: 1.00, blockMul: 1.00, powerMul: 1.00, aggrMul: 1.00, chainProb: 0.62, throwProb: 0.45, superMul: 1.00, aaMul: 1.00 },
  hard:   { id: 'hard',   label: 'SULIT',  col: '#ff9638', reactMul: 0.65, blockMul: 1.65, powerMul: 1.60, aggrMul: 1.22, chainProb: 0.85, throwProb: 0.72, superMul: 1.85, aaMul: 1.80 },
  master: { id: 'master', label: 'MASTER', col: '#ff4878', reactMul: 0.42, blockMul: 2.35, powerMul: 2.25, aggrMul: 1.38, chainProb: 0.96, throwProb: 0.90, superMul: 2.80, aaMul: 2.60 }
};
let _cpuDiff = 'normal';
try {
  const savedD = localStorage.getItem('nm_cpu_diff');
  if (savedD && CPU_DIFF_INFO[savedD]) _cpuDiff = savedD;
} catch (e) { }
function getCpuDiff() { return _cpuDiff; }
function getCpuDiffInfo(id) { return CPU_DIFF_INFO[id || _cpuDiff] || CPU_DIFF_INFO.normal; }
function setCpuDiff(id) {
  if (!CPU_DIFF_INFO[id]) return _cpuDiff;
  _cpuDiff = id;
  try { localStorage.setItem('nm_cpu_diff', id); } catch (e) { }
  return _cpuDiff;
}
function cycleCpuDiff(dir) {
  const idx = CPU_DIFF_LIST.indexOf(_cpuDiff);
  const next = CPU_DIFF_LIST[(idx + (dir || 1) + CPU_DIFF_LIST.length) % CPU_DIFF_LIST.length];
  return setCpuDiff(next);
}

function playIntroFanfare(offsetSec) {
  initAudio();
  if (!AC || muted || AC.state !== 'running') return false;
  const off = Math.max(0, offsetSec || 0);
  const cue = (at, fn) => {
    const d = at - off;
    if (d >= -0.05) fn(Math.max(0, d));
  };
  // 0.00s: Dimensional rift rumble + golden slash sweep
  cue(0.02, d => {
    tone(68, 0.95, 'sawtooth', 0.08, 52, d);
    tone(136, 0.80, 'triangle', 0.07, 110, d + 0.05);
  });
  // 0.85s: arstudiodev Studio Reveal harmonic brass/chime chord
  cue(0.85, d => {
    tone(110, 1.35, 'sawtooth', 0.085, -18, d);
    tone(293.66, 1.15, 'triangle', 0.095, 0, d);       // D4
    tone(440.00, 1.15, 'triangle', 0.085, 0, d + 0.03);// A4
    tone(587.33, 1.25, 'sine', 0.09, 0, d + 0.06);     // D5
    tone(739.99, 1.10, 'sine', 0.065, 0, d + 0.11);    // F#5
    tone(1174.66, 0.55, 'sine', 0.045, 80, d + 0.14);  // Shimmer sparkle
  });
  // 2.95s: Multiverse hyperspeed warp riser
  cue(2.92, d => {
    tone(180, 0.42, 'sawtooth', 0.07, 740, d);
    tone(360, 0.40, 'triangle', 0.06, 920, d + 0.04);
  });
  // 3.30s: NUSANTARA MULTIVERSE heroic slam fanfare
  cue(3.30, d => {
    tone(82, 0.65, 'sine', 0.14, -44, d);              // Sub impact boom
    tone(261.63, 1.30, 'sawtooth', 0.075, 0, d);       // C4
    tone(392.00, 1.30, 'triangle', 0.085, 0, d + 0.03);// G4
    tone(523.25, 1.35, 'triangle', 0.095, 0, d + 0.06);// C5
    tone(659.25, 1.25, 'sine', 0.08, 0, d + 0.09);     // E5
    tone(1046.50, 0.85, 'sine', 0.055, 0, d + 0.14);   // C6 sheen
  });
  return true;
}

function musicLoop() {
  try {
    if (AC && !muted && !bgmMuted && musicMode !== 'intro' && AC.state === 'running') {
      const fight = musicMode === 'fight';
      const tr = getCurrentBGM();
      const s32 = mstep % 32, s16 = mstep % 16;
      const mul = fight ? 1.0 : 0.56;
      const stepSec = (fight ? tr.ms : Math.round(tr.ms * 1.15)) / 1000;
      const ln = tr.lead[s32];
      const bn = tr.bass[s32];
      if (ln > 0) {
        const hz = midiHz(ln);
        bgmNote(hz, stepSec * 1.65, tr.wave, 0.13 * mul);
        bgmNote(hz * 1.005, stepSec * 1.35, 'triangle', 0.065 * mul);
      }
      if (bn > 0) {
        bgmNote(midiHz(bn), stepSec * 1.55, tr.bassWave, 0.165 * mul);
      }
      if (s16 % 8 === 0 && tr.chord) {
        for (const cm of tr.chord) bgmNote(midiHz(cm), stepSec * 3.4, 'triangle', 0.052 * mul);
      }
      if (tr.kick[s16]) bgmKick(0.30 * mul);
      if (tr.snare[s16]) bgmSnare(0.15 * mul);
      if (tr.hat[s16]) bgmNoise(0.025, (s16 % 2 === 0 ? 0.055 : 0.034) * mul, 6800);
      if (tr.koplo && (s16 === 3 || s16 === 6 || s16 === 11 || s16 === 14)) bgmKendang(s16 === 6 || s16 === 14, mul);
    }
  } catch (e) { }
  mstep++;
  const trCur = getCurrentBGM();
  const nextMs = musicMode === 'fight' ? trCur.ms : Math.round(trCur.ms * 1.15);
  setTimeout(musicLoop, nextMs);
}
