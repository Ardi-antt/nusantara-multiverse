// Server NUSANTARA MULTIVERSE: file statis + matchmaking PVP online & Room Code (WebSocket relay)
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.ttf': 'font/ttf', '.json': 'application/json', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};
const PUBLIC = new Set(['index.html', 'js', 'assets', 'style.css', 'manifest.webmanifest', 'sw.js']);

const server = http.createServer((req, res) => {
  let url = decodeURIComponent((req.url || '/').split('?')[0]);
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors);
    return res.end();
  }
  if (url === '/ping') {
    res.writeHead(200, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }, cors));
    return res.end('ok');
  }
  if (url === '/health') {
    res.writeHead(200, Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, cors));
    return res.end(JSON.stringify({ ok: true, game: 'NUSANTARA MULTIVERSE', online: wss.clients.size, rooms: rooms.size, uptime: Math.round(process.uptime()) }));
  }
  if (url === '/privacy' || url === '/privacy-policy') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    return res.end(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kebijakan Privasi - Nusantara Multiverse</title><style>body{font-family:system-ui,sans-serif;max-width:720px;margin:32px auto;padding:0 18px;background:#090d1a;color:#e8eef8;line-height:1.65}h1,h2{color:#ffd84a}a{color:#58d8ff}</style></head><body><h1>Kebijakan Privasi — Nusantara Multiverse</h1><p>Terakhir diperbarui: Desember 2026</p><h2>1. Data yang Disimpan</h2><p>Nusantara Multiverse hanya menyimpan nama panggilan (username) pemain, preferensi audio/BGM, dan tata letak tombol HUD secara lokal di perangkat Anda (<code>localStorage</code>). Kami tidak mengumpulkan data pribadi sensitif seperti email, nomor telepon, lokasi GPS, atau kontak.</p><h2>2. Mode PvP Online</h2><p>Saat bermain PvP Online, nama panggilan sementara dan data status pertandingan (posisi karakter & aksi duel) dikirim secara real-time melalui koneksi aman WebSocket (WSS) semata-mata untuk menyinkronkan laga antar pemain dan tidak disimpan secara permanen di server.</p><h2>3. Kontak Pengembang</h2><p>Untuk pertanyaan terkait privasi atau penghapusan data lokal (cukup hapus data aplikasi di Pengaturan Android), hubungi pengembang melalui repositori resmi game.</p></body></html>`);
  }
  if (url === '/.well-known/assetlinks.json') {
    const alPath = path.join(ROOT, '.well-known', 'assetlinks.json');
    if (fs.existsSync(alPath)) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' });
      return res.end(fs.readFileSync(alPath));
    }
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end('[]');
  }
  if (url === '/') url = '/index.html';
  const rel = path.normalize(url).replace(/^([\\/])+/, '');
  const top = rel.split(/[\\/]/)[0];
  const file = path.join(ROOT, rel);
  if (!PUBLIC.has(top) || !file.startsWith(ROOT)) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const ext = path.extname(file);
    const mime = MIME[ext] || 'application/octet-stream';
    const isAsset = top === 'assets';
    const cc = isAsset ? 'public, max-age=86400' : 'no-store, no-cache, must-revalidate';
    const acceptGzip = /\bgzip\b/i.test(String(req.headers['accept-encoding'] || ''));
    const compressible = ext === '.js' || ext === '.html' || ext === '.css' || ext === '.json';
    if (acceptGzip && compressible && data.length > 1024) {
      zlib.gzip(data, { level: 6 }, (zerr, gz) => {
        if (zerr) {
          res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': cc });
          return res.end(data);
        }
        res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': cc, 'Content-Encoding': 'gzip', 'Vary': 'Accept-Encoding' });
        res.end(gz);
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': cc });
    res.end(data);
  });
});

// Optimasi TCP_NODELAY + HTTP Keep-Alive untuk latensi PvP real-time & server 24 jam nonstop!
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;
server.on('connection', sock => { try { sock.setNoDelay(true); } catch (e) { } });

const wss = new WebSocketServer({ server, maxPayload: 4096, perMessageDeflate: false });
let queue = [];
const rooms = new Map(); // code -> { host: ws, ch: string, stage: number }
const onlineByUid = new Map(); // uid -> ws
const userDir = new Map(); // uid -> { uid, name, ch, lastSeen }
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function cleanUid(s) {
  const c = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  return c.length >= 4 ? c : '';
}
function registerUser(ws, uidRaw, nameRaw, chRaw) {
  const uid = cleanUid(uidRaw) || ws.uid || ('NM' + String(10000 + Math.floor(Math.random() * 89999)));
  if (ws.uid && ws.uid !== uid && onlineByUid.get(ws.uid) === ws) onlineByUid.delete(ws.uid);
  ws.uid = uid;
  if (nameRaw != null) ws.uname = cleanName(nameRaw);
  else if (!ws.uname) ws.uname = 'PENANTANG';
  if (chRaw != null) ws.ch = String(chRaw || 'ayu').slice(0, 14);
  else if (!ws.ch) ws.ch = 'ayu';
  onlineByUid.set(uid, ws);
  userDir.set(uid, { uid, name: ws.uname, ch: ws.ch, lastSeen: Date.now() });
  if (userDir.size > 600) {
    const oldest = [...userDir.entries()].sort((a, b) => a[1].lastSeen - b[1].lastSeen)[0];
    if (oldest && !onlineByUid.has(oldest[0])) userDir.delete(oldest[0]);
  }
  return uid;
}

function genRoomCode() {
  for (let tries = 0; tries < 50; tries++) {
    let c = '';
    for (let i = 0; i < 5; i++) c += CODE_CHARS[(Math.random() * CODE_CHARS.length) | 0];
    if (!rooms.has(c)) return c;
  }
  return String(Date.now()).slice(-5);
}

function cleanName(s) {
  const c = String(s || '').replace(/[^A-Za-z0-9 _-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  return c.length >= 2 ? c : 'PENANTANG';
}
function send(ws, obj) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); }
function broadcastOnline() {
  const n = wss.clients.size;
  const r = rooms.size;
  wss.clients.forEach(c => send(c, { t: 'online', n, rooms: r }));
}
function cleanupWaiting(ws) {
  const now = Date.now();
  queue = queue.filter(q => q !== ws && q.readyState === 1 && q.isAlive !== false && !q.peer && (now - (q.lastSeen || 0)) <= 14000);
  if (ws.roomCode) {
    const rm = rooms.get(ws.roomCode);
    if (rm && rm.host === ws) rooms.delete(ws.roomCode);
    ws.roomCode = null;
  }
}
function stopMatch(match) {
  if (!match) return;
  if (match.timer) { clearInterval(match.timer); match.timer = null; }
  if (match.readyTimer) { clearTimeout(match.readyTimer); match.readyTimer = null; }
  if (match.pauseTimer) { clearInterval(match.pauseTimer); match.pauseTimer = null; }
  if (match.p0 && match.p0.match === match) match.p0.match = null;
  if (match.p1 && match.p1.match === match) match.p1.match = null;
}
function getPauseRemSec(match) {
  const now = Date.now();
  return [0, 1].map(i => {
    let ms = match.pauseRemMs[i];
    if (match.pausedBy === i && match.pauseStartedAt) {
      ms = Math.max(0, ms - (now - match.pauseStartedAt));
    }
    return Math.ceil(ms / 1000);
  });
}
function resumeServerPause(match, autoResume) {
  if (!match || match.pausedBy < 0) return;
  const by = match.pausedBy;
  const elapsed = match.pauseStartedAt ? (Date.now() - match.pauseStartedAt) : 0;
  match.pauseRemMs[by] = autoResume ? 0 : Math.max(0, match.pauseRemMs[by] - elapsed);
  match.pausedBy = -1;
  match.pauseStartedAt = 0;
  if (match.pauseTimer) { clearInterval(match.pauseTimer); match.pauseTimer = null; }
  const rem = getPauseRemSec(match);
  send(match.p0, { t: 'pause_state', paused: false, by: -1, rem, autoResume: !!autoResume });
  send(match.p1, { t: 'pause_state', paused: false, by: -1, rem, autoResume: !!autoResume });
}
function createMatch(p0, p1) {
  const match = {
    p0, p1,
    round: 1, clock: 60, active: false, endedRd: 0,
    readyRd: 0, readySet: new Set(), hp: [100, 100],
    pauseRemMs: [60000, 60000], pausedBy: -1, pauseStartedAt: 0, pauseTimer: null,
    timer: null, readyTimer: null
  };
  p0.match = match; p0.side = 0;
  p1.match = match; p1.side = 1;
  return match;
}
function startServerRound(match, rd) {
  if (!match || match.endedRd >= rd || (match.active && match.round === rd)) return;
  if (match.readyTimer) { clearTimeout(match.readyTimer); match.readyTimer = null; }
  if (match.timer) { clearInterval(match.timer); match.timer = null; }
  if (match.pausedBy >= 0) resumeServerPause(match, false);
  match.round = rd;
  match.clock = 60;
  match.active = true;
  match.hp = [100, 100];
  match.readySet.clear();
  send(match.p0, { t: 'rgo', rd, clk: 60 });
  send(match.p1, { t: 'rgo', rd, clk: 60 });
  match.timer = setInterval(() => {
    if (!match.active || match.round !== rd) { clearInterval(match.timer); match.timer = null; return; }
    if (match.pausedBy >= 0) return; // Jeda timer ronde selama PVP sedang di-pause!
    match.clock = Math.max(0, match.clock - 1);
    send(match.p0, { t: 'tick', rd, clk: match.clock });
    send(match.p1, { t: 'tick', rd, clk: match.clock });
    if (match.clock <= 0) {
      match.active = false;
      match.endedRd = rd;
      clearInterval(match.timer); match.timer = null;
      const w = match.hp[0] > match.hp[1] ? 0 : (match.hp[1] > match.hp[0] ? 1 : -1);
      send(match.p0, { t: 'time', rd, w });
      send(match.p1, { t: 'time', rd, w });
    }
  }, 1000);
}
function leavePeer(ws) {
  if (ws.match) stopMatch(ws.match);
  if (ws.peer) {
    send(ws.peer, { t: 'left' });
    ws.peer.peer = null;
    ws.peer = null;
  }
}

wss.on('connection', ws => {
  if (ws._socket && ws._socket.setNoDelay) { try { ws._socket.setNoDelay(true); } catch (e) { } }
  ws.isAlive = true;
  ws.lastSeen = Date.now();
  ws.peer = null;
  ws.roomCode = null;
  ws.on('pong', () => { ws.isAlive = true; ws.lastSeen = Date.now(); });
  broadcastOnline();

  ws.on('message', raw => {
    ws.isAlive = true;
    ws.lastSeen = Date.now();
    const text = raw.toString();
    let m;
    try { m = JSON.parse(text); } catch (e) { return; }

    if (m.t === 'reg') {
      const uid = registerUser(ws, m.uid, m.name, m.ch);
      send(ws, { t: 'reg_ok', uid, name: ws.uname });
      return;
    }
    if (m.t === 'search_user') {
      const q = String(m.q || '').trim().toLowerCase().slice(0, 24);
      const qUp = q.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (q.length < 2 && qUp.length < 2) { send(ws, { t: 'search_res', q: m.q || '', list: [] }); return; }
      const res = [];
      for (const [uid, info] of userDir.entries()) {
        if (uid === ws.uid) continue;
        const live = onlineByUid.get(uid);
        const isOnline = !!(live && live.readyState === 1 && live.isAlive !== false);
        const nm = (isOnline && live.uname) ? live.uname : info.name;
        const ch = (isOnline && live.ch) ? live.ch : info.ch;
        if (!q || nm.toLowerCase().includes(q) || (qUp && uid.includes(qUp))) {
          res.push({ uid, name: nm, ch, online: isOnline, inMatch: !!(isOnline && live.peer) });
        }
      }
      res.sort((a, b) => (b.online - a.online) || (a.inMatch - b.inMatch) || a.name.localeCompare(b.name));
      send(ws, { t: 'search_res', q: m.q || '', list: res.slice(0, 14) });
      return;
    }
    if (m.t === 'friends_status') {
      const uids = Array.isArray(m.uids) ? m.uids.slice(0, 50) : [];
      const map = {};
      for (const rawId of uids) {
        const uid = cleanUid(rawId);
        if (!uid) continue;
        const live = onlineByUid.get(uid);
        const info = userDir.get(uid);
        const isOnline = !!(live && live.readyState === 1 && live.isAlive !== false);
        map[uid] = {
          uid,
          name: (isOnline && live.uname) ? live.uname : (info ? info.name : ''),
          ch: (isOnline && live.ch) ? live.ch : (info ? info.ch : ''),
          online: isOnline,
          inMatch: !!(isOnline && live.peer)
        };
      }
      send(ws, { t: 'friends_res', map });
      return;
    }
    if (m.t === 'friend_add') {
      const toUid = cleanUid(m.toUid);
      registerUser(ws, m.uid || ws.uid, m.name || ws.uname, m.ch || ws.ch);
      const target = toUid ? onlineByUid.get(toUid) : null;
      if (target && target !== ws && target.readyState === 1) {
        send(target, { t: 'friend_added', from: { uid: ws.uid, name: ws.uname, ch: ws.ch } });
      }
      return;
    }
    if (m.t === 'mabar_invite') {
      const toUid = cleanUid(m.toUid);
      registerUser(ws, m.uid || ws.uid, m.name || ws.uname, m.ch || ws.ch);
      const target = toUid ? onlineByUid.get(toUid) : null;
      if (!target || target.readyState !== 1) {
        send(ws, { t: 'mabar_err', msg: 'Teman sedang offline.' });
        return;
      }
      if (target === ws) {
        send(ws, { t: 'mabar_err', msg: 'Tidak bisa mengajak diri sendiri.' });
        return;
      }
      if (target.peer) {
        send(ws, { t: 'mabar_err', msg: (target.uname || 'Teman') + ' sedang bertarung.' });
        return;
      }
      cleanupWaiting(ws);
      leavePeer(ws);
      const stg = Number.isInteger(m.stage) && m.stage >= 0 && m.stage < 12 ? m.stage : -1;
      const code = genRoomCode();
      ws.roomCode = code;
      rooms.set(code, { host: ws, ch: ws.ch, uname: ws.uname, uid: ws.uid, stage: stg, invitedUid: target.uid, createdAt: Date.now() });
      send(ws, { t: 'room_created', code, stage: stg, invitedName: target.uname, invitedUid: target.uid });
      send(target, { t: 'mabar_invite', code, fromUid: ws.uid, fromName: ws.uname, fromCh: ws.ch, stage: stg });
      broadcastOnline();
      return;
    }
    if (m.t === 'mabar_decline') {
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      const rm = code ? rooms.get(code) : null;
      if (rm && rm.host && rm.host.readyState === 1) {
        send(rm.host, { t: 'mabar_declined', byName: ws.uname || 'Teman', code });
      }
      return;
    }

    if (m.t === 'find') {
      cleanupWaiting(ws);
      leavePeer(ws);
      registerUser(ws, m.uid || ws.uid, m.name, m.ch);
      const now = Date.now();
      let other = null;
      while (queue.length) {
        const cand = queue.shift();
        if (cand && cand !== ws && cand.readyState === 1 && cand.isAlive !== false && !cand.peer && (now - (cand.lastSeen || 0)) <= 14000) {
          other = cand;
          break;
        }
      }
      if (other) {
        const seed = (Math.random() * 1e9) | 0;
        const stage = (Math.random() * 12) | 0;
        ws.peer = other; other.peer = ws;
        createMatch(other, ws);
        send(other, { t: 'match', side: 0, seed, stage, opp: ws.ch, oppName: ws.uname, oppUid: ws.uid || '' });
        send(ws, { t: 'match', side: 1, seed, stage, opp: other.ch, oppName: other.uname || 'PENANTANG', oppUid: other.uid || '' });
      } else {
        queue.push(ws);
        send(ws, { t: 'wait' });
      }
      broadcastOnline();
    } else if (m.t === 'create_room') {
      cleanupWaiting(ws);
      leavePeer(ws);
      registerUser(ws, m.uid || ws.uid, m.name, m.ch);
      const stg = Number.isInteger(m.stage) && m.stage >= 0 && m.stage < 12 ? m.stage : -1;
      const code = genRoomCode();
      ws.roomCode = code;
      rooms.set(code, { host: ws, ch: ws.ch, uname: ws.uname, uid: ws.uid, stage: stg, createdAt: Date.now() });
      send(ws, { t: 'room_created', code, stage: stg });
      broadcastOnline();
    } else if (m.t === 'join_room') {
      cleanupWaiting(ws);
      leavePeer(ws);
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      if (!code || code.length < 4) {
        send(ws, { t: 'room_err', msg: 'Masukkan kode room 5 karakter yang valid.' });
        return;
      }
      const rm = rooms.get(code);
      if (!rm || !rm.host || rm.host.readyState !== 1) {
        if (rm) rooms.delete(code);
        send(ws, { t: 'room_err', msg: 'Room "' + code + '" tidak ditemukan atau sudah tutup.' });
        broadcastOnline();
        return;
      }
      if (rm.host === ws) {
        send(ws, { t: 'room_err', msg: 'Tidak bisa masuk ke room buatan sendiri.' });
        return;
      }
      registerUser(ws, m.uid || ws.uid, m.name, m.ch);
      const host = rm.host;
      rooms.delete(code);
      host.roomCode = null;
      const seed = (Math.random() * 1e9) | 0;
      const stage = (rm.stage >= 0 && rm.stage < 12) ? rm.stage : ((Math.random() * 12) | 0);
      ws.peer = host; host.peer = ws;
      createMatch(host, ws);
      send(host, { t: 'match', side: 0, seed, stage, opp: ws.ch, oppName: ws.uname, oppUid: ws.uid || '', room: code });
      send(ws, { t: 'match', side: 1, seed, stage, opp: rm.ch, oppName: rm.uname || 'PENANTANG', oppUid: rm.uid || '', room: code });
      broadcastOnline();
    } else if (m.t === 'cancel') {
      if (!ws.peer) cleanupWaiting(ws);
      broadcastOnline();
    } else if (m.t === 'leave_match') {
      cleanupWaiting(ws);
      leavePeer(ws);
      broadcastOnline();
    } else if (m.t === 'ping') {
      send(ws, { t: 'pong', ts: m.ts });
    } else if (m.t === 'ready' && ws.match) {
      const match = ws.match;
      const rd = Number.isInteger(m.rd) ? m.rd : match.round;
      if (rd <= match.endedRd) return;
      if (match.active && match.round === rd) {
        send(ws, { t: 'rgo', rd, clk: match.clock });
        return;
      }
      if (match.readyRd !== rd) {
        match.readyRd = rd;
        match.readySet.clear();
        if (match.readyTimer) { clearTimeout(match.readyTimer); match.readyTimer = null; }
      }
      match.readySet.add(ws.side);
      if (match.readySet.size >= 2) {
        startServerRound(match, rd);
      } else if (!match.readyTimer) {
        match.readyTimer = setTimeout(() => startServerRound(match, rd), 1800);
      }
    } else if (m.t === 'pause_req' && ws.match) {
      const match = ws.match;
      if (!match.active) return;
      if (match.pausedBy >= 0) {
        send(ws, { t: 'pause_state', paused: true, by: match.pausedBy, rem: getPauseRemSec(match) });
        return;
      }
      const side = ws.side;
      if (match.pauseRemMs[side] <= 250) {
        match.pauseRemMs[side] = 0;
        send(ws, { t: 'pause_denied', msg: 'Jatah pause 60 detikmu sudah habis!', rem: getPauseRemSec(match) });
        return;
      }
      match.pausedBy = side;
      match.pauseStartedAt = Date.now();
      let lastSecSent = -1;
      const initRem = getPauseRemSec(match);
      lastSecSent = initRem[side];
      send(match.p0, { t: 'pause_state', paused: true, by: side, rem: initRem });
      send(match.p1, { t: 'pause_state', paused: true, by: side, rem: initRem });
      if (match.pauseTimer) clearInterval(match.pauseTimer);
      match.pauseTimer = setInterval(() => {
        if (!match.active || match.pausedBy !== side) { clearInterval(match.pauseTimer); match.pauseTimer = null; return; }
        const elapsed = Date.now() - match.pauseStartedAt;
        const leftMs = match.pauseRemMs[side] - elapsed;
        if (leftMs <= 0) {
          resumeServerPause(match, true);
          return;
        }
        const rem = getPauseRemSec(match);
        if (rem[side] !== lastSecSent) {
          lastSecSent = rem[side];
          send(match.p0, { t: 'pause_tick', by: side, rem });
          send(match.p1, { t: 'pause_tick', by: side, rem });
        }
      }, 250);
    } else if (m.t === 'pause_resume' && ws.match) {
      const match = ws.match;
      if (match.pausedBy === ws.side) resumeServerPause(match, false);
    } else if (m.t === 'surrender' && ws.match) {
      const match = ws.match;
      if (match.pausedBy >= 0) resumeServerPause(match, false);
      match.active = false;
      match.endedRd = 99;
      const loser = ws.side;
      const winner = 1 - loser;
      send(match.p0, { t: 'surrender_end', loser, winner });
      send(match.p1, { t: 'surrender_end', loser, winner });
      stopMatch(match);
    } else if ((m.t === 'ko' || m.t === 'fin') && ws.match) {
      const match = ws.match;
      const rd = Number.isInteger(m.rd) ? m.rd : match.round;
      if (rd <= match.endedRd) return;
      if (match.pausedBy >= 0) resumeServerPause(match, false);
      match.active = false;
      match.endedRd = rd;
      if (match.timer) { clearInterval(match.timer); match.timer = null; }
      if (ws.peer && ws.peer.readyState === 1) ws.peer.send(text);
    } else if (ws.peer && ws.peer.readyState === 1) {
      if (m.t === 's' && ws.match && typeof m.hp === 'number') ws.match.hp[ws.side] = m.hp;
      ws.peer.send(text); // fast-path relay langsung tanpa re-JSON.stringify (hemat latensi & CPU!)
    }
  });

  ws.on('close', () => {
    if (ws.uid && onlineByUid.get(ws.uid) === ws) onlineByUid.delete(ws.uid);
    cleanupWaiting(ws);
    leavePeer(ws);
    broadcastOnline();
  });
  ws.on('error', () => {});
});

setInterval(() => {
  const now = Date.now();
  queue = queue.filter(q => q && q.readyState === 1 && q.isAlive !== false && !q.peer && (now - (q.lastSeen || 0)) <= 14000);
  wss.clients.forEach(ws => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 10000);

server.listen(PORT, '0.0.0.0', () => {
  console.log('==============================================');
  console.log(' NUSANTARA MULTIVERSE  -  server berjalan');
  console.log(' Buka: http://localhost:' + PORT);
  console.log(' PVP online: Quick Match + Create/Join Room Code');
  console.log('==============================================');
});
