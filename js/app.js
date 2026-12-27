/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The three sections: Study, Practice, Test. This file also holds the routes and all button clicks. */
'use strict';
const app = $('#app'), opt = (a, v) => a.map(([x, n]) => `<option value="${esc(x)}"${String(x) === String(v) ? ' selected' : ''}>${esc(n)}</option>`).join('');
const lessonOpts = (v, none) => (none ? `<option value="">${none}</option>` : '') + TRACKS.map(t => `<optgroup label="${t.name}">${TR[t.id].lessons.map(l => `<option value="${l.id}"${l.id === v ? ' selected' : ''}>${esc(l.title)}</option>`).join('')}</optgroup>`).join('');
const link = (id, t) => `<a href="#lesson-${id}">${esc(t || L[id].title)}</a>`;
function seg(name, a, v) { return `<div class="seg" role="group" data-seg="${name}">${a.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${String(k) === String(v)}">${n}</button>`).join('')}</div>`; }
const outside = (u, n) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`;
const CH = PROBLEMS, CHBY = Object.fromEntries(CH.map(c => [c.id, c]));
let cleanup = null, route = '';
window.subjectNow = () => { const h = route, id = h.split('-').slice(1).join('-'); return h.startsWith('lesson-') ? L[id]?.track : h.startsWith('code-') ? L[CHBY[id]?.lesson]?.track : h === 'test' && $('#tq') ? L[$('#tq').lid]?.track : null; };

/* ---------- Study: start page ---------- */
const MARK = {solid:'✓', fading:'↻', shaky:'!', seen:'', new:''};
const dot = id => { const s = status(id); return `<span class="mk ${s}" title="${STAT[s][1]}">${MARK[s]}</span>`; };
function study() {
  const n = nextLesson(), any = Object.keys(S.read).length, sol = LESSONS.filter(l => ['solid', 'fading'].includes(status(l.id))).length, st = streak(), f = UI.d.find || '';
  app.innerHTML = `<section class="hero"><div class="herot"><h1><span class="line">Learn data</span> and AI</h1><p>${LESSONS.length} lessons in ${TRACKS.length} subjects, from your first line of Python to advanced AI. Each ring is a subject and each dot is a lesson. A dot lights up when you understand it.</p>
      <div class="row"><a class="btn" href="#lesson-${n.id}">${any ? 'Carry on' : 'Start here'}: ${esc(n.title)}</a><button class="ghost" data-t="toggle" data-hero>Study for ${S.set.focus} minutes</button></div>
      <dl class="stats"><div><dt>Understood</dt><dd>${sol}<small>/${LESSONS.length}</small></dd></div><div><dt>Today</dt><dd>${(studied() / 60 | 0)}<small>min</small></dd></div><div><dt>All time</dt><dd>${(studiedAll() / 3600).toFixed(1)}<small>h</small></dd></div><div><dt>Days in a row</dt><dd><a href="#me">${st}</a></dd></div></dl></div>
    <div class="rings">${rings()}</div></section>
  <div class="wrap"><div class="homeday">${Guide.html()}<section id="echoHome" class="ehome"></section></div><div class="shead"><h2>Subjects</h2><a class="plain" href="#book">The big book, A to Z</a><a class="plain" href="#path">Find your way</a><input id="find" type="search" aria-label="Find a lesson" placeholder="Find a lesson: joins, p-value, attention" value="${esc(f)}"></div><div id="found" hidden></div>
  <div class="tracks">${TRACKS.map((t, i) => { const ls = TR[t.id].lessons, c = ls.filter(l => ['solid', 'fading'].includes(status(l.id))).length, nx = ls.find(l => status(l.id) !== 'solid'); return `<a class="track" href="#study-${t.id}"><h3>${t.name}</h3><p>${t.line}</p><span class="ticks" aria-hidden="true">${t.ids.map(g => `<span>${g.map(id => `<i class="${status(id)}"></i>`).join('')}</span>`).join('')}</span><span class="tn"><b>${c}</b> of ${ls.length}</span></a>`; }).join('')}</div>
  ${Own.html()}</div>`;
  Echo.home(); const rn = $('.ringname'), idle = rn.textContent; $('.rings').onpointerover = e => { const a = e.target.closest('[data-n]'); rn.textContent = a ? a.dataset.n : idle; }; Timer.draw(); Own.draw();
  const find = $('#find'), out = $('#found'), go = () => { const q = find.value.trim().toLowerCase(); UI.d.find = find.value; out.hidden = !q; $('.tracks').hidden = !!q; if (q) { const r = LESSONS.map(l => [l, (l.title.toLowerCase().includes(q) ? 3 : 0) + (l.kw.some(k => k.includes(q)) ? 2 : 0) + (l.big.toLowerCase().includes(q) ? 1 : 0)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 24); out.innerHTML = r.length ? `<ul class="lessons">${r.map(([l]) => row(l)).join('')}</ul>` : '<p>No lesson matches. Try a shorter word.</p>'; } }; find.oninput = go; if (f) go();
}
const row = (l, i) => `<li><a href="#lesson-${l.id}">${dot(l.id)}<b data-fade="${l.id}" aria-label="${esc(l.title)}">${Echo.fade(l)}</b><span>${inline(l.big)}</span><small>${l.min} min</small></a></li>`;
function track(id) {
  const t = TR[id], c = t.lessons.filter(l => ['solid', 'fading'].includes(status(l.id))).length, nx = t.lessons.find(l => ['shaky', 'seen', 'new'].includes(status(l.id))) || t.lessons[0], sec = Object.values(S.time).reduce((a, d) => a + (d[id] || 0), 0);
  app.innerHTML = `<div class="wrap"><a class="plain back" href="#study">All subjects</a><header class="phead"><h1>${t.name}</h1><p>${t.line} ${t.lessons.length} lessons in four levels. ${c ? `You understand ${c}.` : ''} ${sec > 60 ? `You have spent ${clockText(sec)} here.` : ''}</p><div class="row"><a class="btn" href="#lesson-${nx.id}">${c || S.read[nx.id] ? 'Carry on' : 'Start'}: ${esc(nx.title)}</a><button class="ghost" data-do="testtrack" data-id="${id}">Test me on this</button></div></header>
  ${LEVELS.map((v, i) => `<section class="lev"><h2>${v}<small>${t.ids[i].filter(x => ['solid', 'fading'].includes(status(x))).length} of ${t.ids[i].length}</small></h2><ul class="lessons">${t.ids[i].map(x => row(L[x])).join('')}</ul></section>`).join('')}
  <p class="sub">More from others, online: ${LINKS[id].map(x => outside(x[1], x[0])).join(', ')}. Handwritten notes people share: ${LINKS.notes.map(x => outside(x[1], x[0])).join(', ')}.</p></div>`;
}

/* ---------- Study: one lesson ---------- */
/* what runs it: true is SQL, false is Python */
const runKind = k => k === 'sql' ? true : k === 'js' || k === 'r' ? k : false, STILL = {norun:'This one needs its own setup, so run it on your computer.', sh:'This belongs into a terminal on your computer.', cpp:'C++ is translated first. Try it on your computer or at godbolt.org.', java:'Java needs the JDK on your computer.'};
const codeBox = (b, i) => `<div class="codebox" data-code="${i}" data-lang="${b.lang}"><pre><code>${hl(b.x, b.lang === 'sql', b.lang)}</code></pre><div class="row">${STILL[b.lang] ? `<span class="small sub">${STILL[b.lang]}</span>` : '<button data-run>Run</button><button class="ghost" data-edit>Edit</button>'}${b.lang !== 'norun' || Slowly.of(route.slice(7), i) ? '<button class="ghost slowb" data-slow aria-expanded="false">Explain it line by line</button>' : ''}<button class="ghost" data-hands>Do it yourself</button><button class="plain" data-copy>Copy</button></div><div class="res" aria-live="polite"></div></div>`;
/* fenced parts and numbers in a prompt get a colour, so you see what carries the meaning */
const promptMarks = s => esc(s).replace(/(&lt;\/?[\w ]+&gt;)/g, '<i class="tg">$1</i>').replace(/(?<![\w&#])(\d[\d.,]*)(?![\w;])/g, '<b>$1</b>');
const paper = l => { const m = l.g?.m, pic = l.figs[1] ? Fig(l.figs[1]) : SKETCH[l.id] || ''; return `<div class="paper"><h3 data-say="note">${esc(l.title)}</h3>${m ? `<p class="trick">${inline(m.trick)}</p>${pic}<h4>Try it by hand</h4><p>${inline(m.hand)}</p><p class="rule">${inline(m.rule)}</p>` : `<ul class="simple">${l.note.map(n => `<li>${inline(n)}</li>`).join('')}</ul>${pic}`}<label for="mine">My own words</label><textarea id="mine" rows="2" placeholder="Write one line you want to remember">${esc(S.my[l.id]?.x)}</textarea></div>`; };
function lesson(id) {
  const l = L[id], t = TR[l.track], i = LESSONS.indexOf(l), nx = LESSONS[i + 1], pv = t.lessons[t.lessons.indexOf(l) - 1], P = CH.filter(c => c.lesson === id), g = l.g || {}, ci = l.blocks.findIndex(b => b.t === 'code'), bare = !l.blocks.some(b => b.t === 'p' || b.t === 'h');
  app.innerHTML = `<div class="wrap reader"><details class="toc" ${innerWidth > 1000 ? 'open' : ''}><summary>${t.name}</summary><nav aria-label="Lessons in ${t.name}">${LEVELS.map((v, k) => `<b class="mono">${v}</b>${t.ids[k].map(x => `<a href="#lesson-${x}" ${x === id ? 'aria-current="page"' : ''}>${dot(x)}<span>${esc(L[x].title)}</span></a>`).join('')}`).join('')}</nav></details>
  <article><p class="mono crumbs"><a href="#study-${t.id}">${t.name}</a> / ${LEVELS[l.level]} / ${l.min} min</p><h1>${esc(l.title)}</h1>
  ${g.i ? `<div class="intro" data-say="intro"><h2>Introduction</h2><p>${inline(g.i)}</p></div>` : ''}
  <div class="row"><button data-do="listen">Listen</button><button class="ghost" data-teach="${id}">Ask <span data-tname>${teacher()}</span></button></div>
  <h2>The main idea</h2><p class="idea" data-say="big">${inline(l.big)}</p>
  ${Fig(l.figs[0])}${g.d ? `<p class="readfig" data-say="fig"><b>How to read the picture.</b> ${inline(g.d)}</p>` : ''}
  ${g.s ? `<h2 data-say="steph">Step by step</h2><ol class="steps">${g.s.map((x, i) => `<li data-say="s${i}">${inline(x)}</li>`).join('')}</ol>` : ''}
  ${g.w?.length ? `<h2>Words to know</h2><dl class="words">${g.w.map(([a, b]) => `<div><dt>${inline(a)}</dt><dd>${inline(b)}</dd></div>`).join('')}</dl>` : ''}
  ${bare ? `<h2>${esc(l.ask.q)}</h2><p data-say="ask">${inline(l.ask.a)}</p>` : g.i && /^(p|h|pr)$/.test(l.blocks[0]?.t) ? '<h2>In more detail</h2>' : ''}
  ${l.blocks.map((b, i) => ({p:() => `${i && i === ci + 1 && l.blocks[0].t === 'code' ? '<h2>How and why</h2>' : ''}<p data-say="b${i}">${inline(b.x)}</p>`, h:() => `<h3 class="sub3" data-say="b${i}">${inline(b.x)}</h3>`, code:() => `${i === ci ? '<h2>See it in code</h2><p class="small sub tip">New to code? Press “Explain it line by line”. You can also tap a word or select a part, and a bubble tells you what it means.</p>' : ''}${codeBox(b, i)}${i === ci && g.c ? `<div class="explain"><h3>What this code does</h3><ul>${g.c.map((x, k) => `<li data-say="c${k}">${inline(x)}</li>`).join('')}</ul></div>` : ''}`, pr:() => `<div class="prs" data-say="b${i}">${b.c.map(z => `<div class="pr ${z.good ? 'good' : 'bad'}"><p class="pq"><small>You write</small>${promptMarks(z.p)}</p><p class="pa"><small>The AI answers</small>${esc(z.a)}</p><p class="pn">${esc(z.good || z.bad)}</p></div>`).join('')}</div>`, like:() => `<p class="like" data-say="b${i}"><b>Think of it like this.</b> ${inline(b.x)}</p>`, trap:() => `<p class="trap" data-say="b${i}"><b>Common mistake.</b> ${inline(b.x)}</p>`})[b.t]()).join('')}
  ${g.u ? `<h2>Where you will use this</h2><p data-say="use">${inline(g.u)}</p>` : ''}
  ${l.lab ? `<section class="labw"><h2>Try it: ${LABS[l.lab].title.toLowerCase()}</h2><p>${LABS[l.lab].about}</p><div class="lab" id="labHere"></div></section>` : ''}
  ${(M => M.length ? `<section class="labw"><h2>Now you: write the prompt</h2><p>A prompt is a briefing. The page checks whether everything is in it.</p><ul class="mgrid">${M.map(x => `<li><a href="#prompt-${x.id}" class="${S.me.missions?.[x.id] ? 'done' : ''}"><b>${esc(x.n)}</b><small>${esc(x.task)}</small></a></li>`).join('')}</ul></section>` : l.track === 'prompt' ? '<p class="labbar as"><a href="#prompt">Try your own prompts in the prompt lab</a></p>' : '')(MISSIONS.filter(x => x.lesson === l.id))}
  <h2>Notebook page</h2>${paper(l)}
  <h2>Quick check</h2><div id="quick" class="box"></div>
  ${bare ? '' : `<details class="ask"><summary>Think deeper: ${esc(l.ask.q)}</summary><p>${esc(l.ask.a)}</p><button class="plain" data-do="askListen">Listen</button></details>`}
  <h2>Still not clear?</h2><div class="row"><button class="ghost" data-more="simple">Explain it more simply</button><button class="ghost" data-more="example">Another example</button><button class="ghost" data-more="deep">Go deeper</button></div><div id="more" aria-live="polite"></div>
  ${P.length ? `<h2>Practise it</h2><ul class="plainlist">${P.map(c => `<li><a href="#code-${c.id}">${esc(c.title)}</a><small>${LV[c.lvl]}${S.ch[c.id]?.done ? ', solved' : ''}</small></li>`).join('')}</ul>` : ''}
  ${more4(l)}
  <nav class="pn" aria-label="Next and previous lesson">${pv ? `<a href="#lesson-${pv.id}"><small>Before</small>${esc(pv.title)}</a>` : '<span></span>'}${nx ? `<a href="#lesson-${nx.id}"><small>Next</small>${esc(nx.title)}</a>` : ''}</nav></article></div>`;
  S.read[id] = now(); if (UI.topic !== id && sideOn === 'teacher' && !UI.chat.length) { UI.topic = id; drawSide(); } save(); runTest($('#quick'), {items:l.qs, small:true, title:l.title}); if (l.lab) LABS[l.lab].mount($('#labHere'));
  $('.toc [aria-current]')?.scrollIntoView({block:'center'}); $('#mine').oninput = e => { S.my[id] = {x:e.target.value.slice(0, 600), t:now()}; save(); }; scrollTo(0, 0);
}
function listen(l) {
  const g = l.g || {}, ci = l.blocks.findIndex(b => b.t === 'code'), say = (id, text) => ({id, text:speakable(text)});
  const k = l.id.length + l.title.length, v = (...x) => x[k % x.length];
  Voice.say([say('intro', `${v(`Hey, it's ${teacher()}!`, `Hi! ${teacher()} here.`, 'Okay, are you ready?')} Today it's ${l.title}. ${g.i || ''}`), say('big', `${v("So here's the one thing to remember.", "And here's the heart of it!", "So what's the idea?")} ${l.big}`), g.d && say('fig', 'Now look at the picture with me. ' + g.d), ...(g.s || []).map((x, i) => say('s' + i, (i ? '' : v("Let's walk through it together. ", "Let's take it slowly, one step at a time. ")) + x)),
    !l.blocks.some(b => b.t === 'p' || b.t === 'h') && say('ask', `${l.ask.q} ${l.ask.a}`), ...l.blocks.flatMap((b, i) => b.t === 'code' ? [i === ci && g.c ? null : say('b' + i, "There's some code on the page here. Have a quick look!"), ...(i === ci && g.c ? g.c.map((x, k) => say('c' + k, (k ? '' : "Okay, now the code! Don't worry about every symbol. ") + x)) : [])] : [say('b' + i, ({like:"Here's another way to see it. ", trap:'Careful now! This one catches a lot of people. '}[b.t] || '') + b.x)]),
    g.u && say('use', 'So where will you really use this? ' + g.u), g.m && say('note', `And here's a trick to remember it. ${g.m.trick} ${v('Try this one by hand!', 'Now one by hand.', 'Take a pencil for this one.')} ${g.m.hand} ${g.m.rule}`), say('end', 'Nice work! Now try the quick check, and see what stuck.')].filter(Boolean), l.title, follow);
}
function follow(id) { $$('.now').forEach(e => e.classList.remove('now')); const e = id && $(`[data-say="${CSS.escape(id)}"]`); if (e) { e.classList.add('now'); e.scrollIntoView({block:'center', behavior:calm() ? 'auto' : 'smooth'}); } }
const MORE = {simple:'I still find this hard. Explain it from zero, really simply, with one everyday picture and tiny numbers.', example:() => 'Give me one more simple example, with small numbers worked out.', deep:'I get the basics. Take me one level deeper: how it works inside, one odd case, and one trade-off. You may use up to 200 words.'};
const more = (l, k) => { const q = typeof MORE[k] === 'function' ? MORE[k]() : MORE[k]; return stream($('#more'), [{role:'system', content:persona(l, q)}, {role:'user', content:q}], {instead:() => say(l, {simple:'example', example:'example2', deep:'deep'}[k])}); };

/* ---------- your own pages ---------- */
function note(id) {
  if (!Own.page(id)) study();
}

/* ---------- Practice ---------- */
const LV = ['', 'Easy', 'Medium', 'Hard'], CATS = [['all', 'All'], ['python', 'Python'], ['algo', 'Puzzles'], ['sql', 'SQL'], ['data', 'Data'], ['ml', 'Models from scratch'], ['bug', 'Find the bug']];
function practice() {
  const f = UI.d.pf || 'all', v = UI.d.pl || 'all', hide = !!UI.d.ph, g = CH.filter(c => (f === 'all' || c.cat === f) && (v === 'all' || c.lvl === +v) && !(hide && S.ch[c.id]?.done)), done = CH.filter(c => S.ch[c.id]?.done).length;
  app.innerHTML = `<div class="wrap"><header class="phead"><h1><span class="line">Practise</span> by hand</h1><p>${CH.length} problems. Your code runs on this page and is checked at once, also without the internet. Try alone first, then open the hints one by one. Under each solution every line is explained in simple words, and you can watch it run. ${done ? `${done} solved so far.` : ''}</p></header>
  <div class="pbar">${CATS.slice(1).map(([k, n]) => { const c = CH.filter(x => x.cat === k), d = c.filter(x => S.ch[x.id]?.done).length; return `<button data-cat="${k}" aria-pressed="${f === k}"><b>${n}</b><span class="kbar"><i class="solid" style="flex:${d || .001}"></i><i style="flex:${c.length - d || .001}"></i></span><small>${d} of ${c.length}</small></button>`; }).join('')}</div>
  <a class="labbar" href="#prompt"><b>Prompt lab</b><span>A prompt is a briefing. Write one, and see what is still missing. ${MISSIONS.length} missions${(n => n ? `, ${n} solved` : '')(Object.keys(S.me.missions || {}).length)}.</span></a>
  ${Workshop.bar()}
  <section class="endless"><h2>Endless practice</h2><p class="sub">Short questions with new numbers every time. They never run out.</p><div class="modes">${Object.entries(ENDLESS).map(([k, e]) => `<a href="#endless-${k}"><b>${e.name}</b><span>${e.line}${S.best['e-' + k] ? `. Best: ${S.best['e-' + k]} in a row` : ''}</span></a>`).join('')}</div></section>
  <h2>All problems</h2>
  <div class="row filters">${seg('pf', CATS, f)}${seg('pl', [['all', 'Any level'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']], v)}<label class="tog"><input type="checkbox" id="phide" ${hide ? 'checked' : ''}><span>Hide solved</span></label></div>
  <ul class="probs">${g.map(c => `<li><a href="#code-${c.id}"><span class="mk ${S.ch[c.id]?.done ? 'solid' : S.ch[c.id]?.tries ? 'seen' : ''}">${S.ch[c.id]?.done ? '✓' : ''}</span><b>${esc(c.title)}</b><span>${esc(L[c.lesson].title)}</span><small class="lv${c.lvl}">${LV[c.lvl]}</small></a></li>`).join('') || '<li><p>Nothing left here. Change the filters.</p></li>'}</ul>
  <section class="pad"><h2>Scratchpad</h2><p class="sub">Try anything. Python has NumPy, pandas, SciPy and scikit-learn. SQL uses the small shop from the lessons.</p>${seg('pad', [['py', 'Python'], ['sql', 'SQL']], UI.d.pad || 'py')}<textarea class="ed" id="padCode" aria-label="Scratchpad code" rows="8" spellcheck="false" data-draft="pad_${UI.d.pad || 'py'}">${esc(UI.d['pad_' + (UI.d.pad || 'py')] ?? ((UI.d.pad || 'py') === 'py' ? 'import numpy as np\nprint(np.arange(6).reshape(2, 3))' : 'SELECT * FROM orders LIMIT 5;'))}</textarea><div class="row"><button data-do="pad">Run</button></div><div id="padOut" aria-live="polite"></div></section></div>`;
  $('#phide').onchange = e => { UI.d.ph = e.target.checked; saveUI(); practice(); }; editors();
}
const schemaT = () => `<details class="schema"><summary>Tables you can use</summary>${DB_SQL.match(/CREATE TABLE[^;]+/g).map(x => { const m = x.match(/TABLE (\w+)\((.*)\)/); return `<p><b>${m[1]}</b> ${m[2].split(',').map(c => c.trim().split(' ')[0]).join(', ')}</p>`; }).join('')}</details>`;
let hintN = 0;
function code(id) {
  const c = CHBY[id]; if (!c) return practice(); const same = CH.filter(x => x.cat === c.cat), nx = same.slice(same.indexOf(c) + 1).concat(same).find(x => !S.ch[x.id]?.done && x !== c) || same[0], me = S.ch[id] || {}; hintN = 0;
  app.innerHTML = `<div class="wrap"><a class="plain back" href="#practice">All problems</a><div class="solve"><section><p class="mono">${CATS.find(x => x[0] === c.cat)[1]} / ${LV[c.lvl]}${me.done ? ' / solved' : ''}</p><h1 class="h2">${esc(c.title)}</h1><p class="task">${inline(c.task)}</p>${(x => x ? `<div class="inout"><div><small>For example</small><code>${esc(x[0])}</code></div><i class="ar" aria-hidden="true"></i><div><small>gives</small><code>${esc(x[1])}</code></div></div>` : '')(c.tests && (y => y && y.map(t => String(t).replace(/__import__\("(\w+)"\)/g, (m, k) => ({pandas:'pd', numpy:'np'})[k] || k)))(exampleOf(c)))}${c.kind === 'sql' ? schemaT() : ''}
    <details class="plan" ${UI.d['plan_' + id] ? 'open' : ''}><summary>Plan it in plain words first</summary><textarea id="plan" rows="4" data-draft="plan_${id}" aria-label="Your plan" placeholder="First I would... then... finally...">${esc(UI.d['plan_' + id])}</textarea></details>
    <div class="row"><button class="ghost" data-do="hint">Hint 1 of ${c.hints.length}</button><button class="plain" data-do="sol" ${me.tries || me.done ? '' : 'disabled'}>See a solution</button></div><ol id="hints"></ol><p class="sub">Lesson: ${link(c.lesson)}</p></section>
    <section><textarea class="ed" id="ed" rows="17" aria-label="Your code" spellcheck="false" autocapitalize="off" data-draft="code_${id}">${esc(UI.d['code_' + id] ?? c.start)}</textarea><div class="row"><button data-do="check">Check</button><button class="ghost" data-do="runit">Run only</button><button class="ghost" data-do="review">Review my code</button><button class="plain" data-do="resetc">Start over</button></div><div id="cout" aria-live="polite"></div><div id="crev"></div><p class="nextp"><a href="#code-${nx.id}">Next: ${esc(nx.title)}</a></p></section></div><div id="sol"></div></div>`;
  app.ch = c; editors(); scrollTo(0, 0);
}
/* colour the code while you type: a coloured copy sits behind a see-through text box */
function editors() { $$('textarea.ed').forEach(t => { if (t.parentElement.className === 'edw') return; const w = document.createElement('div'), p = document.createElement('pre'), sql = () => t.id === 'padCode' ? (UI.d.pad || 'py') === 'sql' : t.id === 'ed' ? app.ch.kind === 'sql' : t.dataset.sql === '1'; w.className = 'edw'; p.setAttribute('aria-hidden', 'true'); t.replaceWith(w); w.append(p, t); const f = () => { p.innerHTML = hl(t.value, sql()) + '\n'; p.scrollTop = t.scrollTop; p.scrollLeft = t.scrollLeft; }; t.addEventListener('input', f); t.addEventListener('scroll', f); f(); }); }
async function runInto(el, src, sql, o = {}) {
  const say = m => el.innerHTML = `<p class="sub small">${esc(m)}</p>`;
  if (sql === 'js' || sql === 'r') { const r = sql === 'js' ? await runJS(src) : await Rlang.run(src, {say}); if (r.load) { el.innerHTML = `<div class="errh"><b>R did not start.</b><ul><li>${window.RF === null || /load/.test(r.load) ? 'The folder “rlang” must lie beside the page. The small phone file does not have it.' : 'Close other tabs to free memory and press Run again.'}</li><li>You can also paste the code into ${outside('https://webr.r-wasm.org/latest/', 'R in the browser')} or into RStudio.</li></ul><p class="small sub">Message: ${esc(r.load)}</p></div>`; return r; } el.innerHTML = (r.out || !r.err ? `<pre class="out">${esc(r.out || (r.img?.length ? 'A picture:' : 'It ran and printed nothing.'))}</pre>` : '') + (r.err ? `<pre class="out bad">${esc(r.err)}</pre>` : ''); for (const i of r.img || []) { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.className = 'rplot'; c.getContext('2d').drawImage(i, 0, 0); el.append(c); } return r; }
  if (sql) { try { const r = await runSQL(src); el.innerHTML = r.length ? r.map(sqlTable).join('') : sqlTable(null); } catch (e) { el.innerHTML = `<pre class="out bad">${esc(e.message)}</pre>${errHTML(e.message)}`; } return; }
  say('Starting Python.'); const r = await Py.run(src, {say, ...o}); if (r.load) { console.warn('Python did not load:', r.load); el.innerHTML = await pyHelp(r.load); const p = $('[data-pyagain]', el); if (p) p.onclick = () => runInto(el, src, sql, o); const c = $('[data-pycopy]', el); if (c) c.onclick = () => navigator.clipboard.writeText(src).then(() => toast('Copied.'), () => toast('Copying is blocked here. Select the code and copy it.')); return r; }
  el.innerHTML = (r.out || !r.err ? `<pre class="out">${esc(r.out || 'It ran and printed nothing.')}</pre>` : '') + (r.err ? `<pre class="out bad">${esc(tidyErr(r.err))}</pre>${errHTML(r.err)}` : ''); return r;
}
const sqlSame = (a, b, sorted) => { const n = v => typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v, rows = r => { const x = (r?.values || []).map(y => JSON.stringify(y.map(n))); return JSON.stringify(sorted ? x.sort() : x); }; return rows(a) === rows(b); };
async function check() {
  const c = app.ch, el = $('#cout'), src = $('#ed').value; let ok, html = ''; const m = S.ch[c.id] = {...(S.ch[c.id] || {}), t:now()}; m.tries = (m.tries || 0) + 1;
  if (c.kind === 'py') { const r = await runInto(el, src, false, {setup:c.setup, tests:c.tests}); if (r.load || !el.isConnected) return; ok = !r.err && r.res.every(x => x.ok); html = `<ul class="checks">${r.res.map(x => `<li class="${x.ok ? 'y' : 'n'}">${inline(x.n)}${x.m ? ` <span class="small sub">${esc(x.m)}</span>` : ''}</li>`).join('')}</ul>`; }
  else try {
    const a = last(await runSQL(src)), b = last(await runSQL(c.sol)), ordered = /ORDER BY[^)]*$/i.test(c.sol), cols = !!a && a.columns.length === b.columns.length, count = !!a && a.values.length === b.values.length, same = !!a && sqlSame(a, b, !ordered), order = !same && !!a && sqlSame(a, b, true);
    ok = same; html = sqlTable(a) + `<ul class="checks">${[[cols, `${b.columns.length} column${b.columns.length > 1 ? 's' : ''}: ${b.columns.join(', ')}`], [count, `${b.values.length} row${b.values.length > 1 ? 's' : ''}`], [same, order ? 'right values, but in a different order' : 'the values match']].map(x => `<li class="${x[0] ? 'y' : 'n'}">${esc(x[1])}</li>`).join('')}</ul>`; el.innerHTML = '';
  } catch (e) { ok = false; html = `<pre class="out bad">${esc(e.message)}</pre>${errHTML(e.message)}`; el.innerHTML = ''; }
  if (!el.isConnected) return; if (ok) m.done = m.done || now(); tick(); save();
  el.insertAdjacentHTML('beforeend', html + `<p class="verdict v${+ok}">${ok ? 'Solved. Now say out loud why it works. Then compare with the simple explanation.' : 'Not yet. Read the first cross and try again. If you are stuck, open the solution. It explains every line.'}</p>`); $('[data-do=sol]').disabled = false;
}

/* ---------- routes ---------- */
function go(name, fn) { cleanup?.(); cleanup = null; ctl?.abort(); if (Mic.on) Mic.stop(); if (!Talk.on) Voice.stop(); app.onclick = null; $$('#nav a').forEach(a => a.getAttribute('href') === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); document.body.dataset.page = name; fn(); }
function render(soft) {
  const h = (() => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } })() || 'study', [k, ...r] = h.split('-'), id = r.join('-'); if (soft === true && (!['study', 'practice', 'test'].includes(h) || $('#tq') || /TEXTAREA|INPUT/.test(document.activeElement?.tagName))) return;
  if (soft !== true && route !== h) scrollTo(0, 0); route = h;
  const R = {study:['study', () => TR[id] ? track(id) : study()], lesson:['study', () => L[id] ? lesson(id) : study()], note:['study', () => note(id)], practice:['practice', practice], code:['practice', () => code(id)], endless:['practice', () => { endlessRun = 0; endless(id); }], test:['test', testPage], me:['me', mePage], revise:['me', revise], path:['me', () => pathPage(id)], book:['study', () => book(id)], prompt:['practice', () => promptLab(id)], shop:['practice', () => Workshop.page(id)], together:['me', () => Together.page(id)]}[k] || ['study', study]; try { go(...R); } catch (e) { stumble(e, h); }
}
window.render = render; addEventListener('hashchange', render);

/* ---------- events ---------- */
document.addEventListener('input', e => { const k = e.target.dataset?.draft; if (k) { UI.d[k] = e.target.value; clearTimeout(saveUI.t); saveUI.t = setTimeout(saveUI, 300); } if (e.target.id === 'pRate' || e.target.id === 'vrate') { Voice.rate(+e.target.value); const o = e.target.parentElement.querySelector('output'); if (o) o.textContent = e.target.value + 'x'; } });
document.addEventListener('change', e => { const t = e.target; if (t.id === 'vmic') { S.set.mic = t.value; Ear.drop(); save(); } if (t.id === 'vsel') { S.set.voice[S.set.accent + S.set.who] = t.value; save(); } if (t.dataset?.tog) { S.set[t.dataset.tog] = t.checked; save(); } if (t.id === 'vworld') { S.set.world = t.value; save(); } if (t.id === 'omodel') { S.set.model = t.value; save(); } if (t.id === 'imp' && t.files[0]) t.files[0].text().then(x => { const d = JSON.parse(x); if (!isObj(d?.progress)) throw Error('not a file of this page'); merge(d.progress); (Array.isArray(d.notes) ? d.notes : []).filter(o => isObj(o) && o.id).forEach(o => NOTES.some(n => n.id === o.id) || addNote(o)); save(); toast('Your progress is loaded.'); render(); drawSide(); }).catch(() => toast('That file could not be read. Pick one saved from this page.')); });
document.addEventListener('keydown', e => {
  const t = e.target; if (t.classList?.contains('ed') && e.key === 'Tab' && !e.shiftKey && !t.esc) { e.preventDefault(); t.setRangeText('    ', t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input', {bubbles:true})); }
  if (t.classList?.contains('ed') && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); (t.id === 'ed' ? $('[data-do=check]') : t.id === 'padCode' ? $('[data-do=pad]') : $('[data-run]', t.closest('.codebox')))?.click(); }
  if (t.classList?.contains('ed')) t.esc = e.key === 'Escape'; else if (e.key === 'Escape' && sideOn && !$('#room').open) closeSide();
});
document.addEventListener('click', async e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset, cur = L[route.replace('lesson-', '')];
  if (b.tagName === 'A' && b.getAttribute('href')?.startsWith('#') && b.getAttribute('href') === (location.hash || '#study')) { e.preventDefault(); render(); return scrollTo(0, 0); }
  if ('side' in d) return openSide(d.side); if (b.closest('.gbox,.hands,#bub,#skyd')) return;
  const sg = b.closest('[data-seg]'); if (sg && d.v) { const n = sg.dataset.seg; if (['pf', 'pl', 'pad'].includes(n)) { UI.d[n] = d.v; saveUI(); const y = scrollY; practice(); scrollTo(0, y); } else if (['lv', 'tn'].includes(n)) { UI.d[n] = d.v; saveUI(); $$('button', sg).forEach(x => x.setAttribute('aria-pressed', x === b)); } else changed(n, d.v); $(`[data-seg="${n}"] [data-v="${d.v}"]`)?.focus({preventScroll:true}); return; }
  if (d.cat) { UI.d.pf = UI.d.pf === d.cat ? 'all' : d.cat; saveUI(); const y = scrollY; practice(); return scrollTo(0, y); }
  if (d.snd) return Noise.press(d.snd); if (d.rest) return Rest.act(d.rest);
  if (d.t) { ({quiet:() => Quiet.toggle(), rest:() => Rest.open(true), toggle:() => { Timer.toggle(); if ('hero' in d) toast(Timer.running ? 'The timer is running. Pick a lesson.' : 'The timer is paused.'); }, reset:() => Timer.reset(), skip:() => { Timer.set(Timer.s.ph === 'focus' ? 'brk' : 'focus', true); if (Timer.s.ph !== 'focus') { closeSide(); Rest.open(); } else drawSide(); }, room:() => Break.open()})[d.t](); return; }
  if ('gl' in d) return Break.level(+d.gl); if ('gk' in d) { UI.gk = d.gk; saveUI(); return Break.show(); }
  if ('g' in d) return d.g === 'back' ? (Break.close(), Timer.s.ph !== 'focus' && Timer.set('focus', S.set.auto), drawSide()) : Break.show(d.g);
  if (d.test) return startTest(d.test); if (d.teach) { UI.topic = d.teach; UI.chat = []; saveUI(); sideOn = ''; openSide('teacher'); return; }
  if (d.more) return more(cur, d.more); if (d.mic) return micToggle(b); if (d.c) return app.card?.(d.c); if (d.ask) return sendTeacher(d.ask); if (d.replay) return Voice.say(paras(mdSpeak(UI.chat[d.replay].content)), teacher() + ' is speaking');
  const box = b.closest('.codebox'); if (box && !d.do) {
    const bl = cur.blocks[box.dataset.code], ta = $('textarea', box), src = ta ? ta.value : bl.x, sql = runKind(bl.lang);
    if ('run' in d) { b.disabled = true; await runInto($('.res', box), src, sql); b.disabled = false; }
    else if ('edit' in d) { if (ta) { $('.edw', box).replaceWith(Object.assign(document.createElement('pre'), {innerHTML:`<code>${hl(bl.x, sql)}</code>`})); b.textContent = 'Edit'; } else { const n = Object.assign(document.createElement('textarea'), {className:'ed', value:src, rows:src.split('\n').length + 1, spellcheck:false}); n.dataset.sql = +(sql === true); n.setAttribute('aria-label', 'Edit the code'); $('pre', box).replaceWith(n); editors(); n.focus(); b.textContent = 'Undo my edits'; } }
    else if ('copy' in d) navigator.clipboard.writeText(src).then(() => toast('Copied.'), () => toast('Copying is blocked here. Select the code and copy it.')); return;
  }
  const A = {
    mictest:() => micTest(b), keepall:() => keepAll(b), pause:() => Voice.state === 'paused' ? Voice.resume() : Voice.pause(), stop:() => Voice.stop(), listen:() => listen(cur), askListen:() => Voice.say([{text:speakable(cur.ask.a)}], 'The answer'),
    preview:() => Voice.say([{text:`Hey, I'm ${teacher()}! Imagine you have ten photos of cats, and you want a computer to spot number eleven. Sounds hard, right? It isn't! You just show it the ten, and it starts to notice the ears. That's machine learning. Shall we begin?`}], 'Voice sample'), quit:() => location.hash === '#test' ? render() : location.hash = 'test',
    pad:() => runInto($('#padOut'), $('#padCode').value, (UI.d.pad || 'py') === 'sql'), check:async () => { b.disabled = true; try { await check(); } finally { b.disabled = false; } }, runit:() => runInto($('#cout'), $('#ed').value, app.ch.kind === 'sql'),
    hint:() => { const h = app.ch.hints; if (hintN < h.length) $('#hints').insertAdjacentHTML('beforeend', `<li>${inline(h[hintN++])}</li>`); b.textContent = hintN < h.length ? `Hint ${hintN + 1} of ${h.length}` : 'No more hints'; b.disabled = hintN >= h.length; if (b.disabled) $('[data-do=sol]').disabled = false; },
    sol:() => { $('#sol').innerHTML = explainHTML(app.ch); $('#sol').scrollIntoView({block:'start', behavior:calm() ? 'auto' : 'smooth'}); b.textContent = 'The solution is below'; },
    watch:() => watch(app.ch, $('#watch')), exlisten:() => explainListen(app.ch), copysol:() => navigator.clipboard.writeText(app.ch.sol).then(() => toast('Copied.'), () => toast('Copying is blocked here. Select the code and copy it.')),
    resetc:() => { const t = $('#ed'); t.value = app.ch.start; t.dispatchEvent(new Event('input', {bubbles:true})); delete UI.d['code_' + app.ch.id]; saveUI(); }, review:() => stream($('#crev'), `Review this ${app.ch.kind === 'sql' ? 'SQL' : 'Python'} from a student. ${STYLE} Do not give the full solution. Say what works, the most important problem with a pointer to the line, one style point, and the time complexity if it matters. Compare it with their plan. Under 150 words.\nTask: ${app.ch.task}\n<plan>${$('#plan').value}</plan>\n<code>\n${$('#ed').value}\n</code>`),
    exam:startExam, build:buildTest, testtrack:() => begin(pickQ(TR[d.id].lessons, 15), TR[d.id].name), cards, fresh:() => fresh($('#tl').value), teachback:() => teachback($('#tl').value), mark:markIt, skipmark:() => { $('#marked').innerHTML = paper(marker); },
    newchat:() => { ctl?.abort(); Voice.stop(); UI.chat = []; saveUI(); drawLog(); }, delnote:() => { if (d.ok) { dropNote(app.note.id); location.hash = 'study'; } else { d.ok = 1; b.textContent = 'Press again to delete for good'; } },
    nlisten:() => Voice.say([{id:'n0', text:app.note.title + '. ' + speakable(app.note.big)}, ...app.note.explain.map((p, i) => ({id:'n' + (i + 1), text:speakable(p)}))], app.note.title, follow),
    ollama:async () => { const n = await findOllama(); drawSide(); toast(n ? 'Found Ollama. Your teacher is ready.' : 'Ollama was not found yet.'); },
    export:() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({app:'study-desk', progress:S, notes:NOTES})], {type:'application/json'})); a.download = `study-desk-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); }, import:() => $('#imp').click(),
    wipe:() => { if (!d.ok) { d.ok = 1; b.textContent = 'Press again to erase everything'; return; } const set = S.set; for (const k of ['read', 'q', 'hist', 'srs', 'ch', 'teach', 'card', 'days', 'time', 'my', 'best', 'gift', 'sky']) S[k] = {}; S.exam = []; S.set = set; UI.d = {}; UI.chat = []; saveUI(); save(); toast('A fresh start.'); render(); drawSide(); }
  }[d.do]; A?.();
});
$('#rest').addEventListener('close', () => $('#rest').open || Rest.gone());
document.addEventListener('input', e => { if (e.target.id === 'vol') Noise.volume(+e.target.value); });
$('#room').addEventListener('close', () => { Break.quit(); Break.on = false; });

/* ---------- start ---------- */
document.documentElement.classList.toggle('light', S.set.theme === 'light');
window.HOST?.hot?.snapshot?.(() => ({ui:UI})); const boot = d => { if (d?.ui) Object.assign(UI, d.ui); render(); }; window.HOST?.hot?.ready ? window.HOST.hot.ready(boot) : boot(window.HOST?.hot?.data);
try { speechSynthesis.onvoiceschanged = () => sideOn === 'settings' && drawSide(); } catch {}
connect(() => { if (sideOn === 'settings') drawSide(); if (sideOn === 'teacher') drawLog(); }); setInterval(() => Timer.tick(), 1000); Timer.tick();
window.DESK = 1; /* the last line: only now everything has started */
