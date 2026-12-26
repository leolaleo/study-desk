/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
/* Problems. Format: === id | subject | level 1 to 3 | lesson | title, then the task, then parts that start with ---.
   Without a start part, the first lines of the solution's functions are used. Tests: a Python expression ## what it checks. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== p-fizz | python | 1 | py-loops | Fizz, buzz and loops
Write «fizz(n)». Return a list for 1 to n: "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for both, and the number itself otherwise.
--- hints
Loop from 1 to n, including n.
Which case must be tested first, so that 15 does not become "Fizz"?
Build the word: "Fizz" * (i % 3 == 0) + "Buzz" * (i % 5 == 0), or use the number when the word is empty.
--- sol
def fizz(n):
    return ["Fizz" * (i % 3 == 0) + "Buzz" * (i % 5 == 0) or i for i in range(1, n + 1)]
--- tests
fizz(5) == [1, 2, "Fizz", 4, "Buzz"] ## the first five
fizz(15)[-1] == "FizzBuzz" ## both at 15
fizz(0) == [] ## nothing for zero

=== p-palin | python | 1 | py-slicing | Reads the same backwards
Write «is_palindrome(s)». Ignore upper and lower case and everything that is not a letter or digit.
--- hints
Clean the text first, then compare.
c.isalnum() keeps letters and digits.
A slice with step -1 turns a string around.
--- sol
def is_palindrome(s):
    t = [c.lower() for c in s if c.isalnum()]
    return t == t[::-1]
--- tests
is_palindrome("Level") ## ignores case
is_palindrome("A man, a plan, a canal: Panama") ## ignores spaces and signs
not is_palindrome("data") ## says no when it should
is_palindrome("") ## an empty text counts

=== p-change | python | 1 | py-numbers | Coins back
Write «change(cents)». Return how many coins of 200, 100, 50, 20, 10, 5, 2 and 1 cents you give, as a dict without zeros, using the largest coins first.
--- hints
Work from the largest coin to the smallest.
divmod(cents, coin) gives how many fit and what is left.
Only store the coin when the count is above 0.
--- sol
def change(cents):
    out = {}
    for coin in (200, 100, 50, 20, 10, 5, 2, 1):
        n, cents = divmod(cents, coin)
        if n:
            out[coin] = n
    return out
--- tests
change(287) == {200: 1, 50: 1, 20: 1, 10: 1, 5: 1, 2: 1} ## a mixed amount
change(400) == {200: 2} ## counts repeats
change(0) == {} ## nothing to give

=== p-title | python | 1 | py-strings | Tidy names
Write «tidy(name)». Remove extra spaces, and write each part with a capital first letter. "  aNA   de  souza " becomes "Ana De Souza".
--- hints
split() with no argument swallows any number of spaces.
capitalize() makes the rest lower case.
Join the parts with one space.
--- sol
def tidy(name):
    return " ".join(p.capitalize() for p in name.split())
--- tests
tidy("  aNA   de  souza ") == "Ana De Souza" ## the example
tidy("LEO") == "Leo" ## one word
tidy("   ") == "" ## only spaces

=== p-flat | python | 2 | py-recursion | Flatten any list
Write «flatten(x)». Lists may contain lists, at any depth. Return one flat list.
--- hints
What do you do with an item that is a list? And with one that is not?
Let the function call itself for inner lists.
isinstance(item, list) tells them apart. Use extend for lists and append for the rest.
--- sol
def flatten(x):
    out = []
    for item in x:
        if isinstance(item, list):
            out.extend(flatten(item))
        else:
            out.append(item)
    return out
--- tests
flatten([1, [2, [3, [4]]], 5]) == [1, 2, 3, 4, 5] ## deep nesting
flatten([]) == [] ## empty
flatten([[], ["ab"]]) == ["ab"] ## keeps text whole

=== p-anagram | python | 2 | py-dicts | Group the anagrams
Write «groups(words)». Put words made of the same letters together. Return a list of groups, in order of first appearance, with words in their original order.
--- hints
You need a key that is equal for "tea" and "eat".
Sorted letters make a good key. A dict needs a key that cannot change, so use a string or tuple.
setdefault(key, []).append(word). Dicts keep the order in which keys were added.
--- sol
def groups(words):
    d = {}
    for w in words:
        d.setdefault("".join(sorted(w)), []).append(w)
    return list(d.values())
--- tests
groups(["tea", "tan", "eat", "nat", "ate", "bat"]) == [["tea", "eat", "ate"], ["tan", "nat"], ["bat"]] ## the classic
groups([]) == [] ## empty list
groups(["a"]) == [["a"]] ## one word

=== p-brackets | python | 2 | py-algos | Do the brackets match?
Write «balanced(s)». Return True if every (, [ and { is closed by the right partner in the right order. Ignore other characters.
--- hints
The last one opened must be the first one closed. Which container works like that?
Push opening brackets on a list. On a closing one, pop and compare.
At the end the list must be empty. Take care with a closing bracket when the list is already empty.
--- sol
def balanced(s):
    pair, stack = {")": "(", "]": "[", "}": "{"}, []
    for c in s:
        if c in "([{":
            stack.append(c)
        elif c in pair:
            if not stack or stack.pop() != pair[c]:
                return False
    return not stack
--- tests
balanced("a(b[c]{d})") ## good nesting
not balanced("(]") ## wrong partner
not balanced("((") ## left open
not balanced(")") ## closed without opening

=== p-bsearch | python | 2 | py-bigo | Binary search
Write «find(nums, x)» for a sorted list. Return the position of x or -1. It must need about 20 looks for a million numbers, so do not scan and do not use «in» or «index».
--- hints
Keep two borders, lo and hi, around the part that may hold x.
Look in the middle. Which half can you throw away?
Loop while lo <= hi, and move past the middle: lo = mid + 1 or hi = mid - 1.
--- sol
def find(nums, x):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == x:
            return mid
        if nums[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
--- setup
class _L(list):
    looks = 0
    def __getitem__(self, i):
        _L.looks += 1
        return super().__getitem__(i)
    def __contains__(self, x): raise RuntimeError("no scanning")
    def index(self, *a): raise RuntimeError("no scanning")
_big = _L(range(0, 2_000_000, 2))
--- tests
find([1, 3, 5, 7], 7) == 3 ## finds the last one
find([1, 3, 5, 7], 4) == -1 ## missing value
find([], 1) == -1 ## empty list
find(_big, 1_234_566) == 617283 and _L.looks < 70 ## few looks in a million numbers

=== p-merge2 | python | 2 | py-algos | Merge two sorted lists
Write «merge(a, b)». Both lists are sorted. Return one sorted list, in one pass, without calling sort.
--- hints
Compare the two fronts and take the smaller.
Keep one position for each list.
When one list is used up, the rest of the other can be added in one go.
--- sol
def merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]
--- tests
merge([1, 4, 9], [2, 4, 5]) == [1, 2, 4, 4, 5, 9] ## mixes both
merge([], [1]) == [1] ## one empty
merge([1, 2], [3]) == [1, 2, 3] ## no overlap

=== p-window | python | 2 | py-algos | Longest stretch without repeats
Write «longest(s)». Return the length of the longest part of the string in which no character repeats. "abcabcbb" gives 3.
--- hints
Use a window with a left and a right end.
When the new character is already inside the window, the left end must move.
Remember where each character was last seen: left = max(left, last[c] + 1).
--- sol
def longest(s):
    last, left, best = {}, 0, 0
    for i, c in enumerate(s):
        if c in last:
            left = max(left, last[c] + 1)
        last[c] = i
        best = max(best, i - left + 1)
    return best
--- tests
longest("abcabcbb") == 3 ## the example
longest("bbbb") == 1 ## all the same
longest("abba") == 2 ## the left end never moves back
longest("") == 0 ## empty text

=== p-primes | python | 2 | py-bigo | All primes up to n
Write «primes(n)». Return every prime up to and including n. It should manage a million in about a second. Use the sieve: cross out multiples.
--- hints
Start with a list of True, one for each number.
For each number that is still True, cross out its multiples.
You can start crossing out at i * i, and stop when i * i is above n.
--- sol
def primes(n):
    if n < 2:
        return []
    ok = bytearray([1]) * (n + 1)
    ok[0] = ok[1] = 0
    i = 2
    while i * i <= n:
        if ok[i]:
            ok[i*i::i] = bytes(len(range(i*i, n + 1, i)))
        i += 1
    return [i for i in range(n + 1) if ok[i]]
--- tests
primes(20) == [2, 3, 5, 7, 11, 13, 17, 19] ## up to 20
primes(1) == [] ## none below 2
len(primes(1_000_000)) == 78498 ## a million

=== p-log | python | 2 | py-regex | Read a log line
Write «parse(line)». Lines look like «2026-03-01 14:05:09 ERROR payment: card declined». Return a dict with date, level, part and message, or None if the line has another shape.
--- hints
Describe the line in pieces: date, time, a word in capitals, a word before the colon, the rest.
Use named groups: (?P<level>[A-Z]+).
re.fullmatch returns None when the shape is wrong. m.groupdict() gives the dict.
--- sol
import re
def parse(line):
    m = re.fullmatch(r"(?P<date>\d{4}-\d\d-\d\d) \d\d:\d\d:\d\d (?P<level>[A-Z]+) (?P<part>\w+): (?P<message>.*)", line)
    return m.groupdict() if m else None
--- tests
parse("2026-03-01 14:05:09 ERROR payment: card declined") == {"date": "2026-03-01", "level": "ERROR", "part": "payment", "message": "card declined"} ## the example
parse("hello") is None ## another shape
parse("2026-03-01 14:05:09 INFO web: a: b")["message"] == "a: b" ## a colon in the message

=== p-csv | python | 2 | py-files | Total per person from CSV text
Write «totals(text)». The text is CSV with a header row that contains name and amount. Return a dict from name to the sum, skipping rows whose amount is not a number. Names may contain commas inside quotes.
--- hints
Splitting on commas breaks quoted names. Which module handles this?
csv.DictReader needs a file. io.StringIO(text) acts like one.
try float(...) and continue on ValueError.
--- sol
import csv, io
def totals(text):
    out = {}
    for row in csv.DictReader(io.StringIO(text)):
        try:
            v = float(row["amount"])
        except ValueError:
            continue
        out[row["name"]] = out.get(row["name"], 0) + v
    return out
--- tests
totals("name,amount\nAna,5\nLeo,2\nAna,1.5\n") == {"Ana": 6.5, "Leo": 2.0} ## adds up
totals("name,amount\n\"Silva, Ana\",3\n") == {"Silva, Ana": 3.0} ## comma in quotes
totals("id,name,amount\n1,Ana,oops\n") == {} ## skips bad numbers

=== p-batches | python | 1 | py-robust | Batches, one at a time
Write a generator «batches(items, n)» that yields lists of up to n items. It must work for any iterable, even an endless one.
--- hints
Collect items in a list until it has n, then yield it.
Do not forget the last, smaller batch.
You cannot use len() or slicing, since an endless source has neither.
--- sol
def batches(items, n):
    b = []
    for x in items:
        b.append(x)
        if len(b) == n:
            yield b
            b = []
    if b:
        yield b
--- setup
import itertools
--- tests
list(batches([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]] ## a short last batch
list(batches([], 3)) == [] ## nothing in, nothing out
next(batches(itertools.count(), 3)) == [0, 1, 2] ## an endless source

=== p-memo | python | 2 | py-robust | Remember the answers
Write a decorator «remember» that stores the result for each set of positional arguments, so the function runs only once for the same input.
--- hints
A decorator takes a function and returns a new one.
Keep a dict that lives outside the inner function.
The tuple args can be the key.
--- sol
def remember(f):
    seen = {}
    def g(*args):
        if args not in seen:
            seen[args] = f(*args)
        return seen[args]
    return g
--- setup
_n = [0]
@remember
def _f(a, b):
    _n[0] += 1
    return a + b
@remember
def _fib(n): return n if n < 2 else _fib(n - 1) + _fib(n - 2)
_r = (_f(1, 2), _f(1, 2), _f(2, 1))
--- tests
_r == (3, 3, 3) ## right results
_n[0] == 2 ## runs once per input
_fib(80) == 23416728348467685 ## makes slow recursion fast

=== p-account | python | 2 | py-oop | A small bank account
Write a class «Account» with a start balance, «deposit(x)», «withdraw(x)», and a list «history» of amounts (minus for money out). Raise ValueError for amounts of zero or less, and when there is not enough money. A failed action must change nothing.
--- hints
Set balance and history in __init__.
Check first, change second.
Each object needs its own history list, so create it inside __init__.
--- sol
class Account:
    def __init__(self, balance=0):
        self.balance = balance
        self.history = []
    def deposit(self, x):
        if x <= 0:
            raise ValueError("amount must be positive")
        self.balance += x
        self.history.append(x)
    def withdraw(self, x):
        if x <= 0:
            raise ValueError("amount must be positive")
        if x > self.balance:
            raise ValueError("not enough money")
        self.balance -= x
        self.history.append(-x)
--- setup
def _fails(f, *a):
    try: f(*a)
    except ValueError: return True
    return False
_a = Account(10); _a.deposit(5); _a.withdraw(12); _b = Account()
--- tests
_a.balance == 3 and _a.history == [5, -12] ## keeps count
_fails(_a.withdraw, 4) and _a.balance == 3 and len(_a.history) == 2 ## refuses and changes nothing
_fails(_a.deposit, 0) and _fails(_a.withdraw, -1) ## refuses zero and minus
_b.history == [] ## each account has its own history

=== p-vector | python | 2 | py-dunder | Vectors you can add
Write a class «Vec(x, y)» so that a + b, a * 3, abs(a), a == b and repr(a) work. repr should look like Vec(3, 4).
--- hints
Each operator calls a method with two underscores on each side.
__add__, __mul__, __abs__, __eq__, __repr__.
__add__ should return a new Vec and leave both inputs as they are.
--- sol
class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, o):
        return Vec(self.x + o.x, self.y + o.y)
    def __mul__(self, k):
        return Vec(self.x * k, self.y * k)
    def __abs__(self):
        return (self.x**2 + self.y**2) ** .5
    def __eq__(self, o):
        return isinstance(o, Vec) and (self.x, self.y) == (o.x, o.y)
    def __repr__(self):
        return f"Vec({self.x}, {self.y})"
--- tests
Vec(1, 2) + Vec(2, 2) == Vec(3, 4) ## adds and compares
abs(Vec(3, 4)) == 5 ## length
repr(Vec(1, 1) * 3) == "Vec(3, 3)" ## scales and prints
Vec(1, 2) != "text" ## compares with other things safely

=== p-lru | python | 3 | py-memory | A cache with a limit
Write a class «Cache(size)» with «get(key)» (None if missing) and «put(key, value)». When it is full, throw out the entry that was used longest ago. Both actions should be quick, without scanning.
--- hints
"Used" means both get and put.
A dict remembers the order of insertion. How do you move a key to the end?
Pop the key and insert it again. The oldest key is next(iter(d)).
--- sol
class Cache:
    def __init__(self, size):
        self.size, self.d = size, {}
    def get(self, key):
        if key not in self.d:
            return None
        self.d[key] = self.d.pop(key)
        return self.d[key]
    def put(self, key, value):
        self.d.pop(key, None)
        self.d[key] = value
        if len(self.d) > self.size:
            del self.d[next(iter(self.d))]
--- setup
_c = Cache(2); _c.put("a", 1); _c.put("b", 2); _c.get("a"); _c.put("c", 3)
_e = Cache(2); _e.put("a", 1); _e.put("b", 2); _e.put("a", 9); _e.put("c", 3)
--- tests
_c.get("b") is None ## the longest unused goes
_c.get("a") == 1 and _c.get("c") == 3 ## the others stay
_e.get("a") == 9 and _e.get("b") is None ## put counts as use

=== p-islands | python | 3 | py-algos | Count the islands
Write «islands(grid)». The grid is a list of strings with # for land and . for water. Land joined up, down, left or right is one island. Return how many there are.
--- hints
Walk over all cells. When you meet land you have not visited, that is a new island.
Then visit everything joined to it, so it is not counted again.
Use a list as a to-do pile and a set of visited cells.
--- sol
def islands(grid):
    seen, n = set(), 0
    for r, row in enumerate(grid):
        for c, v in enumerate(row):
            if v != "#" or (r, c) in seen:
                continue
            n += 1
            todo = [(r, c)]
            while todo:
                y, x = todo.pop()
                if (y, x) in seen or not (0 <= y < len(grid) and 0 <= x < len(grid[y])) or grid[y][x] != "#":
                    continue
                seen.add((y, x))
                todo += [(y+1, x), (y-1, x), (y, x+1), (y, x-1)]
    return n
--- tests
islands(["##..", ".#..", "...#"]) == 2 ## two islands
islands(["#.#", ".#."]) == 3 ## corners do not join
islands(["...."]) == 0 ## only water
islands(["#" * 300] * 300) == 1 ## a large one

=== p-maze | python | 3 | py-algos | Shortest way out
Write «steps(maze)». The maze is a list of strings with S for start, E for exit, # for wall. Move up, down, left, right. Return the fewest steps, or -1 if there is no way.
--- hints
Search in rings: first all cells one step away, then two, and so on.
Use a queue: collections.deque, append on the right, popleft on the left.
Mark a cell as visited when you add it to the queue, not when you take it out.
--- sol
from collections import deque
def steps(maze):
    pos = {c: (r, k) for r, row in enumerate(maze) for k, c in enumerate(row) if c in "SE"}
    q, seen = deque([(pos["S"], 0)]), {pos["S"]}
    while q:
        (r, k), d = q.popleft()
        if (r, k) == pos["E"]:
            return d
        for a, b in ((r+1, k), (r-1, k), (r, k+1), (r, k-1)):
            if 0 <= a < len(maze) and 0 <= b < len(maze[a]) and maze[a][b] != "#" and (a, b) not in seen:
                seen.add((a, b))
                q.append(((a, b), d + 1))
    return -1
--- tests
steps(["S.E"]) == 2 ## a straight line
steps(["S#E", "...", "###"]) == 4 ## around a wall
steps(["S#E"]) == -1 ## no way

=== p-stairs | python | 2 | py-recursion | Ways up the stairs
Write «ways(n)». You climb 1 or 2 steps at a time. In how many ways can you climb n steps? It must be instant for n = 90.
--- hints
How did you reach the last step? From one below, or from two below.
So ways(n) = ways(n - 1) + ways(n - 2). Plain recursion repeats the same work again and again.
Keep only the last two numbers and loop upwards.
--- sol
def ways(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b
--- tests
[ways(i) for i in (1, 2, 3, 4)] == [1, 2, 3, 5] ## small cases
ways(90) == 4660046610375530309 ## large and quick

=== p-coins | python | 3 | py-algos | Fewest coins
Write «fewest(coins, total)». Return the smallest number of coins that adds up to total, or -1. Largest first does not always work: with 1, 3 and 4, the total 6 needs two coins.
--- hints
Solve all smaller totals first.
best[t] = 1 + the smallest best[t - c] over all coins c that fit.
Start with best[0] = 0 and infinity elsewhere.
--- sol
def fewest(coins, total):
    best = [0] + [float("inf")] * total
    for t in range(1, total + 1):
        for c in coins:
            if c <= t:
                best[t] = min(best[t], best[t - c] + 1)
    return best[total] if best[total] < float("inf") else -1
--- tests
fewest([1, 3, 4], 6) == 2 ## where greedy fails
fewest([2], 3) == -1 ## not possible
fewest([5, 10], 0) == 0 ## nothing to pay
fewest([1, 5, 12, 25], 9999) == 401 ## a large total

=== p-edit | python | 3 | py-algos | How far apart are two words?
Write «distance(a, b)»: the fewest letters to add, remove or replace to turn a into b. "kitten" to "sitting" is 3.
--- hints
Fill a table: the distance between the first i letters of a and the first j letters of b.
If the letters are equal, take the value from the diagonal. If not, 1 + the smallest of left, above and diagonal.
You only need the previous row and the current one.
--- sol
def distance(a, b):
    prev = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        cur = [i]
        for j, y in enumerate(b, 1):
            cur.append(prev[j-1] if x == y else 1 + min(prev[j-1], prev[j], cur[-1]))
        prev = cur
    return prev[-1]
--- tests
distance("kitten", "sitting") == 3 ## the example
distance("", "abc") == 3 ## from nothing
distance("same", "same") == 0 ## equal words

=== p-topo | python | 3 | py-algos | Which lesson first?
Write «order(needs)». needs maps each course to a list of courses that must come before it. Return one valid order as a list. If two are possible, take the one that is first in the alphabet. Return None if there is a circle.
--- hints
Which courses can you take right now? Those with nothing left to wait for.
Take the first of them in the alphabet, cross it off everywhere, and repeat.
If nothing is ready but courses remain, there is a circle. Remember that a needed course may not be a key itself.
--- sol
import heapq
def order(needs):
    names = set(needs) | {x for v in needs.values() for x in v}
    left = {n: set(needs.get(n, [])) for n in names}
    ready = [n for n in names if not left[n]]
    heapq.heapify(ready)
    out = []
    while ready:
        n = heapq.heappop(ready)
        out.append(n)
        for m in names:
            if n in left[m]:
                left[m].remove(n)
                if not left[m]:
                    heapq.heappush(ready, m)
    return out if len(out) == len(names) else None
--- tests
order({"ml": ["stats", "python"], "stats": ["maths"]}) == ["maths", "python", "stats", "ml"] ## respects the order
order({"a": ["b"], "b": ["a"]}) is None ## finds a circle
order({}) == [] ## nothing to do

=== c-wordcount | python | 1 | py-structures | Most common words
Write «top_words(text, k)». Lower-case the text, split on spaces, and return the k most common words as a list of (word, count). Break ties alphabetically.
--- hints
You need to map each word to a number. Which container does that?
Count first, then sort. The sort key can be a tuple: biggest count first, then the word.
sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:k]
--- sol
def top_words(text, k):
    counts = {}
    for w in text.lower().split():
        counts[w] = counts.get(w, 0) + 1
    return sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:k]
--- tests
top_words('a b a', 1) == [('a', 2)] ## finds the most common word
top_words('The the cat', 2) == [('the', 2), ('cat', 1)] ## ignores upper and lower case
top_words('b a', 2) == [('a', 1), ('b', 1)] ## breaks ties alphabetically
top_words('', 3) == [] ## handles empty text

=== c-twosum | python | 1 | py-structures | Pair that adds to a target
Write «two_sum(nums, target)». Return the two positions, as a tuple with the smaller first, whose values add to target. Return None if there is no pair. Aim for one pass.
--- hints
For each number, what other number would complete the pair?
Remember numbers you have already passed, together with their position.
Keep a dict: value to index. Check for target - n before you store n.
--- sol
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return (seen[target - n], i)
        seen[n] = i
    return None
--- tests
two_sum([2, 7, 11], 9) == (0, 1) ## finds a simple pair
two_sum([3, 3], 6) == (0, 1) ## works with equal values
two_sum([3, 1], 6) is None ## does not use one item twice
two_sum(list(range(200000)), 399997) == (199998, 199999) ## is quick on a long list
`);
