/* Runs the teacher's search over labelled questions and saves what it found.   node evaluation/export-search.js
   Three sets of questions. For the first two the right lesson is known:
     quick   every quick question of every lesson. For this set the questions, their answers and the deeper questions are taken OUT of the index first.
     case    the real-life cases of the test page. They were never part of the index.
     other   data/not-on-the-desk.txt: 60 questions that have nothing to do with the lessons. The right answer is to say so.
   The quick questions are split by lesson: one half (dev) was used to choose the settings of the search, the other half (test) only to report the result.
   Writes data/documents.csv.gz (what the index sees), data/questions.csv.gz and results/ranks.csv.gz (rank of the right lesson for each system),
   and results/desk_scores.csv.gz (the best lessons with their scores). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
Object.assign(global, {window:global, localStorage:{getItem:() => null, setItem() {}}, document:{querySelector:() => null, querySelectorAll:() => []}, location:{protocol:'file:', hash:''}, LAB_IN:{}, LOCAL:true, teacher:() => 'Grace'});
const texts = fs.readdirSync(path.join(root, 'content')).filter(f => !f.startsWith('walks')).sort((a, b) => (b === 'curriculum.js') - (a === 'curriculum.js') || (a < b ? -1 : 1)).map(f => 'content/' + f);
vm.runInThisContext([...texts, 'js/core.js', 'js/memory.js'].map(f => read(f).replace("'use strict';", '')).join('\n') + '\n;globalThis.X = {L:LESSONS, C:CASES, M:Memory, plain};');
const {L, C, M, plain} = X, by = Object.fromEntries(L.map(l => [l.id, l]));
const csv = rows => rows.map(r => r.map(x => /[",\n]/.test(x = String(x)) ? `"${x.replace(/"/g, '""')}"` : x).join(',')).join('\n') + '\n', save = (f, rows) => { fs.writeFileSync(path.join(__dirname, f), zlib.gzipSync(csv(rows), {level:9, mtime:0})); console.log(f, rows.length - 1, 'rows'); };

/* a small random generator with a fixed start, so that every run makes the same typing mistakes */
let seed = 42; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const typo = t => { const w = t.split(' '), long = w.map((x, i) => [x.replace(/[^a-z]/gi, '').length, i]).filter(x => x[0] >= 6).sort((a, b) => b[0] - a[0]).slice(0, 2); for (const [, i] of long) { const x = w[i], k = 1 + Math.floor(rnd() * (x.length - 3)), kind = Math.floor(rnd() * 3); w[i] = kind === 0 ? x.slice(0, k) + x.slice(k + 1) : kind === 1 ? x.slice(0, k) + x[k + 1] + x[k] + x.slice(k + 2) : x.slice(0, k) + x[k] + x.slice(k); } return w.join(' '); };

const half = id => id.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 2 ? 'test' : 'dev';
const quick = L.flatMap(l => l.qs.map(q => ['quick', half(l.id), q.id, l.id, plain(q.q)])), cases = C.map((c, i) => ['case', 'test', 'case-' + i, c.lid, plain(c.q)]), other = read('evaluation/data/not-on-the-desk.txt').split('\n').filter(x => x.trim() && x[0] !== '#').map((q, i) => ['other', 'test', 'other-' + i, '', q.trim()]);
const Q = [...quick, ...cases, ...other].map(([set, part, id, lid, q]) => ({set, part, id, lid, q, bad:typo(q)}));
/* take the questions out of the lessons before the index is built */
for (const l of L) { l.qs = []; l.ask = {q:'', a:''}; }
const V1 = vm.runInThisContext('(() => {' + read('evaluation/search-v1.js') + '\nreturn Memory; })()');
M.build(); V1.build(); const {near, named, pick} = M;
save('data/documents.csv.gz', [['lesson', 'subject', 'level', 'title', 'text'], ...M.docs.map(d => [d.l.id, d.l.track, d.l.level, d.l.title, [d.l.title, d.l.kw.join(' '), ...((d.l.g || {}).w || []).flat(), d.l.g?.i || '', ...d.pass.map(p => p.x)].join(' ').replace(/\s+/g, ' ')])]);
save('data/questions.csv.gz', [['set', 'part', 'id', 'lesson', 'question', 'with_typos'], ...Q.map(q => [q.set, q.part, q.id, q.lid, q.q, q.bad])]);
const SYSTEMS = {first:() => {}, now:() => {}, no_repair:() => { M.near = () => ''; }, no_names:() => { M.named = () => null; }, no_passages:() => { M.pick = () => []; }}, out = [['system', 'typos', 'id', 'rank', 'top1', 'sure']];
for (const s in SYSTEMS) for (const t of [0, 1]) {
  Object.assign(M, {near, named, pick}); SYSTEMS[s](); const engine = s === 'first' ? V1 : M;
  for (const q of Q) { if (q.part !== 'test') continue; const r = engine.find(t ? q.bad : q.q); out.push([s, t, q.id, r.top.findIndex(x => x.l.id === q.lid) + 1, r.top[0].l.id, r.sure.toFixed(3)]); }
  console.log('done:', s, t ? 'with typing mistakes' : 'as written');
}
save('results/ranks.csv.gz', out);
/* the 50 best lessons with their scores, for evaluation/search_by_meaning.py */
Object.assign(M, {near, named, pick}); const best = [['typos', 'id', 'lesson', 'score']];
for (const t of [0, 1]) for (const q of Q) if (q.set !== 'other') for (const x of M.find(t ? q.bad : q.q).top.slice(0, 50)) best.push([t, q.id, x.l.id, x.s.toFixed(2)]);
save('results/desk_scores.csv.gz', best);
