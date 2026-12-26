/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== terminal | The terminal in one lesson | 8 | linux, bash, command line, shell, ssh, grep
> The terminal is a conversation: you type a short command, the computer answers.
& grid: type ; it does | pwd and ls ; where am I? what is here? | cd data ; go into a folder | cp, mv, rm ; copy, move, delete for good | cat, head, tail -f ; show a file, its start, follow it live | grep "error" log.txt ; find lines | ssh me@server ; work on another computer
Commands can be joined with a **pipe** «|»: the output of one becomes the input of the next. «>» writes to a file and «>>» adds to it. This lets small tools do big jobs.
~~~norun
ls -lh data/                              # sizes people can read
head -3 sales.csv                         # first lines
wc -l sales.csv                           # how many lines?
grep -c "refund" sales.csv                # how many mention refund?

cut -d, -f3 sales.csv | sort | uniq -c | sort -rn | head -5     # top 5 values of column 3

export API_KEY="..."                      # an environment variable, not in your code
nohup python train.py > train.log 2>&1 &  # keep running after you close the window
tail -f train.log                         # watch it
ps aux | grep train.py; kill 12345        # find it, stop it
nvidia-smi                                # how busy is the graphics card?
df -h; du -sh *                           # how full is the disk, and what fills it?
~~~
~~~
from collections import Counter          # the same pipe, in Python
lines = ["1,Ana,paid", "2,Leo,refund", "3,Mei,paid", "4,Sam,paid", "5,Kim,refund"]
print(Counter(l.split(",")[2] for l in lines).most_common(5))
~~~
**Tab** completes names, the **up arrow** repeats, **Ctrl+C** stops, and «man grep» shows help.
! «rm -rf» deletes at once, without a bin to restore from. Read the line twice, and never paste one you do not understand.
* small tools joined by ==pipes==
* > writes over, >> adds
* Tab, arrow up, Ctrl+C
* secrets → environment variables
* rm has no undo
? A job on a server stopped overnight. How do you find out why? || I look at the end of its log with tail, search for "error" with grep, and check whether the disk is full with df and whether memory ran out in the system log. Then I start it again in a way that survives closing the window and writes its output to a file.
@ What does "sort names.txt > out.txt" do? | Writes the sorted lines to out.txt | Adds to names.txt | Shows both files | Deletes names.txt || The arrow sends output to a file.
@ To follow a log as it grows, use | tail -f | head | cat once | ls || It keeps printing new lines.
@ Where should an API key go? | An environment variable | The script | The file name | The README || It stays out of your code and its history.

=== envs | Environments and pinned versions | 8 | virtual environment, requirements, lock file, uv, conda, poetry, reproducibility
> "It works on my machine" means you forgot to write down what your machine has.
& nest: Computer and its drivers | Python 3.12 | Project environment: exact versions of every library
A project needs three things written down: the Python version, the libraries you chose, and the **exact** version of everything they pull in. The last one is the **lock file**.

**uv** is fast and does it all in one tool. **Conda** can also install things that are not Python, such as CUDA. **Docker** goes one step further and packs the operating system too.
~~~norun
uv init shop-forecast && cd shop-forecast
uv add pandas scikit-learn            # writes pyproject.toml and uv.lock
uv run python train.py                # runs with exactly those versions
uv sync                               # a colleague rebuilds the same setup

python -m venv .venv && source .venv/bin/activate      # the classic way
pip install -r requirements.txt
pip freeze > requirements.txt
~~~
~~~
import sys, platform, random, importlib.metadata as md
import numpy as np
def snapshot(names=("numpy",)):
    return {"python": sys.version.split()[0], "system": platform.system(), **{n: md.version(n) for n in names}}
print(snapshot())

def seed_all(s=42): random.seed(s); np.random.seed(s)         # and torch.manual_seed(s)
seed_all(); a = np.random.rand(2); seed_all(); print("same numbers again:", (a == np.random.rand(2)).all())

new = "2.3.1"; old = "2.2.9"                                   # major.minor.patch
print("safe update?", new.split(".")[0] == old.split(".")[0], "(same first number: no planned breaks)")
~~~
! «pandas» with no version in the list means "whatever is newest that day". Six months later the project may not run.
* one environment per project
* pyproject = what I want, ==lock file = exactly what I got==
* write down the Python version too
* set seeds, save versions with results
* commit the lock file, not the .venv folder
? A model gives slightly different results on a colleague's computer. Why? || Different library versions, another random seed, a different order of rows, or small rounding differences between processors and graphics cards. I compare the lock files and seeds first. Tiny differences from hardware are normal, so tests should allow a small margin.
@ A lock file records | Exact versions of all packages | Passwords | Your code | The dataset || Including the ones installed indirectly.
@ Which belongs in Git? | The lock file | The .venv folder | API keys | Large raw data || The environment can be rebuilt from it.
@ Version 2.4.1 to 3.0.0 tells you | Something may break | Only bugs were fixed | It is the same | It is older || The first number changed.

=== project-structure | From notebook to project | 8 | project structure, refactoring, src layout, makefile, notebook, modular code
> A notebook is a sketchbook. When a sketch works, build it properly.
& tree: my-project | README: what and how | src: functions | tests: checks | notebooks: sketches | config: settings | data: never in Git
Move code out of the notebook when you use it twice, or when others need it. Turn cells into **functions** with clear inputs and outputs. Keep **settings** in a file, not scattered through the code.

Then one command should run everything from raw data to result. That is the real test of a tidy project.
~~~
# before: a cell that depends on whatever ran above it
# df = df[df.x > 0]; df["y"] = df.x * RATE; print(df.y.sum())

from dataclasses import dataclass
@dataclass(frozen=True)
class Config:
    rate: float = 1.2
    min_x: float = 0

def clean(rows, cfg):    return [r for r in rows if r["x"] > cfg.min_x]
def add_price(rows, cfg): return [{**r, "y": round(r["x"] * cfg.rate, 2)} for r in rows]
def total(rows):         return round(sum(r["y"] for r in rows), 2)

def run(rows, cfg=Config()):                    # the whole path in one place
    return total(add_price(clean(rows, cfg), cfg))

data = [{"x": 10}, {"x": -3}, {"x": 5}]
print(run(data), run(data, Config(rate=2)))
assert run([]) == 0 and data[0] == {"x": 10}    # empty input works, input is unchanged
print("checks passed")
~~~
## Notebook hygiene
Run "restart and run all" before you share. Hidden order is the most common reason that a notebook fails for others.
! Do not build the perfect structure on day one. Start small and tidy up when the second use appears.
* used twice → function
* settings in ==one place==
* one command runs it all
* restart and run all before sharing
* README: what, why, how to run
? How do you turn a messy notebook into something a team can use? || I restart it and make it run from top to bottom. Then I save its current result as a check, move steps into functions one by one, and compare after each move. I put settings in one file, add tests for the risky functions, and write how to run it.
@ Code should move out of a notebook when | You need it a second time | It has comments | It is long | It draws a chart || Copies soon differ.
@ "Restart and run all" catches | Cells that only worked in a hidden order | Slow code | Wrong titles | Large files || It starts from a clean state.
@ Best place for a learning rate used in three files? | One settings file | Copied in each | The file name | A comment || Then it can never disagree with itself.

=== testing-ml | Testing machine learning code | 9 | testing, unit test, data test, model test, behavioural testing, pytest
> Test the code, test the data, and test how the model behaves.
& stack: Whole path: a tiny run from start to end | Model behaviour: does it react as it should? | Data: ranges, missing values, keys | Functions: small and fast, the most of them
You cannot test for "accuracy is exactly 0.87". You can test things that must **always** hold.

**Invariance**: changing a name should not change a credit decision. **Direction**: more debt should not lower the risk. **Minimum**: simple, obvious cases must be right. **Better than before**: a new model must beat the old one on the same data.
~~~
import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
X = np.column_stack([rng.normal(50, 15, 800), rng.normal(20, 8, 800), rng.integers(0, 2, 800)])    # income, debt, group
y = (X[:, 1]*2 - X[:, 0] + rng.normal(0, 10, 800) > 0).astype(int)
model = LogisticRegression(max_iter=1000).fit(X, y); risk = lambda A: model.predict_proba(np.atleast_2d(A))[:, 1]

def test_output_is_a_probability():  p = risk(X); assert ((p >= 0) & (p <= 1)).all() and len(p) == len(X)
def test_more_debt_never_lowers_risk():
    a = X[:200].copy(); b = a.copy(); b[:, 1] += 10; assert (risk(b) >= risk(a)).all()
def test_group_hardly_matters():
    a = X[:200].copy(); b = a.copy(); b[:, 2] = 1 - b[:, 2]; assert abs(risk(a) - risk(b)).max() < .05
def test_can_learn_ten_rows():       # a learner that cannot memorise 10 rows has a bug
    i = np.r_[np.where(y == 0)[0][:5], np.where(y == 1)[0][:5]]
    assert LogisticRegression(C=1e6, max_iter=5000).fit(X[i], y[i]).score(X[i], y[i]) == 1
def test_same_row_same_answer():     assert risk(X[0])[0] == risk(X[:5])[0]
for t in [v for k, v in list(globals().items()) if k.startswith("test_")]:
    try: t(); print("pass  ", t.__name__)
    except AssertionError: print("FAIL  ", t.__name__)
~~~
A failing test is good news. It found the problem before a user did.
! A test that needs an hour will be skipped. Keep most of them under a second, with tiny data.
* ==what must always be true?== test that
* invariance, direction, obvious cases
* can it memorise ten rows?
* data checks at the door
* fast tests on every push, slow ones at night
? How do you test a model whose results change a little with each training run? || I do not check exact numbers. I check ranges, such as accuracy above a floor on a fixed set, and rules that must always hold. I fix the seed for tests of the code, and compare a new model with the current one on the same data with a small margin.
@ "Changing the customer's name must not change the answer" is a test of | Invariance | Direction | Speed | Data types || The output should stay the same.
@ A network cannot memorise 10 examples. Most likely | There is a bug | It needs more data | It is overfitting | The test is wrong || Memorising a few rows should be easy.
@ Most of your tests should be | Small and fast | End to end | Run by hand | About exact accuracy || They run often and point to the cause.

=== config-logging | Settings, logs and failing well | 8 | logging, configuration, retry, timeout, observability, structured logs
> In real use you are not there to watch. The logs are your eyes.
& flow: job starts: write settings > each step: count and time > trouble: retry, then alert > job ends: write a summary
**Settings** come from outside: a file, environment variables or the command line. The same code then runs on your laptop and on the server.

**Structured logs** are lines of JSON, with a time, a level and named values. They can be searched and counted. Give each run or request an **id**, so you can follow it through all the parts.

**Levels**: DEBUG for detail, INFO for normal steps, WARNING for odd but fine, ERROR for something that failed.
~~~
import json, time, os, uuid, functools
os.environ.setdefault("BATCH", "3")
CFG = {"batch": int(os.environ["BATCH"]), "retries": 3}
run = uuid.uuid4().hex[:6]
def log(level, event, **k): print(json.dumps({"level": level, "event": event, "run": run, **k}))

def retry(times, wait=.01, only=(ConnectionError,)):          # only for errors that may go away
    def deco(f):
        @functools.wraps(f)
        def g(*a, **k):
            for n in range(1, times + 1):
                try: return f(*a, **k)
                except only as e:
                    log("WARNING", "retry", step=f.__name__, attempt=n, reason=str(e))
                    if n == times: raise
                    time.sleep(wait * 2**n)
        return g
    return deco
state = {"n": 0}
@retry(CFG["retries"])
def load():
    state["n"] += 1
    if state["n"] < 3: raise ConnectionError("server busy")
    return list(range(10))
log("INFO", "start", **CFG); t = time.perf_counter(); rows = load(); bad = [r for r in rows if r % 4 == 0]
log("INFO", "done", rows=len(rows), dropped=len(bad), seconds=round(time.perf_counter() - t, 2))
if len(bad)/len(rows) > .2: log("ERROR", "too_many_dropped", share=len(bad)/len(rows))
~~~
! Never log passwords, keys or personal data. Logs are copied, kept and read by many people.
* settings from outside, not in the code
* JSON lines + ==an id for each run==
* retry only what can heal by itself
* always set timeouts
* log counts in and out of every step
? Which errors should you retry and which not? || I retry things that may pass by themselves: a lost connection, a busy server, a rate limit, each time waiting longer. I do not retry wrong input, a missing file or a refused login, since the result will be the same. After a few tries I stop and raise an alert.
@ Retrying is right for | A server that is busy for a moment | A wrong password | Bad input data | A typing mistake in code || Only temporary faults heal.
@ Why log JSON rather than plain sentences? | It can be searched and counted by machine | It is shorter | It looks nicer | It hides errors || Each value has a name.
@ A log line should never contain | A customer's card number | The run id | The row count | The time taken || Logs are widely readable.

=== api-design | Designing a prediction API | 9 | rest api, fastapi, pydantic, http, validation, idempotency, versioning
> An API is a promise: send this, get that, every time.
& flow: request > is it allowed? > is it valid? > model > answer with version > log
Four verbs cover most needs. **GET** reads, **POST** creates or computes, **PUT** replaces, **DELETE** removes. The reply's code tells what happened: **2xx** fine, **4xx** your mistake, **5xx** our mistake.

A good prediction API checks its input, answers with the **model version**, limits the size of requests, offers a health check, and explains its errors in plain words.
~~~
from dataclasses import dataclass
MODEL = {"version": "2026-12-01", "w": (.02, .5), "b": -2.0}
class Bad(Exception): pass
def check(d):
    known = {"distance_km": (0, 2000), "items": (1, 500)}
    if extra := set(d) - set(known): raise Bad(f"unknown field: {sorted(extra)[0]}")
    for k, (lo, hi) in known.items():
        if k not in d: raise Bad(f"{k} is missing")
        if isinstance(d[k], bool) or not isinstance(d[k], (int, float)): raise Bad(f"{k} must be a number")
        if not lo <= d[k] <= hi: raise Bad(f"{k} must be between {lo} and {hi}")
    return d["distance_km"], d["items"]
def handle(method, path, body=None):
    if path == "/health": return 200, {"ok": True}
    if path != "/v1/predict": return 404, {"error": "no such address"}
    if method != "POST": return 405, {"error": "use POST"}
    try: x = check(body or {})
    except Bad as e: return 422, {"error": str(e)}
    z = sum(w*v for w, v in zip(MODEL["w"], x)) + MODEL["b"]
    return 200, {"late_risk": round(1/(1 + 2.718281828**-z), 3), "model_version": MODEL["version"]}
for r in (("GET", "/health"), ("POST", "/v1/predict", {"distance_km": 40, "items": 3}), ("POST", "/v1/predict", {"distance_km": "far", "items": 3}),
          ("POST", "/v1/predict", {"distance_km": 40, "items": 3, "vip": 1}), ("GET", "/v1/predict")): print(r[:2], handle(*r))
~~~
With **FastAPI** and **Pydantic** you write the types, and the checks and documentation are made for you.
## When it takes long
If the work takes more than a few seconds, accept the job, return an id at once (code 202), and let the client ask for the result later.
! Never change the meaning of a field in place. Add «/v2» and keep «/v1» alive until its users have moved.
* GET reads, POST computes
* 4xx = your input, 5xx = our fault
* check everything, ==say what is wrong==
* return the model version
* long job → id now, result later
? Why return the model version with each prediction? || When someone asks about a strange answer from last month, I can find exactly which model gave it, repeat it and compare. It also lets me check that all servers run the same version, and split results by version when I roll out a new one.
@ The client sends text where a number belongs. Reply with | 422 or 400 | 200 | 500 | 301 || It is a mistake in the request.
@ A prediction takes 5 minutes. Best design? | Return a job id and let them ask later | Keep the connection open | Refuse | Send half an answer || Long open requests break easily.
@ A new field changes what "score" means. You should | Publish a new version | Change it quietly | Rename the server | Remove the docs || Old users would get wrong results.

=== docker | Docker, step by step | 9 | docker, dockerfile, image, container, layers, compose, registry
> Pack your program with everything it needs, and it runs the same on every computer.
& nest: Computer | Docker | Container: small Linux + Python + libraries + your code
An **image** is the packed box, and it never changes. A **container** is a running copy. A **Dockerfile** is the recipe. A **registry** is the shelf where images are kept.

Each line of the recipe makes a **layer**, and layers are reused if nothing above them changed. So put slow things that rarely change, such as installing libraries, **before** your code.
~~~norun
# Dockerfile
FROM python:3.12-slim AS build
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/deps -r requirements.txt    # slow, rarely changes

FROM python:3.12-slim
RUN useradd -m app                                   # do not run as the boss user
COPY --from=build /deps /usr/local
WORKDIR /app
COPY src/ src/
COPY model.joblib .
USER app
HEALTHCHECK CMD python -c "import urllib.request as u; u.urlopen('http://localhost:8000/health')"
CMD ["uvicorn", "src.app:app", "--host", "0.0.0.0", "--port", "8000"]

# in the terminal
# docker build -t late-risk:1.4 .
# docker run -p 8000:8000 -e LOG_LEVEL=info late-risk:1.4
# docker logs -f <id>      docker exec -it <id> bash
~~~
~~~
steps = [("base", 20), ("requirements.txt", 1), ("pip install", 90), ("copy code", 1)]      # seconds
def build(order, changed):
    t, dirty = 0, False
    for name, sec in order:
        dirty |= name == changed or (name == "copy code + list" and changed == "copy code")
        t += sec if dirty else 0
    return t
print("libraries first, code changed:", build(steps, "copy code"), "seconds")
print("code copied first, code changed:", build([("base", 20), ("copy code + list", 1), ("pip install", 90)], "copy code"), "seconds")
~~~
«docker compose» starts several containers together, such as an API, a database and a cache.
! Do not put secrets in an image. Every layer can be read by anyone who has it, even if a later line deletes the file.
* image = box, container = running box
* ==rarely changed lines first==
* slim base, two stages → small image
* not as root, with a health check
* data lives outside, in a volume
? Your Docker build takes 5 minutes after each small code change. How do you fix it? || The code is probably copied before the libraries are installed, so each change repeats the install. I copy only the requirements file first, install, and copy the code last. I also add a .dockerignore, so data and notebooks do not travel along.
@ A container is | A running copy of an image | A recipe | A server | A backup || You can start many from one image.
@ Files written inside a container are lost when it is removed, unless they are in | A volume | A layer | The Dockerfile | The registry || Volumes live outside the container.
@ Why run as a normal user inside the container? | Less damage if someone breaks in | It is faster | Python needs it | To save space || Fewer rights, fewer risks.

=== cicd | CI/CD for machine learning | 8 | ci/cd, github actions, continuous integration, model validation, automation
> Every change is checked by a machine, and only what passes goes live.
& flow: push > tests > tiny training run > compare with the live model > build image > small share of users > everyone
**Continuous integration** runs checks on each push. **Continuous delivery** gets passing work ready to release. For machine learning there is a third: **continuous training**, where new data starts a new run.

The key step is the **gate**: the new model must beat the live one on the same data, must not be worse for any important group, and must be fast enough.
~~~norun
# .github/workflows/check.yml
name: check
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v5
      - run: uv sync
      - run: uv run ruff check .
      - run: uv run pytest -q
      - run: uv run python train.py --sample 1000      # does the whole path still run?
      - run: uv run python compare.py --against live
~~~
~~~
def gate(new, live, min_gain=0.0, max_drop=.01, max_ms=50):
    why = []
    if new["auc"] < live["auc"] + min_gain: why.append(f"overall {new['auc']} is not better than {live['auc']}")
    for g in live["groups"]:
        if new["groups"][g] < live["groups"][g] - max_drop: why.append(f"worse for {g}: {live['groups'][g]} to {new['groups'][g]}")
    if new["ms"] > max_ms: why.append(f"too slow: {new['ms']} ms")
    return ("RELEASE", []) if not why else ("STOP", why)
live = {"auc": .81, "ms": 20, "groups": {"new users": .74, "old users": .83}}
print(gate({"auc": .83, "ms": 25, "groups": {"new users": .75, "old users": .85}}, live))
print(gate({"auc": .84, "ms": 60, "groups": {"new users": .66, "old users": .88}}, live))
~~~
The second model is better on average, yet worse for new users and too slow. A person looking only at the average would have shipped it.
! Practise the way back. If you cannot return to the old model within minutes, you are not ready to release.
* each push: style, tests, tiny run
* gate: ==better overall, not worse for any group, fast==
* release to a few, then all
* one click to go back
* keep secrets in the CI's vault
? What would you check automatically before a new model goes live? || That the code and data tests pass, that it beats the live model on recent data, that no important group gets worse, that speed and size are within limits, and that it answers a few known cases correctly. Then a small share of traffic, watched, before everyone.
@ The gate compares the new model with | The live model on the same data | Last year's score | A random guess | The training score || Only then is it a fair fight.
@ Better overall but much worse for new users. You | Hold it back and investigate | Release it | Delete the group | Hide the number || An average can hide harm.
@ A tiny training run in CI checks that | The whole path still works | The model is accurate | The data is large | The GPU is fast || It finds broken steps early.

=== pipelines | Data pipelines and Airflow | 9 | airflow, dag, orchestration, idempotent, backfill, dagster, prefect, scheduling
> A pipeline is a to-do list with arrows: what runs, in which order, and what happens if a step fails.
& flow: get orders > check > clean > features > predict > publish
The list with arrows is a **DAG**: directed (arrows have a direction), acyclic (no loops). Tools such as **Airflow**, **Dagster** and **Prefect** start the steps on time, run them in order, retry failures and show what happened.

Three rules make life easy. **Idempotent**: running a step twice gives the same result. **By date**: each run handles one day, given as input. **Small steps**: so you can repeat one without repeating all.
~~~
from graphlib import TopologicalSorter
dag = {"clean": {"get_orders", "get_stock"}, "features": {"clean"}, "predict": {"features"}, "report": {"clean"}, "publish": {"predict", "report"}}
s = TopologicalSorter(dag); s.prepare(); wave = 1
while s.is_active():
    now = s.get_ready(); print(f"wave {wave}: {sorted(now)}"); s.done(*now); wave += 1

table = {}                                                     # day → rows
def bad_load(day, rows): table.setdefault(day, []).extend(rows)      # adds each time
def good_load(day, rows): table[day] = list(rows)                    # replaces that day
bad_load("03-01", [10, 20]); bad_load("03-01", [10, 20]); print("run twice, adding:   ", sum(table["03-01"]))
good_load("03-01", [10, 20]); good_load("03-01", [10, 20]); print("run twice, replacing:", sum(table["03-01"]))
for day in ("02-27", "02-28"): good_load(day, [5])                    # backfill: fill the past, day by day
print("days loaded:", sorted(table))
~~~
~~~norun
from airflow.sdk import dag, task
import pendulum
@dag(schedule="0 6 * * *", start_date=pendulum.datetime(2026, 1, 1, tz="UTC"), catchup=False, default_args={"retries": 3})
def daily_forecast():
    @task
    def get_orders(ds=None): return f"raw/{ds}.parquet"        # ds = the day this run is about
    @task
    def predict(path): ...
    predict(get_orders())
daily_forecast()
~~~
! Do not write "today" inside a step. If the run is late or repeated, today is the wrong day. Take the date from the schedule.
* DAG = steps + arrows, no loops
* idempotent: ==replace the day, do not add==
* date comes in as an input
* retry, then alert
* backfill = run the past again
? A step failed last night. It is now noon. What makes recovery easy? || The step handles one fixed day and replaces its output, so I can fix the cause and run it again for that day without double counting. Later steps wait for it and then run. If steps used "today" or added rows, I would have to clean up by hand first.
@ Idempotent means | Running twice gives the same result | It runs once | It never fails | It runs in parallel || Retries become safe.
@ Why is "acyclic" important? | A loop could never finish | It is faster | It saves memory | Dates need it || Each step waits for the ones before.
@ Backfilling means | Running the pipeline for past days | Deleting old data | Adding memory | Sorting tables || You fill in missing history.

=== tracking | Tracking experiments | 8 | experiment tracking, mlflow, weights and biases, reproducibility, model registry
> If you cannot say how you got your best result, you do not have it.
& grid: write down, because | code version, which program? | data version, which rows? | settings and seed, which choices? | scores per group, how good and for whom? | model file, to use it again | a note on why, you will forget
After thirty runs nobody remembers what "final_v2_new" was. A tracker such as **MLflow** or **Weights & Biases** saves all of this and lets you sort and compare.

A **model registry** adds names and stages: this version is a candidate, that one is live, and here is who approved it.
~~~
import hashlib, json, time
from sklearn.datasets import load_wine
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
RUNS = []
def track(note, **p):
    X, y = load_wine(return_X_y=True)
    s = cross_val_score(RandomForestClassifier(random_state=p.get("seed", 0), n_estimators=p["trees"], max_depth=p["depth"]), X, y, cv=4)
    RUNS.append({"id": hashlib.sha1(json.dumps(p, sort_keys=True).encode()).hexdigest()[:6], "data": hashlib.sha1(X.tobytes()).hexdigest()[:6],
                 **p, "score": round(float(s.mean()), 3), "spread": round(float(s.std()), 3), "note": note})
track("first try", trees=20, depth=2); track("deeper", trees=20, depth=6); track("more trees", trees=60, depth=6)
for r in sorted(RUNS, key=lambda r: -r["score"]): print(r)

registry = {"wine": {"live": RUNS[0]["id"], "candidate": max(RUNS, key=lambda r: r["score"])["id"]}}
print(registry)
~~~
With MLflow the core is four lines: «mlflow.start_run()», «log_params», «log_metrics» and «log_model».
! Write the idea **before** the run: "I expect deeper trees to help rare classes". Otherwise you will explain any result afterwards.
* code + data + settings + scores + model
* automatic, ==not by hand==
* one line on why
* compare by spread, not only by mean
* registry: which one is live?
? What is the smallest useful experiment tracking for a solo project? || A script that writes one line per run to a file: date, Git commit, data hash, all settings, seed, scores with their spread, and a short note. It takes ten minutes to add. I move to MLflow when I need to compare many runs or share them.
@ Two runs score 0.94 and 0.95, each with a spread of 0.03. You conclude | No clear difference | The second is better | The first is better | Both are wrong || The gap is within the noise.
@ A model registry tells you | Which version is live | The learning rate only | The price | The weather || And who approved it, and when.
@ Why save a hash of the data? | To know if two runs used the same data | To hide it | To make it smaller | To speed up training || Any change gives a new hash.

=== data-versioning | Versioning data and tracing its path | 8 | data versioning, dvc, lineage, delta lake, time travel, dataset
> Code has history. Give your data history too, or you cannot repeat anything.
& flow: orders v3 > clean v7 > features v2 > model v12 > the report on Monday
Git is not made for large files. **DVC** keeps a small text file with the data's fingerprint in Git, and the data itself in cloud storage. **Delta Lake** and **Iceberg** tables remember older versions, so you can ask "as it was on 1 March".

**Lineage** is the map of what was made from what. It answers two questions: where does this number come from? And if this source is wrong, what else is affected?
~~~
import hashlib, json
STORE, LOG = {}, []
def put(name, rows):                                          # content decides the address
    raw = json.dumps(rows, sort_keys=True).encode(); h = hashlib.sha256(raw).hexdigest()[:8]
    STORE.setdefault(h, raw); LOG.append((name, h)); return h
def get(h): return json.loads(STORE[h])
v1 = put("orders", [{"id": 1, "eur": 10}]); v2 = put("orders", [{"id": 1, "eur": 10}, {"id": 2, "eur": 7}]); v3 = put("orders", [{"id": 1, "eur": 10}])
print("versions", LOG, "| stored copies:", len(STORE)); print("as it was at first:", get(v1))

made_from = {"clean": ["orders"], "features": ["clean", "weather"], "model": ["features"], "report": ["clean"], "alerts": ["model"]}
def upstream(x):   return {x} | {u for p in made_from.get(x, []) for u in upstream(p)}
def downstream(x): return {x} | {d for k, ps in made_from.items() if x in ps for d in downstream(k)}
print("the alerts depend on:", sorted(upstream("alerts") - {"alerts"}))
print("weather was wrong, so check:", sorted(downstream("weather") - {"weather"}))
~~~
Going back to earlier content costs nothing: the third version has the same fingerprint as the first.
! If a person asks you to delete their data, old versions contain it too. Plan how to remove it from history before you keep everything for ever.
* Git holds the fingerprint, ==storage holds the data==
* same content, same hash
* time travel: "as of" a date
* lineage: where from, what is affected
* deletion must reach old versions
? A number in last month's report is questioned. How do you check it? || I look up which data version, code commit and model made that report, rebuild it from those, and compare. Lineage shows me every step in between. Without versions the source table has changed since, and I could only guess.
@ DVC stores in Git | A small file with the data's hash | The whole dataset | Only the model | Passwords || The large files live elsewhere.
@ A source table had an error for two days. Lineage tells you | Everything built from it | Who wrote Python | The table's size | The cost || You know what to repair.
@ The same content saved twice gets | The same hash, stored once | Two hashes | An error | A random name || The address comes from the content.

=== drift | Detecting drift in practice | 9 | drift detection, psi, ks test, monitoring, alert fatigue, feature drift, prediction drift
> Alarms that ring every day get ignored. Watch few things, and make each alarm mean something.
& flow: compare this week with a reference > size of the change > does this feature matter? > alert, or only note it
**What to compare**: this week against a stable reference period. **How**: PSI or the largest gap between two curves (KS) for numbers, and shares for categories. **How much**: use the **size** of the change, not the p-value. With millions of rows every tiny change is "significant".

Predictions first. If their spread moves, something upstream changed. Weigh the drift of each feature by how much the model uses it.
~~~
import numpy as np
from scipy.stats import ks_2samp
rng = np.random.default_rng(0)
def psi(a, b, k=10):
    e = np.quantile(a, np.linspace(0, 1, k + 1)); e[0], e[-1] = -np.inf, np.inf
    p, q = np.histogram(a, e)[0]/len(a) + 1e-6, np.histogram(b, e)[0]/len(b) + 1e-6; return ((q - p)*np.log(q/p)).sum()
ref = {"age": rng.normal(40, 10, 100_000), "basket": rng.lognormal(3, .5, 100_000), "hour": rng.uniform(0, 24, 100_000)}
now = {"age": rng.normal(40.3, 10, 100_000), "basket": rng.lognormal(3.4, .5, 100_000), "hour": rng.uniform(0, 24, 100_000)}
use = {"age": .5, "basket": .45, "hour": .05}                     # how much the model relies on each
print(f"{'feature':8s} {'p-value':>9s} {'PSI':>6s} {'PSI x use':>9s}")
for f in ref:
    v = psi(ref[f], now[f]); print(f"{f:8s} {ks_2samp(ref[f], now[f]).pvalue:9.1e} {v:6.3f} {v*use[f]:9.3f}", "ALERT" if v > .2 and use[f] > .1 else "")

unit = np.r_[rng.normal(20, 2, 500), rng.normal(68, 3.6, 500)]     # a sensor switched to Fahrenheit
print("not drift but a bug: largest jump at row", int(np.abs(np.diff(np.convolve(unit, np.ones(20)/20, "valid"))).argmax()))
~~~
The age column is "significant" with a tiny p-value, although nothing of interest happened.
## Then what?
First look for a **bug**: units, a new category, a broken feed. Those are more common than real change. If the change is real, check performance on fresh labels, then retrain.
! A yearly rhythm is not drift. Compare December with last December, not with June.
* few signals, ==each with an owner==
* size of change, not p-value
* predictions first, then important features
* bug first, then real change
* mind the seasons
? You get 40 drift alerts a day. What do you do? || I cut them down. I alert only on the predictions, on performance, and on the few features that matter most, with limits set from normal weeks. The rest goes on a page people can look at. Each alert gets an owner and a short note on what to do.
@ With a million rows, a p-value is a poor drift signal because | Tiny changes become significant | It is slow | It needs labels | It is always 1 || Use the size of the change.
@ A temperature feature jumps from 20 to 68 overnight. First suspect | A change of units | Global warming | Concept drift | Overfitting || 20 degrees Celsius is 68 Fahrenheit.
@ Which drift matters most? | In features the model relies on | In unused columns | In the row ids | In the file name || Others cannot change the predictions.

=== feature-store | Feature stores and training-serving skew | 8 | feature store, training serving skew, point in time, online store, offline store, feast
> Compute each feature once, in one place, and use it both for learning and for live answers.
& flow: raw events > one feature definition > history, for training | flow: raw events > one feature definition > latest value, for live use
The classic failure: the notebook computes "orders in the last 30 days" one way, and the live system another way. The model then sees numbers it was never trained on. This is **training-serving skew**.

A **feature store** holds one definition and two copies: the full **history** for training and the **latest** value for quick look-ups.

For training you need values **as they were at that moment**. This is a **point-in-time** join. Using today's value for an event in March is leakage.
~~~
import pandas as pd
orders = pd.DataFrame({"user": ["a"]*4, "time": pd.to_datetime(["2026-01-05", "2026-01-20", "2026-02-10", "2026-03-01"]), "eur": [10, 30, 20, 500]})
def spend_30d(user, at):                                    # ONE definition, used everywhere
    o = orders[(orders.user == user) & (orders.time < at) & (orders.time >= at - pd.Timedelta(days=30))]; return int(o.eur.sum())
events = pd.DataFrame({"user": ["a", "a"], "time": pd.to_datetime(["2026-02-01", "2026-02-20"]), "left": [0, 1]})
events["right"] = [spend_30d(u, t) for u, t in zip(events.user, events.time)]
events["leaky"] = orders.groupby("user").eur.sum()["a"]      # today's total, for events in February
print(events)

history = pd.DataFrame({"user": ["a"]*3, "time": pd.to_datetime(["2026-01-31", "2026-02-15", "2026-03-15"]), "score": [1, 2, 9]})
print(pd.merge_asof(events[["user", "time"]], history, on="time", by="user"))      # last known value before each event

live = {"a": spend_30d("a", pd.Timestamp("2026-03-02"))}     # the online copy: one quick look-up
print("live value:", live["a"], " computed again for checking:", spend_30d("a", pd.Timestamp("2026-03-02")))
~~~
A cheap check: log the features used live, compute them again from history the next day, and compare.
! You may not need a feature store. For one model with a nightly batch, one shared Python function does the job.
* one definition, two uses
* history for training, latest for live
* point in time: ==what did we know then?==
* log live features and compare
* small team? share a function first
? The model scores well offline and badly live, and the data looks normal. What do you suspect? || Training-serving skew. I take some live requests, compute their features with the training code, and compare value by value. Typical causes are another time window, missing values filled differently, late data that was complete in training, and rounding or unit differences.
@ For an event on 1 March, training may use | Only values known before 1 March | Today's values | Next week's values | The average of all time || Later values would leak.
@ The online store is made for | Fast look-up of the latest value | Long history | Charts | Backups || Live answers need milliseconds.
@ Training-serving skew means | Features are computed differently in the two places | Uneven classes | Slow servers | Too little data || The model meets unfamiliar numbers.

=== spark-deep | Spark in depth: partitions, shuffles, skew | 10 | spark, partition, shuffle, skew, broadcast join, adaptive query execution, caching
> Spark is fast when each worker can stay with its own pile. It is slow when piles must be swapped.
& vs: Narrow step: filter, new column; each pile stays put; fast | Wide step: group by, join, sort; rows move between machines; slow
Data is split into **partitions**, each handled by one core. A **shuffle** sends rows over the network so that equal keys meet. Most tuning is about fewer, smaller or fairer shuffles.

**Skew**: if one key holds half of the rows, one worker toils while the others wait. Remedies: **broadcast** the small table, let adaptive execution split large partitions, or **salt** the key by adding a random number.
~~~
import numpy as np, zlib
rng = np.random.default_rng(0)
keys = np.where(rng.random(100_000) < .5, "big_shop", np.char.add("shop", rng.integers(0, 200, 100_000).astype(str)))
part = lambda ks, n=8: np.bincount([zlib.crc32(k.encode()) % n for k in ks], minlength=n)
p = part(keys); print("rows per worker      ", p, " finished after", p.max())
salted = [k + "#" + str(i) if k == "big_shop" else k for k, i in zip(keys, rng.integers(0, 8, len(keys)))]
p = part(salted); print("with salt on the key ", p, " finished after", p.max())

mb = lambda rows, width: rows*width/1e6                           # what must travel in a join?
big, small = mb(1_000_000_000, 100), mb(10_000, 100)
print(f"shuffle join moves {big + small:,.0f} MB, broadcast to 50 machines {small*50:,.0f} MB")

chunks = np.array_split(rng.integers(0, 10, 100_000), 8)           # add up locally first, then swap
print("rows sent: naive", 100_000, " after local totals", sum(len(np.unique(c)) for c in chunks))
~~~
~~~norun
from pyspark.sql import functions as F
df = spark.read.parquet("s3://shop/orders/").where("day >= '2026-03-01'")     # reads only those folders
out = df.join(F.broadcast(shops), "shop_id").groupBy("city").agg(F.sum("eur"))
out.explain()                                  # look for Exchange: that is a shuffle
df.cache()                                     # only if you use df several times
out.coalesce(8).write.mode("overwrite").parquet("s3://shop/by_city/")
~~~
! Avoid Python functions row by row in Spark. Each row must be copied to Python and back. Use built-in functions, or pandas functions that work on blocks.
* narrow = stay put, wide = ==shuffle==
* small table → broadcast
* skewed key → salt or adaptive execution
* filter early, choose columns
* explain(): Exchange means shuffle
? A Spark job is stuck at 199 of 200 tasks. What is going on? || One task has far more data than the rest, which is skew. I look at the size of each task and count rows per key. If the other table is small I broadcast it, otherwise I treat the large key separately, salt it, or turn on adaptive execution, which splits large partitions.
@ Which causes a shuffle? | groupBy | filter | select | withColumn || Equal keys must come together.
@ Joining a billion rows with a 10,000-row table is best done by | Broadcasting the small table | A shuffle join | A loop | Sorting both || The large table stays where it is.
@ Salting a key | Spreads one heavy key over several workers | Encrypts it | Removes it | Sorts it || The parts are added up afterwards.

=== streaming | Streaming: data that never stops | 9 | kafka, streaming, event time, watermark, window, exactly once, flink
> In a batch you wait for all the data. In a stream you decide with what has arrived so far.
& flow: events > Kafka: a long numbered list > readers, each at its own place > windows of 5 minutes > alert
**Kafka** keeps events in an ordered log. Readers remember their place, called the **offset**, so they can stop, continue, or read again from the start.

**Event time** is when it happened. **Processing time** is when you saw it. A phone in a tunnel sends its events late. A **watermark** says "I will wait ten minutes for latecomers, then close the window".
~~~
from collections import defaultdict
events = [(1, "a", 5), (3, "b", 7), (11, "a", 4), (4, "c", 9), (22, "a", 1), (6, "d", 2), (31, "b", 3)]     # minute it happened, user, euros, in order of arrival
def windows(events, size=10, wait=8):
    open_, closed, late, mark = defaultdict(int), {}, [], 0
    for when, who, eur in events:
        w = when // size * size
        if w + size <= mark: late.append((when, who))                     # its window is already closed
        else: open_[w] += eur
        mark = max(mark, when - wait)                                     # how far we believe we are complete
        for k in sorted(k for k in open_ if k + size <= mark): closed[k] = open_.pop(k); print(f"minute {when}: window {k} to {k + size} closed with {closed[k]}")
    return dict(open_), late
print("still open and too late:", windows(events))

seen, total = set(), 0
for id_, eur in [(1, 10), (2, 5), (2, 5), (3, 1)]:                          # message 2 was delivered twice
    if id_ not in seen: seen.add(id_); total += eur
print("total without double counting:", total)
~~~
## At least once
After a crash some messages arrive twice. That is normal. Give each event an id and ignore repeats, or write in a way that repeating does no harm.
! Do you truly need seconds? Many "real time" wishes are happy with a job every 15 minutes, which is far simpler to run.
* Kafka = numbered log, readers keep their place
* event time ≠ arrival time
* watermark = ==how long to wait for latecomers==
* delivered twice? ids remove repeats
* ask first: is every 15 minutes enough?
? When is streaming worth the extra effort? || When a late answer is worthless: stopping a card fraud before it is paid, reacting to a machine about to fail, or adjusting prices within minutes. If people look at the result once a day, a batch is simpler, cheaper and easier to repair.
@ A watermark decides | When a window is closed for late events | Who may read | The size of a message | The number of topics || Waiting longer means more complete, but later.
@ Kafka readers can read old events again because | Events stay in the log and readers keep an offset | They are sent twice | They are in memory | Each reader has a copy || They only move their place back.
@ "At least once" delivery means your code must | Cope with repeats | Never fail | Be faster | Use one reader || Use ids or safe writes.

=== cloud | Cloud basics for data work | 8 | aws, gcp, azure, s3, iam, serverless, spot instances, cloud cost
> The cloud is someone else's computer, rented by the second. Learn five building blocks and you can read any offer.
& grid: need, idea, for example | store files, object storage, S3 or GCS or Azure Blob | rent a computer, virtual machine, EC2 or Compute Engine | run a container, managed service, Cloud Run or Fargate | analyse tables, warehouse, BigQuery or Redshift | train and serve models, ML platform, SageMaker or Vertex AI
**Object storage** is cheap, almost endless, and holds nearly everything. **Rights** (IAM) say who may do what. Give each program only what it needs. **Regions** matter for speed, price and law.

**Spot** machines cost far less but can be taken away at any time. They suit training that saves its progress.
~~~
def month(hourly, hours): return hourly * hours
gpu = 4.0
print(f"a GPU left on all month {month(gpu, 730):7.0f} dollars")
print(f"on for 3 hours a day    {month(gpu, 90):7.0f}")
print(f"the same on spot        {month(gpu*.35, 90*1.1):7.0f}   (35% of the price, 10% lost to restarts)")

calls, secs = 200_000, .3                                        # an API: always on, or only when called?
print("small server all month", round(.05*730), "dollars; pay per call", round(calls*secs*.00005 + calls*4e-7, 1), "dollars")

policy = {"train-job": {"s3:data": {"read"}, "s3:models": {"write"}}, "intern": {"s3:data": {"read"}}}
may = lambda who, what, where: what in policy.get(who, {}).get(where, set())
print("may the intern delete data?", may("intern", "delete", "s3:data"), "| may the job write models?", may("train-job", "write", "s3:models"))
~~~
The prices are examples. The pattern is real: forgotten machines are the most common waste.
! Set a budget alert on the first day. And never leave a storage bucket open to the public, which is how many data leaks happen.
* storage, computer, container, warehouse, platform
* fewest rights that work
* ==turn it off== when idle
* spot + saved progress = cheap training
* budget alert on day one
? How do you keep the cost of cloud training under control? || I test on small data on a small machine first, use spot machines with regular checkpoints, and shut down by itself when the job ends. I set a budget alert, put a name tag on each resource, and look at the bill each week for things that nobody uses.
@ Best place for 5 TB of raw files? | Object storage | A database | A GPU's disk | Git || It is cheap and made for files.
@ Spot machines are suitable for | Training with checkpoints | The main database | A live payment system | Storing the only copy || They can vanish at any moment.
@ A program that only reads data should have | Read rights only | Admin rights | No limits | Its owner's password || Less can go wrong.

=== latency | Speed: latency, throughput and caching | 9 | latency, throughput, p99, caching, profiling, onnx, load testing, queueing
> Average speed is a comforting number. Your users feel the slowest one in a hundred.
& plot: how busy the server is, percent; waiting time | waiting: 10,1.1 30,1.4 50,2 70,3.3 80,5 85,6.7 90,10
**Latency** is how long one request takes. **Throughput** is how many you handle per second. They pull against each other: a **batch** of requests is more efficient, but the first one has to wait.

Look at **p50, p95 and p99**. If a page makes 20 calls, one slow call in a hundred will hit nearly one page in five.

Waiting grows sharply as a server fills up. At 50% busy things are fine, and at 95% they are terrible. Leave room.
~~~
import numpy as np, functools, time
rng = np.random.default_rng(0)
ms = np.where(rng.random(50_000) < .98, rng.gamma(8, 5, 50_000), rng.gamma(8, 60, 50_000))
print("mean", ms.mean().round(), " p50", np.percentile(ms, 50).round(), " p95", np.percentile(ms, 95).round(), " p99", np.percentile(ms, 99).round())
print(f"a page with 20 calls meets a p99-slow one {1 - .99**20:.0%} of the time")

def queue(load, n=60_000):                                   # one server, random arrivals
    arrive = np.cumsum(rng.exponential(1/load, n)); work = rng.exponential(1, n); free = wait = 0
    for a, w in zip(arrive, work): start = max(a, free); wait += start - a + w; free = start + w
    return wait/n
print("average time at 50%, 80%, 95% busy:", [round(float(queue(l)), 1) for l in (.5, .8, .95)])

W = rng.normal(size=(32, 32)); X = rng.normal(size=(5000, 32))
t = time.perf_counter(); [W @ x for x in X]; one = time.perf_counter() - t; t = time.perf_counter(); X @ W.T; many = time.perf_counter() - t
print(f"one by one {one*1000:.1f} ms, as a batch {many*1000:.1f} ms")
@functools.lru_cache(10_000)
def predict(k): return k * 2
[predict(int(k)) for k in rng.zipf(1.5, 20_000) % 5000]; i = predict.cache_info(); print(f"answered from memory: {i.hits/(i.hits + i.misses):.0%}")
~~~
## In this order
Measure where time goes. Often it is not the model but a database call. Then **cache**, **batch**, use a smaller or quantised model, export to **ONNX**, and add machines last.
! A cache can serve old answers. Decide how long an answer stays valid before you add one.
* report ==p95 and p99==, not the mean
* near 100% busy → endless waiting
* batch = more per second, slower start
* cache repeats, with an end date
* measure first, the model may not be the slow part
? The API's average is 80 ms, but users say it is slow. What do you look at? || The p95 and p99, and the time of the whole page rather than one call. I trace a slow request to see where it waits: queue, database, features or model. Typical causes are a cold start, a missing index, a server that is too busy, or many calls one after another.
@ A server at 95% load compared with 50% makes requests wait | Much longer | Twice as long exactly | The same | Shorter || Waiting explodes near full load.
@ Which number shows the worst common experience? | p99 | Mean | p50 | Minimum || One in a hundred is slower than this.
@ Batching requests usually | Raises throughput, may raise latency | Lowers both | Lowers throughput | Has no effect || Requests wait to be grouped.

=== kubernetes | Kubernetes in plain words | 9 | kubernetes, pod, deployment, service, autoscaling, helm, rolling update
> You say what you want: "three copies of this, always". Kubernetes keeps making it true.
& nest: Cluster: many machines | Node: one machine | Pod: your container, running
A **Pod** is one running copy. A **Deployment** says how many copies and which image. A **Service** gives them one fixed address and shares the visitors among them. An **Autoscaler** changes the number of copies with demand. An **Ingress** is the front door.

The heart is a loop: compare **what is wanted** with **what is there**, and fix the difference. If a copy dies, a new one starts.
~~~
import math
want = {"copies": 3, "image": "risk:1.4"}; pods = []; n = 0
def loop():                                              # the control loop
    global n
    alive = [p for p in pods if p["ok"]]
    while len(alive) < want["copies"]: n += 1; alive.append({"name": f"pod{n}", "image": want["image"], "ok": True})
    pods[:] = alive[:want["copies"]]; return [(p["name"], p["image"]) for p in pods]
print("start      ", loop()); pods[1]["ok"] = False; print("one crashed", loop())
want["copies"] = 4; print("scaled up  ", loop())

def rolling(new):                                        # replace one at a time, never below the wanted number
    global n
    for i in range(len(pods)): n += 1; pods[i] = {"name": f"pod{n}", "image": new, "ok": True}; print("   serving with", [p["image"][-3:] for p in pods])
rolling("risk:1.5")
scale = lambda now, load, goal: math.ceil(now * load/goal)
print("copies needed at 90% load, goal 60%:", scale(4, 90, 60))
~~~
~~~norun
apiVersion: apps/v1
kind: Deployment
metadata: {name: risk}
spec:
  replicas: 3
  selector: {matchLabels: {app: risk}}
  template:
    metadata: {labels: {app: risk}}
    spec:
      containers:
        - name: api
          image: registry.example.com/risk:1.4
          resources: {requests: {cpu: 500m, memory: 512Mi}, limits: {memory: 1Gi}}
          readinessProbe: {httpGet: {path: /health, port: 8000}}
~~~
! Kubernetes is powerful and heavy. For one or two services, a managed container service such as Cloud Run is far less work.
* wanted state vs real state, ==a loop fixes the gap==
* pod = running copy, service = fixed address
* readiness check: no visitors until it is ready
* rolling update: swap one by one
* small team? use a managed service
? What happens when you release a new version in Kubernetes? || It starts pods with the new image, waits until their readiness check passes, sends them traffic, and then stops old ones, a few at a time. If the new ones never become ready, it stops there and the old version keeps serving. One command goes back.
@ A pod crashes at night. Kubernetes | Starts a new one | Sends an email and waits | Stops the service | Deletes the image || The loop restores the wanted number.
@ A readiness check prevents | Traffic to a pod that is still loading its model | Crashes | High bills | Version changes || It joins only when ready.
@ 6 copies at 80% load, goal 50%. The autoscaler wants | 10 | 6 | 8 | 4 || 6 × 80 ÷ 50 = 9.6, rounded up.

=== llm-serving | Running LLMs in production | 10 | llm serving, vllm, llmops, gateway, cost control, fallback, prompt caching, routing
> Most of the work is around the model: routing, limits, caching, checks and a plan for when it fails.
& flow: request > limits and rights > seen before? > easy or hard? > model > check the answer > log cost and quality
**Rent or run?** An API is quick to start, and you pay per token. Running an open model yourself, with **vLLM** or **SGLang**, pays off with steady high traffic, strict privacy, or a small tuned model.

A **gateway** in front of all models handles keys, limits, caching, logging and **fallback**. **Routing** sends easy requests to a small, cheap model and hard ones to a large one.
~~~
import numpy as np, hashlib
price = {"small": (.15, .6), "large": (3, 15)}                         # example dollars per million tokens, in and out
cost = lambda m, i, o: (i*price[m][0] + o*price[m][1])/1e6
rng = np.random.default_rng(0); n = 20_000
tin, tout = rng.integers(300, 3000, n), rng.integers(50, 600, n); hard = rng.random(n) < .2; text = np.where(rng.random(n) < .3, rng.integers(0, 50, n), np.arange(100, 100 + n))
all_large = cost("large", tin, tout).sum(); routed = np.where(hard, cost("large", tin, tout), cost("small", tin, tout)).sum()
seen, paid = set(), 0
for i in range(n):
    if text[i] in seen: continue                                        # exact repeat: answer from the cache
    seen.add(text[i]); paid += cost("large" if hard[i] else "small", tin[i], tout[i])
print(f"all large {all_large:.0f} dollars, routed {routed:.0f}, routed and cached {paid:.0f}")

def answer(q, models, valid, tries=2):                                  # fallback with a check
    for name, f in models:
        for k in range(tries):
            try:
                r = f(q)
                if valid(r): return name, r
            except TimeoutError: pass
    return "person", "passed on to a colleague"
def down(q): raise TimeoutError
print(answer("total?", [("main", down), ("backup", lambda q: '{"total": 12}')], lambda r: r.startswith("{")))

per_day, tok, speed = 200_000, 400, 2500                                # own hardware: how many cards?
print("cards needed at the busiest hour:", int(np.ceil(per_day*tok/86400*4/speed)), "(busiest hour is 4 times the average)")
~~~
## What to watch
Time to the first word, tokens per second, cost per task that succeeded, share of failed checks, share of thumbs down, and share sent on to people.
! The provider can change or retire a model. Pin the version, keep your test set ready, and run it before you switch.
* gateway: keys, limits, cache, logs, fallback
* route: ==easy → small, hard → large==
* cache repeats and shared prompt starts
* check every answer in code
* pin versions, test before switching
? Your LLM bill tripled in a month. How do you respond? || I split the cost by feature, model and tokens in and out to find the driver. Usual causes are long prompts with too much history or context, retries in a loop, or one feature on a model larger than it needs. Then I trim, cache, route easy cases to a small model, and set limits per user.
@ Running your own model makes sense with | Steady high traffic or strict privacy | Ten requests a day | No technical staff | Unknown needs || Idle graphics cards are expensive.
@ A fallback model is used when | The main one fails or its answer does not pass the check | It is cheaper | At night only | Never || Users still get an answer.
@ The best cost measure is | Cost per successful task | Cost per token | Number of calls | Size of the model || Cheap wrong answers cost more in the end.

=== privacy-security | Privacy and security for models | 9 | privacy, differential privacy, federated learning, anonymization, gdpr, model extraction, membership inference, data poisoning
> A model can leak its training data, be tricked by its inputs, and be copied through its answers.
& grid: attack, what happens, defence | membership test, was this person in the data?, less overfitting and noise | extraction, someone copies the model, limits and watching | poisoning, bad rows planted in training, check sources | adversarial input, tiny change fools it, tests and limits
Removing names is not enough. Date of birth, postcode and sex together single out most people. **k-anonymity** makes sure that each combination is shared by at least k people.

**Differential privacy** adds carefully measured noise, so that the result hardly depends on any one person. The setting **ε** is the privacy budget: smaller is more private and less exact. **Federated learning** keeps data on each device and sends only updates.
~~~
import numpy as np, pandas as pd
rng = np.random.default_rng(0); n = 5000
df = pd.DataFrame({"age": rng.integers(18, 90, n), "zip": rng.integers(0, 60, n), "sex": rng.integers(0, 2, n)})
size = lambda d: d.groupby(list(d.columns))[d.columns[0]].transform("size")
print(f"people who are unique by age, area and sex: {(size(df) == 1).mean():.0%}")
soft = pd.DataFrame({"age": df.age//10, "area": df.zip//20, "sex": df.sex}); print(f"after grouping ages and areas: {(size(soft) < 5).mean():.0%} in groups under 5")

ill = 137                                                    # differential privacy for a count
for eps in (.1, 1, 5):
    a = ill + rng.laplace(0, 1/eps, 10_000); print(f"epsilon {eps}: typical answer {ill} plus or minus {np.abs(a - ill).mean():.1f}")

w = rng.normal(size=300); w /= np.linalg.norm(w); x = rng.normal(size=300); s = w @ x        # a linear model is easy to fool
push = -np.sign(w)*np.sign(s)*.12; print(f"score {s:.2f} becomes {w @ (x + push):.2f} with changes of only 0.12 per feature")

from sklearn.tree import DecisionTreeClassifier               # does the model remember its training data?
X = rng.normal(size=(1000, 8)); y = (X[:, 0] + rng.normal(0, 1, 1000) > 0).astype(int)
for d in (None, 3):
    m = DecisionTreeClassifier(max_depth=d, random_state=0).fit(X[:500], y[:500]); print(f"depth {d}: right on members {m.score(X[:500], y[:500]):.2f}, on strangers {m.score(X[500:], y[500:]):.2f}")
~~~
The deep tree behaves very differently for its own training rows. An attacker can use that gap to tell who was in the data.
## Everyday habits
Collect less. Keep it for a shorter time. Encrypt it. Limit who can read it. Log who did. Test your model with an attacker's eyes. Rules such as GDPR apply to models as well as to tables, so ask your privacy team early.
! «pickle» model files can run hidden code when loaded. Use «safetensors», or only load files from sources you trust.
* no names ≠ anonymous
* DP: noise, ==small ε = more private==
* federated: data stays, updates travel
* overfitting leaks who was in the data
* limit, log and test
? A hospital wants to publish a table for research. Is removing names enough? || No. Rare combinations of age, area and diagnosis can single people out, and other datasets can be matched to it. I group ages and areas until each combination is common, drop or blur rare cases, test how many can be singled out, and consider noisy totals or controlled access.
@ A smaller epsilon means | More privacy, more noise | Less privacy | Exact answers | Faster code || The answer depends less on each person.
@ Which model leaks more about who was in the training data? | One that overfits | One that generalises | A constant guess | A small linear model || It behaves differently on known rows.
@ In federated learning, what leaves the phone? | Model updates | The photos | The passwords | Everything || The raw data stays on the device.
`);
