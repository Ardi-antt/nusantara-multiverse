// Uji server matchmaking: Quick Match + Create/Join Room Code + relay pesan
const WebSocket = require('ws');
const url = 'ws://localhost:' + (process.env.PORT || 3000);

function waitMsg(ws, pred, ms = 2000) {
  return new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('timeout')), ms);
    const fn = raw => {
      const m = JSON.parse(raw);
      if (pred(m)) { clearTimeout(t); ws.off('message', fn); res(m); }
    };
    ws.on('message', fn);
  });
}

(async () => {
  // 1. Uji Quick Match
  const a = new WebSocket(url), b = new WebSocket(url);
  await Promise.all([new Promise(r => a.once('open', r)), new Promise(r => b.once('open', r))]);
  const maP = waitMsg(a, m => m.t === 'match'), mbP = waitMsg(b, m => m.t === 'match');
  a.send(JSON.stringify({ t: 'find', ch: 'rebirth', name: 'Sento_ID' }));
  b.send(JSON.stringify({ t: 'find', ch: 'decade', name: 'Tsukasa99' }));
  const [ma, mb] = await Promise.all([maP, mbP]);
  if (ma.oppName !== 'Tsukasa99' || mb.oppName !== 'Sento_ID') throw new Error('Username relay mismatch');
  const bGotS = waitMsg(b, m => m.t === 's'), aGotHit = waitMsg(a, m => m.t === 'hit');
  a.send(JSON.stringify({ t: 's', x: 1 }));
  b.send(JSON.stringify({ t: 'hit', dmg: 5 }));
  await Promise.all([bGotS, aGotHit]);
  console.log('Quick Match OK:', ma.side, mb.side, 'seed', ma.seed);
  a.close(); b.close();

  // 2. Uji Create Room + Error Kode Salah + Join Room
  const h = new WebSocket(url), g = new WebSocket(url);
  await Promise.all([new Promise(r => h.once('open', r)), new Promise(r => g.once('open', r))]);
  const createdP = waitMsg(h, m => m.t === 'room_created');
  h.send(JSON.stringify({ t: 'create_room', ch: 'bima', name: 'HostBima', stage: 2 }));
  const created = await createdP;
  if (!created.code || created.code.length < 4) throw new Error('Invalid room code');

  const errP = waitMsg(g, m => m.t === 'room_err');
  g.send(JSON.stringify({ t: 'join_room', code: 'ZZZZZ', ch: 'fajar', name: 'GuestFajar' }));
  const errM = await errP;
  if (!errM.msg) throw new Error('Expected room_err');

  const mhP = waitMsg(h, m => m.t === 'match'), mgP = waitMsg(g, m => m.t === 'match');
  g.send(JSON.stringify({ t: 'join_room', code: created.code, ch: 'fajar', name: 'GuestFajar' }));
  const [mh, mg] = await Promise.all([mhP, mgP]);
  if (mh.stage !== 2 || mg.stage !== 2 || mh.opp !== 'fajar' || mg.opp !== 'bima' || mh.room !== created.code || mh.oppName !== 'GuestFajar' || mg.oppName !== 'HostBima') {
    throw new Error('Room match mismatch: ' + JSON.stringify({ mh, mg }));
  }
  console.log('Room Code OK:', created.code, 'stage', mh.stage, 'host vs', mh.opp);
  h.close(); g.close();
  console.log('SERVER OK');
  process.exit(0);
})().catch(e => { console.error('SERVER FAIL:', e.message); process.exit(1); });
