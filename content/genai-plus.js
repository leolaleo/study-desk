/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== ngram | The simplest language model: counting words | 7 | n-gram, bigram, language model, perplexity, smoothing
> Count which word follows which, and you already have a language model.
& grid: after "the", how often, chance | cat, 6, 60% | dog, 3, 30% | moon, 1, 10%
It is the grandfather of all the large ones. The task is the same: guess the next word. Perplexity says how surprised the model is, as if it had to choose among so many words each time.
~~~
import numpy as np
from collections import Counter, defaultdict
rng = np.random.default_rng(3)
text = " ".join(f"the {rng.choice(['cat', 'dog'])} {rng.choice(['sat on', 'saw'])} the {rng.choice(['mat', 'moon', 'tree'])} ." for _ in range(300)).split()
train, test = text[:1500], text[1500:]; V = sorted(set(text))
def model(n):
    c = defaultdict(Counter)
    for i in range(n - 1, len(train)): c[tuple(train[i - n + 1:i])][train[i]] += 1
    return lambda ctx, w, k=.1: (c[ctx][w] + k) / (sum(c[ctx].values()) + k * len(V))         # k: a little chance for the unseen
for n in (1, 2, 3):
    m = model(n); s = [np.log(m(tuple(test[i - n + 1:i]), test[i])) for i in range(n - 1, len(test))]; print(f"looks back {n - 1} words: perplexity {np.exp(-np.mean(s)):.2f}")
m, out = model(3), ["the", "cat"]
for _ in range(12): p = np.array([m(tuple(out[-2:]), w, .0001) for w in V]); out.append(str(rng.choice(V, p=p / p.sum())))
print(" ".join(out))
~~~
% The suggestions above the keyboard of your phone. Press the middle one ten times and laugh.
! The longer the context, the rarer each case. After five words nearly nothing has been seen twice.
? Why do n-grams fail on long sentences? || They see only the last few words. "The keys that lay on the table next to the door are" needs "keys" to choose "are". For a longer view you would need more text than exists. Networks share what they learn between similar contexts.
@ What does perplexity 10 mean? | As unsure as choosing among 10 words | 10% right | 10 mistakes | 10 words long || Lower is better.
@ Why smoothing? | So that unseen words do not get a chance of 0 | To make text nicer | To save memory | To sort words || One zero would make the whole sentence impossible.
@ A trigram looks at | the last two words | the last three letters | the whole text | the next word || Two words of context plus the new one.

=== ner | Finding names and facts in text | 7 | named entity recognition, extraction, bio tags, spans, regex, llm extraction
> Mark which words are a person, a place, a date or an amount, and a letter becomes a row in a table.
& cells: *Ana* paid *40 euros* in *Oslo* on *Friday* | person, amount, place, day
For fixed forms such as dates and numbers, patterns are enough. For names you need a model that looks at the words around. A language model can do it with a good request, but check each answer against the text.
~~~
import re, json
t = "On 3 March 2026 Ana Lopez sent 1,250.00 EUR to Blue Ocean Ltd in Oslo. Ref INV-20931, ana@site.org"
P = {"date": r"\b\d{1,2} (?:January|February|March|April|May|June) \d{4}\b", "amount": r"\b[\d,]+\.\d{2} (?:EUR|USD)\b", "invoice": r"\bINV-\d+\b", "email": r"\S+@\S+\.\w+", "company": r"\b(?:[A-Z]\w+ )+Ltd\b"}
print({k: re.findall(p, t) for k, p in P.items()})
def spans(words, tags):                                    # B begins, I goes on, O is outside
    out, cur = [], None
    for w, g in zip(words, tags):
        if g[0] == "B": cur = [g[2:], w]; out.append(cur)
        elif g[0] == "I" and cur: cur[1] += " " + w
        else: cur = None
    return [tuple(x) for x in out]
w = "Ana Lopez lives in New York".split(); true, pred = ["B-PER", "I-PER", "O", "O", "B-LOC", "I-LOC"], ["B-PER", "I-PER", "O", "O", "O", "B-LOC"]
a, b = set(spans(w, true)), set(spans(w, pred)); print("true", a, "\nfound", b, "\nprecision", len(a & b) / len(b), "recall", len(a & b) / len(a), "- 'York' alone does not count")
answer = json.loads('{"person": "Ana Lopez", "city": "Bergen"}'); print("really in the text?", {k: v in t for k, v in answer.items()})
~~~
% A yellow marker in your hand, and somebody says: all names, please.
! Count whole names and not single words. "York" in place of "New York" is a mistake, even if half of it is right.
? When do you take patterns, a small model or a language model? || Patterns for fixed forms: they are quick, free and never invent anything. A small trained model for names in large amounts. A language model for rare or complicated facts and for the first version, always with a check that the found text is really there.
@ What does B-PER mean? | A person's name begins here | Before a person | Both persons | Big person || I-PER would be the next word of the same name.
@ How do you stop invented facts? | Check that they stand in the text | Ask politely | Use capitals | Raise the temperature || Simple and very effective.
@ An email address is best found with | a pattern | a large model | clustering | translation || Its form is fixed.

=== text-metrics | Measuring texts: BLEU, ROUGE and friends | 7 | bleu, rouge, bertscore, summary, translation, evaluation
> Counting shared words is quick and blind. It tells you if two texts look alike, not if they are true.
& grid: measure, asks, weak point | BLEU, how much of my text is in the good one?, a good text in other words loses | ROUGE, how much of the good one is in my text?, long texts win | embedding score, do they mean the same?, misses a "not" | a judge with rules, is it right and complete?, costs money and must be tested
Use them to compare versions of the same system. Never use one as the only proof that a text is good.
~~~
import numpy as np
from collections import Counter
W = lambda s: s.lower().replace(".", "").split(); G = lambda w, n: Counter(tuple(w[i:i + n]) for i in range(len(w) - n + 1))
def bleu(c, r, N=2):
    c, r = W(c), W(r); p = [max(sum((G(c, n) & G(r, n)).values()), 1e-9) / max(len(c) - n + 1, 1) for n in range(1, N + 1)]
    return min(1, np.exp(1 - len(r) / len(c))) * np.exp(np.mean(np.log(p)))
def rouge_l(c, r):
    a, b = W(c), W(r); T = np.zeros((len(a) + 1, len(b) + 1))
    for i, x in enumerate(a):
        for j, y in enumerate(b): T[i + 1, j + 1] = T[i, j] + 1 if x == y else max(T[i, j + 1], T[i + 1, j])
    k = T[-1, -1]; return 0 if not k else 2 * k / (len(a) + len(b))
good = "The meeting was moved to Friday because the room is taken."
for name, c in (("copy", good), ("same meaning", "They will meet on Friday, since somebody else has the room."), ("wrong!", "The meeting was not moved to Friday because the room is taken."), ("too short", "The meeting")): print(f"{name:13s} BLEU {bleu(c, good):.2f}  ROUGE-L {rouge_l(c, good):.2f}")
~~~
% Marking an essay by counting how many words it shares with the sample answer. Quick, and unfair.
! Numbers from two papers can rarely be compared. Other word splitting, other settings, other numbers.
? How do you check a summary for truth? || I split it into single statements and ask for each one whether the source supports it. A person can do that for fifty examples, a model for thousands. But I first test the model as a judge against the people.
@ Why does a good free translation get a low BLEU? | It uses other words | It is wrong | It is too short | It has no verbs || It only counts equal pieces.
@ What does ROUGE ask? | How much of the reference is covered | How fast it is | If it is polite | How long it is || It comes from the world of summaries.
@ "not" was added. What do these scores do? | Hardly change | Fall to 0 | Rise to 1 | Give an error || One word of eleven, and the meaning is turned around.

=== token-cost | Counting tokens, time and money | 6 | tokens, cost, latency, prompt caching, budget, context
> You pay for every token that goes in and comes out, and for the whole conversation again at each turn.
& bars: turn 1 300 | turn 5 2300 | turn 10 4800 | turn 20 9800
The model remembers nothing. At each turn you send everything again. So long chats become expensive in secret. Three things help: cache the fixed beginning, shorten the old part, and take a smaller model for easy tasks.
~~~
def cost(tin, tout, price_in, price_out, cached=0, cache_price=.1): return ((tin - cached) * price_in + cached * price_in * cache_price + tout * price_out) / 1e6
PI, PO, system, user, reply = 3., 15., 2000, 100, 300                     # example prices in dollars per million tokens
def chat(turns, cache=False, keep=None):
    total, history = 0, 0
    for t in range(turns):
        h = min(history, keep) if keep else history; tin = system + h + user
        total += cost(tin, reply, PI, PO, system + h if cache and t else 0); history += user + reply
    return total
for n in (1, 10, 40): print(f"{n:3d} turns: {chat(n):.3f} dollars, with cache {chat(n, True):.3f}, only the last 2000 tokens {chat(n, keep=2000):.3f}")
print("40 turns cost", round(chat(40) / chat(1)), "times as much as one, not 40 times")
words = 750; print("about", round(words / .75), "tokens for", words, "English words")
first, per_second = .6, 60; print("an answer of 300 tokens takes about", round(first + 300 / per_second, 1), "seconds, the first word comes after", first)
~~~
% A taxi in which the meter starts again from the first street, each time you say something.
! Other languages, tables and code need more tokens for the same content. Measure with your own texts.
? Your bill for a chatbot has doubled. Where do you look? || At the number of requests, then at the length of the input per request, which often grows in secret through history and found documents. Then at the length of the answers, at repeated tries after errors, and at whether the cache still hits.
@ Why does turn 20 cost more than turn 1? | The whole history is sent again | The price rises | The model is tired | It thinks longer || Unless you shorten it or cache it.
@ What can be cached? | An equal beginning | The answer to any question | Only pictures | Nothing || One changed letter at the front breaks it.
@ Which is usually more expensive per token? | Output | Input | Cached input | They are equal || Often several times as much.

=== context-eng | Context engineering: what to put in front of the model | 8 | context, context engineering, retrieval, compaction, instructions, window
> The model knows only what is in front of it now. Choosing these few thousand words is the real work.
& stack: Rules: who you are, what is not allowed | What is known: facts, documents | What happened: history, results of tools | The task now | The form of the answer
More is not better. Useless text distracts, costs money, and things in the middle of a long text are overlooked. So choose, sort and shorten.
~~~
import re
def tok(t): return max(1, len(t) // 4)
def score(q, t): q, t = (set(re.findall(r"\w+", x.lower())) for x in (q, t)); return len(q & t) / (len(t) ** .5)
def build(task, rules, facts, history, limit=90):
    parts = [("rules", rules), ("task", task)]; left = limit - sum(tok(t) for _, t in parts)
    for f in sorted(facts, key=lambda f: -score(task, f)):                       # the best facts first
        if score(task, f) > 0 and tok(f) <= left // 2: parts.insert(-1, ("fact", f)); left -= tok(f)
    keep = []
    for h in reversed(history):                                                    # the newest first, until it is full
        if tok(h) > left: keep.append(f"(earlier: {len(history) - len(keep)} messages left out)"); break
        keep.append(h); left -= tok(h)
    return parts[:-1] + [("history", h) for h in reversed(keep)] + parts[-1:]
facts = ["Refunds are paid within 5 working days.", "The office cat is called Minka.", "Refunds need the order number.", "We were founded in 1998 in Bergen."]
history = [f"user: small talk number {i}, very long and not useful at all here" for i in range(8)] + ["user: my order is 7731", "assistant: thank you, I see it"]
for k, v in build("When are refunds paid?", "You help customers. Be short. Use only the facts.", facts, history): print(f"{k:8s}| {v}")
~~~
% Packing a suitcase for a trip. What is not in it, you do not have. What is too much, you carry for nothing.
! A longer window does not solve it. Ten useful lines beat a hundred pages in which they are hidden.
? What do you do when a long task fills the window? || I let the state be written into a file or a short summary: what is decided, what is open, where things are. Then I start again with only this summary, the rules and the next step. Results of tools that are used up I throw away first.
@ Where do important things go? | To the beginning or the end | Into the middle | It does not matter | Into the file name || The middle is overlooked most easily.
@ What do you leave out first? | Old results that are used up | The rules | The task | The form of the answer || They are long and no longer needed.
@ Why not simply send everything? | It distracts and costs | It is forbidden | The model gets faster | It forgets the rules on purpose || Quality often falls with useless text.

=== tool-calls | Function calling in detail | 7 | function calling, tools, schema, validation, structured, json schema
> The model writes down which function it wants with which values. Your code checks it, runs it and gives back the result.
& flow: question + list of tools > model: get_weather("Oslo") > your code checks and runs > result back > answer in words
The description of a tool is a part of the prompt. Say when to use it, and give each value a name, a type and a limit. Never run what you have not checked.
~~~
import json
TOOLS = {"get_weather": {"about": "Weather today for one city.", "args": {"city": {"type": str, "need": True}, "unit": {"type": str, "one_of": ["C", "F"]}}, "run": lambda city, unit="C": {"Oslo": 4, "Pune": 31}[city]},
         "add": {"about": "Adds two numbers.", "args": {"a": {"type": (int, float), "need": True}, "b": {"type": (int, float), "need": True}}, "run": lambda a, b: a + b}}
def call(raw):
    try: c = json.loads(raw)
    except json.JSONDecodeError: return "error: this is not valid JSON"
    t = TOOLS.get(c.get("tool"))
    if not t: return f"error: unknown tool. You can use {list(TOOLS)}"
    a = c.get("args", {})
    for k in a:
        if k not in t["args"]: return f"error: '{k}' is not a value of this tool, use {list(t['args'])}"
    for k, r in t["args"].items():
        if k not in a:
            if r.get("need"): return f"error: '{k}' is missing"
            continue
        if not isinstance(a[k], r["type"]) or isinstance(a[k], bool): return f"error: '{k}' has the wrong type"
        if "one_of" in r and a[k] not in r["one_of"]: return f"error: '{k}' must be one of {r['one_of']}"
    try: return {"result": t["run"](**a)}
    except Exception as e: return f"error: {type(e).__name__} {e}"
for r in ('{"tool": "get_weather", "args": {"city": "Oslo"}}', '{"tool": "get_weather", "args": {"town": "Oslo"}}', '{"tool": "get_weather", "args": {"city": "Oslo", "unit": "kelvin"}}', '{"tool": "delete_all"}', '{"tool": "add", "args": {"a": 2, "b": 3.5}}', '{"tool": "get_weather", "args": {"city": "Atlantis"}}'): print(call(r))
~~~
% A guest in a hotel fills in a form for room service. The guest never walks into the kitchen.
! An error message is also for the model. "Error 400" helps nobody. "city is missing" lets it correct itself.
? You have eighty tools and the model picks the wrong ones. What do you do? || I join similar ones, give clear names and say when not to use each. I first search for the five that fit the question and show only these. And I test with real questions how often the right one is chosen.
@ Who runs the function? | Your code | The model | The user's browser always | Nobody || The model only asks for it.
@ What should an error say? | What is wrong and how to do it right | Only a number | Nothing | Sorry || Then the next try works.
@ Why limit values to a list? | Fewer wrong calls | It is prettier | It saves tokens only | It is needed by JSON || C or F, nothing else.

=== hallucination | Hallucinations: why they happen and what helps | 7 | hallucination, grounding, citation, abstain, faithfulness, confabulation
> The model always gives the most likely next words. If it does not know, the most likely words still sound right.
& tree: how do you reduce it? | give it the facts: search first | allow "I do not know": say it in the prompt | check: is each sentence in the source? | ask several times: does it always say the same?
It does not lie. It has no feeling for the difference between knowing and guessing. So build the check around it.
~~~
import re, numpy as np
source = "The Falcon pump was launched in 2019. It moves 40 litres per minute. The guarantee is two years."
answer = "The Falcon pump was launched in 2019. It moves 90 litres per minute. It won a design award."
W = lambda t: set(re.findall(r"\w+", t.lower())) - {"the", "it", "is", "was", "in", "a", "per"}
for s in re.split(r"(?<=\.) ", answer):
    best = max(re.split(r"(?<=\.) ", source), key=lambda q: len(W(s) & W(q)) / len(W(s))); cover = len(W(s) & W(best)) / len(W(s)); nums = set(re.findall(r"\d+", s)) <= set(re.findall(r"\d+", best))
    print(f"{'ok       ' if cover > .7 and nums else 'NOT FOUND'} {s}   (shared words {cover:.0%}, numbers {'fit' if nums else 'differ'})")
rng = np.random.default_rng(0)
knows, guesses = (lambda: "1969" if rng.random() < .97 else "1968"), (lambda: str(rng.choice(["1912", "1915", "1921", "1930"])))
for name, f in (("moon landing", knows), ("birth of an unknown poet", guesses)):
    a = [f() for _ in range(10)]; top = max(set(a), key=a.count); print(f"{name}: asked 10 times, '{top}' came {a.count(top)} times →", "answer" if a.count(top) >= 8 else "say: I am not sure")
~~~
% A tourist asks for the way. The friendly man does not know it. He would rather say something than nothing.
! A link in the answer is no proof. The page may not exist, or may say something else. Open it.
? Why do models invent sources? || Because a reference has a typical form: names, a year, a title, a journal. The model has seen this form a million times and can fill it with likely words. That this exact combination does not exist, it does not notice.
@ What helps most for facts from your company? | Giving it the documents | A higher temperature | A longer answer | Asking politely || It can then read and need not remember.
@ Ten tries, ten different years. That means | it is guessing | it is sure | all are right | the prompt is short || Agreement is a sign of knowledge, but no proof.
@ What should the prompt allow? | Saying "I do not know" | Inventing | Only long answers | No numbers || Otherwise it feels obliged to answer.

=== assistant-memory | Memory for assistants | 7 | memory, long-term, summary, retrieval, profile, forget
> The model forgets everything after each chat. A memory is a notebook that your program keeps for it.
& flow: chat > what is worth keeping? > notebook > next time: which notes fit? > into the prompt
Three kinds: the running conversation, facts about a person, and what happened earlier. Write little, correct old notes and do not only add new ones, and let people see and delete everything.
~~~
import re, time
class Memory:
    def __init__(s): s.facts, s.events, s.clock = {}, [], 0
    def learn(s, text):
        s.clock += 1
        for p, k in ((r"i live in (\w+)", "city"), (r"i am learning (\w+)", "learning"), (r"i (?:do not|don't) eat (\w+)", "does not eat")):
            m = re.search(p, text.lower())
            if m: s.facts[k] = (m[1], s.clock)                       # a new value replaces the old one
        s.events.append((s.clock, text))
    def recall(s, question, k=2):
        q = set(re.findall(r"\w{4,}", question.lower())); score = lambda e: len(q & set(re.findall(r"\w{4,}", e[1].lower()))) + .1 * e[0] / s.clock       # fits, and is recent
        ev = [e[1] for e in sorted(s.events, key=score, reverse=True)[:k] if score(e) >= 1]
        return {"facts": {a: b[0] for a, b in s.facts.items()}, "events": ev}
    def forget(s, word): s.events = [e for e in s.events if word not in e[1].lower()]; s.facts = {a: b for a, b in s.facts.items() if b[0] != word}
m = Memory()
for t in ("Hi, I live in Oslo", "I don't eat meat", "The exam about statistics went badly", "I am learning python", "I moved, now I live in Pune"): m.learn(t)
print(m.recall("How should I prepare for the next statistics exam?")); m.forget("statistics"); print(m.recall("statistics exam")["events"])
~~~
% A good waiter remembers that you do not eat nuts. He does not remember what you argued about at the table.
! Old notes become wrong. "Lives in Oslo" is worse than no note after somebody has moved.
? What should never go into the memory? || Passwords, health and other very private things, unless the person clearly wants it. Also nothing that came from a foreign web page and pretends to be a wish of the user. And everything must be visible and possible to delete.
@ Where is the memory really? | In your program or database | In the weights of the model | In the browser window only | In the prompt for ever || Before each answer the fitting part is put into the prompt.
@ The person has moved. What do you do? | Replace the old city | Keep both | Ignore it | Delete everything || One fact, one current value.
@ Which notes come into the prompt? | Those that fit the question | All | The oldest | None || Otherwise they fill the window.

=== graph-rag | Questions over many documents: graphs and summaries | 8 | graphrag, knowledge graph, multi-hop, summary, community
> Normal search finds the piece with the answer. Some answers are in no single piece, and you must follow connections.
& hub: Blue Ocean Ltd | director: Ana | supplier: Nordfisk | city: Bergen | court case 2024
Pull out who is connected with whom, and keep it as a net. For "which of our suppliers share a director?" you walk along the net. For "what are the main themes?" you summarise groups of connected things beforehand.
~~~
from collections import defaultdict, deque
docs = {"d1": [("Blue Ocean", "is led by", "Ana Lopez")], "d2": [("Nordfisk", "supplies", "Blue Ocean")], "d3": [("Nordfisk", "is led by", "Leo Berg"), ("Leo Berg", "is married to", "Ana Lopez")], "d4": [("Hill Bakery", "is located in", "Pune")]}
G = defaultdict(list)
for d, ts in docs.items():
    for a, r, b in ts: G[a].append((r, b, d)); G[b].append(("← " + r, a, d))
def path(a, b):
    todo, seen = deque([(a, [])]), {a}
    while todo:
        n, p = todo.popleft()
        if n == b: return p
        for r, m, d in G[n]:
            if m not in seen: seen.add(m); todo.append((m, p + [(n, r, m, d)]))
print("How are Blue Ocean and Leo Berg connected?")
for s in path("Blue Ocean", "Leo Berg"): print("  ", *s[:3], f"[{s[3]}]")
print("one document alone names both:", any({"Blue Ocean", "Leo Berg"} <= {x for t in ts for x in (t[0], t[2])} for ts in docs.values()))
def parts():
    left, out = set(G), []
    while left:
        t, g = [left.pop()], set()
        while t: n = t.pop(); g.add(n); t += [m for _, m, _ in G[n] if m in left]; left -= g
        out.append(sorted(g))
    return sorted(out, key=len, reverse=True)
print("groups to summarise:", parts())
~~~
% The detective's wall with photos and red threads. No single photo solves the case.
! Building the net costs many model calls, and each wrong connection stays in it. Start with normal search.
? When is a graph worth it? || When questions often need several documents one after the other, or ask about the whole collection, and when the things have clear names and relations: companies, people, contracts, parts. For "what is the guarantee of product X?" it is far too much.
@ A multi-hop question needs | several facts one after the other | one document | no documents | a picture || Who leads the supplier of our supplier?
@ What are the lines in a knowledge graph? | Relations | Words | Pages | Users || "supplies", "is led by".
@ "What are the main themes of these 5,000 letters?" is best answered by | summaries of groups | the most similar letter | a keyword | chance || No single letter contains it.

=== multi-agent | Several agents, and when one is enough | 7 | multi-agent, orchestrator, workflow, router, evaluator, parallel
> Start with one call. Add a fixed workflow, then an agent, then several, only when the simpler way has failed.
& stack: Several agents: parts that are really independent | One agent with tools: the way is not known beforehand | A fixed chain of steps: the way is known | One good prompt: start here
More agents mean more tokens, more misunderstandings and more places where something breaks. They help when work can be split cleanly, or when somebody should check with fresh eyes.
~~~
import numpy as np
rng = np.random.default_rng(0); N = 20_000
step = lambda p, n=N: rng.random(n) < p
print("5 steps in a row, 95% each:", (np.all([step(.95) for _ in range(5)], 0)).mean().round(2))
def with_check(p, catch=.8, tries=2):
    ok = step(p)
    for _ in range(tries): bad = ~ok & step(catch); ok = np.where(bad, step(p), ok)
    return ok
print("the same with a second pair of eyes at each step:", np.all([with_check(.95) for _ in range(5)], 0).mean().round(3))
def route(q): return "maths" if any(c.isdigit() for c in q) else "orders" if "order" in q else "general"
EXPERT = {"maths": lambda q: str(eval(q, {"__builtins__": {}})), "orders": lambda q: "Order 7 is on its way.", "general": lambda q: "Let me look that up."}
for q in ("12*7", "where is my order", "hello"): print(f"{q!r} → {route(q)}: {EXPERT[route(q)](q)}")
pages, one, talk = 40, 30, 6                                              # seconds
for a in (1, 4, 10, 40): print(f"{a:2d} readers for {pages} pages: {-(-pages // a) * one + (a > 1) * talk * a:4d} seconds, about {pages * 2000 + (a > 1) * a * 1500:,} tokens")
~~~
% Too many cooks spoil the broth. But ten people picking apples are ten times as fast.
! Two agents that write to the same file destroy each other's work. Give each its own part, or let only one write.
? Why does a checker help more than a second author? || A second author makes the same kind of work with the same blind spots, and then somebody must merge it. A checker has a clear rule, looks with fresh eyes and finds mistakes that the author overlooks. It is cheapest when the check is code, such as running the tests.
@ What do you try first? | One good prompt | Ten agents | A graph | Fine-tuning || Everything else must prove that it is better.
@ When do parallel agents help? | When the parts do not depend on each other | Always | For one short text | When all write one file || Such as reading 40 pages.
@ Five steps with 95% each are together right in | 77% | 95% | 99% | 50% || 0.95 to the power of 5.

=== synthetic-data | Making training data with models | 7 | synthetic data, distillation, self-instruct, filtering, diversity, collapse
> A large model can write your examples, but the filter afterwards decides if they are worth anything.
& flow: a few real examples > model writes many > check each > throw out doubles and nonsense > mix with real ones
You need three things: variety, truth and a test with real data. Without the filter, a small model learns the mistakes and the favourite phrases of the large one.
~~~
import numpy as np, re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
A = {"refund": (["money back", "refund", "charged twice", "wrong amount"], ["please", "now", "for my order", "since Monday"]), "login": (["cannot log in", "password wrong", "account locked", "code never came"], ["please help", "again", "on my phone", "since Monday"])}
def write(n, noise):                                               # stands for a large model that writes examples
    out = []
    for _ in range(n):
        y = rng.choice(list(A)); a, b = A[y]; out.append((f"{rng.choice(a)} {rng.choice(b)}", y if rng.random() > noise else ("login" if y == "refund" else "refund")))
    return out
raw = write(400, .25)
def good(t, y): other = "login" if y == "refund" else "refund"; return any(k in t for k in A[y][0]) and not any(k in t for k in A[other][0])
kept = {t: y for t, y in raw if good(t, y)}; print(len(raw), "written,", len(kept), "left after the check and without doubles")
real = [("i want my money back", "refund"), ("you charged me twice", "refund"), ("the amount is wrong", "refund"), ("login is broken", "login"), ("my account is locked", "login"), ("the code did not arrive", "login")]
def test(d): v = TfidfVectorizer(ngram_range=(1, 2)); m = LogisticRegression().fit(v.fit_transform([t for t, _ in d]), [y for _, y in d]); return np.mean(m.predict(v.transform([t for t, _ in real])) == [y for _, y in real]).round(2)
print("right on real sentences: from 4 examples", test([list(kept.items())[i] for i in (0, 1, 2, 5)] + [("refund", "refund"), ("log in", "login")]), " filtered", test(list(kept.items())))
s = 1.; r = []
for g in range(6): x = rng.normal(0, s, 200); x = x[abs(x) < 1.5 * s]; s = x.std(); r.append(round(float(s), 2))
print("each generation learns only from the last one, the variety shrinks:", r)
~~~
% Copying a cassette from a copy of a copy. After six times only noise is left.
! Check the licence and the rules of the model. Some do not allow you to train a competitor with its answers.
? How do you get variety? || I vary who writes, about what, how long, in which mood and with which mistakes, and take real examples as models. Then I measure similarity and throw out near doubles. And I look at which cases are missing, for example the rare and the difficult ones.
@ What is the most important step? | The check | Writing very many | The colour | A long prompt || Bad examples teach bad habits.
@ What do you test on? | Real data | The written data | The training data | Nothing || Otherwise you test the imitation with itself.
@ What is model collapse? | Variety disappears when models learn only from models | The server crashes | The loss is zero | A small model || Mix in real data to prevent it.

=== grpo | Learning by checking: rewards that can be verified | 8 | rlvr, grpo, reasoning, verifiable reward, reinforcement, advantage
> Let the model try a task eight times, check each result with code, and strengthen what was better than the average of the eight.
& cycle: one task > eight tries > code checks: right or wrong > better than the group? more of it. Worse? less
For maths and programs nobody has to write a perfect answer. A test is enough. In this way models have learned to think longer, to check themselves and to go back.
~~~
import numpy as np
rng = np.random.default_rng(0); soft = lambda z: np.exp(z - z.max()) / np.exp(z - z.max()).sum()
ways = ["guess at once", "work step by step", "step by step and check", "talk a lot"]; right = np.array([.25, .70, .92, .30]); length = np.array([1, 3, 5, 9])
def train(reward, rounds=400, lr=.15, k=8):
    z = np.zeros(4); hist = []
    for t in range(rounds):
        p = soft(z); a = rng.choice(4, k, p=p); r = reward(a, rng.random(k) < right[a]); adv = (r - r.mean()) / (r.std() + 1e-6)          # compared with the group
        g = np.zeros(4)
        for i, v in zip(a, adv): e = -p.copy(); e[i] += 1; g += v * e
        z += lr * g / k; hist.append((soft(z) * right).sum())
    return soft(z), hist
p, h = train(lambda a, ok: ok.astype(float)); print("right at the start", (np.full(4, .25) * right).sum().round(2), "→ after training", round(h[-1], 2)); print({w: round(float(q), 2) for w, q in zip(ways, p)})
p, _ = train(lambda a, ok: ok + .25 * length[a]); print("reward that also likes long answers:", {w: round(float(q), 2) for w, q in zip(ways, p)}, "← it found the hole")
def check(ans, tests=((2, 4), (3, 9))):
    try: ns = {}; exec(ans, ns); return sum(ns["f"](x) == y for x, y in tests) / len(tests)
    except Exception: return 0.
print("checking programs:", [check(c) for c in ("def f(x): return x*x", "def f(x): return x+2", "def f(x) return")])
~~~
% Eight pupils solve the same sum. You do not explain. You only say who was right, and they look at each other.
! The model finds every hole in the reward. If the test can be tricked, it learns to trick it.
? What is the difference to learning from people's preferences? || There people say which answer they like better, and a model learns to guess that. It is needed for taste and politeness, but it can be flattered. Here a program checks a fact. That is cheaper and harder to fool, but works only where right and wrong can be checked.
@ What is compared in GRPO? | Tries for the same task | Different tasks | Two models | Weights || So no extra model for the value is needed.
@ What is a verifiable reward? | A test that says right or wrong | A person's opinion | The length | A star || For example: do the tests pass?
@ The model writes longer and longer without being better. Why? | The reward liked length | It is tired | The data is small | It is a bug in Python || It does what is rewarded.

=== interp-llm | Looking inside a language model | 8 | interpretability, probing, features, sparse autoencoder, circuits, steering
> Inside there are only numbers, but directions in these numbers often stand for ideas.
& flow: sentence > numbers in layer 12 > a direction for "French" lights up > push it: the answer turns French
A probe asks if a fact can be read from the numbers. Sparse autoencoders split the mixture into single ideas. Steering adds a direction and watches what changes. Only the last one shows a cause.
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0); d, F, n = 40, 80, 6000                           # 80 ideas squeezed into 40 numbers
D = rng.normal(size=(F, d)); D /= np.linalg.norm(D, axis=1, keepdims=True)
S = (rng.random((n, F)) < .03) * rng.uniform(.5, 1.5, (n, F)); H = S @ D + rng.normal(0, .02, (n, d))
y = S[:, 7] > 0; m = LogisticRegression(class_weight="balanced", max_iter=300).fit(H[:4000], y[:4000]); print("a probe reads idea 7 from the numbers:", round(m.score(H[4000:], y[4000:]), 2), " with mixed-up labels:", round(LogisticRegression(class_weight="balanced", max_iter=300).fit(H[:4000], rng.permutation(y[:4000])).score(H[4000:], y[4000:]), 2))
print("single numbers mean nothing: the best one of 40 has a correlation of only", np.abs([np.corrcoef(H[:, j], y)[0, 1] for j in range(d)]).max().round(2))
W = D[rng.permutation(F)] + rng.normal(0, .07, (F, d)); b = -.25                         # a sparse autoencoder, started near a solution to keep it short
for t in range(300):
    x = H[rng.integers(0, n, 256)]; W /= np.linalg.norm(W, axis=1, keepdims=True); a = np.maximum(0, x @ W.T + b); e = a @ W - x; W -= .05 * a.T @ e / 256 * 8
W /= np.linalg.norm(W, axis=1, keepdims=True); print("ideas found again (similarity above 0.9):", int((np.abs(W @ D.T).max(0) > .9).sum()), "of", F)
out = rng.normal(size=d); out = out + 3 * D[7]; h = H[y == 0][0]; print("steering: score for idea 7 before", (h @ out).round(1), " after pushing", ((h + 2 * D[7]) @ out).round(1))
~~~
% You cannot read thoughts from a brain scan. But if always the same spot lights up with music, you know something.
! That a probe finds something does not mean the model uses it. Push or remove it, and see if the answer changes.
? What is superposition? || A model knows more ideas than it has numbers in a layer. So it stores each idea as a direction, and many directions share the same numbers. Because few ideas are active at once, they rarely disturb each other. That is why single neurons are so hard to read.
@ What does a probe test? | If a fact can be read from the numbers | If the model is polite | The speed | The price || A small classifier on the inner numbers.
@ How do you show a cause? | Change the direction and watch the answer | Measure the correlation | Look at one neuron | Count tokens || Pushing or removing it.
@ What does a sparse autoencoder give you? | Many single ideas, few active at once | A smaller model | A translation | Better answers || It takes the mixture apart.

=== small-local | Small models on your own computer | 7 | local, ollama, gguf, small language model, offline, privacy
> A small model that runs at home is private and free, and good enough for many narrow tasks.
& grid: size, needs about, good for | 1 to 3 billion, 2 GB, sorting; short rewriting | 7 to 9 billion, 6 GB, summaries; questions about a text | 30 billion and more, 20 GB, difficult tasks; code
First ask what the task really needs. Then take the smallest one that passes your own test. Give it the facts, a clear form and an example. Small models need more guidance than large ones.
~~~
def gb(billion, bits=4, context=8000): return round(billion * bits / 8 * 1.15 + .00012 * context * billion / 8, 1)
for b in (1, 3, 8, 32, 70): print(f"{b:3d} billion weights in 4 bits: about {gb(b):5.1f} GB")
def speed(b, memory_gb_s): return round(memory_gb_s / (b * .5 * 1.15))
print("8 billion, tokens per second: laptop", speed(8, 60), " good laptop", speed(8, 200), " graphics card", speed(8, 900))
cases = [("refund please", "billing"), ("app crashes", "tech"), ("where is my parcel", "delivery"), ("charged twice", "billing")] * 10
small = lambda t: {"refund": "billing", "app": "tech", "where": "delivery"}.get(t.split()[0], "tech"); large = lambda t: dict(cases)[t]
score = lambda f: sum(f(t) == y for t, y in cases) / len(cases); print("small", score(small), " large", score(large))
print("small first, the unsure ones to the large one:", sum((small(t) if t.split()[0] in ("refund", "app", "where") else large(t)) == y for t, y in cases) / len(cases), "with only 25% of the large calls")
~~~
~~~norun
# in the terminal, after installing Ollama
# ollama pull llama3.1:8b
# ollama run llama3.1:8b "Explain a join in one sentence"
import requests
r = requests.post("http://localhost:11434/api/chat", json={"model": "llama3.1:8b", "stream": False, "messages": [{"role": "user", "content": "Say hello"}]})
print(r.json()["message"]["content"])
~~~
% A bicycle and not a lorry. For the bakery around the corner it is even better.
! "It runs" is not "it is good". Test it with fifty of your own cases, above all in your own language.
? When is a local model the right choice? || When the data must not leave the house, when there is no internet, when there are very many simple requests, or when I want to depend on nobody. For rare and difficult questions I would rather ask a large one.
@ 8 billion weights in 4 bits need about | 5 GB | 32 GB | 0.5 GB | 80 GB || Half a byte for each weight and a bit more.
@ What limits the speed most? | How fast the memory is | The size of the screen | The number of files | The language || For each token all weights must be read.
@ How do small models get better? | Facts, a clear form and examples in the prompt | A longer greeting | A higher temperature | Fewer rules || They guess less well what you mean.
`);
