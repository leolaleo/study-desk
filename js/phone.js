/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The page on a phone: as an app on the home screen, also without the internet. */
'use strict';
const SITE = /^https?:$/.test(location.protocol) && !window.HOST;
if (SITE && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const onPhone = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 900;
const homeSteps = '<ol class="small"><li><b>iPhone, iPad:</b> open it in Safari, press Share, then “Add to Home Screen”.</li><li><b>Android:</b> open it in Chrome, press the three dots, then “Add to Home screen” or “Install app”.</li></ol>';
function phoneHelp() {
  if (window.HOST) return `<h3>On your phone</h3><p class="small sub">Open the same link in the browser of your phone and sign in there. Your progress is saved with your account, so you can carry on where you stopped.</p>`;
  if (SITE) return `<h3>On your phone</h3><p class="small sub">Open this address on your phone: <b class="addr">${esc(location.origin + location.pathname.replace(/index\.html$/, ''))}</b></p>${homeSteps}<p class="small sub">Then it opens like an app, and lessons, games and SQL also work without the internet. To have Python and the voices offline too, press the button once. That is about 330 MB, so better use WiFi.</p><button class="ghost" data-do="keepall">Keep everything on this device</button><p class="small sub" id="keepmsg" role="status"></p>`;
  return `<h3>On your phone</h3><p class="small sub">The easiest way is a free website: put this folder on GitHub and switch on Settings, Pages there. Then open the address on your phone.</p>${homeSteps}<p class="small sub">On Android you can also copy the file <b>study-desk-phone.html</b> to the phone and open it with Chrome.</p>`;
}
async function keepAll(b) {
  const tell = t => { const m = $('#keepmsg'); if (m) m.textContent = t; }; b.disabled = true;
  try {
    const box = await caches.open('study-desk'); await addScript('python/index.js'); await addScript('voice/index.js').catch(() => {}); const l = [...new Set(['python/index.js', 'voice/index.js', 'lib/sql-asm.js', 'read/core.js', 'read/eng.js', 'rlang/webr.js', 'rlang/files.js', 'rlang/wasm.js', 'llm/index.js', 'llm/wllama.js', 'llm/wasm.js', ...Array.from({length:6}, (_, i) => `llm/model-${i}.js`), ...Object.values(window.PY_INDEX || {}).map(x => 'python/' + x.js), ...Object.values(window.VOICE_INDEX || {}).flat().map(x => 'voice/' + x)])]; let n = 0;
    for (const f of l) { if (!await box.match(f)) { const r = await fetch(f); if (r.ok) await box.put(f, r); } tell(`${Math.round(++n / l.length * 100)}% loaded`); } navigator.storage?.persist?.(); tell('Done. Everything works on this device without the internet now.');
  } catch (e) { tell('That did not work. Is there enough free space, and are you online?'); } b.disabled = false;
}
