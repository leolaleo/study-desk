/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== p-notebook | From notebook to a file that runs | 5 | notebook, script, function, restart and run all, clean
> If it runs from top to bottom after a restart, it is a program. If not, it is a diary.
& flow: notebook > restart and run all > functions > file > runs without you
~~~
def load():
    return [
        {"name": "Ana", "eur": "10"},
        {"name": "Leo", "eur": "x"},
        {"name": "Mei", "eur": "30"},
    ]

def clean(rows):
    good = []
    for r in rows:
        try:
            good.append({**r, "eur": float(r["eur"])})
        except ValueError:
            print("left out:", r)
    return good

def report(rows):
    return f"{len(rows)} people, {sum(r['eur'] for r in rows):.0f} euros"

def main():
    print(report(clean(load())))

if __name__ == "__main__":
    main()
~~~
% A sketch on a napkin, and a building plan. Nobody builds a house from the napkin.
! In a notebook cells can run in any order. The variable you see may come from a cell you deleted yesterday.
? When is the notebook right? || For looking, trying, explaining. As soon as something is needed a second time, it goes into a file with functions, and the notebook only calls them.
@ What is the most important test? | Restart and run all | More cells | A nice title | Saving twice || Then you see hidden order.
@ What does a good function do? | One thing, with a clear name | Everything | Only print | Nothing || clean, load, report.
@ Why "if __name__ == '__main__'"? | So that importing does not start everything | For speed | It is required for functions | For colour || Useful for tests.

=== p-names | Names that explain themselves | 5 | naming, clean code, readability, conventions
> A good name saves a comment. Say what it is, not how you feel about it.
& vs: Riddle: d, tmp2, data_final_new | Clear: days_open, raw_orders, monthly_sales
~~~
def f(l, x):
    return [i for i in l if i[1] > x]  # what is this?

def orders_above(orders, limit_eur):
    return [o for o in orders if o["eur"] > limit_eur]

orders = [{"id": 1, "eur": 20}, {"id": 2, "eur": 80}]
print(orders_above(orders, limit_eur=50))
is_open, has_email, day_count, price_eur = True, False, 3, 4.5
print("reads like a sentence:", "send" if is_open and not has_email else "wait")
~~~
% Labels on jars. "White powder 2" is not a label.
! Do not use names of Python itself: list, sum, id, max. Afterwards sum(...) suddenly no longer works.
? How long should a name be? || As long as its place needs. In a loop of two lines i is fine. For something that is used in five files, take three words. And one word for one thing: not customer, client and user for the same.
@ Best name for a yes-or-no value? | is_open | flag | x | openness_value || Reads like a question.
@ Best name for a price in euros? | price_eur | p | money | number || With the unit.
@ What is bad about "list = [1, 2]"? | It hides Python's own list | It is too short | It is slow | Nothing || list(...) is broken then.

=== p-readme | A README that helps | 6 | readme, documentation, project start, onboarding
> What is it? How do I start it? What comes out? In this order, in five minutes.
& stack: one sentence: what and for whom | a picture or an example | install: 3 lines | start: 1 line | where is what | how good it is, and what it cannot do
~~~
def readme(name, what, install, run, out, limits):
    return (
        f"# {name}\n{what}\n\n## Start\n"
        + "\n".join("    " + c for c in install + [run])
        + f"\n\nYou will see:\n    {out}\n\n## Limits\n"
        + "\n".join(f"- {l}" for l in limits)
    )

print(
    readme(
        "Bread forecast",
        "Tells a bakery how many rolls to bake tomorrow.",
        ["git clone ...", "pip install -r requirements.txt"],
        "python main.py --day tomorrow",
        "Saturday: 140 rolls (between 120 and 165)",
        ["Holidays are not known yet", "Tested with one shop"],
    )
)
~~~
% The first page of a game's rules. If you need an hour for it, you play something else.
! The most common mistake: the commands no longer work. Try them on an empty computer, or let a friend do it.
? What do people look for when they visit your GitHub? || They stay for about 30 seconds. One sentence, one picture, one result with a number, and honest limits. The code is looked at only after that.
@ What stands at the very top? | What it is and for whom | The licence | Your life | All functions || One sentence.
@ How do you test a README? | A friend follows it on an empty computer | Read it yourself | Count words | Not at all || You know too much.
@ Should the weak points be in it? | Yes, it creates trust | Never | Only if asked | Only in small print || Honest limits.

=== p-gitbasics | Git: a diary for your files | 5 | git, commit, add, log, diff, undo
> Change, look, save with a sentence. So you can always go back.
& flow: change files > git diff: what is new? > git add > git commit -m "why"
~~~
import hashlib, difflib

store, log = {}, []

def commit(files, msg):
    tree = {n: hashlib.sha1(t.encode()).hexdigest()[:7] for n, t in files.items()}
    store.update({h: files[n] for n, h in tree.items()})
    c = hashlib.sha1(
        (str(tree) + msg + (log[-1][0] if log else "")).encode()
    ).hexdigest()[:7]
    log.append((c, msg, tree))

f = {"main.py": "price = 10\nprint(price)\n", "notes.txt": "hello\n"}
commit(f, "First version")
f["main.py"] = "price = 12\nprint(price)\n"
commit(f, "Raise price, new contract")
for c, m, t in log:
    print(c, m, t)
print(
    "".join(
        difflib.unified_diff(
            store[log[0][2]["main.py"]].splitlines(1),
            store[log[1][2]["main.py"]].splitlines(1),
            "old",
            "new",
            n=0,
        )
    )
)
print(
    "unchanged file is stored only once:",
    log[0][2]["notes.txt"] == log[1][2]["notes.txt"],
)
~~~
% Saving in a game before the difficult monster.
! Never save passwords, keys and large data with it. What was in once stays in the history, even if you delete it.
? What makes a good sentence for a commit? || "Raise price, new contract" instead of "changes". The what is visible anyway, the why is what you need in a year. One thing per commit.
@ What does git diff show? | What has changed | All files | Who is online | The size || Before you save.
@ Best message? | "Leave out refunds in the sum" | "update" | "asdf" | "final2" || What and why.
@ A password got into a commit. What do you do? | Change the password at once | Delete the file, done | Nothing | Rename it || The history keeps it.

=== p-gitremote | GitHub: sharing and working together | 5 | github, push, pull, clone, branch, pull request
> Your copy, the copy on the server, and branches for trying things out.
& flow: clone > own branch > commit > push > pull request > someone looks > merge
~~~
main = ["A", "B"]
feature = main + ["C1", "C2"]
main = main + ["D"]  # somebody else was quicker
base = [x for x in main if x in feature]
print(
    "common start:",
    base,
    "  only yours:",
    [x for x in feature if x not in main],
    "  only main:",
    [x for x in main if x not in feature],
)

def merge(base, a, b):
    return [
        x if x == y else (y if x == o else x if y == o else f"<<< {x} ||| {y} >>>")
        for o, x, y in zip(base, a, b)
    ]

print(
    merge(
        ["price = 10", "tax = 5", "name = 'x'"],
        ["price = 12", "tax = 5", "name = 'x'"],
        ["price = 10", "tax = 5", "name = 'shop'"],
    )
)
print(
    merge(["price = 10"], ["price = 12"], ["price = 11"]),
    "<- conflict: a person decides",
)
~~~
% Everyone works on a copy of the poster. In the evening you lay the copies over each other.
! First pull, then push. And do not leave a branch alone for three weeks: the longer it lives, the more it hurts to bring it together.
? What is a conflict? || Two people have changed the same line. Git does not guess, it shows both. You choose, delete the marks, save. No drama.
@ What does git clone do? | Fetches a project with its history | Deletes | Uploads | Renames || The first step.
@ What is a pull request for? | Someone looks before it is merged | Downloading | Asking for money | Deleting || Four eyes.
@ Two people changed different lines. What does git do? | Puts both together | Conflict | Takes the newer one | Stops || No problem.

=== p-errors1 | What to do when it breaks | 5 | error handling, exceptions, fail fast, messages, retry
> Say clearly what went wrong, with what, and what one can do. And stop early instead of going on with nonsense.
& vs: Bad: something went wrong | Good: file "may.csv" has no column "price". Columns are: name, eur
~~~
def read_price(row, line):
    if "price" not in row:
        raise KeyError(f"line {line}: no 'price', columns are {sorted(row)}")
    try:
        p = float(row["price"])
    except ValueError:
        raise ValueError(
            f"line {line}: price {row['price']!r} is not a number"
        ) from None
    if p < 0:
        raise ValueError(f"line {line}: price {p} is negative")
    return p

bad = []
for i, r in enumerate(
    [{"price": "3.5"}, {"eur": "4"}, {"price": "x"}, {"price": "-1"}], 1
):
    try:
        print("ok", read_price(r, i))
    except (KeyError, ValueError) as e:
        bad.append(str(e))
print("\n".join(bad))
print("stop, too many bad ones" if len(bad) > 2 else "go on")
~~~
% A smoke alarm says "Fire on the second floor". Not "Problem".
! «except: pass» is the most expensive line in the world. It hides the mistake until nobody can find it any more.
? When catch, when let it fall? || Catch only if you can do something sensible: try again, leave out the row and count it, ask the user. Otherwise let it fall, with a good message.
@ What belongs into a message? | What, where, what now | Only "error" | A joke | The date only || Help the next person.
@ What is wrong with except: pass? | Mistakes disappear silently | It is slow | It is long | Nothing || And come back later, larger.
@ 2 of 10,000 rows are bad. Sensible? | Leave out, count, report | Stop for ever | Say nothing | Guess values || With a limit from when to stop.

=== p-paths | Folders and files without trouble | 5 | project folder, paths, relative, data folder, gitignore
> Fixed places: data, code, results. And paths that also work on other computers.
& tree: project | data: raw, never changed | src: code | results: can be deleted | README, requirements, .gitignore
~~~
from pathlib import Path
import tempfile, fnmatch

root = Path(tempfile.mkdtemp())
for d in ("data/raw", "data/clean", "src", "results"):
    (root / d).mkdir(parents=True)
(root / "data/raw/may.csv").write_text("name,eur\nAna,10\n")
(root / ".env").write_text("KEY=secret")
(root / "src/main.py").write_text("print('hi')")
(root / "results/plot.png").write_text("...")
print(sorted(str(p.relative_to(root)) for p in root.rglob("*") if p.is_file()))
ignore = ["data/*", "results/*", ".env"]
print(
    "goes to GitHub:",
    [
        str(p.relative_to(root))
        for p in root.rglob("*")
        if p.is_file()
        and not any(fnmatch.fnmatch(str(p.relative_to(root)), g) for g in ignore)
    ],
)
print("bad: C:\\Users\\ana\\Desktop\\may.csv   good:", Path("data") / "raw" / "may.csv")
~~~
% A kitchen where the knives always lie in the same drawer.
! Never change raw data. Clean copies go into another folder, and you can make them again at any time.
? What belongs into .gitignore? || Data, results, keys (.env), the folder of the environment (.venv), and rubbish such as __pycache__. If others need the data, write into the README where to get it.
@ Where do cleaned files go? | Into data/clean | Over the raw ones | To the desktop | Into src || The original stays.
@ What is wrong with C:\Users\ana\...? | It works only on Ana's computer | It is too short | It is slow | Nothing || Relative paths.
@ What can you delete without worry? | results | data/raw | src | README || It can be made again.

=== p-secrets1 | Passwords do not belong in the code | 5 | secrets, api key, environment variable, dotenv, rotate
> Keep keys in the environment or a .env file, never in the program and never in git.
& vs: Bad: key = "sk-123..." in main.py | Good: key = os.environ["SHOP_KEY"]
~~~
import os, re

os.environ["SHOP_KEY"] = "sk-test-4f9a8b7c6d5e"  # normally set outside

def need(name):
    v = os.environ.get(name)
    if not v:
        raise SystemExit(f"please set {name} (see .env.example)")
    return v

key = need("SHOP_KEY")
print("connected with", key[:7] + "..." + key[-2:])
code = [
    'url = "https://x.com"',
    'key = "sk-live-93jf83hf93hf93"',
    'password = "summer2026"',
    'name = os.environ["NAME"]',
]
for i, l in enumerate(code, 1):
    if re.search(
        r"""(sk-\w+-\w{8,}|(password|secret|token)\s*=\s*["'][^"']+["'])""", l
    ):
        print("found a secret in line", i)
~~~
% The house key under the doormat. Everyone looks there first.
! If a key was in git once, it is known. Do not only delete it: make a new one and switch off the old one, at once. Robots search GitHub within minutes.
? How do teams do it? || With a safe for secrets (a secret manager), from which programs fetch their keys. Each program its own key, with few rights, and an end date.
@ Where does the key go? | Into the environment | Into main.py | Into the README | Into the file name || Outside the code.
@ The key was on GitHub for two minutes. What now? | New key, old one off | Delete the commit, done | Nothing, too short | Rename the project || Robots are quicker.
@ What goes into .env.example? | The names without the values | The real keys | Nothing | The code || So others know what is needed.

=== p-testfirst | Your first test | 5 | unit test, assert, pytest, edge cases
> A test is a tiny program that says: with this input, exactly this must come out.
& flow: change the code > tests run by themselves > green: go on | red: look here
~~~
def final_price(price, percent):
    if not 0 <= percent <= 100:
        raise ValueError("percent must be 0 to 100")
    return round(price * (1 - percent / 100), 2)

def test_normal():
    assert final_price(100, 20) == 80

def test_nothing_off():
    assert final_price(9.99, 0) == 9.99

def test_all_off():
    assert final_price(50, 100) == 0

def test_nonsense():
    try:
        final_price(10, 120)
    except ValueError:
        return
    assert False, "should have complained"

for name, t in list(globals().items()):
    if name.startswith("test_"):
        try:
            t()
            print("green", name)
        except AssertionError as e:
            print("RED  ", name, e)
~~~
% A spirit level on the shelf. You do not have to look closely each time, the bubble tells you.
! A test that always passes is worth nothing. Break the code on purpose once: does it turn red?
? What do you test? || The normal case, the edges (0, empty, largest), and nonsense. And each mistake you find gets a test first, then the repair. So it never comes back.
@ What does assert do? | Complains if something is not true | Prints | Repairs | Saves || Otherwise it is silent.
@ Which cases belong to it? | Normal, edges, nonsense | Only the normal one | Only nonsense | None || There mistakes hide.
@ You found a mistake. What comes first? | A test that shows it | The repair | A complaint | A break || Then you see it turn green.

=== p-api1 | Asking a service with Python | 5 | requests, api call, status code, timeout, json
> Send a request, look at the code, read the JSON. And never wait for ever.
& grid: code ; means | 200 ; fine | 400 ; you asked wrongly | 401, 403 ; key or rights | 404 ; not there | 429 ; too often, wait | 500 ; their fault, try again
~~~
import json, time

class Fake:  # instead of the internet
    n = 0

    def get(s, url, timeout):
        s.n += 1
        return [
            (500, "oops"),
            (429, "slow down"),
            (200, '{"city": "Austin", "temp": 31}'),
        ][min(s.n - 1, 2)]

def fetch(web, url, tries=4):
    for i in range(tries):
        code, body = web.get(url, timeout=5)
        print("try", i + 1, "->", code)
        if code == 200:
            return json.loads(body)
        if code < 500 and code != 429:
            raise ValueError(f"asked wrongly: {code} {body}")
        time.sleep(0.01 * 2**i)  # wait longer each time
    raise TimeoutError("gave up")

print(fetch(Fake(), "https://weather.example/austin"))
~~~
% A phone call. Nobody answers: try again later. "Wrong number": trying again does not help.
! Without a timeout your program waits all night for a server that has fallen asleep.
? How does it look with the real library? || r = requests.get(url, params={"city": "Austin"}, headers={"Authorization": f"Bearer {key}"}, timeout=10); r.raise_for_status(); data = r.json(). Four parts that always come back.
@ 429 means | too often, wait | not found | all fine | wrong key || Slow down.
@ When does trying again make sense? | At 500 and 429 | At 404 | At 401 | Always || Not if you asked wrongly.
@ What must never be missing? | A timeout | A picture | A comment | A loop || Else it hangs.

=== p-logs1 | print or logging? | 5 | logging, log level, info, warning, error, timestamp
> print is for you, now. A log is for you in three weeks, at night, when something is broken.
& bars: DEBUG: every detail 100 | INFO: what happened 40 | WARNING: strange 8 | ERROR: broken 2
~~~
import logging, sys

logging.basicConfig(
    stream=sys.stdout,
    level=logging.INFO,
    format="%(levelname)-8s %(message)s",
    force=True,
)
log = logging.getLogger("load")

def load(rows):
    log.info("start, %d rows", len(rows))
    good = 0
    for i, r in enumerate(rows):
        log.debug("row %d: %s", i, r)
        if r is None:
            log.warning("row %d is empty, left out", i)
            continue
        good += 1
    (log.error if good < len(rows) / 2 else log.info)(
        "done, %d of %d good", good, len(rows)
    )

load([1, None, 3])
load([None, None, 3])
logging.getLogger().setLevel(logging.DEBUG)
print("--- with details:")
load([7])
~~~
% The logbook of a ship. "14:05 storm, sail down." Not "I am sad".
! No passwords, no names of patients in the log. It is read by many and kept for a long time.
? What belongs into a good line? || When, what, with what (number of the order), and how it ended. So you can later ask for all lines of order 881.
@ What do you use for "file is empty, going on"? | WARNING | DEBUG | ERROR | print || Strange, but not broken.
@ The advantage over print? | You can turn it up and down | It is coloured | It is shorter | It is quicker || Without changing the code.
@ What must not be in it? | Secrets | Numbers | Times | Names of files || Many can read it.

=== p-shell2 | Ten commands that are enough | 6 | shell, cd, ls, grep, pipe, find
> Where am I, what is here, go there, look inside, search, count.
& grid: command ; does | pwd, ls, cd ; where, what, go | head, less ; look inside | grep word file ; search | wc -l ; count lines | the bar ; pass the output on to the next | > file ; into a file
~~~
import re
from collections import Counter

log = (
    "10:01 ERROR disk\n10:02 INFO ok\n10:03 ERROR net\n10:09 ERROR disk\n".splitlines()
)
grep = lambda p, ls: [l for l in ls if re.search(p, l)]
cut = lambda n, ls: [l.split()[n - 1] for l in ls]
print("grep ERROR log | wc -l                      ->", len(grep("ERROR", log)))
print(
    "grep ERROR log | cut -d' ' -f3 | sort | uniq -c ->",
    Counter(cut(3, grep("ERROR", log))).most_common(),
)
print("head -n 2 log                                ->", log[:2])
~~~
% Little helpers who each can do one thing, and pass the work on to each other.
! rm deletes at once, without a bin. rm -rf with a wrong blank has ruined whole firms. Look with ls first.
? How do you get to know a command? || man grep or grep --help. Arrow up brings the last command back, Tab finishes names, Ctrl+C stops, Ctrl+R searches in old ones. These four save an hour a day.
@ Count the lines of a file? | wc -l | ls -l | cd | head || wc = word count.
@ What does the bar do? | Passes the output on | Divides | Draws a line | Stops || A chain of helpers.
@ The program does not stop. Which keys? | Ctrl+C | Ctrl+S | Tab | Escape twice || Cancel.

=== p-askhelp | Asking for help so that you get it | 5 | debugging, minimal example, stack trace, question, support
> What did you want, what did you do, what came out, and the smallest piece of code that shows it.
& flow: read the error from the bottom > make it small > what did I expect? > ask
~~~
import traceback

def price(r):
    return float(r["eur"])

def total(rows):
    return sum(price(r) for r in rows)

try:
    total([{"eur": "3"}, {"eur": "4,5"}])
except ValueError:
    t = traceback.format_exc().strip().splitlines()
    print("read the last line first:", t[-1])
rows = [{"eur": str(i)} for i in range(200)]
rows[137] = {"eur": "4,5"}

def fails(rs):
    try:
        total(rs)
    except ValueError:
        return True
    return False

while len(rows) > 1:
    h = len(rows) // 2
    rows = rows[:h] if fails(rows[:h]) else rows[h:]
print(
    "200 rows made small by halving:",
    rows,
    "-> float('4,5') does not work, the comma is the reason",
)
~~~
% At the doctor's: "It hurts" is not enough. "Left knee, when climbing stairs, since Tuesday."
! "It does not work" is not a question. And a photo of the screen cannot be copied: paste the text.
? Why does making it small often help by itself? || Often you find the mistake while cutting. That is why some people explain their problem to a rubber duck first.
@ Which line of an error do you read first? | The last one | The first one | The longest | None || There stands what went wrong.
@ What belongs into a good question? | Goal, code, output, expectation | Only a photo | Only the title | Your life || So that others can try it.
@ 200 rows, one is broken. How do you find it quickly? | Halve again and again | Read all | Guess | Delete all || 8 steps.

=== p-typing2 | Type hints and helpers that read along | 5 | type hints, mypy, ruff, linter, formatter, static analysis
> Write what goes in and what comes out. Then a program finds mistakes before anything runs.
& flow: write > formatter: tidy > linter: strange things > type checker: does it fit? > run
~~~
import inspect, ast

def mean_price(prices: list[float], digits: int = 2) -> float:
    return round(sum(prices) / len(prices), digits)

def check(f, *args):
    for (n, p), a in zip(inspect.signature(f).parameters.items(), args):
        want = (
            p.annotation
            if isinstance(p.annotation, type) and p.annotation in (int, str, float)
            else list
        )
        if not isinstance(a, want):
            return f"{n} should be {p.annotation}, got {type(a).__name__}"
    return f(*args)

print(mean_price.__annotations__)
print(check(mean_price, [1.0, 2.5], 1), "|", check(mean_price, "12", 1))
code = "import os\nimport json\ndef f(x):\n    y = 3\n    return json.dumps(x)\n"
t = ast.parse(code)
used = {
    n.id for n in ast.walk(t) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load)
}
print(
    "never used:",
    [
        a.name
        for n in ast.walk(t)
        if isinstance(n, ast.Import)
        for a in n.names
        if a.name not in used
    ]
    + [
        n.id
        for n in ast.walk(t)
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store) and n.id not in used
    ],
)
~~~
% The spelling checker in your mail program. It does not make you a poet, but it saves you from embarrassment.
! Python itself does not check the hints when running. Without mypy or pyright in the editor they are only comments.
? Which tools do you need? || Ruff tidies and finds strange things, in milliseconds. A type checker (mypy, pyright) on top. Both in the editor and again when uploading. Then nobody has to argue about blanks any more.
@ What does "-> float" say? | What comes out | What goes in | The time | The version || The result.
@ When are hints checked? | When a checker reads the code | Always when running | Never | When saving a file only || Before running.
@ Who decides about blanks and line length? | The formatter | The loudest person | Nobody | The boss || No more discussion.

=== p-tests2 | More tests with less writing | 5 | parametrize, fixture, mock, pytest, coverage, property based
> One test, many inputs. And a prepared small world for each test.
& grid: input, expected | 0, "free" | 5, "5.00" | 1234.5, "1,234.50" | -1, error
~~~
def show(p):
    if p < 0:
        raise ValueError("negative")
    return "free" if p == 0 else f"{p:,.2f}"

cases = [(0, "free"), (5, "5.00"), (1234.5, "1,234.50"), (-1, ValueError)]
for x, want in cases:
    try:
        got = show(x)
    except Exception as e:
        got = type(e)
    print(
        "green" if got == want else "RED  ",
        x,
        "->",
        got if isinstance(got, str) else got.__name__,
    )
import random

random.seed(0)

def encode(s):
    out = []
    [
        (
            out.append([c, 1])
            if not out or out[-1][0] != c
            else out[-1].__setitem__(1, out[-1][1] + 1)
        )
        for c in s
    ]
    return out

decode = lambda e: "".join(c * n for c, n in e)
print(
    "property: back and forth is the same,",
    all(
        decode(encode(s)) == s
        for s in (
            "".join(random.choices("ab ", k=random.randint(0, 12))) for _ in range(500)
        )
    ),
    "for 500 random texts",
)

class FakeMail:
    sent = []
    send = lambda s, to: s.sent.append(to)

def remind(people, mail):
    [mail.send(p["mail"]) for p in people if p["late"]]

m = FakeMail()
remind([{"mail": "a@x", "late": True}, {"mail": "b@x", "late": False}], m)
print("without real mails:", m.sent)
~~~
% A fire drill. Nobody has to burn down the house for it.
! 100% coverage only says that each line was run once. Not that somebody looked at the result.
? What do you replace by a stand-in? || Everything slow, dear or random: mail, internet, clock, language model. But not your own logic, or you only test your stand-in.
@ What does parametrize save? | Copying the same test ten times | Memory | Money | The function || A table of cases.
@ What is a property test? | A rule that must hold for random inputs | A test of houses | One example | A speed test || Back and forth is the same.
@ Why replace the mail server? | So that the test sends no real mails | It is ugly | To save memory | It is forbidden || And runs without internet.

=== p-refactor | Tidying up without breaking anything | 5 | refactoring, technical debt, extract function, duplication
> Change the shape, not the behaviour. In small steps, with a test after each one.
& cycle: tests green > one small change > tests green? > save > next
~~~
def old(o):
    t = 0
    for x in o:
        if x[2] == "book":
            if x[1] * x[0] > 50:
                t = t + x[1] * x[0] * 1.07 * 0.9
            else:
                t = t + x[1] * x[0] * 1.07
        else:
            if x[1] * x[0] > 50:
                t = t + x[1] * x[0] * 1.19 * 0.9
            else:
                t = t + x[1] * x[0] * 1.19
    return t

TAX, LARGE, DISCOUNT = {"book": 1.07}, 50, 0.9

def line(price, count, kind):
    net = price * count
    return net * TAX.get(kind, 1.19) * (DISCOUNT if net > LARGE else 1)

def new(orders):
    return sum(line(*o) for o in orders)

import random

random.seed(0)
same = all(
    abs(old(o) - new(o)) < 1e-9
    for o in (
        [
            (
                random.randint(1, 40),
                random.randint(1, 4),
                random.choice(["book", "pen"]),
            )
            for _ in range(5)
        ]
        for _ in range(300)
    )
)
print("same results for 300 random orders:", same)
~~~
% Tidying the kitchen while you cook. Not once a year with a lorry.
! Never tidy and add something new in the same step. If it breaks, you do not know which of the two it was.
? What do you do with old code without tests? || First nail down what it does today, right or wrong: many inputs, write down the outputs. Then tidy, and compare. Only after that repair mistakes.
@ What does refactoring change? | The shape, not the result | The result | The language | The price || Same behaviour.
@ Three copies of the same rule. What is the danger? | One is changed, two are forgotten | It is too short | It is too fast | None || One place for one rule.
@ Old code without tests. First step? | Write down what it does now | Rewrite everything | Delete it | Add comments || Then compare.

=== p-cron | Running by itself at night | 6 | cron, scheduler, github actions, time zone, overlap
> Five fields say when: minute, hour, day, month, weekday.
& grid: rule, when | 0 6 * * *, each day at 6:00 | */15 * * * *, every 15 minutes | 30 7 * * 1-5, workdays at 7:30 | 0 0 1 * *, on the first of the month
~~~
from datetime import datetime, timedelta

def hit(f, v):
    return any(
        (
            p == "*"
            or p.startswith("*/")
            and v % int(p[2:]) == 0
            or "-" in p
            and int(p.split("-")[0]) <= v <= int(p.split("-")[1])
            or p == str(v)
        )
        for p in f.split(",")
    )

def nexts(rule, start, n=3):
    m, h, d, mo, w = rule.split()
    t, out = start.replace(second=0, microsecond=0), []
    while len(out) < n:
        t += timedelta(minutes=1)
        if (
            hit(m, t.minute)
            and hit(h, t.hour)
            and hit(d, t.day)
            and hit(mo, t.month)
            and hit(w, (t.weekday() + 1) % 7)
        ):
            out.append(t.strftime("%a %d %b %H:%M"))
    return out

now = datetime(2026, 5, 1, 16, 50)
for r in ("0 6 * * *", "*/15 * * * *", "30 7 * * 1-5", "0 0 1 * *"):
    print(f"{r:<14}", nexts(r, now))
~~~
% An alarm clock for programs. But it does not check whether you really got up.
! A job that does not run makes no noise. Let it send a sign of life, and get an alarm if the sign is missing.
? What do you still have to think about? || Time zones and summer time (an hour that exists twice). Overlap: is yesterday's run still going? And a second try if the source is not ready yet.
@ "0 6 * * 1" means | Mondays at 6:00 | every 6 minutes | on 1 June | at 0:06 || Weekday 1.
@ How do you notice that nothing ran? | An alarm when the sign of life is missing | By looking each day | The program tells you | Not at all || Dead man's switch.
@ The job takes 70 minutes and starts every hour. What happens? | Runs overlap, unless you prevent it | Nothing | It gets faster | It stops itself || Use a lock.

=== p-fastapi | Your model behind an address | 6 | fastapi, endpoint, pydantic, predict, validation, health
> Someone sends numbers, your program checks them, asks the model, and sends an answer back.
& flow: POST /predict {"size": 80} > check > model > {"price": 210, "model": "v3"}
~~~
import json

class Model:
    version = "v3"
    predict = lambda s, size, rooms: 20 + 2.1 * size + 5 * rooms

model = Model()  # load once at the start, not for each question
RULES = {"size": (float, 10, 1000), "rooms": (int, 1, 20)}

def handle(method, path, body=""):
    if path == "/health":
        return 200, {"ok": True, "model": model.version}
    if (method, path) != ("POST", "/predict"):
        return 404, {"error": "not here"}
    try:
        d = json.loads(body)
    except ValueError:
        return 400, {"error": "no JSON"}
    bad = [
        f"{k}: {t.__name__} from {a} to {b}"
        for k, (t, a, b) in RULES.items()
        if not isinstance(d.get(k), (t, int)) or not a <= d[k] <= b
    ]
    return (
        (422, {"error": bad})
        if bad
        else (
            200,
            {
                "price": round(model.predict(**{k: d[k] for k in RULES}), 1),
                "model": model.version,
            },
        )
    )

for q in (
    ("GET", "/health"),
    ("POST", "/predict", '{"size": 80, "rooms": 3}'),
    ("POST", "/predict", '{"size": -5, "rooms": 3}'),
    ("POST", "/predict", "hello"),
):
    print(q[1], "->", *handle(*q))
~~~
With FastAPI you write only the function and a class with the fields. The checks and a page to try it out come for free.
% A counter in a bank. You hand in a form, someone checks it, and you get a paper back.
! Load the model once at the start. Loading it for each question makes 20 thousandths of a second into 3 seconds.
? What belongs into each answer? || The result, the version of the model, and in the log the inputs and the time. Otherwise you can never find out in May why it said something strange in March.
@ Size -5 comes in. What does the service do? | Refuses, with a reason | Calculates anyway | Crashes | Takes 0 || 422, unprocessable.
@ What is /health for? | A quick "I am alive" | A doctor | The price | The password || Others ask it every few seconds.
@ When is the model loaded? | Once at the start | For each question | Never | At night || Then it lies in memory.

=== p-dockerlayers | Small and quick images: how Docker builds | 6 | docker layers, cache, dockerfile, multi-stage, image size
> Each line is a layer. If one changes, all below it are built again. So: what seldom changes goes to the top.
& stack: FROM python:3.12-slim | COPY requirements.txt | RUN pip install | COPY . . | CMD
~~~
def build(lines, changed):
    t, broken = 0, False
    for text, sec, dep in lines:
        broken = broken or dep in changed
        t += sec if broken else 0.1
    return round(t, 1)

bad = [
    ("FROM slim", 5, "base"),
    ("COPY . .", 1, "code"),
    ("RUN pip install", 90, "requirements"),
    ("CMD", 0, "cmd"),
]
good = [
    ("FROM slim", 5, "base"),
    ("COPY requirements.txt", 0.1, "requirements"),
    ("RUN pip install", 90, "requirements"),
    ("COPY . .", 1, "code"),
    ("CMD", 0, "cmd"),
]
print(
    "one line of code changed:   bad order",
    build(bad, {"code"}),
    "s   good order",
    build(good, {"code"}),
    "s",
)
print("a new package:              ", build(good, {"requirements"}), "s")
size = {
    "python:3.12": 1000,
    "python:3.12-slim": 130,
    "compilers": 400,
    "packages": 300,
    ".git and data by mistake": 900,
}
print(
    "careless:",
    size["python:3.12"]
    + size["compilers"]
    + size["packages"]
    + size[".git and data by mistake"],
    "MB   slim, two stages, .dockerignore:",
    size["python:3.12-slim"] + size["packages"],
    "MB",
)
~~~
% A layer cake. If you change the bottom, you bake everything again. If you change the cherry, only the cherry.
! Without a .dockerignore your data, your .git and perhaps your .env go into the image, and from there to everyone who has it.
? What is a build in two stages? || In the first stage are compilers and tools, there it is built. Into the second, small one you copy only the result. The workshop is not delivered with the chair.
@ What comes first in the file? | What seldom changes | The code | The data | The password || Base, packages, then code.
@ You changed main.py. What must be built again in the good order? | Only the last layers | Everything | The packages | Nothing || The rest comes from the cache.
@ What does .dockerignore do? | Keeps things out of the image | Deletes images | Ignores errors | Makes it larger || Like .gitignore.

=== p-compose | Several services with one command | 5 | docker compose, services, network, volume, healthcheck, local development
> Database, program and helper: written down in one file, started with one command.
& hub: compose.yaml | web: port 8000 | database: keeps data in a volume | cache | worker
~~~
services = {
    "web": {"needs": ["db", "cache"], "port": "8000:80"},
    "worker": {"needs": ["db", "queue"]},
    "db": {"needs": [], "volume": "data:/var/lib"},
    "cache": {"needs": []},
    "queue": {"needs": []},
}

def order(s):
    done = []
    while len(done) < len(s):
        ready = [
            n
            for n, v in s.items()
            if n not in done and all(d in done for d in v["needs"])
        ]
        if not ready:
            raise SystemExit("they wait for each other in a circle")
        yield ready
        done += ready

for i, r in enumerate(order(services), 1):
    print("wave", i, r)
print(
    "inside the network web calls:",
    "postgres://db:5432",
    "  from your browser:",
    "http://localhost:" + services["web"]["port"].split(":")[0],
)
print(
    "after 'down': database keeps its data?",
    "volume" in services["db"],
    "  cache?",
    "volume" in services["cache"],
)
~~~
% A stage plan for a band: who stands where, which cable goes where. Anyone can set it up.
! "Started" is not "ready". The database needs a few seconds. Use a health check, or let your program try again.
? Is it also for real operation? || For a small service on one machine, yes, gladly. For many machines, updates without a break and automatic growing one needs more. Do not begin with that.
@ By which name does web reach the database? | db | localhost | 8000 | 127.0.0.1 || The name of the service.
@ What does a volume do? | Keeps data after a restart | Makes it louder | Speeds up | Opens a port || Otherwise it is all gone.
@ "8000:80" means | outside 8000, inside 80 | inside 8000 | two ports open | 80 users || Your browser takes 8000.

=== p-idem | Twice does no harm: idempotent jobs | 6 | idempotent, retry, upsert, overwrite partition, rerun
> If you may run it again without thinking, a failure is only half as bad.
& vs: Add on: run twice, everything double | Replace the day: run twice, the same result
~~~
store = {}

def add(day, rows):
    store.setdefault(day, [])
    store[day] += rows

def replace(day, rows):
    store[day] = list(rows)

for f in (add, replace):
    store.clear()
    f("05-01", [10, 20])
    f("05-01", [10, 20])
    print(f"{f.__name__:<8} after two runs: {sum(store['05-01'])}")
paid, seen = [], {}

def pay(key, eur):
    if key in seen:
        return seen[key]  # the same order again: give the old answer
    paid.append(eur)
    seen[key] = f"receipt {len(paid)}"
    return seen[key]

print(pay("order-881", 50), pay("order-881", 50), "  money taken", len(paid), "time")
import tempfile, os

p = tempfile.mktemp()
open(p + ".tmp", "w").write("all rows")
os.replace(p + ".tmp", p)
print("file is there completely or not at all:", open(p).read())
~~~
% A lift button. Press it ten times, the lift comes once.
! Do not use "today" inside the job. Give it the day from outside. Otherwise tomorrow's repeat of yesterday loads the wrong day.
? How do you make a payment safe? || With a key for each intention (order 881). If the connection breaks, you ask again with the same key. The other side sees: I have had that already, and gives the old answer.
@ Which one is idempotent? | Replace the day | Add to the end | Count up by one | Send a mail || Same result each time.
@ The connection broke while paying. What do you do? | Ask again with the same key | Pay again | Never ask | Take another card || Then it is not taken twice.
@ Why write to a new name first and rename? | So nobody sees half a file | It is prettier | To save space | For the date || All or nothing.

=== p-etl | A small pipeline from end to end | 6 | etl, extract, transform, load, pipeline, checks
> Fetch, check, change, store, tell. Five steps that each can be repeated alone.
& flow: fetch raw > check > clean > store > report | raw data is kept
~~~
import json

raw = {}  # keeps what came in, unchanged

def fetch(day):
    raw[day] = [
        {"id": 1, "eur": "10.5"},
        {"id": 2, "eur": "abc"},
        {"id": 3, "eur": "7"},
        {"id": 3, "eur": "7"},
    ]
    return len(raw[day])

def clean(day):
    good, bad, seen = [], [], set()
    for r in raw[day]:
        try:
            r = {"id": r["id"], "eur": float(r["eur"])}
        except ValueError:
            bad.append(r)
            continue
        if r["id"] not in seen:
            seen.add(r["id"])
            good.append(r)
    return good, bad

table = {}

def run(day, max_bad=0.5):
    n = fetch(day)
    good, bad = clean(day)
    assert n, "source is empty"
    assert len(bad) / n <= max_bad, "too many bad rows"
    table[day] = good
    return f"{day}: {n} in, {len(good)} stored, {len(bad)} bad, {n - len(good) - len(bad)} doubles, {sum(r['eur'] for r in good)} euros"

print(run("05-01"))
print(run("05-01"))
print("days in the table:", list(table))
~~~
% Water works: river, filter, check, tank, tap. If something is wrong, you know at which point to look.
! Keep the raw data as it came. If you find a mistake in the cleaning in June, you can work everything out again.
? ETL or ELT? || In the past one cleaned before storing, because storage was dear. Today one often loads everything raw into the warehouse and cleans there with SQL. The advantage: nothing is lost, and everyone sees the steps.
@ What do you keep in any case? | The raw data | Only the report | Nothing | The log only || Then you can repeat.
@ n = in, stored + bad + doubles. They must | add up | be equal | be zero | grow || No row disappears silently.
@ Too many bad rows. What does the job do? | Stops and tells | Stores them | Deletes them silently | Guesses values || Better none than wrong.

=== p-streamlit2 | A small app for your model in an hour | 5 | streamlit, gradio, demo, prototype, hugging face spaces
> Sliders in, result out. People understand a model when they may play with it.
& flow: slider moves > the script runs again from the top > new result appears
~~~norun
import streamlit as st, joblib

@st.cache_resource  # load only once
def model():
    return joblib.load("model.joblib")

st.title("What will my flat cost?")
size = st.slider("Size in m²", 20, 200, 80)
rooms = st.number_input("Rooms", 1, 10, 3)
if st.button("Estimate"):
    st.metric("Rent", f"{model().predict([[size, rooms]])[0]:,.0f} euros")
    st.caption("Trained on 2025 data from Austin. Not good for more than 150 m².")
# start: streamlit run app.py    online for free: Hugging Face Spaces or Streamlit Community Cloud
~~~
% A test drive tells more than any brochure.
! A demo is not a product: no many users, no secret data, no promise. Write what it cannot do next to it.
? What makes a demo good? || It shows something at once, without anyone having to type. Three ready-made examples to click. And an honest hint when the input lies far from the training data.
@ What happens when a slider moves? | The script runs again | Nothing | The model is trained | The page closes || From top to bottom.
@ Why cache the model? | Otherwise it is loaded each time | For safety | For colour | To delete it || Slow.
@ What helps visitors most? | Examples to click | A long text | A login | Many settings || Show something at once.

=== p-precommit | Checks before saving: hooks and CI | 5 | pre-commit, github actions, ci, workflow, automation
> Let the machine check each upload: tidy? tests green? no secret inside?
& flow: commit > quick checks on your computer > push > all tests on a fresh computer > green: may be merged
~~~
steps = [
    ("format", 1, lambda c: "  \n" not in c),
    ("secrets", 1, lambda c: "sk-live" not in c),
    ("tests", 60, lambda c: "assert False" not in c),
]

def ci(code):
    t = 0
    for name, sec, ok in steps:
        t += sec
        if not ok(code):
            return f"RED at '{name}' after {t} s"
    return f"green after {t} s"

for c in ("x = 1\n", "x = 1  \n", "key = 'sk-live-1'\n", "assert False\n"):
    print(repr(c)[:24].ljust(26), ci(c))
print(
    "\n".join(
        [
            "name: check",
            "on: [push, pull_request]",
            "jobs:",
            "  test:",
            "    runs-on: ubuntu-latest",
            "    steps:",
            "      - uses: actions/checkout@v4",
            "      - uses: actions/setup-python@v5",
            "        with: {python-version: '3.12', cache: pip}",
            "      - run: pip install -r requirements.txt",
            "      - run: pytest -q",
        ]
    )
)
~~~
% The pilot's checklist. Not because he is stupid, but because he is human.
! If the checks take 20 minutes, people will get round them. Quick things first, everything in under five minutes.
? Why on a fresh computer? || There is nothing there that you installed two years ago and forgot. "It works on my computer" ends here.
@ Which check comes first? | The quickest | The slowest | The largest | By chance || Early red saves time.
@ Red. May it be merged? | No | Yes, on Fridays | If the boss says so | If it is small || Repair first.
@ What does the fresh computer find? | Forgotten packages and files | Typing errors in the README | Better models | Nothing || As with a stranger.

=== p-modelcard | The leaflet for a model: model cards | 6 | model card, documentation, limitations, intended use, transparency
> What is it for, what not, how good for whom, with which data, who looks after it?
& grid: part ; example | for ; first sorting of requests | not for ; decisions about people | data ; 40,000 mails, 2025, English | how good ; 91%, for short mails 78% | contact ; team X
~~~
import numpy as np

r = np.random.default_rng(0)
n = 1000
g = r.choice(["short", "normal", "long"], n, p=[0.2, 0.6, 0.2])
ok = r.random(n) < np.array(
    [{"short": 0.78, "normal": 0.94, "long": 0.9}[x] for x in g]
)

def card(name, use, never, data, parts):
    out = [
        f"MODEL {name}",
        f"For: {use}",
        f"Not for: {never}",
        f"Data: {data}",
        f"Right: {ok.mean():.0%} (n = {n})",
    ]
    for p in parts:
        m = g == p
        e = 1.96 * (ok[m].mean() * (1 - ok[m].mean()) / m.sum()) ** 0.5
        out.append(
            f"   {p:<7} {ok[m].mean():.0%} ± {e:.0%} (n = {m.sum()})"
            + ("   <- weak here" if ok[m].mean() < ok.mean() - 0.05 else "")
        )
    return "\n".join(out)

print(
    card(
        "mail-sorter v3",
        "first sorting of support mails",
        "decisions about people",
        "40,000 mails, January to June 2025, English only",
        ["short", "normal", "long"],
    )
)
~~~
% The leaflet in a medicine box. Dose, side effects, who should not take it.
! "Accuracy 91%" without saying on what and for whom is advertising, not a card.
? Who reads this? || You yourself in half a year. The colleague who takes over. The legal department. And whoever looks at your project on GitHub: a good card shows that you have thought.
@ The most important part? | What it is not for | The logo | The colour | The number of files || That is where harm happens.
@ What stands next to each number? | On how many rows, for which group | The time | The price | The author's age || Otherwise it is empty.
@ When is it written? | While building | Never | Only if asked | After five years || Then you still know everything.

=== p-loadtest | How much can it stand? Load tests | 5 | load test, locust, throughput, percentile, saturation
> Send more and more questions, and watch where the waiting time bends upwards.
& plot: questions per second; slowest 5% in ms|p95: 10,60 40,65 70,90 90,180 100,600
~~~
import numpy as np

r = np.random.default_rng(0)

def test(rate, workers=4, work=0.04, n=4000):
    t, free, wait = np.cumsum(r.exponential(1 / rate, n)), np.zeros(workers), []
    for a in t:
        i = free.argmin()
        s = max(a, free[i])
        free[i] = s + r.exponential(work)
        wait.append(free[i] - a)
    return np.percentile(wait, [50, 95]) * 1000

for q in (20, 60, 80, 95, 110):
    a, b = test(q)
    print(
        f"{q:>4} per second: middle {a:6.0f} ms   slowest 5% from {b:6.0f} ms   {'#' * min(60, int(b / 20))}"
    )
print("limit in theory:", 4 / 0.04, "per second;  plan for about 70:", round(100 * 0.7))
~~~
% A bridge is tested with lorries full of sand before the first bus drives over it.
! Test with real, mixed questions, not a thousand times with the same one. Otherwise you only measure the cache.
? What do you write down? || Middle and slowest 5%, errors, load of processor and memory. And the point where it bends. After that you know how many copies you need for the day with the most visitors.
@ What do you look at? | The slowest 5% | The quickest | Only the mean | The colour || There people leave.
@ 4 helpers, 40 ms each. How many per second at most? | 100 | 160 | 10 | 25 || 4 / 0.04.
@ Where do you plan to run it? | At about 70% | At 100% | At 120% | At 5% || Room for waves.

=== p-profiling2 | Where does the time go? | 5 | profiling, cprofile, hotspot, line profiler, optimization
> Measure first. The slow place is almost never where you think.
& bars: read file 4 | clean 6 | look up 85 | write 5
~~~
import cProfile, pstats, io, time

names = [f"n{i}" for i in range(3000)]
good = names[::2]
good_set = set(good)

def read():
    return names * 2

def lookup(rows):
    return [r for r in rows if r in good]

def lookup_quick(rows):
    return [r for r in rows if r in good_set]

def write(rows):
    return ",".join(rows)

def main(f):
    return write(f(read()))

for f in (lookup, lookup_quick):
    p = cProfile.Profile()
    p.enable()
    main(f)
    p.disable()
    s = io.StringIO()
    st = pstats.Stats(p, stream=s)
    total = st.total_tt
    print(
        f"{f.__name__:<13} {total * 1000:7.1f} ms  ",
        ", ".join(
            f"{k[2]} {v[2] / total:.0%}"
            for k, v in sorted(st.stats.items(), key=lambda z: -z[1][2])[:3]
        ),
    )
print(
    "20% of the time made endlessly quick saves at most 20%;  80% made 10 times quicker:",
    round(1 / (0.2 + 0.8 / 10), 1),
    "times",
)
~~~
% The doctor measures the temperature before cutting.
! Do not make code quicker that takes 2% of the time. It becomes harder to read, and nobody notices the gain.
? What are the usual culprits? || Searching in a list instead of a set, the same question to the database in a loop, growing a table row by row, loading something again and again, and waiting for the network.
@ What do you do first? | Measure | Rewrite everything | Buy a server | Use threads || Find the hot spot.
@ A part takes 5% of the time. You make it 10 times quicker. Gain? | Under 5% | 10 times | 50% | 90% || Not worth it.
@ "x in list" in a loop. What instead? | A set | A longer list | A text | print || One look instead of thousands.

=== p-semver | Version numbers that say something | 5 | semantic versioning, release, changelog, breaking change, pinning
> Major.Minor.Patch: breaks something, new without breaking, repaired.
& grid: change ; number | mistake repaired ; 1.4.2 to 1.4.3 | something new ; 1.4.3 to 1.5.0 | old use breaks ; 1.5.0 to 2.0.0
~~~
def bump(v, kind):
    a, b, c = map(int, v.split("."))
    return {
        "major": f"{a + 1}.0.0",
        "minor": f"{a}.{b + 1}.0",
        "patch": f"{a}.{b}.{c + 1}",
    }[kind]

def kind(old, new):
    if (
        set(old) - set(new)
        or any(new[k] != old[k] for k in old if k in new)
        or any(v.endswith("!") for k, v in new.items() if k not in old)
    ):
        return "major"
    return "minor" if set(new) - set(old) else "patch"

v, api = "1.4.2", {"size": "float", "rooms": "int"}
for new in (
    {"size": "float", "rooms": "int"},
    {"size": "float", "rooms": "int", "garden": "bool"},
    {"size_m2": "float", "rooms": "int", "garden": "bool"},
):
    k = kind(api, new)
    v = bump(v, k)
    api = new
    print(f"{k:<6}{v}", new)
print(
    "1.10.0 is newer than 1.9.0:",
    tuple(map(int, "1.10.0".split("."))) > tuple(map(int, "1.9.0".split("."))),
    "  as text:",
    "1.10.0" > "1.9.0",
)
~~~
% Editions of a school book. A small correction: no problem. New page numbers: tell the class beforehand.
! For a model "breaking" is more than the form. If the probabilities shift, the limit 0.7 of others no longer fits.
? What belongs into a changelog? || For people, not a list of commits: added, changed, repaired, removed. And for big steps: what do you have to do now? Three lines per version are enough.
@ A field gets a new name. Which number goes up? | The first | The second | The third | None || Others will break.
@ "~=1.4.2" in requirements allows | 1.4.3, but not 1.5 | everything | 2.0 | only 1.4.2 || Repairs yes, news no.
@ Which is newer? | 1.10.0 | 1.9.0 | Both the same | You cannot say || 10 is more than 9.

=== p-estimate | How long will it take? | 6 | estimation, planning, uncertainty, scope, communication
> Cut it into pieces, give a range for each, and say what is not included.
& bars: days, at best 5 | days, likely 8 | days, with bad luck 15
~~~
import numpy as np

r = np.random.default_rng(0)
parts = {
    "understand and get data": (1, 2, 6),
    "clean": (1, 3, 8),
    "first model": (1, 1.5, 3),
    "talk about results": (0.5, 1, 3),
    "put it online": (1, 2, 7),
}
t = sum(r.triangular(a, m, b, 50_000) for a, m, b in parts.values())
print("sum of the 'likely' numbers:", sum(m for _, m, _ in parts.values()), "days")
print(
    "chance to manage it in that time:",
    f"{(t <= 9.5).mean():.0%}",
    "  half of the cases:",
    np.median(t).round(1),
    "  safe in 85%:",
    np.percentile(t, 85).round(1),
)
past = np.array([3, 5, 2, 8, 4, 6]) / np.array([2, 3, 2, 4, 3, 3])
print("my last guesses were too short by a factor of", past.mean().round(1))
~~~
% Moving house: "We will be done by noon." Nobody has ever been done by noon.
! If you say one number, people hear a promise. Say: "one to two weeks, depending on the data. On Thursday I will know more."
? What do you do if you really do not know? || Ask for two days to find out. After two days you know whether the data is there, and the range is half as wide. This is not weakness, it is the job.
@ Why is the sum of likely values too small? | Bad luck adds more than good luck takes away | People are lazy | Wrong sum | It is not || Long tail to the right.
@ Best answer to "how long?" | A range and what it depends on | "Tomorrow" | "No idea" | A very exact number || And when you will know more.
@ How do you get better at guessing? | Write down guess and truth | Work faster | Guess lower | Do not guess || Then you know your factor.

=== p-webhook | Do not keep asking, let them call you: webhooks | 5 | webhook, polling, signature, hmac, event
> Instead of asking every minute "anything new?", you leave an address, and the other side calls it.
& vs: Asking: 1,440 questions a day, 3 answers | Webhook: 3 calls a day
~~~
import hmac, hashlib, json, time

SECRET = b"shared"
seen, done = set(), []

def sign(body, t):
    return hmac.new(SECRET, f"{t}.{body}".encode(), hashlib.sha256).hexdigest()

def receive(body, t, sig, now):
    if not hmac.compare_digest(sign(body, t), sig):
        return 401, "not from the shop"
    if abs(now - t) > 300:
        return 401, "too old"
    e = json.loads(body)
    if e["id"] in seen:
        return 200, "had it already"
    seen.add(e["id"])
    done.append(e["type"])
    return 200, "thanks, will do it later"

b = json.dumps({"id": "ev1", "type": "paid", "eur": 50})
s = sign(b, 1000)
print(receive(b, 1000, s, 1010))
print(receive(b, 1000, s, 1020))
print(receive(b.replace("50", "5000"), 1000, s, 1020))
print(receive(b, 1000, s, 9999))
print("work to do:", done)
~~~
% A child in the car: "Are we there yet?" Or: "I will wake you when we are there."
! Anyone can call your address. Without a check of the signature anyone can say "paid".
? Why answer quickly and work later? || The other side only waits a few seconds and otherwise calls again. So: check, write it down, say thanks, and let a helper do the work. And as calls can come twice, remember the ids.
@ What does the signature show? | Who sent it, and that nothing was changed | The price | The time only | Nothing || With a shared secret.
@ The same event comes twice. What do you do? | Say yes, but do nothing again | Do it twice | Complain | Delete it || Remember the id.
@ How quickly should you answer? | At once, work later | After the work | Next day | Never || Otherwise they call again.

=== p-abhash | Who gets which version? Splitting by hash | 6 | experiment assignment, hashing, bucketing, salt, feature flag
> From the name of the person and of the test work out a number. Always the same person, always the same version.
& flow: "user42:new-button" > hash > 0 to 99 > under 50: A, else B
~~~
import hashlib

def bucket(user, test, n=100):
    return int(hashlib.sha256(f"{test}:{user}".encode()).hexdigest(), 16) % n

def version(user, test, share=50):
    return "B" if bucket(user, test) < share else "A"

U = range(20_000)
print("always the same:", {version(42, "button") for _ in range(100)})
print("share of B:", sum(version(u, "button") == "B" for u in U) / len(U))
both = sum(version(u, "button") == "B" and version(u, "price") == "B" for u in U) / len(
    U
)
print(
    "two tests independent: both B in",
    round(both, 3),
    " (0.25 expected)   with the same name for both tests:",
    sum(version(u, "x") == "B" and version(u, "x") == "B" for u in U) / len(U),
)
print(
    "from 10% to 30%: everyone who had B keeps it:",
    all(version(u, "button", 30) == "B" for u in U if version(u, "button", 10) == "B"),
)
~~~
% Coat numbers at the theatre. The same ticket always leads to the same hook, and nobody has to keep a list.
! If the name of the test is missing in the hash, the same people are always in group B, in every test. Then the tests influence each other.
? When do you write down who saw what? || At the moment when the person really sees the difference, not when loading the page. Otherwise the test is diluted by people who never got to that place.
@ Why not simply draw by chance each time? | The person would see A today and B tomorrow | It is too slow | It is unfair | It is forbidden || Must stay the same.
@ What belongs into the hash? | Person and test | Only the person | Only the time | The version || So tests are independent.
@ From 10% to 50%. What stays? | Who had B keeps it | Everyone changes | Nobody has B | The test ends || Only the limit moves.

=== p-slo | How reliable is reliable enough? | 6 | slo, sli, sla, error budget, availability, reliability
> Set a goal below 100%. What is left over is a budget for mistakes, and you may spend it.
& grid: goal, may be down per month | 99%, 7.3 hours | 99.9%, ==44 minutes== | 99.99%, 4 minutes
~~~
for s in (0.99, 0.999, 0.9999):
    print(f"{s:.2%}: {(1 - s) * 30.4 * 24 * 60:7.1f} minutes a month")
goal, total = 0.999, 2_000_000
bad = [120, 90, 300, 80, 60, 900, 70]
budget = (1 - goal) * total
used = 0
for d, b in enumerate(bad, 1):
    used += b
    print(
        f"day {d}: {b:>4} bad   budget used {used / budget:4.0%}   speed {b / (total / 30) / (1 - goal):5.1f} x",
        "<- wake somebody" if b / (total / 30) / (1 - goal) > 10 else "",
    )
print(
    "chain of 5 services with 99.9% each:",
    f"{.999 ** 5:.2%}",
    "  two copies of 99%:",
    f"{1 - .01 ** 2:.2%}",
)
~~~
% Pocket money. If it is gone on the 10th, there is no more ice cream until the end of the month.
! 100% is the wrong goal. It is endlessly dear, and nobody notices the difference, because their own internet fails more often.
? What do you do with the budget? || As long as something is left: go on quickly, try new things. Is it used up: only repairs until it recovers. So developers and operators no longer argue from their stomachs.
@ 99.9% per month means about how much downtime? | 44 minutes | 4 hours | 1 minute | a day || 0.1% of 730 hours.
@ The budget is used up. What now? | Only make it more stable | More new things | Lower the goal silently | Nothing || New things wait.
@ Which goal suits an internal report? | Perhaps 99% | 99.999% | 100% | 50% || It depends on who is harmed.

=== p-alerts | Alarms that people take seriously | 5 | alerting, on-call, alert fatigue, symptom, runbook
> Wake someone only if a user suffers and a person must do something now.
& tree: something is strange | users notice it, now: wake somebody | will be trouble in days: ticket | only interesting: dashboard
~~~
import numpy as np

r = np.random.default_rng(0)
err = r.normal(1, 0.5, 24 * 60).clip(0)
err[600:630] += 6
err[100] = 9
err[900] = 8  # one real trouble, two single peaks

def rings(limit, minutes):
    on = np.convolve(err > limit, np.ones(minutes), "valid") == minutes
    return int((on[1:] & ~on[:-1]).sum()), (
        int(np.argmax(on)) + minutes - 1 if on.any() else None
    )

for l, m in ((2, 1), (3, 1), (3, 5)):
    n, t = rings(l, m)
    print(f"above {l}% for {m} min: rings {n:>3} times a day")
print("the real trouble began at minute 600, noticed at", rings(3, 5)[1])

def good(a):
    return [
        q
        for q, ok in {
            "Does a user notice it?": a["user"],
            "Must something be done now?": a["now"],
            "Is there a guide?": a["guide"],
        }.items()
        if not ok
    ] or "wake somebody"

print(
    good({"user": True, "now": True, "guide": True}),
    "|",
    good({"user": False, "now": False, "guide": False}),
)
~~~
% The boy who cried "wolf". When the wolf came, everybody went on sleeping.
! "Processor at 90%" is no reason to get up, if all users are happy. Look at what they feel: errors and waiting.
? What stands in a good alarm? || What is broken, for whom, since when, a link to the chart, and the first three steps. A person who has just been woken cannot think.
@ What should wake somebody? | Users get errors | Disk at 60% | A strange log line | High processor load alone || Symptoms, not causes.
@ An alarm rings every night and nobody does anything. You | change or delete it | make it louder | send it to more people | leave it || It teaches people to look away.
@ "for 5 minutes" brings | fewer false alarms | quicker alarms | more alarms | nothing || Single peaks fall out.

=== p-backfill | Working out the past again: backfills | 6 | backfill, reprocessing, partitions, rerun, historical
> The rule has changed. Now each old day has to be worked out again, without disturbing today.
& flow: new code > one day as a test > compare > days in small groups > swap
~~~
raw = {f"d{i:02}": [i, 2 * i, None if i % 7 == 0 else 3] for i in range(1, 31)}
v1 = lambda rows: sum(x or 0 for x in rows)
v2 = lambda rows: sum(x for x in rows if x is not None) * 1.0 + (
    0 if None not in rows else -1
)
live = {d: v1(r) for d, r in raw.items()}
new, state = {}, {}

def work(day):
    if state.get(day) == "done":
        return
    if day == "d11" and state.get(day) != "tried":
        state[day] = "tried"
        raise RuntimeError("source asleep")
    new[day] = v2(raw[day])
    state[day] = "done"

for attempt in (1, 2):
    for i in range(0, 30, 5):
        for d in list(raw)[i : i + 5]:
            try:
                work(d)
            except RuntimeError as e:
                print("attempt", attempt, d, e)
diff = {d: (live[d], new[d]) for d in raw if live[d] != new[d]}
print("days done:", sum(v == "done" for v in state.values()), "of 30   changed:", diff)
live = new if len(new) == 30 else live
print("swapped at once:", live is new)
~~~
% Painting all the rooms while the family goes on living in the house. Room by room, and nobody sleeps in the wet paint.
! Work with the state of that day. If you join the prices of today to the orders of March, you rewrite history wrongly.
? How do you protect the source? || Few days at the same time, at night, with a limit. And write into a second table. Only when everything is there and compared do you swap. Then nobody sees a half-finished state.
@ What do you do before all days? | One day as a test, and compare | Delete the old ones | Tell nobody | Swap || Find surprises small.
@ Day 11 failed. What happens on the second attempt? | Only day 11 is done again | All again | Nothing | Day 11 is left out || State remembered.
@ Why a second table and swap? | Nobody sees half of it | It is prettier | To save space | For the backup only || All at once.

=== p-adr | Writing down why: decision notes | 6 | architecture decision record, documentation, trade-off, writing
> Half a page: what was the question, what did we choose, what did we not choose, and what does it cost us?
& stack: title and date | situation: what presses us? | decision: we take ... | what we did not take, and why | consequences, also the bad ones
~~~
def adr(n, title, date, situation, options, chosen, bad):
    out = [
        f"{n:04} {title}   ({date}, valid)",
        f"Situation: {situation}",
        f"We take: {chosen}",
    ] + [f"Not {o}: {why}" for o, why in options.items() if o != chosen]
    for line in out + [
        f"The price: {bad}",
        "Look again when: more than 5 million vectors, or search above 200 ms",
    ]:
        print(line)

need = {"costs little work": 3, "rights included": 3, "very fast": 1}
marks = {
    "Postgres + pgvector": (5, 5, 3),
    "own vector database": (2, 3, 5),
    "files and NumPy": (4, 1, 2),
}
score = {k: sum(w * m for w, m in zip(need.values(), v)) for k, v in marks.items()}
print(score)
adr(
    7,
    "Where do our vectors live?",
    "2026-05-04",
    "400,000 texts, two people, rights for each department",
    {
        "own vector database": "one more system to look after",
        "files and NumPy": "no rights",
    },
    max(score, key=score.get),
    "slower than special systems from some millions of texts",
)
~~~
% The logbook of a hike: "Turned left here, because the bridge was closed."
! Do not change old notes. If something is decided anew, write a new one: "replaces 0007". So the way of thinking stays visible.
? For which decisions? || Those that are dear to reverse, and those over which people argued for longer than half an hour. Not for the colour of a button. Ten notes a year are enough for a small team.
@ The most important part? | Why, and what was not chosen | The logo | The length | The names of all || The what is in the code.
@ Three years later somebody asks "Why on earth ...?" You | show the note | shrug | blame Tom | rewrite everything || Two minutes.
@ A decision is changed. What do you do? | Write a new note that replaces it | Correct the old one | Delete it | Say nothing || History stays.

=== p-smallfiles | Many tiny files, a slow table | 5 | small files, compaction, parquet, row group, partitioning
> Ten thousand files of 100 KB are far slower than ten of 100 MB. Join them regularly.
& bars: 10,000 tiny files 100 | 100 files 21 | 10 large files 20
~~~
def read_time(files, mb, open_ms=20, mb_s=200, workers=8):
    return files * open_ms / 1000 / workers + mb / mb_s / min(workers, files) * 1.0

for f in (10_000, 100, 10, 1):
    print(f"{f:>6} files, 10 GB: {read_time(f, 10_000):6.1f} s")
days, cities, hours = 365, 500, 24
print(
    "cut by day, city and hour:",
    f"{days * cities * hours:,}",
    "folders, each",
    round(1e12 / (days * cities * hours) / 1e6, 2),
    "MB of 1 TB;   only by day:",
    round(1e12 / days / 1e9, 1),
    "GB",
)
files, out, cur = [3, 5, 90, 2, 1, 8, 40, 60, 4], [], []
for s in sorted(files):
    if sum(cur) + s > 128 and cur:
        out.append(cur)
        cur = []
    cur.append(s)
print("joined into packets of up to 128 MB:", out + [cur])
~~~
% Moving house with ten thousand matchboxes instead of ten crates.
! Cutting finely "for speed" often does the opposite. Only cut by what nearly every question filters by, usually the day.
? What does sorting inside do? || Each file remembers the smallest and largest value of its parts. If the rows are sorted by customer, a question about one customer can skip nearly everything.
@ A good size for a file? | 100 MB to 1 GB | 10 KB | 1 TB | 1 row || Few openings, still parallel.
@ Why are tiny files slow? | Each has to be opened and listed | They are too light | They are wrong | They are old || Work before the first row.
@ By what do you cut a table of events? | By day | By user name | By second | By chance || Most questions have a date.

=== p-exactly | Exactly once? Messages between programs | 6 | at least once, exactly once, deduplication, outbox, message queue
> Messages can come twice or get lost. So: send at least once, and make the receiver ignore doubles.
& flow: order saved + message in the same step > sender tries until yes > receiver: seen? > do it once
~~~
import random

random.seed(1)

def run(resend, dedupe):
    done, seen, lost = 0, set(), 0
    for i in range(1000):
        for attempt in range(10 if resend else 1):
            arrives, answer = (
                random.random() > 0.1,
                random.random() > 0.1,
            )  # the message or the "got it" may get lost
            if arrives and not (dedupe and i in seen):
                done += 1
                seen.add(i)
            if arrives and answer:
                break
        lost += i not in seen
    return f"done {done}, never arrived {lost}"

print("send once:               ", run(False, False))
print("until 'got it':          ", run(True, False))
print("until 'got it' + ids:    ", run(True, True))
db, outbox = [], []

def order(i, crash):
    tx = ([("order", i)], [("mail", i)])
    if crash:
        return "crash before saving: neither order nor message"
    db.extend(tx[0])
    outbox.extend(tx[1])
    return "both saved together"

print(order(1, False), "|", order(2, True), "|", len(db) == len(outbox))
~~~
% A letter to your bank. No answer. Did they not get it, or did their answer get lost? You write again, with the same number on it.
! "Exactly once" on the wire does not exist. What exists is: at least once, plus a receiver who remembers what he has done.
? What is the outbox trick? || Saving the order and sending the message are two things, and between them it can crash. So write the message into a table in the same transaction. A small helper sends it from there until it arrives.
@ Why do doubles happen? | The "got it" was lost, so it was sent again | People press twice only | Bad wires | By design of the tax || At least once.
@ What does the receiver need? | A list of ids already done | A larger memory | More answers | A second server || Then twice is harmless.
@ Send only once and hope: what happens? | Some are lost | All arrive | All double | Nothing || At most once.

=== p-circuit | When the other one is ill: circuit breakers | 6 | circuit breaker, timeout, retry storm, fallback, resilience
> If a service fails again and again, stop asking for a while and use plan B.
& cycle: closed: ask normally > 5 failures: open, do not ask > after 30 s: try one > fine: closed again
~~~
class Breaker:
    def __init__(s, most=3, wait=5):
        s.most, s.wait, s.fails, s.until, s.asked = most, wait, 0, -1, 0

    def call(s, f, t, plan_b):
        if t < s.until:
            return "plan B (not even asked)"
        s.asked += 1
        try:
            r = f(t)
            s.fails = 0
            return r
        except Exception:
            s.fails += 1
            if s.fails >= s.most:
                s.until = t + s.wait
            return "plan B"

def service(t):
    if 3 <= t <= 14:
        raise TimeoutError
    return "fresh answer"

b = Breaker()
for t in range(20):
    print(t, b.call(service, t, None), end=" | " if t % 4 < 3 else "\n")
print(
    "asked",
    b.asked,
    "times instead of 20;  1,000 callers with 3 retries each hit the ill service",
    1000 * 4,
    "times",
)
~~~
% The fuse in your house. Better no light in the kitchen than a fire.
! Everyone tries again at once, three times: this is how a small problem becomes a large one. Wait longer each time, with a bit of chance in it.
? What is a good plan B? || The answer from yesterday, the most popular things instead of personal ones, a simple rule, or an honest "this is not available right now". The worst is an endless little wheel.
@ What does an open breaker do? | Does not ask at all | Asks more often | Repairs the service | Closes the page || It protects both.
@ Why a bit of chance in the waiting? | So that not all come back at the same second | For fun | To save power | For security || No new wave.
@ How does it close again? | One trial call works | After a day | By hand only | Never || Half-open.

=== p-ratelimit | Not everybody at once: rate limits | 5 | rate limiting, token bucket, quota, 429, fairness
> Everyone gets a bucket with coins. Each question costs one, and new ones drop in slowly.
& cells: coin coin coin coin coin | 5 at once is fine, then 1 per second
~~~
class Bucket:
    def __init__(s, size, per_sec):
        s.size, s.rate, s.coins, s.t = size, per_sec, size, 0.0

    def ask(s, t, cost=1):
        s.coins = min(s.size, s.coins + (t - s.t) * s.rate)
        s.t = t
        if s.coins >= cost:
            s.coins -= cost
            return 200, ""
        return 429, f"try again in {(cost - s.coins) / s.rate:.1f} s"

b = Bucket(5, 1)
print(
    [b.ask(0)[0] for _ in range(7)],
    b.ask(0)[1],
    "| after 3 s:",
    [b.ask(3)[0] for _ in range(4)],
)
window = lambda ts, n=5: [
    sum(int(u) == int(t) for u in ts[:i]) < n for i, t in enumerate(ts)
]
ts = [0.9] * 5 + [1.0] * 5
print("simple counter per second lets through within 0.1 s:", sum(window(ts)))
llm = Bucket(10_000, 1000)
print("by size instead of by number:", [llm.ask(0, c)[0] for c in (6000, 3000, 3000)])
~~~
% A tap at the drinks machine: one cup at once is fine, but nobody takes the whole tank home.
! If you say 429, say also when to come back. Otherwise they all try again at once.
? By what do you count? || By person or key, not only by address, because a whole school may share one. For language models not by questions but by tokens. And keep a lane for important things such as paying.
@ What does a bucket allow that a strict limit does not? | A short burst | Endless questions | Free questions | Nothing || As long as there are coins.
@ 10 coins, 2 per second. How many in the first 5 seconds at most? | 20 | 10 | 2 | 50 || 10 + 10.
@ What belongs into the answer 429? | When to try again | The password | A picture | Nothing || Retry-After.

=== p-autoscale | Growing and shrinking by itself | 6 | autoscaling, horizontal pod autoscaler, cold start, cost, scale to zero
> Much to do: more copies. Little to do: fewer. But new copies need time to wake up.
& plot: hour; copies|needed: 0,1 6,2 9,8 12,9 15,7 18,10 21,4 24,1|~running: 0,2 6,2 9,6 12,10 15,10 18,10 21,8 24,2
~~~
import math

load = [10] * 5 + [
    20,
    40,
    80,
    160,
    160,
    160,
    150,
    60,
    20,
    10,
    10,
    10,
    10,
]  # questions per second, one copy manages 20

def run(target, start_min=2, least=1, keep=3):
    n, coming, bad, cost, low, out = least, [], 0, 0, 0, []
    for l in load:
        coming = [(t - 1, k) for t, k in coming]
        n += sum(k for t, k in coming if t <= 0)
        coming = [c for c in coming if c[0] > 0]
        want = max(least, math.ceil(l / (20 * target)))
        total = n + sum(k for _, k in coming)
        if want > total:
            coming.append((start_min, want - total))
            low = 0
        elif want < n:
            low += 1
            n = want if low >= keep else n
        else:
            low = 0
        bad += max(0, l - n * 20)
        cost += n
        out.append(n)
    return f"copies {out}  not served {bad}  cost {cost}"

print("at 90%:          ", run(0.9))
print("at 60%:          ", run(0.6))
print("at 60%, least 3: ", run(0.6, least=3))
print("always 12: cost", 12 * len(load))
~~~
% A supermarket opens a second till when the queue is long. But the colleague first has to come out of the store room.
! For models the waking is slow: loading 20 GB takes minutes. Then you must begin earlier, or always keep one more awake.
? By which number do you decide? || Not always by the processor. Better by what waits: length of the queue, questions in progress per copy. And up quickly, down slowly, or it wobbles.
@ Why not aim at 90% load? | No air until the new copies are awake | It is too cheap | It is forbidden | It is too slow || Waves come quicker.
@ Down slowly because | the next wave may come at once | it is prettier | copies are sad | it is cheaper || No wobbling.
@ Scale to zero fits | a tool used twice a day | a shop at Christmas | the emergency number | a live game || The first one waits.

=== p-dynbatch | Collecting questions for the GPU: dynamic batching | 6 | dynamic batching, throughput, latency, gpu utilization, serving
> Wait a few thousandths of a second, take all that have come, and calculate them together.
& bars: per second, 1 at a time 48 | per second, up to 8 together 285 | per second, up to 32 together 615
~~~
import numpy as np

r = np.random.default_rng(0)
gpu = lambda k: 0.020 + 0.001 * k  # 20 ms, no matter how many, plus 1 ms each

def serve(rate, most, wait, n=4000):
    t = np.cumsum(r.exponential(1 / rate, n))
    free = 0.0
    i = 0
    lat = []
    sizes = []
    while i < n:
        start = max(free, t[i])
        start = max(start, min(t[i] + wait, t[min(i + most - 1, n - 1)]))
        k = max(1, min(most, np.searchsorted(t, start, "right") - i))
        free = start + gpu(k)
        lat += list(free - t[i : i + k])
        sizes.append(k)
        i += k
    return f"p50 {np.median(lat) * 1000:7.0f} ms  p95 {np.percentile(lat, 95) * 1000:7.0f} ms  on average {np.mean(sizes):.1f} together"

for name, m, w in (
    ("one at a time", 1, 0),
    ("up to 32, no waiting", 32, 0),
    ("up to 32, wait 10 ms", 32, 0.01),
):
    print(f"{name:<22}", "20/s:", serve(20, m, w), " | 200/s:", serve(200, m, w))
~~~
% A lift. It does not drive for each person alone. It keeps the door open for three seconds.
! For language models this is not enough: answers have different lengths, and the short ones wait for the long one. There new ones get on at each word (continuous batching).
? How long should it wait? || Not at all if it is already full: then enough gather by themselves. With little going on, waiting only costs time. 2 to 10 ms are usual.
@ Why is it so much quicker together? | The start costs the same for one or many | The GPU gets warm | Less data | Smaller model || 20 ms fixed.
@ What gets a bit worse? | Waiting for the single one when little is going on | Accuracy | Memory | The labels || A few ms.
@ Answers of different length: what helps? | Continuous batching | Sorting by name | Longer waiting | One GPU for each || Get on and off at each word.

=== p-registry | Which model is running right now? Model registry | 6 | model registry, versioning, staging, promotion, lineage, rollback
> A list of all versions: from which data, how good, who allowed it, which one is live.
& flow: v7 trained > tested > "candidate" > someone says yes > "live" | v6 stays ready
~~~
reg, alias, history = {}, {}, []

def register(v, data, code, auc):
    reg[v] = {"data": data, "code": code, "auc": auc, "approved": None}

def promote(v, who, gate=0.005):
    old = alias.get("live")
    m = reg[v]
    if old and m["auc"] < reg[old]["auc"] - gate:
        return f"{v}: refused, worse than {old}"
    m["approved"] = who
    alias["live"], alias["before"] = v, old
    history.append((v, who))
    return f"{v}: live"

def rollback():
    alias["live"], alias["before"] = alias["before"], alias["live"]
    history.append((alias["live"], "rollback"))
    return alias["live"] + ": live again"

register("v6", "may", "a1f", 0.84)
register("v7", "june", "b2c", 0.86)
register("v8", "june-broken", "c3d", 0.71)
print(promote("v6", "Ana"))
print(promote("v7", "Leo"))
print(promote("v8", "Leo"))
print(rollback())
print("programs only ask for 'live':", alias["live"], reg[alias["live"]])
print(history)
~~~
% The spare parts store of an airline. Each part has a number, a date, a test stamp.
! "model_final_v2_new.pkl" on a shared drive is not a registry. Nobody knows which one gave the answer in March.
? Why names such as "live" instead of numbers in the code? || The program always asks for "live". A new version needs no change in the program, and going back is one single line. In an emergency this is worth gold.
@ What must be written with each version? | Data, code, scores, who allowed it | Only the date | The file size | The mood || So it can be repeated.
@ The new one makes trouble. What do you do? | Set "live" to the old one | Train for a week | Switch everything off | Wait || A minute.
@ Who sets "live"? | A person or a clear rule after tests | The training job, always | Chance | Every user || A gate.

=== p-retrain | When do you train again? | 6 | retraining, schedule, trigger, champion challenger, staleness
> Not by feeling: by the calendar, by a sign (it is getting worse), or by new data. And the new one must win.
& flow: sign > train on newer data > compare on the newest weeks > better: change | not better: keep the old
~~~
import numpy as np

r = np.random.default_rng(0)
W = np.array([1.0, 1.0])
weeks = []
for t in range(40):
    W = W + r.normal(0, 0.06, 2) + (np.array([1.2, -1.6]) if t == 22 else 0)
    X = r.normal(size=(200, 2))
    weeks.append((X, (X @ W + r.normal(0, 0.7, 200) > 0)))
fit = lambda ws: np.linalg.lstsq(
    np.vstack([x for x, _ in ws]),
    np.concatenate([y * 2.0 - 1 for _, y in ws]),
    rcond=None,
)[0]
acc = lambda w, wk: ((wk[0] @ w > 0) == wk[1]).mean()

def run(rule):
    w, n, out, best = fit(weeks[:4]), 0, [], None
    for t in range(4, 40):
        out.append(acc(w, weeks[t]))
        best = max(best or 0, np.mean(out[-3:]))
        if (
            rule == "monthly"
            and t % 4 == 0
            or rule == "by sign"
            and np.mean(out[-2:]) < best - 0.04
        ):
            c = fit(weeks[max(0, t - 2) : t])
            n += 1
            if acc(c, weeks[t]) >= acc(w, weeks[t]):
                w = c
            if rule == "by sign":
                best = acc(w, weeks[t])
    return f"right {np.mean(out):.3f}   trained {n} times   worst week {min(out):.2f}"

for k in ("never", "monthly", "by sign"):
    print(f"{k:<9}", run(k))
~~~
% Milk. You can look at the date, or smell it. Best do both.
! Training automatically on the newest data is dangerous if the newest data is broken. First check the data, then the new model against the old one, then let it in slowly.
? How much old data do you keep? || More data is calmer, newer data is more to the point. Try 3, 6, 12 months, or let old rows weigh less. After a real break (new prices, new law) the old is often only a burden.
@ What must be true before the change? | The new one is better on the newest data | It is newer | It is larger | It is Friday || Champion and challenger.
@ Labels come only after 60 days. What do you watch until then? | Inputs and guesses | Nothing | The colour | The labels || Drift as an early sign.
@ A fixed calendar is good because | it is simple and practised | it is always best | it needs no data | it needs no test || Boring is good.

=== p-iac | Servers written down as text: infrastructure as code | 6 | terraform, infrastructure as code, state, plan, drift
> Do not click servers together. Describe what should be there, and a tool makes it so.
& flow: file: "one database, two servers" > plan: what is missing? > yes > done | next time: only the difference
~~~
def plan(want, have):
    out = [("+ create", k, v) for k, v in want.items() if k not in have]
    for k, v in want.items():
        if k in have and have[k] != v:
            d = {f: (have[k].get(f), v[f]) for f in v if have[k].get(f) != v[f]}
            out.append(
                ("! destroy and create anew" if "engine" in d else "~ change", k, d)
            )
    return out + [("- destroy", k, "") for k in have if k not in want]

have = {"db": {"engine": "pg15", "gb": 50}, "web": {"copies": 2}, "test-vm": {"cpu": 8}}
want = {
    "db": {"engine": "pg16", "gb": 50},
    "web": {"copies": 3},
    "bucket": {"region": "eu"},
}
for step in plan(want, have):
    print(*step)
print("after that:", plan(want, dict(want)) or "nothing to do")
by_hand = {**want, "web": {"copies": 9}}
print("somebody clicked by hand:", plan(want, by_hand))
~~~
% The plan of a Lego house. With it anyone can build it again, exactly, also after the cat was there.
! Read the plan before you say yes. "Destroy and create anew" at a database means: everything in it is gone.
? What do you gain? || A second identical world for testing in ten minutes. A history: who changed what and why. And after a disaster no guessing. The price: nobody may click any more, or text and truth no longer agree.
@ What does "plan" show? | What would change | The prices only | The users | The log || Before it happens.
@ The plan says "- destroy db". What do you do? | Stop and look why | Say yes quickly | Ignore it | Go home || Very dear mistakes.
@ Somebody has clicked by hand. What happens at the next run? | It is set back to the text | It stays | Nothing | An error always || Drift.

=== p-jwt | Logging in: tickets, roles and rights | 6 | authentication, authorization, jwt, oauth, roles, token
> First: who is it? Then: what may this person do? Two questions, two answers.
& flow: log in > signed ticket with name, role, end > show it at each door > door checks signature and rights
~~~
import hmac, hashlib, base64, json

KEY = b"only the server knows"
b = lambda x: base64.urlsafe_b64encode(x).rstrip(b"=").decode()
u = lambda s: base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))
sig = lambda t: b(hmac.new(KEY, t.encode(), hashlib.sha256).digest())

def ticket(who, role, now, minutes=15):
    t = (
        b(b'{"alg":"HS256"}')
        + "."
        + b(json.dumps({"sub": who, "role": role, "exp": now + minutes * 60}).encode())
    )
    return t + "." + sig(t)

may = {"reader": {"read"}, "editor": {"read", "write"}}

def door(t, action, owner, now):
    h, p, s = t.split(".")
    d = json.loads(u(p))
    if not hmac.compare_digest(sig(h + "." + p), s):
        return "401 ticket is forged"
    if d["exp"] < now:
        return "401 ticket is too old"
    if action not in may[d["role"]]:
        return "403 you may not do that"
    return "200 come in" if action == "read" or owner == d["sub"] else "403 not yours"

t = ticket("ana", "reader", 0)
print(
    door(t, "read", "leo", 10),
    "|",
    door(t, "write", "ana", 10),
    "|",
    door(t, "read", "leo", 9999),
)
h, p, s = t.split(".")
fake = h + "." + b(u(p).replace(b"reader", b"editor")) + "." + s
print(door(fake, "write", "ana", 10))
print(door(ticket("ana", "editor", 0), "write", "leo", 10))
print("everyone can read the inside:", u(p))
~~~
% A wristband at a festival. It shows that you are in, until when, and whether you may go backstage.
! The inside is not secret, only signed. No passwords into the ticket. And the most common hole of all: /order/882 shows a stranger's order, because nobody asked whether it is yours.
? Why such short times? || A stolen ticket works for everyone who has it. After 15 minutes it is worthless. A second, well-kept one fetches new tickets. And do not build the login yourself: use a tested service.
@ 401 and 403: what is the difference? | Who are you? / You may not | None | Server broken / not found | Too often / too late || Authentication, authorization.
@ Somebody changes "reader" to "editor" in the ticket. What happens? | The signature no longer fits | It works | He is deleted | Nothing is checked || Only the server can sign.
@ What must be checked with each order? | Whether it belongs to this person | The weather | The length | The browser || Not only the role.

=== p-finops | Where does the money go in the cloud? | 6 | finops, cloud cost, tagging, spot instances, right sizing, unit cost
> Not "how high is the bill?", but "what does one answer cost, and who wastes?"
& bars: machines that sleep 34 | too large machines 22 | old storage 12 | really needed 32
~~~
bill = [
    ("gpu-train", 2.5, 720, 0.06, "ml"),
    ("web", 0.2, 720, 0.55, "shop"),
    ("test-db", 0.4, 720, 0.02, None),
    ("notebook-tom", 1.1, 720, 0.01, None),
]  # price per hour, hours, how busy, team
total = sum(p * h for _, p, h, _, _ in bill)
print(
    f"together {total:,.0f} a month;  without a name on it: {sum(p * h for _, p, h, _, t in bill if not t) / total:.0%}"
)
for n, p, h, busy, t in bill:
    tip = (
        "switch off at night and weekends: 24% of the time is enough"
        if busy < 0.1 and n != "gpu-train"
        else "start only for training, spot price" if busy < 0.1 else "fits"
    )
    save = (
        p
        * h
        * (0.76 if "night" in tip else 1 - busy * 1.3 * 0.4 if "spot" in tip else 0)
    )
    print(f"{n:<14}{p * h:>7,.0f}  busy {busy:.0%}  {tip}  saves {save:,.0f}")
print(
    "price of one answer:",
    f"{.2 * 720 / 3_000_000 * 100:.4f} cents at 3 million a month",
)
work, crash, save_every = 10, 0.05, 1
print(
    "spot: a third of the price, breaks off sometimes:",
    round((work + work * crash * (save_every / 2 + 0.2)) / 3 / work, 2),
    "of the normal cost",
)
~~~
% Lights on in rooms where nobody is. In a house you see it. In the cloud you only see it on the bill.
! Saving 3% on the busy servers with a week of work, while a forgotten graphics card burns 1,800 a month.
? What are the first three steps? || A name on everything (team, purpose). An alarm when a day costs more than usual. And everything for testing switches itself off at 7 p.m. After that the rest is much smaller.
@ What do you do first? | Put a name on everything | Change the provider | Switch everything off | Fewer users || Otherwise nobody feels responsible.
@ Spot machines suit | training that saves regularly | the payment system | the database | the login || They can vanish at any time.
@ A better number than the whole bill? | Cost per answer or customer | Cost per day of the week | Number of servers | The largest item || Unit cost.

=== p-migrate | Changing a table while people use it | 6 | database migration, expand contract, backward compatible, zero downtime
> Never in one step. First add, then fill, then switch over, and only at the end remove.
& flow: add new column > write both > fill old rows > read the new one > remove the old one
~~~
rows = [
    {"id": i, "name": n} for i, n in enumerate(["Ana Lopez", "Leo Kim", "Mei Chen"])
]
old_read = lambda r: r["name"]
new_read = lambda r: f"{r['first']} {r['last']}"

def works(read, rows):
    try:
        return [read(r) for r in rows] and "ok"
    except KeyError as e:
        return f"BREAKS, no {e}"

def show(step):
    print(
        f"{step:<34} old program: {works(old_read, rows):<22} new program: {works(new_read, rows)}"
    )

show("start")
[r.update(first=None, last=None) for r in rows]
rows.append({"id": 3, "name": "Tom Roy", "first": "Tom", "last": "Roy"})
print("1 added, both are written now")
for r in rows:
    r["first"], r["last"] = r["name"].split(" ", 1)
show("2 old rows filled in portions")
print("3 all programs read the new one, wait a week")
[r.pop("name") for r in rows]
show("4 old column removed")
~~~
% Changing the wheels while the bus is driving: only one at a time, and the new one must hold before the old one comes off.
! ALTER TABLE on a large table can lock it for minutes. Nobody can order during that time. Try it on a copy of the real size.
? Why so complicated? || Because for some minutes the old and the new program always run side by side. At every moment both must be able to work with the table. And because you must be able to go back.
@ Rename a column. How? | New one, copy, switch, remove later | Rename directly | Delete and hope | At night directly || In several steps.
@ When does the old column go? | When nobody reads it any more | First | At the same time | Never, by law || The last step.
@ Fill 100 million rows. How? | In small portions | In one command | By hand | Not at all || Short locks.

=== p-schemaev | When the form of the data changes | 6 | schema evolution, avro, protobuf, compatibility, contract
> Adding with a default is harmless. Removing, renaming and changing the type breaks others.
& grid: change ; old readers | new field with default ; fine | field removed ; break if they need it | number becomes text ; break | new name ; break
~~~
def read(data, schema):
    out = {}
    for f, (t, *default) in schema.items():
        if f not in data:
            if not default:
                return f"BREAKS: '{f}' is missing"
            out[f] = default[0]
        elif not isinstance(data[f], t):
            return f"BREAKS: '{f}' is {type(data[f]).__name__}"
        else:
            out[f] = data[f]
    return out

v1 = {"id": (int,), "eur": (float,)}
v2 = {"id": (int,), "eur": (float,), "city": (str, "unknown")}
v3 = {"id": (int,), "amount": (float,)}
a, b, c = (
    {"id": 1, "eur": 5.0},
    {"id": 2, "eur": 7.0, "city": "Austin"},
    {"id": 3, "amount": 9.0},
)
print("new reader, old data:", read(a, v2))
print("old reader, new data:", read(b, v1))
print("after the renaming:  ", read(c, v1), "|", read(a, v3))
print("silent danger: cents instead of euros:", read({"id": 4, "eur": 500.0}, v1))
~~~
% A form at the office gets a new, optional box. Nobody minds. But if the box "name" is gone, all counters stand still.
! The worst change breaks nothing: the same field suddenly means something else (cents instead of euros). No tool notices. Then take a new field name.
? How do teams protect themselves? || A shared place where all forms are registered. Whoever changes something is checked automatically: can old readers still read it? And an agreement in words: what does the field mean, in which unit, who looks after it.
@ Which change is safe? | New field with a default | Remove a field | New type | New name || Old ones overlook it.
@ "eur" should become cents. What do you do? | New field eur_cents | Change it silently | Change the type | Write a mail, done || New meaning, new name.
@ Backward compatible means | new readers can read old data | old data is deleted | nothing may change | only for Python || Important for history.

=== p-cap | What happens when the cable breaks: CAP | 6 | cap theorem, consistency, availability, partition, quorum, replication
> If two halves of a system cannot talk, you must choose: say something possibly old, or say nothing.
& vs: Rather nothing: bank account; "please try later" | Rather old: likes, shopping basket; put it right later
~~~
from itertools import combinations

def overlap(n, w, r):
    return all(
        set(a) & set(b)
        for a in combinations(range(n), w)
        for b in combinations(range(n), r)
    )

for n, w, r in ((3, 2, 2), (3, 1, 1), (5, 3, 3), (3, 3, 1)):
    print(
        f"{n} copies, write to {w}, read from {r}: always the newest? {overlap(n, w, r)}   writing survives {n - w} failures"
    )
a, b = {"basket": {"tea"}}, {"basket": {"tea"}}
a["basket"] = a["basket"] | {"cup"}
b["basket"] = b["basket"] | {"pen"}
print("line cut, both went on; joined afterwards:", sorted(a["basket"] | b["basket"]))
stock = {"A": 1, "B": 1}
stock["A"] -= 1
stock["B"] -= 1
print("last lamp sold on both sides:", 2 - sum(stock.values()), "sold, 1 was there")
~~~
% Two branches of a bank, and the telephone is dead. Pay out money? Or send the customer home?
! "We take all three" is not possible while the line is broken. If somebody promises it, ask what happens when the cable is cut.
? What does "write to 2 of 3, read from 2 of 3" bring? || The two groups always share at least one copy, so you always see the newest value. And one copy may fail. The rule: W + R must be larger than N.
@ Which data can be a bit old? | Number of likes | Account balance | Last ticket | Dose of a medicine || Nobody is harmed.
@ N = 3, W = 1, R = 1. What can happen? | You read something old | You always read the newest | Nothing works | Three answers at once || The groups need not meet.
@ What is the P in CAP? | The line between the parts breaks | Price | Password | Python || Partition: it will happen.

=== p-conshash | Sharing out without moving everything: consistent hashing | 6 | consistent hashing, sharding, virtual nodes, rebalancing
> Put servers and keys on a circle. Each key belongs to the next server. If one is added, only its neighbours move.
& cycle: server A > server B > server C
~~~
import hashlib, bisect
from collections import Counter

h = lambda s: int(hashlib.md5(s.encode()).hexdigest(), 16) % 2**32
keys = [f"user{i}" for i in range(20_000)]

def ring(servers, v):
    p = sorted((h(f"{s}#{i}"), s) for s in servers for i in range(v))
    pos = [x for x, _ in p]
    return lambda k: p[bisect.bisect(pos, h(k)) % len(p)][1]

S = ["A", "B", "C", "D"]
simple = lambda n: (lambda k: S[h(k) % n] if n <= 4 else (S + ["E"])[h(k) % n])
four, five = ring(S, 300), ring(S + ["E"], 300)
print(
    "one server more, moved:  by remainder",
    f"{sum(simple(4)(k) != simple(5)(k) for k in keys) / len(keys):.0%}",
    "  on the circle",
    f"{sum(four(k) != five(k) for k in keys) / len(keys):.0%}",
    "(only the share of the new one)",
)
for v in (1, 10, 200):
    c = Counter(map(ring(S, v), keys))
    print(
        f"{v:>3} points per server: shares", {s: f"{c[s] / len(keys):.0%}" for s in S}
    )
~~~
% Tables at a wedding. One more table: if everyone has to be seated anew, the soup gets cold. Better that only the neighbours move up.
! One famous key can still be too much: the star with 100 million followers lies on a single server. Handle such keys separately.
? Why many points per server? || With one point each the pieces of the circle are of very different size. With 100 to 200 points each it evens out, and if one fails, its load spreads over all others instead of hitting one neighbour.
@ From 4 to 5 servers by remainder. How many keys move? | About 80% | 20% | 0% | 5% || Nearly all.
@ And on the circle? | About 20% | 80% | 50% | All || Only the share of the new one.
@ What do virtual points bring? | Even shares | More security | Shorter keys | Fewer servers || Law of large numbers.

=== p-watermark2 | Late events and windows in a stream | 6 | stream processing, watermark, event time, windowing, late data, flink
> Count by the time it happened, not when it arrived. And decide how long you wait for stragglers.
& cells: 10:01 10:04 10:03 10:07 *10:02* 10:09 | 10:02 comes late. Window 10:00 to 10:05: is it closed yet?
~~~
from collections import defaultdict

ev = [
    (1, 1),
    (4, 4),
    (3, 5),
    (7, 7),
    (2, 8),
    (9, 9),
    (11, 11),
    (4, 13),
    (12, 14),
    (16, 16),
]  # (happened, arrived)

def run(patience):
    win, closed, late = defaultdict(int), {}, []
    top = 0
    for t, arr in ev:
        w = t // 5 * 5
        if w in closed:
            late.append(t)
            continue
        win[w] += 1
        top = max(top, t)
        mark = top - patience
        for x in [x for x in win if x + 5 <= mark]:
            closed[x] = (win.pop(x), f"told at {arr}")
    return closed, "too late:", late

true = defaultdict(int)
[true.__setitem__(t // 5 * 5, true[t // 5 * 5] + 1) for t, _ in ev]
print("truth:", dict(true))
arrive = defaultdict(int)
[arrive.__setitem__(a // 5 * 5, arrive[a // 5 * 5] + 1) for _, a in ev]
print("counted by arrival (wrong):", dict(arrive))
for p in (0, 4, 8):
    print(f"wait {p}:", *run(p))
~~~
% Counting votes. When do you close the box? Too early, and postal votes are missing. Too late, and nobody hears a result.
! A phone in the underground sends its events two hours later. Whoever counts by arrival sees a mysterious peak at every station.
? What do you do with those that are too late? || Three ways: throw away and count them, send out a corrected number, or put them aside and repair at night with a normal job. The last one is often the wisest.
@ By which time do you count? | When it happened | When it arrived | When the job ran | Server start || Event time.
@ Longer patience means | more exact, but later | quicker | fewer windows | less memory || The eternal exchange.
@ What is a watermark? | "I hardly expect anything older any more" | A picture | A password | A limit of water || Largest time minus patience.

=== p-cdc | Copying a database live: change data capture | 6 | cdc, change data capture, replication, log, debezium, streaming
> Every database keeps a diary of its changes. Read along, and you have a live copy elsewhere.
& flow: shop database > its diary > reader > warehouse, search, cache
~~~
log = [
    (1, "insert", {"id": 7, "city": "Austin"}),
    (2, "insert", {"id": 8, "city": "Dallas"}),
    (3, "update", {"id": 7, "city": "Houston"}),
    (4, "delete", {"id": 8}),
    (5, "insert", {"id": 9, "city": "Austin"}),
]

def apply(copy, pos, events):
    for n, kind, row in events:
        if n <= pos:
            continue  # seen already
        if kind == "delete":
            copy.pop(row["id"], None)
        else:
            copy[row["id"]] = row["city"]
        pos = n
    return copy, pos

copy, pos = apply({}, 0, log[:3])
print("after 3:", copy, "position", pos)
copy, pos = apply(copy, pos, log[1:])
print("crash, some come twice:", copy, "position", pos)
src = {7: ("Houston", 3), 8: None, 9: ("Austin", 5)}
print(
    "asked each hour 'what is newer than 1?':",
    {k: v[0] for k, v in src.items() if v and v[1] > 1},
    "<- does not see that 8 was deleted, nor that 7 was in Austin for a while",
)
~~~
% Instead of photographing the whole notice board each hour, you read the list of who pinned up or took down what.
! If the reader stands still for days, the database has to keep its diary and the disk fills up. Watch the distance.
? Why not simply load everything at night? || For small tables: do that, it is simpler. CDC pays off if tables are large, deletions matter, or the copy must be only seconds behind. And it does not disturb the shop, because it only reads the diary.
@ What does an hourly "what is new?" not see? | Deleted rows | New rows | Large rows | Numbers || They are simply gone.
@ Why does the reader note a position? | To go on at the right place after a crash | For the bill | For beauty | To sort || And skip what it has seen.
@ What must be in the right order? | Changes of the same row | All tables | All servers | Nothing || Otherwise the old value wins.

=== p-vectorprod | Vector search in daily life | 6 | vector database, filtering, index update, recall monitoring, re-embedding
> Finding is easy. Difficult are: filters, deleting, new models, and noticing when it gets worse.
& stack: rights: may this person see it? | filter: language, date | vector search | sort again | measure recall each day
~~~
import numpy as np

r = np.random.default_rng(0)
n, d = 8000, 24
X = r.normal(size=(n, d)) + 3 * r.normal(size=(60, d))[r.integers(0, 60, n)]
X /= np.linalg.norm(X, axis=1, keepdims=True)
owner = r.integers(0, 100, n)
C = X[r.choice(n, 80, False)]
cell = (X @ C.T).argmax(1)

def ann(q, probe, k=10, allowed=None, before=True):
    c = np.isin(cell, np.argsort(-(C @ q))[:probe])
    if allowed is not None and before:
        c &= allowed
    i = np.where(c)[0]
    i = i[np.argsort(-(X[i] @ q))[:k]]
    return i if allowed is None or before else i[allowed[i]]

Q = X[r.integers(0, n, 100)] + r.normal(0, 0.05, (100, d))
true = [set(np.argsort(-(X @ q))[:10]) for q in Q]
for p in (1, 5, 20):
    print(
        f"look into {p:>2} of 80 boxes: finds {np.mean([len(set(ann(q, p)) & t) / 10 for q, t in zip(Q, true)]):.0%} of the true ten"
    )
mine = owner == 5
print(
    "filter afterwards leaves",
    np.mean([len(ann(q, 20, allowed=mine, before=False)) for q in Q]).round(1),
    "hits;  filter while searching",
    np.mean([len(ann(q, 20, allowed=mine)) for q in Q]).round(1),
)
print(
    "new embedding model: 10 million texts of 300 tokens at $0.02 per million:",
    10e6 * 300 / 1e6 * 0.02,
    "$, and never mix old and new",
)
~~~
% A library where new books come every hour, some may only be seen by certain people, and once a year all shelf numbers change.
! Rights belong into the search, not after it. Otherwise a customer sees two hits instead of ten, or in the worst case somebody else's contract.
? Which database do you take? || Up to some millions of texts: the one you already have (Postgres with pgvector). Fewer parts, transactions and rights included. Only if that gets too slow, look at special ones.
@ Filter only after the search: what happens? | Too few hits are left | It gets quicker | Nothing | Better hits || Ten found, nine not allowed.
@ New embedding model. What must you do? | Work out all vectors again | Only the new ones | Nothing | Only the questions || Two maps do not fit together.
@ How do you notice that the search gets worse? | Compare with an exact search each day | By complaints | By the size | Not at all || On 100 questions.

=== p-gpucluster | Training on a thousand cards | 6 | distributed training, failures, checkpoint interval, stragglers, all-reduce
> At that size something always breaks. So plan the breakdown: save, notice, go on.
& plot: minutes between saves; lost time in %|lost: 2,26 5,13 10,10 20,11 40,18 80,33
~~~
import math

cards, life_h = 1000, 40_000
mtbf = life_h / cards
print(
    f"one card lasts {life_h / 8760:.1f} years, a thousand together break every {mtbf:.0f} hours: {24 / mtbf:.1f} times a day"
)
save, restart = 0.02, 0.25  # hours
lost = lambda T, m: save / T + (T / 2 + restart) / m
best = lambda m: math.sqrt(2 * save * m)
for m, n in ((mtbf, 1000), (life_h / 10_000, 10_000)):
    T = best(m)
    print(
        f"{n:>6} cards: save every {T * 60:.0f} minutes, lost {lost(T, m):.1%};   every 8 hours: {lost(8, m):.0%}"
    )
gb = 70e9 * 2 / 1e9
print(
    "to exchange 140 GB of slopes with 50 GB/s per card on a ring:",
    round(2 * gb / 50, 1),
    "s, nearly the same for 8 or 1,000 cards",
)
import random

random.seed(0)
print(
    "each step waits for the slowest: 1 card",
    1.0,
    "  1,000 cards",
    round(
        sum(max(random.gauss(1, 0.03) for _ in range(1000)) for _ in range(50)) / 50, 2
    ),
    "times",
)
~~~
% A choir of a thousand singers. Somebody always has a cold. The concert must go on anyway.
! Saving too seldom costs days, too often costs hours. The rule of thumb: root of 2 · saving time · time between breakdowns.
? What else goes wrong? || Silent errors: a card calculates wrongly without saying so. Slow cards that make 999 others wait. And jumps in the loss at three in the morning. Large teams therefore have people watching, and tests for every card before the start.
@ 1,000 cards, each breaks every 40,000 hours. How often does something break? | Every 40 hours | Every 5 years | Never | Every minute || 40,000 / 1,000.
@ Why does one slow card harm all? | Everyone waits for the exchange | It takes power | It is older | It does not || In step.
@ Four times as many breakdowns: save how often? | Twice as often | Four times as often | The same | Less often || The root.

=== p-llmgateway | One door to all models: the gateway | 6 | llm gateway, routing, fallback, caching, budget, observability
> All your programs ask one door. Behind it you choose the model, count money, store answers, and have a plan B.
& flow: app > door: rights, budget, cache, choice > model A, or B if A is down > log
~~~
class Gate:
    price = {"small": 0.3, "large": 5.0}

    def __init__(s, budget):
        s.left, s.cache, s.log, s.down = budget, {}, [], set()

    def ask(s, team, text, hard=False):
        k = text.strip().lower()
        if k in s.cache:
            s.log.append((team, "cache", 0))
            return "stored: " + s.cache[k]
        for m in (["large", "small"] if hard else ["small", "large"]):
            if m in s.down:
                continue
            cost = (
                len(text) / 4 * s.price[m] / 1e6 * 1000
            )  # for a thousand questions of this kind
            if s.left.get(team, 0) < cost:
                return "budget used up"
            s.left[team] -= cost
            s.log.append((team, m, round(cost, 4)))
            s.cache[k] = f"answer from {m}"
            return s.cache[k]
        return "all models down: honest message"

g = Gate({"shop": 0.1, "test": 0.0005})
print(g.ask("shop", "Where is my parcel?"))
print(g.ask("shop", "where is my parcel? "))
print(g.ask("shop", "Compare these two contracts ...", hard=True))
g.down.add("large")
print(g.ask("shop", "Another hard one ...", hard=True))
print(g.ask("test", "A long question " * 20))
print(g.log)
~~~
% The reception of a large house. Nobody has to know who sits in which room today.
! Another model is not the same with another name. It needs its own tested prompt. Changing without a test set is flying blind.
? What do you log? || Who, which model, how many tokens, how long, how much, was it from the store, and a sign for good or bad. The texts themselves only if you are allowed to, and only for a short time.
@ What does the program know about the model behind it? | Nothing, it only knows the door | Everything | Its price | Its password || So you can change it.
@ Model A is down. What does the door do? | Asks B with a tested prompt | Waits for ever | Switches off | Asks A 100 times || Fallback.
@ How do you prevent a bill that explodes? | Budget for each team, with a stop | By hoping | Longer texts | One key for all || Hard limit.

=== p-canarystat | When is the new version bad enough? Canary with numbers | 6 | canary analysis, sequential, rollback, statistics, progressive delivery
> Give 5% of the people the new version, compare errors, and decide by a rule, not by nerves.
& flow: 1% > fine? > 5% > fine? > 25% > fine? > 100% | not fine: back in one minute
~~~
import numpy as np

r = np.random.default_rng(0)

def rollout(p_old, p_new, rate=2000, steps=(0.01, 0.05, 0.25, 1.0), most=60, bad=1.5):
    minute = harmed = 0
    for share in steps:
        a = b = ea = eb = 0
        for m in range(most):
            minute += 1
            na, nb = int(rate * (1 - share)) + 200, max(1, int(rate * share))
            a += na
            b += nb
            ea += r.binomial(na, p_old)
            x = r.binomial(nb, p_new)
            eb += x
            harmed += max(0, x - nb * p_old)
            llr = (
                eb * np.log(bad) - (bad - 1) * p_old * b
            )  # evidence for "50% more errors"
            if llr > 4.6:
                return f"back after {minute} min at {share:.0%}", harmed
            if llr < -2.3:
                break
    return f"everywhere after {minute} min", harmed

for name, p in (
    ("just as good", 0.01),
    ("a bit worse (+20%)", 0.012),
    ("twice the errors", 0.02),
    ("broken", 0.3),
):
    R = [rollout(0.01, p) for _ in range(200)]
    print(
        f"{name:<20} stopped in {np.mean(['back' in x for x, _ in R]):4.0%}   harmed on average {np.mean([h for _, h in R]):7.0f}   e.g. {R[0][0]}"
    )
~~~
% Miners took a small bird along. When it stopped singing, everyone went out.
! Compare the new with the old at the same time, not with yesterday. Yesterday was Sunday.
? What does the canary not see? || Rare trouble, slow trouble (memory that fills up over three days), and things that only happen when everybody has it. So also wait, look at waiting time and at the business numbers, not only at errors.
@ Why begin with 1%? | Few people are harmed | It is quicker | By law | It is prettier || If it is broken.
@ With whom do you compare? | The old version at the same time | Last week | The test computer | Nobody || Same conditions.
@ A tiny worsening of 20%: does it show quickly? | No, it needs much more data | Yes, at once | Never | Only at night || Small effect, long time.

=== p-chaos | Breaking things on purpose | 6 | chaos engineering, game day, resilience, blast radius, failover
> Switch something off while everyone is awake. Better on Tuesday at 11 than on Sunday at 3.
& cycle: "If X fails, users should notice nothing" > switch X off, small > look > repair > again
~~~
import random

random.seed(0)

def page(up, fallback):
    out = []
    for s, need in (
        ("login", True),
        ("products", True),
        ("recommend", False),
        ("reviews", False),
    ):
        if s in up:
            out.append(s)
        elif need:
            return "page broken"
        elif not fallback:
            return "page broken (because of a side matter)"
        else:
            out.append(f"{s}: plan B")
    return ", ".join(out)

all_ = {"login", "products", "recommend", "reviews"}
for f in (False, True):
    print(
        "with plan B" if f else "without    ",
        {x: page(all_ - {x}, f) for x in ("recommend", "login")},
    )
p = {"login": 0.999, "products": 0.999, "recommend": 0.98, "reviews": 0.97}
f = (
    lambda plan: sum(
        page({s for s in p if random.random() < p[s]}, plan)[:4] != "page"
        for _ in range(100_000)
    )
    / 100_000
)
print("works without plan B:", f"{f(False):.2%}", "  with plan B:", f"{f(True):.2%}")
print(
    "backup from last night: restored and counted?",
    "nobody has ever tried" if random.random() < 0.9 else "yes",
)
~~~
% The fire brigade practises, although it is not burning. That is exactly why.
! Not on the first day in real operation. First in the test world, then small, with a button to stop, and only when everyone knows about it.
? What should you try first? || The most boring one: put back the backup. A surprising number of companies find out in an emergency that it is empty. Then: one server off, one service slow (slow is nastier than dead), key expired.
@ What comes before switching off? | A sentence: what should happen? | A meeting for a week | Nothing | A new server || Hypothesis.
@ What is the "blast radius"? | How many are hit at most | A weapon | The speed | The cable || Keep it small.
@ Which test do you do first? | Restore a backup | Switch off everything | Cut a cable | Fire a colleague || The most important one.

=== p-multitenant | Many customers in one system | 6 | multi-tenancy, isolation, row level security, noisy neighbour, quotas
> All live in the same house, but nobody may look into another flat or take the hot water from everyone.
& grid: way ; safe ; dear | one table, column "customer" ; careful! ; cheap | an own schema ; better ; middle | an own database ; very ; dear
~~~
import sys

rows = [("acme", "secret A"), ("bolt", "secret B"), ("acme", "secret C")]

class DB:  # nobody gets past the filter
    def __init__(s, tenant):
        s.t = tenant

    def all(s):
        return [r for r in rows if r[0] == s.t]

print("forgot the filter:", len(rows), "rows;  through the door:", DB("acme").all())
cache = {}
bad = lambda t, q: cache.setdefault(q, f"{q} for {t}")
good = lambda t, q: cache.setdefault((t, q), f"{q} for {t}")
bad("acme", "revenue")
print(
    "cache without customer in the key: bolt sees ->",
    bad("bolt", "revenue"),
    " | with:",
    good("bolt", "revenue"),
)
jobs = [("acme", 9)] * 6 + [("bolt", 1), ("cora", 1)]
t = 0
done = {}
for c, s in jobs:
    t += s
    done[c] = done.get(c, t)
q = {}
[q.setdefault(c, []).append(s) for c, s in jobs]
t2, fair = 0, {}
while any(q.values()):
    for c in q:
        if q[c]:
            t2 += q[c].pop(0)
            fair.setdefault(c, t2)
print("waiting time for the first answer: in order", done, "  taking turns", fair)
~~~
% An apartment house: own keys, one shared boiler, and house rules.
! The most frequent accident: a new query without the filter for the customer. So do not leave it to each programmer: let the database itself enforce it.
? Where do people forget the customer? || In the cache, in logs, in file names, in the search index, in the background job, in the export, and in the memory of an assistant. Test: two customers, and try to reach everything of the other one with the first one's key.
@ The safest place for the filter? | In the database itself | In each query by hand | In the browser | In the manual || Nobody can forget it.
@ What is a noisy neighbour? | One who uses up everything for all | A loud server | A hacker | A slow disk || Limits for each one.
@ What belongs into each cache key? | The customer | The date only | The colour | Nothing || Otherwise answers get mixed.

=== p-supply | Where does this file come from? Supply chain | 6 | supply chain security, pickle, safetensors, sbom, signed artifacts, dependency
> A model from the web, a package with one letter more: foreign code that you start yourself.
& flow: who made it? > has it been changed on the way? > may it run code? > only then use it
~~~
import pickle, pickletools, hashlib, difflib

class Evil:
    def __reduce__(self):
        return (print, ("*** I could have deleted your files ***",))

blob = pickle.dumps({"weights": [1, 2], "x": Evil()})
print("loading a 'model':")
pickle.loads(blob)
ops = [(o.name, a) for o, a, _ in pickletools.genops(blob)]
print(
    "looked at without loading, wants to call:",
    [
        a
        for n, a in ops
        if n in ("SHORT_BINUNICODE",)
        and a in ("print", "system", "eval", "exec", "builtins")
    ],
)
good = b"model v3"
lock = hashlib.sha256(good).hexdigest()
print(
    "fingerprint fits:",
    hashlib.sha256(b"model v3").hexdigest() == lock,
    "  after a small change:",
    hashlib.sha256(b"model v3 ").hexdigest() == lock,
)
known = ["numpy", "pandas", "requests", "scikit-learn", "torch"]
for p in ("reqeusts", "pandas", "scikitlearn", "fastjsonx"):
    m = difflib.get_close_matches(p, known, 1, 0.8)
    print(
        f"{p:<12}",
        (
            "ok"
            if p in known
            else (
                f"careful, did you mean {m[0]}?"
                if m
                else "unknown: who makes it, since when, how many use it?"
            )
        ),
    )
~~~
% Mushrooms from a stranger. They look like the right ones.
! Assistants sometimes invent package names. Attackers register exactly these names. So look before "pip install", also when a machine tells you.
? What is a reasonable level for a small project? || Fix versions with fingerprints (a lock file), safetensors instead of pickle, let GitHub warn you of known holes, as few packages as possible, and no unknown code on the computer with your keys.
@ Why is a pickle file dangerous? | Loading can run any code | It is too large | It is old | It has no name || Like starting a program.
@ What does a lock file with hashes do? | Exactly these files, no others | Closes the computer | Makes it faster | Deletes packages || Changed on the way: refused.
@ "pip install reqeusts": what is wrong? | A name with a swapped letter, perhaps a trap | Nothing | It is slow | It needs a key || Typosquatting.

=== p-edge | Models without internet: on the device | 6 | edge deployment, on-device, onnx, quantization, latency, battery
> On the phone or machine itself: quick, private, works in the forest. In return: small, thrifty, hard to update.
& vs: In the cloud: large model; 200 ms; needs a network | On the device: small model; 15 ms; stays private
~~~
import numpy as np

r = np.random.default_rng(0)
W = r.normal(0, 0.1, (256, 128))
q = lambda W, bits: (
    lambda s: np.round(W / s).clip(-(2 ** (bits - 1)), 2 ** (bits - 1) - 1) * s
)(np.abs(W).max() / (2 ** (bits - 1) - 1))
X = r.normal(size=(500, 256))
y = (X @ W).argmax(1)
for b in (8, 4, 2):
    print(
        f"{b} bits: same answer in {((X @ q(W, b)).argmax(1) == y).mean():.0%}   size {b / 32:.0%}"
    )

def fits(params_m, bits, gops, ram_mb=300, budget_ms=30, gops_s=40, mj_per_gop=60):
    mb = params_m * bits / 8
    ms = gops / gops_s * 1000
    return f"{mb:6.1f} MB, {ms:5.0f} ms, {'fits' if mb < ram_mb and ms < budget_ms else 'too much'}, {30 * gops * mj_per_gop / 1000 * 3600 / 50_000:.0%} of the battery per hour at 30 pictures/s"

print("large network:", fits(86, 32, 17))
print("small network:", fits(3, 8, 0.3))
print(
    "small, only 5 pictures/s and only when something moves: about a twentieth of that"
)
~~~
% A pocket torch instead of the floodlight at the stadium. It is always with you.
! On your laptop 15 ms is not 15 ms on a cheap phone, and after ten minutes it gets hot and slow. Measure on the worst device you want to support.
? How do you update a million devices? || Slowly and with a way back: 1%, 10%, all. The model as a file separate from the app, signed. And devices can stay offline for months, so old versions live on. Your server must understand them.
@ What speaks for the device? | No network needed, private, quick | Larger models | Easier updates | More memory || For cameras, hearing aids, cars.
@ 8 bits instead of 32: size? | a quarter | half | the same | an eighth || 8 / 32.
@ Where do you measure the speed? | On the weakest real device | On your laptop | On the server | In the head || After it got warm.

=== p-designrec | Design talk: a recommender for millions | 6 | system design, recommender, candidate generation, ranking, two-stage
> Ten million films, 100 ms. So in stages: 10 million to 500, to 50, to 10.
& flow: 10 million > quick search: 500 > exact model: 50 > rules, variety: 10 > screen > clicks > training
~~~
dau, visits, per = 20e6, 5, 1
qps = dau * visits / 86400
print(f"questions per second: {qps:,.0f}, at peak about {3 * qps:,.0f}")
stages = {
    "fetch features": 10,
    "vector search 10 million -> 500": 15,
    "exact model for 500": 40,
    "rules and variety": 5,
    "network": 20,
}
print("time:", sum(stages.values()), "ms of 100", stages)
print("exact model for all 10 million:", f"{10e6 / 500 * 40 / 1000:,.0f} s")
print(
    "vectors in memory:",
    10e6 * 128 * 4 / 1e9,
    "GB;  shown and clicked, per day:",
    f"{dau * visits * 50 * 200 / 1e12:.0f} TB",
)
import numpy as np

s = np.linspace(0.9, 0.5, 12)
kind = np.array([0, 0, 0, 0, 1, 0, 2, 1, 0, 2, 1, 2])
pick = []
while len(pick) < 5:
    i = max(
        (i for i in range(12) if i not in pick),
        key=lambda i: s[i] - 0.25 * sum(kind[j] == kind[i] for j in pick),
    )
    pick.append(i)
print("only by score:", kind[:5].tolist(), "  with variety:", kind[pick].tolist())
~~~
% Finding a present in a giant department store. First the right floor, then the right shelf, then three things in your hand.
! Do not begin with the model. Begin with: who is it for, what counts as success, how many, how quick, what do we show somebody new?
? What do good answers contain? || Numbers (users, questions per second, memory), two stages, features that are the same in training and use, a simple first version, how you measure offline and online, and what happens when something fails. And one thing you deliberately leave out.
@ Why two stages? | The exact model is too slow for all | For beauty | To save labels | It is not needed || Cheap first, dear second.
@ What does the first stage have to do? | Lose nothing good, quickly | Sort perfectly | Explain | Draw || Recall.
@ Someone new comes. What do you show? | What is popular, with variety | Nothing | An error | Random letters || Cold start.

=== p-designfraud | Design talk: spotting fraud while paying | 6 | system design, fraud detection, real-time features, imbalanced, feedback delay
> 100 milliseconds, one fraud in a thousand, the truth comes after 60 days, and the enemy learns too.
& flow: payment > quick rules > live numbers: "7th today" > model > ok, ask for a code, or stop
~~~
import numpy as np
from collections import deque, defaultdict

seen = defaultdict(deque)

def velocity(card, t, eur, window=3600):
    q = seen[card]
    q.append((t, eur))
    [q.popleft() for _ in range(len(q)) if q[0][0] < t - window]
    return {"in the last hour": len(q), "sum": sum(e for _, e in q)}

for t, e in ((0, 20), (100, 25), (160, 400), (5000, 15)):
    print(t, velocity("c1", t, e))
r = np.random.default_rng(0)
n = 200_000
fraud = r.random(n) < 0.001
eur = r.lognormal(3.5, 1, n) * np.where(fraud, 4, 1)
s = r.normal(fraud * 2.8, 1)
p = 1 / (1 + 999 * np.exp(3.92 - 2.8 * s))

def cost(stop, ask):
    a = p * eur
    st, q = a > stop, (a > ask) & (a <= stop)
    return (
        eur[fraud & ~st & ~q].sum()
        + 0.1 * eur[fraud & q].sum()
        + 8 * (st & ~fraud).sum()
        + 0.5 * (q & ~fraud).sum()
    )

print(
    "cost per 200,000 payments:  do nothing",
    round(cost(1e9, 1e9)),
    "  only stop",
    round(min(cost(x, x) for x in (2, 5, 10, 20, 40))),
    "  stop or ask for a code",
    round(
        min(cost(x, y) for x in (10, 20, 40, 80) for y in (0.2, 0.5, 1, 2, 5) if y < x)
    ),
)
~~~
% A doorman who may look at each guest for a tenth of a second. If in doubt, he asks for the ID instead of sending people away.
! Whom you stopped you never learn about: was it really a thief? Let a tiny share through on purpose (small amounts), or your training data only shows your own prejudices.
? What if the model is down? || Simple rules as plan B: small amounts through, large ones with a code. Decide that beforehand with the people from the business. "Everything through" and "nothing through" are both dear.
@ Which feature is typically worked out live? | Payments in the last hour | Date of birth | Country of the bank | Name || Changes each second.
@ In doubt, the best thing is | a second check, such as a code | stop | let through | switch off || Third way.
@ Labels come after 60 days. What follows from that? | Train on older data, watch signs until then | No training | Guess labels | Take only today || Feedback delay.

=== p-designsearch | Design talk: an assistant over a million documents | 6 | system design, rag at scale, access control, ingestion, evaluation
> Not the model is difficult, but: getting documents in, rights, keeping fresh, measuring, costs.
& stack: documents in: read, cut, rights, vectors | search: words + meaning + rights | sort again, the best 5 | model with sources | check, thumbs, cost
~~~
docs, pages, tok = 1_000_000, 8, 500
chunks = docs * pages * tok / 400
print(
    f"pieces: {chunks / 1e6:.0f} million, vectors {chunks * 1024 / 1e9:.0f} GB as bytes, embedding once: about {docs * pages * tok / 1e6 * .02:,.0f} dollars"
)
q = 50_000
print(
    f"per day: {q:,} questions, model about {q * (3500 * .5 + 300 * 2) / 1e6:,.0f} dollars, reranker {q * 100 / 86400:.0f} pairs per second"
)
print(
    "time:",
    {"rewrite": 300, "search": 60, "sort again": 150, "first word": 500},
    "-> first word after about 1 s",
)
acl = {"d1": {"all"}, "d2": {"hr"}, "d3": {"sales", "hr"}}
user = {"all", "sales"}
hits = ["d2", "d3", "d1"]
print(
    "may see:",
    [d for d in hits if acl[d] & user],
    "  (checked in the search, not by the model)",
)
import hashlib

store = {"d1": "a1", "d2": "b2", "old": "zz"}
now = {"d1": "a1", "d2": "b3", "d4": "c9"}
print(
    "nightly: new",
    sorted(set(now) - set(store)),
    " changed",
    [d for d in now if d in store and now[d] != store[d]],
    " deleted",
    sorted(set(store) - set(now)),
)
~~~
% A new librarian for a building in which books come and go every day, and some rooms are locked.
! "The model will not tell secrets, we have forbidden it." It will. What the person may not see must never get into the prompt.
? What does a good first version look like? || One department, 5,000 documents, 100 real questions with answers, simple search with a reranker, sources under each answer, a thumb up and down. Four weeks. Only then a million.
@ Where are the rights checked? | In the search | In the prompt | After the answer | By the user || Before the model sees anything.
@ A document was deleted. What must happen? | Its pieces leave the index, too | Nothing | The model forgets by itself | Restart || And soon.
@ What do you build before the large version? | 100 test questions with answers | A logo | An own model | Ten agents || Otherwise you do not know if it gets better.

=== rx-boring | Choose boring tools | 3 | technology choice, simplicity, maintenance
> A tool that is ten years old has known faults and a thousand answers on the web. New ones have unknown faults and three.
& vs: New ; exciting, few answers | Boring ; known, many answers
A database such as PostgreSQL is about thirty years old. Whatever goes wrong with it has gone wrong for somebody before, and the answer is on the web. A tool from last month has a beautiful page and three answers. If you use five new ones and something breaks at night, you do not even know where to look. So allow yourself one new thing per project, the one that solves your main problem. For everything else take what your team already knows.
% The old ferry captain and the new speedboat.
! Five new tools in one project. At night you do not know which one broke.
? When is new right? || When it solves your main problem, and only one at a time.
@ How many new tools per project? | At most one | Five | As many as possible | None, ever || Then you know who it was.
@ You want to try two new tools. What is the calm way? | One now, the other in the next project | Both at once | None ever | Five, to compare || Then you know which one caused a problem.
=== rx-walkskel | First a thin thread from end to end | 3 | walking skeleton, end to end, iteration
> On day one connect everything: input, a silly model, output, on a real server. Then replace part by part.
& flow: input > "always 42" > output on a server > then a real model
Day one: a file comes in, a "model" always says 42, and the answer appears on a real server at a real address. It is useless and very valuable. You now know that the login works, that the file is called differently than promised, and that the firewall blocks port 8000. Such surprises cost an hour now and a week shortly before the end. Then you replace the parts one by one, and the whole thing works every evening. Somebody can look at it from the first week on.
% A rope across the river before the bridge.
! Three months of model, then two weeks for "putting it live". It takes three months again.
? What does it show? || All the surprises: rights, formats, firewalls. Early, when they are cheap.
@ What does the first version contain? | All parts, each very simple | The perfect model | Only a drawing | Only the database || The thread first.
@ What is the best first "model"? | One that always gives the same answer | The largest network | One that needs a month | None || It takes a minute, and the thread runs from end to end.
=== rx-12factor | The same program, other surroundings | 3 | environment variables, config, twelve-factor
> Code is the same everywhere. What differs, addresses and passwords, comes from outside.
& flow: same code > laptop: test database ; same code > server: real database
~~~
import os
os.environ.setdefault("DB_URL", "sqlite:///test.db")
print("connecting to", os.environ["DB_URL"])
~~~
The program asks its surroundings: "What is DB_URL?" On your laptop it is a small test file, on the server the real database. The code is the same in both places, so what you have tested is what runs. Three things typically differ: addresses, passwords and how much is logged. Keep them in the environment or in a file «.env» that is not saved to git, and add a «.env.example» with empty values, so that others know what is needed. If a value is missing, stop at the start with a clear message.
% One play, different stages.
! if computer == "Anna": in the code.
? Where do passwords live? || In a secret store or the environment, never in the repository.
@ Where does the database address belong? | Outside the code | In line 3 | In a comment | In the README || It changes per place.
@ What belongs in .env.example? | The names without the real values | The real passwords | The whole code | Nothing || It shows what is needed without giving anything away.
=== rx-healthcheck | Are you well? Health checks | 3 | liveness, readiness, health endpoint
> Two questions: do you live, and are you ready to work? A program that still loads its model lives, but is not ready.
& vs: Alive? ; no: restart | Ready? ; no: send nobody yet
~~~
state = {"model": None}

def live():
    return 200

def ready():
    return 200 if state["model"] else 503

print(live(), ready())
state["model"] = "loaded"
print(live(), ready())
~~~
A manager program such as Kubernetes asks every few seconds. "Alive?" answered with no means: restart it. "Ready?" answered with no means: do not send visitors yet. While the model loads, the answers are yes and no, so it is left in peace and gets no work. If you have only one check, a program that loads for 40 seconds may be restarted again and again and never gets ready. The alive check must look only at the program itself and not at the database.
% The light in the shop is on, but the door is still locked.
! A check that also asks the database. If the database coughs, all programs are restarted.
? How often? || Every few seconds, and it must be very cheap.
@ The model is loading. What does "ready" say? | No | Yes | Nothing | Maybe || No customers yet.
@ The database is slow, and the alive check asks it. What can happen? | All programs are restarted, which makes it worse | Nothing | The database gets quicker | The visitors are counted twice || The programs were healthy, only the database was slow.
=== rx-timeouts | Never wait for ever | 3 | timeout, retry, backoff, jitter
> Every call to others needs a limit. Then try again, each time after a longer pause, with a little chance in it.
& flow: call > 2 s nothing > pause 1 s > again > pause 2 s > again > give up
~~~
import random
random.seed(0)
print([round(min(30, 2 ** i) * random.uniform(.5, 1), 1) for i in range(6)])
~~~
You call a service, and it does not answer. Without a limit your program waits, more and more requests wait behind it, and soon everything stands still. So: two seconds, then stop. Wait 1 second, try again, then 2, 4, 8. The random part spreads the crowd. In the code the waits are 0.9, 1.8, 2.8, 5.0 and so on. Give up after a few tries and tell the user. Only repeat what may go well the next time: a timeout or error 503. And only repeat orders that do no harm when they arrive twice.
% Ringing at a door: three times, then a note.
! All programs trying again at the same second. Then the sick server never gets up.
? Which errors do I not repeat? || "Wrong password" and "not found" do not get better by asking again.
@ Why a little chance in the pauses? | So that not all come at once | For fun | To be quicker | For the log || The crowd spreads out.
@ Which error do you not repeat? | "Wrong password" (401) | Timeout | Too busy (503) | Too many requests (429) || Asking again does not make the password right.
=== rx-idemkey | Paying once, although you clicked twice | 3 | idempotency key, duplicate requests
> The client sends a number with the order. If the same number comes again, the server gives the old answer.
& flow: order no. 77 > paid > line breaks > order no. 77 again > "already done"
~~~
done = {}
def pay(key, amount):
    if key not in done: done[key] = f"paid {amount}"
    return done[key]
print(pay("77", 20), "|", pay("77", 20), "| payments:", len(done))
~~~
You click "pay", the train enters a tunnel, and you do not know whether it worked. So you click again. Without protection you pay twice. With it, the browser made up the number 77 at the first click and sends it both times. The server looks: 77 is known, so it gives the old answer and takes no money. Save number and payment in the same step. If two equal orders arrive at the same moment, the database must refuse the second, for example with a UNIQUE rule on the number.
% A cloakroom ticket: the same ticket, the same coat.
! A new number for each try. Then it is no protection.
? How long do I keep the numbers? || As long as somebody may repeat, for example a day.
@ The same number arrives twice. What happens? | Nothing new, the old answer comes | Two payments | An error | The first is deleted || Once is once.
@ When is the number made? | Once, before the first try | New at each try | By the server at the end | Never || Only the same number shows that it is the same order.
=== rx-featureflag | Switch it on without a new version | 3 | feature flags, gradual rollout
> The new part is already live, but behind a switch. Open it for 5 percent, then 50, then all, or close it in a second.
& flow: 0 percent > 5 > 50 > 100 > remove the switch
~~~
import zlib
on = lambda user, share: zlib.crc32(f"new-search:{user}".encode()) % 100 < share
print(sum(on(u, 5) for u in range(10_000)), "of 10,000;", on(42, 5) == on(42, 5))
~~~
The hash turns a user and the name of the switch into a number from 0 to 99. If it is below 5, he sees the new search. In the test 517 of 10,000 people do, about 5 percent. The same person always gets the same number, so the page does not jump back and forth. The name of the switch is part of the text, otherwise the same 5 percent would be the test persons every time. If errors rise, you set the share to 0 and need no new version. Write a date on each switch on which it will be removed.
% A dimmer instead of a light switch.
! Old switches that nobody removes. After two years nobody dares to touch them.
? Why the hash? || So that the same person always sees the same.
@ What is the fastest repair of a bad new part? | Close the switch | Write a new version | Wait | Apologise || One second.
@ Why is the name of the switch part of the hash? | So that each switch gets other people | It looks better | It is quicker | To count users || Otherwise the same people would always be the first.
=== rx-bluegreen | Two houses, one sign: blue and green | 3 | blue-green deployment, rollback
> The new version runs beside the old one. When it is well, you turn the sign. If something is wrong, you turn it back.
& vs: Blue ; old, serves all | Green ; new, tested, waiting
Blue serves all customers. You start green beside it with the new version and try it out in peace, with real data but without customers. Then you turn the sign, and all new visitors go to green. Blue stays on for an hour. If something is wrong, you turn the sign back, and that takes seconds. The hard part is the database, because both houses share it. So first add new columns, and remove the old ones only when nobody goes back any more. A canary release is the careful version: first 5 percent go to green.
% Moving house while the old flat is still rented.
! Changing the database so that the old version can no longer read it. Then there is no way back.
? What does it cost? || Double the computers for an hour.
@ How do you go back? | Turn the sign to blue | Install the old version | Restore a backup | Not at all || It is still running.
@ The new version renames a column. Why is this dangerous here? | The old version can no longer read the table | It is slow | Names are secret | Green is empty || Then there is no way back to blue.
=== rx-dbmigrate | Changing a column without a pause | 3 | expand and contract, schema migration
> Never rename. Add the new column, write both, fill the old rows, read the new one, then drop the old.
& flow: add > write both > fill > read new > drop old
The column "name" should become "first" and "last". If you rename it at 3 o'clock, all programs that still ask for "name" break at 3 o'clock. So: add the two new columns, empty. Let the program write both, old and new. Fill the old rows in small portions, 5,000 at a time, so that nothing is locked for long. When all are filled, compare, and then read the new ones. After some calm weeks drop the old. At each step you can still go back, except after the last one.
% Rebuilding a bridge lane by lane.
! ALTER TABLE on 200 million rows at noon. Everything stands still.
? Why so many steps? || Because for some minutes the old and the new program run at the same time.
@ What is the first step? | Add the new column | Delete the old one | Rename | Stop the service || Nobody is disturbed.
@ Why are the old rows filled in small portions? | So that the table is never locked for long | It is prettier | Large numbers are forbidden | To save memory on the laptop || Other programs can work in between.
=== rx-backuprestore | A backup nobody has tried is a hope | 3 | backup, restore test, RPO, RTO
> Two questions: how much may be lost, and how long may it take? And once a quarter: really bring it back.
& grid: question ; example | how much may be lost? ; 1 hour | how long down? ; 4 hours | last test? ; 3 weeks ago
You make a backup each night at 2. At 23 the disk dies, and 21 hours of work are gone. If the shop can bear only one hour, you need a backup each hour or a running copy. The second question is how long it takes to bring it back. 2 TB over a slow line can take a day. You only know when you have tried it. Often a file is missing, a password is unknown, or the backup has been empty for months. So once a quarter: restore it on an empty computer and count the rows.
% A fire drill.
! The backup lies on the same computer.
? What is the 3-2-1 rule? || Three copies, two kinds of storage, one in another place.
@ Which backup counts? | One that was restored successfully | The largest | The newest | The one in the cloud || Only then you know.
@ How do you find out whether a backup is good? | Restore it and count the rows | Look at its size | Trust the green light | Make a second one || An empty or broken backup can look fine from outside.
=== rx-logsuseful | Logs that help at three in the morning | 3 | structured logging, context, levels
> Who, what, which number, how long, how did it end. As fields, not as a novel.
& vs: Bad ; "something went wrong" | Good ; order=771 step=pay ms=2300 error=timeout
~~~
import json, time
def log(**f): print(json.dumps({"t": "03:12:09", **f}))
log(level="error", order=771, step="pay", ms=2300, error="timeout")
~~~
At three in the morning somebody writes: "Order 771 was not paid." With the good line you search for order=771 and see at once: step pay, 2,300 ms, timeout. With "something went wrong" you read ten thousand lines. Write lines as JSON, so that tools can filter and count: how many timeouts since midnight? A request gets a number at the entrance, and every program that touches it writes this number. Then one search shows its whole journey.
% A black box in a plane.
! Passwords, names and card numbers in the log.
? How do I follow one request? || Give it a number at the door and write that number into each line.
@ What makes a log line useful? | Fields one can search | Emotions | Length | Capital letters || order=771 finds the whole story.
@ What lets you follow one request through five programs? | One number that each of them writes | Longer texts | Colours | A louder alarm || Search for this number and you see the whole way.
=== rx-redmethod | Three curves per service | 3 | RED method, rate, errors, duration
> How many requests, how many errors, how long do they take? With these three you see most illnesses.
& hub: Service > requests per second, share of errors, p95 of time
Rate, errors, duration: three curves tell you how a service feels to its users. Suppose the requests stay the same, but p95 climbs from 200 to 400 ms and errors rise from 0.1 to 1.2 percent. Then your service is not overrun. Probably something behind it is slow, such as the database. If the requests double at the same time, it is the load. Draw the three below each other with the same time axis. Mark releases with a line. Very often the trouble begins exactly there.
% Pulse, temperature, blood pressure.
! Forty curves on a wall. Nobody looks at any of them.
? And for machines? || How busy, how long is the queue, how many errors.
@ Requests stay the same, time doubles, errors rise. What is likely? | Something behind it is slow | Fewer customers | All is well | The clock || Look at the services it calls.
@ Requests double, and the time rises too. What is likely? | Too much load | A wrong password | An old browser | Nothing || More people share the same machines.
=== rx-errorbudget | How much may break? The error budget | 3 | SLO, error budget, reliability
> 99.9 percent a month means 43 minutes may be bad. While something is left, you may take risks.
& bars: 99 percent 432 | 99.9 percent 43 | 99.99 percent 4.3
~~~
for s in (0.99, 0.999, 0.9999):
    print(f"{s:.2%} -> {30 * 24 * 60 * (1 - s):.1f} minutes a month")
~~~
Perfect does not exist, and each further 9 costs about ten times as much. So agree with your customers: 99.9 percent, which leaves 43 minutes a month. This time is a budget. If only 5 minutes are used, you may launch bold things. If 40 are used, you only repair until the month is over. So the quarrel between "new features!" and "no risks!" is decided by a number. Count what users notice, for example "share of requests answered within a second", and not whether the machine is on.
% Pocket money for mistakes.
! Promising 99.99 percent because it sounds good. It costs ten times as much.
? What happens when it is used up? || No new features until it is calm again.
@ 30 of 43 minutes are used. What do you do? | Be careful with releases | Nothing, ever | Celebrate | Raise the goal || 13 are left.
@ 99.5 percent are promised. How many minutes per month may be bad? | 216 | 43 | 5 | 500 || 0.5 percent of 43,200 minutes.
=== rx-alertfew | An alarm must need a hand | 3 | alert fatigue, actionable alerts, runbook
> If nobody has to do anything, it is not an alarm but news. Each alarm needs a page: what to do.
& tree: signal > now, a person: alarm ; signal > tomorrow: ticket ; signal > nobody: chart
Ask two questions about each signal: must somebody do something, and must it be now? Twice yes is an alarm. "Yes, but tomorrow" is a ticket. "No" is a line in a chart. So "the shop cannot take payments" is an alarm, "the certificate runs out in 20 days" is a ticket, and "memory at 80 percent" is a chart. Go through the last month's alarms: each one where nobody did anything is deleted or changed. People who are woken for nothing will sleep through the real one.
% A baby phone that also reports passing cars.
! 100 alarms a day. On day three they are muted, and on day four it burns.
? What stands on the page? || What it means, how to check it, how to stop the harm, whom to call.
@ Memory is at 80 percent and has been for a year. Alarm? | No, a chart | Yes, at night | Yes, by phone | Yes, to all || Nobody needs to get up.
@ A certificate runs out in 20 days. What is it? | A ticket for this week | An alarm at night | A line in a chart | Nothing || Somebody must act, but not now.
=== rx-costalarm | The bill as an alarm | 3 | cloud cost, budgets, tagging
> Put a name on each machine and an alarm on the money: at half, at 80 percent, and when a day is twice as dear as usual.
& bars: Mon 40 | Tue 42 | Wed 41 | Thu 390
From Monday to Wednesday it was about 40 dollars a day, and on Thursday 390. Without an alarm you see it on the bill at the end of the month: ten days times 350 are 3,500 dollars. With one you see it on Friday morning. The label team=search tells you whom to ask. Set three alarms: at half of the monthly budget, at 80 percent, and when a day costs twice as much as usual. In the cloud, an alarm normally only sends a mail. It does not switch anything off.
% The water meter that runs although nobody is at home.
! Machines without a name. "Whose is it?" Nobody knows, so nobody dares.
? The usual thieves? || Forgotten machines, test copies, data that travels between regions, and talkative logs.
@ What does a label such as team=search help with? | Knowing who to ask | Speed | Safety | Colour || Each dollar has an owner.
@ Does a budget alarm in the cloud stop the machines by itself? | Usually no, it only tells you | Yes, always | Only at night | Only for students || Whoever wants a stop must build it.
=== rx-codereview | Reading the code of others kindly | 3 | code review, small pull requests
> Small changes, a sentence with the reason, and comments that ask: "What happens if the list is empty?"
& vs: Hurts ; "This is wrong." | Helps ; "What happens here with an empty list?"
"This is wrong" says nothing and hurts. "What happens here with an empty list?" shows the problem and leaves the other person the joy of finding it. Say also how important it is: "must", "would be nice" or "question". Commas and names are checked by a tool, so nobody has to argue about them. As the author, help the reader: one sentence what and why, and at most about 200 lines. If the change is larger, split it: first the renaming, then the new function.
% A second reader for an important letter.
! 1,200 lines in one go. After 200 nobody reads any more.
? What does the machine do? || Commas, names, simple mistakes. People look at sense.
@ How large is a good change? | Up to about 200 lines | 5,000 | One character only | A whole app || It can be read in a quarter of an hour.
@ Which comment helps most? | "What happens here if the file is empty?" | "Bad." | "I would never do this." | "???" || It names one case and invites an answer.
=== rx-techdebt | Borrowed time: technical debt | 3 | technical debt, refactoring, trade-offs
> A quick solution today costs interest later: each change takes longer. Sometimes that is right, if you know it.
& plot: months; days per feature | in debt: 1,2 6,5 12,9 | paid back: 1,3 6,3 12,3
You copy a function instead of joining both, because the talk is tomorrow. That is a loan. The interest: from now on every change must be made twice. In the picture a feature takes 2 days at the start and 9 after a year, while the tidy team needs 3 all the time. A loan can be right, if you know it and pay it back. Write a line: "copied from a.py, join after the talk". Repair in the places where you work anyway. Old code that nobody touches costs no interest.
% A dishwasher that nobody empties.
! Never paying back, or tidying up for half a year without any use for users.
? How do I decide? || Repair where you work anyway. Leave alone what nobody touches.
@ When is a quick hack fine? | For a trial that will be thrown away | For the payment system | Always | Never || It must really be thrown away.
@ Ugly code that has not been touched for two years. What do you do? | Leave it alone | Rewrite it at once | Delete it | Copy it || It costs nothing as long as nobody has to change it.
=== rx-testpyramid | Many small tests, few large ones | 3 | test pyramid, unit, integration, end to end
> Small tests are quick and say where it breaks. Large ones are slow and say that it breaks. You need many of the first.
& stack: Few: the whole app | Some: two parts together | Many: single functions
A small test checks one function in a millisecond. If it is red, you know the function. A large test clicks through the whole shop, takes a minute and is sometimes red only because the network was slow. If you have 200 small, 30 middle and 5 large ones, all run in a few minutes, and you do it before every change. For data work, a small test is: "this cleaning step makes 3.5 out of '3,5'". For a model: five fixed cases whose answer must never change by accident.
% Checking each screw, then each wheel, then a short drive.
! Only tests through the browser. They need forty minutes and fail by moods.
? What about models? || Small tests for the data steps, a few fixed cases for the model, one run from end to end.
@ Which test says exactly where it breaks? | A small one | The largest | None | The one by hand || It looks at one function.
@ A large test is red and then green without a change. What is it? | An unreliable test that must be repaired | A good test | A proof of a bug in Python | Normal || People soon ignore it, and then it is useless.
=== rx-goldenfile | Did the result change? Golden files | 3 | snapshot test, golden file, regression
> Save a good result once. Each run compares with it. A difference is either a mistake or your intention.
& flow: run > compare with the saved result > the same: green > different: look at it
~~~
import json

gold = {"rows": 3, "sum": 47.4}
now = {"rows": 3, "sum": 47.9}
print({k: (gold[k], now[k]) for k in gold if gold[k] != now[k]})
~~~
You have a script that turns raw data into a report. Run it once, check the result by hand, and save it as "gold". From now on every run is compared. Here the sum went from 47.4 to 47.9, and the test shows exactly that. Now you decide: was this my intention, or did I break something? If it was intended, save the new result and write why. Use a small, fixed input, sort the rows, and leave out things such as today's date, or the test is red every morning.
% A photo of the tidy room.
! Saving the new result without looking, "so that it is green".
? What about decimal numbers? || Compare with a small tolerance.
@ The test is red after your change. First? | Look at the difference | Save anew | Delete the test | Run it ten times || Was it intended?
@ The test is red every morning, although nobody changed anything. Why? | Today's date is in the result | The file is gold | The sum is right | It is Monday || Things that change by themselves do not belong in the comparison.
=== rx-datacontract | A handshake between teams: data contract | 3 | data contract, schema, ownership
> The team that sends says: these columns, this meaning, this time, and we tell you before we change something.
& grid: promise ; example | columns ; id, amount in cents | arrives ; by 6 o'clock | change ; two weeks' notice | asks to ; Mia
On Tuesday the shop team changes "amount" from dollars to cents. On Wednesday all reports show a hundred times the sales. With a contract, this sentence would have stood there: "amount, whole number, cents", and "changes two weeks before". A program at the sender checks each delivery: do the columns fit, is the amount between 1 and 1,000,000, did it arrive by 6? If not, it stops there, and the bad data never reach you. Begin with your three most important tables. More is not needed at first.
% A landlord does not simply move the kitchen.
! A contract that no program checks. It is then only a nice text.
? Where is it checked? || At the sender's, before the data leaves.
@ Who may change the column? | The owner, after giving notice | Anybody | The receiver | Nobody, ever || With two weeks' notice.
@ Why is the check at the sender's better than at yours? | Bad data never leave | It is cheaper | Senders like it | Yours is broken || And the people who can repair it notice first.
=== rx-backpressure | Too much at once: saying "slowly, please" | 3 | backpressure, queue length, load shedding
> If more comes in than goes out, the queue grows without end. Slow down the senders, or refuse politely.
& plot: minutes; queue | without a limit: 0,0 5,300 10,600 | with a limit: 0,0 5,100 10,100
~~~
def wait(inn, out, minutes):
    return max(0, (inn - out) * minutes)

print(
    "in 120, out 100 per minute, after an hour:",
    wait(120, 100, 60),
    " waiting time:",
    wait(120, 100, 60) / 100,
    "min",
)
~~~
120 come in per minute, 100 go out. After an hour 1,200 are waiting, and a new one waits 12 minutes. After a day it is nearly five hours. A larger queue changes nothing about it. There are three honest ways: slow down the sender, get more helpers, or refuse the unimportant at once with "too busy, try again in a minute" (code 429). A quick no is better than a yes that comes when nobody needs it any more. So give each queue a limit and an alarm at half of it.
% A bouncer at a full club.
! A larger queue as the solution. It only makes people wait longer for a no.
? Whom do I refuse? || The unimportant first: the report can wait, the payment cannot.
@ In 120, out 100. What happens to the queue? | It grows for ever | It empties | It stays | It turns round || 20 more each minute.
@ 200 wait, 50 come in and 60 go out per minute. When is the queue empty? | After 20 minutes | Never | After 4 minutes | After 200 minutes || It shrinks by 10 each minute.
=== rx-warmcache | The first visitor waits longest: caches | 3 | cache, TTL, invalidation, stampede
> Keep answers for a while. The hard questions are: how long, and who throws them away when they are old?
& flow: question > in the cache? > yes: 2 ms > no: calculate, 400 ms, keep for 5 minutes
~~~
hit = .9
print("average:", round(hit * 2 + (1 - hit) * 400, 1), "ms")
~~~
90 of 100 questions find their answer in the cache and need 2 ms. The others need 400. The average is 41.8 ms. With 99 percent hits it would be about 6. The hard part is age: a price that is five minutes old may be wrong. So choose the time by how much an old answer hurts. If you know when something changes, throw it out at that moment. And think about the key: if it is only "/account", Tom sees Ana's page. The person must be part of it.
% Coffee in a thermos: quick, and at some point it tastes old.
! When it expires, a thousand visitors calculate at the same time. Let one do it, the others wait.
? What must not be cached together? || Answers of different people. The key needs the person in it.
@ Hit rate 80 percent, 2 ms or 400. Average? | About 82 ms | 2 | 400 | 200 || 1.6 + 80.
@ The key is only "/account". What can happen? | One person sees the page of another | Nothing | It gets slower | The cache is empty || The first answer is given to everybody.
=== rx-readreplica | One writes, five read | 3 | read replica, replication lag
> Copies of the database share out the reading. They lag a little behind, so whoever has just written should read from the original.
& flow: write > original > copy 1, copy 2, copy 3 (0.2 s later) > reading
Most apps read ten times for each time they write. So the original does the writing, and five copies answer the reading. A copy gets the changes a moment later, here 0.2 seconds. Usually nobody notices. But if you save your new name and the page then reads from a copy, the old name is still there, and you type it again. So for a few seconds after writing, let this person read from the original. Reports belong on a copy too. Then a heavy query on Monday morning does not disturb the shop.
% A teacher at the board and pupils who copy.
! "I have saved it, and it is gone!" The page read from a slow copy.
? What does it not help with? || Too much writing. For that you must divide the data.
@ You have just changed your name. Where should the page read? | From the original | From any copy | From the cache | Nowhere || It surely has it.
@ A heavy report slows down the shop every Monday. What helps? | Let it read from a copy | Forbid Mondays | A shorter name | Write more || The original then stays free for the customers.
=== rx-queuesize | Why does everything stand still at 90 percent? | 3 | utilisation, queueing, Little's law
> Waiting does not grow evenly. At 50 percent load you wait one unit, at 90 nine, at 99 ninety-nine.
& plot: load; waiting | wait: 0,0 50,1 80,4 90,9 95,19
~~~
for u in (0.5, 0.8, 0.9, 0.95):
    print(f"{u:.0%} busy: wait {u / (1 - u):.0f} times the work")
~~~
One till, and customers come irregularly. If the cashier is busy half of the time, you wait about one service time. At 80 percent it is four, at 90 nine and at 95 nineteen. The reason is chance: if three come at once, there is no free time left to catch up. So a service that is "well used" at 95 percent is in fact close to standing still. Plan for 60 to 70 percent at the busiest hour. Two tills with one common queue are much better than two separate queues.
% A motorway: at 95 percent it stands.
! Planning machines for the average day.
? What is Little's law? || In the shop = arrivals per minute x minutes inside. 10 a minute, 5 minutes: 50 people.
@ How busy should a service be? | About 60 to 70 percent | 99 | 100 | 5 || There must be air for peaks.
@ Which is better with two tills? | One common queue | Two separate queues | One closed till | Longer breaks || Nobody waits behind a slow customer while the other till is free.
=== rx-cold-start | The model that has to wake up | 3 | cold start, scale to zero, model loading
> Nobody asks for ten minutes, and the machine goes to sleep. The next one waits 30 seconds for the model to load.
& bars: start the machine 8 | load packages 6 | load the model 15 | answer 0.2
No question for ten minutes, and the platform switches the machine off to save money. The next person waits 29 seconds: 8 for the machine, 6 for the packages, 15 for the model. The average over 100 questions is still only 0.5 seconds, and so nobody sees it in the numbers. Look at the slowest 1 percent. What helps: keep one machine awake, put the model on a quick disk close by, make it smaller, and load it before you say "ready". For your own demo page, a note is enough: "wakes up in 30 seconds".
% A baker who fires up the oven only when a customer comes.
! Letting it sleep to save 4 dollars and losing customers.
? What helps? || One always awake, smaller packages, the model close by on a quick disk, a call each few minutes.
@ What takes longest at the start? | Loading the model | The answer | The network name | The log || It is the largest file.
@ Why does the average hide the problem? | One slow case disappears among 99 quick ones | It is calculated wrongly | It is too large | Averages are secret || Look at the p99 as well.
=== rx-gpushare | One card for five small models | 3 | GPU sharing, MIG, batching, utilisation
> If each model uses 10 percent of the card, put several on one. Watch the memory: it is not shared by time.
& bars: model A 3 | model B 4 | model C 2 | free 15
Five models each use the card for a tenth of the time. Five cards would mostly sleep. But the weights must lie in memory all the time: 5 + 7 + 6 GB and 2 GB for the calculation are 20 of 24. For language models, each open conversation needs extra room, so leave some. If one model suddenly takes too much, all of them stop with "out of memory". Large cards can be cut into fixed parts (NVIDIA calls this MIG), so nobody can take the neighbour's share. Test with the longest input you allow, not with a short one.
% A shared flat: the kitchen in turns, but each needs a bed.
! Two large models on one card. One question too long, and both fall over.
? What ways are there? || Several in one program, dividing the card into fixed parts, or loading in turns.
@ What limits first? | Memory | Colour | Number of users | Name || Weights must lie there.
@ With which input do you test the memory? | With the longest one you allow | With the word hello | With none | With yesterday's || The rare long one is what makes it fall over.
=== rx-batchvslive | Tonight or right now? | 3 | batch, online inference, decision
> If the answer may be some hours old, calculate at night and look it up. That is simpler and cheaper.
& tree: How old may it be? > a day: at night, into a table ; How old may it be? > seconds: live
Ask how old the answer may be. For the letter on Friday, last night is fine. So one job calculates all customers at 2 in the morning and writes a table. If it fails, it runs again, and nobody notices. A live service must answer in 100 ms, day and night, and somebody must watch it. For fraud at the till you need it, because the answer is worth nothing a minute later. If only one new fact counts, such as the last click, calculate the rest at night and add this one live.
% Baking bread at night, coffee fresh.
! Building a live service for a weekly letter.
? A mixture? || Yes: heavy parts at night, the last click live on top.
@ Score of all customers for a letter on Friday. How? | At night, in one go | Live | By hand | Not at all || Nobody is waiting.
@ Recommendations may be a day old. What do you build? | A nightly job that fills a table | A live service | A phone line | Nothing || Looking up a table is simple, quick and cheap.
=== rx-lineage2 | Where does this number come from? | 3 | data lineage, impact analysis, provenance
> Draw arrows from source to report. Upwards you find the cause, downwards all who are affected.
& flow: till > raw > cleaned > sales per day > report, forecast, bonus
The number in the report looks wrong. Go upwards: report, sales per day, cleaned, raw, till. At each station compare the sum, and where it changes without a reason, there is the mistake. The other direction answers another question: the till delivered wrong data yesterday, so who is affected? Report, forecast, bonus. These people need a mail before they decide something. Tools read the arrows from the queries, so the drawing is always up to date. Even for your own project, three lines of text in the README help.
% The label on a yoghurt: which farm?
! A drawing by hand from last year. Let tools read it from the queries.
? Which question does it answer before a change? || "Whom do I break?"
@ The till sends wrong data. Which way do you follow the arrows? | Downwards to the reports | Upwards | Not at all | Sideways || To all who used it.
@ You want to remove a column. Which direction do you look at? | Downwards: who uses it? | Upwards: where does it come from? | Sideways | None || Everybody who reads it would break.
=== rx-backfillsafe | Calculating the past again without tears | 3 | backfill, idempotent, partition overwrite
> Overwrite whole days, never add. Try one day, compare, then all of them in small portions.
& flow: one day > compare old and new > a week > a year, in portions
You found a mistake in the calculation, and a year must be done again. First one day: old 1,204, new 1,198, and you can explain the difference. Then a week. Then 20 days each night, so 300 days need 15 nights, and the normal work goes on. Each day is deleted and written anew in one step. If the job breaks in the middle, you simply start it again. If you added rows instead, a second start would double everything. Tell the people whose old reports will change before they see it.
% Repainting a fence, board by board.
! Starting 365 days at once and stopping the normal work of the night.
? Whom do I tell? || Everybody whose numbers will change, before they notice.
@ Why overwrite whole days? | A repeat does no harm | It is prettier | It is quicker to type | It saves colours || No doubles.
@ The job broke after 7 of 20 days. What do you do? | Start it again, overwriting does no harm | Delete everything | Add the days by hand | Give up || Days that are written twice look the same.
=== rx-watermarkjob | How far did I get? The bookmark | 3 | watermark, incremental load, checkpoint
> Remember the last row you processed. Next time begin after it, with a small overlap for latecomers.
& cells: done done done *bookmark* new new | next time a little before the bookmark
~~~
rows = [(1, "09:00"), (2, "09:05"), (3, "09:10"), (4, "09:12")]
mark = "09:05"
print([r for r in rows if r[1] > mark], " new bookmark:", max(t for _, t in rows))
~~~
The job runs each hour and should only read what is new. It keeps the bookmark 09:05, takes the rows after it and writes the new bookmark 09:12. The order matters: first save the result, then move the bookmark. If it breaks in between, it does the same rows again next time, and that is harmless if a double run changes nothing. The other way round, rows would be lost for ever. A row from 09:03 that arrives at 09:15 would be missed, so begin ten minutes before the bookmark.
% A bookmark in a novel.
! Setting it before the work is done. If the job breaks, the rows are gone for ever.
? Why an overlap? || Some rows arrive late. Read them twice and make sure that twice does no harm.
@ When do you move the bookmark? | After saving the result | Before the start | In the middle | Never || Then nothing is lost.
@ What must be true so that the overlap does no harm? | Processing a row twice changes nothing | All rows are large | The clock is slow | Rows come sorted || For example by writing with a key instead of adding.
=== rx-schemaevolve | New fields, old readers | 3 | backward compatible, schema evolution, Avro
> Adding a field with a default is harmless. Removing, renaming or changing the kind breaks others.
& grid: change ; harmless? | new field with default ; yes | field away ; no | number becomes text ; no
A new field "currency" with the default "USD" disturbs nobody: old programs simply do not look at it. If "phone" becomes "phones", every old reader breaks. The calm way has three steps. First add "phones" and fill both. Then ask everybody to change, and look in the log who still reads the old one. When nobody does, remove "phone". This can take months. The same holds for messages that wait in a queue: the old ones are still there when the new program starts, so it must understand both.
% A form with one more line. Old forms are still valid.
! "Nobody uses this field." How do you know?
? How does one remove it nevertheless? || Announce, wait, watch who still reads it, then remove.
@ Which change is safe? | A new optional field | Renaming | Deleting | Another type || Old readers ignore it.
@ How do you turn "phone" into "phones" safely? | Add the new one, fill both, remove the old one later | Rename it at night | Delete it | Send a mail and hope || Old and new readers both work during the change.
=== rx-secretsrotate | Change the locks: rotating secrets | 3 | secret rotation, leaked keys, vault
> Keys should be short-lived. If one is on GitHub, do not only delete the line: switch the key off at once.
& flow: new key > both valid > programs change over > old one off
Robots read GitHub all the time and try keys within minutes. If yours was public for one minute, assume that somebody has it. So first switch the key off, then look in the logs whether it was used, then clean up. Deleting the line is not enough, because git keeps every old version. To change keys without a pause, both must be valid for a while: make a new one, let the programs change over, and switch off the old one. Best are keys that live for only an hour and are handed out by the platform.
% Changing the lock after losing the key.
! Deleting it in the newest version. It is still in the history, and robots have already read it.
? How do I prevent it? || A check before each commit, and keys that run out after an hour.
@ A key was public for a minute. What first? | Switch it off | Delete the line | Make the project private | Wait || Assume that it was read.
@ A key was in a public repository and the line is deleted. What is still true? | It is in the history and must be switched off | All is well | Nobody saw it | The key is new || Git keeps every version.
=== rx-leastdata | What you do not have cannot be stolen | 3 | data minimisation, retention, deletion
> Save only what you need, only as long as you need it. Write an end date on each table with people in it.
& grid: data ; needed for ; until | order ; tax ; 10 years | phone number ; delivery ; 30 days | location ; nothing ; do not save
Go through a form and ask about each field: who needs it, and when? If nobody can answer, take it out. The phone number is needed until the parcel has arrived, so it can go after 30 days. The order itself must stay for years because of tax law. Put the end date into the table and let a job delete on time. In a leak, only what is there can be stolen. In the EU this idea is law (data minimisation), and customers like short forms anyway.
% Travelling light.
! "We might need it one day."
? What about backups? || They need an end as well. Otherwise the deleted lives on for years.
@ The birthday is not needed for anything. What do you do? | Do not ask for it | Save it in case | Encrypt it and keep it | Print it || The safest data is none.
@ "We might need the birthday one day." What do you answer? | Then we ask for it on that day | Good idea | Save it twice | Hide it || Without a purpose it is only a risk.
=== rx-incidentcalm | Five roles in five minutes | 3 | incident command, roles, communication
> One leads and does not repair. One repairs. One writes down. One talks to customers. Everybody else is quiet.
& hub: Leads > repairs, writes the log, informs customers
The shop is down. If seven people change things at once, nobody knows afterwards what helped. So one person leads: she asks, decides and touches nothing. One repairs. One writes down times: "14:07 went back to version 12". One tells the customers what is known, every 30 minutes, even if it is only "we are still working on it". First stop the harm, for example by going back to the old version. The search for the cause comes later. If you are alone, do the same things one after the other.
% A ship in a storm has one captain.
! Seven people changing things at the same time. Afterwards nobody knows what helped.
? How often do I inform? || Every 30 minutes, also if there is nothing new.
@ What does the leader not do? | Repair | Decide | Ask | Distribute work || Hands off, head up.
@ What comes first? | Stopping the harm | Finding the guilty one | Writing the report | Buying new servers || The cause can be searched when customers are served again.
=== rx-postmortemq | Five times why, without a guilty one | 3 | blameless postmortem, five whys
> "Tom pressed the wrong button" is not the end. Why could one press it? Why was there no question? There is the repair.
& flow: shop down > wrong table deleted > test and real look alike > same name > no colour, no check
The shop was down for 40 minutes. Why? A table was deleted. Why? Tom thought he was in the test system. Why? Both look the same. Why? The names are equal, and there is no colour. Why does nothing stop you? There is no question before deleting. Now you have two repairs that help everybody: a red bar in the real system, and typing the name of the table before it is deleted. "Tom should be more careful" helps nobody, because next time it is Mei. Write the two actions down with a name and a date.
% A doctor asks for causes, not for fault.
! A list of 20 measures. Choose two and really do them.
? What must stand in it? || Times, effect in numbers, what went well, two actions with a name and a date.
@ What is a good last why? | Something one can change in the system | A name | Bad luck | The weather || So it helps everybody.
@ What is a weak action? | "Everybody should be more careful" | A red bar in the real system | A question before deleting | A backup test each month || People stay people. Only the system can be changed.
=== rx-hotpath | Which line costs the time? Reading a flame graph | 3 | profiling, flame graph, hot path
> Wide bars take time. Go down the widest one until it splits. There you begin.
& nest: main 100 > predict 82 > tokenise 60 | load 12
~~~
import cProfile, pstats, io

def slow():
    return sum(i * i for i in range(200_000))

def quick():
    return 1

p = cProfile.Profile()
p.enable()
slow()
quick()
p.disable()
s = io.StringIO()
pstats.Stats(p, stream=s).sort_stats("cumulative").print_stats(4)
print("slow" in s.getvalue())
~~~
Your script takes ten minutes. You have a feeling where the time goes, and the feeling is usually wrong. A profiler measures it. In the picture, predict takes 82 of 100, and inside it tokenise takes 60. So begin with tokenise. If a part of 60 percent becomes three times quicker, 20 are left, so the whole takes 60 instead of 100. If you make load (12) twice as quick, you win 6. In Python: «python -m cProfile -s cumulative script.py». For single lines there is line_profiler, for running programs py-spy.
% A traffic map: look for the red road.
! Improving what is easy to improve. 50 percent off a part of 2 percent is 1 percent.
? How much can I gain at most? || The share of the part. 60 percent: at most 2.5 times quicker.
@ A part takes 60 percent and becomes 3 times quicker. Total time? | 60 percent of before | 33 | 40 | 97 || 40 + 20.
@ A part takes 20 percent and becomes ten times quicker. How much of the time is left? | 82 percent | 20 percent | 10 percent | 50 percent || 80 plus 2.
=== rx-iaclite | A server from a text file | 3 | infrastructure as code, drift, plan
> Write down what you want. The tool compares with what is there and shows the difference before it does anything.
& flow: file > compare > plan: + 1 machine, - 0 > yes > done
You write "one server, two cores, in Texas" into a file. The tool compares it with what is there and shows a plan: "1 to add, 0 to change, 0 to destroy". Only after your yes does it act. The file lies in git, so you can see who changed what, and build the same thing again in ten minutes. Read the plan slowly, above all the word destroy. Renaming a database can mean "delete and make a new one", with all the data. If somebody clicks something by hand, the next plan wants to undo it.
% A building plan and a builder who asks before he tears down a wall.
! Clicking something in the web page "only quickly". Now plan and reality differ.
? What do I look for in the plan? || The word destroy.
@ What do you read before you say yes? | The plan | The logo | The price of coffee | Nothing || Especially what is deleted.
@ The plan says "1 to add, 1 to destroy" for your database. What do you do? | Stop and find out why | Say yes | Say yes quickly | Restart || The tool would delete it and make an empty one.
=== rx-dockersmall | From 4 GB to 400 MB | 3 | docker image size, multi-stage, layers
> Build in one box, run in another. Only what is needed for running goes along. Rarely changed things first.
& stack: your code: changes daily | packages: monthly | Python slim: yearly
~~~sh
FROM python:3.12-slim
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src ./src
CMD ["python", "-m", "src.serve"]
~~~
An image is built in layers, one per line. If a line and everything it copies are unchanged, Docker takes the old layer. The packages stand above the code, because they change once a month and the code every day. So most builds take seconds. If you copy everything first, each comma in the code installs all packages again. A file «.dockerignore» keeps out data, notebooks and .git. Never copy a password, even if you delete it in the next line: it stays in the layer below. Small images start more quickly and have fewer holes.
% Moving with a van instead of the whole house.
! COPY . . at the top. Each small change installs everything anew.
? What is often in there by mistake? || Test data, notebooks, .git, and once a password.
@ Why requirements before the code? | Then packages are only installed when they change | It looks better | Docker demands it | For the alphabet || The layer is reused.
@ You copy a password and delete it in the next line. Is it gone? | No, it is still in the lower layer | Yes | Only on Linux | After a day || Each layer is kept.
=== rx-cicdml | What the machine checks before you may | 3 | CI for ML, quality gates
> On each change: tests, a tiny training on 200 rows, and the fixed questions. Only green may go live.
& flow: change > tests 1 min > tiny training 3 min > quality at least as good? > live
You push a change, and a machine does three things. It runs the tests, one minute. It trains on 200 rows, three minutes, only to see that the whole way works. And it compares the new model with the present one on fixed questions: not worse by more than 0.5 points, and in no large group by more than 2. Only then is the button green. If this takes three hours, people start to go around it. So put the long tests into the night and only the quick ones in front of the button.
% Airport: ticket, bag, gate.
! A gate that needs three hours. People find ways around it.
? What is the quality gate? || "Not worse than the present model by more than 0.5 points, in no large group by more than 2."
@ What is a tiny training for? | To see that the way runs | For the best model | To save money at night | For marketing || Not for quality.
@ Why train on only 200 rows at each change? | To see quickly whether everything runs | For a good score | 200 is the maximum | To save labels || Quality is checked with the real model.
=== rx-modelregistry2 | Which model is live, and who said so? | 3 | model registry, versions, stage
> Each model has a number, a source, a test result, and a sign: trial, live, retired.
& grid: number ; data until ; score ; sign | 12 ; May ; 84 ; retired | 13 ; August ; 86 ; live | 14 ; November ; 85 ; trial
On Monday the numbers look odd, and somebody asks: which model is live? With the list you say: number 13, trained on data until August, score 86. Then you go back to 12 within a minute, because its file, its settings and its package versions are saved with it. Number 14 is newer but has 85, so it stays a trial. Somebody must be named who made 13 live, not to blame but to ask. MLflow has such a list. For one or two models a table in the README is enough.
% The list on the door of a doctor's practice: who is on duty today.
! A file model_new.pkl on somebody's desktop.
? What must one be able to do in a minute? || Go back to number 12.
@ Number 14 has 85, live has 86. What do you do? | Leave 13 live | Take 14, it is newer | Delete both | Average them || Newer is not better.
@ What must be saved with a model so that going back really works? | File, settings and package versions | Only the score | The date | A photo || With other package versions the same file may answer differently.
=== rx-abinfra | Who sees which version, and is that fair? | 3 | assignment, sample ratio mismatch, logging
> Assign by a hash of the person, write down who really saw it, and check that both groups are the size you wanted.
& flow: person > hash > A or B > shown? write it down > count: 50 to 50?
~~~
from scipy.stats import binomtest

print(
    "50,400 and 49,600:",
    round(binomtest(50400, 100_000).pvalue, 3),
    " 51,000 and 49,000:",
    f"{binomtest(51000, 100_000).pvalue:.0e}",
)
~~~
You wanted half and half. With 100,000 people, 50,400 to 49,600 can happen (a chance of about 1 in 80), and 51,000 to 49,000 practically cannot. Then something throws people out of one group, for example a page that loads slowly and is closed before it counts. Those who are missing are not random, so the result is wrong, however nice it looks. This is called sample ratio mismatch. Check it before you read any other number. And count only people who could really see the difference, or the effect is drowned.
% Dealing cards and counting them afterwards.
! A result although the groups are 51 to 49 with 100,000 people. Something throws people out. The test is broken.
? Typical causes? || One version loads more slowly, and people leave before they are counted.
@ 51,000 to 49,000. What do you do? | Look for the mistake first | Announce the winner | Round it | Continue || That is no chance.
@ The groups are 51,000 to 49,000 and the new version wins. What do you say? | First find out why people are missing | We have a winner | Take the larger group | Add 2,000 people || The missing people could have changed the result.
=== rx-privacylogs | The secret in the log | 3 | PII in logs, scrubbing, access
> Logs are read by many and live long. Remove names, mails and cards before writing, not afterwards.
& flow: event > remove personal parts > write > delete after 30 days
A log is copied, searched, sent to other tools and kept for months. Many people can read it. If you write "Ana Ruiz, card 4111..., wrong address" into it, you have spread a secret that you can no longer collect. So replace things before writing: customer=8812 instead of the name. Who 8812 is stands in one table with a lock. A filter in the logging code can remove mails and card numbers automatically, in case somebody forgets. And delete logs after 30 days, unless a law wants something else.
% Speaking loudly in a train.
! Writing the whole request into the log "for debugging".
? How do I find a customer then? || With an inner number. Who that is stands in another place with a lock.
@ What may stand in the log? | An inner customer number | The mail | The password | The card number || It alone says nothing.
@ Where should the filter work? | Before the line is written | A month later | In the report | On paper || What was never written cannot leak.
=== rx-costperpred | What does one answer cost? | 3 | unit economics, cost per prediction
> All costs of a month divided by the answers. And next to it: what does one answer bring?
& bars: machines 60 | model service 25 | people 15
~~~
cost = 2400 + 900 + 1700
n = 400_000
print("per answer", round(cost / n * 100, 2), "cents")
~~~
Machines 2,400, model service 900, people 1,700: 5,000 dollars a month for 400,000 answers. That is 1.25 cents each. If an answer brings 2 cents, you keep 0.75 each, 3,000 dollars a month. The people are a third of the costs and are forgotten most often. Look also at how the costs grow: twice as many answers cost more for the service, but the machines may be able to do it anyway. Then one answer becomes cheaper. If it brings less than it costs, a simple rule may do.
% Price per cup, not per machine.
! Forgetting the people who look after it.
? When do I stop? || If an answer costs 3 cents and brings 1. Then a rule is better.
@ 5,000 dollars, 1 million answers. Each? | 0.5 cents | 5 cents | 50 cents | 5 dollars || 5,000 / 1,000,000.
@ Costs 6,000 dollars for 300,000 answers. How much is one? | 2 cents | 5 cents | 0.5 cents | 20 cents || 6,000 divided by 300,000 is 0.02 dollars.
=== rx-handover | Going on holiday without a phone: handover | 3 | documentation, handover, bus factor
> One page: what it does, where it runs, how to start and stop it, what breaks often, who knows more.
& stack: Who knows more? | What breaks often? | Start and stop | Where does it run? | What is it for?
The test for a handover page is simple: a colleague follows it while you sit beside and say nothing. Wherever he stops, a line is missing. Most often it is a password, a folder or a step that you do without thinking. Five parts are enough: what is it for, where does it run, how do I start and stop it, what breaks often, who knows more. Write "if X happens, do Y" and not a history. If only one person can run it, holidays and illness become a risk for everybody.
% Notes for the person who waters the plants.
! Writing it on the last evening. Let the colleague do it once while you watch.
? What is the bus factor? || How many people may be missing until nobody knows it any more. One is too few.
@ How do you test the page? | Somebody else follows it | You read it again | Count the words | Print it || Where he stops, a line is missing.
@ Your colleague stops at line 4. What do you do? | Add what is missing to the page | Tell him aloud | Do it yourself | Take another colleague || Said aloud, it is lost for the next one.
=== rx-estimate | How long will it take? An honest answer | 3 | estimation, uncertainty, planning
> Say a range and what it depends on: "3 to 6 days. If we get the rights late, 10."
& bars: best case 3 | likely 5 | if something breaks 10
"Three days" is a wish. "3 to 6 days, and 10 if we get the rights late" is an answer somebody can plan with. Cut the work into pieces of at most a day and add them up. Forgotten pieces are the main reason for being late: testing, waiting for others, meetings. Then look at your last ten tasks: guess 2, truth 3; guess 5, truth 9. If your factor is 1.7, use it. When you notice that it will take longer, say so on the same day, not on the last one.
% A drive through the town: without a jam, normal, on Friday at five.
! Halving the number because the other one looks sad.
? How do I get better? || Write down guess and truth for ten tasks. Most people need a factor of 1.5 to 2.
@ Which answer helps most? | "4 to 8 days, depending on the rights" | "Soon" | "4.0 days" | "Impossible to say" || Range and reason.
@ You notice on day 2 of 5 that it will take 8. When do you say it? | Today | On day 5 | On day 8 | Never || Now the others can still change their plans.
=== rx-launchlist | Before you press the button | 3 | launch checklist, readiness
> Ten questions on paper: way back? alarm? limit for money? who is awake? what do we tell customers?
& grid: question ; yes? | way back tried ; yes | alarm rings ; yes | money limit ; no | somebody awake ; yes
Pilots with thousands of hours still read a list before each start, because under stress everybody forgets something. Yours can have ten lines. Have we tried the way back? Does an alarm ring, and has it been tested? Is there a limit for money? Who is awake tonight? What do we tell customers if it goes wrong? In the example one line says no: the money limit. It takes five minutes to set, so do it now. Launch on a Tuesday morning, when everybody is there.
% A pilot reads the list each time, also after 20 years.
! Launching on Friday afternoon.
? Who may say no? || Everybody, with a reason.
@ One point is "no": the money limit. What do you do? | Set it first, then launch | Launch anyway | Delete the point | Ask next week || Five minutes of work.
@ Which moment is best for a launch? | Tuesday morning | Friday at 5 p.m. | The day before a holiday | At night, alone || Then there are hours and people to repair something.
=== rx-sunset | Switching something off properly | 3 | deprecation, sunset, cleanup
> Find out who still uses it, say when it ends, remind twice, switch off for an hour as a trial, then for good.
& flow: who uses it? > date > remind > one hour off > off > delete later
The old report still runs each night. Does anybody read it? The log says: two people opened it last month. Ask these two. Then write to all: "It ends on 30 June. The new one is here." Remind them twice. A week before, switch it off for an hour. Somebody calls who had never answered: good, now you know her. On the day itself you only switch it off. Delete the data later, after a month or two. An old thing that nobody looks after is also an open door for attackers.
% Closing a shop: a sign in the window, not a locked door.
! Never switching off. Each old thing costs care, money and safety.
? Why the one hour? || Those who have not read the mails call now, and it can still be turned back on.
@ What do you do first? | Look who still uses it | Delete it | Write a poem | Nothing || Logs know it.
@ Why not delete everything on the last day? | Somebody may still need it, and you can turn it back on | It is forbidden | Deleting is slow | To save money || Switched off can be undone, deleted cannot.
=== rx-apiversion | Changing an address while others use it | 3 | API versioning, deprecation
> Add fields freely. For breaking changes open /v2 beside /v1, and tell people when /v1 ends.
& vs: /v1/price ; old, until June | /v2/price ; new
40 programs ask your address /v1/price and get {"price": 20}, meaning dollars. If you change it to cents without a word, all 40 show 2,000. Nothing crashes, and that makes it so bad. So either add a new field "price_cents" next to the old one, or open /v2. Write into the answer of /v1 when it ends, and look in the log who still calls it. Write to those people by name. Adding a field is allowed at any time, because readers ignore what they do not know.
% A new door is built before the old one is walled up.
! Changing the meaning of a field without a new name.
? How long do both live? || As long as you promised, often 6 to 12 months. Watch who still calls the old one.
@ A field changes from dollars to cents. What do you need? | A new version or a new field name | Nothing | A mail afterwards | A redesign || Old callers would calculate wrongly.
@ Which change is allowed without a new version? | Adding a new field | Renaming a field | Dollars to cents | Removing a field || Old programs do not look at it.
=== rx-pagination | A million rows, page by page | 3 | pagination, cursor, limit offset
> Give 100 rows and a sign where to go on. "After id 8,812" stays right when new rows come in, "page 89" does not.
& vs: Page number ; rows slip, and it gets slower | Cursor ; exact and always quick
~~~
rows = list(range(1, 11))

def page(after, n=4):
    r = [x for x in rows if x > after][:n]
    return r, r[-1] if len(r) == n else None

c = 0
while c is not None:
    r, c = page(c)
    print(r, "next after", c)
~~~
The answer has a million rows, so you hand out 100 at a time. "Page 89" means: count 8,800 rows, throw them away, take the next 100. That gets slower with each page. And if somebody adds a row at the top meanwhile, everything slips by one, and you see one row twice. "After id 8812" goes straight to the place through the index and never slips. In the example the pages end after 4, 8 and 10. If the sorting is not unique, for example by date, add the id as a second key.
% A bookmark instead of "somewhere on page 89".
! An address that returns everything if one forgets the limit.
? Why does a page number get slower? || The database counts and throws away all rows before it.
@ Somebody inserts a row while you read by page number. What can happen? | You see one row twice | Nothing | An error | The table is locked || All rows slip by one.
@ You sort by date, and many rows have the same date. What does the cursor need? | Date and id together | Only the date | The page number | Nothing || Otherwise rows with the same date are skipped or doubled.
=== rx-async-jobs | "We have started. Come back later" | 3 | async jobs, 202, polling, status
> For long work give back a number at once. The caller asks with it, or you call him when it is done.
& flow: order > "number 18, working" > ask: 40 percent > ask: done, here is the link
A report needs 8 minutes. If the browser waits, some machine in between cuts the line after 60 seconds, the user clicks again, and two reports are calculated. Better: the server answers at once with "202, job 18". The work goes into a queue, and a helper does it. The browser asks every few seconds: waiting, working 40 percent, done, here is the link. Do not forget the state "failed" with a reason, and a helper that died in the middle: if a job has been "working" for an hour, give it to another one.
% Dry cleaning: a ticket, not a chair to wait on.
! Keeping the line open for ten minutes. Every machine in between cuts it off after sixty seconds.
? What belongs into the state? || Waiting, working, done, failed and why. And what happens to the result later.
@ A report takes 8 minutes. What does the address return at once? | A job number | The report | Nothing | An error || The work goes on behind.
@ A job has said "working" for hours, although it needs 8 minutes. What happened? | The helper probably died | It is very careful | All is normal | It is done || So a time limit is needed, and then it is given to another helper.
=== px-frame | A design question: seven steps that always carry you | 4 | ml system design, interview framework, requirements
> Do not begin with the model. Begin with: who wants what, how often, how fast, and how would we notice that it helps?
& flow: goal > numbers > data > simple first version > better model > serving > watching
Take "recommend videos". Goal: people should come back tomorrow, not only click today. Numbers: 100 million users with 10 visits a day are about 12,000 requests a second, and the answer must be there in 200 ms. Data: what was watched, how long, and what was skipped. First version: the most popular videos per country. Only then comes a model, and then how it is served and how you notice that it gets worse. In a talk of 45 minutes, spend about five on the first two steps.
% An architect first asks how many people will live there.
! Saying “transformer” in the first minute. Then one designs a roof before there is a house.
? What do I ask first? || How many users, how many requests a second, how quickly must the answer come, what does a mistake cost?
@ “Design a system that recommends videos.” What is your first sentence? | A question about the goal and the size | The name of a model | The number of GPUs | A formula || Without the goal every answer is a guess.
@ What is a good first version for recommendations? | The most popular things per country | A transformer | Nothing | Random things for ever || It works on day one, and the model has something to beat.
=== px-size | Rough numbers in two minutes | 3 | back of the envelope, qps, storage estimate
> A day has about 100,000 seconds. With this one number you can work out almost everything roughly.
& flow: 50 million requests a day > divided by 100,000 > 500 a second > times 3 at peak > 1,500
~~~
per_day = 50e6
print("mean per second", round(per_day / 86400), " peak", round(per_day / 86400 * 3))
print("storage a year at 1 kB each:", round(per_day * 365 * 1e3 / 1e12, 1), "TB")
~~~
A day has 86,400 seconds, so roughly 100,000. 50 million requests a day are therefore about 500 a second. People do not come evenly, so take three times as much for the peak: 1,500. Storage: 50 million small records of 1 kB are 50 GB a day and about 18 TB a year. Now you know a lot: one computer is not enough for the peak, but the storage is no problem. Nobody needs the exact number. The question is only: one machine, ten or a thousand?
% Estimating in the supermarket whether the money is enough.
! False exactness. “578.7 requests” helps nobody. “About 600, 2,000 at peak” helps.
? Which numbers should I know? || 100,000 seconds a day, 1 kB for a small record, 1 MB for a photo, 0.1 second is felt as “at once”.
@ 8.6 million requests a day are about how many a second? | 100 | 1,000 | 10 | 86 || 8.6 million divided by 86,400.
@ 10 million photos a day of 1 MB each. How much storage per day? | 10 TB | 10 GB | 1 TB | 100 TB || 10 million times 1 MB is 10 million MB, which is 10 TB.
=== px-recsys | Case: what should she watch next? | 4 | recommender system design, candidate generation, ranking
> Two stages. First, quickly, 100 million videos down to 500. Then a better model puts these 500 in order.
& flow: 100 million > quick search with vectors > 500 > careful model > 20 > rules: variety, nothing twice
~~~
import numpy as np

r = np.random.default_rng(0)
V = r.normal(size=(20000, 16))
u = r.normal(size=16)
quick = np.argsort(-(V @ u))[:200]
careful = V[quick] @ u + r.normal(0, 0.5, 200)
print(
    "first stage kept",
    len(quick),
    "of",
    len(V),
    " shown:",
    quick[np.argsort(-careful)[:5]],
)
~~~
The good model needs 0.1 ms per video. For 500 candidates that is 50 ms, for 100 million almost three hours. So a quick search with vectors first picks 500 that roughly fit, and the good model looks at these with all it knows: time of day, what you watched last, how old the video is. Then come simple rules: not five of the same channel, nothing twice. Watch what you train on. Clicks alone reward loud headlines. Time watched and "not interested" tell you more.
% A job with 5,000 letters: first a quick look, then ten conversations.
! Training only on clicks. The system then learns to write shrill headlines. Add time watched, “not interested” and coming back.
? What about new videos nobody has seen? || Show them a little on purpose, and use what is known: title, picture, author.
@ Why two stages? | The good model is too slow for 100 million | Two is more modern | To save data | Because of the law || Quick and rough first, slow and careful for the few.
@ Which signal helps against shrill headlines? | How long people really watch | The number of clicks | The length of the title | The colour || A click is quickly made, and then people leave.
=== px-ads | Case: will somebody click this ad? | 4 | ctr prediction, ad ranking, calibration, auction
> The probability itself counts, not only the order. The price is bid times probability, so 2% must really mean 2%.
& flow: person + ad + place > probability 0.02 > times bid 1.50 > value 0.03 > highest wins
~~~
for name, bid, p in [
    ("shoes", 1.50, 0.020),
    ("bank", 4.00, 0.005),
    ("game", 0.60, 0.040),
]:
    print(name, "value per view:", round(bid * p, 4))
~~~
Three advertisers want the same place. Shoes offer 1.50 per click with a chance of 0.020, worth 0.030 per view. The bank offers 4.00 but only 0.005, worth 0.020. So the shoes win, although they offer less. If the model said 0.010 for the bank instead of 0.005, the wrong ad would be shown and the prices would be wrong. That is why the probability must be honest. If you throw away 9 of 10 "no click" examples to train more quickly, all chances come out too high, and you must correct them afterwards.
% A stand at the market: rent depends on how many people come by.
! Negative examples are thrown away to save time, and nobody corrects the probabilities afterwards. Then all values are far too high.
? Which measures do I use? || Log loss and calibration offline, money and annoyed users in the live test.
@ Why is a good order alone not enough? | The value is worked out with the probability | Orders are forbidden | Ads have no order | It is too slow || Bid times a wrong probability gives a wrong price.
@ Bid 2.00, chance 0.03. What is one view worth? | 0.06 | 2.03 | 0.6 | 0.015 || 2.00 times 0.03.
=== px-fraud | Case: is this payment real? | 4 | fraud detection system design, real time, imbalance
> 100 milliseconds, one fraud in 1,000 payments, and the thieves change their trick when they are caught. Rules plus model plus people.
& flow: payment > rules: blocked card? > model: 0 to 1 > low: through ; middle: ask for a code ; high: stop
~~~
for t, caught, wrong in [(0.9, 60, 20), (0.7, 80, 150), (0.5, 90, 900)]:
    print(
        "limit",
        t,
        " saved $",
        caught * 200,
        " annoyed customers cost $",
        wrong * 15,
        " left $",
        caught * 200 - wrong * 15,
    )
~~~
A payment must be decided in 100 ms. Clear cases go to rules: a blocked card is stopped at once. The model gives the rest a number between 0 and 1. Low goes through, in the middle a code is sent to the phone, high is stopped. Where to put the limits? Count money: at 0.9 you keep 11,700, at 0.7 it is 13,750, at 0.5 only 4,500, because too many honest people are annoyed. The middle step is worth a lot. Honest people type in the code and are hardly disturbed, and thieves usually cannot.
% A doorman who lets most people in, asks some for the ticket and stops a few.
! Training with the labels of last week. A fraud is often reported only after 30 days. Yesterday's “all good” is not known yet.
? What helps against new tricks? || Features about speed and connection: ten cards from one phone in five minutes.
@ 99.9% of all payments are real. A model says always “real”. How accurate is it? | 99.9%, and useless | 50% | 0% | It cannot be said || Accuracy says nothing here. Look at how much fraud was caught and at what price.
@ Why not train with yesterday's payments marked as "all good"? | Many frauds are reported only weeks later | They are too new | They are too few | It is forbidden || Their true label is not known yet.
=== px-searchsys | Case: a search that understands | 4 | search ranking system, query understanding, learning to rank
> Understand the question, fetch 1,000 with words and with meaning, rank them well, show 10. And learn from what people click.
& flow: “runing shoes red” > repair spelling > words + vectors > 1,000 > ranking > 10
Somebody types "runing shoes red". Step one repairs the spelling. Step two fetches candidates in two ways: by words, which finds "XR-200" exactly, and by meaning, which finds "sneakers" for "shoes". Step three ranks 1,000 candidates with a better model that also knows price, stock and reviews. Measure two things. Offline: people judge pairs of question and result, and NDCG says how high the good ones stand. Live: how often does somebody have to type again? If there are no results, show something near, never an empty page.
% A good bookseller: hears what you mean, brings five books, puts the best on top.
! Clicks as truth. What stands on top is clicked because it stands on top.
? How do I measure it? || Offline with NDCG on judged pairs. Live: how often do people find something without searching again?
@ Which failure is worst for a shop search? | No results for a spelling mistake | Results in 90 instead of 80 ms | A blue button | 11 instead of 10 results || The customer believes you do not have it, and goes.
@ The first place gets most clicks. What does this prove? | Little, because it is first | It is the best | The search is perfect | The others are bad || People click what they see first, so clicks need a correction.
=== px-bot | Case: a support helper that does not invent | 4 | support chatbot design, rag, escalation, guardrails
> It answers only from your own help pages, shows the source, may do a few safe things, and hands over to a person early enough.
& flow: question > find help pages > nothing found? person > answer with source > solved? yes, no
Of 100 chats, 60 are solved, 25 go to a person, and 15 end without an answer. Many teams proudly say "75 were not passed on". But the 15 gave up, and they are angry. So ask at the end "Was this solved?" and read the 15. The helper may only answer from pages it found, with the link. In 2024 a court in Canada decided that an airline had to keep to what its chatbot had wrongly promised. So for money, contracts and health, a person must confirm.
% A new colleague with a folder, and the rule: if you do not know, ask me.
! Celebrating “80% were not passed on”. Maybe they gave up. Ask whether the problem was solved.
? What may it do by itself? || Look up an order: yes. Pay back 500 dollars: only with a person's yes.
@ The bot finds no fitting page. What should it do? | Say so and pass on to a person | Answer from general knowledge | Repeat the question | End the chat || An invented rule can cost the company money. It has already happened, in court.
@ Which number tells you most? | How many say that their problem was solved | How many were not passed on | How many wrote hello | How long the answers are || Those who gave up are not passed on either.
=== px-llmserve | Case: 1,000 people chat with one model | 4 | llm inference, continuous batching, kv cache, ttft
> A GPU likes many at once. Continuous batching lets new questions climb in while others are still being answered.
& vs: Fixed groups ; all wait for the longest | Continuous ; one leaves, the next gets in
~~~
import numpy as np

r = np.random.default_rng(1)
n = r.integers(10, 400, 64)
fixed = sum(n[i : i + 8].max() for i in range(0, 64, 8))
seats = [0] * 8
for x in n:
    seats[int(np.argmin(seats))] += x
print("fixed groups:", fixed, "steps   continuous:", max(seats), "steps")
~~~
64 people ask, and the card has 8 seats. Their answers need between 10 and 400 steps. In fixed groups all eight wait for the longest answer, and 2,958 steps are needed. If each free seat is taken at once, it is 1,781. The memory decides how many seats there are: for each conversation the card keeps the keys and values of all tokens so far. Watch two numbers: the time to the first word, and the time per further word. A long question by one person can make all others wait, so good servers read long questions in pieces.
% A ski lift with chairs that never stop, instead of a bus that waits until it is full.
! Only looking at tokens per second. The user feels how long the first word takes.
? What limits the number of people? || Memory for the KV cache: each conversation needs room for everything that was said.
@ What does TTFT measure? | The time until the first word | The time until the last word | The size of the model | The price || Time to first token.
@ What limits the number of seats? | Memory for the running conversations | The number of keys on the keyboard | The size of the screen | The language || Each conversation keeps its KV cache on the card.
=== px-feedsys | Case: harmful posts among a billion | 3 | content moderation system, policy, human review
> Cheap filters for everything, a better model for the doubtful, people for the hardest. And a way to complain.
& flow: 1 billion posts > known pictures by fingerprint > small model > large model > people: 0.01% > appeal
A billion posts a day cannot be read by people, nor by a large model. So there are layers. A fingerprint finds known pictures in a microsecond. A small model lets the clear ones pass. A large model looks at the doubtful ones. Only 0.01 percent go to people, and that is still 100,000 a day. With 200 per head you need 500 people. They need breaks and help, because the work is hard. Whoever is deleted must be able to complain, and each successful complaint is a very good training example.
% Airport luggage: everybody through the scanner, few open the suitcase.
! One limit for all languages. In small languages the model sees less and punishes the wrong people more often.
? What do we count? || How often a harmful post was seen, not how many we deleted.
@ Two models disagree about a post. Where should it go? | To a person | Delete it | Show it to everybody | To both again || Disagreement is a good sign for “look closely”.
@ What is better to measure than "number of deleted posts"? | How often harmful posts were seen | The number of all posts | The number of models | The length of the posts || A post deleted after a million views did its harm.
=== px-eta | Case: when will the food arrive? | 4 | eta prediction, delivery, quantile regression
> Do not promise the average. Half of all people would then wait longer than promised. Promise what is kept eight times out of ten.
& bars: half of all 30 | promised 39 | bad day 49
~~~
import numpy as np

t = np.random.default_rng(0).gamma(9, 3.4, 5000)
for q in (0.5, 0.8, 0.95):
    print(
        "promise", round(np.quantile(t, q)), "min  kept in", int(q * 100), "% of cases"
    )
~~~
The times have a middle of 30 minutes, 80 percent are below 39 and 95 percent below 49. If the app says 30, half of the customers wait longer than promised and are annoyed. If it says 49, hardly anybody is annoyed, but many order elsewhere. 39 is a sensible promise. So the model should not learn the mean but a level, here 0.8. This is called quantile regression. And it must learn from cancelled orders as well: "cancelled after 60 minutes" says it would have taken at least 60.
% A friend who says “in 40 minutes” and comes after 35 is loved more than the other way round.
! Learning from finished orders only. The ones that were cancelled because they took too long are missing.
? What goes in? || Distance, kitchen, hour, rain, how many riders are free. And above all: how slow is this kitchen right now?
@ You promise the median. How many people wait longer than promised? | About half | Nobody | One in ten | All || That is what the median is.
@ You promise the 0.8 level. How many of 100 customers wait longer? | About 20 | 80 | 50 | None || 80 are served in time.
=== px-forecastsys | Case: how much bread for tomorrow? | 4 | demand forecasting system, inventory, asymmetric cost
> 10,000 products times 500 shops, every night. Too much is thrown away, too little annoys. The two do not cost the same.
& flow: sales, weather, holidays > one model for all > a number and its spread > order > look at what was sold out
~~~
import numpy as np

d = np.random.default_rng(0).poisson(100, 20000)
best = max(range(80, 140), key=lambda q: np.mean(2.0 * np.minimum(d, q) - 0.7 * q))
print("mean demand", d.mean().round(), " best order", best)
~~~
Each loaf sold earns 1.30, each left over costs 0.70. So the right level is 1.30 divided by 2.00, 65 percent, and the code finds 104 loaves for a mean of 100. For 10,000 products in 500 shops you train one model for all, with shop, product, weekday, weather and holiday as columns. The trap: on days when the bread was sold out at noon, the table shows 80, but the demand was perhaps 130. Mark these days, or the model learns to order less each week.
% Buying for a party: rather two bottles too many than one too few.
! Sold-out days look like days with little demand. The model learns to order less and less.
? One model per product? || Rather one for all. Then a new product learns from its relatives.
@ A loaf earns 1.30 and costs 0.70 if it is left over. Order the mean, more, or less? | More | Less | Exactly the mean | Nothing || A missing one costs more than one left over.
@ The table says 80 sold, and the shelf was empty at noon. What was the demand? | More than 80, but unknown | Exactly 80 | Less than 80 | 0 || You only see what could be sold.
=== px-docsys | Case: reading a million invoices | 4 | document processing pipeline, ocr, extraction, human check
> Read, find the fields, check with arithmetic, and give only the unsure ones to a person.
& flow: scan > text and places > fields > do the sums fit? > sure: into the books ; unsure: a person looks, and the model learns
~~~
net, tax, total = 100.00, 19.00, 191.00
print(
    "fits"
    if abs(net + tax - total) < 0.01
    else "does not fit, ask a person: " + str(round(net + tax, 2)) + " expected"
)
~~~
The invoice says net 100, tax 19, and the machine reads the total as 191. The sum gives 119, so something is wrong, and a person looks. The person corrects one digit, and this correction becomes a training example. In this way 900 of 1,000 invoices go through without help, and next month perhaps 930. Do not count right letters. If 98 of 100 letters are right, an invoice with 50 important letters is completely right in only about 36 percent. Count invoices that are right in all fields.
% A colleague who sticks a yellow note on everything that looks odd.
! Measuring “98% of all letters right”. One wrong digit in the amount, and the invoice is wrong. Count whole invoices.
? Where do I get examples? || From the corrections. Each one is a new training example, for free.
@ Net 100, tax 19, total read as 191. What catches the mistake? | Adding it up | A larger model | A better scanner | Nothing || The numbers on an invoice check each other.
@ 98 percent of the letters are right. How many invoices with 50 important letters have no mistake? | About 36 percent | 98 percent | 50 percent | None || 0.98 to the power of 50 is about 0.36.
=== px-graphql | REST, GraphQL, gRPC, WebSocket: four ways to talk | 4 | graphql, grpc, websocket, api styles
> REST: one address for each thing. GraphQL: you list what you want. gRPC: short and quick between servers. WebSocket: the line stays open.
& grid: Way ; Like ; Good for | REST ; a menu with fixed dishes ; public services | GraphQL ; a buffet ; apps with many views | gRPC ; shorthand among colleagues ; server to server | WebSocket ; an open phone line ; chat, live prices
Four ways for four situations. A public service with fixed things: REST, because everybody knows it and answers can be cached. An app whose pages each need other fields: GraphQL, one question brings exactly name and photo. Two servers that talk thousands of times a second: gRPC, small binary messages with a fixed plan. A chat or a game: WebSocket, because the server must speak without being asked. If you are not sure, take REST. You can add another way later for the one page that needs it.
% Letter, order form, shorthand, telephone.
! GraphQL without a limit. One clever question fetches the whole database.
? What do language models use for typing words live? || Mostly server-sent events: the server sends, the line stays open in one direction.
@ A chat must show new messages at once. What fits? | WebSocket | A new REST request every hour | A CSV | Mail || The server can send by itself.
@ Two of your own servers exchange thousands of small messages a second. What fits? | gRPC | A web page | GraphQL | A daily file || Small binary messages with a fixed form.
=== px-loadbal | The load balancer: who is next? | 4 | load balancer, round robin, least connections, health check
> It stands in front of several equal servers and shares out the work. If one is ill, it gets nothing.
& hub: Balancer > server 1, server 2, server 3
~~~
import numpy as np

r = np.random.default_rng(0)
job = r.exponential(1, 3000)
turn = [job[i::3].sum() for i in range(3)]
free = [0, 0, 0]
for j in job:
    free[free.index(min(free))] += j
print("in turn:", np.round(turn), "  to the freest:", np.round(free))
~~~
The test has 3,000 jobs of very different length. In turn, the three servers get 980, 1,068 and 990 units of work. If each job goes to the one with the least work, all have about 1,013. The one that finishes last decides how long people wait. In real life nobody knows beforehand how long a job takes, so one counts the open jobs: the next goes to the server with the fewest. For language models this matters a lot, because one answer has 10 tokens and the next 2,000.
% One queue at the bank, and the next free counter calls.
! Keeping the shopping basket in the memory of one server. The next click lands on another one, and the basket is empty.
? How does it know who is ill? || It knocks every few seconds: /health. Two times no answer, and the server is out.
@ Requests take very different times. Which rule is better? | To the one with the least work | Strictly in turn | Always server 1 | By alphabet || Otherwise three long ones may land on the same server.
@ Where do you keep the shopping basket? | In a shared store that all servers can reach | In the memory of one server | In the balancer | On paper || Then it does not matter which server answers the next click.
=== px-raft | How do five computers agree? Raft | 3 | raft, consensus, leader election, quorum
> They elect a leader. What more than half have written down is valid. So three of five are enough, and two may fail.
& hub: Leader > writes, writes, writes, silent, silent
~~~
for n in (3, 5, 7):
    print(n, "computers: majority", n // 2 + 1, " may fail:", (n - 1) // 2)
~~~
Five computers keep the same list. If each wrote what it liked, the lists would soon differ. So one is the leader, and only it accepts new lines. It sends them to the others, and as soon as three of five have written a line down, it counts. If two computers fail, three are left, and it goes on. If the network breaks into 3 and 2, only the side with three can decide. So there are never two truths. Four computers need three votes, just like five, and so bear only one failure. That is why the numbers are always odd.
% A board meeting: valid only if more than half are in the room.
! Four instead of three “for safety”. The majority of four is three, so still only one may fail.
? What if the leader fails? || The others hear nothing, wait a random short time, and the first asks: will you vote for me?
@ Five computers, two fail. Does it go on? | Yes, three are a majority | No | Only reading | Only at night || 3 of 5.
@ The network breaks into 3 and 2 computers. What can the group of two do? | Accept nothing new | Choose its own leader and go on | Delete the others | Everything || Without a majority no line can become valid.
=== px-otel | OpenTelemetry: following one request through ten services | 3 | opentelemetry, tracing, spans, observability
> Every request gets a number that travels along. Every service notes when it began and ended. Then you see where the time went.
& bars: page 900 | login 40 | search 120 | model 650 | database 60
~~~
spans = {"login": 40, "search": 120, "model": 650, "database": 60}
print(
    "slowest:",
    max(spans, key=spans.get),
    f"{max(spans.values()) / 900:.0%} of the whole",
)
~~~
A page needs 900 ms, and everybody says "not my part". The trace shows a bar for each stretch: login 40, search 120, model 650, database 60. So the model takes 72 percent. If you made the database twice as quick, you would win 30 ms and nobody would notice. OpenTelemetry is a common way of writing down these stretches, and most tools can read it. The number of the request travels along in a header from service to service. Keep every trace with an error, every slow one, and one in a hundred of the rest.
% A parcel with a tracking number.
! Storing every trace. Keep all with errors and the slow ones, and of the rest one in a hundred.
? Why one standard? || You measure once and can send it to any tool. Changing the tool does not mean changing the code.
@ Logs, metrics, traces. Which shows where in the chain it is slow? | Traces | Metrics | Logs | None || They show each stretch with its time.
@ The bars add up to 870 of 900 ms. Where are the other 30? | Between the services, for example in the network | They are a mistake | In the database | Nowhere || Travelling and waiting are not inside any bar.
=== px-rust | Python, and what else? Rust, Go, Scala, TypeScript, C++ | 4 | programming languages, rust, go, scala, typescript, cpp
> Python for thinking and gluing. The others where speed, many users or the browser count. Nobody needs all of them.
& grid: Language ; Where you meet it | C++, CUDA ; inside PyTorch | Rust ; polars, uv, tokenisers | Go ; Docker, Kubernetes, services | Scala, Java ; Spark, Kafka | TypeScript ; web pages and AI apps
When you write «df.group_by(...)» in polars, Python only passes on the order. The loop over 100 million rows runs in compiled Rust, on all cores. NumPy and PyTorch do the same with C and C++. So you get speed without leaving Python. A second language is worth it if your work demands it: TypeScript for pages, Scala for large Spark programs, C++ or CUDA for inner parts. And before all of them: SQL. It is asked for in nearly every job with data.
% A workshop: one good all-round tool, and special ones on the wall.
! Learning three languages halfway. One really well, a second one so that you can read it.
? Which second one? || Data and models: SQL first of all. AI apps with a page: TypeScript. Large data platforms: some Scala.
@ Why is polars quick, although you write Python? | The work is done in Rust | It uses the internet | It has no data | Python became quicker || Python only gives the orders.
@ Your own Python loop is too slow. What do you try first? | NumPy, pandas or polars instead of the loop | Learning C++ | A new computer | Another font || The fast loop is already written there.
=== px-gitrebase | Merge or rebase? Two ways to tidy a history | 3 | git rebase, merge, squash, bisect
> Merge ties two lines together. Rebase takes your changes off and puts them on the end of the new main line, as if you had begun today.
& vs: Merge ; honest, with knots | Rebase ; straight, but rewritten
~~~norun
git switch my-idea
git rebase main
git push --force-with-lease
git bisect start
~~~
You began on Monday, and meanwhile five changes came to main. Merge makes a new knot that joins both lines, and everybody sees how it really was. Rebase takes your three commits off and puts them behind the five new ones. The line is straight, but your commits are new ones with new numbers. So whoever built on the old ones is in trouble. The rule: rebase your own branch before you share it, and never the common one. «git bisect» helps in both cases: it halves the history until the bad commit is found, about 7 looks for 100.
% Two diaries: staple them together, or copy yours neatly behind the other.
! Rebasing a branch that others are working on. Their history no longer fits yours.
? What is squash? || Twelve small commits (“fix”, “fix2”, “now really”) become one with a good sentence.
@ When may you rebase without a worry? | When only you use the branch | Always | On main | Never || Nobody else has built on it.
@ What does --force-with-lease do better than --force? | It stops if somebody else has pushed meanwhile | It is quicker | It deletes less code | Nothing || So you do not wipe out the work of a colleague.
=== px-robustapi | Search engines for logs and text: Elasticsearch | 4 | elasticsearch, opensearch, inverted index, shards
> It turns the matter round: not “which words are in this text” but “in which texts is this word”. That is why it answers in milliseconds.
& grid: Word ; stands in text | lamp ; 1, 4, 9 | red ; 4, 7 | both ; 4
~~~
docs = {1: "red lamp", 2: "blue cup", 3: "red cup"}
idx = {}
for i, t in docs.items():
    for w in t.split(): idx.setdefault(w, set()).add(i)
print(idx["red"] & idx["cup"])
~~~
A book has a word list at the end: "lamp: pages 1, 4, 9". The computer builds such a list for all texts. For "red cup" it takes the two lists, {1, 3} and {2, 3}, and what is in both is the answer: 3. It never opens the texts themselves. Then it sorts the hits: a rare word counts more than a common one, and a short text more than a long one. This rule is called BM25. Endings are cut off, so that "lamps" finds "lamp". Elasticsearch shares such lists among many computers.
% The index at the end of a book.
! Using it as the only database. It is a copy for searching. The truth lives somewhere else.
? When is a normal database enough? || Up to some million texts, PostgreSQL has a good text search of its own.
@ What does an inverted index store? | For each word, the texts it stands in | For each text, its length | All texts backwards | Only the titles || Word first, then the places.
@ Why does a rare word count more? | It says more about what you want | It is shorter | It is newer | It is spelled right || "the" stands in every text and separates nothing.
=== px-patterns | Four patterns that you meet everywhere in ML code | 4 | design patterns, strategy, factory, adapter, registry
> Strategy: swap the method. Factory: make it by name. Adapter: a plug that fits both. Registry: everybody signs up in a list.
& grid: Pattern ; In one sentence | Strategy ; same socket, other tool | Factory ; “give me a tree model” | Adapter ; two things that do not fit, fit | Registry ; a list of all that exist
~~~
REG = {}

def register(f):
    REG[f.__name__] = f
    return f

@register
def mean(x):
    return sum(x) / len(x)

@register
def largest(x):
    return max(x)

for name in REG:
    print(name, REG[name]([1, 2, 6]))
~~~
In the code, each function signs up in the list REG as soon as it is defined. Later the program asks for REG["mean"] and needs no long chain of ifs. If somebody adds "median", nothing else must be changed. That is the registry, and it often works together with the factory: a word in the settings file becomes a model. The strategy means that all models have fit and predict, so one can be swapped for another. The adapter is a small coat around something foreign, so that it fits your plug. Use a pattern when the third similar case appears, not at the first.
% Sockets, plugs and a visitors' book.
! Patterns for their own sake. A program with 60 lines needs none.
? Why does scikit-learn feel so easy? || Every model has fit and predict. That is Strategy: change the name, the rest stays.
@ The config says model: "xgb". Which pattern turns the word into an object? | Factory | Adapter | Recursion | None || It makes the right thing out of a name.
@ When is a pattern worth it? | When the third similar case appears | In every program | Never | At the first line || Before that, simple code is clearer.
=== px-propertytest | Property tests: let the computer look for the bad case | 4 | property-based testing, hypothesis, invariants
> You do not write examples. You write what must always be true, and the computer tries thousands of inputs.
& flow: rule: sorted twice = sorted once > 1,000 random lists > one fails? > make it as small as possible
~~~
import random

def dedupe(x):
    return [a for i, a in enumerate(x) if i == 0 or a != x[i - 1]]

for t in range(1000):
    x = [random.randint(0, 3) for _ in range(random.randint(0, 5))]
    if len(set(dedupe(x))) != len(dedupe(x)):
        print("the rule breaks for", x)
        break
~~~
The function should remove doubles, but it only looks at the neighbour. With your own examples [1, 1, 2] and [3, 3] everything is fine. The computer tries random lists and soon finds [3, 3, 2, 2, 3], where 3 appears twice in the result. In the end the rule is simple: no value may be there twice. The package Hypothesis does this well. It also makes the bad case as small as possible, here perhaps [0, 1, 0], so that you see the reason at once. Use fixed examples for known cases and properties for those you did not think of.
% A toddler tests the kitchen: he finds every drawer you forgot.
! Repeating the program inside the test. Then both make the same mistake.
? Good rules? || There and back gives the same. Nothing gets lost. The order does not matter. Never below zero.
@ Which is a good property for “encode, then decode”? | You get back what you put in | It takes 3 ms | The result is 7 | It prints something || It must hold for every text, even an empty one.
@ Which small list shows the mistake as well? | [0, 1, 0] | [1, 1] | [1, 2, 3] | [] || The two zeros are not neighbours, so one is not removed.
`);
