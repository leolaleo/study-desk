/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Test page: question rounds, the timed exam, flashcards and teaching it back. */
'use strict';
const DUE = () => LESSONS.filter(l => ['fading', 'shaky'].includes(status(l.id)));
const pickQ = (ls, n) => { const by = shuffle(ls).map(l => shuffle([...l.qs, ...(l.cases || [])])), out = []; for (let k = 0; out.length < n && k < 3; k++) for (const q of by) if (q[k] && out.length < n) out.push(q[k]); return shuffle(out); };
const freshCases = () => { const c = shuffle(CASES), g = q => { const s = S.q[q.id]; return !s ? 0 : s.ok ? 2 : 1; }; return c.sort((a, b) => g(a) - g(b)).slice(0, 10); };
const MODES = {
  cases:['Real-life cases', freshCases],
  mix:['Ten mixed questions', () => { const seen = LESSONS.filter(l => status(l.id) !== 'new'); return pickQ(seen.length > 4 ? seen : LESSONS.filter(l => l.level === 0), 10); }],
  level:['Find your level', () => TRACKS.flatMap(t => [0, 1, 2].map(k => shuffle(shuffle(TR[t.id].lessons.filter(l => l.level === k))[0].qs)[0]))],
  due:['Review', () => pickQ(DUE(), 15)],
  miss:['Your past mistakes', () => [...shuffle(blind()), ...shuffle(gaps().filter(q => !S.q[q.id].sure))].slice(0, 15)]
};
function testPage() {
  const d = DUE().length, m = gaps().length, tk = UI.d.tk || 'python', lv = UI.d.lv || 'all', n = UI.d.tn || '10', count = s => LESSONS.filter(l => s.includes(status(l.id)));
  app.innerHTML = `<div class="wrap"><header class="phead"><h1><span class="line">Test</span> what stuck</h1><p>After each answer, say if you were sure. Sure and wrong is a blind spot. Right by guessing is luck. Both change what you should study next.</p></header>
  <div class="modes"><button data-test="cases" class="wide"><b>Real-life cases</b><span>${CASES.length} small stories: what would you do? ${(n => n ? `${n} right so far` : 'Every answer is explained simply')(CASES.filter(q => S.q[q.id]?.ok).length)}</span></button><button data-test="mix"><b>Quick ten</b><span>Mixed questions from lessons you have opened</span></button><button data-test="due"><b>Review ${d || ''}</b><span>${d ? `${d} ${d > 1 ? 'lessons are' : 'lesson is'} fading or shaky` : 'Nothing is fading today'}</span></button><button data-test="words"><b>Words and meanings</b><span>${WORDN} words from the lessons, asked in two ways</span></button><button data-test="miss"><b>Past mistakes ${m || ''}</b><span>${m ? 'Get these right this time' : 'None yet'}</span></button><button data-test="level"><b>Find your level</b><span>${TRACKS.length * 3} questions, three from each subject</span></button><button data-do="exam"><b>Timed exam</b><span>30 questions in 30 minutes, answers at the end</span></button><button data-do="cards"><b>Flashcards</b><span>One harder question per lesson. Missed ones come back sooner</span></button><a href="#together-proofs"><b>Subject tests</b><span>${TRACKS.length} tests, each with a proof you can keep${(n => n ? `. ${n} passed` : '')(Object.keys(S.me.subj || {}).length)}</span></a><a href="#together-friends"><b>Ten for two</b><span>Answer ten questions, then send them to a friend. The desk makes the code for you</span></a></div>
  <div class="split"><section class="box"><h2>Build a test</h2>
    <label for="tk">Subject</label><select id="tk" data-draft="tk">${opt([['all', 'Everything'], ...TRACKS.map(t => [t.id, t.name])], tk)}</select>
    <div class="set"><span>Level</span>${seg('lv', [['all', 'All'], ...LEVELS.map((x, i) => [i, x])], lv)}</div><div class="set"><span>Questions</span>${seg('tn', [['10', '10'], ['20', '20'], ['40', '40']], n)}</div><button data-do="build">Start this test</button>
    <h3>One lesson, tested deeper</h3><label for="tl">Lesson</label><select id="tl" data-draft="tl">${lessonOpts(UI.d.tl || nextLesson().id)}</select><div class="row"><button data-do="teachback">Teach it back</button><button class="ghost" data-do="fresh">Write new questions</button></div><p class="sub small">Teaching it back is the hardest test. You explain it in your own words, by voice or typing, and see what you left out.</p></section>
  <section><h2>What you know</h2><div class="know">${TRACKS.map(t => { const c = {solid:0, fading:0, shaky:0, seen:0, new:0}, ls = TR[t.id].lessons; ls.forEach(l => c[status(l.id)]++); return `<a href="#study-${t.id}"><b>${t.name}</b><span class="kbar" role="img" aria-label="${c.solid} understood, ${c.fading} to review, ${c.shaky} need work, of ${ls.length}">${['solid', 'fading', 'shaky', 'seen'].map(k => c[k] ? `<i class="${k}" style="flex:${c[k]}"></i>` : '').join('')}<i style="flex:${c.new || .001}"></i></span><small>${c.solid + c.fading}/${ls.length}</small></a>`; }).join('')}</div>
    <div class="key">${['solid', 'fading', 'shaky', 'seen'].map(k => `<span><i class="${k}"></i>${STAT[k][1]}</span>`).join('')}</div>
    ${count(['shaky']).length ? `<h3>Needs work</h3><ul class="plainlist">${count(['shaky']).slice(0, 6).map(l => `<li>${link(l.id)}<small>${TR[l.track].name}</small></li>`).join('')}</ul>` : ''}
    ${blind().length ? `<h3>Blind spots</h3><p class="sub small">You were sure, and it was wrong. These matter most.</p><ul class="plainlist">${blind().slice(0, 6).map(q => `<li><a href="#lesson-${q.lid}">${esc(q.q)}</a></li>`).join('')}</ul>` : ''}
    ${S.exam.length ? `<h3>Your exams</h3><ul class="plainlist">${S.exam.slice(-4).reverse().map(x => `<li><span>${new Date(x.t).toLocaleDateString('en', {day:'numeric', month:'short'})}</span><b>${x.r} of ${x.n}</b></li>`).join('')}</ul>` : ''}</section></div></div>`;
  $('#tk').onchange = () => {};
}
const testShell = (title, inner = '') => { app.innerHTML = `<div class="wrap narrow"><button class="plain back" data-do="quit">Leave</button><h1 class="h2">${esc(title)}</h1><div id="tq">${inner}</div></div>`; scrollTo(0, 0); return $('#tq'); };
function startTest(k) { const [title, f] = MODES[k], items = f(); if (!items.length) return toast(k === 'due' ? 'Nothing needs review yet.' : 'No mistakes to repeat. Take a test first.'); begin(items, title); }
const begin = (items, title, o = {}) => go('test', () => runTest(testShell(title), {items, title, ...o}));
function buildTest() { const t = UI.d.tk || 'python', lv = UI.d.lv ?? 'all', ls = LESSONS.filter(l => (t === 'all' || l.track === t) && (lv === 'all' || l.level === +lv)); begin(pickQ(ls, +(UI.d.tn || 10)), (t === 'all' ? 'Everything' : TR[t].name) + (lv === 'all' ? '' : ', ' + LEVELS[lv])); }
const startExam = () => { const seen = LESSONS.filter(l => status(l.id) !== 'new'); begin(pickQ(seen.length > 29 ? seen : LESSONS, 30), 'Timed exam', {exam:1800}); };

/* some questions only make sense together with their lesson. Then its title stands above them. */
const LEAN = /\b(it|its|they|them|this|these|here|above|below|both|each one|the (two|three|four|five|six|seven|first|second|third|last|rule|trick|idea|example|picture|program|code|table|model|step|steps|test|price|gain|danger|advantage|weakness|result|answer))\b/i;
/* the question runner, used in lessons and tests. exam = seconds, with no feedback until the end */
function runTest(el, {items, small, title, exam, end:after}) {
  let i = 0, end = 0, tick0; const res = []; if (exam) { end = now() + exam * 1000; tick0 = setInterval(() => { if (!el.isConnected) return clearInterval(tick0); const s = Math.max(0, (end - now()) / 1000 | 0), c = $('.left', el); if (c) c.textContent = Timer.fmt(s); if (!s) { clearInterval(tick0); finish(); } }, 500); }
  const show = () => {
    if (i >= items.length) return finish(); const q = items[i], opts = shuffle(q.opts); let pick = null, sent = false; el.lid = q.lid;
    el.innerHTML = `${small ? '' : `<div class="bar"><i style="width:${i / items.length * 100}%"></i></div>`}<p class="mono qn">Question ${i + 1} of ${items.length}${!small && q.lid && L[q.lid] ? ' / ' + esc(TR[L[q.lid].track].name) + (LEAN.test(q.q) ? ' / ' + esc(L[q.lid].title) : '') : ''}${exam ? ' / <b class="left"></b>' : ''}</p><h3 class="q">${inline(q.q)}</h3><div class="opts">${opts.map((o, k) => `<button type="button" data-k="${k}" aria-pressed="false">${inline(o)}</button>`).join('')}</div><div class="row foot"><button data-sure="1" disabled>I am sure</button><button class="ghost" data-sure="0" disabled>I am guessing</button><button class="plain" data-read>Read it aloud</button></div><div class="fb" aria-live="polite"></div>`;
    el.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k && !sent) { pick = +b.dataset.k; $$('.opts button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('[data-sure]', el).forEach(x => x.disabled = false); }
      else if ('read' in b.dataset) Voice.say([{text:speakable(q.q)}, ...opts.map((o, k) => ({text:`Option ${k + 1}. ${speakable(o)}`}))], 'Reading the question');
      else if (b.dataset.sure && pick !== null && !sent) {
        sent = true; const ok = opts[pick] === q.right, sure = b.dataset.sure === '1'; res.push({q, ok, sure, said:opts[pick]}); answer(q, ok, sure); if (exam) { i++; return show(); }
        $$('.opts button', el).forEach((x, k) => { x.disabled = true; if (opts[k] === q.right) x.classList.add('good'); else if (k === pick) x.classList.add('bad'); });
        $('.foot', el).hidden = true; $('.fb', el).innerHTML = `<p class="verdict v${+ok}">${ok ? (sure ? 'Right, and you knew it.' : 'Right, but it was a guess. Read why.') : (sure ? 'A blind spot. You were sure, so this one matters.' : 'Not this time.')}</p><p>${inline(q.why)}</p>${whyMore(q)}<div class="row"><button data-next>${i + 1 < items.length ? 'Next question' : 'See how you did'}</button><button class="plain" data-hear>Hear why</button></div>`; $('[data-next]', el).focus({preventScroll:true});
      }
      else if ('next' in b.dataset) { Voice.stop(); i++; show(); }
      else if ('hear' in b.dataset) Voice.say([{text:`The answer is ${speakable(q.right)}. ${speakable(q.why)} ${speakable(q.more || L[q.lid]?.big || '')}`}], 'Explaining the answer');
    };
  };
  const finish = () => {
    clearInterval(tick0); schedule(res.map(r => r.q.lid)); const n = res.filter(r => r.ok).length, g = (o, s) => res.filter(r => r.ok === o && r.sure === s), wrong = res.filter(r => !r.ok), all = exam ? items.length : res.length, li = a => a.length && !small ? `<ul>${a.map(r => `<li>${r.q.lid && L[r.q.lid] ? `<a href="#lesson-${r.q.lid}">${esc(plain(r.q.q))}</a>` : esc(plain(r.q.q))}</li>`).join('')}</ul>` : '';
    if (!small) scrollTo(0, 0);
    if (exam) { S.exam = [...S.exam, {t:now(), r:n, n:all}].slice(-20); save(); }
    el.onclick = e => { if (e.target.closest('[data-again]')) runTest(el, {items, small, title, exam, end:after}); if (e.target.closest('[data-talk]')) { UI.topic = wrong[0]?.q.lid || ''; UI.chat = []; saveUI(); openSide('teacher'); sendTeacher(`I just took a test. I got these wrong: ${wrong.slice(0, 5).map(r => `"${plain(r.q.q)}" (I said "${plain(r.said)}", the answer was "${plain(r.q.right)}")`).join('; ')}. Help me understand the most important one first.`); } };
    el.innerHTML = `<p class="score"><b>${n}</b><span>of ${all} right</span></p>${after ? after(n, all) : ''}<div class="quad"><div class="solid"><b>${g(true, true).length}</b>You know it${li(g(true, true))}</div><div class="seen"><b>${g(true, false).length}</b>Lucky guess${li(g(true, false))}</div><div class="fading"><b>${g(false, false).length}</b>Not learned yet${li(g(false, false))}</div><div class="shaky"><b>${g(false, true).length}</b>Blind spot${li(g(false, true))}</div></div>${exam && wrong.length ? `<h3>What the answers were</h3>${wrong.map(r => `<div class="review"><b>${inline(r.q.q)}</b><p><s>${inline(r.said)}</s> ${inline(r.q.right)}</p><p class="sub">${inline(r.q.why)}</p>${whyMore(r.q)}</div>`).join('')}` : ''}<div class="row">${wrong.length ? `<button data-talk>Talk through my mistakes</button>` : ''}<button class="ghost" data-again>Try again</button>${small ? '' : '<a class="btn ghost" href="#test">Back to tests</a>'}</div>`;
  };
  show();
}
const goodQ = a => (Array.isArray(a) ? a : []).filter(x => x && x.q && x.right && Array.isArray(x.wrong) && x.wrong.length >= 2 && x.why && !x.wrong.map(String).includes(String(x.right))).map((x, i) => ({id:'m' + now() + i, made:1, q:String(x.q), right:String(x.right), opts:[x.right, ...x.wrong.slice(0, 3)].map(String), why:String(x.why)}));
const QF = 'Each item: {"q": question, "right": the one correct answer, "wrong": [three believable wrong answers of similar length], "why": one or two sentences}. Check that exactly one answer is correct.';
async function fresh(id) {
  const l = L[id]; go('test', () => {}); const el = testShell(l.title, '<p class="wait">Writing five new questions for you. This can take up to a minute</p>');
  try { const a = goodQ(await askJSON(`Write 5 new multiple choice questions that test understanding, not memory, of "${l.title}". The student is at the ${LEVELS[l.level]} level of ${TR[l.track].name}. Use small scenarios, outputs to predict or bugs to spot. Do not repeat these: ${l.qs.map(q => q.q).join(' | ')}. ${STYLE} Reply with only a JSON array. ${QF}\n<notes>\n${lessonText(l)}\n</notes>`)); if (!el.isConnected) return; if (!a.length) throw {code:'invalid_json'}; a.forEach(q => q.lid = l.id); runTest(el, {items:a, title:l.title}); }
  catch (e) { if (el.isConnected) el.innerHTML = `<p>${why(e)}</p><p>Here are the built-in questions.</p><div id="fb2"></div>`, runTest($('#fb2'), {items:l.qs, title:l.title}); }
}

/* ---------- teach it back ---------- */
let marker = null;
function micToggle(b) {
  const box = $('#' + b.dataset.mic), msg = $('#micMsg'); if (!Mic.ready()) { msg.textContent = 'Speaking works in Chrome and Edge. You can type here.'; return; }
  if (Mic.on) { Mic.stop(); return; } const base = box.value ? box.value.trimEnd() + ' ' : ''; b.classList.add('on'); b.textContent = 'Stop speaking'; msg.textContent = 'Listening. Take your time.';
  Mic.start({hint:t => msg.textContent = t, text:t => box.value = base + t, done:(t, err) => { b.classList.remove('on'); b.textContent = 'Speak'; msg.textContent = err || 'You can edit the words before marking.'; }});
}
function teachback(id) {
  const l = L[id]; UI.d.tl = id; go('test', () => {}); testShell('Teach it back: ' + l.title, `<p>Explain it to a friend who has never heard of it. What is it, why does it matter, when does it go wrong? Do not look at the notes.</p><textarea id="tb" rows="8" aria-label="Your explanation" placeholder="Start with: the main idea is"></textarea><div class="row"><button class="mic" data-mic="tb">Speak</button><button data-do="mark">Mark my answer</button><button class="plain" data-do="skipmark">Show me the notes</button></div><p class="small sub" id="micMsg"></p><div id="marked" aria-live="polite"></div>`).lid = id;
  marker = l;
}
const ul = (h, a) => Array.isArray(a) && a.length ? `<h3>${h}</h3><ul>${a.map(x => `<li>${esc(typeof x === 'string' ? x : Object.values(x || {}).join('. '))}</li>`).join('')}</ul>` : '';
/* without an AI teacher, count which key words of the notes were used */
function selfMark(l, text) {
  const t = text.toLowerCase(), hit = l.note.map(n => { const w = plain(n).toLowerCase().match(/[a-z]{5,}/g) || []; return {n, ok:!w.length || w.filter(x => t.includes(x.slice(0, 5))).length >= Math.max(1, w.length * .3)}; });
  return `<h3>${hit.filter(h => h.ok).length} of ${hit.length} key points seem to be in your answer</h3><ul class="checks">${hit.map(h => `<li class="${h.ok ? 'y' : 'n'}">${inline(h.n)}</li>`).join('')}</ul><p class="sub small">This counts key words only. Judge the meaning yourself, or connect an AI teacher in Settings for a real mark.</p>`;
}
async function markIt() {
  if (Mic.on) Mic.stop(); const l = marker, text = $('#tb').value.trim(), el = $('#marked'); if (text.split(/\s+/).length < 8) { $('#micMsg').textContent = 'Say a little more first, at least a sentence or two.'; return; }
  if (!sample) { el.innerHTML = selfMark(l, text); tick(); save(); return; } el.innerHTML = '<div class="ai"><p class="wait">Marking your answer</p></div>';
  try {
    const r = await askJSON(`A student is explaining "${l.title}" in their own words. Mark it against the notes. Speech-to-text may have misheard words, so judge meaning. ${STYLE} Reply with only JSON: {"score": 0 to 100, "right": [up to 3 things they got right], "missing": [up to 3 key ideas left out], "wrong": [any mistaken statements, each with the correction], "say": "two or three spoken sentences to the student, starting with what worked", "next": "one follow-up question"}\n<notes>\n${lessonText(l)}\n</notes>\n<student>\n${text}\n</student>`); if (!el.isConnected) return;
    const sc = Math.round(+r.score || 0); S.teach[l.id] = {score:sc, t:now()}; if (sc >= 70) S.srs[l.id] = {iv:Math.max(4, (S.srs[l.id]?.iv || 0) * 1.5), due:now() + 4 * DAY, t:now()}; tick(); save();
    el.innerHTML = `<div class="ai"><p class="score"><b>${sc}</b><span>out of 100</span></p><p>${esc(r.say)}</p>${ul('You covered', r.right)}${ul('You left out', r.missing)}${ul('To correct', r.wrong)}<p><b>Try this next:</b> ${esc(r.next)}</p></div>`; if (S.set.aloud && r.say) Voice.say([{text:speakable(String(r.say))}], teacher() + ' is giving feedback');
  } catch (e) { if (el.isConnected) el.innerHTML = `<p>${why(e)}</p>${selfMark(l, text)}`; }
}

/* ---------- flashcards ---------- */
function cards() {
  go('test', () => {}); const dueC = l => (S.card[l.id]?.due || 0) < now(), t = UI.d.ck || 'all', p = LESSONS.filter(l => t === 'all' || l.track === t); let deck = shuffle(p.filter(l => S.card[l.id] && dueC(l))).concat(p.filter(l => !S.card[l.id])), n = 0;
  const show = () => { const l = deck[0]; testShell('Flashcards', `<div class="row"><select id="ck" aria-label="Subject" class="auto">${opt([['all', 'Everything'], ...TRACKS.map(t => [t.id, t.name])], t)}</select><span class="mono">${deck.length} to go, ${n} done</span></div>${!l ? '<p>No cards are due. Come back tomorrow.</p>' : `<div class="flash"><p class="mono">${esc(l.title)}</p><h2>${esc(l.ask.q)}</h2><div id="cardA" class="row"><button data-c="show">Show the answer</button><button class="ghost" data-c="hear">Read it aloud</button></div></div>`}`).lid = l?.id; $('#ck').onchange = e => { UI.d.ck = e.target.value; saveUI(); cards(); }; };
  app.card = k => { const l = deck[0]; if (k === 'show') $('#cardA').outerHTML = `<p>${esc(l.ask.a)}</p><div class="row"><button data-c="good">I had it</button><button class="ghost" data-c="bad">Show it again soon</button><button class="plain" data-c="heara">Listen</button></div>`; else if (k === 'hear') Voice.say([{text:speakable(l.ask.q)}], 'Flashcard'); else if (k === 'heara') Voice.say([{text:speakable(l.ask.a)}], 'Flashcard answer'); else { const iv = k === 'good' ? Math.min(60, (S.card[l.id]?.iv || 1) * 2.5) : .5; S.card[l.id] = {iv, due:now() + iv * DAY, t:now()}; deck.shift(); if (k === 'bad') deck.splice(4, 0, l); else n++; tick(); save(); Voice.stop(); show(); } }; show();
}
