/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* The teacher without any AI. She knows every lesson on this site, keeps track of what you talked about,
   answers in small turns like a person, and says so honestly when a question is about something else. */
'use strict';
const ends = t => { t = plain(t).trim(); return /[.!?:]$/.test(t) ? t : t + '.'; };
const cap = t => t ? t[0].toUpperCase() + t.slice(1) : t;
let turnNo = 0; const oneOf = (...a) => a[turnNo++ % a.length];
/* "What machine learning is" -> "what machine learning is", but SQL and Python keep their capitals */
const NAMES = /^(I|Python|Pandas|NumPy|Bayes|Git|Docker|Kubernetes|Pascal|Markov|Spark|Airflow|Gauss|Poisson|Transformers?|PyTorch|Excel|Tableau|Simpson|Polars|Monte|Bayesian|Shapley|Kafka)\b/;
const name = l => { const t = l.title.replace(/:.*/, '').replace(/[?.!]+$/, ''); return NAMES.test(t) || /^[A-Z]{2}|^\S*\S[A-Z]/.test(t) ? t : t[0].toLowerCase() + t.slice(1); };
const isPhrase = l => /^(what|how|why|when|where|which)\b/i.test(l.title);
const parts = l => ({ps:l.blocks.filter(b => b.t === 'p').map(b => ends(b.x)), like:l.blocks.find(b => b.t === 'like'), trap:l.blocks.find(b => b.t === 'trap'), code:l.blocks.filter(b => b.t === 'code')});
/* everything a lesson says, in the order it should be told when somebody wants the details */
const details = l => { const g = l.g || {}, {ps, trap} = parts(l); return [...ps, ...(g.m?.hand ? ['With small numbers: ' + ends(g.m.hand)] : []), ...(g.c || []).slice(0, 4).map(x => ends(cap(x))), ...(trap ? ['One warning. ' + ends(trap.x)] : []), ends(l.ask.a), ...l.qs.map(q => ends(q.why)).filter(x => x.length > 45)]; };
const NUM = ['One', 'Two', 'Three', 'Four'];

function say(l, part, o = {}) {
  const g = l.g || {}, {ps, like, trap, code} = parts(l), T = name(l);
  switch (part) {
    case 'start': return `${oneOf(`Okay, let's look at ${T}. Don't worry, it's easier than it sounds!`, `Alright, ${isPhrase(l) ? "here's " + T : T}! I really like this one.`, `Ooh, ${isPhrase(l) ? T : T}. Good choice! Let's start with something you already know.`)}\n${ends(g.i || l.big)}\nSo here's the whole idea. ${ends(l.big)}\nDoes that make sense so far? If it does, say "go on" and I'll walk you through it.`;
    case 'example': return `${oneOf('Sure! Forget the big words for a second.', 'Of course! Let me make it really simple.', "Yes, let's use something from real life.")}\n${ends(g.i || like?.x || l.big)}\nAnd that's the idea! ${ends(l.big)}\nShould I go through it step by step?`;
    case 'example2': return `${oneOf('Okay, let me try it another way.', "No problem! Here's a different picture.")}\n${ends(like?.x || g.i || l.big)}${g.m?.hand ? `\nOr with tiny numbers. ${ends(g.m.hand)}` : ''}\nIs that one clearer?`;
    case 'steps': return `${oneOf("Great, let's go slowly.", 'Perfect. Come with me, one step at a time!')}\n${(g.s || ps.slice(0, 3)).map(ends).join('\n')}\nSee how each step leads to the next one? Want to know the mistake most people make here?`;
    case 'trap': return `${oneOf('Careful now! This one catches almost everybody.', "Okay, here's the trap. So many people fall into it!")}\n${ends(trap?.x || g.m?.rule || l.big)}\nReady for a little question?`;
    case 'question': return `${oneOf('Alright, your turn! No pressure, just think out loud.', "Let's see if it stuck!")}\n${ends(l.ask.q)}`;
    case 'answer': return `${oneOf("That's okay! Here's how I'd say it.", "Let me help. I'd put it like this.")}\n${ends(l.ask.a)}\nIf it still feels foggy, ask me for a simple example.`;
    case 'words': return `Sure, let's clear up the words.\n${(g.w || []).slice(0, 5).map(([a, b]) => `${cap(plain(a))} means: ${ends(b)}`).join('\n')}\nWhich one is still strange to you?`;
    case 'use': return `${oneOf('You meet it more often than you think.', "Here's where it helps.")}\n${ends(g.u || l.big)}${g.m?.rule ? `\nAnd a little rule to keep: ${ends(g.m.rule)}` : ''}\nShall I show you how it works?`;
    case 'code': { const c = code.find(b => b.lang === 'py' || b.lang === 'sql') || code[0]; return c ? `Here it is, from the lesson. You can change it and run it there.\n\`\`\`\n${c.x.split('\n').slice(0, 26).join('\n')}\n\`\`\`\n${(g.c || []).slice(0, 3).map(x => ends(x)).join('\n')}\nWhich line looks strange to you?` : `This lesson has no code. It's more of an idea.\n${ends(l.big)}\nShall I go through the steps?`; }
    case 'deep': { const n = o.n || 0, ps = details(l), a = ps.slice(n * 3, n * 3 + 3); return a.length ? `${n ? oneOf("Okay, one level further down.", "Alright, there's more!") : oneOf('Ooh, you want to go deeper. I like it!', "Alright, let's look under the hood.")}\n${a.join('\n')}\n${ps.length > n * 3 + 3 ? 'There is more. Shall I go on?' : 'That was the last part. Want a question to check yourself?'}` : ''; }
  }
}
const FLOW = {start:'steps', example:'steps', example2:'steps', steps:'trap', trap:'question', question:'answer', answer:'quiz', use:'steps', code:'trap', deep:'deep', words:'steps', define:'example', facts:'example', diff:'example', quiz:'quiz'};

const YES = /^(yes|yeah|yep|yup|sure|ok(ay)?|go on|go ahead|continue|next|more|and then|carry on|please|please do|yes please|got it|makes sense|i see|i get it|right|alright|let'?s go|do it|ready|keep going|tell me more|what else|mhm|uh huh)( (please|then|sure|go on|continue|i do|it does|yes|let'?s go|makes sense|got it|tell me more|grace|sam|meera|arjun))*[.! ]*$/i;
const NO = /^(no|nope|nah|not (yet|now|really)|no thanks?|no thank you|enough)\b[\w ,']{0,14}[.! ]*$/i;
const DUNNO = /^(i )?(do ?n'?t|dont|have no|no) (know|idea|clue)|^(no idea|not sure|dunno|pass$|skip|give up|tell me$|tell me the answer|what('?s| is) the answer)\b|show me the answer/i;
const ASKS = /\?\s*$|^(so |and |but |ok(ay)?,? |hey,? |grace,? |wait,? )*(what|how|why|when|where|which|who|can you|could you|tell me|explain|give me|show me|is|are|does|do)\b/i;

/* sums in the head: "what is 12 times 7" */
function sums(t) {
  const x = t.toLowerCase().replace(/[?=]/g, '').replace(/what('?s| is)|how much is|calculate|please/g, '').replace(/(\d+(?:\.\d+)?)\s*(percent|%) of\s*/g, '$1/100*').replace(/times|multiplied by|(?<=\d\s*)x(?=\s*\d)/g, '*').replace(/plus/g, '+').replace(/minus/g, '-').replace(/divided by|over/g, '/').replace(/to the power( of)?|\^/g, '**').replace(/squared/g, '**2').replace(/(\d),(\d{3})/g, '$1$2').trim();
  if (!/^[\d\s.+\-*/()]+$/.test(x) || !/\d\s*[+\-*/]+\s*\(?\d/.test(x) || x.length > 60) return null; try { const v = Function(`"use strict";return (${x})`)(); return Number.isFinite(v) ? String(Math.round(v * 1e6) / 1e6) : null; } catch { return null; }
}
function chat(t) {
  const h = new Date().getHours(), me = teacher();
  if (/^(hi|hello|hey|good (morning|afternoon|evening)|hiya|yo)( there| grace| sam| meera| arjun| teacher)*[.!, ]*$/i.test(t)) return `${h < 12 ? 'Good morning' : h < 18 ? 'Hey' : 'Good evening'}! I'm so glad you're here. What do you feel like learning? Name any topic, or say "you choose".`;
  if (/can you hear me|are you there|do you hear me|mic(rophone)? (test|check)|^test(ing)?\b/i.test(t)) return 'Yes, I hear you loud and clear! What shall we talk about?';
  if (/how are you|how('?s| is) it going|what'?s up/i.test(t)) return "I'm great, thanks for asking! I've been looking forward to this. And you, are you more in the mood for something easy, or something tricky?";
  if (/thank(s| you)/i.test(t) && t.length < 40) return oneOf("You're welcome! You're doing the hard part. Shall we keep going?", 'Any time! Want one more, or a little break?');
  if (/who are you|your name|are you (a )?(real|human|robot|ai|bot)/i.test(t)) return `I'm ${me}! I'm not a person, I'm the teacher built into this page. I know all ${LESSONS.length} lessons here by heart, and I run right on your computer. What would you like to know?`;
  if (/\b(kill myself|suicid|want to die|end my life|hurt myself|self.?harm)/i.test(t)) return "I'm really sorry you're feeling this way, and I'm glad you said it. I'm only a small study helper, so please talk to a person right now. Call someone you trust, or your local emergency number or crisis line. You don't have to carry this alone. The lessons can wait.";
  if (/(i('?m| am| feel)( so| too| really)? (stupid|dumb|slow|useless|frustrated|lost|not smart))|too (hard|difficult|much)( for me)?[.! ]*$|i('?ll| will) never|i can'?t do (this|it)|give up on/i.test(t)) return "Hey, this is hard stuff, and everybody gets stuck here. It really isn't you! Let's make the step smaller. Say \"simple example\" and I'll start with something from everyday life. Or take five minutes off first, that helps too.";
  if (/what can you do|what do you know|how can you help|help me$/i.test(t)) return `Lots! I can explain any of the ${LESSONS.length} lessons here, give you a simple example, go into detail, compare two things, show you the code, or quiz you. Try "what is overfitting?" or "quiz me on joins". Where shall we start?`;
  if (/what time|what day|what('?s| is) the date|today'?s date/i.test(t)) return `It's ${new Date().toLocaleString('en', {weekday:'long', month:'long', day:'numeric', hour:'numeric', minute:'2-digit'})}. ${h > 22 || h < 5 ? "That's late! Sleep helps your memory more than one more lesson." : 'A good time to learn one small thing. What will it be?'}`;
  if (/\bjoke\b|make me laugh/i.test(t)) return oneOf("Okay! A database person walks into a bar, goes up to two tables and asks: may I join you? ... Sorry! Shall we do joins now?", 'Why did the model fail its driving test? It had only ever seen the training route! That\'s overfitting, by the way. Want to hear more about it?', 'There are ten kinds of people. Those who understand binary, and those who don\'t! Right, back to work?');
  if (/\b(play|open|show).{0,15}games?\b|^games?$|want to (play|relax)|calm me down/i.test(t)) return "Yes, let's! Press Games at the top. If you want to calm down, try the koi pond, the wind chimes or the colouring. If you want to think, try Pipes or Sort the colours. Come back when you're ready!";
  if (/i('?m| am) (so )?(tired|exhausted|bored|sleepy)|need a (break|pause)|my head/i.test(t)) return "Then take a break, you've earned it! The Games button at the top has 31 of them, and many are really calm. Try the koi pond! Five minutes helps a lot. I'll be right here.";
  if (/(love|like|hate|marry) you|you('?re| are) (great|awesome|amazing|cool|nice|good|funny|the best)/i.test(t)) return "Aw, that's kind! Shall we use the good mood for one more topic?";
  if (/(become|be) (a |an )?(good )?(data|ai|ml|machine)|get a job|(prepare|ready) for.{0,20}interview|interview (tips|prep)/i.test(t)) return `Here's how I'd do it. First Python and SQL, because you'll use them every single day. Then statistics and the machine learning basics, and after that the models. Do one lesson, then two practice problems, and explain it out loud the next day. That last part feels silly, but it works!\nYour next lesson here would be ${name(nextLesson())}. Shall we?`;
  if (/(download|install|set up|setup) (python|jupyter|anaconda)/i.test(t)) return 'Good news: you don\'t have to install anything to learn here! Every code box on this page runs Python by itself. For your own projects later, get Python from python dot org, make a folder, and create an environment in it. The lesson about environments shows each step. Shall we look at it?';
}
/* a small question with three answers that can also be answered by voice */
function quizTurn(l, t, lead = '') {
  const seen = t.asked || [], q = shuffle(l.qs).find(x => !seen.includes(x.id)) || shuffle(l.qs)[0], opts = shuffle([q.right, ...shuffle(q.opts.filter(o => o !== q.right)).slice(0, 2)]); UI.turn = {...t, id:l.id, part:'quiz', quiz:{id:q.id, opts}, asked:[...seen, q.id].slice(-12)};
  return `${lead || oneOf('Okay, quick one!', "Let's see. Here comes a question!", 'Ready? Think first, then answer.')}\n${plain(q.q)}${/[?.:]$/.test(q.q) ? '' : ':'}\n${opts.map((o, i) => `${NUM[i]}: ${ends(plain(o))}`).join('\n')}\nWhich one is it?`;
}
function which(text, opts) {
  const w = text.toLowerCase(), few = w.split(/\s+/).length < 4, k = (few ? [/\b(one|first|1|1st|a)\b/, /\b(two|second|2|2nd|b|to|too)\b/, /\b(three|third|3|3rd|c|tree)\b/] : [/\b(one|first|1|1st)\b/, /\b(two|second|2|2nd)\b/, /\b(three|third|3|3rd)\b/]).map(r => r.test(w)), sc = opts.map(o => { const a = new Set(Memory.toks(o)), b = Memory.toks(text); return b.filter(x => a.has(x)).length / Math.max(2, a.size); }), best = sc.indexOf(Math.max(...sc));
  if (w.split(/\s+/).length < 8 && k.filter(Boolean).length === 1) return k.indexOf(true); return sc[best] >= .4 && sc.filter(x => x === sc[best]).length === 1 ? best : -1;
}
const sorryOut = near => {
  const n = near.slice(0, 2).map(l => name(l)), more = LOCAL ? ' For questions like this, you can connect me to a language model on your own computer. The steps are right below, and it stays free and private.' : '';
  return `${oneOf("Hmm, that one isn't in my lessons, and I don't want to make something up.", "Good question, but that's outside what I know. I'd only be guessing!", "I have to be honest, I haven't got anything on that.")}${more}${n.length > 1 ? `\nThe closest things I do know are ${n.join(', or ')}. Shall we do one of those?` : n.length ? `\nThe closest thing I do know is ${n[0]}. Shall we do that?` : '\nAsk me anything about Python, data, SQL, statistics, machine learning or language models. What would you like?'}`;
};

/* the answer to one message: {text, link, card} */
function offline(text) {
  const t = UI.turn || {}, w = text.trim(), low = w.toLowerCase(), topic = L[UI.topic], now = L[t.id] || topic, R = (text, id, o = {}) => ({text, link:id, ...o}), go = (l, part, o = {}) => { if (part === 'start') part = {socratic:'question', deep:'deep', quick:'quiz'}[UI.mode] || part; if (part === 'quiz') return R(quizTurn(l, t.id === l.id ? t : {}), l.id); UI.turn = {...(t.id === l.id ? t : {}), id:l.id, part, n:o.n || 0, quiz:null, near:null}; return R(say(l, part, o), l.id); };

  /* 1. an answer to my question */
  if (t.quiz && QBY[t.quiz.id]) {
    const q = QBY[t.quiz.id], k = which(w, t.quiz.opts), gu = DUNNO.test(w); if (gu || k >= 0 && !(ASKS.test(w) && w.split(/\s+/).length > 3 && !/\b(first|second|third|number|option)\b/i.test(w))) {
      const ok = !gu && t.quiz.opts[k] === q.right; if (!gu) answer(q, ok, false); UI.turn = {...t, quiz:null, part:'quiz', near:null};
      return R(`${ok ? oneOf('Yes! Exactly right.', 'Right! Nicely done.', 'Correct! You really thought about that.') : gu ? "That's fine! " : oneOf("Ah, not quite. But I see why you'd say that.", 'Close, but no. This one is easy to mix up.')}${ok ? '' : ` It's this one: ${ends(plain(q.right))}`}\n${ends(plain(q.why))}\n${ok ? 'Another one?' : 'Want a simple example, or another question?'}`, q.lid);
    }
    if (!ASKS.test(w) && !t.quiz.again) { UI.turn = {...t, quiz:{...t.quiz, again:1}}; return R('Hmm, which one did you mean? You can just say one, two or three. Or say "I don\'t know", that\'s fine too!', t.id); }
  }
  if (t.part === 'question' && now && !ASKS.test(w)) {
    if (DUNNO.test(w) || YES.test(w) || NO.test(w)) return go(now, 'answer'); const a = new Set(Memory.toks(now.ask.a).filter(x => !Memory.stopS.has(x))), said = [...new Set(Memory.toks(w).filter(x => a.has(x)))];
    if (w.split(/\s+/).length > 3) { UI.turn = {...t, part:'answer'}; return R(`${said.length > 3 ? oneOf('Yes! You got the heart of it.', "That's really good!") : said.length ? "You're on the right track!" : 'Thanks for trying that one! That already helps your memory.'} Here's how I'd say it, so you can compare.\n${ends(now.ask.a)}\n${said.length > 3 ? 'Shall I give you a quick quiz question?' : 'Which part was new for you?'}`, now.id); }
  }
  /* 2. small talk, sums */
  const small = chat(w); if (small) { UI.turn = {...t, quiz:null}; return R(small); } const s = sums(w); if (s !== null) return R(`That's ${s}! ${now ? `Back to ${name(now)}?` : 'What else?'}`);
  /* 3. yes, no, you choose */
  if (/study next|what should i (learn|study|do)( next| now| first)?[?. ]*$|you choose|surprise me|you (decide|pick)|anything$/i.test(w)) { const l = nextLesson(); UI.turn = {id:l.id, part:'offer'}; return R(`I'd go for ${name(l)}! It's in ${TR[l.track].name}, and it fits right after what you've done. Shall we?`, l.id); }
  if (NO.test(w)) return R(oneOf("No problem! What would you like instead?", "Okay! Then you choose. What's on your mind?"));
  if (DUNNO.test(w) && now) return go(now, 'example');
  if (/^(but |and |so )*why[?.! ]*$/i.test(w) && now) return go(now, 'use');
  if (YES.test(w) && (now || t.near)) { const l = t.near ? L[t.near] : now, part = t.near || t.part === 'offer' || !t.part ? 'start' : FLOW[t.part] || 'steps'; if (part === 'quiz') return R(quizTurn(l, t), l.id); if (part === 'deep') { const n = (t.n || 0) + 1; return details(l).length > n * 3 ? go(l, 'deep', {n}) : R(quizTurn(l, t), l.id); } return go(l, part); }

  /* 4. what is it about? */
  const f = Memory.find(w), strong = f.sure >= .45, own = now && f.q.length ? (() => { const d = Memory.by[now.id], all = f.q.reduce((a, x) => a + Memory.idf(x), 0); return f.q.reduce((a, x) => a + (d.strong.has(x) ? 1 : d.f.has(x) ? .5 : 0) * Memory.idf(x), 0) / all; })() : 0;
  const near = f.top.filter(x => x.s > 3 && x.h > .42).map(x => x.l), quiz = /quiz|test me|ask me|question (about|on|me)|another (one|question)/i.test(w), prob = /practi[cs]e|exercise|problem to solve|(coding|leetcode|hackerrank)/i.test(w) && !/best practice/i.test(w);
  const here = !!now && f.q.length > 0 && (() => { const d = Memory.by[now.id], far = f.q.filter(x => !Memory.strong.has(x)).length; if (f.nm && f.best.l !== now && strong && Memory.toks(f.best.l.title).join(' ').includes(f.nm.k)) return false; return f.q.length > 1 && d.pass.some(p => f.q.every(x => p.t.includes(x))) || own >= .75 && far < f.q.length || own >= .45 && /\b(it|this|that|these|they|here)\b/i.test(w); })();
  let l = f.faq ? f.best.l : !f.q.length || now && /explain (it|this|that)\b/i.test(w) ? now : here ? now : strong ? f.best.l : null;
  if (!l && prob) l = now; if (!l && quiz) { const h = [...blind(), ...gaps()][0]; l = now || (h ? L[h.lid] : nextLesson()); }
  if (!l) { const bits = w.split(/(?<=[.?!])\s+|\bwait,?\s+/i).filter(x => x.trim()); if (bits.length > 1) for (const b of bits.reverse()) if (Memory.find(b).sure >= .45) return offline(b); }
  if (!l) { if (!f.q.length) return R('Tell me a topic and I\'ll take it from there! Something like joins, overfitting or attention.'); UI.turn = {...t, near:near[0]?.id, quiz:null}; return R(sorryOut(near), '', {card:LOCAL ? 'connect' : '', links:near.slice(0, 2).map(x => x.id)}); }
  const tell = (part, body) => { UI.turn = {...(t.id === l.id ? t : {}), id:l.id, part, n:0, quiz:null, near:null}; return R(body, l.id); };

  /* 5. what do they want to hear about it? */
  if (prob) { const c = PROBLEMS.filter(p => p.lesson === l.id), tr = PROBLEMS.filter(p => L[p.lesson]?.track === l.track), p = [...c, ...shuffle(tr)].find(p => !S.ch[p.id]?.done) || c[0] || tr[0]; if (p) return {...tell('start', `Yes, let's get your hands on it! Try “${p.title}”. Say your plan out loud first, then write the code. If you get stuck, open the first hint. Tell me how it went!`), prob:p.id}; }
  if (quiz) return R(quizTurn(l, t.id === l.id ? t : {}), l.id);
  const vs = low.match(/(?:between|compare)\s+(.+?)\s+(?:and|with|to|from)\s+(.+)/) || low.match(/(?:is |are |should i use |use )?(.+?)\s+(?:vs\.?|versus|or)\s+(.+)/); if (vs && (/differen|compare|vs|versus| or /.test(low))) {
    const like = (x, l) => { const m = [l.title, l.big, ...parts(l).ps, l.kw.join(' ')].join(' ').match(new RegExp('\\b' + x.replace(/[^\w ]/g, '.') + '\\b', 'gi')) || [x]; const up = y => (y.match(/[A-Z]/g) || []).length, b = m.sort((a, b) => up(b) - up(a))[0]; return up(b) > 1 ? b : x; }, side = x => { x = x.replace(/[?.!]/g, '').replace(/^(the|a|an)\s+/, ''); const e = (Memory.terms.get(Memory.toks(x).join(' ')) || []).filter(z => z.def).sort((a, b) => (b.l.id === l.id) - (a.l.id === l.id) || b.w - a.w)[0]; if (e) return {n:plain(e.name), d:ends(plain(e.def)), l:e.l}; const r = Memory.find(x), d = Memory.define(r.nm, l.id); return r.sure >= .5 && r.best ? {n:d ? plain(d.name) : like(x.trim(), r.best.l), d:d ? ends(plain(d.def)) : ends(r.best.l.big), l:r.best.l} : null; }, a = side(vs[1].replace(/^.*\b(what|is|the|difference)\b\s*/, '')), b = side(vs[2].replace(/\b(in|for|when)\b.*$/, ''));
    if (a && b) { const both = f.top.slice(0, 6).map(x => x.l).concat(a.l, b.l).flatMap(x => Memory.by[x.id].pass.map(p => ({p, n:[a, b].every(s => Memory.toks(s.n).some(z => p.t.includes(z))), x}))).find(z => z.n && 'ask q p trap'.includes(z.p.k) && z.p.x.length > 50); l = both?.x || l; return tell('diff', `${oneOf('Ah, those two get mixed up all the time!', "Good one. Let's put them side by side.")}\n${cap(a.n)}: ${a.d}\n${cap(b.n)}: ${b.d}${both ? `\nSo when do you take which? ${ends(both.p.k === 'q' && /\?$/.test(both.p.q) ? both.p.a + '. ' + both.p.x : both.p.x)}` : ''}\nShall I give you a little example?`); }
  }
  const same = t.id === l.id, extra = f.q.filter(x => !Memory.toks(l.title).includes(x) && !(f.nm && f.nm.k.split(' ').includes(x)));
  if (/\bcode\b|syntax|\bhow (do|can|to|would|should)\b.{0,60}\b(in|with) (python|sql|pandas|numpy|sklearn|scikit.?learn|pytorch)\b|show me (it )?in\b/i.test(w)) return go(l, 'code');
  if (/simpl|exampl|easier|easy|real life|do ?n'?t (get|understand)|confus|as if i|like i'?m (five|5|new|a)|for (a )?(beginner|child|kid)|again|lost/i.test(w)) return go(l, same && ['example', 'define'].includes(t.part) && !/simple ex/.test(low) || /another|different|other/i.test(w) ? 'example2' : 'example');
  if (/\b(vocabulary|(the|these|those|which|difficult|hard|new|key) (words|terms)|words mean)\b/i.test(w)) return go(l, 'words');
  if (/detail|deep|advanced|under the hood|math|everything|in depth|elaborate|more about/i.test(w)) { const n = same && t.part === 'deep' ? (t.n || 0) + 1 : 0, r = go(l, 'deep', {n}); return r.text ? r : deepEnd(l); }
  if (/mistake|go(es)? wrong|careful|pitfall|trap/i.test(w)) return go(l, 'trap');
  if (/^(so |and |ok(ay)? )*(how (does|do|is|are) (it|this|that|the )?|step|walk me)/i.test(w) && extra.length < 2) return go(l, 'steps');
  const def = f.nm && Memory.define(f.nm, l.id), wants = /^(so |and |ok(ay)?,? |hey,? |wait,? )*(what('?s| is| are| does| do)|define|meaning|tell me|explain|describe)\b|\bmean(s|ing)?\b/i.test(w);
  if (wants && extra.length < 2) {
    if (def && !f.faq && !Memory.toks(l.title).join(' ').includes(f.nm.k)) { l = def.l; const p = Memory.pick(l, f.q, 1, ['p', 'trap', 'ask', 'q'])[0], more = p && !plain(def.def).includes(p.x.slice(0, 30)) ? ends(p.x) : ends(l.big); return tell('define', `${oneOf('Oh, that one is nicer than it sounds!', 'Sure!', 'Good that you ask.')} ${cap(plain(def.name))} means: ${ends(def.def)}\n${more}\nIt belongs to ${name(l)}. Want a simple example?`); }
    return go(l, 'start');
  }
  if (/\b(when|where).{0,20}(use|need|apply|useful|used)|\bwhat for\b|why do (i|we) need/i.test(w) && l.g?.u) { const p = Memory.pick(l, f.q, 1, ['ask', 'q', 'trap'])[0]; return tell('use', say(l, 'use').replace('\nShall', p && p.s > 3 ? `\n${ends(p.x)}\nShall` : '\nShall')); }
  /* a more exact question: the best passages of the lesson */
  const got = Memory.pick(l, f.q, 3).filter((p, i, a) => p.s > a[0].s * .55 && a.findIndex(z => z.x === p.x) === i).slice(0, 2);
  if (got.length && (extra.length || /why|how|can|should|is|does|which/i.test(w))) return tell('facts', `${oneOf('Good question!', "Let's see.", "Here's how I'd think about it.")}\n${got.map(p => ends(p.k === 'q' && /\?$/.test(p.q) ? cap(p.a) + '. ' + p.x : p.x)).join('\n')}\n${oneOf('Does that answer it? I can also give you an example.', 'Shall I make it more simple, or go into detail?')}`);
  if (same && t.part && !f.q.length) { const n = FLOW[t.part]; return n === 'quiz' ? R(quizTurn(l, t), l.id) : go(l, n === 'deep' ? 'example' : n); }
  return go(l, 'start');
}
/* the end of what the lesson says: from here on only a language model could go further */
function deepEnd(l) { UI.turn = {id:l.id, part:'answer', n:0}; return {text:`That's everything I have on ${name(l)}. You've really gone to the bottom of it!${LOCAL ? ' If you want to go even further, connect me to a language model. The steps are below.' : ''}\nShall I test you on it?`, link:l.id, card:LOCAL ? 'connect' : ''}; }
