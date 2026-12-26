/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The panel on the right: the teacher, the settings and the timer. */
'use strict';
const TM = {explain:['Explain it to me', 'Explain one idea at a time, using an example from their world. Check understanding before moving on.'], socratic:['Ask me until I get it', 'Do not explain straight away. Ask one short guiding question at a time so they work it out. If they are stuck twice, give a hint, then the idea.'], quick:['Quick-fire quiz', 'Ask one short question at a time that can be answered aloud in a sentence. Say right or wrong with one line of why, then ask the next. Make it harder when they do well.'], deep:['Go deep', 'Treat them as an advanced student. Explain the mechanism and the maths behind it, edge cases and trade-offs, one step at a time.']};
const TITLES = {timer:'Study timer', settings:'Settings', teacher:''};
let sideOn = '';
function openSide(k) {
  const s = $('#side'); if (!k || (k === sideOn && !s.hidden)) { closeSide(); return; }
  sideOn = k; s.hidden = false; document.body.dataset.side = k; $$('[data-side]').forEach(b => b.dataset.side && b.setAttribute('aria-expanded', b.dataset.side === k)); drawSide(); if (matchMedia('(max-width:900px)').matches || k !== 'teacher') $('.sidetop button').focus({preventScroll:true});
}
function closeSide() { const k = sideOn; if (!k) return; sideOn = ''; $('#side').hidden = true; if (k === 'teacher') { if (Talk.on) Talk.end(); if (!Mic.on) Ear.drop(); } delete document.body.dataset.side; $$('[data-side]').forEach(b => b.removeAttribute('aria-expanded')); $(`.tools [data-side="${k}"]`)?.focus({preventScroll:true}); }
function drawSide() { if (!sideOn) return; const b = $('#sideB'); $('#sideT').textContent = TITLES[sideOn] || teacher(); b.className = 's-' + sideOn; if (sideOn === 'timer') { b.innerHTML = Timer.panel(); Timer.draw(); } else if (sideOn === 'settings') b.innerHTML = settings(); else drawTeacher(b); }

/* ---------- settings ---------- */
let MICS = [];
function micTest(b) {
  const tell = t => { const m = $('#mtmsg'); if (m) m.textContent = t; }, bar = $('.meter'); if (Mic.on) { Mic.stop(); return; } b.textContent = 'Stop the test'; bar.hidden = false; tell('Say something, for example: hello, can you hear me?');
  Mic.start({level:v => { const i = $('.meter i'); if (i) i.style.width = v * 100 + '%'; }, hint:tell, text:t => tell('I heard: ' + t), quiet:3500, done:(t, err) => { if (b.isConnected) b.textContent = 'Test the microphone'; if (bar) bar.hidden = true; tell(err || (t ? 'It works. I heard: ' + t : 'I heard nothing. Speak closer, or choose another microphone.')); navigator.mediaDevices?.enumerateDevices?.().then(l => { const m = l.filter(x => x.kind === 'audioinput' && x.deviceId && !/^(default|communications)$/.test(x.deviceId)); if (m.length !== MICS.length) { MICS = m; const keep = $('#mtmsg')?.textContent; if (sideOn === 'settings') { drawSide(); $('#mtmsg').textContent = keep; } } }).catch(() => {}); }});
}
function settings() {
  const l = voiceList(), v = voiceNow();
  return `<h3>Teacher</h3><div class="set"><span>English</span>${seg('accent', [['us', 'American'], ['in', 'Indian']], S.set.accent)}</div><div class="set"><span>Teacher</span>${seg('who', [['she', TEACH[S.set.accent].she], ['he', TEACH[S.set.accent].he]], S.set.who)}</div>
  <div class="set"><label for="vsel">Voice</label>${l.length ? `<select id="vsel">${opt(l.map(x => [x.id, x.n]), v?.id)}</select>` : `<p class="small sub">${S.set.accent === 'in' ? 'No Indian English voice on this device yet. <b>Windows:</b> Settings, Time and language, Speech, Add voices, English (India). <b>Mac:</b> System Settings, Accessibility, Spoken Content, Manage voices. Microsoft Edge has Indian English voices built in.' : 'No voice was found in this view.'}</p>`}</div>
  ${!v || isNatural(v) ? '' : `<p class="small sub">This is a basic voice of your computer, so it sounds a little flat. Pick one marked “built in” or “sounds human”.</p>`}
  <div class="set"><span>Way of speaking</span>${seg('mood', [['lively', 'Lively'], ['calm', 'Calm']], S.set.mood)}</div>
  <div class="set"><label for="vrate">Speed <output>${S.set.rate}x</output></label><input type="range" id="vrate" min="0.7" max="1.5" step="0.1" value="${S.set.rate}"></div>
  <div class="set"><label for="vworld">Examples from</label><select id="vworld">${opt(['everyday life', 'shopping and retail', 'hospitals and health', 'banking', 'sport', 'films and music'].map(x => [x, x[0].toUpperCase() + x.slice(1)]), S.set.world)}</select></div>
  <label class="tog"><input type="checkbox" data-tog="aloud" ${S.set.aloud ? 'checked' : ''}><span>Speak answers aloud</span></label><button class="ghost" data-do="preview">Hear a sample</button>
  <h3>Microphone</h3>${MICS.length > 1 ? `<div class="set"><label for="vmic">Which one</label><select id="vmic">${opt([['', 'The usual one'], ...MICS.map(m => [m.deviceId, m.label || 'Microphone'])], S.set.mic || '')}</select></div>` : ''}<button class="ghost" data-do="mictest">Test the microphone</button><div class="meter" hidden><i></i></div><p class="small sub" id="mtmsg" role="status"></p>
  <h3>Timer</h3><div class="set"><span>Sound while you rest</span>${seg('restsnd', [['scene', 'Fits the picture'], ['same', 'My focus sounds'], ['off', 'Silence']], S.set.restsnd)}</div><label class="tog"><input type="checkbox" data-tog="auto" ${S.set.auto ? 'checked' : ''}><span>Start breaks and rounds by themselves</span></label><label class="tog"><input type="checkbox" data-tog="chime" ${S.set.chime ? 'checked' : ''}><span>Sounds for the timer and games</span></label>
  <h3>Look</h3>${seg('theme', [['dark', 'Dark'], ['light', 'Light']], S.set.theme)}
  ${LOCAL ? `<h3>AI teacher on this computer</h3>${models.length ? `<label for="omodel" class="small">Ollama model</label><select id="omodel">${opt(models.map(m => [m, m]), S.set.model)}</select>${SIZE[S.set.model] < 3e9 ? '<p class="small sub">This is a very small model. It often rambles or repeats itself. For a better talk run <code>ollama pull llama3.1:8b</code> and pick it here.</p>' : ''}` : `<p class="small sub">You do not need this. The teacher knows the whole site by heart. A language model is only for questions that go further.</p>${steps()}`}${models.length ? '<button class="ghost" data-do="ollama">Look again</button>' : ''}` : ''}
  ${phoneHelp()}
  <h3>Your progress</h3><p class="small sub">${dbOk ? 'Saved privately with your account.' : LOCAL ? 'Saved in this browser. Save a copy to move it to another computer.' : 'Saved in this browser.'}</p><div class="row">${LOCAL ? '<button class="ghost" data-do="export">Save a copy</button><button class="ghost" data-do="import">Load a copy</button>' : ''}<button class="plain" data-do="wipe">Start over</button></div><input type="file" id="imp" accept=".json,application/json" hidden>`;
}
function changed(n, v) {
  if (['focus', 'brk', 'longb'].includes(n)) { S.set[n] = +v; if (!Timer.running && Timer.s.ph === n) Timer.reset(); } else S.set[n] = v;
  if (n === 'theme') document.documentElement.classList.toggle('light', v === 'light'); if (n === 'restsnd') Noise.sync(); if (n === 'accent' || n === 'who') $$('[data-tname]').forEach(e => e.textContent = teacher()); save(); drawSide(); if (n === 'theme' && route.startsWith('study')) render();
}

/* ---------- the teacher ---------- */
/* three rings of dots that move with the voice, yours or the teacher's */
const orb = () => `<svg id="orb" viewBox="-60 -60 120 120" role="img" aria-label="Shows who is speaking">${[16, 30, 44].map((r, k) => `<g class="o${k}">${Array.from({length:8 + k * 6}, (_, i, n = 8 + k * 6) => `<circle cx="${(r * Math.cos(i / n * 6.283)).toFixed(1)}" cy="${(r * Math.sin(i / n * 6.283)).toFixed(1)}" r="${3.4 - k * .6}"/>`).join('')}</g>`).join('')}</svg>`;
const SAYING = {off:'', getting:'Getting ready. The first time takes a few seconds.', listening:'Your turn. Just talk.', hearing:'I am listening.', thinking:'Let me think.', speaking:'You can interrupt me at any time.'};
function talkUI(s) {
  document.body.dataset.talk = Talk.on ? s : ''; const b = $('#tconv'), m = $('#tmsg'); if (b) { b.textContent = Talk.on ? 'End conversation' : `Talk with ${teacher()}`; b.classList.toggle('on', Talk.on); } if (m && s !== 'hearing') m.textContent = SAYING[s] || '';
}
const lift = v => $('#orb')?.style.setProperty('--v', v.toFixed(2));
function drawTeacher(b) {
  b.innerHTML = `<div class="stage">${orb()}<div><select id="tt1" aria-label="Topic">${lessonOpts(UI.topic, 'Ask me anything')}</select><select id="tm" aria-label="How to learn">${opt(Object.entries(TM).map(([k, v]) => [k, v[0]]), UI.mode)}</select></div></div>
  <div id="log" aria-live="polite"></div>
  <div class="talk"><button id="tconv"></button><p class="small sub" id="tmsg" role="status"></p><div id="tpics" hidden></div><form id="tform"><textarea id="tin" rows="2" data-draft="tin" aria-label="Your message" placeholder="Or type your question">${esc(UI.d.tin)}</textarea><button class="ghost mic" id="tpic" type="button" aria-label="Add a picture">Picture</button><input type="file" id="tfile" accept="image/*" multiple hidden><button class="ghost mic" id="tmic" type="button" aria-label="Speak one message">Speak</button><button>Send</button></form><button class="plain" data-do="newchat">New conversation</button></div>`;
  $('#tt1').onchange = e => { UI.topic = e.target.value; saveUI(); drawLog(); }; $('#tm').onchange = e => { UI.mode = e.target.value; saveUI(); };
  $('#tform').onsubmit = e => { e.preventDefault(); const v = $('#tin').value.trim(); if (v || Look.pics.length) { $('#tin').value = UI.d.tin = ''; sendTeacher(v || 'What do you see in this picture? Explain it to me.'); } };
  $('#tin').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('#tform').requestSubmit(); } };
  const tell = t => { const m = $('#tmsg'); if (m) m.textContent = t; };
  $('#tconv').onclick = () => { if (Talk.on) { Talk.end(); return; } if (!Mic.ready()) { tell('Speaking works in Chrome and Edge. You can type here.'); return; } S.set.aloud = true; Talk.words = tell; Talk.lv = lift; Talk.note = tell; Talk.start(talkUI); };
  $('#tmic').onclick = e => {
    const idle = () => { const b = $('#tmic'); if (b) { b.classList.remove('on'); b.textContent = 'Speak'; } lift(0); }; if (!Mic.ready()) { tell('Speaking works in Chrome and Edge. You can type here.'); return; } if (Mic.on) { Mic.stop(); return; }
    ctl?.abort(); e.currentTarget.classList.add('on'); e.currentTarget.textContent = 'Done'; tell('Opening the microphone.');
    Mic.start({quiet:2200, level:lift, hint:tell, ready:ok => tell(ok ? 'I am listening. Pause for a moment and I will answer.' : 'I am listening. The first time I need a few seconds to catch up.'), text:tell, done:(t, err) => { idle(); tell(err || (t ? '' : 'I did not catch that. Try once more.')); if (t) sendTeacher(t); }});
  };
  talkUI(Talk.state); if (!window.HOST) VPack.has().then(ok => { if (ok && sideOn === 'teacher') { Ear.warm().catch(() => {}); setTimeout(() => Memory.build(), 50); const v = voiceNow(); if (v?.b) Mouth.ready(v.b.v).catch(() => {}); } });          // load the voice early, so the first answer is quick
  Look.draw(); drawLog();
}
/* under an answer: the lesson it came from, a problem to try, and how to connect a language model when the site has no answer */
const extras = m => `${m.prob && CHBY[m.prob] ? `<p><a href="#code-${m.prob}">Open “${esc(CHBY[m.prob].title)}”</a></p>` : ''}${m.link && L[m.link] || m.links?.length ? `<p class="small sub">${m.link ? 'From the lesson' : 'Close to it'}: ${[...(m.link ? [m.link] : []), ...(m.links || [])].filter(x => L[x]).map(x => link(x)).join(', ')}</p>` : ''}${m.card === 'connect' && !sample ? `<details class="connect"${m.link ? '' : ' open'}><summary>Connect a language model (free, on your computer)</summary>${steps()}</details>` : ''}`;
const steps = () => { const o = location.protocol === 'file:' ? '*' : location.origin, w = /Win/.test(navigator.platform), mac = /Mac/.test(navigator.platform); return `<ol class="small"><li>Get Ollama from ${outside('https://ollama.com/download', 'ollama.com')} and install it. This step needs the internet once.</li><li>Open ${w ? 'PowerShell' : 'a terminal'} and load a model: <code>ollama pull llama3.1:8b</code>. With less than 16 GB of memory take <code>llama3.2:3b</code>.</li><li>Allow this page to talk to it: <code>${w ? `setx OLLAMA_ORIGINS "${o}"` : mac ? `launchctl setenv OLLAMA_ORIGINS "${o}"` : `OLLAMA_ORIGINS="${o}" ollama serve`}</code>. ${w || mac ? 'Then quit Ollama and open it again.' : 'If Ollama already runs as a service, stop it first.'}</li><li>Come back and press the button.</li></ol><button class="ghost" data-do="ollama">Look for Ollama</button><p class="small sub">After that it works without the internet too. Everything else here never needs it.</p>`; };
function drawLog() {
  const el = $('#log'); if (!el) return; const l = L[UI.topic];
  el.innerHTML = UI.chat.length ? UI.chat.map((m, i) => m.role === 'user' ? `<div class="me">${m.pics ? m.pics.map(p => `<img src="${p}" alt="Your picture">`).join('') : ''}${/```/.test(m.content) ? md(m.content) : esc(m.content)}</div>` : `<div class="ai">${md(m.content)}${extras(m)}<button class="plain" data-replay="${i}">Hear again</button></div>`).join('') : `<div class="ai"><p>Hey, I'm ${teacher()}! ${l ? `Shall we look at “${esc(l.title)}” together?` : "Pick a topic above, or just ask me anything. What's on your mind?"}</p>${!sample && aiState !== 'wait' ? `<p class="small sub">I know all ${LESSONS.length} lessons on this site and I need no internet. Say or type “explain”, “simple example”, “go into detail”, “compare” or “quiz me”.</p>` : ''}</div><div class="chips">${(l ? ['Start from the beginning', 'Give me a simple example', 'Ask me a question about it'] : ['What should I study next?', 'Explain overfitting as if I am new', 'What is the difference between a list and a tuple?', 'Quiz me']).map(x => `<button class="ghost" data-ask="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  if (UI.chat.length) { const m = last($$('.me', el)); el.scrollTop = m ? m.offsetTop - el.offsetTop - 6 : 1e6; }
}
/* How the teacher should sound. Kept apart from the facts, and never shown. */
function persona(l, text = '') {
  const g = l?.g || {}, me = teacher(), like = l?.blocks.find(b => b.t === 'like'), trap = l?.blocks.find(b => b.t === 'trap');
  const weak = /quiz|weak|next|hard|wrong/i.test(text) ? [...new Set([...blind(), ...gaps()].map(q => L[q.lid].title))].slice(0, 4) : [];
  return `You are ${me}. You are on a voice call with someone you are helping to learn data science and AI. You love this subject and it shows. Every word you write is spoken aloud, so write only what you would really say on the phone.

Sound like a real person:
Talk like a friend over coffee. Use "you", "I", "it's", "don't", "let's".
React first, in a few words, to what they just said. Vary it every time.
Mix very short sentences with longer ones. Get excited where it is exciting, slow down where it is tricky. An exclamation mark or a "right?" now and then is good, because your voice follows it.
40 to 90 words, in two or three short paragraphs. No lists, headings, symbols, emoji or dashes. Say formulas in words. End with one short, natural question.

Teaching: ${TM[UI.mode]?.[1] || TM.explain[1]}
If they ask for a simple example, give exactly one: a tiny everyday scene with real things and small numbers, from ${S.set.world}. No technical words until the last sentence.
If they are wrong, say so kindly and clearly. Be accurate. If you are unsure, say so.
Code only if they ask for it: at most 12 lines in one fenced block.
Their words were typed by a microphone, so guess what they meant if a word looks odd.

This is the sound we want.
Them: I don't get what a variable is, give me a simple example.
You: Oh, that one's easier than it sounds! Think of a jar in your kitchen. You stick a label on it that says "sugar". Next week you pour the sugar out and fill it with rice. Same label, new stuff inside.

That's a variable. The name stays, and what's inside can change! So if I write age equals 30, what's the label and what's inside?

Start talking to them right away. Never describe the call, your role or these notes.${weak.length ? `\nThings they found hard lately: ${weak.join(', ')}.` : ''}${/next/i.test(text) ? `\nA good next topic for them: ${nextLesson().title}.` : ''}${l ? `\n\nYou are talking about: ${l.title}\n<facts>\n${[l.big, ...(g.s || []), like?.x, trap && 'Common mistake: ' + trap.x, ...l.blocks.filter(b => b.t === 'p').slice(0, UI.mode === 'deep' ? 9 : 3).map(b => b.x), 'A good question: ' + l.ask.q + ' (' + l.ask.a + ')'].filter(Boolean).map(plain).join('\n')}\n</facts>` : ''}`;
}
/* a question about a piece of code, answered without a language model */
function codeAsk(text) {
  const m = text.match(/```\n?([\s\S]+?)\n?```/), K = UI.code; if (!m || !K) return null; const l = L[UI.topic], x = Code.words(m[1], K.code, K.lang), ln = K.code.split('\n'), at = ln.findIndex(z => z.includes(m[1].split('\n')[0].trim())), full = at >= 0 && !m[1].includes('\n') && ln[at].trim() !== m[1].trim() ? Code.line(ln[at], K.code, K.lang) : '';
  const c = (l?.g?.c || []).find(z => Code.toks(m[1], K.lang).some(t => t.t.length > 3 && /^[A-Za-z_]/.test(t.t) && z.includes(t.t))); UI.turn = l ? {id:l.id, part:'code', n:0} : UI.turn;
  return {text:`${['Good that you ask!', "Sure, let's look at it.", 'Okay, one piece at a time.'][m[1].length % 3]}\n${x.replace(/[«»]/g, '`') || 'This part has no fixed meaning by itself. Select the whole line, then I can tell you more.'}${full ? `\nThe whole line does this: ${full}` : ''}${c ? `\nIn this lesson: ${c.replace(/[«»]/g, '`')}` : ''}\nWant to see it move? Press “Do it yourself” under the code, choose Change, and try another value.`, link:l?.id || ''};
}
function aboutPic(t, q) {
  const err = t && errHelp(t), f = t ? Memory.find(t.replace(/\s+/g, ' ').slice(0, 400)) : null, own = Memory.find(q), l = own.sure >= .45 ? own.best.l : f?.top?.[0]?.s > 3 ? f.top[0].l : null;
  if (!t) return {text:'I can see that there is a picture, but I cannot read any text in it. Without a language model I only read text, not drawings or photos. Tell me in a few words what is on it, and I will help.', card:LOCAL ? 'connect' : ''};
  if (l) UI.turn = {id:l.id, part:'start', n:0};
  return {text:`I read this in your picture:\n\`\`\`\n${t.slice(0, 900)}\n\`\`\`\n${err ? `${err.a}\n${err.l.join('\n')}` : l ? `This looks like ${l.title}. ${plain(l.big)}\nShall I explain it step by step?` : 'I do not find this in the lessons. What would you like to know about it?'}`, link:l?.id || '', card:!l && !err && LOCAL ? 'connect' : ''};
}
async function sendTeacher(text) {
  Here.touch(true);  if (sideOn !== 'teacher') openSide('teacher'); ctl?.abort(); Voice.stop(); const pics = Look.pics.splice(0); Look.draw(); UI.chat.push({role:'user', content:text, ...(pics.length ? {pics:pics.map(p => p.url)} : {})}); drawLog(); const el = $('#log'), l = L[UI.topic] || (f => f.sure >= .45 ? f.best.l : L[UI.turn?.id])(Memory.find(text)), b = document.createElement('div'); b.className = 'ai'; b.innerHTML = '<p class="wait">Thinking</p>'; el.append(b); el.scrollTop = 1e6;
  let sees = pics.length ? await Look.sees() : false, inPic = '';
  if (pics.length && !sees) { b.innerHTML = '<p class="wait">Reading the picture</p>'; try { const o = []; for (const p of pics) o.push(await Look.text(p.file)); inPic = o.map(x => x.text.trim()).join('\n').trim(); if (Math.max(...o.map(x => x.sure)) < 40) inPic = ''; } catch (e) { console.warn('picture not read:', e.message); } }
  const alone = () => { const {text:x, ...r} = pics.length ? aboutPic(inPic, text) : codeAsk(text) || offline(text); UI.chat.push({role:'assistant', content:x, ...r}); UI.chat = UI.chat.slice(-40); saveUI(); drawLog(); if (S.set.aloud) Voice.say(paras(mdSpeak(x)), teacher() + ' is speaking'); };
  if (!sample) return alone();
  const c = ctl = new AbortController();
  let done = 0, g = -1; const speak = (t, end) => { if (!S.set.aloud) return; if (g < 0) g = Voice.begin(teacher() + ' is speaking'); if (g !== Voice.gen) return; if ((t.match(/```/g) || []).length % 2 && !end) return; const rest = t.slice(done), k = end ? rest.length : Math.max(...['. ', '? ', '! ', '.\n', '?\n'].map(x => rest.lastIndexOf(x))) + 1; if (k > (end ? 0 : 140)) { Voice.add(paras(mdSpeak(rest.slice(0, k))), g); done += k; } };
  const turns = UI.chat.slice(-16).map(({role, content}) => ({role, content})), K = UI.code; if (inPic) last(turns).content += `\n\nThis text is in my picture (read by a program, it may have small errors):\n${inPic.slice(0, 3000)}`; if (K && /```/.test(text) && now() - K.t < 6e4) last(turns).content += `\n\nThe whole code it comes from:\n${K.code.slice(0, 4000)}`; while (turns[0]?.role === 'assistant') turns.shift();
  try { const r = await clean([{role:'system', content:persona(l, text)}, ...turns.map(m => ({role:m.role, content:m.content}))], {signal:c.signal, ...(sees ? {images:pics.map(p => p.blob)} : {}), onText:({text}) => { b.innerHTML = md(text); el.scrollTop = 1e6; speak(text); }, onRetry:() => { b.innerHTML = '<p class="wait">Thinking</p>'; done = 0; if (g >= 0) { Voice.stop(); g = -1; } }}); speak(r.text, true); if (g >= 0) Voice.end(g); UI.chat.push({role:'assistant', content:r.text}); tick(); save(); }
  catch (e) { if (e.code === 'echo' || e.code === 'ollama' && !e.text) return alone(); else if (e.text) UI.chat.push({role:'assistant', content:e.text}); else if (e.code !== 'cancelled') { UI.chat.pop(); saveUI(); if ($('#tin') && !$('#tin').value) $('#tin').value = text; b.innerHTML = `<p>${why(e)}</p>`; return; } if (g >= 0) Voice.end(g); }
  UI.chat = UI.chat.slice(-40); saveUI(); if (ctl === c) drawLog();
}
