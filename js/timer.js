/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Study timer (25 minutes on, 5 or 10 off) and real study time per subject. */
'use strict';
const PH = {focus:'Focus', brk:'Short break', longb:'Long break'};
const Timer = {
  /* UI.tm = {ph: phase, end: time it ends (running) or null, left: seconds left (paused), n: finished rounds} */
  get s() { return UI.tm ||= {ph:'focus', end:null, left:S.set.focus * 60, n:0}; },
  get running() { return !!this.s.end; },
  left() { const s = this.s; return Math.max(0, s.end ? Math.ceil((s.end - now()) / 1000) : s.left); },
  total() { return S.set[this.s.ph] * 60; },
  start() { const s = this.s; if (s.end) return; Here.deed = Here.sign = now(); s.end = now() + (s.left || this.total()) * 1000; saveUI(); Noise.sync(); Chime.wake(); this.draw(); },
  pause() { const s = this.s; if (!s.end) return; s.left = this.left(); s.end = null; saveUI(); Noise.sync(); this.draw(); },
  toggle() { this.running ? this.pause() : this.start(); },
  set(ph, go) { const s = this.s; s.ph = ph; s.end = null; s.left = S.set[ph] * 60; saveUI(); if (go) this.start(); Noise.sync(); this.draw(); if (ph === 'focus') Break.close(); if (go) Rest.close(); },
  reset() { this.set(this.s.ph); },
  done() {
    const s = this.s; if (S.set.chime) Chime.play(s.ph !== 'focus');
    if (s.ph === 'focus') {
      s.n++; Quiet.off(true); const long = s.n % 4 === 0; this.set(long ? 'longb' : 'brk', true); Noise.manual = false; Voice.stop(); if (Talk.on) Talk.end(); if (Break.on && Break.cur) Break.top(); else if (S.set.rest === 'games') Break.open(); else if (S.set.rest === 'off') toast('Time for a break. The timer is counting it.'); else Rest.open();
      try { if (document.hidden && Notification.permission === 'granted') new Notification('Time for a break', {body:`${S.set[s.ph]} minutes. Stand up, or play something.`}); } catch {}
    } else if (Rest.on) { this.set('focus'); Rest.ready(); } else { this.set('focus', S.set.auto); toast('Break over. Back to it when you are ready.'); }
  },
  tick() {
    if (this.running && this.left() <= 0) { /* a page that was closed for hours should not run through many rounds */ if (now() - this.s.end > 6e5) { this.set('focus'); } else this.done(); }
    this.draw(); const s = this.s;
    Daily.tick(); if (Here.awake && !inGame() && !Break.on && !Rest.on && (s.ph === 'focus' || !this.running)) { const d = S.time[today()] ||= {}, k = window.subjectNow?.(); if (k) { d[k] = (d[k] || 0) + 1; if (++this.n0 % 20 === 0) save(); } }
  },
  n0:0,
  fmt(t = this.left()) { return `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; },
  draw() {
    const s = this.s, p = $('#pill'), t = this.fmt(); if (!p) return;
    p.classList.toggle('on', this.running); p.classList.toggle('rest', s.ph !== 'focus'); $('.t', p).textContent = t; p.style.setProperty('--p', 1 - this.left() / this.total()); p.setAttribute('aria-label', `Study timer, ${PH[s.ph]}, ${t}${this.running ? ', running' : ', paused'}`);
    for (const e of $$('[data-clock]')) e.textContent = t; for (const e of $$('[data-ph]')) e.textContent = PH[s.ph]; for (const e of $$('[data-tgl]')) e.textContent = this.running ? 'Pause' : this.left() < this.total() ? 'Carry on' : 'Start';
    for (const e of $$('[data-dial]')) e.style.setProperty('--p', 1 - this.left() / this.total()); for (const e of $$('[data-dots]')) { const h = Array.from({length:4}, (_, i) => `<i class="${i < (s.n % 4 || (s.n && s.ph === 'longb' ? 4 : 0)) ? 'y' : ''}"></i>`).join(''); if (e.innerHTML !== h) e.innerHTML = h; }
    document.title = this.running ? `${t} ${PH[s.ph]}` : 'Study desk';
  },
  panel() {
    const w = lastDays(7), top = Math.max(1800, ...w.map(x => x.s)), t = S.time[today()] || {}, sub = TRACKS.filter(k => t[k.id] >= 30).sort((a, b) => t[b.id] - t[a.id]);
    return `<div class="dial" data-dial><span class="mono" data-ph></span><b data-clock></b><span class="dots" data-dots></span></div>
    <div class="row mid"><button data-t="toggle" data-tgl></button><button class="ghost" data-t="reset">Reset</button><button class="ghost" data-t="quiet">Quiet mode</button><button class="ghost" data-t="skip">${this.s.ph === 'focus' ? 'Take a break' : 'Back to study'}</button></div>
    <div class="set"><span>Focus</span>${seg('focus', [[25, '25 min'], [15, '15'], [45, '45'], [50, '50']], S.set.focus)}</div>
    <div class="set"><span>Break</span>${seg('brk', [[5, '5 min'], [10, '10 min']], S.set.brk)}</div>
    <div class="set"><span>After four rounds</span>${seg('longb', [[15, '15 min'], [20, '20'], [30, '30']], S.set.longb)}</div>
    <div class="set"><span>When focus ends</span>${seg('rest', [['rest', 'Rest screen'], ['games', 'Games'], ['off', 'Nothing']], S.set.rest)}</div>
    ${Noise.panel()}
    <h3>Study time</h3><p class="sub small">Counts only while you do something on a lesson, problem or test. It stops when you look at another page. <a href="#me">Your calendar</a></p>
    <div class="week" role="img" aria-label="${w.map(x => x.d.toLocaleDateString('en', {weekday:'short'}) + ' ' + clockText(x.s)).join(', ')}">${w.map(x => `<div title="${clockText(x.s)}"><small>${x.s >= 60 ? (x.s >= 3600 ? (x.s / 3600).toFixed(1) + 'h' : (x.s / 60 | 0) + 'm') : ''}</small><i style="height:${x.s / top * 100}%" class="${x.k === today() ? 'hot' : ''}"></i><span>${x.d.toLocaleDateString('en', {weekday:'narrow'})}</span></div>`).join('')}</div>
    <p><b>Today ${clockText(studied())}</b><span class="sub"> of ${clockText(studiedAll())} in total</span></p>
    ${sub.length ? `<ul class="plainlist">${sub.map(k => `<li><span>${k.name}</span><b>${clockText(t[k.id])}</b></li>`).join('')}</ul>` : ''}
    <div class="row"><button class="ghost" data-t="rest">Rest screen</button><button class="ghost" data-t="room">Games</button></div>`;
  }
};

/* ---------- sound, made in the browser ---------- */
const Snd = {c:null, get ctx() { try { this.c ||= new (window.AudioContext || window.webkitAudioContext)(); if (this.c.state === 'suspended') this.c.resume(); } catch {} return this.c; }};
const Chime = {
  wake() { Snd.ctx; },
  play(up) { const c = Snd.ctx; if (!c) return; (up ? [523, 659, 784] : [784, 659, 523]).forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * .22; o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0008, t + 1.4); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1.5); }); }
};
