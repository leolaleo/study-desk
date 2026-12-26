/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== http | How the web talks: HTTP and JSON | 7 | http, get, post, status code, header, url, json, api
> One side asks, the other side answers, and each message has the same simple form.
& flow: browser: GET /orders/7 > server > 200 OK and a piece of JSON > browser shows it
Each question names a verb and an address. GET only reads, POST sends something, PUT replaces, DELETE removes. The answer starts with a number: 2xx is good, 4xx is your mistake, 5xx is a mistake of the server.
~~~
import json
from urllib.parse import urlparse, parse_qs, urlencode
u = urlparse("https://shop.org/orders?status=paid&page=2"); print(u.netloc, u.path, parse_qs(u.query)); print(urlencode({"q": "red shoes & socks"}))
raw = "POST /orders HTTP/1.1\r\nHost: shop.org\r\nContent-Type: application/json\r\nAuthorization: Bearer abc\r\n\r\n{\"sku\": \"pen\", \"n\": 2}"
orders = {7: {"sku": "cup", "n": 1}}
def server(raw):
    head, _, body = raw.partition("\r\n\r\n"); first, *lines = head.split("\r\n"); verb, path, _ = first.split(); h = dict(l.split(": ", 1) for l in lines)
    if h.get("Authorization") != "Bearer abc": return 401, {"error": "who are you?"}
    if verb == "GET" and path.startswith("/orders/"): o = orders.get(int(path.split("/")[-1])); return (200, o) if o else (404, {"error": "no such order"})
    if verb == "POST" and path == "/orders":
        try: d = json.loads(body); k = max(orders) + 1; orders[k] = d; return 201, {"id": k, **d}
        except json.JSONDecodeError: return 400, {"error": "this is not JSON"}
    return 405, {"error": "not possible here"}
print(server(raw)); print(server(raw.replace("POST /orders", "GET /orders/8"))); print(server(raw.replace("POST /orders", "GET /orders/99"))); print(server(raw.replace("abc", "xyz"))); print(server(raw.replace("}", "")))
~~~
% At a counter: you say what you want and show your card. You get it, or you hear why not.
! Never put keys or passwords into the address. Addresses end up in logs and in the history of the browser.
? What does idempotent mean, and why is it important here? || Doing it twice has the same effect as doing it once. GET, PUT and DELETE should be like this. A POST is not: if the network fails and you send it again, there may be two orders. Then you send a unique key with it, and the server recognises the repetition.
@ Which status means "not found"? | 404 | 200 | 500 | 301 || Four hundreds are mistakes in the request.
@ Which verb only reads? | GET | POST | DELETE | PUT || It must not change anything.
@ 503 means | the server has a problem, try later | your key is wrong | the page has moved | all is well || Five hundreds are not your fault.

=== cli-tools | Small command line tools | 6 | cli, argparse, stdin, exit code, pipe, script
> A good small tool does one thing, says how it is used, and tells other programs whether it worked.
& flow: other program > text comes in > your tool > text goes out > next program
Read from a file or from the input, write results to the output and complaints to the error channel, and end with 0 for good or another number for bad. Then it fits together with every other tool.
~~~
import argparse, io, sys, contextlib
def main(argv, stdin):
    p = argparse.ArgumentParser(prog="topwords", description="Shows the most common words.")
    p.add_argument("--n", type=int, default=3, help="how many (default 3)"); p.add_argument("--min", type=int, default=1, help="shortest word length")
    a = p.parse_args(argv); words = [w.lower() for w in stdin.read().split() if len(w) >= a.min]
    if not words: print("topwords: no words found", file=sys.stderr); return 2
    for w in sorted(set(words), key=lambda w: (-words.count(w), w))[:a.n]: print(f"{words.count(w)}\t{w}")
    return 0
text = "to be or not to be that is the question"
print("exit code", main(["--n", "2"], io.StringIO(text))); print("exit code", main(["--min", "5"], io.StringIO(text)))
e = io.StringIO()
with contextlib.redirect_stderr(e): code = main([], io.StringIO(""))
print("exit code", code, "| error channel:", e.getvalue().strip())
o = io.StringIO()
with contextlib.redirect_stdout(o), contextlib.suppress(SystemExit): main(["--help"], io.StringIO(""))
print(o.getvalue().splitlines()[0])
~~~
% A kitchen knife and not a kitchen machine with fifty functions. You combine it with other things.
! "Done!" in the middle of the output breaks the next program. Messages belong to the error channel.
? Why does the exit code matter? || Schedulers and other scripts look only at this number. If my tool prints an error and still ends with 0, the next step runs with bad data, and nobody notices. So: 0 only when everything really worked.
@ Which exit code means success? | 0 | 1 | 200 | −1 || Every other number is an error.
@ Where do error messages go? | To stderr | Into the result file | To stdout | Nowhere || So they do not mix with the data.
@ What does --help do? | It shows how to use the tool | It calls support | It installs it | It repairs errors || argparse makes it by itself.

=== code-review | Reading other people's code | 6 | code review, pull request, feedback, checklist, collaboration
> Look for wrong results first, then for unclear parts, and leave the style to a program.
& stack: Style: let a tool do it | Clear: will I understand it in half a year? | Safe: empty, twice, huge, broken input | Right: does it do what was asked?
Small changes are read properly, large ones are waved through. So send little at a time and say what it is for. Give comments on the code, never on the person.
~~~
def average_order(orders, seen=[]):                      # find four problems before you read on
    total = 0
    for o in orders:
        if o["id"] in seen: continue
        seen.append(o["id"])
        total += o["amount"]
    return total / len(orders)
a = [{"id": 1, "amount": 10}, {"id": 2, "amount": 30}]
print("first call", average_order(a), " second call with the same data", average_order(a), "← the list remembers")
def average_order(orders):
    """Average amount, each order id counted once. None without orders."""
    by_id = {o["id"]: o["amount"] for o in orders}        # doubles fall away
    return sum(by_id.values()) / len(by_id) if by_id else None
assert average_order(a) == average_order(a) == 20
assert average_order(a + a[:1]) == 20                      # a double does not change it
assert average_order([]) is None
print("all three checks pass")
~~~
% A second pair of eyes before the letter goes out. You read over your own mistakes, somebody else does not.
! "LGTM" after ten seconds helps nobody. Say what you have checked, and what you have not.
? How do you give hard feedback kindly? || I describe what can happen and not what the person is: "With an empty list this divides by zero. What should the result be?" I say what is necessary and what is only a suggestion, and I name something good if there is something.
@ What do you look at first? | If the result is right | Spaces | Names of variables | The length of lines || A beautiful wrong program is wrong.
@ A change of 2,000 lines should be | split into small ones | accepted quickly | rejected without a word | printed || Nobody can read it properly.
@ Who should complain about spaces? | A formatter | The boss | The reviewer | The customer || Tools are never tired and never insulting.

=== batch-score | Scoring millions of rows at night | 7 | batch inference, chunks, idempotent, checkpoint, throughput
> Work through the rows in chunks, write each finished chunk down, and be able to go on after a crash.
& flow: read a chunk > score it > write it to its own place > tick it off > next chunk
Most models never need an API. Once a night, a table of results is enough. The three questions are: does it fit into memory, what if it breaks in the middle, and is every row there at the end?
~~~
import numpy as np, tempfile, json, time
from pathlib import Path
out = Path(tempfile.mkdtemp()); rng = np.random.default_rng(0); N, C = 100_000, 20_000; W = np.array([.5, -1, .2])
def read(i): return np.random.default_rng(i).normal(size=(min(C, N - i), 3))                          # stands for a query with a range of ids
def run(crash_at=None):
    done = 0
    for i in range(0, N, C):
        f = out / f"part-{i:07d}.json"
        if f.exists(): continue                                                                         # already done
        if crash_at == i: raise RuntimeError(f"power cut at row {i}")
        p = 1 / (1 + np.exp(-(read(i) @ W))); tmp = f.with_suffix(".tmp"); tmp.write_text(json.dumps({"rows": len(p), "mean": p.mean(), "bad": int(np.isnan(p).sum())})); tmp.rename(f); done += 1      # first finish, then give it its name
    return done
try: run(crash_at=60_000)
except RuntimeError as e: print(e, "| finished parts:", len(list(out.glob("part-*.json"))))
print("second start did", run(), "parts, third start", run())
r = [json.loads(f.read_text()) for f in sorted(out.glob("part-*.json"))]; assert sum(x["rows"] for x in r) == N and not any(x["bad"] for x in r); print("rows", sum(x["rows"] for x in r), "- complete, no gaps")
X = rng.normal(size=(20_000, 3)); t = time.perf_counter(); [float(x @ W) for x in X]; a = time.perf_counter() - t; t = time.perf_counter(); X @ W; print("together at least 20 times faster than one by one:", a > 20 * (time.perf_counter() - t))
~~~
% Reading a thick book with a bookmark. If the phone rings, you do not start again from page one.
! Adding results to one large file gives doubles after a crash. Write each chunk to its own place and replace it.
? How do you make sure that nobody uses half-finished results? || I write everything into a new place first, check the number of rows and the values, and only then switch a pointer or a view to the new version. So readers see either everything old or everything new.
@ Why chunks? | They fit into memory and can be repeated alone | They look nice | The model wants it | It is random || And progress is saved.
@ When is batch enough? | When answers from last night are fresh enough | Never | Only for small data | Only with a GPU || That is more often than people think.
@ What do you check at the end? | Number of rows, missing values, average | The colour | Only the time | Nothing || And compare with yesterday.

=== model-export | Saving and moving models: pickle, ONNX and friends | 6 | pickle, joblib, onnx, safetensors, serialisation, version
> A saved model is only useful together with its versions, its input form and a test that it still gives the same answers.
& grid: form, good, careful | pickle or joblib, one line, can run foreign code; needs the same versions | safetensors, only numbers; safe and quick, you need the code of the model | ONNX, runs in other languages; often faster, not every trick is supported
A pickle from a stranger is like a program from a stranger. It can do anything when you open it. Save weights as plain numbers when others should use them.
~~~
import pickle, json, numpy as np, sklearn, hashlib
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
rng = np.random.default_rng(0); X = rng.normal(5, 3, (300, 4)); y = (X[:, 0] > X[:, 1]).astype(int); m = make_pipeline(StandardScaler(), LogisticRegression()).fit(X, y)
blob = pickle.dumps(m); probe = X[:3]
card = {"made with": f"sklearn {sklearn.__version__}", "columns": ["a", "b", "c", "d"], "sha": hashlib.sha256(blob).hexdigest()[:12], "probe": probe.tolist(), "answers": m.predict_proba(probe)[:, 1].round(6).tolist()}
def load(blob, card):
    assert hashlib.sha256(blob).hexdigest()[:12] == card["sha"], "the file was changed"
    k = pickle.loads(blob); assert np.allclose(k.predict_proba(card["probe"])[:, 1], card["answers"], atol=1e-5), "it answers differently here"; return k
load(blob, card); print("loaded and checked,", len(blob), "bytes,", card["made with"])
s, l = m[0], m[1]; plain = json.dumps({"mean": s.mean_.tolist(), "scale": s.scale_.tolist(), "w": l.coef_[0].tolist(), "b": float(l.intercept_[0])})
def anywhere(x, p=json.loads(plain)): z = sum((v - a) / c * w for v, a, c, w in zip(x, p["mean"], p["scale"], p["w"])) + p["b"]; return 1 / (1 + 2.718281828459045 ** -z)
print("the same without sklearn:", round(anywhere(X[0]), 6), "=", card["answers"][0])
class Evil: __reduce__ = lambda self: (print, ("opening this pickle just ran my code!",))
pickle.loads(pickle.dumps(Evil()))
~~~
% A recipe in a bottle for somebody on another island. Write down which oven you had.
! Saving only the model and not the preparation is the most common mistake. Save the whole pipeline.
? Your model gives other results on the server than in the notebook. Where do you look? || At the versions of the libraries, the order and the types of the columns, the preparation, and missing values. I send the same three rows through both and compare after each step where they part.
@ Why are pickles from strangers dangerous? | They can run code when opened | They are too large | They are slow | They get old || Only open what you trust.
@ What do you save besides the model? | Versions, columns and a few test answers | The whole computer | Nothing | The password || So you notice at once if something is different.
@ What is ONNX for? | Running a model in another program or language | Training faster | Drawing charts | Storing tables || Train in Python, run in a phone app.

=== rollouts | Bringing out a new model safely | 7 | shadow, canary, ab test, rollback, blue green, champion challenger
> Let the new model run in the shadow first, then for a few people, then for all, and keep the way back open.
& flow: shadow: answers are only written down > canary: 1% of the people > A/B: 50% to 50% > everybody > old one stays ready
Each step answers another question. Shadow: does it run and are its answers sensible? Canary: does something break? A/B: is it really better for people?
~~~
import numpy as np, hashlib
def bucket(user, salt): return int(hashlib.sha256(f"{salt}:{user}".encode()).hexdigest(), 16) % 100
def which(user, share): return "new" if bucket(user, "model-7") < share else "old"
print({s: sum(which(u, s) == "new" for u in range(10_000)) / 10_000 for s in (1, 10, 50)}); print("same person, same side, also when the share grows:", all(which(u, 50) == "new" for u in range(10_000) if which(u, 10) == "new"))
rng = np.random.default_rng(1); n = 5000; old, new = rng.random(n), None; new = np.clip(old + rng.normal(0, .05, n), 0, 1); new[:100] = np.nan
print(f"shadow: {np.isnan(new).mean():.0%} without an answer, average difference {np.nanmean(abs(new - old)):.3f}, other decision in {np.nanmean((new > .5) != (old > .5)):.1%}")
def canary(err_new, err_old=.010, start=1, limit=1.5):
    share = start
    while share < 100:
        n = 200 * share; e = rng.binomial(n, err_new) / n; se = (err_old * (1 - err_old) / n) ** .5
        if e > err_old * limit and e > err_old + 2.5 * se: return f"stopped at {share}% and went back (errors {e:.1%})"
        share = min(share * 5, 100)
    return "went through to 100%"
print("good version:", canary(.010)); print("bad version :", canary(.05))
~~~
% New soup in the restaurant: first the cook tastes it, then table four, then it goes onto the menu.
! "It was better offline" is not enough. Real people behave differently from old data.
? When is a rollback not enough? || When the new version has already changed data: other formats, sent emails, prices paid. So I separate changes to the data from changes to the model, make them so that both versions can live with them, and think beforehand about what cannot be taken back.
@ What do users notice in shadow mode? | Nothing | Everything | Only errors | A new design || The answers are only written down.
@ Why divide by a hash of the user? | Each person always stays on the same side | It is faster | It is secret | It sorts || Otherwise people jump back and forth.
@ What must be ready before the start? | The way back | A party | More servers only | A new logo || One click, tested beforehand.

=== queues | Queues and background jobs | 7 | queue, worker, celery, retry, dead letter, async job
> Do not let people wait for slow work. Take the order, give them a number, and let workers do it in the background.
& flow: request > queue > worker 1, 2, 3 > result; three times failed > put aside for a person
A queue is a buffer. If a hundred orders come at once, nothing breaks. It only takes longer. If a worker dies, its job goes back into the queue.
~~~
from collections import deque
import random
random.seed(7)
class Queue:
    def __init__(s): s.todo, s.dead, s.done, s.tries = deque(), [], {}, {}
    def put(s, id, job):
        if id in s.done or any(i == id for i, _ in s.todo): return "already known"           # the same order twice: only once
        s.todo.append((id, job)); return "accepted"
    def work(s, f, limit=3):
        while s.todo:
            id, job = s.todo.popleft(); s.tries[id] = s.tries.get(id, 0) + 1
            try: s.done[id] = f(job)
            except Exception as e:
                if s.tries[id] >= limit: s.dead.append((id, str(e)))
                else: s.todo.append((id, job))                                                        # to the back, try later
def picture(j):
    if j == "broken": raise ValueError("not a picture")
    if random.random() < .4: raise TimeoutError("server busy")
    return f"small {j}"
q = Queue(); print([q.put(i, j) for i, j in ((1, "cat"), (2, "dog"), (3, "broken"), (1, "cat"))]); q.work(picture)
print("done", q.done); print("tries", q.tries); print("put aside", q.dead)
def wait(workers, jobs=100, each=3): return round(jobs * each / workers / 2, 1)
print("average wait for 100 jobs of 3 seconds:", {w: wait(w) for w in (1, 5, 20)})
~~~
% At the dry cleaner's you get a ticket. You do not stand there until the coat is clean.
! A job may run twice. So it must do no harm: send the email only if it has not been sent.
? How do you notice that something is wrong with a queue? || I watch how long the oldest job has been waiting, not only how many there are. I watch the pile of failed jobs and the number of repeated tries. A growing age means: too few workers, or one kind of job blocks the others.
@ Why use a queue? | Slow work does not block people | It is always faster | It saves memory | It needs no server || And peaks are smoothed.
@ What is a dead letter queue? | Jobs that failed too often | Old emails | Finished jobs | Secret jobs || A person looks at them.
@ What must a job be? | Harmless when it runs twice | Very short | Secret | Written in C || Nearly every queue delivers at least once, sometimes twice.

=== observability | Logs, metrics and traces | 7 | observability, metrics, traces, logs, slo, alert, prometheus
> Metrics tell you that something is wrong, traces tell you where, logs tell you why.
& grid: kind, looks like, answers | metric, a number every minute, is it getting worse? | trace, one request through all parts, where is the time lost? | log, one line for one event, what exactly happened?
Give every request a number and take it through all parts. Then you can put its story together. Set alarms on what people feel: errors and waiting. Not on every twitch of a processor.
~~~
import time, uuid, numpy as np, contextlib
SPANS = []
@contextlib.contextmanager
def span(name, tid, depth=[0]):
    depth[0] += 1; t = time.perf_counter()
    try: yield
    finally: depth[0] -= 1; SPANS.append((tid, t, depth[0], name, (time.perf_counter() - t) * 1000))
def answer(q):
    tid = uuid.uuid4().hex[:6]
    with span("answer", tid):
        with span("search", tid): time.sleep(.03)
        with span("model", tid):
            with span("load prompt", tid): time.sleep(.005)
            with span("generate", tid): time.sleep(.12)
    return tid
tid = answer("hello")
for _, _, d, n, ms in sorted((s for s in SPANS if s[0] == tid), key=lambda s: s[1]): print(f"{tid} {'  ' * d}{n:14s}{'#' * int(ms / 8)}")
rng = np.random.default_rng(0); ms = rng.gamma(4, 40, 10_000); ok = (rng.random(10_000) > .004) & (ms < 500)
goal = .99; left = 1 - (1 - ok.mean()) / (1 - goal); print(f"good requests {ok.mean():.2%}, goal {goal:.0%}, of the allowed mistakes {left:.0%} are left")
print("wake somebody up?", {h: f"{b:.0%} errors → " + ("yes" if b / (1 - goal) > 10 else "no, look tomorrow") for h, b in (("night 1", .02), ("night 2", .15))})
~~~
% A fever thermometer, an X-ray and what the patient tells you. You need all three.
! An alarm that rings every day is soon ignored. Every alarm must need an action, now.
? What is an error budget? || If 99 percent of the requests should be good, 1 percent may be bad. This 1 percent is the budget. As long as it is not used up, the team may take risks and bring out new things. If it is empty, stability comes first. So nobody has to argue by feeling.
@ Where is the time lost in one request? | A trace shows it | A metric | A log line | The bill || Each part is a bar.
@ What is a good reason for an alarm at night? | Many people get errors | A processor at 80% for a minute | A new user | A long log || Something that people feel.
@ What joins the logs of several services? | One number for each request | The date | The colour | The server's name || Take it along everywhere.

=== lakehouse | Lakes, warehouses and the lakehouse | 7 | data lake, warehouse, lakehouse, medallion, parquet, delta, iceberg, bronze silver gold
> Keep raw data untouched, clean it in a second place, and give people a third one that is ready to use.
& flow: bronze: exactly as it came > silver: clean, one row per thing > gold: numbers for people
A lake stores everything cheaply as files. A warehouse stores tables with strict rules and quick answers. A lakehouse puts a list of valid files on top of a lake, and so gets versions, safe changes and quick queries.
~~~
import pandas as pd, json
bronze = [{"file": "2026-03-01.json", "raw": '{"id":1,"eur":"10,50","city":"oslo "}'}, {"file": "2026-03-01.json", "raw": '{"id":1,"eur":"10,50","city":"oslo "}'}, {"file": "2026-03-02.json", "raw": '{"id":2,"eur":"abc","city":"Pune"}'}, {"file": "2026-03-02.json", "raw": '{"id":3,"eur":"7,00","city":"PUNE"}'}]
s = pd.DataFrame([{**json.loads(b["raw"]), "source": b["file"]} for b in bronze]); s["eur"] = pd.to_numeric(s["eur"].str.replace(",", "."), errors="coerce"); s["city"] = s["city"].str.strip().str.title()
bad, silver = s[s["eur"].isna()], s.dropna(subset=["eur"]).drop_duplicates("id"); print("silver\n", silver, "\nput aside:", bad["id"].tolist()); print("gold", silver.groupby("city")["eur"].sum().to_dict())
class Table:                                                       # the idea behind Delta and Iceberg: a list of valid files
    def __init__(t): t.files, t.log = {}, [[]]
    def write(t, name, rows, instead_of=()): t.files[name] = rows; t.log.append([f for f in t.log[-1] if f not in instead_of] + [name])      # one new line in the log makes it valid
    def read(t, version=-1): return [r for f in t.log[version] for r in t.files[f]]
t = Table(); t.write("a", [1, 2]); t.write("b", [3]); t.write("a2", [1, 20], instead_of=["a"]); print("now", t.read(), "| version 2, before the correction", t.read(2)); t.files["half"] = [99]; print("a half-written file is not seen:", 99 not in t.read())
~~~
% Muddy potatoes in the cellar, washed ones in the kitchen, chips on the table. Never throw away the cellar.
! A lake without order becomes a swamp. Without names, owners and a description nobody finds anything again.
? Why keep the raw data if you have cleaned it? || Because the cleaning can have a mistake, or a new question needs a field that I threw away. With the raw data I can build everything again. Without it the mistake is there for ever.
@ What is in bronze? | The data exactly as it came | Finished reports | Only good rows | Models || Never change it.
@ What does a lakehouse add to files? | A log of which files are valid | Colours | More disks | A new language || So changes are all or nothing.
@ Who uses gold? | People with reports and dashboards | Only machines | Nobody | The cleaning step || It is ready to be used.

=== dbt | Transformations as code: dbt | 7 | dbt, sql models, ref, tests, lineage, documentation
> Write each table as one SELECT in one file, name the tables it needs, and the tool builds everything in the right order.
& flow: raw.orders > stg_orders: cleaned > fct_revenue: joined > report
So the steps that turn raw data into reports live in Git, with tests and descriptions, and not in the head of one person or in forty saved queries.
~~~
import re, graphlib
models = {"stg_orders": "select id, customer, amount * 1.0 as amount from raw_orders where status = 'paid'",
          "stg_customers": "select id, trim(name) as name from raw_customers",
          "revenue": "select c.name, sum(o.amount) as total from {{ ref('stg_orders') }} o join {{ ref('stg_customers') }} c on c.id = o.customer group by c.name",
          "top": "select * from {{ ref('revenue') }} order by total desc limit 1"}
deps = {m: set(re.findall(r"ref\('(\w+)'\)", q)) for m, q in models.items()}; order = list(graphlib.TopologicalSorter(deps).static_order()); print("build order:", order)
for m in order: print(f"create table {m} as", re.sub(r"\{\{ ref\('(\w+)'\) \}\}", r"dev.\1", models[m])[:78], "…")
def upstream(m): return {m} | {u for d in deps[m] for u in upstream(d)}
print("changed: stg_orders → build again:", [m for m in order if "stg_orders" in upstream(m)])
rows = {"stg_customers": [(1, "Ana"), (2, None), (2, "Leo")]}
tests = {"unique id": lambda r: len({x[0] for x in r}) == len(r), "name is there": lambda r: all(x[1] for x in r)}
print({t: "pass" if f(rows["stg_customers"]) else "FAIL" for t, f in tests.items()})
~~~
~~~sql
-- what a model looks like when it is built
SELECT c.city, COUNT(*) AS orders, SUM(o.amount) AS total
FROM orders o JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city ORDER BY total DESC;
~~~
% A cookbook in which each recipe says which other recipe it needs: "take the sauce from page 12".
! The same rule written in five reports will soon be five different rules. Write it once and refer to it.
? What does an incremental model do? || It does not build the whole table again but adds or changes only new rows, for example those of the last three days. That is quicker and cheaper. The price is more care: late data and changed rules need a full rebuild from time to time.
@ What does ref() do? | It names another model, and so the order is known | It makes a link to the web | It copies a file | It runs a test || The tool builds the net from it.
@ What is one dbt model? | One SELECT in one file | A neural network | A dashboard | A server || The tool turns it into a table or a view.
@ Where do the files live? | In Git | In emails | Only in the database | In a spreadsheet || With history and review.

=== incidents | When it breaks: incidents and learning from them | 7 | incident, rollback, postmortem, on call, root cause, runbook
> First stop the damage, then look for the cause, then make sure that it cannot happen like this again.
& flow: notice > stop the damage: go back > tell people > find the cause > write it down > repair the system
In the middle of a fire you do not study the wires. Going back to yesterday's version is nearly always the best first step. Afterwards write down what happened, without looking for somebody to blame.
~~~
from datetime import datetime as D
log = [("14:00", "deploy", "model 1.8 goes live"), ("14:05", "metric", "missing values in column km: 0% → 38%"), ("14:40", "alarm", "error rate 9%"), ("14:52", "action", "back to model 1.7"), ("14:55", "metric", "error rate 0.3%"), ("16:30", "cause", "new app version sends 'km' as text")]
t = {k: D.strptime(h, "%H:%M") for h, k, _ in log[::-1]}; m = lambda a, b: int((t[b] - t[a]).seconds / 60)
print(f"noticed after {m('deploy', 'alarm')} minutes, stopped {m('alarm', 'action')} minutes later"); print("an alarm on missing values would have rung", int((D.strptime('14:40', '%H:%M') - D.strptime('14:05', '%H:%M')).seconds / 60), "minutes earlier")
changes = [f"commit {i}" for i in range(1, 65)]; bad_from = 41; lo, hi, steps = 0, len(changes) - 1, 0
while lo < hi:
    mid = (lo + hi) // 2; steps += 1
    if mid + 1 >= bad_from: hi = mid                               # broken here already: look earlier
    else: lo = mid + 1
print("found", changes[lo], "of 64 in", steps, "tests")
def fallback(x, model, rule):
    try: y = model(x); assert 0 <= y <= 1; return y, "model"
    except Exception: return rule(x), "simple rule"
print(fallback({"km": "12"}, lambda x: x["km"] / 100, lambda x: .1))
~~~
% The tap has burst. First turn off the water, then mop, then ask why. Not the other way round.
! "Leo made a mistake" is not a cause. Why was it possible that one mistake could do so much?
? What stands in a good report after an incident? || What people noticed and for how long, the timeline, how it was found and stopped, the causes behind the cause, what went well, and three to five improvements with a name and a date. Without blame, or next time nobody will tell the truth.
@ What do you do first? | Limit the damage, usually go back | Find the guilty one | Read all the code | Write the report || The cause can wait, people cannot.
@ How many tests do you need to find the bad one of 64 changes? | 6 | 64 | 32 | 1 || Halve each time. Git calls it bisect.
@ What is a fallback? | A simple answer if the model fails | A new model | A backup of the data | A meeting || Better a rough rule than an error page.
`);
