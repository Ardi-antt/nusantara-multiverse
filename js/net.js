'use strict';
// ===== NET: koneksi WebSocket untuk PVP online =====
const Net = {
  ws: null, onmsg: null, onclose: null, online: 0, rooms: 0,
  url() {
    const q = new URLSearchParams(location.search).get('server');
    if (q) return q;
    if (location.protocol === 'file:') return null;
    return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host;
  },
  connect(onopen, onfail) {
    this.close();
    const u = this.url();
    if (!u) { onfail('Buka game lewat server: jalankan "npm start" lalu buka http://localhost:3000'); return; }
    let opened = false, ws;
    try { ws = new WebSocket(u); } catch (e) { onfail('Alamat server tidak valid'); return; }
    this.ws = ws;
    ws.onopen = () => { opened = true; onopen(); };
    ws.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'online') { Net.online = m.n || 0; Net.rooms = m.rooms || 0; return; }
      if (Net.onmsg) Net.onmsg(m);
    };
    ws.onerror = () => { if (!opened) onfail('Tidak bisa terhubung ke server online'); };
    ws.onclose = () => { if (!opened) onfail('Server online tidak tersedia'); else if (Net.ws === ws && Net.onclose) Net.onclose(); };
  },
  isOpen() { return !!(this.ws && this.ws.readyState === 1); },
  send(o) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(o)); },
  close() {
    if (this.ws) { const w = this.ws; this.ws = null; w.onclose = w.onerror = w.onmessage = null; try { w.close(); } catch (e) { } }
    this.onmsg = null; this.onclose = null;
  }
};
