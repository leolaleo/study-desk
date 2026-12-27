/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Running code on the page: Python (Pyodide) and SQL (sql.js). Both ship with this project, so no internet is needed.
   Each file in python/ is a small script that hands over one packed file. This works from a website and from a file on disk. */
'use strict';
const pageReady = new Promise(ok => document.readyState === 'loading' ? addEventListener('DOMContentLoaded', ok) : ok());
const addScript = async src => {
  await pageReady; const s = document.createElement('script'), inside = document.querySelector(`script[data-file="${src}"]`);          // the one-file version carries the file in the page
  if (inside) { s.textContent = 'raw' in inside.dataset ? inside.textContent : new TextDecoder().decode(Uint8Array.from(atob(inside.textContent), c => c.charCodeAt(0))); document.head.append(s); s.remove(); return; }
  return new Promise((ok, no) => { s.src = src; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); no(Error('Could not load ' + src)); }; document.head.append(s); });
};
const Pack = {
  got:{}, index:null,
  async file(name) {
    if (!this.index) { await addScript('python/index.js'); this.index = window.PY_INDEX; }
    const m = this.index[name]; if (!m) return null; await addScript('python/' + m.js);
    const b64 = this.got[name]; delete this.got[name]; const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return m.gz ? new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : u.buffer;
  }
};
window.PYPACK = (name, b64) => Pack.got[name] = b64;

/* This function runs inside the worker. */
function pyWorker(far) {
  const HOME = far || 'https://python.local/', want = {}; let py; if (far) importScripts(far + 'pyodide.js');
  else self.fetch = u => { const name = String(u.url || u).split('/').pop().split('?')[0]; return new Promise((ok, no) => { want[name] = buf => buf ? ok(new Response(buf, {headers:{'Content-Type':name.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream'}})) : no(Error('missing ' + name)); postMessage({need:name}); }); };
  onmessage = async ({data:d}) => {
    if (d.file) { want[d.file]?.(d.buf); delete want[d.file]; return; }
    const out = []; let ns;
    try {
      if (!py) py = await loadPyodide({indexURL:HOME, lockFileURL:HOME + 'pyodide-lock.json'});
      const put = t => { if (out.length < 400) out.push(t); }; py.setStdout({batched:put}); py.setStderr({batched:() => {}});
      await py.loadPackagesFromImports(d.code + '\n' + (d.setup || '') + '\n' + [...new Set([...JSON.stringify(d.tests || '').matchAll(/__import__\((?:\\"|')(\w+)/g)].map(m => 'import ' + m[1]))].join('\n'), {messageCallback() {}}); postMessage({id:d.id, go:1});
      ns = py.globals.get('dict')(); ns.set('__name__', '__main__'); let err = '';
      try { await py.runPythonAsync('import warnings;warnings.filterwarnings("ignore")'); await py.runPythonAsync(d.code, {globals:ns}); } catch (e) { err = String(e.message || e); }
      const res = [];
      if (d.tests) {
        if (!err) try { await py.runPythonAsync(d.setup || '', {globals:ns}); } catch (e) { err = String(e.message); }
        for (const t of d.tests) { let ok = false, m = ''; if (!err) try { ok = py.runPython('bool(' + t[0] + ')', {globals:ns}) === true; } catch (e) { m = String(e.message).trim().split('\n').pop(); } res.push({ok, m, n:t[1]}); }
      }
      postMessage({id:d.id, done:1, out:out.join('\n'), err, res});
    } catch (e) { postMessage({id:d.id, done:1, out:'', err:'', load:String(e && e.message || e), res:[]}); } finally { ns && ns.destroy(); }
  };
}
const Py = {
  w:null, n:0, wait:{}, warm:false, starting:null,
  tell(m) { for (const k in this.wait) this.wait[k].say(m); },
  boot() {
    return this.starting ||= (async () => {
      this.tell('Starting Python. The first run takes a few seconds.');
      let parts; try { const [a, b] = await Promise.all(['pyodide.js', 'pyodide.asm.js'].map(n => Pack.file(n))); parts = [a, '\n;', b, `\n;(${pyWorker})();`]; }
      catch (e) { /* the small phone file has no Python inside. With the internet it comes from its public home instead */ if (!navigator.onLine) throw e; this.tell('Getting Python from the internet. This happens once per visit.'); parts = [`(${pyWorker})('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/');`]; } const src = new Blob(parts, {type:'text/javascript'});
      const w = this.w = new Worker(URL.createObjectURL(src));
      w.onerror = e => { for (const k in this.wait) this.wait[k].end({load:e.message || 'blocked', res:[], out:'', err:''}); this.kill(); };
      w.onmessage = async ({data:d}) => {
        if (d.need) { const m = Pack.index[d.need]; if (m?.label) this.tell(`Loading ${m.label}. Later runs are much quicker.`); let buf = null; try { buf = await Pack.file(d.need); } catch {} if (this.w === w) w.postMessage({file:d.need, buf}, buf ? [buf] : []); return; }
        const x = this.wait[d.id]; if (!x) return;
        if (d.go) { this.warm = true; x.say('Running.'); x.tm = setTimeout(() => { x.end({out:'', err:'Stopped after 60 seconds. Is there a loop that never ends?', res:[]}); this.kill(); }, 60e3); } else x.end(d);
      };
    })();
  },
  kill() { this.w?.terminate(); this.w = this.starting = null; this.warm = false; },
  run(code, o = {}) {
    const id = ++this.n;
    return new Promise(r => {
      const x = this.wait[id] = {say:o.say || (() => {}), end:v => { clearTimeout(x.tm); clearTimeout(x.lt); delete this.wait[id]; r(v); }};
      if (!this.warm) x.lt = setTimeout(() => { if (!this.warm) { x.end({load:'timeout', out:'', err:'', res:[]}); this.kill(); } }, 24e4);
      this.boot().then(() => this.w.postMessage({id, code, setup:o.setup, tests:o.tests}), e => { x.end({load:e.message, res:[], out:'', err:''}); this.kill(); });
    });
  }
};
const tidyErr = e => { const l = String(e).trim().split('\n'), i = l.findIndex(x => /File "<exec>"/.test(x)); return (i >= 0 ? l.slice(i) : l.slice(-3)).join('\n').replace(/File "<exec>", l/g, 'L'); };

let sqlP; const loadSQL = () => sqlP ||= addScript('lib/sql-asm.js').then(() => initSqlJs()).catch(e => { sqlP = null; throw e; });
async function runSQL(q, more = '') { const E = await loadSQL(), d = new E.Database(); try { d.run(DB_SQL + more); return d.exec(q); } finally { d.close(); } }
const sqlTable = r => r ? `<div class="scroll"><table class="data"><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.values.slice(0, 60).map(v => `<tr>${v.map(c => `<td>${c === null ? '<i>NULL</i>' : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${r.values.length > 60 ? `<p class="sub small">Showing 60 of ${r.values.length} rows.</p>` : ''}` : '<p class="sub">The query ran and returned no rows.</p>';
