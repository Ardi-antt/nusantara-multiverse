'use strict';
// ===== NET: koneksi WebSocket untuk PVP online + Monitor Ping Sinyal Real-Time =====
const Net = {
  ws: null, onmsg: null, onclose: null, onsocial: null, _held: false, _buf: [], online: 0, rooms: 0,
  ping: null, pingSrc: 'http', _pingTimer: null, _httpBusy: false, _wsPingSentAt: 0, _samples: [], _probeTick: 0,
  REMOTE_ORIGIN: 'https://nusantara-multiverse.onrender.com',
  REMOTE_WS: 'wss://nusantara-multiverse.onrender.com',
  isNativeApp() {
    if (typeof window !== 'undefined' && window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function') {
      try { if (window.Capacitor.isNativePlatform()) return true; } catch (e) { }
    }
    if (typeof location === 'undefined') return false;
    if (location.protocol === 'capacitor:' || location.protocol === 'ionic:') return true;
    // Capacitor Android WebView menjalankan bundel lokal di https://localhost (tanpa port dev 3000)
    if (location.hostname === 'localhost' && !location.port) return true;
    return false;
  },
  url() {
    const q = new URLSearchParams(location.search).get('server');
    if (q) return q;
    if (this.isNativeApp()) return this.REMOTE_WS;
    if (location.protocol === 'file:') return this.REMOTE_WS;
    return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host;
  },
  _now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); },
  _recordPing(ms, src) {
    if (!Number.isFinite(ms) || ms < 0) return;
    const clamped = Math.max(1, Math.min(999, Math.round(ms)));
    this._samples.push(clamped);
    if (this._samples.length > 3) this._samples.shift();
    const sorted = this._samples.slice().sort((a, b) => a - b);
    this.ping = sorted[sorted.length >> 1]; // median-of-3: stabil tanpa lonjakan palsu!
    this.pingSrc = src || this.pingSrc;
  },
  probePing() {
    if (typeof document !== 'undefined' && document.hidden) return;
    if (this.isOpen()) {
      const ts = this._now();
      this._wsPingSentAt = ts;
      this.send({ t: 'ping', ts });
      return;
    }
    if (typeof fetch !== 'function' || typeof location === 'undefined' || location.protocol === 'file:') {
      this.ping = -1;
      return;
    }
    if (this._httpBusy) return;
    this._httpBusy = true;
    const wantHealth = (this._probeTick++ % 4) === 0;
    const baseOrigin = this.isNativeApp() ? this.REMOTE_ORIGIN : '';
    const endpoint = baseOrigin + (wantHealth ? '/health?t=' : '/ping?t=');
    const t0 = this._now();
    let done = false;
    const timer = setTimeout(() => {
      if (!done) { done = true; this._httpBusy = false; this.ping = -1; }
    }, 3500);
    fetch(endpoint + Date.now(), { cache: 'no-store', keepalive: true })
      .then(r => {
        const dt = this._now() - t0;
        if (!done) {
          done = true; clearTimeout(timer); this._httpBusy = false;
          if (r && r.ok) this._recordPing(dt, 'http');
          else this.ping = -1;
        }
        return (wantHealth && r && r.ok) ? r.json() : null;
      })
      .then(d => {
        if (d && typeof d === 'object') {
          if (typeof d.online === 'number') this.online = d.online;
          if (typeof d.rooms === 'number') this.rooms = d.rooms;
        }
      })
      .catch(() => {
        if (!done) { done = true; clearTimeout(timer); this._httpBusy = false; this.ping = -1; }
      });
  },
  startPingMonitor() {
    if (this._pingTimer || typeof setInterval !== 'function') return;
    setTimeout(() => this.probePing(), 120);
    this._pingTimer = setInterval(() => this.probePing(), 2200);
  },
  pingToInfo(ms) {
    if (ms == null) return { ms: null, bars: 0, col: '#78e4ff', text: '...ms', state: 'wait' };
    if (ms < 0) return { ms: -1, bars: 0, col: '#ff5868', text: 'OFF', state: 'off' };
    if (ms <= 70) return { ms, bars: 4, col: '#38f48c', text: ms + 'ms', state: 'good' };
    if (ms <= 140) return { ms, bars: 3, col: '#ffe44a', text: ms + 'ms', state: 'ok' };
    if (ms <= 240) return { ms, bars: 2, col: '#ff9632', text: ms + 'ms', state: 'warn' };
    return { ms, bars: 1, col: '#ff4a5a', text: ms + 'ms', state: 'bad' };
  },
  getPingInfo() { return this.pingToInfo(this.ping); },
  holdMessages() {
    this._held = true;
    this._buf = [];
    this.onmsg = null;
  },
  attachHandler(fn) {
    this._held = false;
    this.onmsg = fn;
    const queued = this._buf;
    this._buf = [];
    if (fn && queued.length) {
      for (const m of queued) fn(m);
    }
  },
  whenReady(onopen, onfail) {
    if (this.isOpen()) { onopen(); return; }
    // Jika socket sedang dalam proses CONNECTING (readyState === 0) dari layar sebelumnya, tunggu socket itu saja (jangan diputus & buka ulang!)
    if (this.ws && this.ws.readyState === 0) {
      const w = this.ws;
      const prevOpen = w.onopen;
      const prevErr = w.onerror;
      const prevClose = w.onclose;
      let done = false;
      w.onopen = () => {
        if (prevOpen) prevOpen();
        if (!done && Net.ws === w) { done = true; onopen(); }
      };
      w.onerror = () => {
        if (prevErr) prevErr();
        if (!done && Net.ws === w) { done = true; onfail('Tidak bisa terhubung ke server online'); }
      };
      w.onclose = () => {
        if (prevClose) prevClose();
        if (!done && Net.ws === w) { done = true; onfail('Server online tidak tersedia'); }
      };
      return;
    }
    this.connect(onopen, onfail);
  },
  connect(onopen, onfail) {
    this.close();
    const u = this.url();
    if (!u) { onfail('Buka game lewat server: jalankan "npm start" lalu buka http://localhost:3000'); return; }
    let opened = false, ws;
    try { ws = new WebSocket(u); } catch (e) { onfail('Alamat server tidak valid'); return; }
    this.ws = ws;
    ws.onopen = () => {
      opened = true;
      this.probePing();
      this.registerSelf();
      onopen();
    };
    ws.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'pong') {
        const ts = typeof m.ts === 'number' ? m.ts : this._wsPingSentAt;
        if (ts) Net._recordPing(Net._now() - ts, 'ws');
        return;
      }
      if (m.t === 'online') { Net.online = m.n || 0; Net.rooms = m.rooms || 0; return; }
      if (m.t === 'reg_ok') return;
      if (m.t === 'search_res' || m.t === 'friends_res' || m.t === 'friend_added' || m.t === 'mabar_invite' || m.t === 'mabar_err' || m.t === 'mabar_declined') {
        if (typeof Net.onsocial === 'function') Net.onsocial(m);
        if (m.t === 'mabar_declined' && Net.onmsg) Net.onmsg(m);
        return;
      }
      if (Net._held) { Net._buf.push(m); if (Net._buf.length > 64) Net._buf.shift(); return; }
      if (Net.onmsg) Net.onmsg(m);
    };
    ws.onerror = () => { if (!opened) onfail('Tidak bisa terhubung ke server online'); };
    ws.onclose = () => { if (!opened) onfail('Server online tidak tersedia'); else if (Net.ws === ws && Net.onclose) Net.onclose(); };
  },
  registerSelf(ch) {
    if (!this.isOpen()) return;
    const uid = typeof getPlayerId === 'function' ? getPlayerId() : '';
    const name = typeof getPlayerName === 'function' ? (getPlayerName() || 'PENANTANG') : 'PENANTANG';
    this.send({ t: 'reg', uid, name, ch: ch || this._lastCh || 'ayu' });
    if (ch) this._lastCh = ch;
  },
  isOpen() { return !!(this.ws && this.ws.readyState === 1); },
  send(o) {
    if (!this.ws || this.ws.readyState !== 1) return;
    // Anti-rubberband: tunda paket posisi rutin 's' jika buffer jaringan HP sedang padat, tapi selalu kirim hit/ko/ping!
    if (o && o.t === 's' && this.ws.bufferedAmount > 4096) return;
    this.ws.send(JSON.stringify(o));
  },
  close() {
    if (this.ws) { const w = this.ws; this.ws = null; w.onclose = w.onerror = w.onmessage = null; try { w.close(); } catch (e) { } }
    this.onmsg = null; this.onclose = null; this._held = false; this._buf = [];
  }
};
if (typeof window !== 'undefined') Net.startPingMonitor();
