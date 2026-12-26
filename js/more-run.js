/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Two more languages that run on the page: R (webR, packed in rlang/) and JavaScript (in a closed worker). */
'use strict';
window.RPACK = o => Object.assign(window.RF ||= {}, o);
/* inside the worker: every file is already there, so requests are answered from memory */
function rShim(RF) {
  const get = u => { const n = String(u.url || u).replace('https://r.local/', '').split('?')[0]; if (!(n in RF)) return null; const v = RF[n]; return v instanceof Uint8Array ? v : null; };
  self.fetch = async u => { const b = get(u); return b ? new Response(b, {headers:{'Content-Type':String(u.url || u).endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream'}}) : new Response('', {status:404}); };
  self.XMLHttpRequest = class { open(m, u) { this.u = u; } setRequestHeader() {} getResponseHeader(h) { return /content-length/i.test(h) ? String(this.n || 0) : null; } getAllResponseHeaders() { return ''; } send() { const b = get(this.u); this.n = b?.length; this.status = b ? 200 : 404; this.readyState = 4; const v = b && b.slice(); this.response = v ? this.responseType === 'arraybuffer' ? v.buffer : new TextDecoder().decode(v) : null; if (v && this.responseType !== 'arraybuffer') this.responseText = this.response; this.onreadystatechange?.(); this.onload?.({target:this}); } };
  self.importScripts = (...l) => { for (const u of l) { const b = get(u); if (!b) throw new Error('missing ' + u); self.RUN(b); } };
}
window.RWORKER = () => {
  const F = window.RF, start = `const LOAD=self.importScripts.bind(self);self.RUN=b=>{const u=URL.createObjectURL(new Blob([b],{type:'text/javascript'}));try{LOAD(u)}finally{URL.revokeObjectURL(u)}};(async()=>{const z=${JSON.stringify(Object.fromEntries(Object.entries(F).filter(([k]) => k !== 'R.wasm')))};z['R.wasm']="${F['R.wasm']}";const RF={},q=[];self.onmessage=e=>q.push(e);for(const k in z){const u=Uint8Array.from(atob(z[k]),c=>c.charCodeAt(0));RF[k]=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());z[k]=null}(${rShim})(RF);self.onmessage=null;self.RUN(RF['webr-worker.js']);for(const e of q)self.onmessage?.(e)})()`;
  window.RF = null; return new Worker(URL.createObjectURL(new Blob([start], {type:'text/javascript'})));
};
const Rlang = {
  p:null, busy:Promise.resolve(),
  boot(say) { return this.p ||= (async () => { say('Starting R. The first time takes a few seconds.'); try { if (!window.RF) for (const f of ['webr', 'files', 'wasm']) await addScript(`rlang/${f}.js`); } catch (e) { window.RF = null; throw e; } const {WebR, ChannelType} = window.WebRLib, w = new WebR({baseUrl:'https://r.local/', channelType:ChannelType.PostMessage, interactive:false}), old = console.warn; console.warn = () => {}; try { await Promise.race([w.init(), new Promise((_, no) => setTimeout(() => no(Error('timeout')), 9e4))]); } finally { console.warn = old; } this.w = w; return w; })().catch(e => { this.p = null; throw e; }); },
  async run(code, {say = () => {}} = {}) {
    let w; try { w = await this.boot(say); } catch (e) { return {load:e.message, out:'', err:''}; } say('Running.');
    const s = await new w.Shelter(); try { const r = await Promise.race([s.captureR(code, {withAutoprint:true, captureStreams:true, throwJsException:true, captureConditions:false, captureGraphics:{width:560, height:380}, env:await s.evalR('new.env()')}), new Promise((_, no) => setTimeout(() => no(Error('Stopped after 60 seconds. Is there a loop that never ends?')), 6e4))]); const T = k => r.output.filter(o => typeof o.data === 'string' && (o.type === 'stderr') === k).map(o => o.data).join('\n'), bad = T(true); return {out:T(false) + (/^Error/m.test(bad) ? '' : (bad ? '\n' + bad : '')), err:/^Error/m.test(bad) ? bad : '', img:r.images || []}; }
    catch (e) { const m = String(e.message || e); if (/^Stopped/.test(m)) { this.w.close?.(); this.p = null; } return {out:'', err:m}; } finally { s.purge().catch(() => {}); }
  }
};
/* JavaScript: console.log is shown, five seconds at most, no access to the page */
const runJS = code => new Promise(ok => { const src = `const o=[];const f=x=>typeof x==='string'?x:x instanceof Error?String(x):typeof x==='function'?String(x):x instanceof Map?'Map '+JSON.stringify([...x]):x instanceof Set?'Set '+JSON.stringify([...x]):x===undefined?'undefined':typeof x==='number'||typeof x==='bigint'?String(x):JSON.stringify(x);console.log=(...a)=>o.push(a.map(f).join(' '));self.fetch=undefined;self.importScripts=undefined;const say=postMessage.bind(self);(async()=>{\n${code}\n})().then(()=>'',x=>String(x)).then(err=>setTimeout(()=>say({out:o.join('\\n'),err}),${code.includes('setTimeout') ? 1200 : 0}))`, w = new Worker(URL.createObjectURL(new Blob([src], {type:'text/javascript'}))), t = setTimeout(() => { w.terminate(); ok({out:'', err:'Stopped after 5 seconds. Is there a loop that never ends?'}); }, 5000), end = r => { clearTimeout(t); w.terminate(); ok(r); }; w.onmessage = e => end(e.data); w.onerror = e => { e.preventDefault(); end({out:'', err:e.message.replace(/^Uncaught /, '')}); }; });
