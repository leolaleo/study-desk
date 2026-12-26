/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== py-tuples | Tuples and unpacking | 7 | tuple, unpack, star, swap, pack
> A tuple is a small fixed group of values that belong together, and unpacking gives each one its own name.
& flow: ("Ana", 31) > name, age = > name is "Ana" > age is 31
Lists are for many things of the same kind. Tuples are for one thing with several parts, such as a point or a row. You cannot change a tuple after you made it, so it can also be a key in a dictionary.
~~~
point = (3, 4)
x, y = point
print("x is", x, "and y is", y)
a, b = 1, 2
a, b = b, a                       # swap without a helper
print(a, b)
first, *rest = [10, 20, 30, 40]
print(first, rest)
def low_high(v): return min(v), max(v)
low, high = low_high([5, 1, 9])
print(low, high)
visits = {("Oslo", 2025): 12, ("Pune", 2025): 30}
print(visits["Pune", 2025])
~~~
% A train ticket: from, to, price. Three facts, one ticket, and you cannot rub one out.
! A tuple with one value needs a comma: (5,) is a tuple, (5) is only the number 5.
? When would you choose a tuple and not a list? || When the number of parts is fixed and each place has its own meaning, or when I need a key for a dictionary. A list is better when things are added or removed.
@ What does a, b = b, a do? | It swaps the two values | It copies b into both | It raises an error | It makes a list || The right side is packed into a tuple first and then unpacked.
@ Which one is a tuple with one value? | (5,) | (5) | [5] | {5} || The comma makes the tuple, not the brackets.
@ What is rest after first, *rest = [1, 2, 3]? | [2, 3] | (1, 2) | 3 | [1, 2, 3] || The star collects everything that is left into a list.

=== py-sets | Sets: who is in, who is missing | 7 | set, union, intersection, difference, membership, unique
> A set is a bag without doubles, and it answers "is it in there?" at once.
& venn: came in May | came in June | came in both
Sets have no order and no doubles. They are made for comparing groups. Looking something up in a set takes the same short time for ten or for ten million things.
~~~
may, june = {"Ana", "Leo", "Mei"}, {"Leo", "Mei", "Sam"}
print("both    ", sorted(may & june))
print("left    ", sorted(may - june))
print("new     ", sorted(june - may))
print("everyone", sorted(may | june))
print(len(set("banana")), "different letters in banana")
import time
many = list(range(200_000)); fast = set(many)
t = time.perf_counter(); 199_999 in many; a = time.perf_counter() - t
t = time.perf_counter(); 199_999 in fast; b = time.perf_counter() - t
print("the set is faster:", b < a)
~~~
% A guest list at the door. The bouncer looks at it once and knows, and nobody is on it twice.
! {} is an empty dictionary. An empty set is set().
? You have 1 million ids and a list of 50,000 blocked ones. How do you filter? || Put the blocked ids into a set and keep the rows whose id is not in it. With a list every check would walk through 50,000 entries.
@ What is {1, 2, 3} & {2, 3, 4}? | {2, 3} | {1, 4} | {1, 2, 3, 4} | {1} || The & sign keeps only what is in both.
@ Why is "in" fast for a set? | It jumps to the right place by a hash | It is sorted | It is small | It stores two copies || A hash of the value says where to look.
@ How do you make an empty set? | set() | {} | [] | () || Curly brackets alone make a dictionary.

=== py-comprehend | Comprehensions and generator expressions | 8 | comprehension, generator expression, list comprehension, filter, map
> A comprehension builds a new list, set or dictionary from an old one in a single readable line.
& flow: take each x > keep it if … > change it > new list
Read it from the middle: for each x in the data, if it fits, take this. With round brackets nothing is stored. Each value is made only when somebody asks for it.
~~~
prices = [12, 80, 45, 7, 130]
print([p * 2 for p in prices if p > 10])
print({len(w) for w in ["a", "to", "be", "tree"]})
print({w: len(w) for w in ["ana", "leo"]})
grid = [[1, 2], [3, 4], [5, 6]]
print([v for row in grid for v in row])        # read it like two loops, from left to right
print(["high" if p > 50 else "low" for p in prices])
import sys
print(sys.getsizeof([n for n in range(100_000)]) > 1000 * sys.getsizeof(n for n in range(100_000)))
print(sum(p for p in prices))
~~~
% A machine on a belt: eggs come in, bad ones fall out, good ones get a stamp.
! Two loops and two conditions in one line are too much. Write a normal loop then.
? When is a generator expression better than a list? || When I walk through the values only once, for example in sum or any. It keeps one value in memory and not all of them. If I need the values twice or by position, I take a list.
@ What does [x for x in [1, 2, 3, 4] if x % 2] give? | [1, 3] | [2, 4] | [1, 2, 3, 4] | [True, False] || The rest is 1 for odd numbers, and 1 counts as true.
@ Where does the if else for changing values go? | Before the for | After the for | At the very end | It is not possible || A filter stands after the for, a choice of value before it.
@ What do round brackets make? | A generator that stores nothing | A tuple | A list | A set || The values are made one by one.

=== py-sort | Sorting anything | 7 | sort, sorted, key, lambda, stable, reverse, order
> Sorting needs one question: which value should I compare? You answer it with key.
& flow: each item > key gives a value > compare the values > items in order
«sorted» returns a new list. «.sort()» changes the list itself and returns nothing. Python's sort is stable: things that are equal keep their old order.
~~~
people = [("Leo", 25), ("Ana", 31), ("Mei", 25), ("Sam", 40)]
print(sorted(people, key=lambda p: p[1]))
print(sorted(people, key=lambda p: (-p[1], p[0])))      # oldest first, then by name
print(sorted(["b", "A", "c"]), sorted(["b", "A", "c"], key=str.lower))
print(sorted(["10", "9", "2"]), sorted(["10", "9", "2"], key=int))
print(max(people, key=lambda p: p[1])[0], "is the oldest")
order = {"low": 0, "mid": 1, "high": 2}
print(sorted(["high", "low", "mid"], key=order.get))
x = [3, 1, 2]; print(x.sort(), x)
~~~
% At school: line up by height. Then: line up by birthday. The same children, another key.
! x = x.sort() leaves you with None, because sort changes the list and returns nothing.
? How do you sort by score going down and by name going up? || With a pair as the key: minus the score, then the name. If the first value cannot be made negative, sort twice, first by the less important key, because the sort is stable.
@ What does [3, 1].sort() return? | None | [1, 3] | [3, 1] | An error || It sorts in place. Use sorted to get a new list.
@ Why does "10" come before "9"? | Text is compared letter by letter | 10 is smaller | It is a bug | The list is reversed || The letter 1 comes before the letter 9.
@ What does stable mean? | Equal items keep their order | It never fails | It uses no memory | It is always fast || So you can sort by several keys, one after the other.

=== py-collections | Counter, defaultdict and deque | 7 | collections, counter, defaultdict, deque, namedtuple, queue
> Three ready-made boxes save you from writing the same small loops again and again.
& grid: you want to ; take | count things ; Counter | group things ; defaultdict(list) | take from both ends ; deque
They are part of Python itself, in the module «collections». Each one is a normal dictionary or list with one extra talent.
~~~
from collections import Counter, defaultdict, deque
words = "to be or not to be that is the question".split()
c = Counter(words); print(c.most_common(2), c["missing"])
print(Counter("aab") - Counter("ab"))
groups = defaultdict(list)
for w in words: groups[len(w)].append(w)
print(dict(groups))
last3 = deque(maxlen=3)
for n in range(6): last3.append(n)
print(last3)
q = deque(["Ana", "Leo"]); q.append("Mei"); print(q.popleft(), "is first,", len(q), "still wait")
~~~
% Counter is the tally on a beer mat, defaultdict is a wall of drawers that appear when you need them, deque is a queue at the bakery.
! Reading a missing key in a defaultdict creates it. Use .get() if you only want to look.
? Why use a deque and not a list for a queue? || Taking the first item from a list moves all the others by one place, so it gets slow for long lists. A deque takes from both ends in constant time.
@ What does Counter return for something it never saw? | 0 | An error | None | 1 || That makes it handy for counting.
@ What does deque(maxlen=3) do when a fourth item comes? | It drops the oldest | It raises an error | It ignores the new one | It grows || So it always holds the last three.
@ defaultdict(list) helps you to | group items by a key | sort a dictionary | count to ten | copy a list || A missing key starts with an empty list.

=== py-datetime | Dates and times in Python | 8 | datetime, timedelta, timezone, strftime, date, iso
> Keep times as real dates, not as text, and always know which time zone they are in.
& flow: text "2026-03-01" > a real date > add, subtract, compare > text again, for people
A «date» is a day, a «datetime» is a moment, a «timedelta» is a length of time. For people, turn it into text at the very end. For computers, use the ISO form 2026-03-01T09:30.
~~~
from datetime import date, datetime, timedelta, timezone
d = date.fromisoformat("2026-03-01")
print(d + timedelta(days=30), d.strftime("%A %d %B"), d.weekday())
print((date(2026, 12, 25) - d).days, "days until 25 December")
a = datetime(2026, 3, 1, 9, 30, tzinfo=timezone.utc)
b = a.astimezone(timezone(timedelta(hours=5, minutes=30)))
print(a.isoformat(), "is", b.strftime("%H:%M"), "in India. Same moment:", a == b)
print(datetime.strptime("31/01/26", "%d/%m/%y").date())
last = (date(2026, 3, 1) - timedelta(days=1)); print("last day of February:", last.day)
try: a < datetime(2026, 3, 1)
except TypeError as e: print("cannot compare:", e)
~~~
% A birthday party at 3 o'clock. For your aunt in another country, 3 o'clock is another moment.
! 03/04 is 3 April in Europe and March 4 in America. Write dates as 2026-04-03.
? How do you store times in a system with users in many countries? || Store the moment in UTC and the user's time zone name next to it. Convert to local time only for showing. For future appointments keep the local time too, because clock rules can change.
@ What do you get when you subtract two dates? | A timedelta | A date | A number of seconds as text | An error || It is a length of time, with .days.
@ What is the safest way to write a date as text? | 2026-04-03 | 03/04/26 | 4.3.26 | April || It is clear everywhere, and it also sorts correctly.
@ What does UTC give you? | One common clock for everyone | The time in London in summer | Your local time | The date only || Store in UTC, show in local time.

=== py-paths | Folders, files and command line arguments | 7 | pathlib, path, glob, argparse, folder, os
> pathlib treats a path as an object, so your program works on every computer.
& tree: project | data: may.csv; june.csv | src: clean.py | README
Do not glue paths together with plus and slashes. Windows and Mac write them differently. With «Path» you join them with a slash operator, and Python does the rest.
~~~
from pathlib import Path
import tempfile, argparse
base = Path(tempfile.mkdtemp())
(base / "data").mkdir()
for name in ("may.csv", "june.csv", "notes.txt"):
    (base / "data" / name).write_text(f"hello from {name}\n")
for p in sorted((base / "data").glob("*.csv")):
    print(p.name, p.stem, p.suffix, p.stat().st_size, "bytes")
print((base / "data" / "july.csv").exists())
print((base / "data" / "may.csv").read_text().strip())
args = argparse.ArgumentParser()
args.add_argument("file"); args.add_argument("--top", type=int, default=5)
print(args.parse_args(["sales.csv", "--top", "3"]))
~~~
% A postal address: country, city, street, door. The path is the address of a file.
! A path like C:\Users\me works only on your computer. Start from the folder of the project.
? How do you read all CSV files in a folder into one table? || Loop over the folder with glob("*.csv"), read each file, add a column with the file name, and join them with pandas concat. The name tells me later where a row came from.
@ What does p.stem give for may.csv? | may | .csv | may.csv | csv || The name without the ending.
@ How do you join two parts with pathlib? | base / "data" | base + "data" | base & "data" | join(base) || The slash is made for it.
@ What does glob("*.csv") find? | All files that end with .csv | One file | Only new files | All folders || The star stands for any text.

=== py-generators | Generators and yield | 8 | generator, yield, lazy, stream, pipeline, iterator
> A function with yield hands out one value, waits, and goes on from the same place when you ask again.
& cycle: ask for the next one > run until yield > hand over the value > wait
Normal functions run once and are finished. A generator remembers where it was. So you can work through a file of 50 gigabytes with a few kilobytes of memory.
~~~
def countdown(n):
    while n:
        yield n
        n -= 1
g = countdown(3); print(next(g), next(g), next(g), next(g, "empty"))
def lines():
    for i in range(1, 7): yield f"{i},{'refund' if i % 3 == 0 else 'paid'}"
def rows(ls):
    for l in ls: yield l.split(",")
def only(rs, what):
    for i, kind in rs:
        if kind == what: yield int(i)
print(list(only(rows(lines()), "refund")))            # each line runs through all three steps alone
def batches(xs, size):
    box = []
    for x in xs:
        box.append(x)
        if len(box) == size: yield box; box = []
    if box: yield box
print(list(batches(range(7), 3)))
~~~
% A toaster hands over one slice at a time. It does not toast the whole loaf in the morning.
! A generator can be used only once. After that it is empty, without any error.
? Why build a chain of generators and not three lists? || With lists each step stores everything. In a chain each row walks through all steps before the next one is read. Memory stays small, and the first result comes at once.
@ What happens at yield? | The value goes out and the function pauses | The function ends | The list is printed | An error is raised || It continues there at the next request.
@ What does list(g) give the second time? | An empty list | The same values | An error | None || The generator is used up.
@ Generators are most useful for | data that does not fit in memory | sorting | very short lists | changing values in place || They keep one item at a time.

=== py-clean | Clean code: names, small functions, simple design | 8 | clean code, naming, refactor, design, solid, dry, readable
> Code is read far more often than it is written, so write it for the next reader.
& vs: Hard to read: x, tmp2, data_final; one function with 200 lines; comments that explain what | Easy to read: price_with_tax; one job per function; comments that explain why
Good names make most comments unnecessary. A function should do one thing and fit on the screen. Say the same thing in one place only. And do not build for a future that may never come.
~~~
# before
def f(d, t):
    r = 0
    for x in d:
        if x[2] == 1 and x[1] > 0:
            r += x[1] * 1.19 if t else x[1]
    return r
# after
TAX = 1.19
def is_paid(order): return order["paid"] and order["amount"] > 0
def with_tax(amount): return amount * TAX
def revenue(orders, tax=False):
    """Sum of all paid orders, with tax if wanted."""
    amounts = [o["amount"] for o in orders if is_paid(o)]
    return round(sum(map(with_tax, amounts) if tax else amounts), 2)
orders = [dict(amount=100, paid=True), dict(amount=50, paid=False), dict(amount=20, paid=True)]
print(revenue(orders), revenue(orders, tax=True), "same as before:", round(f([(0, 100, 1), (0, 50, 0), (0, 20, 1)], True), 2))
~~~
% A kitchen where every jar has a label. You can cook there on your first day.
! Changing how code looks and what it does in the same step hides mistakes. Do one, test, then the other.
? What do you change first in a messy script? || First I write a test that keeps today's result. Then I give clear names, cut out functions, and remove doubles, in small steps, running the test after each one.
@ Which comment is useful? | Why this unusual rule exists | That i is increased by 1 | The name of the function | The date of today || The code already says what it does.
@ What does DRY mean? | Say each thing in one place | Never use comments | Delete old files | Write short names || Copies drift apart when only one is changed.
@ A function of 200 lines should | be cut into smaller ones | get more comments | be deleted | stay, if it works || Small parts can be named, tested and used again.

=== py-graphs | Stacks, queues, trees and graphs | 9 | stack, queue, tree, graph, bfs, dfs, shortest path
> Many problems are a net of points and lines, and you walk through it either wide or deep.
& vs: Wide (BFS): use a queue; look at all neighbours first; finds the shortest way | Deep (DFS): use a stack; follow one path to the end; finds parts and circles
A stack gives you the newest thing first, a queue the oldest. The same few lines of code walk wide with a queue and deep with a stack.
~~~
from collections import deque
roads = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"], "X": ["Y"], "Y": ["X"]}
def shortest(start, goal):
    came, todo = {start: None}, deque([start])
    while todo:
        now = todo.popleft()
        if now == goal:
            way = []
            while now: way.append(now); now = came[now]
            return way[::-1]
        for n in roads[now]:
            if n not in came: came[n] = now; todo.append(n)
print(shortest("A", "E"), shortest("A", "X"))
def group(start):
    seen, stack = set(), [start]
    while stack:
        n = stack.pop()
        if n not in seen: seen.add(n); stack += roads[n]
    return sorted(seen)
print(group("A"), group("X"))
def balanced(s, pairs={")": "(", "]": "["}):
    st = []
    for c in s:
        if c in "([": st.append(c)
        elif c in pairs and (not st or st.pop() != pairs[c]): return False
    return not st
print(balanced("a[(b)]"), balanced("([)]"))
~~~
% Lost keys: search every corner of this room first (wide), or follow one trail until it ends (deep).
! Without remembering where you were, you walk in circles for ever.
? Why does BFS find the shortest path? || It visits all points at distance one, then two, and so on. The first time it reaches the goal, no shorter way can exist. This holds when each step costs the same; otherwise use Dijkstra.
@ Which box does a wide search use? | A queue | A stack | A set of numbers | A sorted list || First in, first out keeps the order of the distance.
@ What stops a search from running for ever? | A set of visited points | A timer | A sorted graph | A tree || Every point is handled only once.
@ To check brackets you use | a stack | a queue | a counter for each letter | a sorted list || The last opened bracket must be closed first.

=== py-dp | Dynamic programming | 9 | dynamic programming, memo, subproblem, coin change, knapsack, table
> Solve each small question once, write the answer down, and build the big answer from it.
& cells: 1 1 2 3 5 *8* 13 | each number is made from the two before it
It works when a big problem contains the same small problems again and again. Find the rule that joins small answers, fill a table from small to large, and read the last cell.
~~~
def coins(target, kinds):
    best = [0] + [None] * target                  # fewest coins for each amount
    for t in range(1, target + 1):
        c = [best[t - k] for k in kinds if k <= t and best[t - k] is not None]
        if c: best[t] = min(c) + 1
    return best[target]
print(coins(12, [1, 5, 6]), "coins for 12 (6 + 6)")
print(coins(10, [1, 5, 6]), "coins for 10 (5 + 5). Largest first would need 6+1+1+1+1 = 5")
def longest_common(a, b):
    row = [0] * (len(b) + 1)
    for x in a:
        new = [0]
        for j, y in enumerate(b): new.append(row[j] + 1 if x == y else max(row[j + 1], new[j]))
        row = new
    return row[-1]
print(longest_common("kitchen", "chicken"))
def ways(steps):
    a, b = 1, 1
    for _ in range(steps - 1): a, b = b, a + b
    return b
print([ways(n) for n in range(1, 8)])
~~~
% Climbing stairs with a pencil: on every step you write how many ways lead there.
! Taking the best next step is not the same. Greedy choices can miss the best total.
? How do you see that a problem fits dynamic programming? || It asks for the best, the longest or the number of ways, and the answer for a large size can be written with answers for smaller sizes that repeat. Then I define the state, the rule, the start values and the order.
@ What does the table store? | Answers to smaller problems | All possible inputs | The code | Random numbers || So nothing is worked out twice.
@ Fewest coins for 10 with 1, 5 and 6? | 2 | 5 | 3 | 10 || 5 + 5. Taking the 6 first would need five coins.
@ What do you need besides the rule? | Start values | A graph | A lambda | Sorted input || For example: zero coins for the amount zero.
`);
