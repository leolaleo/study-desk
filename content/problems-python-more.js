/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== t-greet | python | 1 | py-strings | A label for a parcel
Write «label(name, city)». It returns the text “To: ANA, Austin”: the name in capital letters, the city as it is.
--- hints
.upper() makes capital letters.
An f-string puts values into a text.
Mind the comma and the spaces.
--- sol
def label(name, city):
    return f"To: {name.upper()}, {city}"
--- tests
label("Ana", "Austin") == "To: ANA, Austin" ## as in the text
label("mei", "Houston") == "To: MEI, Houston" ## small letters

=== t-tip | python | 1 | py-numbers | The tip, rounded up
Write «pay(bill, tip)»: the bill plus «tip» percent, rounded up to the next whole dollar.
--- hints
15 percent of the bill is bill * 15 / 100.
math.ceil rounds up.
Round to 6 digits first, so tiny errors do not cost a dollar.
--- sol
import math
def pay(bill, tip):
    total = bill * (1 + tip / 100)
    return math.ceil(round(total, 6))
--- tests
pay(40, 15) == 46 ## exactly 46
pay(10, 0) == 10 ## no tip
pay(33, 10) == 37 ## 36.30 goes up

=== t-odd | python | 1 | py-bool | Left or right side of the street
Odd house numbers stand on the left, even ones on the right. Write «side(n)» that returns "left" or "right".
--- hints
n % 2 is the rest after dividing by 2.
The rest of odd numbers is 1.
1 counts as True.
--- sol
def side(n):
    return "left" if n % 2 else "right"
--- tests
side(7) == "left" ## odd
side(12) == "right" ## even
side(1) == "left" ## the first house

=== t-minutes | python | 1 | py-casting | The alarm says 1:30
A film length is written like "1:30" (hours:minutes). Write «minutes(text)» that returns the whole time in minutes.
--- hints
Cut the text at the colon with split.
You get two texts, not numbers.
int makes numbers out of them.
--- sol
def minutes(text):
    h, m = text.split(":")
    return int(h) * 60 + int(m)
--- tests
minutes("1:30") == 90 ## an hour and a half
minutes("0:07") == 7 ## a short one
minutes("2:00") == 120 ## exactly two hours

=== t-between | python | 1 | py-operators | Is it time for lunch?
Write «lunch(h)»: True if the hour h is from 12 up to but not including 14.
--- hints
Python lets you write a < b < c.
12 counts, 14 does not.
You do not need if: the comparison is already True or False.
--- sol
def lunch(h):
    return 12 <= h < 14
--- tests
lunch(12) is True ## it begins
lunch(13.5) is True ## in the middle
lunch(14) is False ## over

=== t-initials | python | 1 | py-strmethods | Initials for a cup
Write «initials(name)» that turns "ana maria lopez" into "A.M.L.".
--- hints
split cuts at the spaces.
w[0] is the first letter of a word.
Join the pieces without anything in between.
--- sol
def initials(name):
    return "".join(w[0].upper() + "." for w in name.split())
--- tests
initials("ana maria lopez") == "A.M.L." ## three names
initials("Tom") == "T." ## only one
initials("") == "" ## nobody

=== t-swap | python | 1 | py-tuples | Swap the first and the last
Write «swap(row)» that returns a new list in which the first and the last thing have changed places. Lists with fewer than two things stay as they are.
--- hints
Make a copy with list(row).
row[0] and row[-1] are the ends.
a, b = b, a swaps two things.
--- sol
def swap(row):
    r = list(row)
    if len(r) > 1:
        r[0], r[-1] = r[-1], r[0]
    return r
--- tests
swap([1, 2, 3]) == [3, 2, 1] ## the ends change
swap([5]) == [5] ## only one
(lambda a: (swap(a), a)[1])([1, 2]) == [1, 2] ## the old list stays

=== t-clamp | python | 1 | py-aggregate | The volume knob
Write «clamp(x, low, high)»: x, but never below «low» and never above «high».
--- hints
What if x is too small? Take the larger of x and low.
What if it is too large? Take the smaller one.
min and max inside each other are enough.
--- sol
def clamp(x, low, high):
    return max(low, min(x, high))
--- tests
clamp(130, 0, 100) == 100 ## too loud
clamp(-5, 0, 100) == 0 ## too quiet
clamp(42, 0, 100) == 42 ## fits

=== t-every | python | 1 | py-range | Water the plants every third day
Write «days(n, step)»: a list of the days 1 to n on which you water, beginning with day 1, every «step» days.
--- hints
range can take three numbers: start, stop, step.
The stop is not included.
list() makes a list of it.
--- sol
def days(n, step):
    return list(range(1, n + 1, step))
--- tests
days(10, 3) == [1, 4, 7, 10] ## every third
days(3, 1) == [1, 2, 3] ## daily
days(2, 5) == [1] ## only the first day

=== t-rows | python | 1 | py-nested | A chess board of text
Write «board(n)»: a list with n texts of n signs. Fields change between "#" and ".". The first sign is "#".
--- hints
Look at row + column: even or odd?
For each row, build a text from its columns.
"#." [0] is "#", "#."[1] is ".".
--- sol
def board(n):
    return ["".join("#."[(r + c) % 2] for c in range(n)) for r in range(n)]
--- tests
board(2) == ["#.", ".#"] ## small board
board(3) == ["#.#", ".#.", "#.#"] ## three rows
board(1) == ["#"] ## one field

=== t-while-half | python | 1 | py-while | How often can you fold?
A sheet has «cm» centimetres. You fold it in half until it is shorter than «small». Write «folds(cm, small)»: how often do you fold?
--- hints
Repeat as long as it is not small enough.
Halve and count.
If it is already small, the answer is 0.
--- sol
def folds(cm, small):
    n = 0
    while cm >= small:
        cm /= 2
        n += 1
    return n
--- tests
folds(30, 5) == 3 ## 15, 7.5, 3.75
folds(4, 5) == 0 ## already small
folds(8, 1) == 4 ## 4, 2, 1, 0.5

=== t-none | python | 1 | py-none | No answer is not zero
Write «mean_known(values)»: the mean of all values that are not None. If nothing is known, return None.
--- hints
Keep only the known values in a new list.
0 is a real value, so ask with “is not None”.
An empty list counts as False.
--- sol
def mean_known(values):
    k = [v for v in values if v is not None]
    return sum(k) / len(k) if k else None
--- tests
mean_known([4, None, 0]) == 2.0 ## zero counts
mean_known([None, None]) is None ## nothing known
mean_known([5]) == 5.0 ## one value

=== t-first-dup | python | 1 | py-sets | The first name that comes again
Write «again(names)»: the first name that has already appeared before. None if there is none.
--- hints
Remember what you have seen.
A set is quick at “have I seen this?”.
Ask first, then remember.
--- sol
def again(names):
    seen = set()
    for n in names:
        if n in seen:
            return n
        seen.add(n)
    return None
--- tests
again(["Ana", "Tom", "Ana", "Tom"]) == "Ana" ## Ana comes first
again(["a", "b"]) is None ## all different
again([]) is None ## empty

=== t-menu | python | 1 | py-dicts | The price list with a default
Write «price(menu, dish)»: the price from the dictionary, or 0 if the dish is not on it.
--- hints
menu[dish] stops with an error if it is missing.
get is more polite.
get can take a second value.
--- sol
def price(menu, dish):
    return menu.get(dish, 0)
--- tests
price({"tea": 3}, "tea") == 3 ## on the list
price({"tea": 3}, "cake") == 0 ## not on it
price({}, "x") == 0 ## empty list

=== t-longest | python | 1 | py-lambda | The longest word
Write «longest(text)»: the longest word. If two are equally long, the first one.
--- hints
split gives the words.
max can take a key: what should be compared?
max keeps the first of equal ones.
--- sol
def longest(text):
    return max(text.split(), key=len, default="")
--- tests
longest("a bird sings") == "sings" ## five letters
longest("one two") == "one" ## equally long, the first
longest("") == "" ## no words

=== t-merge-stock | python | 2 | py-dicts | Two stores, one stock
Write «together(a, b)»: two dictionaries with numbers of things. Add them up into a new one.
--- hints
Start with a copy of a.
Go through the pairs of b.
get(k, 0) helps if a thing is new.
--- sol
def together(a, b):
    r = dict(a)
    for k, n in b.items():
        r[k] = r.get(k, 0) + n
    return r
--- tests
together({"cup": 2}, {"cup": 3, "pen": 1}) == {"cup": 5, "pen": 1} ## added
together({}, {}) == {} ## both empty
(lambda a: (together(a, {"x": 1}), a)[1])({}) == {} ## the first stays as it was

=== t-invert | python | 2 | py-dicts | Who works in which team?
Write «teams(people)»: from {"Ana": "red", "Tom": "blue", "Mei": "red"} make {"red": ["Ana", "Mei"], "blue": ["Tom"]}. Names in the order in which they come.
--- hints
The team becomes the key.
Under each key lies a list.
setdefault makes an empty list if there is none.
--- sol
def teams(people):
    r = {}
    for name, team in people.items():
        r.setdefault(team, []).append(name)
    return r
--- tests
teams({"Ana": "red", "Tom": "blue", "Mei": "red"}) == {"red": ["Ana", "Mei"], "blue": ["Tom"]} ## two teams
teams({}) == {} ## nobody

=== t-csv | python | 2 | py-files | Sum a column of a CSV text
Write «total(text, col)»: the text is a CSV with a heading line. Return the sum of the column «col» as a float.
--- hints
csv.DictReader gives a dictionary for each row.
It wants a file or a list of lines: splitlines.
Everything in a CSV is text at first.
--- sol
import csv
def total(text, col):
    rows = csv.DictReader(text.splitlines())
    return sum(float(r[col]) for r in rows)
--- tests
total("item,eur\ncup,6\nlamp,30.5", "eur") == 36.5 ## two rows
total('item,eur\n"cup, red",6', "eur") == 6.0 ## a comma inside quotes
total("item,eur", "eur") == 0 ## only the heading

=== t-wrap | python | 2 | py-slicing | Card numbers in groups of four
Write «groups(s, n)»: a text with a space after every n signs, as in "1234 5678 9".
--- hints
s[i:i+n] is a piece.
i jumps by n.
Join the pieces with a space.
--- sol
def groups(s, n):
    return " ".join(s[i:i + n] for i in range(0, len(s), n))
--- tests
groups("123456789", 4) == "1234 5678 9" ## the last one is short
groups("abcd", 2) == "ab cd" ## even
groups("", 3) == "" ## empty

=== t-rle-back | python | 2 | py-regex | Unpack the text
"a3b1c2" means "aaabc c" without the space: aaabcc. Write «unpack(s)». Numbers may have several digits.
--- hints
A pattern for one letter and the digits behind it.
re.findall gives all pairs.
Letter times number repeats it.
--- sol
import re
def unpack(s):
    return "".join(c * int(n) for c, n in re.findall(r"(\D)(\d+)", s))
--- tests
unpack("a3b1c2") == "aaabcc" ## as in the text
unpack("x12") == "x" * 12 ## two digits
unpack("") == "" ## nothing

=== t-chunks | python | 2 | py-comprehend | Fair teams in turn
Write «deal(cards, n)»: deal the cards to n players in turn. Return a list of n lists.
--- hints
Player 0 gets places 0, n, 2n ...
A slice can jump: cards[start::step].
Each player starts one later.
--- sol
def deal(cards, n):
    return [cards[i::n] for i in range(n)]
--- tests
deal([1, 2, 3, 4, 5], 2) == [[1, 3, 5], [2, 4]] ## in turn
deal([1], 3) == [[1], [], []] ## too few cards
deal([], 2) == [[], []] ## no cards

=== t-flatdict | python | 3 | py-recursion | A drawer in a drawer
Write «flat(d)»: turn {"a": {"b": 1, "c": {"d": 2}}, "e": 3} into {"a.b": 1, "a.c.d": 2, "e": 3}.
--- hints
Go through the pairs. Is the value a dictionary?
Then do the same with it and put the name in front.
Otherwise store it.
--- sol
def flat(d, front=""):
    r = {}
    for k, v in d.items():
        if isinstance(v, dict):
            r.update(flat(v, front + k + "."))
        else:
            r[front + k] = v
    return r
--- tests
flat({"a": {"b": 1, "c": {"d": 2}}, "e": 3}) == {"a.b": 1, "a.c.d": 2, "e": 3} ## three levels
flat({}) == {} ## empty
flat({"x": [1, 2]}) == {"x": [1, 2]} ## lists stay

=== t-parse-kv | python | 2 | py-try | Read a settings file
Lines look like "size = 10". Empty lines and lines with # do not count. Write «settings(text)»: a dictionary. Values that are whole numbers become int, all others stay text.
--- hints
Skip a line if it is empty or begins with #.
partition("=") cuts at the first equals sign.
try int, except ValueError keep the text.
--- sol
def settings(text):
    r = {}
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        k, _, v = (p.strip() for p in line.partition("="))
        try:
            r[k] = int(v)
        except ValueError:
            r[k] = v
    return r
--- tests
settings("size = 10\n# note\n\nname = Ana") == {"size": 10, "name": "Ana"} ## number and text
settings("url = a=b") == {"url": "a=b"} ## a second equals sign
settings("") == {} ## empty file

=== t-retrylog | python | 2 | py-try | Which rows are broken?
Write «check(rows)»: for each text try float(). Return two lists: the good numbers, and the places (from 0) of the broken ones.
--- hints
enumerate gives place and text.
Inside the loop: try and except.
Two lists, one for each way.
--- sol
def check(rows):
    good, bad = [], []
    for i, t in enumerate(rows):
        try:
            good.append(float(t))
        except ValueError:
            bad.append(i)
    return good, bad
--- tests
check(["1.5", "x", "3"]) == ([1.5, 3.0], [1]) ## one is broken
check([]) == ([], []) ## nothing to do
check(["", "2"]) == ([2.0], [0]) ## empty is broken too

=== t-topn | python | 2 | py-heap | The three loudest
Write «loudest(d, n)»: from a dictionary name to value the names of the n largest values, largest first. For equal values the name in alphabetical order.
--- hints
Sort the names, not the values.
The key is a pair.
A minus sign turns “largest first” into “smallest first”.
--- sol
def loudest(d, n):
    return sorted(d, key=lambda k: (-d[k], k))[:n]
--- tests
loudest({"a": 5, "b": 9, "c": 7}, 2) == ["b", "c"] ## two
loudest({"z": 1, "a": 1}, 1) == ["a"] ## equal values
loudest({}, 3) == [] ## empty

=== t-window | python | 2 | py-generators | Neighbours in threes
Write a generator «windows(items, n)» that gives all neighbouring groups of n things as tuples.
--- hints
deque(maxlen=n) throws out the oldest by itself.
Put one in, look whether it is full.
yield tuple(...).
--- sol
from collections import deque
def windows(items, n):
    w = deque(maxlen=n)
    for x in items:
        w.append(x)
        if len(w) == n:
            yield tuple(w)
--- tests
list(windows([1, 2, 3, 4], 3)) == [(1, 2, 3), (2, 3, 4)] ## two groups
list(windows("ab", 3)) == [] ## too short
list(windows(iter([1, 2]), 1)) == [(1,), (2,)] ## also from a stream

=== t-timer | python | 2 | py-context | A clock around your code
Write a context manager «timer(out)» that appends the time taken in seconds to the list «out», also when an error happens inside.
--- hints
contextlib.contextmanager turns a generator into a with.
Before yield: start. After: stop.
finally runs in any case.
--- sol
import time
from contextlib import contextmanager
@contextmanager
def timer(out):
    t = time.perf_counter()
    try:
        yield
    finally:
        out.append(time.perf_counter() - t)
--- tests
(lambda o: [exec("with f(o): pass", {"f": timer, "o": o}), len(o), o[0] >= 0][1:])([]) == [1, True] ## one time noted
(lambda o: [exec("try:\n with f(o): 1/0\nexcept ZeroDivisionError: pass", {"f": timer, "o": o}), len(o)][1])([]) == 1 ## also with an error

=== t-memo | python | 3 | py-decorators | Count the calls
Write a decorator «counted» that counts how often a function was called. The number stands in «f.calls».
--- hints
A decorator takes a function and gives one back.
A function may carry things: wrapper.calls = 0.
Pass on all inputs with *a, **k.
--- sol
import functools
def counted(f):
    @functools.wraps(f)
    def wrapper(*a, **k):
        wrapper.calls += 1
        return f(*a, **k)
    wrapper.calls = 0
    return wrapper
--- tests
(lambda g: (g(2), g(3), g.calls))(counted(lambda x: x * 2)) == (4, 6, 2) ## called twice
counted(len).calls == 0 ## not called yet
counted(len).__name__ == "len" ## the name stays

=== t-stack2 | python | 2 | py-oop | A queue at the bakery
Write a class «Bakery» with «take()», which gives the next number (1, 2, 3 ...), and «call()», which returns the next number to be served, or None if nobody waits.
--- hints
Two counters: given out and called.
Someone waits if more were given out than called.
Set both to 0 in __init__.
--- sol
class Bakery:
    def __init__(self):
        self.given = self.called = 0
    def take(self):
        self.given += 1
        return self.given
    def call(self):
        if self.called == self.given:
            return None
        self.called += 1
        return self.called
--- tests
(lambda b: (b.take(), b.take(), b.call(), b.call(), b.call()))(Bakery()) == (1, 2, 1, 2, None) ## first come, first served
Bakery().call() is None ## nobody there

=== t-temp-class | python | 2 | py-property | Celsius inside, Fahrenheit outside
Write a class «Temp» that is made with Celsius. «t.f» gives Fahrenheit, and setting «t.f = 212» changes «t.c».
--- hints
@property lets a function be read like a value.
@f.setter says what happens when it is set.
F = C * 9 / 5 + 32, and back.
--- sol
class Temp:
    def __init__(self, c):
        self.c = c
    @property
    def f(self):
        return self.c * 9 / 5 + 32
    @f.setter
    def f(self, value):
        self.c = (value - 32) * 5 / 9
--- tests
Temp(100).f == 212 ## boiling
(lambda t: (setattr(t, "f", 32), t.c)[1])(Temp(50)) == 0 ## set to freezing
Temp(-40).f == -40 ## where both are the same

=== t-eq | python | 2 | py-dunder | Two addresses, the same house
Write a class «House(street, number)». Two houses are equal if both parts are the same. They should also work in a set.
--- hints
__eq__ decides about ==.
__hash__ is needed for sets.
Both should look at the same pair.
--- sol
class House:
    def __init__(self, street, number):
        self.key = (street, number)
    def __eq__(self, other):
        return isinstance(other, House) and self.key == other.key
    def __hash__(self):
        return hash(self.key)
--- tests
House("Main", 1) == House("Main", 1) ## the same
House("Main", 1) != House("Main", 2) ## another door
len({House("A", 1), House("A", 1)}) == 1 ## once in the set

=== t-dataclass | python | 1 | py-typing | A small card for a book
Write a dataclass «Book» with title (text), pages (whole number) and price (number, 10.0 if nothing is said).
--- hints
from dataclasses import dataclass.
@dataclass stands above the class.
name: kind = starting value.
--- sol
from dataclasses import dataclass
@dataclass
class Book:
    title: str
    pages: int
    price: float = 10.0
--- tests
Book("SQL", 200).price == 10.0 ## the starting value
Book("SQL", 200) == Book("SQL", 200) ## equal by content
Book("R", 90, 5).pages == 90 ## all three given

=== t-enum | python | 2 | py-enum | A traffic light that knows what comes next
Write an Enum «Light» with RED, GREEN, YELLOW and a function «after(light)»: red, green, yellow, red ...
--- hints
Number them 1, 2, 3.
The rest after dividing by 3 goes round.
Light(2) gives the one with the number 2.
--- sol
from enum import Enum
class Light(Enum):
    RED = 1
    GREEN = 2
    YELLOW = 3
def after(light):
    return Light(light.value % 3 + 1)
--- tests
after(Light.RED) is Light.GREEN ## go
after(Light.YELLOW) is Light.RED ## round again
len(Light) == 3 ## three lights

=== t-date-next | python | 2 | py-datetime | How long until the birthday?
Write «until(today, month, day)»: days from the date «today» to the next birthday. On the day itself 0.
--- hints
date(today.year, month, day) is this year's.
Has it passed? Then take next year.
Two dates minus each other give days.
--- sol
from datetime import date
def until(today, month, day):
    b = date(today.year, month, day)
    if b < today:
        b = date(today.year + 1, month, day)
    return (b - today).days
--- tests
until(__import__("datetime").date(2026, 1, 1), 1, 11) == 10 ## this year
until(__import__("datetime").date(2026, 12, 31), 1, 1) == 1 ## next year
until(__import__("datetime").date(2026, 5, 5), 5, 5) == 0 ## today!

=== t-weekend | python | 2 | py-datetime | Only on working days
Write «next_work(d)»: the next day after the date d that is not a Saturday or Sunday.
--- hints
timedelta(days=1) goes one day on.
weekday() is 5 on Saturday and 6 on Sunday.
Go on while it is a weekend.
--- sol
from datetime import timedelta
def next_work(d):
    d += timedelta(days=1)
    while d.weekday() > 4:
        d += timedelta(days=1)
    return d
--- tests
str(next_work(__import__("datetime").date(2026, 1, 2))) == "2026-01-05" ## Friday to Monday
str(next_work(__import__("datetime").date(2026, 1, 5))) == "2026-01-06" ## Monday to Tuesday
str(next_work(__import__("datetime").date(2026, 1, 3))) == "2026-01-05" ## from a Saturday

=== t-money | python | 2 | px-decimal | Split a bill to the cent
Write «split(cents, n)»: divide whole cents among n people so that nobody pays more than 1 cent more than another. The first ones pay the extra cent.
--- hints
divmod gives the share and the rest.
The rest is the number of people who pay one more.
Work with whole cents, never with 0.1.
--- sol
def split(cents, n):
    share, rest = divmod(cents, n)
    return [share + (i < rest) for i in range(n)]
--- tests
split(1000, 3) == [334, 333, 333] ## one cent too many
split(900, 3) == [300, 300, 300] ## fits
sum(split(12345, 7)) == 12345 ## nothing gets lost

=== t-path | python | 2 | px-pathlib | Tidy file names
Write «clean(name)»: "My Report (final).PDF" becomes "my-report-final.pdf". Only small letters, digits, one minus between words, and the ending.
--- hints
Path(name).stem and .suffix cut off the ending.
re.sub replaces everything that is not a letter or digit with a minus.
strip("-") at the ends.
--- sol
import re
from pathlib import Path
def clean(name):
    p = Path(name.lower())
    return re.sub(r"[^a-z0-9]+", "-", p.stem).strip("-") + p.suffix
--- tests
clean("My Report (final).PDF") == "my-report-final.pdf" ## brackets and spaces
clean("data.csv") == "data.csv" ## already tidy
clean("a  b.txt") == "a-b.txt" ## two spaces, one minus

=== t-json | python | 2 | py-dicts | Dig in a JSON answer
Write «dig(data, path)»: follow a path such as "user.address.0.city" through dictionaries and lists. Return None if something is missing.
--- hints
Cut the path at the points.
For a list the name is a number: int.
Catch KeyError, IndexError and more.
--- sol
def dig(data, path):
    for k in path.split("."):
        try:
            data = data[int(k)] if isinstance(data, list) else data[k]
        except (KeyError, IndexError, ValueError, TypeError):
            return None
    return data
--- tests
dig({"user": {"address": [{"city": "Austin"}]}}, "user.address.0.city") == "Austin" ## four steps
dig({"a": 1}, "a.b") is None ## a number has no b
dig({"a": []}, "a.0") is None ## empty list

=== t-dedupe-order | python | 1 | py-dicts | Each only once, order stays
Write «once(items)»: every item only once, in the order in which they first came.
--- hints
A set forgets the order.
The keys of a dictionary keep it.
dict.fromkeys(items).
--- sol
def once(items):
    return list(dict.fromkeys(items))
--- tests
once([3, 1, 3, 2, 1]) == [3, 1, 2] ## first come
once("hello") == ["h", "e", "l", "o"] ## letters
once([]) == [] ## empty

=== t-any-all | python | 1 | py-aggregate | May we start?
Write «ready(team)»: True if everybody in the dictionary name to True/False is ready and there is at least one person.
--- hints
all(...) asks whether every one is true.
all of an empty list is True!
bool(team) is False if nobody is there.
--- sol
def ready(team):
    return bool(team) and all(team.values())
--- tests
ready({"Ana": True, "Tom": True}) is True ## all are ready
ready({"Ana": True, "Tom": False}) is False ## Tom is not
ready({}) is False ## nobody there

=== t-zipdict | python | 1 | py-enumzip | Headings and values
Write «record(names, values)»: a dictionary from two lists. If a value is missing, take None.
--- hints
zip stops at the shorter one.
itertools.zip_longest goes on and fills up.
Only as many as there are names.
--- sol
from itertools import zip_longest
def record(names, values):
    return dict(zip_longest(names, values[:len(names)]))
--- tests
record(["a", "b"], [1, 2]) == {"a": 1, "b": 2} ## fits
record(["a", "b"], [1]) == {"a": 1, "b": None} ## one is missing
record(["a"], [1, 2]) == {"a": 1} ## one too many

=== t-progress | python | 1 | py-format | A bar made of signs
Write «bar(done, total, width)»: for bar(3, 4, 8) return "[######..] 75%". Round the number of signs down.
--- hints
How many signs? width * done // total.
"#" * n repeats a sign.
:.0% writes a share as percent.
--- sol
def bar(done, total, width):
    n = width * done // total
    return f"[{'#' * n}{'.' * (width - n)}] {done / total:.0%}"
--- tests
bar(3, 4, 8) == "[######..] 75%" ## three quarters
bar(0, 5, 4) == "[....] 0%" ## beginning
bar(5, 5, 4) == "[####] 100%" ## finished

=== t-table | python | 2 | py-format | Columns that stand straight
Write «table(rows)»: rows are pairs (name, number). Return lines in which names are filled up on the right to the longest name, two spaces, numbers on the right in 5 places.
--- hints
First find the longest name.
f"{name:<{w}}" fills up on the right.
f"{n:>5}" puts it on the right side.
--- sol
def table(rows):
    w = max((len(n) for n, _ in rows), default=0)
    return "\n".join(f"{n:<{w}}  {v:>5}" for n, v in rows)
--- tests
table([("tea", 3), ("coffee", 12)]) == "tea         3\ncoffee     12" ## straight
table([]) == "" ## nothing

=== t-scope | python | 2 | py-scope | A counter without a class
Write «counter()» that returns a function. Each call of this function gives the next number: 1, 2, 3.
--- hints
The inner function wants to change a value outside.
nonlocal says: I mean the one outside.
Return the function without calling it.
--- sol
def counter():
    n = 0
    def tick():
        nonlocal n
        n += 1
        return n
    return tick
--- tests
(lambda c: [c(), c(), c()])(counter()) == [1, 2, 3] ## goes on
(lambda a, b: (a(), a(), b()))(counter(), counter()) == (1, 2, 1) ## two of them do not disturb each other

=== t-args | python | 1 | py-args | As many as you like
Write «mean(*nums)»: the mean of as many numbers as you like. Without a number return 0.
--- hints
*nums collects everything in one tuple.
len(nums) says how many.
An empty tuple counts as False.
--- sol
def mean(*nums):
    return sum(nums) / len(nums) if nums else 0
--- tests
mean(2, 4) == 3 ## two
mean(1, 2, 3, 6) == 3 ## four
mean() == 0 ## none

=== t-lists-diff | python | 1 | py-sets | What changed since yesterday?
Write «changes(old, new)»: two sorted lists (added, gone) from two lists of names.
--- hints
Sets can be subtracted.
new minus old: added.
old minus new: gone.
--- sol
def changes(old, new):
    a, b = set(old), set(new)
    return sorted(b - a), sorted(a - b)
--- tests
changes(["Ana", "Tom"], ["Tom", "Mei"]) == (["Mei"], ["Ana"]) ## one came, one left
changes([], ["x"]) == (["x"], []) ## all new
changes(["a"], ["a"]) == ([], []) ## nothing happened

=== t-stats | python | 2 | py-functions | Five numbers about a list
Write «five(x)»: smallest, lower quarter, middle, upper quarter, largest. Quarters as in statistics.quantiles(x, n=4, method="inclusive").
--- hints
statistics.quantiles gives the three inner ones.
min and max for the ends.
A star unpacks a list into another.
--- sol
from statistics import quantiles
def five(x):
    return [min(x), *quantiles(x, n=4, method="inclusive"), max(x)]
--- tests
five([1, 2, 3, 4, 5]) == [1, 2, 3, 4, 5] ## as it comes
five([10, 0, 20, 30, 40]) == [0, 10, 20, 30, 40] ## order does not matter

=== t-password | python | 2 | px-chain | How strong is it?
Write «strength(p)»: one point each for at least 8 signs, a small letter, a capital letter, a digit, and another sign. Return the points.
--- hints
any(c.isdigit() for c in p) asks for one digit.
Five questions, each True or False.
sum counts the True ones.
--- sol
def strength(p):
    return sum([len(p) >= 8, any(c.islower() for c in p), any(c.isupper() for c in p),
                any(c.isdigit() for c in p), any(not c.isalnum() for c in p)])
--- tests
strength("abc") == 1 ## only small letters
strength("Abcdef1!") == 5 ## everything
strength("") == 0 ## nothing

=== t-lines | python | 2 | py-files | The last lines of a log
Write «tail(lines, n)»: the last n lines that contain the word ERROR. «lines» may be a stream that one can only walk through once.
--- hints
deque(maxlen=n) keeps only the newest n.
A generator picks the lines with ERROR.
list() at the end.
--- sol
from collections import deque
def tail(lines, n):
    return list(deque((l for l in lines if "ERROR" in l), maxlen=n))
--- tests
tail(iter(["ok", "ERROR 1", "ERROR 2", "ok", "ERROR 3"]), 2) == ["ERROR 2", "ERROR 3"] ## the newest two
tail([], 3) == [] ## empty file

=== t-ratio | python | 1 | py-ternary | 1 day, 2 days
Write «ago(n)»: "today" for 0, "yesterday" for 1, otherwise "5 days ago".
--- hints
Two special cases, one rule.
Ask for the special cases first.
An f-string for the rest.
--- sol
def ago(n):
    if n < 2:
        return "yesterday" if n else "today"
    return f"{n} days ago"
--- tests
ago(0) == "today" ## now
ago(1) == "yesterday" ## one
ago(5) == "5 days ago" ## many

=== t-luhn | python | 2 | py-numbers | Is the card number possible?
Card numbers have a check digit. From the right: double every second digit, subtract 9 if it is above 9, add everything. Valid if the sum ends in 0. Write «valid(s)».
--- hints
Turn the number round: s[::-1].
Places 1, 3, 5 ... are doubled.
sum % 10 == 0.
--- sol
def valid(s):
    t = 0
    for i, c in enumerate(reversed(s)):
        d = int(c) * (1 + i % 2)
        t += d - 9 if d > 9 else d
    return t % 10 == 0
--- tests
valid("4539578763621486") is True ## fits
valid("4539578763621487") is False ## last digit wrong
valid("0") is True ## the smallest

=== t-gcd | python | 1 | py-while | The largest square tiles
A floor measures a times b centimetres. Write «tile(a, b)»: the side of the largest square tile that fits without cutting.
--- hints
It is the greatest common divisor.
Euclid: replace (a, b) by (b, a % b).
Stop when b is 0.
--- sol
def tile(a, b):
    while b:
        a, b = b, a % b
    return a
--- tests
tile(300, 200) == 100 ## large tiles
tile(7, 3) == 1 ## only tiny ones
tile(48, 48) == 48 ## one tile

=== t-weighted-pick | python | 2 | py-random | A wheel of fortune
Write «pick(weights, r)»: weights is a dictionary name to weight, r a number from 0 up to 1. Walk through the names and return the one on whose piece of the wheel r falls.
--- hints
Stretch r to the sum of all weights.
Take away one weight after the other.
Below zero means: here it is.
--- sol
def pick(weights, r):
    r *= sum(weights.values())
    for name, w in weights.items():
        r -= w
        if r < 0:
            return name
--- tests
pick({"a": 1, "b": 3}, 0.1) == "a" ## the small piece
pick({"a": 1, "b": 3}, 0.5) == "b" ## the large piece
pick({"a": 1, "b": 3}, 0.25) == "b" ## exactly at the border
`);
