/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== p2-evens | python | 1 | py-comprehend | Squares of the even ones
Write «even_squares(nums)». Return the squares of all even numbers, in order.
--- hints
A filter and a change: that is a comprehension.
Even means n % 2 == 0.
[n * n for n in nums if ...]
--- sol
def even_squares(nums):
    return [n * n for n in nums if n % 2 == 0]
--- tests
even_squares([1, 2, 3, 4]) == [4, 16] ## two of four
even_squares([1, 3]) == [] ## none
even_squares([0, -2]) == [0, 4] ## zero and negative

=== p2-swap | python | 1 | py-dicts | Turn the dictionary around
Write «flip(d)». Values become keys and keys become values. If a value appears several times, collect the keys in a list. Always use lists.
--- hints
The new values are lists, because several keys can have the same value.
setdefault(value, []) gives you the list.
Then append the key.
--- sol
def flip(d):
    out = {}
    for k, v in d.items():
        out.setdefault(v, []).append(k)
    return out
--- tests
flip({"a": 1, "b": 2, "c": 1}) == {1: ["a", "c"], 2: ["b"]} ## one value twice
flip({}) == {} ## empty
flip({"x": "y"}) == {"y": ["x"]} ## one entry

=== p2-common | python | 1 | py-sets | What we both like
Write «both_like(a, b)». Return a sorted list of what appears in both lists.
--- hints
Make sets out of both lists.
& keeps what is in both.
sorted() makes a list again.
--- sol
def both_like(a, b):
    return sorted(set(a) & set(b))
--- tests
both_like(["tea", "jazz"], ["jazz", "golf", "tea"]) == ["jazz", "tea"] ## two things
both_like(["a"], ["b"]) == [] ## nothing
both_like(["a", "a"], ["a"]) == ["a"] ## no doubles

=== p2-caesar | python | 1 | py-strings | Secret writing
Write «shift(text, k)». Move each letter k places on in the alphabet, z goes on with a. Keep capital letters and all other signs.
--- hints
ord() gives the number of a letter, chr() the letter of a number.
Count from the "a" or the "A": (ord(c) - base + k) % 26.
Leave everything that is not a letter from a to z.
--- sol
def shift(text, k):
    out = ""
    for c in text:
        if c.isascii() and c.isalpha():
            b = ord("a") if c.islower() else ord("A")
            c = chr((ord(c) - b + k) % 26 + b)
        out += c
    return out
--- tests
shift("abc xyz", 3) == "def abc" ## around the end
shift("Hi!", 1) == "Ij!" ## capitals and signs
shift(shift("Secret", 5), -5) == "Secret" ## there and back

=== p2-clock | python | 1 | py-numbers | Seconds as a clock
Write «clock(seconds)» that turns 3725 into "1:02:05".
--- hints
How many full hours are in it?
divmod gives the number and the rest.
f"{m:02d}" writes two digits.
--- sol
def clock(seconds):
    m, s = divmod(seconds, 60)
    h, m = divmod(m, 60)
    return f"{h}:{m:02d}:{s:02d}"
--- tests
clock(3725) == "1:02:05" ## one hour and a bit
clock(59) == "0:00:59" ## below a minute
clock(86400) == "24:00:00" ## a whole day

=== p2-digits | python | 1 | py-loops | Add the digits until one is left
Write «digit_root(n)». Add the digits of n. If the result has more than one digit, go on.
--- hints
str(n) lets you walk through the digits.
A while loop: as long as n is above 9.
n = sum(int(d) for d in str(n)).
--- sol
def digit_root(n):
    while n > 9:
        n = sum(int(d) for d in str(n))
    return n
--- tests
digit_root(9875) == 2 ## 29, 11, 2
digit_root(7) == 7 ## already one digit
digit_root(0) == 0 ## zero

=== p2-rows | python | 2 | py-loops | Pascal's triangle
Write «pascal(n)»: the first n rows as lists. Each number is the sum of the two above it, and the edges are 1.
--- hints
Make the next row from the last one.
Add neighbours: zip(row, row[1:]).
Put a 1 at both ends.
--- sol
def pascal(n):
    out = [[1]] if n else []
    while len(out) < n:
        r = out[-1]
        out.append([1] + [a + b for a, b in zip(r, r[1:])] + [1])
    return out
--- tests
pascal(4) == [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]] ## four rows
pascal(0) == [] ## no rows
pascal(6)[-1] == [1, 5, 10, 10, 5, 1] ## the sixth

=== p2-group | python | 2 | py-collections | Group by anything
Write «group_by(items, key)». «key» is a function. Return a dict: result of the function to list of items, in their old order.
--- hints
defaultdict(list) saves you a question.
For each item work out key(item).
Give back a normal dict at the end.
--- sol
from collections import defaultdict
def group_by(items, key):
    out = defaultdict(list)
    for x in items:
        out[key(x)].append(x)
    return dict(out)
--- tests
group_by(["to", "be", "tree"], len) == {2: ["to", "be"], 4: ["tree"]} ## by length
group_by([1, 2, 3], lambda n: n % 2) == {1: [1, 3], 0: [2]} ## odd and even
group_by([], len) == {} ## empty

=== p2-countdown | python | 2 | py-generators | A generator for running averages
Write a generator «averages(nums)» that gives the average of all numbers so far after each number.
--- hints
yield gives one value and waits.
Keep the sum and the number of values.
After each number: yield total / n.
--- sol
def averages(nums):
    total = 0
    for n, x in enumerate(nums, 1):
        total += x
        yield total / n
--- tests
list(averages([2, 4, 9])) == [2.0, 3.0, 5.0] ## three steps
next(averages(iter([10]))) == 10.0 ## works with a stream
list(averages([])) == [] ## nothing

=== p2-retry | python | 3 | py-robust | Try again
Write a decorator «again(times)». It calls the function again if it raises an exception, up to «times» calls in total. If the last one fails too, the error comes through.
--- hints
Three levels: again takes the number, inside it a decorator, inside it the wrapper.
Loop over the tries and return at the first success.
At the last try use raise without anything.
--- sol
import functools
def again(times):
    def deco(f):
        @functools.wraps(f)
        def g(*a, **k):
            for n in range(times):
                try:
                    return f(*a, **k)
                except Exception:
                    if n == times - 1:
                        raise
        return g
    return deco
--- tests
(lambda s: again(3)(lambda: (s.append(1), 1 / (len(s) - 1 if len(s) < 2 else 1))[1])())([]) == 1 ## the second try works
(lambda s: ([1 for _ in [0] if not _try(again(2)(lambda: (s.append(1), 1 / 0)))], len(s))[1])([]) == 2 ## gives up after two
again(1)(len)("abc") == 3 ## passes the values on
--- setup
def _try(f):
    try:
        f()
        return True
    except ZeroDivisionError:
        return False

=== p2-inventory | python | 2 | py-oop | A small store
Write a class «Store» with add(name, n), take(name, n) and stock(name). «take» raises ValueError if there is not enough. Unknown things have a stock of 0.
--- hints
Keep a dict inside: name to number.
Check before you take something away.
raise ValueError("...") stops it.
--- sol
class Store:
    def __init__(self):
        self.d = {}
    def add(self, name, n):
        self.d[name] = self.stock(name) + n
    def take(self, name, n):
        if n > self.stock(name):
            raise ValueError("not enough")
        self.d[name] -= n
    def stock(self, name):
        return self.d.get(name, 0)
--- tests
(lambda s: (s.add("pen", 5), s.take("pen", 2), s.stock("pen"))[2])(Store()) == 3 ## in and out
Store().stock("cup") == 0 ## unknown
_fails(lambda: Store().take("pen", 1)) ## not enough
--- setup
def _fails(f):
    try:
        f()
        return False
    except ValueError:
        return True

=== p2-daterange | python | 2 | py-datetime | Working days
Write «workdays(a, b)» for two texts such as "2026-03-02". Count the days from a to b, both included, that are not Saturday or Sunday.
--- hints
date.fromisoformat makes real dates.
weekday() is 5 for Saturday and 6 for Sunday.
Walk day by day with timedelta(days=1).
--- sol
from datetime import date, timedelta
def workdays(a, b):
    a, b = date.fromisoformat(a), date.fromisoformat(b)
    return sum((a + timedelta(days=i)).weekday() < 5 for i in range((b - a).days + 1))
--- tests
workdays("2026-03-02", "2026-03-08") == 5 ## one whole week
workdays("2026-03-07", "2026-03-08") == 0 ## a weekend
workdays("2026-03-02", "2026-03-02") == 1 ## one Monday

=== p2-dictdiff | python | 2 | py-dicts | What has changed?
Write «changes(old, new)» for two dicts. Return a dict with the sorted lists "added", "removed" and "changed" of the keys.
--- hints
Keys behave like sets: new.keys() - old.keys().
Changed are keys in both with different values.
Sort each list.
--- sol
def changes(old, new):
    return {"added": sorted(new.keys() - old.keys()), "removed": sorted(old.keys() - new.keys()), "changed": sorted(k for k in old.keys() & new.keys() if old[k] != new[k])}
--- tests
changes({"a": 1, "b": 2}, {"b": 3, "c": 4}) == {"added": ["c"], "removed": ["a"], "changed": ["b"]} ## one of each
changes({"a": 1}, {"a": 1}) == {"added": [], "removed": [], "changed": []} ## nothing
changes({}, {"x": None})["added"] == ["x"] ## None is a value too

=== p2-hanoi | python | 3 | py-recursion | The towers
Write «towers(n)». Move n discs from A to C with the help of B, never a larger one onto a smaller one. Return the moves as pairs such as ("A", "C").
--- hints
To move the largest one, all others must stand on B.
So: n - 1 from A to B, the largest from A to C, n - 1 from B to C.
Give the names of the three places along as arguments.
--- sol
def towers(n, a="A", b="B", c="C"):
    return towers(n - 1, a, c, b) + [(a, c)] + towers(n - 1, b, a, c) if n else []
--- tests
towers(1) == [("A", "C")] ## one disc
towers(2) == [("A", "B"), ("A", "C"), ("B", "C")] ## two discs
len(towers(5)) == 31 ## two to the power of five, minus one

=== p2-words | python | 1 | py-strings | Shorten the title
Write «short(text, n)». If the text is longer than n letters, cut it so that with "..." at the end it has exactly n letters.
--- hints
Only cut if it is really too long.
Three places belong to the dots.
text[:n - 3] + "...".
--- sol
def short(text, n):
    return text if len(text) <= n else text[:n - 3] + "..."
--- tests
short("machine learning", 10) == "machine..." ## cut
short("data", 10) == "data" ## short enough
len(short("abcdefghij", 6)) == 6 ## exactly n

=== p2-spell | python | 3 | py-algos | Did you mean?
Write «suggest(word, words)». Return the word from the list with the fewest changes (insert, delete, replace one letter). In a draw the first one in the list wins.
--- hints
First write a function for the distance of two words.
Fill a table: row[j] is the distance of the beginnings.
min(words, key=...) takes the first of the smallest.
--- sol
def suggest(word, words):
    def far(a, b):
        row = list(range(len(b) + 1))
        for i, x in enumerate(a, 1):
            new = [i]
            for j, y in enumerate(b, 1):
                new.append(min(row[j] + 1, new[-1] + 1, row[j - 1] + (x != y)))
            row = new
        return row[-1]
    return min(words, key=lambda w: far(word, w))
--- tests
suggest("pyhton", ["java", "python", "typhoon"]) == "python" ## two letters swapped
suggest("cat", ["cart", "bat"]) == "cart" ## a draw
suggest("x", ["abc"]) == "abc" ## only one choice
`);
