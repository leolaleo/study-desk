/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== f-assign | bug | 1 | py-functions | The answer that stays inside
«double(x)» should give back twice x. It gives None. Repair it.
--- hints
What does a function give back without return?
The result is worked out but not handed out.
One word is missing.
--- start
def double(x):
    y = x * 2
--- sol
def double(x):
    y = x * 2
    return y
--- tests
double(4) == 8 ## twice
double(0) == 0 ## zero

=== f-strnum | bug | 1 | py-casting | 2 plus 3 is 23
«add(a, b)» gets two texts such as "2" and "3" and should give the number 5. Repair it.
--- hints
What does + do with texts?
It glues them.
Make numbers first.
--- start
def add(a, b):
    return a + b
--- sol
def add(a, b):
    return int(a) + int(b)
--- tests
add("2", "3") == 5 ## numbers
add("10", "-4") == 6 ## a minus

=== f-eq | bug | 1 | py-operators | One sign too few
«is_adult(age)» should be True from 18 on. With exactly 18 it says False. Repair it.
--- hints
What happens at the border?
> means: really more.
“From 18 on” includes 18.
--- start
def is_adult(age):
    return age > 18
--- sol
def is_adult(age):
    return age >= 18
--- tests
is_adult(18) is True ## the birthday
is_adult(17) is False ## not yet
is_adult(40) is True ## long since

=== f-range | bug | 1 | py-range | The last day is missing
«days(n)» should give 1 to n. Repair it.
--- hints
Look at days(3).
range stops before the end.
Add 1.
--- start
def days(n):
    return list(range(1, n))
--- sol
def days(n):
    return list(range(1, n + 1))
--- tests
days(3) == [1, 2, 3] ## three days
days(1) == [1] ## one day

=== f-default | bug | 2 | py-args | The basket of strangers
«put(item, basket)» should begin with an empty basket if none is given. But the second customer finds the things of the first. Repair it.
--- hints
The starting value is made only once, when the function is defined.
Take None as a starting value.
Make the list inside.
--- start
def put(item, basket=[]):
    basket.append(item)
    return basket
--- sol
def put(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket
--- tests
(put("tea"), put("milk"))[1] == ["milk"] ## a fresh basket
put("x", ["a"]) == ["a", "x"] ## an own basket

=== f-remove | bug | 2 | py-lists | Not all of them are gone
«clean(nums)» should remove all zeros. With [0, 0, 1] one stays. Repair it.
--- hints
Something is removed from the list that is being walked through.
Then everything moves up, and the loop skips one.
Build a new list.
--- start
def clean(nums):
    for n in nums:
        if n == 0:
            nums.remove(n)
    return nums
--- sol
def clean(nums):
    return [n for n in nums if n != 0]
--- tests
clean([0, 0, 1]) == [1] ## two side by side
clean([1, 2]) == [1, 2] ## nothing to do
clean([0, 0, 0]) == [] ## only zeros

=== f-isnot | bug | 1 | py-none | Zero degrees
«show(t)» should return "no data" only for None, otherwise the number as text. For 0 it says "no data". Repair it.
--- hints
What counts as False?
0, "", [] and None.
Ask exactly for None.
--- start
def show(t):
    if not t:
        return "no data"
    return str(t)
--- sol
def show(t):
    if t is None:
        return "no data"
    return str(t)
--- tests
show(0) == "0" ## freezing
show(None) == "no data" ## broken sensor
show(-3) == "-3" ## colder

=== f-floatkey | bug | 1 | py-floats | 0.1 + 0.2
«same(a, b)» should say whether two prices are equal. same(0.1 + 0.2, 0.3) says no. Repair it.
--- hints
Print 0.1 + 0.2.
Computers store fractions with tiny errors.
math.isclose, or round to cents.
--- start
def same(a, b):
    return a == b
--- sol
import math
def same(a, b):
    return math.isclose(a, b, abs_tol=0.001)
--- tests
same(0.1 + 0.2, 0.3) is True ## a tiny error
same(1.0, 1.01) is False ## a cent apart
same(0.0, 0.0) is True ## both zero

=== f-shadow | bug | 2 | py-scope | The sum that forgets
«total» should add up all prices. Python says: “cannot access local variable”. Repair it so that calling twice works as well.
--- hints
s is set nowhere inside.
A name that is changed inside belongs to the function.
Begin with s = 0 inside.
--- start
s = 0
def total(prices):
    for p in prices:
        s = s + p
    return s
--- sol
def total(prices):
    s = 0
    for p in prices:
        s = s + p
    return s
--- tests
total([1, 2, 3]) == 6 ## added up
(total([5]), total([5]))[1] == 5 ## the second time as well

=== f-elseloop | bug | 2 | py-loops | Found too quickly
«has(names, x)» should say whether x is in the list. It only ever looks at the first. Repair it.
--- hints
When does it say False?
After the first name that does not fit.
“Not there” is known only at the end.
--- start
def has(names, x):
    for n in names:
        if n == x:
            return True
        else:
            return False
--- sol
def has(names, x):
    for n in names:
        if n == x:
            return True
    return False
--- tests
has(["a", "b"], "b") is True ## the second
has(["a"], "z") is False ## not there
has([], "a") is False ## empty list

=== f-sortret | bug | 1 | py-sort | The list that became nothing
«ranking(x)» should give a sorted copy. It gives None. Repair it.
--- hints
.sort() sorts in place.
It gives back None.
sorted() gives a new list.
--- start
def ranking(x):
    return x.sort()
--- sol
def ranking(x):
    return sorted(x)
--- tests
ranking([3, 1, 2]) == [1, 2, 3] ## in order
(lambda a: (ranking(a), a)[1])([2, 1]) == [2, 1] ## the old list stays

=== f-tupleone | bug | 1 | py-tuples | A tuple that is none
«pack(x)» should return a tuple with one thing. type says int. Repair it.
--- hints
Brackets alone only group.
The comma makes the tuple.
(x,)
--- start
def pack(x):
    return (x)
--- sol
def pack(x):
    return (x,)
--- tests
pack(5) == (5,) ## one thing
len(pack("abc")) == 1 ## not three letters

=== f-strip | bug | 1 | py-strmethods | The spaces are still there
«tidy(s)» should remove spaces at the ends. Nothing happens. Repair it.
--- hints
Texts cannot be changed.
strip gives a new text.
Take it with you.
--- start
def tidy(s):
    s.strip()
    return s
--- sol
def tidy(s):
    return s.strip()
--- tests
tidy("  tea ") == "tea" ## both ends
tidy("a b") == "a b" ## in the middle it stays

=== f-dictloop | bug | 2 | py-dicts | The dictionary changed its size
«drop_empty(d)» should remove pairs with None. Python stops: “dictionary changed size during iteration”. Repair it.
--- hints
Do not delete while walking through.
Build a new dictionary.
{k: v for ... if ...}
--- start
def drop_empty(d):
    for k in d:
        if d[k] is None:
            del d[k]
    return d
--- sol
def drop_empty(d):
    return {k: v for k, v in d.items() if v is not None}
--- tests
drop_empty({"a": 1, "b": None}) == {"a": 1} ## one goes
drop_empty({"a": 0}) == {"a": 0} ## zero stays
drop_empty({}) == {} ## empty

=== f-latebind | bug | 3 | py-lambda | All buttons do the same
«buttons(n)» should give n functions: the first returns 0, the second 1 ... All return the last number. Repair it.
--- hints
When does the function look at i? When it is called.
Then the loop is long over.
A starting value is fixed at once: lambda i=i: i.
--- start
def buttons(n):
    return [lambda: i for i in range(n)]
--- sol
def buttons(n):
    return [lambda i=i: i for i in range(n)]
--- tests
[f() for f in buttons(3)] == [0, 1, 2] ## each its own
buttons(0) == [] ## none

=== f-recbase | bug | 2 | py-recursion | It never comes back
«total(L)» adds up a list by calling itself. It stops with “maximum recursion depth exceeded”. Repair it.
--- hints
When may it stop?
An empty list has the sum 0.
Ask this first.
--- start
def total(L):
    return L[0] + total(L[1:]) if L else total(L)
--- sol
def total(L):
    return L[0] + total(L[1:]) if L else 0
--- tests
total([1, 2, 3]) == 6 ## three numbers
total([]) == 0 ## nothing

=== f-exceptall | bug | 2 | py-try | The swallowed mistake
«ratio(a, b)» should return None when dividing by 0. But with ratio("x", 2) a TypeError should be raised, not None. Repair it.
--- hints
except: catches everything.
Name the one you expect.
ZeroDivisionError.
--- start
def ratio(a, b):
    try:
        return a / b
    except:
        return None
--- sol
def ratio(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
--- tests
ratio(6, 3) == 2 ## normal
ratio(1, 0) is None ## expected
(lambda ns: (exec("try:\n f('x', 2)\n r = 'silent'\nexcept TypeError:\n r = 'loud'", ns), ns["r"])[1])({"f": ratio}) == "loud" ## real mistakes are heard

=== f-closefile | bug | 2 | py-files | Read twice, empty the second time
«facts(f)» gets an open file and should return (number of lines, number of letters in all). The letters are always 0. Repair it.
--- hints
A file has a bookmark.
After reading once it stands at the end.
Read it once and keep the text.
--- start
def facts(f):
    n = len(f.readlines())
    return n, len(f.read())
--- sol
def facts(f):
    text = f.read()
    return len(text.splitlines()), len(text)
--- tests
facts(__import__("io").StringIO("ab\ncd\n")) == (2, 6) ## two lines
facts(__import__("io").StringIO("")) == (0, 0) ## empty

=== f-gen2 | bug | 2 | py-generators | The mean of nothing
«mean(gen)» gets a generator. It always stops with “division by zero” or counts 0. Repair it.
--- hints
sum uses up the generator.
Then nothing is left to count.
Make a list first.
--- start
def mean(gen):
    s = sum(gen)
    return s / sum(1 for _ in gen)
--- sol
def mean(gen):
    x = list(gen)
    return sum(x) / len(x)
--- tests
mean(i for i in (2, 4)) == 3 ## from a stream
mean([5]) == 5 ## a list works too

=== f-classattr | bug | 2 | py-oop | One diary for all
Each «Diary» should have its own notes. All share the same list. Repair it.
--- hints
notes stands in the class, not in the object.
Move it into __init__.
self.notes = []
--- start
class Diary:
    notes = []
    def write(self, t):
        self.notes.append(t)
        return self.notes
--- sol
class Diary:
    def __init__(self):
        self.notes = []
    def write(self, t):
        self.notes.append(t)
        return self.notes
--- tests
(Diary().write("a"), Diary().write("b"))[1] == ["b"] ## her own
(lambda d: (d.write(1), d.write(2))[1])(Diary()) == [1, 2] ## it grows

=== f-utf | bug | 2 | py-unicode | Straße and strasse
«same(a, b)» should compare names without caring about capital letters, also German ones. "Straße" and "STRASSE" are not seen as equal. Repair it.
--- hints
lower() does not change ß.
There is a stronger tool.
casefold().
--- start
def same(a, b):
    return a.lower() == b.lower()
--- sol
def same(a, b):
    return a.casefold() == b.casefold()
--- tests
same("Straße", "STRASSE") is True ## the sharp s
same("Ana", "ANA") is True ## simple
same("Ana", "Anna") is False ## another name

=== f-pathjoin | bug | 1 | p-paths | The missing slash
«place(folder, name)» should give "data/a.csv", also if the folder already ends with a slash. Repair it.
--- hints
Look at place("data", "a.csv").
Path puts the slash in by itself.
as_posix() gives a text with /.
--- start
def place(folder, name):
    return folder + name
--- sol
from pathlib import PurePosixPath
def place(folder, name):
    return str(PurePosixPath(folder) / name)
--- tests
place("data", "a.csv") == "data/a.csv" ## slash added
place("data/", "a.csv") == "data/a.csv" ## not twice

=== f-datefmt | bug | 2 | py-datetime | 3 April or 4 March?
«read(t)» gets days written as day/month/year. "03/04/2026" should be 3 April. Repair it. Return (month, day).
--- hints
%m is the month, %d the day.
Which comes first in the text?
Swap them.
--- start
from datetime import datetime
def read(t):
    d = datetime.strptime(t, "%m/%d/%Y")
    return d.month, d.day
--- sol
from datetime import datetime
def read(t):
    d = datetime.strptime(t, "%d/%m/%Y")
    return d.month, d.day
--- tests
read("03/04/2026") == (4, 3) ## 3 April
read("25/12/2026") == (12, 25) ## Christmas

=== f-sortedtext | bug | 1 | py-sort | 10 comes before 9
«order(files)» should sort names such as "day9", "day10" by number. Repair it.
--- hints
Texts are compared sign by sign.
"1" is smaller than "9".
Sort with a key that is a number.
--- start
def order(files):
    return sorted(files)
--- sol
def order(files):
    return sorted(files, key=lambda f: int(f[3:]))
--- tests
order(["day10", "day9", "day1"]) == ["day1", "day9", "day10"] ## by number
order([]) == [] ## empty

=== f-copydeep | bug | 2 | py-copying | The template is spoiled
«fill(template)» should return a copy with rows[0] = "x". The template is changed as well. Repair it.
--- hints
copy() copies only the outer box.
The list inside is shared.
copy.deepcopy.
--- start
def fill(template):
    t = template.copy()
    t["rows"][0] = "x"
    return t
--- sol
import copy
def fill(template):
    t = copy.deepcopy(template)
    t["rows"][0] = "x"
    return t
--- tests
fill({"rows": ["a"]}) == {"rows": ["x"]} ## filled in
(lambda t: (fill(t), t)[1])({"rows": ["a"]}) == {"rows": ["a"]} ## the template stays

=== f-chain | bug | 2 | px-chain | Or what?
«weekend(day)» should be True for "sat" and "sun". It is always true. Repair it.
--- hints
Read it aloud: day is "sat", or "sun".
A text that is not empty counts as True.
in ("sat", "sun")
--- start
def weekend(day):
    return bool(day == "sat" or "sun")
--- sol
def weekend(day):
    return day in ("sat", "sun")
--- tests
weekend("mon") is False ## a working day
weekend("sun") is True ## Sunday
weekend("sat") is True ## Saturday

=== f-intdiv | bug | 1 | py-numbers | Half a page too few
«pages(n, per)» should say how many pages n photos need. For 10 photos at 4 per page it says 2. Repair it.
--- hints
// rounds down.
The rest needs a page as well.
math.ceil, or (n + per - 1) // per.
--- start
def pages(n, per):
    return n // per
--- sol
def pages(n, per):
    return (n + per - 1) // per
--- tests
pages(10, 4) == 3 ## two are left over
pages(8, 4) == 2 ## fits exactly
pages(0, 4) == 0 ## no photos

=== f-minempty | bug | 2 | py-aggregate | The best of nobody
«best(scores)» should return None for an empty list. Python stops with an error. Repair it.
--- hints
max of nothing does not exist.
max can take a default.
default=None
--- start
def best(scores):
    return max(scores)
--- sol
def best(scores):
    return max(scores, default=None)
--- tests
best([]) is None ## nobody played
best([3, 9]) == 9 ## nine
best([-5]) == -5 ## below zero

=== f-nan | bug | 2 | missing | The number that is not itself
«gaps(x)» should count how many values are missing (nan). It always says 0. Repair it.
--- hints
nan == nan is False.
Ask with a tool.
math.isnan, or v != v.
--- start
def gaps(x):
    return sum(v == float("nan") for v in x)
--- sol
import math
def gaps(x):
    return sum(math.isnan(v) for v in x)
--- tests
gaps([1.0, float("nan"), float("nan")]) == 2 ## two gaps
gaps([1.0]) == 0 ## none

=== f-pandasand | bug | 2 | d-filtering | Or between two columns
«pick(d)» should give the rows with a > 1 and b < 5. pandas says: “truth value is ambiguous”. Repair it.
--- hints
“and” wants one single yes or no.
For columns there is &.
Brackets around each condition.
--- start
def pick(d):
    return d[d["a"] > 1 and d["b"] < 5]
--- sol
def pick(d):
    return d[(d["a"] > 1) & (d["b"] < 5)]
--- tests
pick(__import__("pandas").DataFrame({"a": [1, 2, 3], "b": [1, 2, 9]})).values.tolist() == [[2, 2]] ## one row
len(pick(__import__("pandas").DataFrame({"a": [0], "b": [0]}))) == 0 ## none

=== f-groupnan | bug | 2 | pandas-groups | The customers without a city
«per_city(d)» should count rows per city, and rows without a city as "?". They disappear. Repair it.
--- hints
groupby leaves out missing keys.
Fill them first.
fillna("?")
--- start
def per_city(d):
    return d.groupby("city").size().to_dict()
--- sol
def per_city(d):
    return d.fillna({"city": "?"}).groupby("city").size().to_dict()
--- tests
per_city(__import__("pandas").DataFrame({"city": ["A", None, "A"]})) == {"?": 1, "A": 2} ## one unknown
per_city(__import__("pandas").DataFrame({"city": ["B"]})) == {"B": 1} ## all known

=== f-axis | bug | 1 | np-shapes | Mean of the wrong direction
«per_student(m)» gets a table: rows are students, columns are tests. It should give the mean of each student. Repair it.
--- hints
axis=0 goes down the columns.
axis=1 goes along the row.
Look at how many numbers come out.
--- start
def per_student(m):
    return m.mean(axis=0).tolist()
--- sol
def per_student(m):
    return m.mean(axis=1).tolist()
--- tests
per_student(__import__("numpy").array([[1, 3], [5, 5], [0, 2]])) == [2, 5, 1] ## three students
per_student(__import__("numpy").array([[4, 4]])) == [4] ## one

=== f-view | bug | 2 | numpy | The slice that writes back
«first_zero(a)» should return the first two values with the first set to 0, without touching a. a is changed. Repair it.
--- hints
A slice of an array is a window, not a copy.
Whoever writes into the window writes into the house.
.copy()
--- start
def first_zero(a):
    b = a[:2]
    b[0] = 0
    return b
--- sol
def first_zero(a):
    b = a[:2].copy()
    b[0] = 0
    return b
--- tests
first_zero(__import__("numpy").array([5, 6, 7])).tolist() == [0, 6] ## right
(lambda a: (first_zero(a), a.tolist())[1])(__import__("numpy").array([5, 6, 7])) == [5, 6, 7] ## a stays

=== f-reshape | bug | 1 | np-shapes | One row or one column?
«column(x)» should turn a flat array into a table with one column (n rows). Repair it.
--- hints
scikit-learn wants rows and columns.
-1 means: work it out yourself.
reshape(-1, 1)
--- start
def column(x):
    return x.reshape(1, -1)
--- sol
def column(x):
    return x.reshape(-1, 1)
--- tests
column(__import__("numpy").array([1, 2, 3])).shape == (3, 1) ## three rows
column(__import__("numpy").array([7])).tolist() == [[7]] ## one

=== f-fittest | bug | 1 | scaling | Fitted on the test
«prepare(train, test)» should scale both with mean and spread of the training. It uses the test's own ones. Repair it. Return both as lists with 1 digit.
--- hints
What does the model know in real life? Only the training.
Work out m and s once.
Use them for both.
--- start
import numpy as np
def prepare(train, test):
    f = lambda x: ((np.array(x) - np.mean(x)) / np.std(x)).round(1).tolist()
    return f(train), f(test)
--- sol
import numpy as np
def prepare(train, test):
    m, s = np.mean(train), np.std(train)
    f = lambda x: ((np.array(x) - m) / s).round(1).tolist()
    return f(train), f(test)
--- tests
prepare([0, 10], [20, 30]) == ([-1.0, 1.0], [3.0, 5.0]) ## the test is really larger
prepare([0, 10], [5]) == ([-1.0, 1.0], [0.0]) ## one single value

=== f-argmaxlabel | bug | 2 | multiclass | The place is not the name
«predict(p, classes)» should give the name of the most likely class for each row. It gives numbers. Repair it.
--- hints
argmax gives a place.
The names are in classes.
classes[place]
--- start
import numpy as np
def predict(p, classes):
    return np.argmax(p, axis=1).tolist()
--- sol
import numpy as np
def predict(p, classes):
    return [classes[i] for i in np.argmax(p, axis=1)]
--- tests
predict([[0.1, 0.9], [0.8, 0.2]], ["cat", "dog"]) == ["dog", "cat"] ## names
predict([[1.0]], ["only"]) == ["only"] ## one class

=== f-sigmoid | bug | 2 | b-sigmoid | Far too large a number
«sigmoid(x)» stops with “math range error” for x = -1000. Repair it. The answer should be 0.0.
--- hints
exp(1000) is too large.
For negative x use exp(x) / (1 + exp(x)).
Two cases.
--- start
from math import exp
def sigmoid(x):
    return 1 / (1 + exp(-x))
--- sol
from math import exp
def sigmoid(x):
    if x >= 0:
        return 1 / (1 + exp(-x))
    return exp(x) / (1 + exp(x))
--- tests
sigmoid(-1000) == 0.0 ## no crash
sigmoid(0) == 0.5 ## the middle
sigmoid(1000) == 1.0 ## the top

=== f-logzero | bug | 2 | m-logloss | The logarithm of nothing
«logloss(y, p)» crashes when p is exactly 0 or 1. Repair it: keep p between 1e-15 and 1 - 1e-15. 3 digits.
--- hints
log(0) does not exist.
min and max keep p inside.
Do it before the logarithm.
--- start
from math import log
def logloss(y, p):
    return round(-sum(a * log(b) + (1 - a) * log(1 - b) for a, b in zip(y, p)) / len(y), 3)
--- sol
from math import log
def logloss(y, p):
    p = [min(max(b, 1e-15), 1 - 1e-15) for b in p]
    return round(-sum(a * log(b) + (1 - a) * log(1 - b) for a, b in zip(y, p)) / len(y), 3)
--- tests
logloss([1, 0], [1, 0]) == 0.0 ## perfect
logloss([1], [0.5]) == 0.693 ## no idea
logloss([1], [0]) == 34.539 ## very sure and wrong

=== f-ratesign | bug | 1 | gradients | The wrong way down
«step(w, slope, rate)» should make the loss smaller. It grows. Repair it.
--- hints
The slope points uphill.
We want to go down.
Minus.
--- start
def step(w, slope, rate):
    return w + rate * slope
--- sol
def step(w, slope, rate):
    return w - rate * slope
--- tests
step(5, 2, 0.5) == 4 ## uphill to the right, so go left
step(5, -2, 0.5) == 6 ## the other way
step(5, 0, 1) == 5 ## at the bottom

=== f-zerograd | bug | 2 | pytorch | The slopes add up
«train(xs, rate)» minimises (w - x)² one x after the other, starting at w = 0. The slope of earlier steps is never cleared. Repair it. 3 digits.
--- hints
g += adds to the old slope.
It must begin at 0 in each step.
In PyTorch this is optimizer.zero_grad().
--- start
def train(xs, rate):
    w = g = 0
    for x in xs:
        g += 2 * (w - x)
        w -= rate * g
    return round(w, 3)
--- sol
def train(xs, rate):
    w = 0
    for x in xs:
        g = 2 * (w - x)
        w -= rate * g
    return round(w, 3)
--- tests
train([1, 1], 0.5) == 1 ## there in one step
train([1, 1, 1], 0.25) == 0.875 ## closer and closer
train([], 0.1) == 0 ## no data

=== f-evalmode | bug | 2 | dl-regularise | Dropout in the exam
«forward(x, training)» should only switch values off during training. It does it always. Repair it (every second value goes, the rest doubles).
--- hints
Look at who uses the word training.
Nobody.
if not training: return x
--- start
def forward(x, training):
    return [v * 2 if i % 2 == 0 else 0 for i, v in enumerate(x)]
--- sol
def forward(x, training):
    if not training:
        return list(x)
    return [v * 2 if i % 2 == 0 else 0 for i, v in enumerate(x)]
--- tests
forward([1, 2, 3], False) == [1, 2, 3] ## everything is there
forward([1, 2, 3], True) == [2, 0, 6] ## every second one

=== f-softaxis | bug | 2 | losses-dl | Percent in the wrong direction
«soft(S)» should give each row probabilities with the sum 1. The columns add up to 1 instead. Repair it. 2 digits.
--- hints
Which sum is taken?
axis=1, with keepdims.
Check: each row together 1.
--- start
import numpy as np
def soft(S):
    e = np.exp(np.array(S, float))
    return (e / e.sum(axis=0)).round(2).tolist()
--- sol
import numpy as np
def soft(S):
    e = np.exp(np.array(S, float))
    return (e / e.sum(axis=1, keepdims=True)).round(2).tolist()
--- tests
soft([[0, 0], [5, 5]]) == [[0.5, 0.5], [0.5, 0.5]] ## each row by itself
soft([[1, 1, 1, 1]]) == [[0.25] * 4] ## four

=== f-stopword | bug | 1 | nx-stopw | “Not good” becomes “good”
«clean(t)» removes small words. The mood of the text turns round. Repair it: “not” must stay.
--- hints
Look at the list of small words.
One of them is important.
Take it out.
--- start
def clean(t):
    return [w for w in t.lower().split() if w not in {"the", "is", "a", "not"}]
--- sol
def clean(t):
    return [w for w in t.lower().split() if w not in {"the", "is", "a"}]
--- tests
clean("The film is not good") == ["film", "not", "good"] ## the no stays
clean("a the is") == [] ## only small words

=== f-tokenlimit | bug | 2 | chunking | The question was cut off
«prompt(doc, q, limit)» puts text and question together and cuts at «limit» words. The question at the end is lost. Repair it: only the text may become shorter.
--- hints
How many words does the question need?
What is left belongs to the text.
Cut first, then put together.
--- start
def prompt(doc, q, limit):
    return " ".join((doc + " " + q).split()[:limit])
--- sol
def prompt(doc, q, limit):
    room = max(limit - len(q.split()), 0)
    return " ".join(doc.split()[:room] + q.split())
--- tests
prompt("a b c d e", "why ?", 4) == "a b why ?" ## the question stays
prompt("a", "why ?", 10) == "a why ?" ## enough room
prompt("a b c", "x y", 2) == "x y" ## no room for text

=== f-retrywrong | bug | 2 | rx-timeouts | Knocking for ever
«fetch(load, tries)» should try at most «tries» times and then return None. If the last try fails, the error comes through. Repair it.
--- hints
range(tries) is right.
What happens in the last round?
It is raised on purpose. Take this out.
--- start
def fetch(load, tries):
    for i in range(tries):
        try:
            return load()
        except OSError:
            if i == tries - 1:
                raise
--- sol
def fetch(load, tries):
    for i in range(tries):
        try:
            return load()
        except OSError:
            continue
    return None
--- tests
fetch(lambda: 5, 3) == 5 ## at once
(lambda n: fetch(lambda: (n.append(1), open("/no/such/file"))[1], 3) is None and len(n) == 3)([]) ## three times, then None

=== f-secret | bug | 1 | p-secrets1 | The key in the diary
«log(event)» writes a dictionary as text. The password is written along. Repair it: the value of "password" becomes "***".
--- hints
Make a copy first.
Only replace if the key is there.
{**event, ...} makes a new one.
--- start
def log(event):
    return str(event)
--- sol
def log(event):
    e = {k: "***" if k == "password" else v for k, v in event.items()}
    return str(e)
--- tests
log({"user": "ana", "password": "x1"}) == "{'user': 'ana', 'password': '***'}" ## hidden
log({"user": "tom"}) == "{'user': 'tom'}" ## nothing to hide
(lambda d: (log(d), d["password"])[1])({"password": "p"}) == "p" ## the original stays

=== f-idem | bug | 2 | rx-idemkey | Paid twice
«pay(done, key, eur)» is sometimes called twice with the same key because the line was bad. The money must only count once. Repair it. done is a dictionary key to amount. Return the sum of all.
--- hints
Is the key already there?
Then do nothing.
setdefault only writes if it is new.
--- start
def pay(done, key, eur):
    done[key] = done.get(key, 0) + eur
    return sum(done.values())
--- sol
def pay(done, key, eur):
    done.setdefault(key, eur)
    return sum(done.values())
--- tests
(lambda d: (pay(d, "a", 5), pay(d, "a", 5))[1])({}) == 5 ## once
(lambda d: (pay(d, "a", 5), pay(d, "b", 3))[1])({}) == 8 ## two different ones

=== f-percentpoint | bug | 1 | tx-absrel | 2 percent or 2 points?
«change(old, new)» gets two shares in percent, such as 4 and 6, and should say by how many percent it grew. It gives 2. Repair it.
--- hints
4 to 6: that is half as much again.
Divide by the old value.
times 100.
--- start
def change(old, new):
    return new - old
--- sol
def change(old, new):
    return (new - old) / old * 100
--- tests
change(4, 6) == 50 ## half as much again
change(10, 5) == -50 ## half
change(8, 8) == 0 ## the same

=== f-avgrate | bug | 2 | d-weightedavg | The mean of the shops
«rate(shops)» gets (sales, visitors) per shop and should give the overall share in percent. It takes the mean of the shares. Repair it. 1 digit.
--- hints
A shop with 10 visitors counts as much as one with 1,000.
Add up first.
Then divide once.
--- start
def rate(shops):
    return round(sum(s / v for s, v in shops) / len(shops) * 100, 1)
--- sol
def rate(shops):
    return round(sum(s for s, _ in shops) / sum(v for _, v in shops) * 100, 1)
--- tests
rate([(5, 10), (10, 1000)]) == 1.5 ## 15 of 1010
rate([(1, 4)]) == 25.0 ## one shop

=== f-survivor | bug | 2 | sampling-bias | Only the ones that are left
«mean_life(items)» gets (days, broken) and should give the mean life of broken ones only, but None if fewer than half are broken, because the number then deceives. It ignores this. Repair it.
--- hints
Count the broken ones.
Fewer than half? Then None.
Mean only over broken ones.
--- start
def mean_life(items):
    b = [d for d, broken in items if broken]
    return sum(b) / len(b)
--- sol
def mean_life(items):
    b = [d for d, broken in items if broken]
    if len(b) * 2 < len(items):
        return None
    return sum(b) / len(b)
--- tests
mean_life([(10, True), (20, True), (99, False)]) == 15 ## most are broken
mean_life([(3, True), (99, False), (99, False)]) is None ## too early to say

=== f-seedloop | bug | 2 | zx-seedrepro | The same dice in every round
«rolls(n)» should give n throws that differ but are the same tomorrow. All n are equal. Repair it (seed 1).
--- hints
Where is the seed set?
In every round anew.
Once before the loop.
--- start
import random
def rolls(n):
    r = []
    for _ in range(n):
        random.seed(1)
        r.append(random.randint(1, 6))
    return r
--- sol
import random
def rolls(n):
    random.seed(1)
    return [random.randint(1, 6) for _ in range(n)]
--- tests
len(set(rolls(20))) > 1 ## different ones
rolls(5) == rolls(5) ## the same tomorrow

=== f-joinmany | bug | 2 | dx-merge-check | Suddenly more rows
«join(orders, people)» should give exactly one row per order. A person stands twice in people. Repair it: keep the first entry per id.
--- hints
Which side has doubles?
people.drop_duplicates("id").
Then merge.
--- start
def join(orders, people):
    return orders.merge(people, on="id", how="left")
--- sol
def join(orders, people):
    return orders.merge(people.drop_duplicates("id"), on="id", how="left")
--- tests
len(join(__import__("pandas").DataFrame({"id": [1, 1]}), __import__("pandas").DataFrame({"id": [1, 1], "n": ["a", "a"]}))) == 2 ## as many as orders
join(__import__("pandas").DataFrame({"id": [2]}), __import__("pandas").DataFrame({"id": [1], "n": ["a"]})).shape == (1, 2) ## unknown person stays

=== f-datestr | bug | 1 | dates-data | 9 is later than 10
«latest(days)» gets texts such as "9/1/2026" (day/month/year) and should return the latest day as text. It compares texts. Repair it.
--- hints
"9..." is larger than "10..." as text.
Compare dates.
key=lambda t: datetime.strptime(...)
--- start
def latest(days):
    return max(days)
--- sol
from datetime import datetime
def latest(days):
    return max(days, key=lambda t: datetime.strptime(t, "%d/%m/%Y"))
--- tests
latest(["9/1/2026", "10/1/2026"]) == "10/1/2026" ## the tenth
latest(["31/1/2026", "1/2/2026"]) == "1/2/2026" ## February

=== f-inplace | bug | 1 | d-copywarn | Changed, but not kept
«tidy(d)» should return the table sorted by eur without rows with gaps. Nothing happens. Repair it. Return the eur column as a list.
--- hints
dropna gives a new table.
sort_values too.
Take the result with you.
--- start
def tidy(d):
    d.dropna()
    d.sort_values("eur")
    return d["eur"].tolist()
--- sol
def tidy(d):
    d = d.dropna()
    d = d.sort_values("eur")
    return d["eur"].tolist()
--- tests
tidy(__import__("pandas").DataFrame({"eur": [3.0, None, 1.0]})) == [1.0, 3.0] ## clean and in order
tidy(__import__("pandas").DataFrame({"eur": [2.0]})) == [2.0] ## one row

=== f-mutwhile | bug | 2 | py-while | The countdown that never ends
«halve(x)» should return all values from x down to above 1, each half of the one before. It runs for ever. Repair it.
--- hints
What changes in the loop?
Nothing: x stays the same.
x = x / 2
--- start
def halve(x):
    r = []
    while x > 1 and len(r) < 1000:
        r.append(x)
        x / 2
    return r
--- sol
def halve(x):
    r = []
    while x > 1:
        r.append(x)
        x = x / 2
    return r
--- tests
halve(8) == [8, 4, 2] ## three
halve(1) == [] ## nothing

=== f-booladd | bug | 1 | py-bool | How many are there?
«count(people)» should count people older than 30. It gives True. Repair it.
--- hints
any says whether there is one.
Count the yes answers.
sum(...)
--- start
def count(people):
    return any(a > 30 for a in people)
--- sol
def count(people):
    return sum(a > 30 for a in people)
--- tests
count([25, 35, 45]) == 2 ## two
count([1]) == 0 ## none
count([31, 32, 33]) == 3 ## all

=== f-returnloop | bug | 1 | py-comprehend | Only the first word
«caps(words)» should return all words in capital letters. It returns only one. Repair it.
--- hints
Where does return stand?
In the loop it ends everything at once.
Collect first.
--- start
def caps(words):
    for w in words:
        return [w.upper()]
--- sol
def caps(words):
    return [w.upper() for w in words]
--- tests
caps(["a", "b"]) == ["A", "B"] ## both
caps([]) == [] ## none

=== f-gridcopy | bug | 2 | py-lists | All rows move together
«empty(r, c)» should give r independent rows with c zeros. If you change one, all change. Repair it.
--- hints
[[0] * c] * r repeats the same row.
Make a new row each time.
A list in a list with for.
--- start
def empty(r, c):
    return [[0] * c] * r
--- sol
def empty(r, c):
    return [[0] * c for _ in range(r)]
--- tests
(lambda g: (g[0].__setitem__(0, 9), g)[1])(empty(2, 2)) == [[9, 0], [0, 0]] ## only the first row
empty(1, 3) == [[0, 0, 0]] ## one row

=== f-pvalue | bug | 2 | tests-which | Twenty tests, one “hit”
«hits(ps)» gets p-values of many tests and should return the places that are still noticeable after Bonferroni (p < 0.05 / number). It uses 0.05 for all. Repair it.
--- hints
With 20 tests one looks good by chance.
Make the bar stricter.
0.05 / len(ps)
--- start
def hits(ps):
    return [i for i, p in enumerate(ps) if p < 0.05]
--- sol
def hits(ps):
    return [i for i, p in enumerate(ps) if p < 0.05 / len(ps)]
--- tests
hits([0.04, 0.5, 0.6, 0.001]) == [3] ## only one remains
hits([0.04]) == [0] ## one single test
hits([]) == [] ## none
`);
