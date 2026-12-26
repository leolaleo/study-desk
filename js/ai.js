/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The thinking part of the teacher. On a website with its own language model it uses that one. On your own computer it uses Ollama, if that is running.
   Everything else in the app works without either. */
'use strict';
let sample = null, tts = null, dict = null, aiState = 'wait', models = [];
const SIZE = {};
const LOCAL = !window.HOST?.use, OLLAMA = 'http://localhost:11434';
const WHY = {
  off:LOCAL ? 'Your teacher needs Ollama running on this computer to answer freely. Open Settings to see how. Lessons, voice, practice and tests work without it.' : 'The teacher is not available in this view.',
  not_granted:'The language model was not allowed for this page. You can change that in the page\'s Permissions menu.', sampling_disabled:'The language model is not available for this account.', rate_limited:'The language model is busy or your usage limit is reached. Try again in a little while.', session_expired:'Please sign in again.', invalid_json:'That answer came back garbled. Please try again.', refused:'That one could not be answered. Try wording it differently.', prompt_too_large:'That is too long. Try a shorter piece.', echo:'The model got confused. Ask once more, or pick a larger model in Settings.', notr:'The translator of the browser did not start. It needs the internet once to load the language, and Chrome or Edge on a computer.', ollama:'Ollama did not answer. Check that it is running and that the model is installed.'
};
const why = e => WHY[e?.code] || 'Something went wrong while asking the teacher. Please try again.';
/* The model of a website has no "system" role, so its rules go first and get a short yes. Ollama gets them as the system message. */
const forAI = input => sample === ollama || typeof input === 'string' || input[0]?.role !== 'system' ? input : [{role:'user', content:input[0].content}, {role:'assistant', content:'Got it. From here on I only talk to the student.'}, ...input.slice(1)];
const ask = (input, o = {}) => sample ? sample(forAI(input), {cache:false, ...o}) : Promise.reject({code:'off'});
const askJSON = (input, o = {}) => sample ? sample.json(forAI(input), {cache:false, ...o}) : Promise.reject({code:'off'});
/* Small models sometimes read their own instructions out. Such an answer is thrown away and never shown or spoken. */
const ECHO = /<\/?(notes|facts)>|one[- ]to[- ]one lesson|speech[- ]to[- ]text|let'?s say (that )?(you are |you're )?(grace|sam|meera|arjun)\b|\b(grace|sam|meera|arjun) is (teaching|a (warm|private|patient))|next lesson would be|today'?s topic:|key notes:|question to think about:|way of teaching|how you (sound|teach):|facts you can use|as (your|a) private tutor/i;
const human = t => t.replace(/^\s*["“]?\s*(?:(?:Grace|Sam|Meera|Arjun|Teacher|Tutor|You)\s*:\s*)?/i, '').replace(/[*(\[]\s*(?:\w+ly )?(?:smil|laugh|chuckl|nod|paus|sigh|grin|excited|warmly|lean)[^*)\]\n]{0,40}[*)\]]/gi, '').replace(/\s*—\s*/g, ', ');
const STYLE = 'Use plain English and short sentences. Do not use em dashes, emoji or filler praise. Be accurate, and say so if you are unsure.';

/* ---------- Ollama ---------- */
const noThink = t => t.replace(/<think>[\s\S]*?(<\/think>|$)/g, '').trimStart();
async function ollama(input, o = {}) {
  let messages = typeof input === 'string' ? [{role:'user', content:input}] : input, raw = ''; if (o.images?.length) { const im = await Promise.all(o.images.map(b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(b); }))); messages = messages.map((m, i) => i === messages.length - 1 ? {...m, images:im} : m); }
  try {
    const r = await fetch(OLLAMA + '/api/chat', {method:'POST', signal:o.signal, body:JSON.stringify({model:S.set.model, messages, stream:true, options:{num_ctx:8192, temperature:.8, repeat_penalty:1.1}})}); if (!r.ok) throw {code:'ollama'};
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
    for (;;) {
      const {done, value} = await rd.read(); buf += done ? '\n' : dec.decode(value, {stream:true}); const ls = buf.split('\n'); buf = ls.pop();
      for (const l of ls) if (l.trim()) { const d = JSON.parse(l); if (d.error) throw {code:'ollama'}; raw += d.message?.content || ''; const text = noThink(raw); if (text) o.onText?.({text}); }
      if (done) break;
    }
  } catch (e) { throw e.name === 'AbortError' ? {code:'cancelled', text:noThink(raw)} : typeof e.code === 'string' ? e : {code:'ollama', text:noThink(raw)}; }
  return {text:noThink(raw), truncated:false};
}
ollama.json = async (input, o) => { const {text} = await ollama(input, o), a = text.search(/[\[{]/), b = Math.max(text.lastIndexOf('}'), text.lastIndexOf(']')); try { return JSON.parse(text.slice(a, b + 1)); } catch { throw {code:'invalid_json', text}; } };
async function findOllama() {
  try { const all = (await (await fetch(OLLAMA + '/api/tags')).json()).models.filter(m => !/embed|bge|minilm/i.test(m.name)), fit = m => m.size > 9e9 ? 1e9 / m.size : m.size || 0; models = all.sort((a, b) => fit(b) - fit(a)).map(m => m.name); for (const m of all) SIZE[m.name] = m.size; } catch { models = []; }
  if (models.length && !models.includes(S.set.model)) S.set.model = models[0];
  sample = models.length ? ollama : null; aiState = sample ? 'ok' : 'none'; return models.length;
}

/* ---------- the website that shows the page ---------- */
function connect(changed) {
  if (LOCAL) { aiState = 'none'; if (location.protocol === 'file:' || /^(localhost|127\.)/.test(location.hostname)) findOllama().then(changed); return; }
  HOST.use('sample').then(s => { sample = s; aiState = s ? 'ok' : 'none'; changed(); });
  HOST.use('tts').then(t => { tts = t; if (!t) return; t.onState(({state, reason}) => { if (!Voice.started) return; if (state === 'idle') { if (reason !== 'stopped' && reason !== 'replaced') { Voice.set('idle'); Voice.started = false; } } else Voice.set(state); }); t.onLine(({id}) => { if (Voice.started) Voice.line(id); }); changed(); });
  HOST.use('dictation').then(d => { dict = d; if (!d) return; Ear.words = ''; const out = g => { if (Ear.on) { Ear.text = Ear.words + g; Ear.cb?.text(Ear.text); } }; d.onPartial(({text}) => out(text)); d.onFinal(({text}) => { Ear.words += text; out(''); }); d.onState(({state, reason}) => { if (state === 'listening') { Ear.cb?.ready?.(true); } if (state === 'starting') Ear.words = ''; if (state === 'idle' && Ear.on && Ear.kind === 'host') { if (Mic.on) Mic.finish(); else Ear.bad({not_granted:'The microphone is not allowed for this page.', unavailable:'Speaking is not available here. You can type instead.', viewer_stopped:'', hidden:''}[reason] ?? 'Listening stopped. Press the button to go on.'); } }); changed(); });
  openDb();
}

/* ---------- a streamed answer inside a box ---------- */
let ctl = null;
const paras = t => t.split(/\n+/).filter(x => x.trim()).slice(0, 80).map((text, i) => ({text, id:'x' + i}));
async function stream(el, input, o = {}) {
  const {instead, ...opts} = o; ctl?.abort(); const c = ctl = new AbortController(); el.innerHTML = '<div class="ai"><p class="wait">Thinking</p></div>'; const box = el.firstElementChild;
  const end = (t, cut) => { box.innerHTML = md(t) + (cut ? '<p class="sub">This answer was cut short.</p>' : ''); const b = document.createElement('button'); b.className = 'plain'; b.textContent = 'Listen'; b.onclick = () => Voice.say(paras(mdSpeak(t)), 'Reading the answer'); box.append(b); return t; };
  if (!sample && instead) return end(instead());
  try {
    const r = await clean(input, {signal:c.signal, ...opts, onText:({text}) => { box.innerHTML = md(text); }}); return end(r.text, r.truncated);
  } catch (e) { if (e.code === 'echo' && instead) return end(instead()); if (e.code !== 'cancelled') box.innerHTML = (e.text ? md(e.text) : '') + `<p>${why(e)}</p>`; }
}
/* ask, but drop an answer that only repeats the instructions: one more try, then give up with code "echo" */
async function clean(input, o = {}) {
  for (let i = 0; i < 2; i++) {
    const inner = new AbortController(), off = () => inner.abort(); o.signal?.addEventListener('abort', off); if (o.signal?.aborted) inner.abort(); let bad = false;
    try {
      const r = await ask(input, {...o, signal:inner.signal, onText:({text}) => { if (bad) return; if (ECHO.test(text)) { bad = true; inner.abort(); return; } const t = human(text); if (t.length > 12) o.onText?.({text:t}); }});
      if (!bad && !ECHO.test(r.text)) return {...r, text:human(r.text)};
    } catch (e) { if (!bad) throw e.text ? {...e, code:e.code, text:ECHO.test(e.text) ? '' : human(e.text)} : e; } finally { o.signal?.removeEventListener('abort', off); }
    o.onRetry?.();
  }
  throw {code:'echo'};
}
