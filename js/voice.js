/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Voice: the teacher's voices (built in, from the device, or from the website) and the microphone. */
'use strict';
/* ---------- speaking ---------- */
const TEACH = {us:{she:'Grace', he:'Sam'}, in:{she:'Meera', he:'Arjun'}};
const teacher = () => TEACH[S.set.accent][S.set.who];
const SHE = /samantha|zira|aria|jenny|ava|allison|susan|joanna|emma|michelle|ana|female|google us english|heera|veena|neerja|isha|sangeeta|lekha|swara|kalpana|kajal|aashi|ananya/i, HE = /alex|fred|david|guy|mark|aaron|tom|eric|christopher|roger|steffan|andrew|brian|\bmale|rishi|ravi|prabhat|hemant|madhur|aarav|rehaan/i;
/* The voices that ship with the project, by number inside the packed model. */
const BUILT = {us:[['she', 144, 'Grace'], ['she', 387, 'Grace, warmer'], ['she', 837, 'Grace, brighter'], ['he', 891, 'Sam'], ['he', 549, 'Sam, lighter']], in:[['she', 15, 'Meera'], ['she', 12, 'Meera, softer'], ['he', 17, 'Arjun'], ['he', 3, 'Arjun, deeper']]};
const builtIn = a => VPack.index ? BUILT[a].map(([who, sid, n]) => ({id:`b:${a}:${sid}`, n:`${n} (built in, works offline)`, b:{v:a, sid}, who})) : [];
const devVoices = () => { try { return speechSynthesis.getVoices(); } catch { return []; } };
function voiceList(accent = S.set.accent) {
  const v = devVoices().filter(x => x.localService || navigator.onLine), code = x => x.lang.replace('_', '-').toLowerCase(), nice = x => x.name.replace(/^Microsoft | Online \(Natural\)| - English.*$/g, '');
  if (accent === 'in') {
    const en = v.filter(x => code(x) === 'en-in').map(x => ({id:'d:' + x.voiceURI, n:nice(x) + (isNatural({x}) ? ' (Indian English, sounds human)' : ' (Indian English)'), x}));
    return [...builtIn('in'), ...en, ...v.filter(x => code(x) === 'hi-in').map(x => ({id:'d:' + x.voiceURI, n:nice(x) + ' (Hindi voice reading English)', x}))];
  }
  return [...builtIn('us'), ...(tts ? ['Buttery','Airy','Glassy','Rounded'].map(n => ({id:'c:' + n.toLowerCase(), n:n + ' (voice of this website)'})) : []), ...v.filter(x => code(x) === 'en-us').map(x => ({id:'d:' + x.voiceURI, n:nice(x) + (isNatural({x}) ? ' (sounds human)' : ' (this device)'), x}))];
}
/* The most human voice first. "Natural" voices come with Microsoft Edge, "Premium" and "Enhanced" with a Mac. */
const isNatural = v => !v.x || /natural|premium|enhanced|neural|siri/i.test(v.x.name + v.x.voiceURI);
const rank = v => v.b ? (v.who === S.set.who ? 50 : 20) : (isNatural(v) ? 40 : 0) + (/\b(ava|andrew|emma|brian|neerja|prabhat)\b/i.test(v.n) ? 6 : 0) + (/expressive|multilingual/i.test(v.x?.name || '') ? 3 : 0) + (/google/i.test(v.n) ? 12 : 0) + (/^hi/i.test(v.x?.lang || '') ? -20 : 0) + ((S.set.who === 'she' ? SHE : HE).test(v.n) ? 15 : (S.set.who === 'she' ? HE : SHE).test(v.n) ? -15 : 0);
function voiceNow() {
  let l = voiceList(); const hostOut = Talk.on && dict; if (hostOut) l = l.filter(v => v.x || v.b);                    // a voice of the website cannot speak while the website is listening
  const pick = l.find(v => v.id === S.set.voice[S.set.accent + S.set.who]); if (pick) return pick;
  const c = l.filter(v => !v.x && !v.b); return (c.length ? c[S.set.who === 'she' ? 0 : 3] : null) || [...l].sort((a, b) => rank(b) - rank(a))[0] || null;
}
/* How a person would say this sentence: higher and quicker when excited, up for a question, slow for the point that matters. */
function tone(s, i, last) {
  const t = s.trim(), n = t.split(/\s+/).length; let pitch = [1.03, .98, 1.05, 1][i % 4], rate = [1.01, .98, 1.03][i % 3], gap = 110;
  if (/\?["”]?$/.test(t)) { pitch = 1.14; rate = .97; gap = 260; }
  else if (/!["”]?$/.test(t)) { pitch = 1.18; rate = 1.06; gap = 170; }
  else if (n <= 4) { pitch = .97; rate = .9; gap = 240; }
  else if (/^(but|now|so|okay|wait|here's|look|imagine|picture)\b/i.test(t)) { pitch += .06; rate = .97; gap = 200; }
  else if (/\b(remember|the trick|the point|only|never|always|exactly)\b/i.test(t)) { pitch = 1.07; rate = .92; }
  if (last && !/[?!]["”]?$/.test(t)) { pitch -= .05; rate -= .03; }
  return {pitch, rate, gap};
}
const Voice = {
  state:'idle', gen:0, label:'', onLine:null, q:[], noTts:false,
  set(s) { this.state = s; document.body.classList.toggle('talking', s === 'speaking'); Talk.voice(s); if (s === 'idle') $$('.now').forEach(e => e.classList.remove('now')); drawPlayer(); },
  line(id) { this.onLine?.(id); },
  begin(label, onLine) { this.stop(); this.gen++; this.label = label; this.onLine = onLine || null; this.v = voiceNow(); this.done = false; return this.gen; },
  /* say everything at once */
  say(lines, label, onLine) { const g = this.begin(label, onLine); this.add(lines, g); this.end(g); },
  /* add lines to the current reading, used while an answer is still being written */
  add(lines, g = this.gen) {
    if (g !== this.gen) return; lines = (Array.isArray(lines) ? lines : [{text:lines}]).filter(l => /[\p{L}\p{N}]/u.test(l.text)); if (!lines.length) return;
    if (this.v && !this.v.x && !this.v.b) {
      if (this.state === 'idle') this.set('starting');
      const parts = lines.flatMap(l => (l.text.match(/[\s\S]{1,1800}(?:[.!?]\s|$)/g) || [l.text.slice(0, 1800)]).map((t, i) => ({text:t, id:l.id, gapBeforeMs:i ? 0 : 380})));
      const how = this.started ? 'add' : 'speak'; this.started = true;
      tts[how](parts, {voice:this.v.id.slice(2), rate:S.set.rate, language:'en'}).catch(e => {
        if (g !== this.gen || e.code === 'stopped') return;
        const m = {not_granted:'Reading aloud is turned off for this page. You can turn it on in the Permissions menu.', rate_limited:'The voice of this website has reached its limit for now. Pick a device voice in Settings.', no_gesture:'Press Listen once more to start the voice.', busy:'Finish speaking first, then I will answer aloud.'}[e.code] || 'The voice of this website is not available right now. Pick a device voice in Settings.';
        toast(m); this.set('idle');
      });
      return;
    }
    if (!this.v?.b && (!window.speechSynthesis || !this.v && !devVoices().length)) { toast(S.set.accent === 'in' ? 'No Indian English voice found on this device. Open Settings to see how to add one.' : 'No voice found on this device.'); return; }
    if (this.state === 'idle') this.set('starting');
    for (const l of lines) { const p = l.text.match(/[^.!?]+(?:[.!?](?=\S)[^.!?]*)*[.!?]*["”]?\s*/g) || [l.text]; p.forEach((s, i) => { if (/[\p{L}\p{N}]/u.test(s)) this.q.push({s, id:l.id, first:!i, ...tone(s, i, i === p.length - 1)}); }); }
    this.next(g);
  },
  /* one sentence at a time, each with its own pitch, pace and a small breath before it */
  next(g) {
    if (g !== this.gen || this.busy) return; const m = this.q.shift(); if (!m) { if (this.done && this.state !== 'idle') this.set('idle'); return; }
    this.busy = true; const deep = S.set.mood === 'calm' ? .35 : isNatural(this.v || {x:{name:'', voiceURI:''}}) ? .75 : 1, near = x => 1 + (x - 1) * deep;
    const wait = this.spoke ? (m.first ? 420 : this.spoke) / S.set.rate : 0, over = () => { if (g === this.gen) { this.busy = false; this.spoke = m.gap; this.next(g); } }, start = () => { if (g === this.gen) { if (this.state !== 'paused') this.set('speaking'); this.now = m.s; this.said = ((this.said || '') + ' ' + m.s).slice(-600); this.line(m.id); } };
    if (this.v?.b) {
      Mouth.play(this.v.b, m, wait, start, () => g !== this.gen).then(over, e => { if (g !== this.gen) return; toast('The built-in voice could not start, so I will use another one.'); VPack.index = false; this.v = voiceNow(); this.busy = false; this.q.unshift(m); this.v && !this.v.b ? this.next(g) : this.set('idle'); });
      for (const x of this.q.slice(0, 2)) Mouth.make(this.v.b, x).catch(() => {}); return;
    }
    const go = () => {
      if (g !== this.gen) return; const u = this.keep = new SpeechSynthesisUtterance(m.s.trim()); if (this.v) { u.voice = this.v.x; u.lang = this.v.x.lang; } u.pitch = near(m.pitch); u.rate = S.set.rate * near(m.rate);
      u.onstart = start; u.onend = u.onerror = over; speechSynthesis.speak(u);
    };
    wait ? this.tm = setTimeout(go, wait) : go();
  },
  end(g = this.gen) { if (g === this.gen) { this.done = true; if ((this.v?.x || this.v?.b) && !this.busy && !this.q.length && this.state !== 'idle') this.set('idle'); } },
  stop() { this.gen++; this.q = []; this.busy = false; this.spoke = 0; clearTimeout(this.tm); Mouth.stop(); if (this.started) tts?.stop().catch(() => {}); this.started = false; try { speechSynthesis.cancel(); } catch {} if (this.state !== 'idle') this.set('idle'); },
  pause() { if (this.started) tts.pause().catch(() => {}); else if (this.v?.b) Mouth.ctx?.suspend(); else speechSynthesis.pause(); this.set('paused'); },
  resume() { if (this.started) tts.resume().catch(() => {}); else if (this.v?.b) Mouth.ctx?.resume(); else speechSynthesis.resume(); this.set('speaking'); },
  rate(r) { S.set.rate = r; save(); if (this.started) tts.setRate?.(r); }
};
function drawPlayer() {
  const p = $('#player'), on = Voice.state !== 'idle'; p.hidden = !on; if (!on) { p.innerHTML = ''; return; }
  if (!p.innerHTML) p.innerHTML = `<span></span><input id="pRate" type="range" min="0.7" max="1.5" step="0.1" aria-label="Speed"><output></output><button data-do="pause" type="button"></button><button data-do="stop" type="button">Stop</button>`;
  $('span', p).textContent = Voice.state === 'starting' ? 'Getting the voice ready' : Voice.label; $('input', p).value = S.set.rate; $('output', p).textContent = S.set.rate + 'x'; $('button', p).textContent = Voice.state === 'paused' ? 'Resume' : 'Pause';
}

/* ---------- the built-in mouth ---------- */
const Mouth = {
  w:null, up:null, has:{}, ctx:null, src:null, n:0, wait:{},
  async ready(v) {
    this.up ||= (async () => { const w = await voiceEngine(); w.on = d => { const r = this.wait[d.id]; delete this.wait[d.id]; if (r) d.wave ? r[0](d) : r[1](Error(d.fail)); }; await w.call({dict:JSON.parse(new TextDecoder().decode(await VPack.file('say.json')))}); return this.w = w; })();
    const w = await this.up; return this.has[v] ||= (async () => { const m = await VPack.file(v + '.onnx'); await w.call({files:{[v + '.onnx']:m, [v + '.txt']:await VPack.file(v + '.txt')}, voice:v}, [m]); })();
  },
  /* the sound of one sentence. Pitch is changed by playing it a little faster or slower, and the speaking speed makes up for it */
  make(b, m) {
    return m.wave ||= (async () => {
      await this.ready(b.v); const deep = S.set.mood === 'calm' ? .25 : .55, near = x => 1 + (x - 1) * deep; m.shift = near(m.pitch); const id = ++this.n;
      return new Promise((ok, no) => { this.wait[id] = [ok, no]; this.w.postMessage({id, v:b.v, sid:b.sid, speed:Math.max(.5, S.set.rate * near(m.rate) * .96 / m.shift), text:m.s.trim()}); });
    })();
  },
  async play(b, m, wait, start, gone) {
    const ctx = this.ctx ||= new AudioContext(), t0 = performance.now(); if (ctx.state === 'suspended' && Voice.state !== 'paused') ctx.resume();
    const {wave, rate} = await this.make(b, m); if (gone()) return; const left = wait - (performance.now() - t0); if (left > 0) await new Promise(r => setTimeout(r, left)); if (gone()) return;
    let a = 0, z = wave.length; while (a < z && Math.abs(wave[a]) < .01) a++; while (z > a && Math.abs(wave[z - 1]) < .01) z--; a = Math.max(0, a - 400); z = Math.min(wave.length, z + 1200);
    const buf = ctx.createBuffer(1, Math.max(1, z - a), rate); buf.copyToChannel(wave.subarray(a, z), 0); const s = this.src = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = m.shift; s.connect(ctx.destination); start(); s.start();
    await new Promise(r => { s.onended = r; }); if (this.src === s) this.src = null;
  },
  stop() { try { this.src?.stop(); } catch {} this.src = null; if (this.ctx?.state === 'suspended') this.ctx.resume(); }
};

/* ---------- listening ---------- */
/* The ear hands over words from one of three places: the built-in recogniser, the website, or the browser. */
const Ear = {
  on:false, floor:.002, loud:0, sent:0, seen:0, level:0, stream:null, w:null, up:null, late:[], cb:null, kind:'',
  async best() { return dict ? 'host' : !window.HOST && await VPack.has() && navigator.mediaDevices?.getUserMedia ? 'built' : !window.HOST && (window.SpeechRecognition || window.webkitSpeechRecognition) ? 'browser' : ''; },
  warm() { return this.up ||= (async () => { const w = await voiceEngine(), f = {}; for (const n of ['hear-encoder.onnx', 'hear-decoder.onnx', 'hear-joiner.onnx', 'hear.txt']) f[n] = await VPack.file(n); await w.call({files:f, hear:1}, Object.values(f)); w.on = d => { if ('n' in d) this.seen++; if (d.heard !== undefined && this.on) { this.text = d.heard; this.cb?.text(this.pre + d.heard); } if (d.fail) this.cb?.fail('Listening stopped working. Reload the page and try again.'); }; this.w = w; for (const x of this.late) w.postMessage({sound:x, n:1}); this.late = []; return w; })(); },
  /* text(words so far), fail(reason in plain words), level(0 to 1) */
  open(cb) {
    this.cb = cb; this.on = true; this.text = ''; this.pre = ''; this.late = []; this.sent = this.seen = 0; this.t0 = this.loud = now(); this.peak = 0;
    if (dict) { this.kind = 'host'; dict.start({language:'en'}).catch(e => { if (e.code !== 'stopped') this.bad({not_granted:'The microphone is not allowed for this page. Open the Permissions menu of this page and allow dictation. You can type instead.', dismissed:'Press the microphone again when you are ready.', no_gesture:'Press the microphone once more.', rate_limited:'The microphone is busy. Try again shortly.'}[e.code] || 'The microphone could not start. You can type instead.'); }); return; }
    this.best().then(k => { this.kind = k; if (!this.on) return; k === 'built' ? this.builtin() : k === 'browser' ? this.browser() : this.bad('Speaking works in Chrome and Edge. You can type here.'); });
  },
  /* has the speaker been silent for this long, and is every sound turned into words? */
  quietFor(ms) { return this.kind !== 'built' || now() - this.loud > ms && this.sent - this.seen < 2; },
  bad(m) { const c = this.cb; this.close(); c?.fail(m); },
  async builtin() {
    if (this.w) this.w.postMessage({reset:1}); else this.warm().catch(() => { this.up = null; if (this.on) this.bad('The built-in listener could not start on this computer. You can type instead.'); });
    try {
      if (!this.stream?.active) this.stream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true, channelCount:1, ...(S.set.mic ? {deviceId:S.set.mic} : {})}});
    } catch (e) { this.bad({NotAllowedError:'The browser is blocking the microphone. Click the icon to the left of the address, allow the microphone, and press the button again. On Windows also check Settings, Privacy, Microphone.', NotFoundError:'No microphone was found. Plug one in, or type instead.', NotReadableError:'Another program is using the microphone. Close it (a call or a meeting, for example) and try again.', OverconstrainedError:'That microphone is not connected any more. Choose another one in Settings.'}[e.name] || 'The microphone could not start: ' + e.message); if (e.name === 'OverconstrainedError') S.set.mic = ''; return; }
    if (!this.on) return this.rest(); this.stream.getTracks().forEach(t => t.enabled = true); const c = this.ctx ||= new AudioContext(); c.resume(); this.t0 = now();
    if (!this.node || this.node.of !== this.stream) {
      this.node?.src.disconnect(); const src = c.createMediaStreamSource(this.stream), p = c.createScriptProcessor(4096, 1, 1); this.node = {src, p, of:this.stream}; let rest = new Float32Array(0);
      p.onaudioprocess = e => {
        if (!this.on) return; const x = e.inputBuffer.getChannelData(0); let q = 0; for (const v of x) q += v * v; q = Math.sqrt(q / x.length); this.floor = Math.min(this.floor * 1.004 + 1e-6, Math.max(q, .0004)); if (q > Math.max(.005, this.floor * 3.2)) this.loud = now(); this.level = Math.min(1, q * 9); this.peak = Math.max(this.peak, q); this.cb?.level?.(this.level);
        if (this.peak < .0008 && now() - this.t0 > 5000 && !this.told) { this.told = 1; this.cb?.hint?.('The microphone is on, but it is silent. Is the right one chosen? You can change it in Settings.'); }
        const all = new Float32Array(rest.length + x.length); all.set(rest); all.set(x, rest.length); const k = c.sampleRate / 16000, n = Math.floor(all.length / k), y = new Float32Array(n);
        for (let i = 0; i < n; i++) { const a = Math.floor(i * k), b = Math.max(a + 1, Math.floor((i + 1) * k)); let t = 0; for (let j = a; j < b; j++) t += all[j]; y[i] = t / (b - a); }
        rest = all.slice(Math.floor(n * k)); this.sent++; if (this.w) this.w.postMessage({sound:y, n:1}, [y.buffer]); else this.late.push(y);
      };
      src.connect(p); p.connect(c.destination);
    }
    this.told = 0; this.cb?.ready?.(!!this.w);
  },
  browser() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, r = this.sr = new R(); let got = 0, tries = this.tries || 0; r.continuous = r.interimResults = true; r.lang = S.set.accent === 'in' ? 'en-IN' : 'en-US';
    r.onstart = () => this.cb?.ready?.(true); r.onresult = e => { got = 1; this.tries = 0; let t = ''; for (const x of e.results) t += x[0].transcript; this.text = t; this.cb?.text(this.pre + t); };
    r.onerror = e => { const m = {'not-allowed':'The browser is blocking the microphone. Allow it next to the address, then press the button again.', 'service-not-allowed':'This browser does not allow speech here. Try Chrome, or type instead.', 'audio-capture':'No microphone was found. Plug one in, or type instead.', network:'The browser sends speech to an online service, and it cannot reach it now. Check the internet, or type instead.'}[e.error]; if (m) this.bad(m); };
    r.onend = () => { if (!this.on || this.sr !== r) return; this.pre += this.text ? this.text + ' ' : ''; this.text = ''; if (!got && (this.tries = tries + 1) > 4) { this.bad('I could not hear anything. Check the microphone and try again.'); return; } this.browser(); };       // it stops by itself after a pause, so start again
    try { r.start(); } catch { this.bad('The microphone could not start. You can type instead.'); }
  },
  clear() { this.pre = this.text = ''; if (this.kind === 'built') this.w?.postMessage({reset:1}); else if (this.kind === 'browser') { const r = this.sr; this.sr = null; r?.abort(); if (this.on) setTimeout(() => this.on && !this.sr && this.browser(), 120); } else this.words = ''; },
  close() { this.on = false; this.level = 0; this.cb = null; if (this.kind === 'host') dict?.stop().catch(() => {}); else if (this.kind === 'browser') { const r = this.sr; this.sr = null; r?.stop(); } else this.rest(); },
  /* the browser asks for permission each time a file on disk opens the microphone, so it stays open, muted, while the teacher is on screen */
  rest() { this.stream?.getTracks().forEach(t => t.enabled = false); clearTimeout(this.tm); this.tm = setTimeout(() => !this.on && this.drop(), 12e4); },
  drop() { this.node?.src.disconnect(); this.node?.p.disconnect(); this.node = null; this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; }
};
/* one spoken message: press, speak, done */
const Mic = {
  on:false,
  ready() { return !!(dict || !window.HOST); },
  start({text, done, level, hint, ready, quiet = 0}) {
    Voice.stop(); if (Talk.on) Talk.end(); this.on = true; this.said = ''; this.quiet = quiet; this.cb = {done};
    Ear.open({level, hint, ready, text:t => { this.said = t.trim(); text(this.said); clearTimeout(this.tm); const over = () => Ear.quietFor(quiet * .7) ? this.stop() : this.tm = setTimeout(over, 150); if (quiet && this.said) this.tm = setTimeout(over, quiet); }, fail:m => { if (!this.on) return; this.on = false; clearTimeout(this.tm); done(this.said || null, m); }});
  },
  async stop() { if (!this.on) return; clearTimeout(this.tm); await new Promise(r => setTimeout(r, Ear.kind === 'built' ? 350 : 60)); if (dict) await dict.stop().catch(() => {}); this.finish(); },
  finish() { if (!this.on) return; this.on = false; clearTimeout(this.tm); Ear.close(); this.cb.done(this.said); }
};

/* ---------- a conversation: both sides talk, and the student may interrupt ---------- */
const words = t => t.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
const Talk = {
  on:false, state:'off', tm:0, pre:'',
  show(s) { this.state = s; this.cb?.(s); },
  start(cb) { Mic.on && Mic.finish(); Voice.stop(); this.on = true; this.cb = cb; this.mine = this.pre = this.sentText = ''; this.show('getting');
    Ear.open({level:v => this.lv?.(v), hint:m => this.note?.(m), ready:ok => { this.show(ok ? 'listening' : 'getting'); if (!ok) Ear.up?.then(() => this.on && this.state === 'getting' && this.show('listening')); if (!this.hello) { this.hello = 1; } }, text:t => this.hear(t), fail:m => { this.end(); this.note?.(m); }}); },
  hear(t) {
    let w = words(t); if (!w.length) return;
    if (Voice.state !== 'idle') {                                                     // Grace is speaking: is this her own voice, a small "yes", or the student?
      const own = new Set(words(Voice.said || '')), strange = w.filter(x => !own.has(x)); if (strange.length < Math.max(1, w.length * .45)) { if (w.length > 6) Ear.clear(); return; }
      if (!/\b(stop|wait|hold on|sorry|question|no|but|what|why|how)\b/.test(w.join(' ')) && (w.length < 3 || strange.length < 2)) return;
      Voice.stop(); ctl?.abort();
    }
    if (this.state === 'thinking' && this.sentText) { UI.chat.length = Math.min(UI.chat.length, this.mark); this.pre = this.sentText + ' '; drawLog(); }       // the student was not finished yet
    this.mine = (this.pre && words(t).join(' ').startsWith(words(this.pre).join(' ')) ? t : this.pre + t).trim(); this.show('hearing'); this.words?.(this.mine); clearTimeout(this.tm);
    const more = /\b(and|but|so|because|or|the|a|an|to|of|is|are|if|um|uh|like|with|me|my|for|in|on|about|between|what|how|why|when|i|can|give|explain)$/i.test(this.mine); const gap = more ? 1900 : 900, over = () => Ear.quietFor(gap) ? this.turn() : this.tm = setTimeout(over, 120); this.tm = setTimeout(over, Ear.kind === 'built' ? 350 : gap + 300);
  },
  async turn() {
    const t = this.mine; this.mine = this.pre = ''; Ear.clear(); if (!this.on || !t) return; if (/^(ok(ay)?[, ]*)?(bye|goodbye|good bye|stop talking|that'?s all|end conversation)\b/i.test(t)) { this.end(); Voice.say([{text:oneOf('Bye! That was fun. Come back any time.', 'See you soon! You did well today.')}], teacher() + ' says goodbye'); return; }
    if (/^(stop|wait|hold on|quiet|shh+)[.! ]*$/i.test(t)) { this.show('listening'); return; }
    this.show('thinking'); this.sentText = t; this.mark = UI.chat.length; await sendTeacher(t); if (this.on && Voice.state === 'idle') this.show('listening');
  },
  voice(s) { if (!this.on) return; if (s === 'speaking') { this.sentText = ''; this.show('speaking'); } else if (s === 'idle' && this.state === 'speaking') { Ear.clear(); this.show('listening'); } },
  end() { if (!this.on) return; this.on = false; clearTimeout(this.tm); Ear.close(); Voice.stop(); this.show('off'); }
};
