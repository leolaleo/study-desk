/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Where answers for the prompt lab come from. Offline: a small language model inside this project (llm/), or Ollama.
   Online: the model of the website, the model inside Chrome, or a service you have a key for. Keys stay in this browser and go only to that service. */
'use strict';
const LP = {}; window.LLMPACK = (k, i, b) => { (LP[k] ||= [])[i] = b; };
const SERVICES = {
  openai:{n:'OpenAI', url:'https://api.openai.com/v1', get:'https://platform.openai.com/api-keys', like:/^gpt-.*(mini|nano)|^gpt-/}, anthropic:{n:'Anthropic (Claude)', url:'https://api.anthropic.com/v1', get:'https://console.anthropic.com/settings/keys', like:/haiku|sonnet/}, google:{n:'Google Gemini', url:'https://generativelanguage.googleapis.com/v1beta/openai', get:'https://aistudio.google.com/apikey', like:/flash/}, groq:{n:'Groq', url:'https://api.groq.com/openai/v1', get:'https://console.groq.com/keys', like:/llama|gpt/}, mistral:{n:'Mistral', url:'https://api.mistral.ai/v1', get:'https://console.mistral.ai/api-keys', like:/small/}, openrouter:{n:'OpenRouter', url:'https://openrouter.ai/api/v1', get:'https://openrouter.ai/keys', like:/:free/}
};
const LLM = {
  /* the settings for the missions, the same in the lab and in evaluation/run_prompts.py. The tiny model stops earlier, because it repeats itself */
  mission:e => ({temp:.3, max:e === 'small' ? 200 : 500}),
  w:null, key:load('desk.key', {}), models:{},
  /* which engines can be used here, best first */
  async list() {
    const o = []; if (!LOCAL) { if (sample) o.push(['host', 'The model of this website', 'In this page, with your account']); } else { if (sample) o.push(['ollama', `Ollama: ${S.set.model}`, 'On your computer, without the internet']); if (!onPhoneFile()) o.push(['small', 'Small model inside this page', 'SmolLM2 with 135 million weights. Works without the internet. It is often wrong']); }
    if ('LanguageModel' in self) try { const a = await LanguageModel.availability(); if (a !== 'unavailable') o.push(['chrome', 'Gemini Nano in Chrome', a === 'available' ? 'On your computer' : 'Chrome loads it once, a few gigabytes']); } catch {}
    if (LOCAL) for (const k in SERVICES) if (this.key[k]?.k) o.push([k, `${SERVICES[k].n}: ${this.key[k].m || 'choose a model'}`, 'Online, with your key']); return o;
  },
  async loadSmall(say) {
    return this.w ||= (async () => {
      say('Waking the small model. The first time takes some seconds.'); await addScript('llm/index.js'); await addScript('llm/wllama.js'); await addScript('llm/wasm.js'); for (let i = 0; i < window.LLM_PARTS; i++) { await addScript(`llm/model-${i}.js`); say(`Waking the small model: ${Math.round((i + 1) / window.LLM_PARTS * 80)}%`); }
      const un = b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); return u; }, gun = b => new Response(new Blob(b).stream().pipeThrough(new DecompressionStream('gzip'))).blob(), wasm = URL.createObjectURL(new Blob([await (await gun([un(LP.wasm[0])])).arrayBuffer()], {type:'application/wasm'})), model = await gun(LP.model.map(un)); delete LP.wasm; delete LP.model;
      const w = new window.WllamaClass({default:wasm, 'single-thread/wllama.wasm':wasm, 'multi-thread/wllama.wasm':wasm}, {suppressNativeLog:true}); await w.loadModel([model], {n_ctx:3072, n_threads:1}); return w;
    })().catch(e => { this.w = null; throw e; });
  },
  async run({engine, system, prompt, temp = .3, rep = 1.02, max = 320, onText = () => {}, say = () => {}, signal}) {
    const msgs = [...(system ? [{role:'system', content:system}] : []), {role:'user', content:prompt}], t0 = performance.now(), done = (text, n) => ({text:text.trim(), ms:performance.now() - t0, tokens:n || Math.round(text.length / 4)});
    if (engine === 'small') { const w = await this.loadSmall(say); say('Writing.'); let text = '', n = 0; const it = await w.createChatCompletion({messages:msgs, max_tokens:max, temperature:temp, top_p:.9, repeat_penalty:rep, stream:true, abortSignal:signal}); for await (const c of it) { const d = c.choices?.[0]?.delta?.content ?? ''; if (d) { text += d; n++; onText(text); } if (signal?.aborted) break; } return done(text, n); }
    if (engine === 'host' || engine === 'ollama') { say('Writing.'); const r = await sample(engine === 'host' ? [{role:'user', content:system ? `<rules>\n${system}\n</rules>\n\n${prompt}` : prompt}] : msgs, {cache:false, signal, onText:({text}) => onText(text)}); return done(r.text); }
    if (engine === 'chrome') { say('Writing.'); const s = await LanguageModel.create({...(system ? {initialPrompts:[{role:'system', content:system}]} : {}), monitor:m => m.addEventListener('downloadprogress', e => say(`Chrome is loading the model: ${Math.round(e.loaded * 100)}%`)), signal}); let text = ''; for await (const c of s.promptStreaming(prompt, {signal})) { text = c.startsWith(text) && text ? c : text + c; onText(text); } s.destroy?.(); return done(text); }
    const S0 = SERVICES[engine], K = this.key[engine]; if (!K?.k) throw Error('No key for this service yet.'); say('Writing.'); const anth = engine === 'anthropic';
    const r = await fetch(S0.url + (anth ? '/messages' : '/chat/completions'), {method:'POST', signal, headers:{'content-type':'application/json', ...(anth ? {'x-api-key':K.k, 'anthropic-version':'2023-06-01', 'anthropic-dangerous-direct-browser-access':'true'} : {authorization:'Bearer ' + K.k})}, body:JSON.stringify(anth ? {model:K.m, max_tokens:max, ...(system ? {system} : {}), messages:msgs.filter(m => m.role !== 'system')} : {model:K.m, messages:msgs})});
    const j = await r.json().catch(() => ({})); if (!r.ok) throw Error(j.error?.message || j[0]?.error?.message || `The service answered with error ${r.status}.`); const text = anth ? (j.content || []).map(c => c.text || '').join('') : j.choices?.[0]?.message?.content || ''; onText(text); return done(text, j.usage?.output_tokens || j.usage?.completion_tokens);
  },
  /* ask the service which models this key may use */
  async names(k) { const S0 = SERVICES[k], r = await fetch(S0.url + '/models', {headers:k === 'anthropic' ? {'x-api-key':this.key[k].k, 'anthropic-version':'2023-06-01', 'anthropic-dangerous-direct-browser-access':'true'} : {authorization:'Bearer ' + this.key[k].k}}); if (!r.ok) throw Error(r.status === 401 || r.status === 403 ? 'This key is not accepted.' : `The service answered with error ${r.status}.`); const l = ((await r.json()).data || []).map(m => m.id.replace(/^models\//, '')).filter(m => !/embed|tts|whisper|audio|image|dall|moderation|realtime|transcribe|veo|imagen|aqa/i.test(m)); return this.models[k] = l; }
};
const onPhoneFile = () => !!document.querySelector('script[data-file]') && !document.querySelector('script[data-file="llm/index.js"]');
