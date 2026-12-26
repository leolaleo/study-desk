/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Honest study time, the streak, the reward passes and the level.
   A day counts from 25 minutes of real study. Real means: this page is in front, and you do something on it. */
'use strict';
const GOAL = 1500, MEND = 3000, WEEKLY = 18000, PASS = {nights:3, sec:1800};
const IDLE = 240e3, BARE = 600e3, GONE = 60e3;

/* ---------- is somebody really here? ---------- */
const Here = {
  sign:now(), deed:now(), why:'',
  /* moving the mouse is a sign. A click, a key or scrolling is a deed. A device that only wiggles the mouse gives signs but no deeds. */
  touch(deed) { this.sign = now(); if (deed) this.deed = this.sign; if (this.why === 'away' || this.why === 'idle') this.back(); },
  study() { return Timer.running && Timer.s.ph === 'focus' || !!window.subjectNow?.(); },
  get awake() { return !this.why && !document.hidden; },
  check() {
    if (this.why || !this.study() || Break.on || Rest.on || inGame()) { if (!this.why) this.deed = Math.max(this.deed, now() - BARE / 2); return; }
    const t = now(), talk = Voice.state === 'speaking' || Talk.on, still = t - this.sign;
    if (document.hidden) return this.hold('away');
    if (!document.hasFocus() && still > GONE && !talk) return this.hold('away');
    if (still > (talk ? BARE : IDLE)) return this.hold('idle');
    if (t - this.deed > BARE) return this.hold('ask');
  },
  hold(why) {
    if (this.why) return; this.why = why; if (Timer.running && Timer.s.ph === 'focus') { Timer.pause(); Timer.s.held = true; saveUI(); } if (why === 'away') { this.t0 = now(); }
    this.card(why);
  },
  back() {
    const was = this.why; this.why = ''; this.sign = this.deed = now(); if (Timer.s.held) { delete Timer.s.held; Timer.start(); if (was === 'away') toast('Welcome back. The clock waited for you.'); } $('#hold').hidden = true; Timer.draw();
  },
  card(why) {
    const el = $('#hold'); el.hidden = false;
    if (why !== 'ask') { el.innerHTML = `<b>The clock is waiting</b><p>${why === 'away' ? 'You were on another page, so your study time stopped.' : 'Nothing moved for four minutes.'} It goes on when you do.</p>`; return; }
    /* only the mouse has moved for ten minutes: one question from this page, the best way to find out if somebody reads */
    const id = route.startsWith('lesson-') ? route.slice(7) : CHBY[route.slice(5)]?.lesson, q = shuffle(L[id]?.qs || last(LESSONS.filter(l => S.read[l.id]))?.qs || LESSONS[0].qs)[0], o = shuffle(q.opts);
    el.innerHTML = `<b>Still reading? Quick question</b><p>${inline(q.q)}</p><div class="hopts">${o.map(x => `<button class="ghost" type="button">${inline(x)}</button>`).join('')}</div>`;
    $$('button', el).forEach((b, i) => b.onclick = e => { e.stopPropagation(); const ok = o[i] === q.right; answer(q, ok, true); el.innerHTML = `<b>${ok ? 'Yes!' : 'Not quite'}</b><p>${ok ? '' : `It is: ${inline(q.right)}. `}${inline(q.why)}</p>`; this.why = ''; this.sign = this.deed = now(); setTimeout(() => { if (!this.why) this.back(); }, ok ? 1800 : 6000); });
  }
};
for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove', 'input']) addEventListener(e, x => x.isTrusted && Here.touch(true), {passive:true, capture:true});
let mx = 0, my = 0; addEventListener('pointermove', e => { if (Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 6) { mx = e.clientX; my = e.clientY; Here.touch(false); } }, {passive:true, capture:true});
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(true); if (Here.study() && !Break.on && !Rest.on && Timer.s.ph === 'focus') Here.hold('away'); } else if (Here.why === 'away') Here.touch(true); });

/* ---------- the chain of days ---------- */
const dayOf = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }, plus = (k, n) => { const d = dayOf(k); d.setDate(d.getDate() + n); return today(d); };
const monday = k => plus(k, -((dayOf(k).getDay() + 6) % 7));
/* For each day: seconds, lit (goal reached), mended (one missed day, repaired by 50 minutes on the next), n (length of the chain up to here) */
function chain(time = S.time) {
  const sec = k => Object.values(time[k] || {}).reduce((a, b) => a + b, 0), keys = Object.keys(time).filter(k => /^\d{4}-\d\d-\d\d$/.test(k) && sec(k) > 0).sort(), out = {}, end = today(); if (!keys.length) return out;
  let n = 0, repaired = '';
  for (let k = keys[0]; k <= end; k = plus(k, 1)) {
    const s = sec(k), o = out[k] = {s, lit:s >= GOAL, mended:false, n:0};
    if (o.lit) o.n = ++n;
    else if (n && k < end && sec(plus(k, 1)) >= MEND && (!repaired || plus(repaired, 7) <= k)) { o.mended = true; repaired = k; o.n = n; }
    else if (k === end) o.n = n;                                             // today is not over yet
    else if (n && k === plus(end, -1) && (!repaired || plus(repaired, 7) <= k)) { o.open = true; o.n = 0; o.hold = n; n = 0; }  // can still be repaired today
    else n = 0;
  }
  return out;
}
const streakNow = (c = chain()) => c[today()]?.n || 0;
const brokenNow = (c = chain()) => { const y = c[plus(today(), -1)]; return y?.open ? y.hold : 0; };
const weekSec = mon => Array.from({length:7}, (_, i) => studied(plus(mon, i))).reduce((a, b) => a + b, 0);

/* ---------- the passes for the reward ---------- */
const G0 = () => ({sec:0, nights:0});
function passes(c = chain()) {
  const p = Object.entries(c).filter(([, o]) => (o.lit) && o.n % 7 === 0).map(([k, o]) => ({id:'s' + k, day:k, why:`${o.n} days in a row`}));
  for (const m of new Set(Object.keys(c).map(monday))) if (weekSec(m) >= WEEKLY) p.push({id:'w' + m, day:m, why:'5 hours in one week'});
  return p.sort((a, b) => a.day < b.day ? -1 : 1).map(x => ({...x, used:S.gift[x.id] || G0()}));
}
const spent = u => u.nights >= PASS.nights || u.sec >= PASS.sec;
const openPass = (c) => passes(c).find(p => !spent(p.used)) || null;

/* ---------- light collected, and the level ---------- */
const RANKS = ['Spark', 'Candle', 'Lantern', 'Campfire', 'Lighthouse', 'Comet', 'North star', 'Constellation', 'Aurora', 'Sunrise'];
function light() {
  let x = 0; for (const l of LESSONS) { const s = status(l.id); x += s === 'solid' || s === 'fading' ? 20 : s === 'new' ? 0 : 4; } for (const c of CH) if (S.ch[c.id]?.done) x += [0, 15, 25, 40][c.lvl];
  for (const k in S.srs) x += 5 * (S.srs[k].step || 0); for (const o of Object.values(chain())) if (o.lit) x += 15; return x;
}
/* the first levels come quickly, later ones need more */
const levelAt = x => { let n = 1; while (needFor(n + 1) <= x) n++; return n; }, needFor = n => Math.round(30 * (n - 1) ** 1.6);
const rankOf = n => RANKS[Math.min(RANKS.length - 1, (n - 1) / 5 | 0)];
function level() { const x = light(), n = levelAt(x), a = needFor(n), b = needFor(n + 1); return {x, n, rank:rankOf(n), part:(x - a) / (b - a), left:b - x}; }

/* called every second by the timer */
const Daily = {
  was:null, lv:null, n:0,
  tick() {
    Here.check(); if (++this.n % 5) return; const c = chain(), st = streakNow(c), lit = !!c[today()]?.lit, el = $('#meN'); if (el && el.textContent !== String(st)) el.textContent = st; $('#meBtn')?.classList.toggle('lit', lit);
    if (this.was === false && lit) { const p = st % 7 === 0; pip(660, .25, .07); this.party(`Day ${st} is lit`, p ? 'Seven in a row. Something is waiting for you on your page.' : `${7 - st % 7} more ${7 - st % 7 === 1 ? 'day' : 'days'} until something opens.`, p); if (route === 'me') render(); } this.was = lit;
    if (this.n % 15 === 0) { const l = level(); if (this.lv && l.n > this.lv) this.party(`Level ${l.n}`, `${l.rank}. You have collected ${l.x} light.`); this.lv = l.n; }
  },
  party(h, t, gift) { if (document.body.classList.contains('quiet')) { (this.later ||= []).push([h, t, gift]); return; } const el = $('#party'); el.innerHTML = `<div class="burst" aria-hidden="true">${Array.from({length:18}, (_, i) => `<i style="--a:${i * 20}deg;--d:${(i % 3) * .08}s"></i>`).join('')}</div><b>${h}</b><p>${t}</p>${gift ? '<a class="btn" href="#me">Have a look</a>' : ''}`; el.hidden = false; clearTimeout(this.tm); this.tm = setTimeout(() => el.hidden = true, gift ? 12000 : 5200); }
};
