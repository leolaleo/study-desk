/* Tests the prompt check in content/prompt-points.js: does it accept good prompts and name what is missing in weak ones?
   node --test tools/test-prompts.js */
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
global.window = global; for (const f of ['missions', 'prompt-points']) (0, eval)(fs.readFileSync(path.join(__dirname, '../content', f + '.js'), 'utf8'));
const CASES = require('./prompt-cases.js'), fill = (m, p) => p.replace('{x}', () => m.stuff || ''), missing = (m, p) => briefing(m, p).filter(x => !x[0]).map(x => x[1]);

test('every mission has its points and its test prompts', () => {
  for (const m of MISSIONS) { assert.ok(m.brief.length >= 3 && m.brief.length <= 6, m.id); assert.ok(CASES[m.id]?.good && CASES[m.id].weak.length >= 2, m.id); assert.ok(m.brief.every(([n, , hint]) => n && hint), m.id); }
});
for (const m of MISSIONS) test(`${m.id}: ${m.n}`, () => {
  assert.deepEqual(missing(m, m.good), [], 'the prompt on the page');
  assert.deepEqual(missing(m, fill(m, CASES[m.id].good)), [], 'a good prompt in other words');
  for (const [p, point] of CASES[m.id].weak) { assert.ok(m.brief.some(b => b[0] === point), `there is no point “${point}”`); assert.ok(missing(m, fill(m, p)).includes(point), `“${point}” is missing in: ${p}`); }
  assert.ok(missing(m, [m.task, m.stuff].filter(Boolean).join('\n\n')).length > 0, 'the task copied into the box is not a prompt yet');
  assert.equal(missing(m, '').length, m.brief.length, 'an empty prompt has nothing');
  assert.ok(missing(m, 'Please help me with this.').length >= m.brief.length - 1, 'an empty phrase has almost nothing');
});
