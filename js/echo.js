/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Echoes: revision that comes to you. A lesson that you are about to forget does not wait in a list. It calls:
   - while you study, one small question at a good moment (when you change the lesson, or after some quiet reading)
   - on the start page, the first question of the day stands right there
   - when the page is in the background: a message from the browser, a number on the tab and on the app
   - when the page is closed: your own calendar rings, and the reminder is the question itself
   And you can see it: the titles of lessons that fade lose their letters, and get them back when you remember. */
'use strict';
/* questions made from the words of a lesson, so that the same lesson can ask in many ways */
const WORDSOF = {}; for (const t of TRACKS) WORDSOF[t.id] = TR[t.id].lessons.flatMap(l => (l.g?.w || []).filter(([a, b]) => a.length < 40 && b && b.length > 12).map(([a, b]) => ({a:plain(a), b:plain(b), l})));
const Made = {
  /* which word fits? or: what does it mean? */
  word(l, R = Math.random) {
    const own = WORDSOF[l.track].filter(w => w.l === l); if (!own.length) return null; const w = own[R() * own.length | 0], pool = WORDSOF[l.track].filter(x => x.l !== l && x.a.toLowerCase() !== w.a.toLowerCase() && Math.abs(x.l.level - l.level) < 2), others = mix(pool, R).slice(0, 3); if (others.length < 3) return null;
    const flip = R() < .5, hide = w.b.toLowerCase().includes(w.a.toLowerCase()); return flip || hide ? {id:`${l.id}.w${own.indexOf(w)}`, lid:l.id, made:true, q:`What does “${w.a}” mean?`, right:w.b, opts:[w.b, ...others.map(x => x.b)], why:`${w.a}: ${w.b.replace(/\.$/, '')}.`} : {id:`${l.id}.v${own.indexOf(w)}`, lid:l.id, made:true, q:`Which word fits? ${w.b}`, right:w.a, opts:[w.a, ...others.map(x => x.a)], why:`${w.a}: ${w.b.replace(/\.$/, '')}.`};
  },
  any(l) { const fixed = [...l.qs, ...(l.cases || [])], w = Math.random() < .35 && this.word(l); return w || shuffle(fixed)[0]; }
};
const Echo = {
  last:now(), snooze:0, on:null, typed:0, told:0,
  every() { return {off:0, rare:20, normal:9, often:4}[S.set.echo || 'normal'] * 6e4; },
  /* the one that needs you most */
  next() { return DUE().filter(l => l.id !== this.on?.l.id).sort((a, b) => (S.srs[a.id]?.due || 0) - (S.srs[b.id]?.due || 0)).slice(0, 5)[Math.random() * Math.min(5, DUE().length) | 0]; },
  free() { return !inGame() && !Break.on && !Rest.on && !this.on && !$('#tq') && !$('dialog[open]') && !document.hidden && now() - this.typed > 8000 && !route.startsWith('code-') && !route.startsWith('prompt') && !route.startsWith('revise') && !Talk.on && Voice.state !== 'speaking' && now() > this.snooze; },
  tick() {
    const n = DUE().length; document.title = (document.hidden && n ? `(${n}) ` : '') + 'Data and AI study desk'; try { n ? navigator.setAppBadge?.(n)?.catch?.(() => {}) : navigator.clearAppBadge?.()?.catch?.(() => {}); } catch {} const e = this.every(); if (!e || !n) return;
    if (this.free() && Here.study() && now() - this.last > e) this.show(); if (document.hidden && S.set.ping && 'Notification' in self && Notification.permission === 'granted' && now() - Math.max(this.told, this.last) > 40 * 6e4) { const h = new Date().getHours(); if (h >= 8 && h < 22) this.ping(); }
  },
  /* the moment between two lessons is the best one */
  between(to) { const e = this.every(); if (e && DUE().length && now() - this.last > Math.min(e, 3 * 6e4) && /^lesson-/.test(to)) setTimeout(() => this.free() && this.show(), 900); },
  card(l, q, where) {
    const o = shuffle(q.opts), s0 = S.srs[l.id]?.step || 0; return {l, q, o, html:`<p class="mono">${where} / ${esc(TR[l.track].name)}</p><h3 class="fadet" aria-label="${esc(l.title)}">${this.fade(l)}</h3><p class="eq">${inline(q.q)}</p><div class="eopts">${o.map((x, i) => `<button type="button" class="ghost" data-eo="${i}">${inline(x)}</button>`).join('')}</div>`};
  },
  done(box, c, i, after) {
    const {l, q, o} = c, ok = o[i] === q.right, s = S.srs[l.id]?.step || 0; answer(q, ok, true); if (q.made) { S.hist[l.id] = [...(S.hist[l.id] || []), [+ok, 1, now()]].slice(-8); } plan(l.id, ok); if (!ok && S.srs[l.id]) S.srs[l.id].due = now() + 20 * 36e5; S.me.echo = (S.me.echo || 0) + ok; if (ok && S.me.echo % 3 === 0) { const P = S.planet ||= newPlanet(); P.dust += 5; P.t = now(); } save(); this.last = now(); pip(ok ? 784 : 262, .3, .07); if (ok) setTimeout(() => pip(1047, .4, .06), 110);
    const g = GAPNAME[S.srs[l.id]?.step || 0]; box.innerHTML = `<p class="mono">${ok ? 'It is back' : 'Almost gone'}</p><h3 class="fadet ${ok ? 'heal' : ''}">${ok ? [...l.title].map((x, j) => `<i style="--d:${j * 26}ms">${x === ' ' ? '&nbsp;' : esc(x)}</i>`).join('') : esc(l.title)}</h3><p>${ok ? `The connection is stronger. Next call after ${g}.${S.me.echo % 3 === 0 ? ' Five stardust for your planet.' : ''}` : `It is: <b>${inline(q.right)}</b>. ${inline(q.why)} It calls again tomorrow.`}</p><div class="row">${after(ok)}</div>`; this.repaint();
  },
  show(l = this.next()) {
    if (!l) return; let el = $('#echo'); if (!el) { el = document.createElement('aside'); el.id = 'echo'; el.setAttribute('aria-label', 'A question from an earlier lesson'); document.body.append(el); } const c = this.on = this.card(l, Made.any(l), 'An echo'); el.innerHTML = c.html + '<div class="row"><button class="plain" data-ek="later">Not now</button></div>'; el.className = 'in'; pip(523, .5, .035); this.last = now();
    el.onclick = e => { const b = e.target.closest('button,a'); if (!b) return; if (b.dataset.eo) this.done(el, c, +b.dataset.eo, ok => `${ok ? '' : `<a class="btn ghost" href="#lesson-${l.id}" data-ek="x">Look at the lesson</a>`}${DUE().length > 1 ? '<button data-ek="more">One more</button>' : ''}<button class="plain" data-ek="x">Back to my lesson</button>`); else if (b.dataset.ek === 'more') { this.on = null; this.show(); } else if (b.dataset.ek === 'later') { this.snooze = now() + 25 * 6e4; this.hide(); } else if (b.dataset.ek) this.hide(); };
  },
  hide() { this.on = null; const e = $('#echo'); if (e) e.className = ''; setTimeout(() => { if (!this.on) e?.remove(); }, 350); },
  /* the first question of the day, on the start page */
  home() {
    const d = DUE(), box = $('#echoHome'); if (!box) return; if (!d.length) { box.remove(); return; } const n = d.length, go = () => { const l = this.next(); if (!l) { box.innerHTML = '<h3>All echoes are answered.</h3><p class="sub">Nothing is fading today.</p>'; return; } const c = this.card(l, Made.any(l), `${DUE().length} ${DUE().length === 1 ? 'lesson is' : 'lessons are'} fading today`); box.innerHTML = c.html; box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.eo) this.done(box, c, +b.dataset.eo, ok => `${DUE().length ? '<button data-ek="more">Next echo</button>' : ''}${ok ? '' : `<a class="btn ghost" href="#lesson-${l.id}">Look at the lesson</a>`}<a class="plain" href="#revise">How echoes work</a>`); else if (b.dataset.ek === 'more') go(); }; }; go();
  },
  /* a title with holes. The longer a lesson is overdue, the more letters are gone */
  fade(l) {
    const s = S.srs[l.id], st = status(l.id); if (!['fading', 'shaky'].includes(st)) return esc(l.title); const over = s ? (now() - s.due) / DAY / Math.max(1, s.iv) : .4, part = clamp(.16 + over * .3, .16, .5), R = seeded([...l.id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)); let first = true; return [...l.title].map(c => { if (!/[a-z]/i.test(c)) { first = true; return esc(c); } const keep = first || R() > part; first = false; return keep ? c : `<i class="lost">${c}</i>`; }).join('');
  },
  repaint() { $$('[data-fade]').forEach(e => { const l = L[e.dataset.fade]; if (l) e.innerHTML = this.fade(l); }); },
  ping(test) { const l = this.next() || LESSONS[0], q = Made.any(l); this.told = now(); try { const n = new Notification(plain(q.q).slice(0, 120), {body:shuffle(q.opts).map((x, i) => `${'ABCD'[i]}  ${plain(x)}`).join('\n'), tag:'echo', icon:LOCAL ? 'icons/icon-192.png' : undefined}); n.onclick = () => { focus(); n.close(); this.on = null; this.show(l); }; return true; } catch { return false; } },
  async allow() {
    if (!('Notification' in self)) return 'This browser has no messages. The calendar below works everywhere.'; let p = Notification.permission; if (p !== 'granted') p = await Promise.race([Notification.requestPermission(), new Promise(r => setTimeout(() => r('wait'), 20000))]).catch(() => 'denied'); if (p === 'granted') { S.set.ping = true; save(); return this.ping(true) ? 'It works. A message has just come. They come only while the browser is open.' : 'This browser allows messages only for websites, not for files. The calendar below works in any case.'; }
    return p === 'denied' ? 'Messages are blocked for this page. The calendar below works in any case.' : 'No answer yet. If no question from the browser came up, use the calendar below.';
  },
  /* an .ics file: every calendar on every phone and computer can read it */
  calendar(hour = 18, min = 0) {
    const esc2 = s => plain(String(s)).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'), fold = s => { const o = []; let l = '', n = 0; for (const c of s) { const k = new TextEncoder().encode(c).length; if (n + k > 73) { o.push(l); l = ' '; n = 1; } l += c; n += k; } o.push(l); return o.join('\r\n'); }, two = n => String(n).padStart(2, '0'), st = d => `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}T${two(d.getHours())}${two(d.getMinutes())}00`, by = {}; let ls = LESSONS.filter(l => S.srs[l.id]); if (!ls.length) ls = LESSONS.filter(l => S.read[l.id]).slice(0, 20);
    for (const l of ls) { let due = S.srs[l.id]?.due || now() + DAY, step = S.srs[l.id]?.step || 0; for (let k = 0; k < 3; k++) { const d = new Date(Math.max(due, now())); d.setHours(hour, min, 0, 0); if (d < now()) d.setDate(d.getDate() + 1); if (d - now() > 45 * DAY) break; (by[today(d)] ||= {d, l:[]}).l.push(l); step = Math.min(GAPS.length - 1, step + 1); due = d.getTime() + GAPS[step] * DAY; } }
    const ev = Object.values(by).map(({d, l}) => { const pick = shuffle([...new Set(l)]).slice(0, 3), Q = pick.map(x => Made.any(x)), e = new Date(d.getTime() + 10 * 6e4); return ['BEGIN:VEVENT', `UID:echo-${today(d)}@study-desk`, `DTSTAMP:${st(new Date())}`, `DTSTART:${st(d)}`, `DTEND:${st(e)}`, `SUMMARY:${esc2(`${TR[L[Q[0].lid].track].name}: ${plain(Q[0].q)}`)}`, `DESCRIPTION:${esc2(Q.map((q, i) => `${i + 1}. ${plain(q.q)}\n${shuffle(q.opts).map((x, j) => `   ${'ABCD'[j]}) ${plain(x)}`).join('\n')}`).join('\n\n') + '\n\nThink first. Then scroll down.\n\n.\n.\n.\n.\n.\n.\n\n' + Q.map((q, i) => `${i + 1}. ${plain(q.right)}\n   ${plain(q.why)}\n   Lesson: ${L[q.lid].title}`).join('\n\n'))}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc2(Q[0].q)}`, 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT']; });
    return {n:ev.length, text:['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Study desk//Echoes//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Study desk echoes', ...ev.flat(), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n'};
  },
  panel() { const t = S.set.echoAt || '18:00'; return `<section class="echoset"><h2>How a lesson calls you</h2><div class="ways">
    <div><h3>While you study</h3><p class="small sub">One question from a fading lesson slides in at a quiet moment, for example when you go to the next lesson.</p>${seg('echo', [['off', 'Never'], ['rare', 'Rarely'], ['normal', 'Normal'], ['often', 'Often']], S.set.echo || 'normal')}<button class="plain" data-ev="try">Show me one now</button></div>
    <div><h3>When you do something else</h3><p class="small sub">Your browser shows the question as a message while this page is open in the background.</p><button class="ghost" data-ev="allow">${S.set.ping ? 'Send a test message' : 'Switch on messages'}</button><p class="small" id="echomsg" role="status"></p></div>
    <div><h3>When this page is closed</h3><p class="small sub">Your phone or computer calendar rings, and the reminder is the question. The answer stands further down in the entry. Choose a time, open the file once, done. It covers the lessons of the next weeks.</p><div class="row"><input type="time" id="echoAt" value="${t}" aria-label="Time of the reminder"><button data-ev="cal">Put it into my calendar</button></div></div></div></section>`; },
  async act(k) {
    if (k === 'try') { this.on = null; this.show(this.next() || LESSONS.find(l => S.read[l.id]) || LESSONS[0]); } else if (k === 'allow') { const m = $('#echomsg'); m.textContent = 'Your browser asks you now.'; m.textContent = await this.allow(); }
    else if (k === 'cal') { const [h, m] = ($('#echoAt').value || '18:00').split(':').map(Number), c = this.calendar(h, m); if (!c.n) { toast('Read a lesson and do its quick check first. Then there is something to remember.'); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c.text], {type:'text/calendar'})); a.download = 'study-desk-echoes.ics'; a.click(); toast(`${c.n} reminders are in the file. Open it, and your calendar asks if it should take them.`); }
  }
};
document.addEventListener('input', () => Echo.typed = now(), true); document.addEventListener('keydown', () => Echo.typed = now(), true);
document.addEventListener('click', e => { const b = e.target.closest('[data-ev]'); if (b) Echo.act(b.dataset.ev); }); document.addEventListener('change', e => { if (e.target.id === 'echoAt') { S.set.echoAt = e.target.value; save(); } });
addEventListener('hashchange', () => Echo.between(location.hash.slice(1))); setInterval(() => Echo.tick(), 15000); document.addEventListener('visibilitychange', () => Echo.tick());
