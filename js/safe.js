/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* When something breaks: the page says so in plain words, offers a way on, and keeps the progress. */
'use strict';
/* copying is blocked in some browsers. Then the text is shown, ready to be copied by hand. */
async function copyText(t, done = 'Copied.') {
  try { await navigator.clipboard.writeText(t); toast(done); return true; } catch {}
  let b = $('#copybox'); if (!b) { b = document.createElement('div'); b.id = 'copybox'; document.body.append(b); } b.innerHTML = '<label for="copyta">Copying is blocked here. Copy it by hand:</label><textarea id="copyta" rows="6" readonly></textarea><button type="button">Close</button>'; const a = $('textarea', b); a.value = t; $('button', b).onclick = () => b.remove(); a.focus(); a.select(); return false;
}

function bar(html, id = 'warnbar') { let b = $('#' + id); if (!b) { b = document.createElement('div'); b.id = id; b.className = 'warnbar'; b.setAttribute('role', 'alert'); document.body.append(b); } b.innerHTML = `${html}<button class="plain" type="button" data-x>Close</button>`; $('[data-x]', b).onclick = () => b.remove(); }
function stumble(e, where) {
  console.error('page did not open:', where, e); const a = $('#app');
  a.innerHTML = `<div class="wrap narrow"><h1 class="h2">This page stumbled</h1><p>Your progress is safe. Try it once more. If it happens again, save your progress as a file and copy the message.</p><div class="row"><button type="button" onclick="render()">Try again</button><a class="btn ghost" href="#study">To the subjects</a><button class="ghost" type="button" data-do="export">Save my progress as a file</button></div><pre class="out bad">${esc(where)}: ${esc(e?.message || e)}</pre></div>`;
}
window.saveTrouble = (bad, e) => { if (!bad) { $('#warnbar')?.remove(); return; } bar(`<p><b>The browser cannot save your progress.</b> ${/quota/i.test(e?.name + e?.message) ? 'Its storage is full.' : 'Perhaps this is a private window, or saving is switched off.'} You can go on learning. Save your progress as a file before you close the page.</p><button type="button" data-do="export">Save my progress as a file</button>`); };
if (LOST.length) setTimeout(() => bar(`<p><b>${LOST.length} lessons could not be loaded.</b> A file in the folder “content” is missing or damaged. Everything else works. Unpack the whole folder again to get them back.</p>`, 'lostbar'), 800);
