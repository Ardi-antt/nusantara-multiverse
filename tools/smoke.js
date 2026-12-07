// Uji asap headless: menjalankan semua scene dengan canvas palsu (tanpa browser)
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const noop = () => { };
function mkCtx() { const t = {}; return new Proxy(t, { get(o, k) { if (k in o) return o[k]; if (k === 'measureText') return s => ({ width: String(s).length * 6 }); if (k === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }); return noop; }, set(o, k, v) { o[k] = v; return true; } }); }
const mkCanvas = () => ({ width: 0, height: 0, style: {}, getContext: () => mkCtx(), getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 270 }), addEventListener: noop });
const game = mkCanvas();
const sandbox = {
  console, Math, Date, JSON, Uint8ClampedArray, URLSearchParams, performance,
  Image: function () { setTimeout(() => this.onload && this.onload(), 0); },
  innerWidth: 960, innerHeight: 540, location: { protocol: 'http:', host: 'localhost:3000', search: '' },
  matchMedia: () => ({ matches: false }),
  document: { getElementById: id => id === 'game' ? game : { style: { setProperty: noop }, classList: { add: noop, remove: noop, toggle: noop }, querySelectorAll: () => [], addEventListener: noop }, createElement: () => mkCanvas(), fonts: { load: noop } },
  addEventListener: noop, setTimeout, requestAnimationFrame: noop, WebSocket: function () { throw new Error('nows'); }
};
sandbox.window = sandbox;
vm.createContext(sandbox);
const src = ['core', 'art', 'stages', 'fighter', 'warlok', 'story', 'net', 'scenes'].map(f => fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8')).join('\n;\n');
vm.runInContext(src + `
;globalThis.__t = { frameN(n) { for (let i = 0; i < n; i++) { tick++; if (fade.dir === 1) { fade.a += .09; if (fade.a >= 1) { fade.a = 1; setNow(fade.next); fade.dir = -1; } } else { if (fade.dir === -1) { fade.a -= .09; if (fade.a <= 0) { fade.a = 0; fade.dir = 0; } } scene.update(); } clearPressed(); scene.draw(); } },
 press(c) { keys[c] = true; pressed[c] = true; }, rel(c) { keys[c] = false; }, go, VsModeScene, createTournament, advanceTournament, TournamentBracketScene, StageSelectScene, FightScene, POWERS, SKILL_QUOTES, SUMMON_QUOTES, SUPER_QUOTES, ULTIMATE_QUOTES, triggerCutIn, newFighter, fUpdate, assignSignatureLoadout, getSignatureLoadout, applyLoadout, resetFighter, updateProjs, BUFFS, CH, STAGE_LIST, BGM_TRACKS, pickRandomBGM, nextBGM, openHudEditor, closeHudEditor, get scene() { return scene; }, forcePowers(f, a, b) { f.powers = [POWERS.find(p => p.id === a), POWERS.find(p => p.id === b)]; } };`, sandbox);
const T = sandbox.__t;
const run = n => T.frameN(n);
run(60);
T.press('Enter'); run(45); T.press('Enter'); run(60);
for (let i = 0; i < 6; i++) { T.press('Enter'); run(35); }
console.log('story & menu ok');
// Uji StageSelectScene (P1 vs COM step 3/3) + VsModeScene + Tournament Bracket (4 & 8 petarung) + Practice Hide/Show
T.go(T.VsModeScene()); run(20);
const t8 = T.createTournament('king_nasir', 8);
T.go(T.TournamentBracketScene(t8)); run(20);
T.advanceTournament(t8, true); T.go(T.TournamentBracketScene(t8)); run(15);
T.advanceTournament(t8, true); T.go(T.TournamentBracketScene(t8)); run(15);
T.advanceTournament(t8, true); T.go(T.TournamentBracketScene(t8)); run(15);
if (t8.status !== 'champion' || t8.champion !== 'king_nasir') throw new Error('Tournament champion progression failed');
T.go(T.FightScene({ mode: 'practice', me: 'mas_gatot', opp: 'mas_rusdi', stage: 'padepokan', bonus: 0 }));
run(30); T.press('KeyH'); run(10); T.press('KeyH'); run(10);
console.log('tournament (8-bot bracket -> champion) & practice hide/show ok');
T.go(T.StageSelectScene('ayu', 'raka'));
run(30);
for (let i = 0; i < T.STAGE_LIST.length; i++) { T.press('KeyD'); run(20); }
console.log('stage select ok ->', T.STAGE_LIST.join(','));
// Uji 54 skill spesial tetap & 100% UNIK antar 27 karakter utama!
const ALL_IDS = ['ayu', 'raka', 'bayu', 'dimas', 'arga', 'jawara', 'bima', 'pakbos', 'reza', 'fajar', 'rebirth', 'decade', 'bimax', 'torga', 'naruto6', 'baryon', 'sasuke', 'itachi', 'amba_psht', 'amba_jas', 'kratos_old', 'kratos_yng', 'uzero', 'mas_rusdi', 'si_imut', 'king_nasir', 'mas_gatot'];
const seenSkills = new Set();
for (const cid of ALL_IDS) {
  const f1 = T.newFighter(cid, 0), f2 = T.newFighter(cid, 0);
  T.assignSignatureLoadout(f1); T.assignSignatureLoadout(f2);
  if (f1.powers[0].id !== f2.powers[0].id || f1.powers[1].id !== f2.powers[1].id) throw new Error('Non-fixed skill for ' + cid);
  for (const pw of f1.powers) {
    if (seenSkills.has(pw.id)) throw new Error('Duplicate skill across characters: ' + pw.id);
    seenSkills.add(pw.id);
  }
}
if (seenSkills.size !== 54) throw new Error('Expected 54 unique skills, got ' + seenSkills.size);
console.log('54 unique fixed signature skills ok ->', [...seenSkills].join(','));
// Uji 27 Ultimate Finishing unik per karakter + 54/27/27/27 kutipan cut-in karakter!
const finNames = new Set(ALL_IDS.map(id => T.getSignatureLoadout(id).finisherName));
if (finNames.size !== 27) throw new Error('Expected 27 unique finishers, got ' + finNames.size);
for (const sk of seenSkills) { if (!T.SKILL_QUOTES[sk]) throw new Error('Missing SKILL_QUOTES for ' + sk); }
for (const cid of ALL_IDS) {
  if (!T.SUMMON_QUOTES[cid]) throw new Error('Missing SUMMON_QUOTES for ' + cid);
  if (!T.SUPER_QUOTES[cid]) throw new Error('Missing SUPER_QUOTES for ' + cid);
  if (!T.ULTIMATE_QUOTES[cid]) throw new Error('Missing ULTIMATE_QUOTES for ' + cid);
}
console.log('27 unique ultimate finishers + 135 cut-in quotes ok ->', [...finNames].join(' | '));
// Uji BGM Random (7 tracks) & HUD Editor API
if (!Array.isArray(T.BGM_TRACKS) || T.BGM_TRACKS.length < 7) throw new Error('Expected >= 7 BGM tracks');
const tr1 = T.pickRandomBGM(); const tr2 = T.nextBGM();
if (!tr1 || !tr2 || tr1.id === tr2.id) throw new Error('BGM switch failed');
T.openHudEditor(); T.closeHudEditor(true);
console.log('BGM random (' + T.BGM_TRACKS.length + ' tracks) & HUD editor ok');
// Uji 14 Summon Unik per karakter + pastikan semuanya spawn & memberi damage!
const sumIds = new Set();
for (const cid of ALL_IDS) {
  const sig = T.getSignatureLoadout(cid);
  if (!sig.summon || sumIds.has(sig.summon.id)) throw new Error('Missing or duplicate summon for ' + cid);
  sumIds.add(sig.summon.id);
  const a = T.newFighter(cid, 0), b = T.newFighter('raka', 1); a.opp = b; b.opp = a;
  T.assignSignatureLoadout(a); T.assignSignatureLoadout(b); T.applyLoadout(a, 0); T.applyLoadout(b, 0);
  T.resetFighter(a, 140, 1); T.resetFighter(b, 260, -1); a.en = 100;
  const startHp = b.hp;
  for (let f = 0; f < 110; f++) { T.fUpdate(a, f === 2 ? { p3: 1 } : {}, b); T.fUpdate(b, {}, a); T.updateProjs(); }
  if (b.hp >= startHp) throw new Error('Summon did not deal damage for ' + cid);
}
console.log('27 unique summon skills ok ->', [...sumIds].join(','));
for (const [me, foe, stg] of [['king_nasir', 'mas_gatot', 'ikn'], ['mas_rusdi', 'si_imut', 'padepokan'], ['kratos_old', 'kratos_yng', 'midgard'], ['uzero', 'naruto6', 'nebula_m78']]) {
  let ended = null;
  T.go(T.FightScene({ mode: 'story', me, opp: foe, stage: stg, bonus: 20, onEnd: w => { ended = w; } }));
  run(40);
  const ks = ['KeyJ', 'KeyK', 'KeyU', 'KeyI', 'KeyA', 'KeyD', 'KeyW', 'KeyS'];
  for (let f = 0; f < 12000 && ended === null; f++) {
    if (f % 7 === 0) T.press(ks[(Math.random() * ks.length) | 0]);
    if (f % 23 === 0) for (const k of ['KeyA', 'KeyD', 'KeyS']) T.rel(k);
    if (f % 11 === 0) T.press('Enter');
    run(1);
  }
  console.log(me, 'vs', foe, 'ended ->', ended);
}
for (const p of T.POWERS) {
  const a = T.newFighter('ayu', 0), b = T.newFighter('raka', 1); a.opp = b; b.opp = a;
  a.powers = [p, p]; a.buff = T.BUFFS[0]; b.buff = T.BUFFS[1]; T.applyLoadout(a, 0); T.applyLoadout(b, 0);
  T.resetFighter(a, 200, 1); T.resetFighter(b, 260, -1); a.en = 100;
  let dealt = 0;
  for (let f = 0; f < 120; f++) { T.fUpdate(a, f === 5 ? { p1: 1 } : {}, b); T.fUpdate(b, {}, a); T.updateProjs(); }
  console.log(p.id.padEnd(8), 'opp hp', b.hp.toFixed(1), 'self hp', a.hp.toFixed(1), 'en', a.en.toFixed(1));
}
console.log('SMOKE OK');

