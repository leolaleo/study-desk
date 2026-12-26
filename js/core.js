/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Core: helpers, the lesson parser, and saved progress. */
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY = 864e5, now = () => Date.now();
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random()*(i+1)|0; [a[i],a[j]] = [a[j],a[i]]; } return a; };
let toastT; const toast = m => { $('#toast').textContent = m; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').textContent = '', 5000); };

/* ---------- lessons ---------- */
/* The text format is described in docs/adding-lessons.md. */
const RAW_L = {}, LESSONS = [], L = {};
for (const raw of RAW) for (const block of raw.split(/^=== /m).slice(1)) RAW_L[block.slice(0, block.indexOf(' | '))] = block;
/* if a file of lessons is missing or damaged, the rest of the desk still works, and a note says so */
const LOST = []; for (const t of TRACKS) t.ids = t.ids.map(ids => ids.filter(id => RAW_L[id] || !LOST.push(id)));
for (const t of TRACKS) t.ids.forEach((ids, level) => ids.forEach(id => {
  const lines = RAW_L[id].split('\n'), [, title, min, kw] = lines[0].split(' | ');
  const o = {id, track:t.id, level, title, min:+min, kw:kw.split(',').map(s => s.trim()), blocks:[], figs:[], note:[], qs:[], lab:LAB_IN[id]};
  for (let i = 1; i < lines.length; i++) {
    const x = lines[i], r = x.slice(2);
    if (x.startsWith('~~~')) { const lang = x.slice(3) || 'py', c = []; while (!lines[++i].startsWith('~~~')) c.push(lines[i]); o.blocks.push({t:'code', lang, x:c.join('\n')}); }
    else if (x.startsWith('^^^')) { const c = []; let k; while (!lines[++i].startsWith('^^^')) { const l = lines[i], t = l.slice(3); if (l[0] === 'P') c.push(k = {p:t}); else if (l[0] === 'A') k.a = t; else k[l[0] === '+' ? 'good' : 'bad'] = t; } o.blocks.push({t:'pr', c, x:c.map(z => `If you write: “${z.p}”, the answer is: “${z.a}”. ${z.good || z.bad}`).join(' ')}); }
    else if (x.startsWith('## ')) o.blocks.push({t:'h', x:x.slice(3)});
    else if (x.startsWith('> ')) o.big = r;
    else if (x.startsWith('& ')) o.figs.push(...r.split(/ \| (?=(?:flow|cycle|vs|tree|stack|grid|bars|plot|cells|hub|venn|nest): )/));
    else if (x.startsWith('% ')) o.blocks.push({t:'like', x:r});
    else if (x.startsWith('! ')) o.blocks.push({t:'trap', x:r});
    else if (x.startsWith('* ')) o.note.push(r);
    else if (x.startsWith('? ')) { const [q, a] = r.split(' || '); o.ask = {q, a}; }
    else if (x.startsWith('@ ')) { const [h, why] = r.split(' || '), [q, ...opts] = h.split(' | '); o.qs.push({id:`${id}.${o.qs.length}`, lid:id, q, right:opts[0], opts, why}); }
    else if (x.trim()) o.blocks.push({t:'p', x});
  }
  LESSONS.push(o); L[id] = o;
}));
/* the guided part: introduction, steps, words, the code explained, simple notes */
for (const raw of window.GUIDE || []) for (const block of raw.split(/^=== /m).slice(1)) {
  const [id, ...ls] = block.trim().split('\n'); if (!L[id.trim()]) continue; const g = L[id.trim()].g = {}; for (const l of ls) if (l.trim()) g[l[0]] = 'swcm'.includes(l[0]) ? l.slice(2).split(/ \| (?=[^»]*(?:«|$))/) : l.slice(2);
  if (!L[id.trim()].note.length) L[id.trim()].note = g.s || (g.m ? [g.m[2]] : []); g.m = g.m && {trick:g.m[0], hand:g.m[1].replace(/^By hand:\s*/, ''), rule:g.m[2]};
  g.w = (g.w || []).map(x => { const i = x.indexOf(' = '); return [x.slice(0, i), x.slice(i + 3)]; });
}
const TR = Object.fromEntries(TRACKS.map(t => [t.id, {...t, lessons:LESSONS.filter(l => l.track === t.id)}]));
const QBY = {}; LESSONS.forEach(l => l.qs.forEach(q => QBY[q.id] = q));
/* small cases from real life (content/questions.js): the test page asks them, and each answer is explained at length */
const CASES = (window.CASES_RAW || '').split(/^=== /m).slice(1).map(b => {
  const [id, ...ls] = b.trim().split('\n'), o = Object.fromEntries(ls.map(l => [l[0], l.slice(2)])), l = L[id]; if (!l) return null; const opts = o.a.split(' | '), q = {id:`${id}.c${(l.cases ||= []).length}`, lid:id, q:o.q, right:opts[0], opts, why:o.y, more:o.m, not:o.n.split(' | ')};
  l.cases.push(q); return QBY[q.id] = q;
}).filter(Boolean);
const inline = s => esc(s).replace(/«(.+?)»/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>');
const plain = s => s.replace(/[«»]|\*\*|==/g, '');
const SAY = [[/R²/g,'R squared'],[/x²/g,'x squared'],[/√/g,'square root of '],[/×/g,' times '],[/→/g,' to '],[/Σ/g,'sum of '],[/≈/g,' about '],[/λ/g,'lambda'],[/ŷ/g,'y hat'],[/·/g,' dot '],[/≠/g,' is not equal to '],[/≤/g,' at most '],[/O\((.+?)\)/g,'O of $1'],[/_/g,' '],[/\be\^\(-z\)/g,'e to the minus z'],[/\^/g,' to the power '],[/ᵀ/g,' transpose']];
const speakable = s => SAY.reduce((t, [a, b]) => t.replace(a, b), plain(s));
const lessonText = l => [l.g?.i, l.big, ...(l.g?.s || []).map(plain), ...l.blocks.filter(b => b.t !== 'code').map(b => plain(b.x)), 'Question to think about: ' + l.ask.q + ' Answer: ' + l.ask.a].join('\n');

/* small highlighter for reading, not a full parser */
const KW = {js:'const|let|var|function|return|for|of|in|if|else|while|class|new|extends|async|await|try|catch|throw|import|export|from|null|undefined|true|false|typeof|this', r:'function|return|for|in|if|else|while|repeat|next|break|TRUE|FALSE|NULL|NA|library', sh:'if|then|fi|for|do|done|while|echo|export|function|case|esac', cpp:'int|double|float|auto|const|for|if|else|while|return|class|struct|public|private|void|bool|true|false|include|using|namespace|new|delete|template|std', java:'int|double|class|public|private|static|void|new|return|for|if|else|while|final|record|var|import|String|true|false|null'};
const hl = (c, sql, lang) => KW[lang] ? c.split(/(\/\/.*|(?:^|(?<=\s))#(?!include|\{).*|`[^`]*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/gm).map((p, i) => i % 2 ? (/^\/\//.test(p) && lang === 'r' || /^#/.test(p) && /^(js|java)$/.test(lang) ? esc(p) : `<span class="${/^(\/\/|#)/.test(p) ? 'c' : 's'}">${esc(p)}</span>`) : esc(p).replace(new RegExp(`\\b(${KW[lang]})\\b`, 'g'), '<span class="k">$1</span>')).join('') : c.split(/("""[\s\S]*?"""|#.*|--.*|f?"(?:[^"\\\n]|\\.)*"|f?'(?:[^'\\\n]|\\.)*')/g).map((p, i) => {
  if (i % 2) { const com = sql ? p.startsWith('--') : p.startsWith('#'); return p.startsWith('#') && sql || p.startsWith('--') && !sql ? esc(p) : `<span class="${com?'c':'s'}">${esc(p)}</span>`; }
  return esc(p).replace(sql ? /\b(SELECT|FROM|WHERE|GROUP BY|HAVING|ORDER BY|LEFT|INNER|JOIN|ON|AS|AND|OR|WITH|OVER|PARTITION BY|IS|NULL|DESC|IN|CASE|WHEN|THEN|ELSE|END)\b/g : /\b(def|return|for|in|if|elif|else|while|import|from|as|class|try|except|with|lambda|yield|raise|assert|not|and|or|is|None|True|False|break|continue|pass)\b/g, '<span class="k">$1</span>');
}).join('');

/* safe mini Markdown for the answers of a language model: everything is escaped first */
function md(t) {
  return String(t).split(/```/).map((part, i) => {
    if (i % 2) return `<pre><code>${esc(part.replace(/^\w*\n/, '').trimEnd())}</code></pre>`;
    const inl = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|\s)\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    let h = '', list = '';
    const end = () => { if (list) { h += `</${list}>`; list = ''; } };
    for (const ln of part.split('\n')) {
      const m = ln.match(/^\s*(?:([-*•])|(\d+)[.)])\s+(.*)/);
      if (m) { const k = m[1] ? 'ul' : 'ol'; if (list !== k) { end(); h += `<${k}>`; list = k; } h += `<li>${inl(m[3])}</li>`; }
      else if (/^#{1,4} /.test(ln)) { end(); h += `<h3>${inl(ln.replace(/^#+ /, ''))}</h3>`; }
      else if (ln.trim()) { end(); h += `<p>${inl(ln)}</p>`; }
    }
    end(); return h;
  }).join('');
}
const mdSpeak = t => speakable(String(t).replace(/```[\s\S]*?(```|$)/g, ' I have put the code on the board. ').replace(/[*`#>]/g, '').replace(/^\s*[-•]\s+/gm, '').replace(/https?:\S+/g, 'the link'));

const LOW = {includes:k => /^(pairs|slide|out$|bees)/.test(k)}; /* games where fewer moves is better */

/* ---------- saved progress: this browser first, then the private database ---------- */
/* Three safety nets: what is read is checked, a copy from the last good day is kept, and if the browser cannot save, the page says so. */
const read1 = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const load = (k, d) => { let v = read1(k); if (v == null || Array.isArray(d) !== Array.isArray(v) || typeof v !== typeof d) { v = read1(k + '.bak'); if (v == null || Array.isArray(d) !== Array.isArray(v) || typeof v !== typeof d) return d; } return v; };
let noSave = 0; const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); if (noSave && k === 'desk.v1') { noSave = 0; window.saveTrouble?.(false); } return true; } catch (e) { if (!noSave++) setTimeout(() => window.saveTrouble?.(true, e), 1500); return false; } };
/* keep only what has the right shape. One broken entry must never stop the whole page. */
const SHAPE = {read:'number', q:isObj, hist:v => Array.isArray(v) && v.every(x => Array.isArray(x) && typeof x[2] === 'number'), srs:v => isObj(v) && Number.isFinite(v.due), ch:isObj, teach:isObj, card:v => isObj(v) && Number.isFinite(v.due), days:'number', time:v => isObj(v) && Object.values(v).every(n => Number.isFinite(n) && n >= 0), my:v => isObj(v) && typeof v.x === 'string', best:'number', gift:isObj, sky:isObj};
const tidy = x => {
  const o = isObj(x) ? x : {};
  for (const k in SHAPE) { if (!isObj(o[k])) o[k] = {}; const f = SHAPE[k]; for (const i in o[k]) if (typeof f === 'string' ? typeof o[k][i] !== f || !Number.isFinite(o[k][i]) : !f(o[k][i])) delete o[k][i]; }
  for (const d in o.time) if (!/^\d{4}-\d\d-\d\d$/.test(d)) delete o.time[d];
  for (const k of ['exam', 'park', 'rep']) if (!Array.isArray(o[k])) o[k] = []; o.exam = o.exam.filter(e => isObj(e) && Number.isFinite(e.t) && Number.isFinite(e.r)); o.park = o.park.filter(e => typeof e === 'string'); o.rep = o.rep.filter(e => isObj(e) && typeof e.x === 'string');
  for (const k of ['set', 'me']) if (!isObj(o[k])) o[k] = {}; const m = o.me; for (const k of ['gates', 'cert', 'subj', 'missions']) if (m[k] !== undefined && !isObj(m[k])) delete m[k]; for (const k of ['cert', 'subj']) for (const i in m[k] || {}) if (!isObj(m[k][i]) || !Number.isFinite(m[k][i].t)) delete m[k][i]; for (const k of ['name', 'why']) if (m[k] !== undefined && typeof m[k] !== 'string') delete m[k]; if (m.group !== undefined && !Array.isArray(m.group)) delete m.group; if (m.face !== undefined && !Number.isInteger(m.face)) delete m.face;
  if (o.planet !== undefined && !isObj(o.planet)) delete o.planet; if (o.u !== undefined && !Number.isFinite(o.u)) delete o.u; return o;
};
const S = tidy(load('desk.v1', {}));
S.set = Object.assign({accent:'us', who:'she', rate:1, voice:{}, aloud:true, mood:'lively', world:'everyday life', focus:25, brk:5, longb:15, auto:true, chime:true, rest:'rest', restsnd:'scene', mix:null, vol:.7, theme:'dark'}, S.set);
for (const [k, d] of [['rate', 1], ['focus', 25], ['brk', 5], ['longb', 15], ['vol', .7]]) if (!Number.isFinite(+S.set[k]) || +S.set[k] <= 0 && k !== 'vol') S.set[k] = d;
if (!isObj(S.set.voice)) S.set.voice = {}; if (!['us', 'in'].includes(S.set.accent)) S.set.accent = 'us'; if (!['she', 'he'].includes(S.set.who)) S.set.who = 'she'; if (!['dark', 'light', 'auto'].includes(S.set.theme)) S.set.theme = 'dark'; if (S.set.mix && !Array.isArray(S.set.mix)) S.set.mix = null;
if (!S.set.mix) S.set.mix = {rain:['rain'], brown:['hum'], waves:['waves']}[S.set.noise] || [];
const UI = Object.assign({chat:[], d:{}, mode:'explain', topic:'', tm:null}, load('desk.ui', {}));
if (!Array.isArray(UI.chat)) UI.chat = []; if (!isObj(UI.d)) UI.d = {}; if (UI.tm && (!isObj(UI.tm) || !['focus', 'brk', 'longb'].includes(UI.tm.ph) || !Number.isFinite(UI.tm.left ?? 0))) UI.tm = null;
/* the copy of the last good day: made once a day, only when there is something to keep */
if (Object.keys(S.read).length && read1('desk.bakday') !== today()) { if (store('desk.v1.bak', S)) store('desk.bakday', today()); }
let NOTES = load('desk.notes', []).filter(n => isObj(n) && n.id), db = null, uid = null, dbOk = false, pushT;
UI.chat = UI.chat.filter(m => isObj(m) && typeof m.content === 'string' && !/<notes>|one[- ]to[- ]one lesson|speech[- ]to[- ]text|next lesson would be/i.test(m.content));
const saveUI = () => store('desk.ui', UI);
function save(quiet) { if (!quiet) S.u = now(); store('desk.v1', S); clearTimeout(pushT); if (dbOk) pushT = setTimeout(push, 1200); }
let pushing = false, pushMore = false;
async function push() { if (pushing) { pushMore = true; return; } pushing = true; try { await db.doc(`data/users/${uid}/progress`).set({s: JSON.stringify(S), t: S.u || now()}); } catch (e) { console.warn('progress not saved online', e); } pushing = false; if (pushMore) { pushMore = false; push(); } }
const last = a => a?.[a.length-1];
function merge(R) {
  R = tidy(R);
  const newer = (a, b, t) => { for (const k in b || {}) if (!a[k] || (t(b[k]) || 0) > (t(a[k]) || 0)) a[k] = b[k]; };
  for (const k of ['read','days']) newer(S[k], R[k], v => v);
  for (const k of ['q','srs','ch','teach','card','my']) newer(S[k], R[k], v => v.t);
  newer(S.hist, R.hist, v => last(v)?.[2]); newer(S.sky, R.sky, v => v.t); if ((R.planet?.t || 0) > (S.planet?.t || 0)) S.planet = R.planet; for (const k in R.gift || {}) S.gift[k] = {sec:Math.max(S.gift[k]?.sec || 0, R.gift[k].sec || 0), nights:Math.max(S.gift[k]?.nights || 0, R.gift[k].nights || 0)};
  for (const d in R.time || {}) { S.time[d] = S.time[d] || {}; for (const k in R.time[d]) S.time[d][k] = Math.max(S.time[d][k] || 0, R.time[d][k]); }
  for (const k in R.best || {}) S.best[k] = !S.best[k] ? R.best[k] : LOW.includes(k) ? Math.min(S.best[k], R.best[k]) : Math.max(S.best[k], R.best[k]);
  if ((R.u || 0) > (S.u || 0)) { S.set = {...S.set, ...R.set}; S.exam = R.exam || []; S.me = {...S.me, ...R.me}; S.park = R.park || S.park; }
  for (const r of R.rep) if (!S.rep.some(x => x.t === r.t && x.id === r.id)) S.rep.push(r);
}
async function openDb() {
  const user = await HOST.use('user'), d = await HOST.use('db'); uid = await user?.id?.(); if (!d || !uid) return; db = d;
  try {
    const s = await db.doc(`data/users/${uid}/progress`).get();
    if (s.metadata?.fromCache && !s.exists) return;
    if (s.exists) merge(JSON.parse(s.data().s));
    dbOk = true; save(true);
    const n = await db.collection(`data/users/${uid}/lists/notes`).get(), have = new Set(n.docs.map(x => x.id));
    const gone = new Set(load('desk.gone', []));
    for (const x of n.docs) if (!NOTES.some(o => o.id === x.id) && !gone.has(x.id)) NOTES.push(JSON.parse(x.data().s));
    for (const o of NOTES) if (!have.has(o.id)) saveNote(o);
    NOTES.sort((a, b) => b.t - a.t); store('desk.notes', NOTES);
    window.render?.(true);
  } catch (e) { console.warn('database unavailable', e); }
}
const saveNote = o => dbOk && db.doc(`data/users/${uid}/lists/notes/${o.id}`).set({s: JSON.stringify(o), t: o.t}).catch(e => console.warn(e));
function addNote(o) { NOTES.unshift(o); store('desk.notes', NOTES); saveNote(o); }
function dropNote(id) { NOTES = NOTES.filter(n => n.id !== id); store('desk.notes', NOTES); store('desk.gone', [...load('desk.gone', []), id]); if (dbOk) db.doc(`data/users/${uid}/lists/notes/${id}`).delete().catch(() => {}); }

/* ---------- what is known ---------- */
const STAT = {solid:['✓','Understood'], fading:['↻','Time to review'], shaky:['✗','Needs work'], seen:['~','Started'], new:['','Not started']};
function status(id) {
  const h = (S.hist[id] || []).slice(-6);
  if (h.length < 3) return h.length || S.read[id] ? 'seen' : 'new';
  if (h.filter(x => x[0]).length / h.length < .7) return 'shaky';
  return (S.srs[id]?.due || 0) < now() ? 'fading' : 'solid';
}
const mark = (id, extra = '') => { const s = status(id); return `<span class="cell ${s} ${extra}" aria-hidden="true">${STAT[s][0]}</span>`; };
const tick = () => { S.days[today()] = (S.days[today()] || 0) + 1; };
function answer(q, ok, sure) {
  const t = now(); if (!q.made) { const p = S.q[q.id] || {r:0, w:0}; S.q[q.id] = {ok, sure, t, r:p.r + ok, w:p.w + !ok}; }
  if (q.lid && L[q.lid]) (S.hist[q.lid] = [...(S.hist[q.lid] || []), [+ok, +sure, t]].slice(-8)); tick(); save();
}
/* Coming back to a lesson: after 1 day, then 3, 7, 16, 35, 90 and 180 days. Each time you remember, the gap grows. If you forget, it goes back two steps.
   Repeating too early does not count: the gap is what makes the memory strong. (Cepeda and others, 2008; Karpicke and Roediger, 2008) */
const GAPS = [1, 3, 7, 16, 35, 90, 180];
for (const id in S.srs) if (S.srs[id].step == null) S.srs[id].step = Math.max(0, GAPS.filter(g => g <= S.srs[id].iv).length - 1);
function plan(id, good) { const p = S.srs[id], early = p && good && p.due - now() > .25 * p.iv * DAY, step = !p ? (good ? 1 : 0) : early ? p.step : good ? Math.min(GAPS.length - 1, p.step + 1) : Math.max(0, p.step - 2), t = now(); if (early) return; S.srs[id] = {iv:GAPS[step], step, due:t + GAPS[step] * DAY - 4 * 36e5, t}; }
function schedule(lids) { for (const id of new Set(lids)) if (L[id]) { const h = (S.hist[id] || []).slice(-3); plan(id, h.length && h.every(x => x[0])); } save(); }
const blind = () => Object.entries(S.q).filter(([k, v]) => QBY[k] && !v.ok && v.sure).map(([k]) => QBY[k]);
const gaps = () => Object.entries(S.q).filter(([k, v]) => QBY[k] && !v.ok).map(([k]) => QBY[k]);
const streak = () => streakNow();
function nextLesson() { const l = LESSONS; return window.pathNext?.() || l.find(x => status(x.id) === 'shaky') || l.find(x => status(x.id) === 'seen') || l.find(x => status(x.id) === 'new') || l.find(x => status(x.id) === 'fading') || l[0]; }

/* seconds of real study, kept per day and per subject */
const studied = (d = today()) => Object.values(S.time[d] || {}).reduce((a, b) => a + b, 0);
const studiedAll = () => Object.keys(S.time).reduce((a, d) => a + studied(d), 0);
const lastDays = n => Array.from({length:n}, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return {d, k:today(d), s:studied(today(d))}; });
const clockText = s => s < 60 ? `${s | 0} s` : s < 3600 ? `${s / 60 | 0} min` : `${s / 3600 | 0} h ${(s % 3600) / 60 | 0} min`;

/* ---------- practice problems ---------- */
const PROBLEMS = PROBLEMS_RAW.flatMap(raw => raw.split(/^=== /m).slice(1)).filter(b => L[b.split('\n')[0].split(' | ')[3]]).map(b => {
  const [head, ...rest] = b.split('\n'), [id, cat, lvl, lesson, title] = head.split(' | '), P = {}; let k = 'task'; for (const l of rest) if (/^--- \w+$/.test(l)) k = l.slice(4); else (P[k] ||= []).push(l);
  const t = k => (P[k] || []).join('\n').trim(), sol = t('sol'), sql = !P.tests, stub = () => sol.split('\n').filter(l => /^(import|from|def|class) |^    def /.test(l)).map(l => /^\s*def /.test(l) ? l + '\n' + l.match(/^\s*/)[0] + '    pass' : l).join('\n') + '\n';
  return {id, cat, lvl:+lvl, lesson, title, kind:sql ? 'sql' : 'py', task:t('task'), start:P.start ? t('start') + '\n' : sql ? 'SELECT ' : stub(), hints:t('hints').split('\n'), sol, setup:t('setup'), tests:sql ? null : t('tests').split('\n').map(x => x.split(' ## '))};
});
