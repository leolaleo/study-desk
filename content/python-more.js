/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== py-start | Your first Python program | 7 | print, input, comments, running python, variables
> A program is a list of instructions that Python reads from top to bottom, one line at a time.
& flow: you write a line > Python reads it > Python does it > next line
Python is called an **interpreter** because it reads and runs your lines directly. You can type into a notebook cell, into the box below, or into a file that ends in «.py» and run it with «python file.py».

A **variable** is a name for a value. The equals sign means "store this under that name". It does not mean "is equal to".

**print** shows a value. Anything after «#» is a **comment**, a note for people that Python skips.
~~~
name = "Asha"            # text, called a string
hours = 2                # a whole number
goal = 5

print("Hello", name)
print("Hours left:", goal - hours)

hours = hours + 1        # take the old value, add 1, store it again
print("Now studied:", hours)
print(type(name), type(hours))
~~~
## Reading an error
Errors are normal. Read the **last line first**: it names the problem. Then look at the line number above it.
% A variable is a labelled jar. You can look inside, or empty it and put something new in. The label stays.
! Names are case sensitive. «Hours» and «hours» are two different variables. Spaces at the start of a line also matter in Python.
* = means "store", == means "is it equal?"
* text needs quotes: "Asha"
* # starts a comment
* x = x + 1 updates x
* error? read the ==last line first==
? In your own words, what happens when Python runs x = x + 1? || Python looks up the current value of x, adds one to it, then stores the result under the same name. The right side is always worked out first, and only then is the name updated.
@ After x = 3 and x = x * 2, what is x? | 6 | 3 | 5 | An error || The right side uses the old value 3, giving 6, which is then stored.
@ What does a # do? | Starts a note that Python ignores | Prints a line | Makes a title | Ends the program || Everything after it on that line is a comment.
@ Which is a valid variable name? | total_2 | 2total | total-2 | my total || Names may hold letters, digits and underscores, and may not start with a digit.

=== py-numbers | Numbers and maths | 8 | integers, floats, operators, rounding, modulo
> Python has whole numbers that never overflow and decimals that are very slightly inexact.
& grid: you write, you get, meaning | 7 / 2, 3.5, normal division | 7 // 2, 3, whole times it fits | 7 % 2, 1, what is left over | 7 ** 2, 49, power
**int** is a whole number of any size. **float** is a decimal stored in 64 bits, which gives about 15 to 17 correct digits.

«//» divides and rounds down. «%» gives the remainder. Together they answer "how many full boxes, and how many left over?" The remainder also tells you if a number is even: «n % 2 == 0».
~~~
eggs = 50
print(eggs // 12, "full boxes and", eggs % 12, "left over")

print(0.1 + 0.2)                 # 0.30000000000000004
print(0.1 + 0.2 == 0.3)          # False

import math
print(math.isclose(0.1 + 0.2, 0.3))   # True: the right way to compare
print(round(3.14159, 2), abs(-4), max(3, 9, 2))
print(2 ** 100)                  # huge whole numbers are fine
~~~
## Why 0.1 + 0.2 is not 0.3
Computers store fractions in base 2. One tenth in base 2 repeats forever, like one third does in base 10, so it is cut off. The tiny error shows up when you add.
! Never compare floats with «==». Use «math.isclose». For money, count in cents or use «decimal.Decimal».
* / gives a decimal, // rounds down, % is the remainder
* even number: n % 2 == 0
* 0.1 + 0.2 ≠ 0.3 → use ==math.isclose==
* -7 // 2 is -4 (rounds down, not towards zero)
* money: whole cents or Decimal
? Why does 0.1 + 0.2 not equal 0.3 exactly? || Floats are stored in binary with a fixed number of digits. One tenth has no exact binary form, so it is rounded. The small rounding errors add up and the result differs from 0.3 in the last digits.
@ What is 17 % 5? | 2 | 3 | 3.4 | 5 || 5 fits three times, using 15, and 2 is left.
@ What is -7 // 2? | -4 | -3 | -3.5 | 4 || Floor division rounds down, towards minus infinity.
@ Best way to check if two floats are equal? | math.isclose(a, b) | a == b | a is b | str(a) == str(b) || It allows for tiny rounding differences.

=== py-strings | Text: strings and f-strings | 9 | strings, f-strings, split, join, strip, format
> A string is a row of characters. You can cut it, clean it and fill in blanks, but never change it in place.
& cells: P y t h o n | 0 1 2 3 4 5 | -6 -5 -4 -3 -2 -1
Each character has a position, starting at 0. Negative positions count from the end. A **slice** «s[start:stop]» takes a piece and leaves out the stop position.

Strings are immutable, so every method gives you a **new** string. Remember to keep the result.
~~~
s = "  Data Science,2026  "
clean = s.strip().lower()
print(clean)
print(clean.split(","))              # text to list
print(" / ".join(["a", "b", "c"]))   # list to text

word = "Python"
print(word[0], word[-1], word[1:4], word[::-1])

score, total = 17, 23
print(f"You got {score} of {total}, or {score / total:.1%}")
print(f"{1234567.891:,.2f}")
~~~
## f-strings
Put «f» before the quote and Python fills in anything inside curly brackets. After a colon you can say how it should look: «:.2f» for two decimals, «:,» for thousands commas, «:.1%» for a percent.
! «s.strip()» alone changes nothing. Write «s = s.strip()».
* positions start at 0, -1 is the last
* s[a:b] takes a up to ==but not including== b
* split: text → list, join: list → text
* f"{x:.2f}" two decimals, f"{x:.1%}" percent
* methods return a new string
? Why do we say strings are immutable, and what does that change for you? || Once made, a string cannot be edited. Methods such as replace or strip build a new string and leave the old one alone. So I must store the result, and in a long loop it is better to collect pieces in a list and join them once.
@ "Python"[1:4] is | yth | ytho | Pyt | yt || It takes positions 1, 2 and 3 and stops before 4.
@ "a-b-c".split("-") returns | ["a", "b", "c"] | "abc" | ("a", "b", "c") | ["a-b-c"] || split cuts at each dash and returns a list.
@ f"{0.256:.0%}" shows | 26% | 0.26 | 25.6% | 256% || It multiplies by 100 and rounds to no decimals.

=== py-flow | Making decisions with if | 8 | if, elif, else, boolean, comparison, truthy
> Your program can take different roads depending on whether something is true.
& tree: score ≥ 70? | yes: print pass | no, score ≥ 50?: print resit | otherwise: print try again
A **condition** is a question with the answer «True» or «False». The indented block under «if» runs only when the answer is True. «elif» is checked only if everything before it was False. «else» catches the rest.

Join conditions with **and**, **or** and **not**. Python stops as soon as it knows the answer, which is called short-circuiting.
~~~
def grade(score):
    if score >= 70:
        return "pass"
    elif score >= 50:
        return "resit"
    else:
        return "try again"

for s in (82, 55, 20):
    print(s, grade(s))

age = 25
print(18 <= age < 65)          # chained comparison
status = "adult" if age >= 18 else "minor"
print(status)
items = []
print(bool(items), bool([0]), bool(""), bool("0"))
~~~
## Truthy and falsy
Empty things count as False: «0», «""», «[]», «{}», «None». Everything else counts as True, even «"0"» and «[0]». So «if items:» means "if the list is not empty".
! «if x == 1 or 2:» is always True, because «2» alone counts as True. Write «if x in (1, 2):».
* if → elif → else, first True wins
* and: both. or: at least one. not: flip
* empty = ==False==, anything else = True
* a if test else b → one-line choice
* order matters: test the strictest first
? Why does the order of elif branches matter? || Python runs the first branch whose test is True and skips the rest. If a loose test such as score above 50 comes before score above 70, the stricter branch can never run.
@ What does bool("False") give? | True | False | None | An error || It is a non-empty string, so it counts as True.
@ Which correctly tests if x is 1 or 2? | x in (1, 2) | x == 1 or 2 | x == (1, 2) | x is 1, 2 || The second form is always True because 2 is truthy.
@ In "a and b", if a is False then | b is not checked | b is always checked | It raises an error | The result is b || The answer is already known, so Python stops.

=== py-loops | Repeating work with loops | 9 | for loop, while, range, enumerate, zip, break
> A for loop walks through a collection. A while loop repeats until something changes.
& cycle: take the next item > run the block > more items left?
Use **for** when you know what you are walking through. Use **while** when you only know when to stop.

Three helpers make loops clean. **range(n)** gives 0 to n minus 1. **enumerate** gives position and item together. **zip** walks two lists side by side.
~~~
names = ["Ana", "Ravi", "Mei"]
marks = [81, 64, 90]

for i, name in enumerate(names, start=1):
    print(i, name)

for name, mark in zip(names, marks):
    print(name, "passed" if mark >= 70 else "did not pass")

total = 0
for m in marks:
    total += m               # the accumulator pattern
print("average", total / len(marks))

n, steps = 27, 0             # while: we do not know how many steps
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print("steps to reach 1:", steps)
~~~
**break** leaves the loop. **continue** skips to the next round.
% A for loop is dealing cards: one to each player until the deck is done. A while loop is stirring until the sugar dissolves.
! A while loop whose condition never becomes False runs forever. Make sure something inside it changes.
* for = known collection, while = until a condition
* range(5) → 0 1 2 3 4
* enumerate → position + item
* zip → two lists together, stops at the shorter
* ==accumulator==: start at 0, add each round
? When would you choose while over for? || When the number of rounds is not known in advance, such as waiting for a value to settle, reading until there is no more input, or retrying until something works. If I am walking through a collection, for is safer because it always ends.
@ list(range(2, 8, 2)) is | [2, 4, 6] | [2, 4, 6, 8] | [2, 3, 4, 5, 6, 7] | [8, 6, 4, 2] || It starts at 2, steps by 2 and stops before 8.
@ zip([1, 2, 3], ["a", "b"]) makes how many pairs? | 2 | 3 | 5 | 6 || zip stops at the shorter input.
@ What does continue do? | Skips to the next round of the loop | Ends the loop | Restarts the program | Pauses for a moment || break ends the loop, continue only ends this round.

=== py-slicing | Lists in depth: slice, sort, copy | 9 | list methods, slicing, sort, append, copy
> Lists are the workhorse of Python. Know what changes the list and what makes a new one.
& vs: Changes the list: append; extend; insert; pop; sort; reverse | Makes a new one: sorted(x); x[1:4]; x + y; x.copy(); [f(a) for a in x]
Slices take «start:stop:step», and every part is optional. «x[:3]» is the first three, «x[-3:]» the last three, «x[::-1]» reversed.

Methods that change the list return «None». This is on purpose, to remind you that the original changed.
~~~
x = [5, 2, 9, 1]
print(sorted(x), x)            # new list, x unchanged
x.sort(reverse=True)
print(x)                       # x itself changed

x.append(7); x.extend([8, 8])
last = x.pop()
print(x, "popped", last)
print(x[:2], x[-2:], x[::2])

people = [("Ana", 31), ("Ben", 24), ("Chi", 31)]
print(sorted(people, key=lambda p: (-p[1], p[0])))   # age down, then name

grid = [[0] * 3 for _ in range(2)]   # safe way to build a table
grid[0][1] = 5
print(grid)
~~~
! «y = x.sort()» makes y equal to None. And «[[0] * 3] * 2» repeats the same inner list twice, so changing one row changes both.
* append one, extend many
* x.sort() changes x and returns ==None==
* sorted(x) gives a new list
* x[::-1] reversed copy
* sort by two things: key returns a tuple
? What is the difference between sort and sorted? || sort is a list method that reorders the list in place and returns None. sorted works on any iterable, leaves it alone and returns a new list. I use sorted when I still need the original order.
@ After y = [3, 1].sort(), y is | None | [1, 3] | [3, 1] | An error || sort changes the list in place and returns None.
@ x = [1, 2, 3, 4]. x[-2:] is | [3, 4] | [2, 3] | [4, 3] | [1, 2] || It starts two from the end and goes to the end.
@ Cost of x.insert(0, item) on a long list? | It grows with the length | Constant | Free | Logarithmic || Every other item must shift by one place.

=== py-dicts | Dictionaries in depth | 9 | dict, items, get, setdefault, nested dict, merge
> A dictionary answers "what goes with this key?" almost instantly, no matter how big it is.
& flow: key "ana" > hash gives a number > go to that slot > value 31
Python turns the key into a number with a **hash** and jumps to the right slot. That is why lookups do not slow down as the dictionary grows, and why keys must be immutable.

Dictionaries remember the order in which keys were added.
~~~
stock = {"pen": 4, "book": 2}
stock["mug"] = 7                         # add or replace
print(stock.get("lamp", 0))              # safe lookup

for item, n in stock.items():
    print(item, n)

words = ["to", "be", "or", "not", "to", "be"]
groups = {}
for w in words:
    groups.setdefault(len(w), []).append(w)   # group by length
print(groups)

prices = {"pen": 1.5, "book": 9.0, "mug": 6.0}
print({k: stock[k] * prices[k] for k in stock})
print(max(prices, key=prices.get))       # the key with the largest value
print(stock | {"pen": 0})                # merge, right side wins
~~~
## Three patterns worth knowing by heart
**Count**: «d[k] = d.get(k, 0) + 1». **Group**: «d.setdefault(k, []).append(x)». **Look up**: build a dict from one list, then loop over the other.
! Adding or removing keys while looping over the same dictionary raises an error. Loop over «list(d)» instead.
* d[k] fails if missing, ==d.get(k, default)== does not
* items() gives key and value
* count, group, look up
* max(d, key=d.get) → key with top value
* keys must be hashable
? How does a dictionary find a value so quickly? || It computes a hash of the key, which gives a position in an internal table, and looks there directly. If two keys land in the same place it checks a few nearby slots. On average the time does not depend on how many items are stored.
@ d = {"a": 1}. What does d["b"] do? | Raises KeyError | Returns None | Returns 0 | Adds "b" || Use get for a default in place of an error.
@ max({"x": 3, "y": 9}, key={"x": 3, "y": 9}.get) returns | "y" | 9 | "x" | ("y", 9) || It compares by value but returns the key.
@ Two dicts joined with the bar operator share a key. The result holds | The value from b | The value from a | Both in a list | An error || The right side wins.

=== py-scope | Scope and closures | 9 | scope, global, nonlocal, closure, legb
> A name inside a function lives only there, unless Python has to look outside for it.
& nest: Built-in: print, len | Global: names in your file | Enclosing: the outer function | Local: inside this function
When you use a name, Python searches **L E G B**: Local, Enclosing, Global, Built-in. It takes the first match.

Assigning to a name inside a function makes it local, even if a global with that name exists.

A **closure** is an inner function that remembers variables from the function that made it. It lets you build custom functions.
~~~
rate = 0.2
def tax(x):
    return x * rate          # reads the global
print(tax(100))

def make_scaler(lo, hi):     # returns a new function
    def scale(x):
        return (x - lo) / (hi - lo)
    return scale
to_unit = make_scaler(10, 20)
print(to_unit(15), to_unit(20))

def counter():
    n = 0
    def step():
        nonlocal n           # change the enclosing variable
        n += 1
        return n
    return step
c = counter()
print(c(), c(), c())
~~~
% Think of a school. You look for a pen on your desk, then in your classroom, then in the office, then in the shop.
! Closures look up the variable when they run, not when they are made. Functions built in a loop all see the last value. Fix it with a default: «lambda x, k=k: x * k».
* search order: ==Local → Enclosing → Global → Built-in==
* assign inside a function → local
* closure = function + remembered variables
* nonlocal changes the outer function's variable
* prefer passing values in over global
? What is a closure and where is it useful? || It is an inner function that keeps access to variables of the function that created it, even after that function has finished. It is useful for making configured functions, such as a scaler fitted to certain limits, and it is how decorators work.
@ A function assigns x = 5 but a global x = 1 exists. After the call, global x is | 1 | 5 | None | 6 || The assignment made a separate local x.
@ fs = [lambda: i for i in range(3)]. fs[0]() returns | 2 | 0 | 1 | An error || All three look up i after the loop ended, when it is 2.
@ nonlocal is used to | Change a variable of the enclosing function | Make a global | Delete a name | Import a module || Without it, assignment would create a new local name.

=== py-files | Files, JSON and CSV | 9 | read file, write file, json, csv, pathlib, with open
> Data lives in files. Open, use, close, and let with do the closing.
& flow: open the file > read or write > close it safely > use the data
«with open(...) as f:» closes the file for you even if an error happens. Mode «"r"» reads, «"w"» starts a new file and wipes the old one, «"a"» adds to the end.

**CSV** is a table in plain text. **JSON** holds nested data and looks like Python dictionaries and lists.
~~~
from pathlib import Path
import json, csv

p = Path("notes.txt")
with p.open("w", encoding="utf-8") as f:
    f.write("first line\nsecond line\n")
for n, line in enumerate(p.open(encoding="utf-8"), 1):
    print(n, line.strip())

settings = {"model": "tree", "depth": 5, "tags": ["a", "b"]}
Path("run.json").write_text(json.dumps(settings, indent=2))
print(json.loads(Path("run.json").read_text())["depth"])

with open("people.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["name", "age"])
    w.writeheader(); w.writerow({"name": "Ana", "age": 31})
for row in csv.DictReader(open("people.csv")):
    print(row, type(row["age"]))        # everything in a CSV is text
~~~
**pathlib** builds paths that work on Windows, Mac and Linux: «Path("data") / "raw" / "a.csv"».
! Everything read from a CSV is text. «"9" > "10"» is True, because text is compared letter by letter. Convert to numbers first.
* with open(...) as f → closes itself
* "w" ==wipes== the file, "a" adds
* always say encoding="utf-8"
* json.dumps → text, json.loads → Python
* CSV values arrive as strings
? Why use with when opening a file? || It guarantees that the file is closed when the block ends, even if an error is raised inside. An unclosed file can lose the last writes or stay locked for other programs.
@ open("log.txt", "w") on an existing file | Empties it first | Adds to the end | Fails | Opens it for reading || Use "a" to add.
@ json.loads does what? | Turns JSON text into Python objects | Writes a file | Turns Python into text | Downloads data || The s stands for string.
@ "9" > "10" is | True | False | An error | None || Text compares character by character, and "9" comes after "1".

=== py-modules | Modules, packages and environments | 9 | import, module, package, pip, venv, virtual environment
> Do not rewrite what exists. Import it, and keep each project's libraries in its own box.
& nest: Your computer | Project folder | Virtual environment: numpy 2.0, pandas 2.2
A **module** is a file of Python code. A **package** is a folder of modules. «import math» loads it, «from math import sqrt» takes one name, «import numpy as np» gives it a short name.

A **virtual environment** is a private set of libraries for one project, so two projects can use different versions.
~~~
import math
from statistics import mean, median
from collections import Counter
print(math.pi, mean([1, 2, 6]), Counter("banana").most_common(1))

# what a module of your own looks like
source = '''
def clean(s):
    return s.strip().lower()

if __name__ == "__main__":
    print("run directly")
'''
open("mytools.py", "w").write(source)
import mytools
print(mytools.clean("  Hello "), mytools.__name__)
~~~
## Set up a project
In a terminal: «python -m venv .venv», then activate it with «source .venv/bin/activate», or «.venv\Scripts\activate» on Windows. Install with «pip install pandas» and save versions with «pip freeze > requirements.txt». The tool **uv** does the same jobs faster.

The line «if __name__ == "__main__":» runs only when the file is started directly, not when it is imported.
! Do not name your file «random.py» or «pandas.py». Python would import yours in place of the real one.
* module = file, package = folder
* import x as y → short name
* one ==virtual environment== per project
* requirements.txt lists versions
* if __name__ == "__main__": → only when run directly
? Why use a virtual environment? || Projects often need different versions of the same library. A separate environment keeps them from breaking each other, and its list of versions lets someone else rebuild the same setup.
@ What does if __name__ == "__main__": guard? | Code that should run only when the file is started directly | Private data | The import list | Error handling || When imported, __name__ is the module's name instead.
@ from math import sqrt lets you write | sqrt(9) | math.sqrt(9) | import.sqrt(9) | sqrt.math(9) || Only the name sqrt was brought in.
@ A file called pandas.py in your project will | Hide the real pandas | Speed up imports | Be ignored | Update pandas || Python looks in your folder first.

=== py-regex | Finding patterns with regular expressions | 10 | regex, re, pattern matching, findall, sub
> A regular expression describes the shape of text, so you can find everything that fits.
& grid: symbol, means, example | \d, a digit, 7 | \w, letter digit or _, a | +, one or more, \d+ is 2026 | *, zero or more, ab* | ?, optional, colou?r | [abc], one of these, b | ^ $, start and end, ^Hi
Write patterns as raw strings, «r"\d+"», so that Python leaves the backslashes alone. Brackets «( )» capture a part you want to keep.
~~~
import re
text = "Order A-1042 on 2026-03-15, refund B-77 on 2026-04-02. Mail: ana@site.org"

print(re.findall(r"\d{4}-\d{2}-\d{2}", text))        # all dates
print(re.findall(r"([A-Z])-(\d+)", text))            # two captured parts
m = re.search(r"(?P<user>\w+)@(?P<host>[\w.]+)", text)
print(m["user"], m["host"])

print(re.sub(r"\d", "#", "Card 1234"))               # replace
print(re.split(r"[,;\s]+", "a, b;c   d"))            # split on several marks
print(re.findall(r"<.+?>", "<b>hi</b>"))             # +? takes as little as it can
~~~
## Greedy or lazy
«+» and «*» take as much as they can. Add «?» to take as little as possible. That is the usual fix when a match is far too long.
! Do not parse HTML or JSON with regular expressions. Use a real parser. And test every pattern on text that should not match.
* \d digit, \w word character, \s space
* + one or more, * zero or more, ? optional
* {4} exactly four, [a-z] a range
* ( ) keeps a part. ==+? is lazy==
* always use raw strings r"..."
? When should you not use a regular expression? || When a simple string method such as split, startswith or in will do, or when the text has nested structure such as HTML, JSON or code. Those need a proper parser. Regex suits short, flat patterns such as dates, ids and phone numbers.
@ Which matches 5 to 7 digits? | \d{5,7} | \d5-7 | [5-7]\d | \d+7 || Curly brackets set the smallest and largest count.
@ re.findall(r"a.c", "abc axc ac") gives | ["abc", "axc"] | ["abc", "axc", "ac"] | ["abc"] | [] || The dot needs exactly one character between a and c.
@ A pattern matches too much text. First thing to try? | Make it lazy with ? | Add more dots | Remove the raw string | Use re.split || Lazy matching stops at the first possible end.

=== py-debug | Debugging and logging | 9 | debugging, traceback, breakpoint, logging, assert
> Do not guess. Make the bug happen, narrow down where, then look at the real values.
& cycle: make it fail on purpose > cut the problem in half > look at the values > fix one thing > run it again
A **traceback** shows the path to the error. The last line gives the type and message. The lines above show which call led there. Start with the lowest line that is in your own code.

**print** is fine for quick checks. **breakpoint()** pauses the program so you can look around. **assert** states something that must be true. **logging** records what happened in code that runs without you.
~~~
import logging, traceback
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s", force=True)

def average(xs):
    assert len(xs) > 0, "average needs at least one value"
    return sum(xs) / len(xs)

try:
    average([])
except AssertionError as e:
    print("caught:", e)

def step(rows):
    kept = [r for r in rows if r is not None]
    print(f"{len(rows)} rows in, {len(kept)} kept")
    return kept
print(average(step([4, None, 8])))

x = "5"
print(f"{x=} {type(x)=}")          # shows the name and the value
~~~
## Rubber duck
Explain the code aloud, line by line, to anyone or anything. You often hear the mistake as you say it.
! Change one thing at a time. If you change three and it works, you do not know which one fixed it.
* last line of the traceback first
* make the ==smallest input that fails==
* f"{x=}" prints name and value
* assert for "this must be true"
* one change, one run
? A script that worked yesterday now fails. How do you find the cause? || I reproduce the failure, read the last line of the traceback, then ask what changed: code, data, library versions or settings. I cut the input down to the smallest case that still fails, print the values just before the error, form one idea at a time and test it.
@ Where is the most useful line in a traceback? | The last line | The first line | The longest line | The import lines || It names the error type and message.
@ Why prefer logging over print in a scheduled job? | It has levels, times and can go to a file | It is shorter to write | It fixes errors | It runs faster || You can also turn detail up or down without editing code.
@ Best first step with a bug you cannot see? | Make it happen reliably on a small input | Rewrite the function | Add random prints | Reinstall Python || You cannot fix or confirm what you cannot repeat.

=== py-dunder | Special methods and data classes | 10 | dunder, magic methods, dataclass, repr, eq
> Special methods let your own objects work with Python's built-in words such as len, + and print.
& grid: you write, Python calls | print(x), x.__str__() | len(x), x.__len__() | x + y, x.__add__(y) | x == y, x.__eq__(y) | x[0], x.__getitem__(0) | for a in x, x.__iter__()
They are called dunder methods, for double underscore. PyTorch datasets are a good example: write «__len__» and «__getitem__», and the data loader knows how to use your class.

A **dataclass** writes the boring ones for you: «__init__», «__repr__» and «__eq__».
~~~
from dataclasses import dataclass, field

@dataclass(frozen=True)
class Point:
    x: float
    y: float = 0.0
    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)
    def __abs__(self):
        return (self.x**2 + self.y**2) ** 0.5

print(Point(1, 2) + Point(2, 2), abs(Point(3, 4)), Point(1) == Point(1))

class Dataset:
    def __init__(self, rows): self.rows = rows
    def __len__(self): return len(self.rows)
    def __getitem__(self, i): return self.rows[i]
d = Dataset(["a", "b", "c"])
print(len(d), d[1], list(d), "c" in d)

@dataclass
class Run:
    name: str
    scores: list = field(default_factory=list)   # a fresh list each time
print(Run("test"))
~~~
! In a dataclass, a mutable default needs «field(default_factory=list)». Writing «= []» is refused, which saves you from the shared list bug.
* dunder = double underscore
* __repr__ for programmers, __str__ for readers
* __len__ + __getitem__ → works with loops and in
* ==@dataclass== writes init, repr and eq
* frozen=True → cannot change, can be a dict key
? Why does writing __len__ and __getitem__ make a class so useful? || Many tools only need those two. Python can then loop over the object, test membership and take items by position, and a PyTorch DataLoader can batch it. This is called a protocol: behave like a sequence and you are treated as one.
@ Which method does print(obj) try first? | __str__ | __len__ | __init__ | __call__ || If there is no __str__, it falls back to __repr__.
@ @dataclass does not write which of these? | A method that saves to disk | __init__ | __repr__ | __eq__ || It only creates common object methods.
@ frozen=True makes instances | Unchangeable and usable as dict keys | Faster to import | Global | Private || A fixed value can be hashed safely.

=== py-typing | Type hints | 8 | type hints, typing, mypy, optional, pydantic
> Type hints are labels that say what goes in and what comes out. Tools can then check them for you.
& flow: hints in your code > checker reads them > warns before you run > editor suggests methods
Python does **not** enforce hints when it runs. A checker such as **mypy** or **pyright**, or your editor, reads them and warns you early.

Common forms: «list[int]», «dict[str, float]», «str | None» for "text or nothing", «tuple[int, int]».
~~~
from typing import Callable, Literal

def mean(xs: list[float]) -> float | None:
    return sum(xs) / len(xs) if xs else None

def apply(f: Callable[[float], float], xs: list[float]) -> list[float]:
    return [f(x) for x in xs]

Mode = Literal["train", "test"]
def load(mode: Mode, limit: int = 100) -> dict[str, int]:
    return {"rows": limit if mode == "train" else limit // 5}

print(mean([1, 2, 4]), mean([]))
print(apply(lambda v: v * 2, [1, 2]), load("test"))
print(mean.__annotations__)
print(mean(["a"]) if False else "hints are not checked when the code runs")
~~~
## Checking for real
When data arrives from outside, such as an API request, use **Pydantic**. It reads the same hints, converts types and raises a clear error when something is wrong.
! A hint does not convert anything. «def f(n: int)» still receives a string if you pass one.
* x: int, -> float
* str | None = may be missing
* not checked at run time
* ==mypy or pyright== checks before running
* outside data → Pydantic checks and converts
? If Python ignores type hints, why write them? || They document what a function expects, let the editor suggest the right methods, and let a checker find mistakes such as a possible None before the code runs. In a team this saves a lot of reading and guessing.
@ def f(n: int): return n. Calling f("a") | Works and returns "a" | Raises TypeError | Returns 0 | Will not start || Hints are not enforced at run time.
@ Which hint means "text, or nothing"? | Optional[str] | Maybe[str] | str? | Empty[str] || Optional[str] is the older spelling of str with a bar and None.
@ Which tool checks data arriving from a web request? | Pydantic | mypy | black | pip || It validates real values while the program runs.

=== py-itertools | Iterators, itertools and functools | 10 | iterator, itertools, functools, reduce, lru_cache, partial
> Build a chain of small steps that passes items along one at a time.
& flow: source > filter > transform > group > use
An **iterable** is something you can loop over. An **iterator** is the thing doing the walking: it remembers its place and hands out the next item through «next()».

**itertools** has ready-made building blocks. **functools** has tools that work on functions.
~~~
from itertools import chain, islice, groupby, combinations, product, accumulate, count
from functools import lru_cache, partial, reduce

it = iter([10, 20]); print(next(it), next(it), next(it, "done"))
print(list(chain([1, 2], [3])), list(accumulate([1, 2, 3, 4])))
print(list(combinations("ABC", 2)))
print(list(product([0, 1], repeat=2)))
print(list(islice((n * n for n in count(1)), 5)))        # first 5 of an endless stream

rows = [("a", 1), ("a", 2), ("b", 5)]                     # must be sorted by key
print({k: sum(v for _, v in g) for k, g in groupby(rows, key=lambda r: r[0])})

@lru_cache(maxsize=None)
def ways(n):                       # climb n stairs, 1 or 2 at a time
    return 1 if n < 2 else ways(n - 1) + ways(n - 2)
print(ways(80))
square = partial(pow, exp=2)
print(square(9), reduce(lambda a, b: a * b, [1, 2, 3, 4]))
~~~
! «groupby» only groups neighbours. Sort by the same key first, or you will get the same group several times.
* iterator = remembers its place, used up once
* combinations: order does not matter
* product: every pairing (grid search!)
* accumulate = running total
* ==lru_cache== remembers past answers
? What is the difference between an iterable and an iterator? || An iterable, such as a list, can produce a fresh iterator each time you loop. An iterator keeps a position, gives the next item on request and is used up at the end. A list can be looped many times, a generator only once.
@ How many pairs does combinations("ABCD", 2) give? | 6 | 12 | 8 | 16 || Four choose two is 6, since order does not matter.
@ groupby on unsorted data | May return the same key several times | Sorts it for you | Raises an error | Drops rows || It only joins equal neighbours.
@ lru_cache makes the stairs function fast because | Each n is worked out only once | It uses more cores | It skips recursion | It rounds numbers || Repeated calls are answered from memory.

=== py-recursion | Recursion and memoisation | 10 | recursion, memoization, base case, divide and conquer, dynamic programming
> Solve a big problem by solving a smaller copy of the same problem.
& tree: fib(4) | fib(3): fib(2); fib(1) | fib(2) again: fib(1); fib(0)
Every recursive function needs two parts. A **base case** that answers directly, and a **step** that moves towards it.

The tree above shows a waste: fib(2) is worked out twice. For larger numbers the waste explodes. **Memoisation** stores each answer the first time. Building the answers from small to large in a loop is **dynamic programming**.
~~~
def total(x):                       # adds numbers inside nested lists
    if not isinstance(x, list):     # base case
        return x
    return sum(total(i) for i in x) # smaller problems
print(total([1, [2, 3], [4, [5]]]))

calls = 0
def slow(n):
    global calls; calls += 1
    return n if n < 2 else slow(n-1) + slow(n-2)
print(slow(20), "took", calls, "calls")

def fast(n, memo={0: 0, 1: 1}):
    if n not in memo:
        memo[n] = fast(n-1) + fast(n-2)
    return memo[n]
print(fast(90))

def coins(target, kinds=(1, 5, 10)):  # fewest coins, from small to large
    best = [0] + [10**9] * target
    for t in range(1, target + 1):
        best[t] = 1 + min(best[t - c] for c in kinds if c <= t)
    return best[target]
print(coins(28))
~~~
% Russian dolls: open one, find a smaller one inside, and stop when a doll does not open.
! Python stops at about 1,000 nested calls. For deep problems use a loop or your own stack.
* ==base case== + smaller step
* trust that the smaller call works
* same subproblem twice? store it
* top down = memo, bottom up = table
* limit is about 1,000 calls deep
? How do you know a problem suits dynamic programming? || Two signs. The best answer can be built from best answers to smaller versions, and those smaller versions repeat. Then I define what one table entry means, write how it depends on earlier ones, and fill the table in order.
@ A recursive function without a base case | Ends in a RecursionError | Returns None | Returns 0 | Runs once || It keeps calling itself until Python stops it.
@ Memoisation turns fib from | Exponential to linear time | Linear to constant | Quadratic to cubic | Fast to slow || Each value from 0 to n is computed once.
@ Fewest coins for 28 using 1, 5, 10? | 6 | 5 | 28 | 4 || 10 + 10 + 5 + 1 + 1 + 1 is six coins.

=== py-bigo | Speed: Big O and profiling | 10 | big o, time complexity, space complexity, profiling, performance
> Big O tells you how the work grows when the data grows. It is about growth, not seconds.
& plot: size of data; work | constant: 0,1 5,1 10,1 | log n: 1,0.5 3,2 6,3 10,3.6 | n: 0,0 10,10 | n squared: 0,0 2,1.6 4,6 5,10
Count how many times the inner work runs. One loop over n items is **O(n)**. A loop inside a loop is **O(n²)**. Halving the problem each time is **O(log n)**. A good sort is **O(n log n)**.

For a million items, n squared is a trillion steps, while n log n is about twenty million.
~~~
import timeit, bisect
data = list(range(100_000)); as_set = set(data)
t = lambda f: min(timeit.repeat(f, number=20, repeat=3)) / 20 * 1e6
print(f"in list    {t(lambda: 99_999 in data):9.1f} microseconds")
print(f"in set     {t(lambda: 99_999 in as_set):9.2f}")
print(f"bisect     {t(lambda: bisect.bisect_left(data, 99_999)):9.2f}")

def has_dup_slow(x):                       # every pair: n squared
    return any(x[i] == x[j] for i in range(len(x)) for j in range(i))
def has_dup_fast(x):                       # one pass with memory: n
    return len(set(x)) < len(x)
x = list(range(1200))
print(f"pairs {timeit.timeit(lambda: has_dup_slow(x), number=1):.4f}s",
      f"set {timeit.timeit(lambda: has_dup_fast(x), number=1):.6f}s")
~~~
## Measure before you fix
Most of the time is spent in a few lines. Use «cProfile» or a line profiler to find them. Fix the slowest part, then measure again.
! Do not trust your feeling about what is slow. It is often wrong, even for experts.
* O(1) < O(log n) < O(n) < O(n log n) < ==O(n²)==
* loop in a loop → n²
* dict or set trades memory for speed
* keep the biggest term, drop constants
* profile first, then fix
? You need to check whether a list has duplicates. Compare two ways. || Comparing every pair takes no extra memory but n squared time. Adding items to a set takes n extra memory and only one pass, so linear time. For anything but tiny lists I use the set, unless memory is the limit.
@ A loop of n with a set lookup inside is | O(n) | O(n²) | O(log n) | O(1) || The lookup is constant on average.
@ Doubling n makes an O(n²) step take about | 4 times longer | 2 times longer | 8 times longer | The same || Two squared is four.
@ Before speeding up code you should first | Profile it | Rewrite it in C | Add threads | Buy a GPU || You need to know where the time really goes.

=== py-context | Context managers | 8 | context manager, with statement, contextmanager, enter exit
> A context manager sets something up, lets you work, and always cleans up, even after an error.
& flow: enter: set up > your block runs > exit: clean up, always
You already use one: «with open(...)». The same idea fits timers, database connections, temporary settings and locks.

Write a class with «__enter__» and «__exit__», or use the shorter **@contextmanager**: code before «yield» sets up, code after it cleans up.
~~~
from contextlib import contextmanager
import time

@contextmanager
def timer(label):
    t = time.perf_counter()
    try:
        yield                         # your block runs here
    finally:                          # runs even if the block fails
        print(f"{label}: {time.perf_counter() - t:.4f}s")

with timer("sum"):
    sum(range(200_000))

class Setting:
    current = {"precision": 6}
    def __init__(self, **new): self.new = new
    def __enter__(self):
        self.old = dict(Setting.current); Setting.current.update(self.new)
        return Setting.current
    def __exit__(self, kind, err, tb):
        Setting.current = self.old
        return False                  # False: let errors through

with Setting(precision=2) as s:
    print("inside", s)
print("after", Setting.current)
~~~
% A hotel room: the key card turns the lights on when you enter, and they go off when you leave, however you leave.
! Without «try» and «finally» around «yield», an error in the block skips your clean-up.
* with X() as x: → __enter__, block, __exit__
* clean-up runs ==even after an error==
* @contextmanager: before yield, after yield
* return False from __exit__ to let errors pass
* torch.no_grad() is one too
? Where would you write your own context manager? || Anywhere I need a matching pair of actions: start and stop a timer, open and close a connection, begin and commit or roll back a transaction, or change a setting for a while and restore it. It means nobody can forget the second half.
@ __exit__ runs | Whether or not the block raised an error | Only on success | Only on failure | At program end || That guarantee is the point of with.
@ In @contextmanager the block's code runs at | yield | the first line | return | the import || Control passes to the block there and comes back after.
@ torch.no_grad() used with "with" | Turns gradient tracking off only inside the block | Turns it off forever | Deletes gradients | Trains faster || The old setting is restored on exit.

=== py-concurrency | Threads, processes and async | 11 | threading, multiprocessing, asyncio, gil, concurrency, parallel
> Waiting work and thinking work need different kinds of help.
& vs: Mostly waiting: web calls, files, databases; use threads or async | Mostly computing: maths, parsing, images; use several processes
**Concurrency** is juggling several tasks. **Parallelism** is doing them at the same instant on several cores.

Standard Python has a **GIL**, a lock that lets one thread run Python code at a time. While a thread waits for the network, it lets go of the lock, so threads help with waiting. For heavy computing, use **processes**, each with its own Python. NumPy and PyTorch also release the lock inside their fast code. Newer Python versions offer an optional build without the GIL.
~~~norun
import asyncio, time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

def fetch(i):                 # pretend to call a website
    time.sleep(0.5); return i

def crunch(n):                # real computing
    return sum(k * k for k in range(n))

async def afetch(i):
    await asyncio.sleep(0.5); return i

if __name__ == "__main__":
    t = time.time()
    with ThreadPoolExecutor(10) as pool:
        print(list(pool.map(fetch, range(10))), f"{time.time() - t:.1f}s")   # about 0.5, not 5

    with ProcessPoolExecutor() as pool:
        print(list(pool.map(crunch, [10**6] * 4)))

    async def main():
        return await asyncio.gather(*(afetch(i) for i in range(10)))
    print(asyncio.run(main()))
~~~
% One cook can watch ten pots that only need time. Chopping ten sacks of onions needs more cooks.
! Two threads changing the same variable can lose updates. Avoid shared state, or protect it with a lock.
* waiting (I/O) → ==threads or async==
* computing (CPU) → processes
* GIL: one thread runs Python at a time
* await = "I am waiting, let others run"
* pool.map is the easy way in
? Your script downloads 1,000 files and takes an hour. How do you speed it up? || Nearly all of that time is waiting for the network, so I run many downloads at once with a thread pool or asyncio. I limit how many run together to respect the server, set timeouts, retry failures and save each result as it arrives.
@ Why do threads not speed up pure Python maths? | The GIL lets one thread run Python code at a time | Threads are always slower | Maths cannot be split | Python has no threads || Use processes for that kind of work.
@ Best choice for 500 API calls? | asyncio or threads | One loop | ProcessPool with 500 processes | A GPU || The time is spent waiting.
@ await means | Pause here and let other tasks run | Stop the program | Start a process | Block everything || Control returns when the result is ready.

=== py-memory | Memory: references, copies and garbage | 10 | memory, reference counting, garbage collection, shallow copy, deep copy, slots
> Python frees an object when nothing points to it any more.
& vs: Shallow copy: new outer list; same inner lists; change inside shows in both | Deep copy: new outer list; new inner lists; fully separate
Each object counts how many names and containers point to it. When the count reaches zero, the memory is freed. Objects that point at each other in a loop are cleaned up by the **garbage collector**.

A list of a million Python integers holds a million pointers plus the objects. A NumPy array holds only the raw numbers, so it is several times smaller.
~~~
import sys, copy
import numpy as np
a = [1, 2]; b = a
print("references:", sys.getrefcount(a) - 1)

table = [[1, 2], [3, 4]]
shallow, deep = table.copy(), copy.deepcopy(table)
table[0][0] = 99
print(shallow[0][0], deep[0][0])

n = 100_000
lst = list(range(n))
print("list ", (sys.getsizeof(lst) + sum(map(sys.getsizeof, lst))) // 1024, "KB")
print("numpy", np.arange(n, dtype=np.int32).nbytes // 1024, "KB")
print("generator", sys.getsizeof(i for i in range(n)), "bytes")

class Slim:
    __slots__ = ("x", "y")         # no per-object dictionary
    def __init__(self, x, y): self.x, self.y = x, y
print(hasattr(Slim(1, 2), "__dict__"))
~~~
! «del x» removes the name, not always the object. If a list or a cache still points to it, the memory stays in use.
* no more references → freed
* copy() is shallow, ==deepcopy== goes all the way
* NumPy: raw numbers, much smaller
* generators keep one item at a time
* big data? use smaller dtypes, read in chunks
? Your notebook keeps running out of memory. What do you try? || I check which objects are large, delete ones I no longer need, and look for hidden references such as old outputs or lists of DataFrames. Then I use smaller types, load only needed columns, process in chunks, and avoid making several copies of the same data.
@ After a shallow copy, changing an inner list | Shows in both copies | Shows only in the original | Raises an error | Deletes the copy || Both outer lists point to the same inner list.
@ Why is a NumPy array smaller than a list? | It stores raw numbers with no object around each | It compresses data | It keeps only unique values | It uses the disk || A list stores pointers to full Python objects.
@ del x always | Removes the name x | Frees the object at once | Clears the variable's type | Empties a list || The object goes only when no references remain.

=== py-algos | Classic patterns: search, pointers, heaps | 11 | algorithms, binary search, two pointers, sliding window, heap, stack, queue
> A handful of patterns solves most coding puzzles. Learn to spot which one fits.
& grid: you see, think of | sorted data, binary search | pair or triple in sorted list, two pointers | longest or best run, sliding window | top k or next smallest, heap | matching brackets or undo, stack | shortest path or levels, queue
**Binary search** halves the range each time, so a billion items take about 30 checks. A **sliding window** moves a start and an end along the data and never goes back, which turns n squared into n.
~~~
from collections import deque
import heapq

def search(xs, target):                      # binary search
    lo, hi = 0, len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target: return mid
        if xs[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1
print(search([1, 4, 7, 9, 12], 9))

def longest_unique(s):                       # sliding window
    seen, start, best = {}, 0, 0
    for i, c in enumerate(s):
        if seen.get(c, -1) >= start: start = seen[c] + 1
        seen[c] = i; best = max(best, i - start + 1)
    return best
print(longest_unique("abcabcbb"))

print(heapq.nlargest(2, [5, 1, 9, 3]))       # top k with a heap

def balanced(s):                             # stack
    pairs, st = {")": "(", "]": "["}, []
    for c in s:
        if c in "([": st.append(c)
        elif c in pairs and (not st or st.pop() != pairs[c]): return False
    return not st
print(balanced("([])"), balanced("(]"))

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}
def steps(a, b):                             # shortest path with a queue
    q, seen = deque([(a, 0)]), {a}
    while q:
        node, d = q.popleft()
        if node == b: return d
        for n in graph[node]:
            if n not in seen: seen.add(n); q.append((n, d + 1))
print(steps("A", "D"))
~~~
! In binary search, check the ends: an empty list, one item, and a target smaller or larger than everything.
* sorted → ==binary search==, O(log n)
* best run → sliding window, O(n)
* top k → heap, O(n log k)
* stack: last in first out. queue: first in first out
* say the simple solution first, then improve it
? How do you find the k largest of a billion numbers that do not fit in memory? || Read them one at a time and keep a min-heap of size k. If a new number beats the smallest in the heap, replace it. Memory stays at k numbers and the time is n log k, with a single pass over the data.
@ Binary search needs the data to be | Sorted | Unique | Short | Numeric only || Otherwise you cannot know which half to drop.
@ Which structure checks matching brackets? | Stack | Queue | Heap | Set || The most recent open bracket must close first.
@ Finding the shortest path in an unweighted graph uses | A queue (breadth first) | A stack (depth first) | A heap of names | Binary search || It explores level by level, so the first arrival is shortest.
`);
