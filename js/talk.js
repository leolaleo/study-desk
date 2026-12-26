/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The built-in voice: speaks and listens on this computer, without the internet and without any service.
   Speaking is Piper, listening is a streaming recogniser, both run by sherpa-onnx in background workers. The packed files are in voice/. */
'use strict';
/* This function runs inside the workers. */
function voiceWorker() {
  const M = {print() {}, printErr() {}}; let tts = {}, rec = null, st = null, last = '';
  const put = (p, buf) => { const d = p.split('/'); d.pop(); let at = ''; for (const x of d) { at += '/' + x; try { M.FS.mkdir(at); } catch {} } M.FS.writeFile('/' + p, new Uint8Array(buf)); };
  onmessage = async ({data:d}) => {
    try {
      if (d.wasm) { M.wasmBinary = new Uint8Array(d.wasm); await SherpaModule(M); delete M.wasmBinary; }
      if (d.files) for (const [n, b] of Object.entries(d.files)) put(n, b);
      if (d.dict) for (const [n, b] of Object.entries(d.dict)) put('say/' + n, Uint8Array.from(atob(b), c => c.charCodeAt(0)));
      if (d.voice) {
        const v = d.voice; tts[v] = SherpaTTS.createOfflineTts(M, {offlineTtsModelConfig:{offlineTtsVitsModelConfig:{model:`/${v}.onnx`, lexicon:'', tokens:`/${v}.txt`, dataDir:'/say', noiseScale:.75, noiseScaleW:.9, lengthScale:1}, numThreads:1, debug:0, provider:'cpu'}, ruleFsts:'', ruleFars:'', maxNumSentences:1, silenceScale:.2});
        M.FS.unlink(`/${v}.onnx`);
      }
      if (d.hear) {
        rec = SherpaASR.createOnlineRecognizer(M, {featConfig:{sampleRate:16000, featureDim:80}, modelConfig:{transducer:{encoder:'/hear-encoder.onnx', decoder:'/hear-decoder.onnx', joiner:'/hear-joiner.onnx'}, paraformer:{encoder:'', decoder:''}, zipformer2Ctc:{model:''}, tokens:'/hear.txt', numThreads:1, provider:'cpu', debug:0, modelType:'', modelingUnit:'', bpeVocab:''}, decodingMethod:'greedy_search', maxActivePaths:4, enableEndpoint:1, rule1MinTrailingSilence:20, rule2MinTrailingSilence:20, rule3MinUtteranceLength:300, hotwordsFile:'', hotwordsScore:1.5, ruleFsts:'', ruleFars:''});
        for (const n of ['encoder', 'decoder', 'joiner']) M.FS.unlink(`/hear-${n}.onnx`); st = rec.createStream();
      }
      if (d.ask) { postMessage({ok:d.ask}); return; }
      if (d.text) { const a = tts[d.v].generate({text:d.text, sid:d.sid, speed:d.speed}); postMessage({id:d.id, wave:a.samples, rate:a.sampleRate}, [a.samples.buffer]); return; }
      if (d.reset) { st.free(); st = rec.createStream(); last = ''; return; }
      if (d.sound) { st.acceptWaveform(16000, d.sound); while (rec.isReady(st)) rec.decode(st); const t = rec.getResult(st).text; if (t !== last) { last = t; postMessage({heard:t, n:d.n}); } else postMessage({n:d.n}); }
    } catch (e) { postMessage({fail:String(e && e.message || e), ask:d.ask, id:d.id}); }
  };
}
/* Files of the voice folder. The online page has none, so everything there falls back to other voices. */
const VPack = {
  index:null,
  async has() { if (this.index === null) { try { await addScript('voice/index.js'); this.index = window.VOICE_INDEX || false; } catch { this.index = false; } } return !!this.index; },
  /* the ear and the mouth start at the same time and share files, so each part is read once and handed to both */
  busy:{}, part(js) { return this.busy[js] ||= addScript('voice/' + js).then(() => { const b = Pack.got[js]; delete Pack.got[js]; delete this.busy[js]; return b; }, e => { delete this.busy[js]; throw e; }); },
  async file(name) {
    const parts = []; for (const js of this.index[name]) { const b = atob(await this.part(js)); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); parts.push(u); }
    return new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
};
async function voiceEngine() {
  const src = new Blob([await VPack.file('engine.js'), `\n;(${voiceWorker})();`], {type:'text/javascript'}), w = new Worker(URL.createObjectURL(src)); let n = 0; const wait = {};
  w.onmessage = ({data:d}) => { const k = d.ok || d.ask; if (k && wait[k]) { d.fail ? wait[k][1](Error(d.fail)) : wait[k][0](); delete wait[k]; } else w.on?.(d); }; w.onerror = e => { for (const k in wait) { wait[k][1](Error(e.message)); delete wait[k]; } };
  w.call = (m, t = []) => new Promise((ok, no) => { m.ask = ++n; wait[n] = [ok, no]; w.postMessage(m, t); });
  await w.call({wasm:await VPack.file('engine.wasm')}); return w;
}
