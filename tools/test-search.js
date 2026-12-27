/* Unit tests for each step of the search in js/memory.js.   node --test tools/test-search.js */
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
Object.assign(global, {window:global, localStorage:{getItem:() => null, setItem() {}}, document:{querySelector:() => null, querySelectorAll:() => []}, location:{protocol:'file:', hash:''}, LAB_IN:{}, LOCAL:true, teacher:() => 'Grace'});
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace("'use strict';", '');
const texts = fs.readdirSync(path.join(root, 'content')).filter(f => !f.startsWith('walks')).sort((a, b) => (b === 'curriculum.js') - (a === 'curriculum.js') || (a < b ? -1 : 1)).map(f => 'content/' + f);
vm.runInThisContext([...texts, 'js/core.js', 'js/memory.js'].map(read).join('\n') + '\n;globalThis.X = {M:Memory, bm25, SEARCH};');
const {M, bm25, SEARCH} = X; M.build();

test('words: different forms of a word become one', () => {
  assert.equal(M.stem('models'), M.stem('model'));
  assert.equal(M.stem('running'), 'run');
  assert.equal(M.stem('queries'), M.stem('query'));
  assert.equal(M.stem('class'), 'class');
});
test('words: American and British spelling, and what speech recognition hears', () => {
  assert.deepEqual(M.toks('regularization'), M.toks('regularisation'));
  assert.deepEqual(M.toks('pie torch'), M.toks('PyTorch'));
});
test('spelling: the distance counts letters too many, missing, wrong and swapped', () => {
  assert.equal(M.far('query', 'query'), 0);
  assert.equal(M.far('query', 'qury'), 1);
  assert.equal(M.far('query', 'queery'), 1);
  assert.equal(M.far('query', 'qeury'), 1);
  assert.equal(M.far('query', 'table'), 5);
});
test('spelling: mistakes are repaired, known and short words are left alone', () => {
  assert.deepEqual(M.fix('overfiting'), M.toks('overfitting'));
  assert.deepEqual(M.fix('over fitting'), M.toks('overfitting'));
  assert.deepEqual(M.fix('gradeint descent'), M.toks('gradient descent'));
  assert.equal(M.near('cat'), '');
  assert.equal(M.near('xylophone'), '');
});
test('score: a rare word counts more than a common one', () => assert.ok(M.idf(M.stem('overfitting')) > M.idf('data')));
test('score: BM25 grows with each hit, but less and less, and long lessons get less', () => {
  const s = (n, len = 100) => bm25(n, len, 100, SEARCH.plain);
  assert.ok(s(2) > s(1)); assert.ok(s(2) - s(1) > s(3) - s(2)); assert.ok(s(1, 300) < s(1, 100));
  assert.ok(s(1000) < SEARCH.plain.k + 1);
});
test('names: the longest name wins', () => {
  assert.equal(M.named(M.toks('what is a left join')).k, M.toks('left join').join(' '));
  assert.equal(M.named(M.toks('zebra giraffe')), null);
});
test('all together: known questions find their lesson', () => {
  for (const [q, id] of [['what is overfitting', 'bias-variance'], ['how do I sort a list in python', 'py-sort'], ['l1 or l2', 'regularisation']]) assert.equal(M.find(q).best.l.id, id, q);
});
test('all together: a typing mistake gives the same lesson', () => assert.equal(M.find('what is overfiting').best.l.id, M.find('what is overfitting').best.l.id));
test('confidence: she is not sure about things that are not on the desk', () => {
  for (const q of ['how do I bake a cake', 'who won the football game', 'recommend me a film']) assert.ok(M.find(q).sure < .45, q);
  assert.ok(M.find('what is overfitting').sure >= .45);
});
test('passages: they come from the lesson and fit the question', () => {
  const r = M.find('what is overfitting'), p = M.pick(r.best.l, r.q, 2);
  assert.ok(p.length > 0 && p[0].s >= p.at(-1).s && p[0].x.length > 10);
});
