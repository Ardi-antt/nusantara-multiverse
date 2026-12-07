// Salin hanya file client game (index.html, manifest, sw.js, js/, assets/) ke folder www/ untuk Capacitor Android APK/AAB
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'www');
const ITEMS = ['index.html', 'manifest.webmanifest', 'sw.js', 'js', 'assets'];

function rmrf(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}
function copyRec(src, dst) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      if (name.startsWith('_qa') || name === '__pycache__') continue;
      copyRec(path.join(src, name), path.join(dst, name));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

rmrf(OUT);
fs.mkdirSync(OUT, { recursive: true });
for (const item of ITEMS) {
  const src = path.join(ROOT, item);
  if (fs.existsSync(src)) copyRec(src, path.join(OUT, item));
}
console.log('Synced client bundle into www/ successfully.');
