/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The search behind the teacher. It works without any language model.
   It finds the right lesson for a question, picks the best passage, and notices when a question is about something else.

   The way of a question:
     1. words       cut the text into words, bring them to a common form (stem)
     2. spelling    repair small typing mistakes with the edit distance
     3. names       is there the name of something that has a lesson, such as "left join"?
     4. score       BM25 for every lesson, plus bonuses for names
     5. passages    the best 14 lessons are read again, passage by passage
     6. confidence  how much of the question does the best lesson cover?

   How good it is, and what each part is worth, is measured in evaluation/. The tests are in tools/test-search.js. */
'use strict';

/* Questions people ask in their own words, and the lesson that answers them. */
const FAQ = [
  [/\bl1\b.{1,12}\bl2\b/i, 'regularisation'],
  [/(what('s| is)|explain|how does) (a |an |the )?rag\b/i, 'rag'],
  [/quantum comput/i, 'cs-quantum'],
  [/\bshap(ley)?\b/i, 'm-shap'],
  [/confusion matri/i, 'm-confusion'],
  [/(what('s| is| are)|explain) (a |an |the )?tokens?\b/i, 'g-tokens1'],
  [/(what('s| is| are)|explain) (a |an |the )?embeddings?\b\W*$/i, 'embeddings'],
  [/(what('s| is| are)|explain) (a |an |the )?generators?\b\W*$/i, 'py-generators'],
  [/what('s| is) (a |an )?a ?\/? ?b test/i, 'abtest'],
  [/what('s| is) (a |an )?ctes?\b/i, 's-cte'],
  [/what('s| is| does)? (is )?big.?o\b|big.?o notation/i, 'py-bigo'],
  [/(what is|explain) k.?means/i, 'clustering'],
  [/(is|when) (the )?accuracy/i, 'metrics-class'],
  [/how (does|do) (chat ?gpt|gpt|claude|gemini|llama|copilot|an? llm|llms|large language models?)\b.*\b(work|answer|think)/i, 'llm-basics'],
  [/sort .{0,12}(list|dict|numbers|words|names)/i, 'py-sort'],
  [/(remove|drop|delete|find|handle) (the )?duplicates?(?!.*(list|sql|string|array))/i, 'cleaning'],
  [/(compare|test|differ).{0,15}(two|2) (groups|means|averages|samples)/i, 'hypothesis'],
  [/^.{0,20}what('?s| is| are) (an? )?(ai )?agents?[?. ]*$/i, 'agents'],
  [/(cost|price|expensive|cheap).{0,30}(llm|language model|chat ?gpt|token|api)/i, 'token-cost'],
  [/(what('?s| is)|explain|tell me about) deep learning/i, 'perceptron'],
  [/(what('?s| is| are)|explain|tell me about) (a )?neural net/i, 'perceptron'],
  [/(which|what|good|best|right|choose|pick).{0,20}learning rate|^(?!.*(boost|tree|schedule|warm)).*learning rate/i, 'gradients'],
  [/(bad|worse|poor|fails?|terrible|low|not (work|good|well)).{0,30}(new|unseen|real|test|other) (data|cases|customers|examples)|too good to be true/i, 'bias-variance'],
  [/(put|bring|get|deploy|release|ship).{0,25}model.{0,25}(production|live|online|server|users)?$|deploy.{0,12}model/i, 'deployment'],
  [/(which|what|choose|pick|right|best) (model|algorithm)\b(?!.*(llm|language|is a))/i, 'baseline'],
  [/why.{0,20}(split|hold out|test set|training set)/i, 'splits'],
  [/(join|combine|connect|put together).{0,15}(two )?(tables|sql)/i, 'sql-joins'],
  [/(join|merge|combine).{0,20}(data ?frames?|pandas)/i, 'merge-deep'],
  [/(missing|empty|null|nan).{0,12}(values?|data|cells?|entries)/i, 'missing'],
  [/(speed|make).{0,15}(sql|query|queries).{0,10}(faster|quick|up)?|slow quer/i, 'sql-index'],
  [/where (do|should|can) (i|we) (start|begin)|how (do|should) i (start|begin)/i, 'py-start'],
  [/what is (machine learning|ml|ai|artificial intelligence)\??$/i, 'what-ml'],
  [/(machine|ai|ml).{0,10}(vs|versus|and|between).{0,20}(deep learning|dl)/i, 'what-ml'],
];

/* Words that carry no meaning for the search. */
const STOP_WORDS = `
  a an the is are was were be been am do does did done can could would should shall will may might must i you he she it we they me my your our their its
  this that these those there here of in on at to for from by with about into over under as and or but not no so if then than just please tell explain
  describe show give know want need like let lets get got go going say said mean means meaning definition define what whats which who whom whose why how
  when where some any more most much many very really also again still actually basically exactly thing things stuff one use used using work works
  working make makes made understand learn learning_ help question questions answer example examples simple simply simpler easy easier short detail
  details deep deeper word words way ways hey hi hello ok okay um uh yes yeah grace sam meera arjun teacher difference between compare compared versus
  vs better best good bad happen happens called first second new look see think right sure thanks thank whole little bit idea ideas important real life
  concept topic kind sort type types something anything everything quiz practice practise exercise exercises problems too small large big high low good
  dont cant isnt wont didnt doesnt im ive youre arent wasnt couldnt shouldnt wouldnt havent hasnt id ill lot lots okay ever always never maybe`.trim().split(/\s+/);

/* How people (and speech recognition) say things, and how the lessons write them. */
const SAME_WORDS = [
  [/\bpie ?torch\b|\bpi torch\b/g, 'pytorch'],
  [/\bnum ?(pie|pi)\b/g, 'numpy'],
  [/\bpandas?\b/g, 'pandas'],
  [/\bsequel\b/g, 'sql'],
  [/\bjason\b/g, 'json'],
  [/\blaura\b/g, 'lora'],
  [/\bo ?llama\b/g, 'ollama'],
  [/\bx ?g ?boost\b|\bex gee boost\b/g, 'xgboost'],
  [/\b(large )?language models?\b|\bl l ms?\b/g, 'llm'],
  [/\bchat ?gpt\b/g, 'llm chatgpt'],
  [/\bneural nets?\b/g, 'neural network'],
  [/\bp[- ]?values?\b/g, 'p value'],
  [/\bk[- ]?means?\b/g, 'k means'],
  [/\bknn\b|\bk nearest neighbou?rs?\b/g, 'k nearest neighbours'],
  [/\bpca\b/g, 'pca principal component'],
  [/\bsvms?\b/g, 'svm support vector'],
  [/\bcnns?\b/g, 'cnn convolution'],
  [/\brnns?\b/g, 'rnn recurrent'],
  [/\bb i a s\b/g, 'bias'],
  [/\bdecent\b/g, 'descent'],
  [/\bneighbor/g, 'neighbour'],
  [/\bnormaliz/g, 'normalis'],
  [/\bregulariz/g, 'regularis'],
  [/\bstandardiz/g, 'standardis'],
  [/\btokeniz/g, 'tokenis'],
  [/\bquantiz/g, 'quantis'],
  [/\boptimiz/g, 'optimis'],
  [/\bvectoriz/g, 'vectoris'],
  [/\bgeneraliz/g, 'generalis'],
  [/\bcolor\b/g, 'colour'],
  [/\bab[- ]?test/g, 'a b test'],
];

/* All numbers of the search in one place. They were chosen on the "dev" half of the questions, see evaluation/. */
const SEARCH = {
  weight:{title:6, keyword:4, word:3, heading:2, meaning:.7, passage:.6, picture:.3},  // how much a word counts, by the place where it stands
  fields:{k:1.2, b:.6},          // BM25 over the weighted words
  plain:{k:1.5, b:.6},           // BM25 over the plain words, for longer questions only
  reread:14,                     // so many lessons are read again, passage by passage
  name:{short:1.5, long:.45},    // the bonus for a name, in a bare name and in a longer question
  passage:{short:.5, long:1},    // the bonus for the best passage
  sameSubject:14,                // "in SQL" asks for a lesson about SQL
};
const HOME_OF = {r:['r'], python:['python'], sql:['sql'], pandas:['data'], numpy:['data']};
const OFF_TOPIC = [/\b(recommend|suggest|know)\b.{0,15}\b(film|movie|song|novel|restaurant|joke)\b/i,
  /\b(black holes?|lose weight|(what|who) is (love|god|life)|(cook|bake|boil|fry) (a |an |some |the )?\w+|horoscope|football|cricket|girlfriend|boyfriend)\b/i];

/* One word in one lesson, in the way of BM25. More hits help less and less (k), long lessons get a small handicap (b). */
const bm25 = (count, length, average, {k, b}) => count * (k + 1) / (count + k * (1 - b + b * length / average));
const sum = list => list.reduce((a, b) => a + b, 0);
const count = (map, key, by = 1) => map.set(key, (map.get(key) || 0) + by);
const byScore = (a, b) => b.s - a.s;

const Memory = {
  STOP:new Set(STOP_WORDS), SAME:SAME_WORDS,

  /* ---------- 1. words ---------- */
  stem(w) {
    if (w.length < 5) return w.length > 3 ? w.replace(/([^su])s$/, '$1') : w;
    w = w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/([^su])s$/, '$1');
    const v = w.replace(/(ing|ed|ly)$/, '').replace(/^(.{5,})ment$/, '$1');
    return (v.length > 3 && v !== w ? v.replace(/([bdglmnprt])\1$/, '$1') : w).replace(/e$/, '');
  },
  norm(t) {
    t = plain(String(t)).toLowerCase().replace(/[’']s\b/g, '').replace(/[’']/g, '');
    for (const [from, to] of this.SAME) t = t.replace(from, to);
    return t.replace(/[^a-z0-9+#]+/g, ' ').trim();
  },
  toks(t) { return this.norm(t).split(' ').filter(Boolean).map(w => this.stem(w)); },

  /* ---------- the index ---------- */
  build() {
    if (this.ready) return; this.ready = true;
    this.df = new Map();       // word -> in how many lessons it stands
    this.strong = new Map();   // word -> in how many lessons it is important (title, keyword, heading, bold)
    this.terms = new Map();    // name -> the lessons that explain it
    this.stopS = new Set([...this.STOP].map(w => this.stem(w)));
    this.docs = LESSONS.map(l => this.readLesson(l));
    this.by = Object.fromEntries(this.docs.map(d => [d.l.id, d]));
    this.avg = sum(this.docs.map(d => d.len)) / this.docs.length;
    this.words = sum(this.docs.map(d => d.words)) / this.docs.length;
    this.voc = [...this.strong.keys()].filter(w => w.length > 4);   // the words that a typing mistake can be repaired to
  },
  /* the parts of a lesson that can be an answer */
  passages(l) {
    const g = l.g || {}, blocks = kind => l.blocks.filter(b => b.t === kind).map(b => b.x);
    const paragraphs = blocks('p').flatMap(x => x.split(/(?<=[.!?])\s+(?=\*\*[^*]+\*\*:)/));
    const list = [
      {x:l.big, k:'big'},
      ...paragraphs.map(x => ({x:plain(x), k:'p'})),
      ...(g.s || []).map(x => ({x:plain(x), k:'step'})),
      ...blocks('trap').map(x => ({x:plain(x), k:'trap'})),
      ...blocks('like').map(x => ({x:plain(x), k:'like'})),
      {x:plain(l.ask.a), q:plain(l.ask.q), k:'ask'},
      ...l.qs.map(q => ({x:plain(q.why), q:plain(q.q), a:plain(q.right), k:'q'})),
      ...(g.u ? [{x:plain(g.u), k:'use'}] : [])];
    for (const p of list) p.t = this.toks((p.q ? p.q + ' ' + p.a + ' ' : '') + p.x);
    return list;
  },
  readLesson(l) {
    const g = l.g || {}, wordList = g.w || [], headings = l.blocks.filter(b => b.t === 'h').map(b => b.x), pass = this.passages(l), W = SEARCH.weight;

    /* weighted words: a word in the title counts more than one in the text */
    const f = new Map(), add = (t, by) => this.toks(t).forEach(w => count(f, w, by));
    add(l.title, W.title); l.kw.forEach(k => add(k, W.keyword));
    wordList.forEach(([word, meaning]) => { add(word, W.word); add(meaning, W.meaning); });
    headings.forEach(h => add(h, W.heading));
    pass.forEach(p => add((p.q || '') + ' ' + p.x, W.passage));
    add(g.i || '', W.picture);

    /* plain words: each one counts once */
    const n = new Map();
    for (const t of [l.title, l.kw.join(' '), ...wordList.flat(), g.i || '', ...headings]) this.toks(t).forEach(w => count(n, w));
    for (const p of pass) p.t.forEach(w => count(n, w));

    /* important words */
    const strong = new Set(), important = t => this.toks(t).forEach(w => { if (!this.stopS.has(w)) strong.add(w); });
    important(l.title); l.kw.forEach(important); wordList.forEach(([word]) => important(word)); headings.forEach(important);
    this.readNames(l, important);

    for (const w of f.keys()) count(this.df, w);
    strong.forEach(w => count(this.strong, w));
    return {l, f, n, strong, pass, words:sum([...n.values()]), len:sum([...f.values()]), tk:this.toks(l.title).join(' ')};
  },
  /* the names that this lesson explains, with their weight and, if there is one, their meaning */
  readNames(l, important) {
    const name = (text, meaning, w) => {
      const key = this.toks(text).join(' '), parts = key.split(' ');
      if (key.length < 2 || parts.length > 6 || !meaning && parts.every(x => this.stopS.has(x))) return;
      if (!this.terms.has(key)) this.terms.set(key, []);
      this.terms.get(key).push({l, def:meaning, w, name:text});
    };
    (l.g?.w || []).forEach(([word, meaning]) => name(word, meaning, 3));
    name(l.title, '', 6); l.title.split(/,| and |:|\(|\)/).forEach(x => name(x, '', 4));
    l.kw.forEach((k, i) => name(k, '', i < 3 ? 4.5 : 2.5));
    for (const b of l.blocks) if (b.t === 'p') for (const [, bold, colon, rest] of b.x.matchAll(/\*\*([^*]+)\*\*(:?)\s*([^*]*)/g)) {
      important(bold);
      const meaning = rest.split(/(?<=[.!?])\s/)[0].replace(/[,;:]\s*$/, '').trim();
      name(bold, colon && meaning.length > 12 ? meaning : '', 2.6);
    }
  },
  /* a rare word says more about a question than a common one */
  idf(w) { const n = this.docs.length, d = this.df.get(w) || 0; return Math.log(1 + (n - d + .5) / (d + .5)); },

  /* ---------- 2. spelling ---------- */
  /* the words of a question, with small typing and hearing mistakes repaired */
  fix(text) {
    this.build(); const t = this.toks(text), out = [];
    for (let i = 0; i < t.length; i++) {
      const joined = t[i + 1] && t[i] + t[i + 1];                                        // "over fitting" -> "overfitting"
      if (joined && this.strong.has(joined) && !this.strong.has(t[i])) { out.push(joined); i++; continue; }
      const known = this.stopS.has(t[i]) || this.df.has(t[i]);
      out.push(known ? t[i] : this.near(t[i]) || t[i]);
    }
    return out;
  },
  /* the closest important word: one mistake is allowed, two in words of more than seven letters. The first letter must be right */
  near(w) {
    if (w.length < 5) return '';
    let best = '', most = w.length > 7 ? 2 : 1;
    for (const v of this.voc) if (Math.abs(v.length - w.length) <= most && v[0] === w[0]) { const d = this.far(v, w); if (d <= most) { most = d - .5; best = v; } }
    return best;
  },
  /* how many mistakes lie between two words: a letter too many, missing, wrong, or two letters swapped (Damerau and Levenshtein) */
  far(a, b) {
    let above = [...Array(b.length + 1).keys()], above2 = null;
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(above[j] + 1, row[j - 1] + 1, above[j - 1] + (a[i - 1] !== b[j - 1]));
        const swapped = above2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
        if (swapped) row[j] = Math.min(row[j], above2[j - 2] + 1);
      }
      above2 = above; above = row;
    }
    return above[b.length];
  },

  /* ---------- 3. names ---------- */
  /* the longest name in the question that has a lesson or an explanation */
  named(q) {
    let best = null;
    for (let n = Math.min(6, q.length); n > 0; n--) for (let i = 0; i + n <= q.length; i++) {
      const k = q.slice(i, i + n).join(' '), a = this.terms.get(k);
      if (!a || n === 1 && (this.stopS.has(k) || k.length < 2)) continue;
      const s = n * 10 + Math.max(...a.map(x => x.w)) + this.idf(q[i]) + this.idf(q[i + n - 1]);
      if (!best || s > best.s) best = {s, k, a, i, n};
    }
    return best;
  },
  /* the words that carry the question: no stop words, except inside a name */
  key(all, nm) { return all.filter((w, i) => !this.stopS.has(w) || nm && i >= nm.i && i < nm.i + nm.n); },
  nameBonus(nm) {
    const bonus = new Map();
    for (const x of nm?.a || []) bonus.set(x.l.id, Math.max(bonus.get(x.l.id) || 0, x.w * (nm.n > 1 ? 1.6 : 1)));
    return bonus;
  },

  /* ---------- 4. score ---------- */
  /* how well the words of the question fit one lesson, and how much of the question it covers */
  match(d, words, all, bare) {
    let s = 0, covered = 0, important = 0;
    for (const w of words) {
      const weighted = d.f.get(w), often = bare ? 0 : d.n.get(w), idf = this.idf(w);
      if (often) s += idf * bm25(often, d.words, this.words, SEARCH.plain);
      if (weighted) s += idf * bm25(weighted, d.len, this.avg, SEARCH.fields);
      if (d.strong.has(w)) { covered += idf; important += idf; } else if (weighted) covered += idf * .35;
    }
    return {l:d.l, s, c:Math.min(1, covered / all), h:important / all};
  },
  /* a bare name wants the first lesson about it, and not a special case for experts */
  firstLesson(l, home) {
    const extra = /^(d|s|st|m|b|n|g|p|vi|ma|pr)-/.test(l.id) ? 5 : /^(r|mo)-/.test(l.id) && !home.includes(l.track) ? 9 : 0;
    return (2 - l.level) * .7 - extra;
  },

  /* ---------- all steps together ---------- */
  /* Which lessons fit, best first. sure = how much of the question the best one covers, from 0 to 1.
     There are two kinds of questions. A bare name ("what is a left join") wants the lesson of that name, so names, titles and first lessons count more.
     A longer question describes something: there the plain words of the lesson decide. The first version gave the bonuses to both, and lost to plain BM25. */
  find(text) {
    text = String(text);
    const lang = (text.toLowerCase().match(/\b(?:in|with|using) (python|sql|pandas|numpy|sklearn|scikit.?learn|pytorch|r|javascript|bash|c\+\+)(?![\w])/) || [])[1], home = HOME_OF[lang] || [];
    const asked = home.length && !/what is|explain/i.test(text) ? text.replace(new RegExp('\\b(in|with|using) ' + lang + '\\b', 'i'), ' ') : text;

    const raw = this.fix(asked), nm = this.named(raw), q = this.key(raw, nm), all = sum(q.map(w => this.idf(w))) || 1;
    const bare = !!nm && q.length <= nm.n, size = bare ? 'short' : 'long', bonus = this.nameBonus(nm), words = new Set(q);

    const top = this.docs.map(d => {
      const r = this.match(d, words, all, bare), hit = r.s;
      r.s += (bonus.get(d.l.id) || 0) * SEARCH.name[size];
      if (hit) r.s += home.includes(d.l.track) * SEARCH.sameSubject + (bare ? this.firstLesson(d.l, home) : 0);
      return r;
    }).sort(byScore);

    for (const r of top.slice(0, SEARCH.reread)) r.s += (this.pick(r.l, q, 1)[0]?.s || 0) * SEARCH.passage[size];
    top.sort(byScore);

    let sure = this.confidence(text, q, nm, top[0]);
    const known = this.knownQuestion(text, raw);
    if (known) { top.sort((a, b) => (b.l.id === known[1]) - (a.l.id === known[1])); sure = 1; }
    const nameFits = nm && nm.a.some(x => x.l === top[0].l);
    return {q, top, best:top[0], sure, nm:known && !nameFits ? null : nm, faq:known};
  },
  /* a question that contains a whole title, or one from the list at the top */
  knownQuestion(text, raw) {
    const whole = ` ${this.toks(text).join(' ')} | ${raw.join(' ')} `;
    const title = this.docs.filter(d => d.tk.includes(' ') && whole.includes(` ${d.tk} `)).sort((a, b) => b.tk.length - a.tk.length)[0];
    return title ? [0, title.l.id] : FAQ.find(x => x[0].test(text));
  },

  /* ---------- 6. confidence ---------- */
  /* The teacher answers only from .45 on. Below that she says that it is not on the desk. */
  confidence(text, q, nm, best) {
    if (OFF_TOPIC[0].test(text) || OFF_TOPIC[1].test(text) && !/prompt|data|model|predict|sql|python/i.test(text)) return 0;
    let sure = q.length ? best.c : 0;
    const explains = nm && nm.a.some(x => x.w >= 2.6 && x.l === best.l), special = nm && (nm.n > 1 || nm.k.split(' ').some(w => this.idf(w) > 3.4));
    if (explains && special) sure = Math.max(sure, .5);
    const strange = q.filter(w => !this.strong.has(w)).length, familiar = q.filter(w => this.by[best.l.id].strong.has(w)).length;
    const mostlyStrange = strange && strange >= familiar, oneWeakWord = q.length === 1 && !(nm && nm.n === 1 && nm.a.some(x => x.w >= 2.5));
    return mostlyStrange || oneWeakWord ? sure * .6 : sure;
  },

  /* ---------- 5. passages ---------- */
  /* the passages of one lesson that answer the question best */
  pick(l, q, n = 2, kinds) {
    const title = new Set(this.toks(l.title)), words = new Set(q);
    return this.by[l.id].pass.filter(p => !kinds || kinds.includes(p.k)).map(p => {
      const t = new Set(p.t); let s = 0;
      for (const w of words) if (t.has(w)) s += this.idf(w) * (title.has(w) ? .4 : 1);    // words of the title stand everywhere in the lesson
      const kind = p.k === 'ask' ? .75 : p.k === 'q' ? .9 : 1, short = Math.min(1, 14 / (8 + p.t.length / 5) + .3);
      return {...p, s:s * kind * short};
    }).filter(p => p.s > 0).sort(byScore).slice(0, n);
  },
  /* what a word means, in the lesson it fits best */
  define(nm, prefer) { return nm?.a.filter(x => x.def).sort((x, y) => (y.l.id === prefer) - (x.l.id === prefer) || y.w - x.w)[0] || null; }
};
