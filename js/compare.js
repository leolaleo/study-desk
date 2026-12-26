/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Under each lesson: official pages to read more, and a place to note a mistake. */
'use strict';
const srcOf = l => (window.SOURCES?.l[l.id] || '').split('|').filter(Boolean).map(k => { const i = k.indexOf(':'), p = k.slice(0, i), n = k.slice(i + 1), b = SOURCES.b[p]; if (!b) return null; const fn = ['skl', 'pd', 'np', 'sp', 'pt', 'r', 'git'].includes(p); return {fn, url:b[1] + n + b[2], who:b[0], name:fn ? n.split('/').pop().replace(/^(numpy|pandas|torch|scipy)\./, '').replace(/^sklearn\..*\./, '') : p === 'act' ? 'Article ' + n : n.split('/').pop().replace(/[-_.]/g, ' ')}; }).filter(Boolean);
const ADVICE = {bio:'This lesson explains how such data work. For your own health, ask a doctor.', gov:'This lesson explains the idea of a rule. For your own case, ask a lawyer.'};
/* the lines under each lesson */
function more4(l) {
  const s = srcOf(l), a = s.filter(x => !x.fn), f = s.filter(x => x.fn), links = x => x.map(y => outside(y.url, `${y.who}: ${y.name}`)).join(', ');
  return `<section class="proof"><h2>Read more</h2>${a.length ? `<p><b>Official pages about it.</b> ${links(a)}.</p>` : ''}${f.length ? `<p><b>Functions in the code.</b> ${links(f)}.</p>` : ''}${s.length ? '' : `<p><b>Good places for this subject.</b> ${LINKS[l.track].slice(0, 3).map(x => outside(x[1], x[0])).join(', ')}.</p>`}${ADVICE[l.track] ? `<p class="small sub">${ADVICE[l.track]}</p>` : ''}
  <details class="wrong"><summary>Found a mistake?</summary><label for="repx">What is wrong or not clear?</label><textarea id="repx" rows="3" maxlength="800" placeholder="The third step says 12, but I get 14"></textarea><div class="row"><button data-rep="${l.id}">Keep this note</button></div><p class="small sub">Your notes wait on <a href="#me">your page</a>. There you can copy them all.</p></details></section>`;
}
const repText = () => S.rep.map(r => `${new Date(r.t).toISOString().slice(0, 10)}  ${r.id} (${L[r.id]?.title || 'unknown lesson'})\n${r.x}`).join('\n\n');
/* the notes, on your page */
const repList = () => !S.rep.length ? '' : `<section class="parked"><h2>Mistakes you noted</h2><ul class="plainlist">${S.rep.map((r, i) => `<li><span>${L[r.id] ? link(r.id) : esc(String(r.id))}<br>${esc(r.x)}</span><button class="plain" data-repx="${i}">Done</button></li>`).join('')}</ul><div class="row"><button class="ghost" data-repcopy>Copy all notes</button></div></section>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-rep],[data-repx],[data-repcopy]'); if (!b) return;
  if (b.dataset.rep) { const t = $('#repx'), x = t.value.trim(); if (x.length < 4) { toast('Write a few words first.'); return t.focus(); } S.rep.push({id:b.dataset.rep, x:x.slice(0, 800), t:now()}); S.rep = S.rep.slice(-200); save(); t.value = ''; t.closest('details').open = false; toast('Kept. You find it on your page.'); }
  else if (b.dataset.repx) { S.rep.splice(+b.dataset.repx, 1); save(); keep(mePage); }
  else copyText(repText());
});
