/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The simple explanation under every solution: a picture from everyday life, the trick, each line in plain words,
   a player that runs the solution line by line with real values, and the usual mistake.
   The texts are in content/explain-*.js. The player needs no texts: it watches the real code run. */
'use strict';
const EX = {}; for (const raw of window.EXPLAIN || []) for (const b of raw.split(/^=== /m).slice(1)) { const [id, ...ls] = b.trim().split('\n'), o = EX[id.trim()] = {}; for (const l of ls) if (l[1] === ' ') o[l[0]] = l.slice(2).trim(); }
const realLines = s => s.split('\n').map((x, i) => [i + 1, x]).filter(x => x[1].trim()), onlyClose = /^\s*\)\s*\w*,?;?$/;
const lineNotes = c => { const n = (EX[c.id]?.l || '').split(' | '), out = {}; realLines(c.sol).filter(x => c.kind !== 'sql' || !onlyClose.test(x[1])).forEach(([i], k) => { if (n[k] && n[k] !== '-') out[i] = n[k]; }); return out; };

/* ---------- an example for each task, read from its first check ---------- */
function topSplit(s, op) { let d = 0, q = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === '\\') i++; else if (c === q) q = ''; } else if (c === '"' || c === "'") q = c; else if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; else if (!d && s.startsWith(op, i)) return [s.slice(0, i).trim(), s.slice(i + op.length).trim()]; } return null; }
function exampleOf(c) { for (const t of c.tests || []) { const p = topSplit(t[0], ' == ') || topSplit(t[0], ' is '); if (p && /^[a-zA-Z_]\w*\(.*\)$/.test(p[0]) && !/\b(and|or)\b/.test(t[0]) && t[0].length < 150 && c.sol.includes('def ' + p[0].split('(')[0])) return p; } return null; }

/* ---------- Python: watch each line ---------- */
const TRACER = `
import sys, json
def _short(v, deep=0):
    t = type(v).__name__
    if isinstance(v, bool) or v is None: return repr(v)
    if isinstance(v, float): return repr(round(v, 4))
    if isinstance(v, (int, complex)): return repr(v)
    if isinstance(v, str): return repr(v if len(v) < 90 else v[:87] + '...')
    if deep > 3: return '...'
    m = type(v).__module__.split('.')[0]
    if m == 'numpy':
        import numpy as np
        if isinstance(v, np.ndarray):
            s = np.array2string(v, precision=3, threshold=24, edgeitems=2, suppress_small=True)
            return s if len(s) < 260 else 'numbers in the shape ' + ' x '.join(map(str, v.shape))
        try: return _short(v.item(), deep)
        except Exception: return repr(v)[:90]
    if m == 'pandas':
        if t == 'DataFrame': return (v.head(6).round(3).to_string(max_cols=7) if len(v) else 'an empty table, columns: ' + ', '.join(map(str, v.columns))) + ('\\n... ' + str(len(v)) + ' rows' if len(v) > 6 else '')
        if t == 'Series': return v.head(6).to_string() + ('\\n... ' + str(len(v)) + ' values' if len(v) > 6 else '')
        return str(v)[:120]
    def many(xs, a, b):
        out = []; n = 0
        for x in xs:
            out.append(x); n += len(x) + 2
            if n > 150: out.append('...'); break
        return a + ', '.join(out) + b
    if isinstance(v, (list, tuple, set, frozenset)) or t == 'deque':
        if not len(v): return {'list': '[]', 'tuple': '()', 'deque': '[]'}.get(t, 'an empty set')
        a, b = {'list': '[]', 'tuple': '()', 'deque': '[]'}.get(t, '{}')
        xs = v
        if t in ('set', 'frozenset'):
            try: xs = sorted(v)
            except Exception: pass
        return many((_short(x, deep + 1) for x in xs), a, ',)' if t == 'tuple' and len(v) == 1 else b)
    if isinstance(v, dict): return many((_short(k, deep + 1) + ': ' + _short(x, deep + 1) for k, x in v.items()), '{', '}')
    if t in ('generator', 'map', 'zip', 'filter', 'enumerate', 'count'): return 'waiting to give its next value'
    if hasattr(v, '__dict__') and type(v).__repr__ is object.__repr__: return t + many((k + ' = ' + _short(x, deep + 1) for k, x in vars(v).items() if not callable(x)), '(', ')')
    return repr(v)[:120]
def _watch(src, setup, call, cap=260):
    lines = src.split('\\n'); steps = []; stack = []; full = [False]; last = [None]
    skip = ('def ', 'class ', 'import ', 'from ', '@', '#')
    def seen(f):
        o = {}
        for k, v in list(f.f_locals.items()):
            if k.startswith('__') or type(v).__name__ in ('module', 'function', 'type', 'builtin_function_or_method'): continue
            if f.f_code.co_name == '<module>' and k in before: continue
            try: o[k] = _short(v)
            except Exception: pass
        return o
    def tr(f, ev, arg):
        n = f.f_code.co_name
        if f.f_code.co_filename != '<sol>' or (n[0] == '<' and n != '<module>'): return None
        if len(steps) >= cap: full[0] = True; return None
        if ev == 'call':
            if f not in stack: stack.append(f)
            return tr
        while stack and f not in stack: stack.append(f)
        d = stack.index(f) if f in stack else 0
        if ev == 'line':
            t = lines[f.f_lineno - 1].strip()
            if n == '<module>' and t.startswith(skip): return tr
            steps.append({'l': f.f_lineno, 'd': d, 'f': '' if n == '<module>' else n, 'v': seen(f)})
        elif ev == 'return':
            if f in stack: del stack[stack.index(f):]
            if n != '<module>':
                if steps and arg is not None: steps.append({'l': f.f_lineno, 'd': d, 'f': n, 'v': seen(f), 'r': _short(arg)})
                if not d: last[0] = _short(arg)
        return tr
    ns = {'__name__': '__main__'}; before = set()
    code = compile(src, '<sol>', 'exec'); err = ''; val = None
    try:
        sys.settrace(tr); exec(code, ns)
    finally: sys.settrace(None)
    stack.clear(); before |= set(ns)
    exec(setup, ns); before |= set(ns)
    if call:
        try:
            c = compile(call, '<call>', 'eval'); sys.settrace(tr); val = eval(c, ns)
            if type(val).__name__ == 'generator': val = list(val)
        except Exception as e: err = type(e).__name__ + ': ' + str(e)
        finally: sys.settrace(None)
    return json.dumps({'steps': steps, 'full': full[0], 'value': None if val is None else _short(val), 'err': err})
`;
async function watchPython(c, say) {
  const e = EX[c.id]?.t, ex = exampleOf(c), t = e || (ex ? ex[0] : c.tests[0]?.[0] || ''), pack = JSON.stringify;
  const r = await Py.run(`${TRACER}\nprint(_watch(${pack(c.sol + '\n')}, ${pack(c.setup || '')}, ${pack(t)}))`, {say, setup:c.sol + '\n' + (c.setup || '')});
  if (r.load) return {load:r.load}; if (r.err) return {err:r.err}; const d = JSON.parse(r.out.trim().split('\n').pop()), printed = r.out.trim().split('\n').slice(0, -1).join(', '), notes = lineNotes(c), src = c.sol.split('\n');
  const steps = d.steps.map((s, i) => { const nx = s.r === undefined && d.steps.slice(i + 1).find(x => x.d <= s.d), after = nx && nx.d === s.d && nx.f === s.f ? nx.v : s.v; return {line:s.l, deep:s.d, fn:s.f, say:s.r !== undefined ? `This part is done. It hands back «${s.r.split('\n')[0]}».` : notes[s.l] || (ch => ch.length ? ch.map(([k, v]) => `«${k}» is now «${v.split('\n')[0]}».`).join(' ') : 'This line runs. Nothing changes in the memory.')(Object.entries(after).filter(([k, v]) => s.v[k] !== v)), vars:Object.entries(after).map(([k, v]) => [k, v, s.r === undefined && s.v[k] !== v])}; });
  if (steps.length) steps.push({line:0, deep:0, fn:'', done:1, say:d.full ? 'It goes on in the same way until the end. ' + (d.value !== null ? `The answer is «${d.value}».` : '') : d.value !== null ? `Finished. The answer is «${d.value}».` : printed ? `Finished. It has printed «${printed.slice(0, 200)}».` : 'Finished.', vars:[]});
  return {steps, src, call:t};
}

/* ---------- SQL: watch the table shrink and grow ---------- */
const SQLW = /\b(WITH|SELECT|FROM|WHERE|GROUP\s+BY|HAVING|WINDOW|ORDER\s+BY|LIMIT|UNION\s+ALL|UNION|INTERSECT|EXCEPT)\b/iy;
function sqlParts(q) {
  const out = []; let d = 0, i = 0, from = 0, key = '';
  while (i < q.length) { const c = q[i]; if (c === "'" || c === '"') { i = q.indexOf(c, i + 1) + 1 || q.length; continue; } if (c === '(') d++; if (c === ')') d--;
    if (!d && /[A-Za-z]/.test(c) && !/\w/.test(q[i - 1] || ' ')) { SQLW.lastIndex = i; const m = SQLW.exec(q); if (m) { if (key || q.slice(from, i).trim()) out.push([key, q.slice(from, i).trim()]); key = m[1].toUpperCase().replace(/\s+/g, ' '); i += m[0].length; from = i; continue; } } i++; }
  out.push([key, q.slice(from).trim()]); return out;
}
const commaSplit = s => { const o = []; let r = s, p; while ((p = topSplit(r, ','))) { o.push(p[0]); r = p[1]; } return [...o, r.trim()].filter(Boolean); };
async function watchSQL(q, before = '') {
  const steps = [], E = await loadSQL(), d = new E.Database(); q = q.replace(/--.*$/gm, '').replace(/;\s*$/, '').trim();
  const get = s => { try { const r = d.exec(s); return r.length ? last(r) : {columns:[], values:[]}; } catch { return null; } }, rows = n => `${n} ${n === 1 ? 'row' : 'rows'}`, one = s => s.replace(/\s+/g, ' ').trim();
  try {
    d.run(DB_SQL); if (before) d.exec(before); let P = sqlParts(q), pre = '';
    if (P[0][0] === 'WITH') {
      const body = P[0][1], rec = /^RECURSIVE\b/i.test(body), list = commaSplit(body.replace(/^RECURSIVE\s+/i, '')); pre = 'WITH ' + body + ' ';
      for (const x of list) { const m = /^(\w+)\s*(\([^)]*\))?\s+AS\s*\(/i.exec(x); if (!m) continue; const r = get(`${pre}SELECT * FROM ${m[1]}`); if (r) steps.push({part:one(x), say:`First a helper table. It gets the name «${m[1]}» and has ${rows(r.values.length)}.${rec && new RegExp('\\b' + m[1] + '\\b', 'i').test(x.slice(m[0].length)) ? ' It asks itself again and again, and each round adds new rows, until nothing new comes.' : ''} Only this query can see it.`, r}); }
      P = P.slice(1);
    }
    const cuts = []; P.forEach((p, i) => { if (/^(UNION|INTERSECT|EXCEPT)/.test(p[0])) cuts.push(i); }); const groups = []; let a = 0; for (const c of [...cuts, P.length]) { groups.push(P.slice(a, c)); a = c + 1; }
    const tail = cuts.length ? groups[groups.length - 1].filter(p => /^(ORDER BY|LIMIT)$/.test(p[0])) : []; if (cuts.length) groups[groups.length - 1] = groups[groups.length - 1].filter(p => !tail.includes(p));
    groups.forEach((G, gi) => {
      const g = k => G.find(p => p[0] === k)?.[1], sel = g('SELECT') || '', from = g('FROM'), where = g('WHERE'), by = g('GROUP BY'), hav = g('HAVING'), win = g('WINDOW'), ord = g('ORDER BY'), lim = g('LIMIT'), many = groups.length > 1 ? `${gi ? 'Next part' : 'First part'}: ` : '';
      let base = '', n = 0; const add = (part, s, r) => { if (r) { steps.push({part:one(part), say:(steps.length && !gi ? '' : many) + s, r}); n = r.values.length; } };
      if (from) {
        const js = from.split(/\b(?=(?:LEFT |INNER |CROSS |FULL |RIGHT )?(?:OUTER )?JOIN\b)/i).reduce((o, x) => { const l = o[o.length - 1]; if (l !== undefined && ((l.match(/\(/g) || []).length !== (l.match(/\)/g) || []).length || /\b(LEFT|INNER|CROSS|FULL|RIGHT|OUTER)\s*$/i.test(l))) o[o.length - 1] += x; else o.push(x); return o; }, []);
        js.forEach((x, k) => { const before = n; base += (k ? ' ' : '') + x; const r = get(`${pre}SELECT * FROM ${base}`), name = one(x).replace(/^((LEFT|INNER|CROSS|FULL|RIGHT|OUTER|JOIN) )*/i, '').split(/ /)[0].replace(/^\(.*/, 'a small query in brackets'); if (!r) return;
          add((k ? '' : 'FROM ') + x, !k ? (name.startsWith('a small') ? `The part in brackets runs first and makes a table with ${rows(r.values.length)}.` : `Start with the table «${name}». It has ${rows(r.values.length)}.`) : `Put «${name}» next to it${/ ON /i.test(one(x)) ? `, wherever «${one(x).split(/ ON /i)[1]}» fits` : ''}. ${/^\s*LEFT/i.test(x) ? 'LEFT JOIN keeps every row on the left. Where nothing fits, it writes NULL. ' : ''}${rows(before)} become ${r.values.length}.`, r); });
      }
      if (where) { const b = n; base += ' WHERE ' + where; const r = get(`${pre}SELECT * FROM ${base}`); if (r) add('WHERE ' + where, `Look at every row and ask: is «${one(where)}» true? Only a yes may stay. ${rows(b)} become ${r.values.length}.`, r); }
      if (by) { const b = n, k = commaSplit(by).map(x => /^\d+$/.test(x) ? commaSplit(sel)[+x - 1]?.replace(/ AS \w+$/i, '') : x).join(', '), r = get(`${pre}SELECT ${sel}, COUNT(*) AS rows_inside FROM ${base} GROUP BY ${by}`) || get(`${pre}SELECT ${k}, COUNT(*) AS rows_inside FROM ${base} GROUP BY ${by}`); base += ' GROUP BY ' + by; if (r) add('GROUP BY ' + by, `Make piles: rows with the same «${one(k)}» go on one pile. ${rows(b)} become ${r.values.length} ${r.values.length === 1 ? 'pile' : 'piles'}. Each pile turns into one row, and the last column shows how many rows lie inside.`, r); }
      if (hav) { const b = n; base += ' HAVING ' + hav; const r = get(`${pre}SELECT ${sel} FROM ${base}`); if (r) add('HAVING ' + hav, `Now ask each pile: is «${one(hav)}» true? ${b} become ${r.values.length}.`, r); }
      if (win) base += ' WINDOW ' + win;
      const r = get(`${pre}SELECT ${sel}${base ? ' FROM ' + base : ''}`), dis = /^DISTINCT\b/i.test(sel); if (r) add('SELECT ' + sel, `Now choose what to show: «${r.columns.join('», «')}».${dis ? ' DISTINCT throws out rows that are the same.' : ''}${/\bOVER\b/i.test(sel) ? ' OVER lets each row look at its neighbours, but no row disappears.' : ''}${/\(\s*SELECT\b/i.test(sel) ? ' The small query in brackets answers its own question for each row.' : ''}`, r);
      if (ord) { base += ' ORDER BY ' + ord; const r2 = get(`${pre}SELECT ${sel}${base ? ' FROM ' + base : ''}`); add('ORDER BY ' + ord, `Sort by «${one(ord)}».${/\bDESC\b/i.test(ord) ? ' DESC means the largest first.' : ' The smallest comes first.'}`, r2); }
      if (lim) add('LIMIT ' + lim, `Keep only the first ${one(lim).replace(/ OFFSET (\d+)/i, ', after leaving out $1')}.`, get(`${pre}SELECT ${sel}${base ? ' FROM ' + base : ''} LIMIT ${lim}`));
    });
    if (cuts.length) { const w = P[cuts[0]][0], r = get(q); if (r) steps.push({part:w + (tail.length ? ' ... ' + tail.map(p => p.join(' ')).join(' ') : ''), say:({UNION:'Put both lists together and throw out doubles.', 'UNION ALL':'Put the lists under each other and keep everything.', INTERSECT:'Keep only what is in both lists.', EXCEPT:'Take the first list and remove everything that is also in the second.'})[w] + (tail.length ? ' Then sort.' : ''), r}); }
    const r = get(q); if (r && steps.length) steps[steps.length - 1].say += ` Finished: ${rows(r.values.length)}.`;
  } finally { d.close(); }
  return {steps};
}

/* ---------- the player ---------- */
function player(el, R, c) {
  let i = 0, tm = 0; const n = R.steps.length, py = !!R.src;
  el.innerHTML = `<div class="play">${py ? `${R.call ? `<p class="small sub">We run <code>${esc(/^\[\w+ := /.test(R.call) ? commaSplit(R.call.replace(/^\[|\]\[\d+\]$/g, '')).join('; ').replace(':=', '=') : R.call)}</code></p>` : ''}<div class="pcode">${R.src.map((x, k) => `<div data-l="${k + 1}">${hl(x) || ' '}</div>`).join('')}</div>` : ''}<p class="psay" aria-live="polite"></p><div class="pvars"></div><div class="row pctl"><button class="ghost" data-p="prev" aria-label="One step back">Back</button><button data-p="next">Next step</button><button class="ghost" data-p="auto">Play</button><input type="range" min="0" max="${n - 1}" value="0" aria-label="Step"><span class="mono small"></span></div></div>`;
  const show = () => {
    const s = R.steps[i], box = $('.pcode', el); $('.psay', el).innerHTML = (s.part ? `<code class="ppart">${hl(s.part, true)}</code>` : '') + inline(s.say);
    if (py) { $$('.pcode div', el).forEach(x => x.classList.toggle('on', +x.dataset.l === s.line)); const on = $('.pcode .on', el); if (on) box.scrollTop = on.offsetTop - box.offsetTop - box.clientHeight / 2 + 14; $('.pvars', el).innerHTML = s.vars.length ? `<table class="vt">${s.deep || (s.fn && R.steps.some(x => x.deep)) ? `<caption>Inside ${esc(s.fn)}${s.deep ? `, ${s.deep} deep` : ''}</caption>` : ''}${s.vars.map(([k, v, hot]) => `<tr class="${hot ? 'hot' : ''}"><th>${esc(k)}</th><td><pre>${esc(v)}</pre></td></tr>`).join('')}</table>` : s.done ? '' : '<p class="small sub">Nothing is stored yet.</p>'; }
    else { const v = s.r.values; $('.pvars', el).innerHTML = sqlTable({columns:s.r.columns, values:v.slice(0, 8)}) + (v.length > 8 ? `<p class="small sub">The first 8 of ${v.length} rows.</p>` : ''); }
    $('.pctl span', el).textContent = `${i + 1} / ${n}`; $('input', el).value = i; $('[data-p=prev]', el).disabled = !i; $('[data-p=next]', el).disabled = i === n - 1; if (i === n - 1) stop();
  }, stop = () => { clearInterval(tm); tm = 0; const b = $('[data-p=auto]', el); if (b) b.textContent = 'Play'; };
  el.onclick = e => { const k = e.target.closest('[data-p]')?.dataset.p; if (!k) return; if (k === 'auto') { if (tm) return stop(); if (i === n - 1) i = -1; const f = () => { if (!el.isConnected) return stop(); i = Math.min(n - 1, i + 1); show(); }; f(); if (i < n - 1) { tm = setInterval(f, py ? 1500 : 3200); $('[data-p=auto]', el).textContent = 'Pause'; } return; } stop(); i = Math.max(0, Math.min(n - 1, i + (k === 'next' ? 1 : -1))); show(); };
  $('input', el).oninput = e => { stop(); i = +e.target.value; show(); }; show();
}
async function watch(c, el) {
  const say = m => el.innerHTML = `<p class="sub small">${esc(m)}</p>`; say('One moment.');
  try { const R = c.kind === 'sql' ? await watchSQL(c.sol) : await watchPython(c, say); if (!el.isConnected) return; if (R.load) { el.innerHTML = noPy(R.load); return; } if (!R.steps?.length) { say('This one has no steps to watch. The lines above say what happens.'); return; } player(el, R, c); }
  catch (e) { console.warn(e); say('The steps could not be shown here. The lines above say what happens.'); }
}

/* ---------- the whole explanation ---------- */
function explainHTML(c) {
  const e = EX[c.id] || {}, notes = lineNotes(c);
  return `<section class="simple2" aria-label="Solution and simple explanation"><div class="row between"><h2>The solution, explained simply</h2><button class="ghost" data-do="exlisten">Listen</button></div>
  <div class="ex2"><div>${e.i ? `<h3>Picture it</h3><p>${inline(e.i)}</p>` : ''}${e.e ? `<h3>The trick</h3><p>${inline(e.e)}</p>` : ''}${e.o ? `<p class="trap"><b>Common mistake.</b> ${inline(e.o)}</p>` : ''}</div>
  <div><h3>Watch it run</h3><p class="sub">Go step by step and see ${c.kind === 'sql' ? 'how the table changes' : 'what the computer remembers after each line'}.</p><div id="watch"><button data-do="watch">Start</button></div></div></div>
  <div class="row between"><h3>Every line in plain words</h3><button class="plain" data-do="copysol">Copy the code</button></div><ol class="lines">${c.sol.split('\n').map((x, k) => x.trim() ? `<li><pre><code>${hl(x, c.kind === 'sql')}</code></pre><p>${notes[k + 1] ? inline(notes[k + 1]) : ''}</p></li>` : '').join('')}</ol>
  <p class="small sub">Now cover it, wait ten minutes, and write it again from memory.</p></section>`;
}
function explainListen(c) { const e = EX[c.id] || {}, n = Object.values(lineNotes(c)), S1 = t => ({text:speakable(t)}); Voice.say([S1(`Okay, ${c.title}. Let's look at it slowly. ${e.i || ''}`), e.e && S1('So here is the trick. ' + e.e), n.length && S1("Now the lines, one after the other. " + n.join(' ')), e.o && S1('And careful! ' + e.o), S1('Now press Start and watch it run. Then try to write it again yourself.')].filter(Boolean), c.title); }

/* ---------- after a test question: the idea behind it, in simple words ---------- */
function whyMore(q) {
  const l = L[q.lid]; if (!l) return ''; const like = l.blocks.find(b => b.t === 'like');
  return `<div class="whym"><h4>In simple words</h4>${q.more ? `<p>${inline(q.more)}</p>` : `<p>${inline(l.big)}</p>`}${like && !q.more ? `<p class="like"><b>Think of it like this.</b> ${inline(like.x)}</p>` : ''}${q.not?.length ? `<h4>Why not the others?</h4><ul>${q.not.map((x, k) => `<li><b>${inline(q.opts[k + 1])}.</b> ${inline(x)}</li>`).join('')}</ul>` : ''}<p class="small sub">From the lesson ${link(l.id)}</p></div>`;
}
