/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== j-second | algo | 1 | py-loops | The silver medal
Write «second(nums)»: the second largest different number. None if there is none. Walk through the list only once.
--- hints
Remember two numbers: the best and the one behind it.
A new best pushes the old one to second place.
Equal to the best does not count.
--- sol
def second(nums):
    a = b = None
    for n in nums:
        if a is None or n > a:
            a, b = n, a
        elif n < a and (b is None or n > b):
            b = n
    return b
--- tests
second([5, 9, 9, 7]) == 7 ## 9 stands there twice
second([3]) is None ## only one
second([1, 2]) == 1 ## two numbers

=== j-rotate | algo | 1 | py-slicing | The carousel
Write «turn(row, k)»: turn the list k places to the right. k may be larger than the list, or negative.
--- hints
The last k go to the front.
k % len(row) makes k small and positive.
An empty list has no length to divide by.
--- sol
def turn(row, k):
    if not row:
        return []
    k %= len(row)
    return row[-k:] + row[:-k] if k else row[:]
--- tests
turn([1, 2, 3, 4], 1) == [4, 1, 2, 3] ## one place
turn([1, 2, 3], 7) == [3, 1, 2] ## twice around and one more
turn([1, 2, 3], -1) == [2, 3, 1] ## to the left

=== j-pivot | algo | 2 | zx-prefixsum | The point of balance
Write «balance(w)»: the first place where the sum on the left equals the sum on the right (the place itself does not count). -1 if there is none.
--- hints
The sum of everything is known once.
Walking to the right, the left sum grows.
right = total - left - w[i].
--- sol
def balance(w):
    total, left = sum(w), 0
    for i, x in enumerate(w):
        if left == total - left - x:
            return i
        left += x
    return -1
--- tests
balance([1, 7, 3, 6, 5, 6]) == 3 ## 11 on both sides
balance([1, 2, 3]) == -1 ## nowhere
balance([2, 1, -1]) == 0 ## nothing on the left

=== j-common3 | algo | 2 | zx-twopointers | Days when all three are free
Three sorted lists of free days. Write «common(a, b, c)»: the days that are in all three, sorted.
--- hints
One finger on each list.
All three equal? Note it and move all.
Otherwise move the finger on the smallest day.
--- sol
def common(a, b, c):
    i = j = k = 0
    r = []
    while i < len(a) and j < len(b) and k < len(c):
        lo = min(a[i], b[j], c[k])
        if a[i] == b[j] == c[k]:
            r.append(lo)
        i += a[i] == lo
        j += b[j] == lo
        k += c[k] == lo
    return r
--- tests
common([1, 3, 5, 9], [3, 4, 5], [2, 3, 5, 8]) == [3, 5] ## two days
common([1], [2], [3]) == [] ## never
common([], [1], [1]) == [] ## one is never free

=== j-permcheck | algo | 2 | py-collections | Hidden in the text, shuffled
Write «hidden(word, text)»: is there a piece of text that consists of exactly the letters of word, in any order?
--- hints
Look through a window as long as the word.
Count the letters in the window.
Move: one letter comes in, one goes out.
--- sol
from collections import Counter
def hidden(word, text):
    n, need = len(word), Counter(word)
    have = Counter(text[:n])
    for i in range(n, len(text)):
        if have == need:
            return True
        have[text[i]] += 1
        have[text[i - n]] -= 1
    return have == need
--- tests
hidden("ab", "xxbaoo") is True ## ba
hidden("ab", "axb") is False ## something in between
hidden("abc", "ab") is False ## text too short

=== j-gasbill | algo | 1 | py-comprehend | Steps of a price list
The first 100 units cost 1 each, the next 100 cost 2 each, everything above costs 3 each. Write «bill(units)».
--- hints
Split the units into three parts.
min(units, 100) is the first part.
max(..., 0) if a part is not reached.
--- sol
def bill(units):
    a = min(units, 100)
    b = min(max(units - 100, 0), 100)
    c = max(units - 200, 0)
    return a + 2 * b + 3 * c
--- tests
bill(50) == 50 ## only the first step
bill(150) == 200 ## 100 and 50 times 2
bill(250) == 450 ## all three steps

=== j-zigzag | algo | 2 | py-slicing | Writing in a zigzag
Text is written in a zigzag over n rows (down, then up) and then read row by row. Write «zigzag(s, n)». For "PAYPAL", 3 the answer is "PAAPLY".
--- hints
Make one box per row.
Walk down and up with a step of 1 or -1.
Turn round at the first and last row.
--- sol
def zigzag(s, n):
    rows, r, d = [""] * n, 0, 1
    for c in s:
        rows[r] += c
        if n > 1:
            d = 1 if r == 0 else -1 if r == n - 1 else d
            r += d
    return "".join(rows)
--- tests
zigzag("PAYPAL", 3) == "PAAPLY" ## three rows
zigzag("abc", 1) == "abc" ## one row
zigzag("abcd", 2) == "acbd" ## two rows

=== j-hour-angle | algo | 1 | py-numbers | The angle between the hands
Write «angle(h, m)»: the smaller angle in degrees between the hour hand and the minute hand.
--- hints
The minute hand moves 6 degrees a minute.
The hour hand moves 30 degrees an hour and also half a degree a minute.
More than 180? Take the other side.
--- sol
def angle(h, m):
    d = abs(30 * (h % 12) + m / 2 - 6 * m)
    return min(d, 360 - d)
--- tests
angle(3, 0) == 90 ## a right angle
angle(12, 0) == 0 ## on top of each other
angle(9, 30) == 105 ## the hour hand is already on its way

=== j-merge-names | algo | 2 | py-graphs | The same person, several addresses
Each entry is a list of mail addresses of one account. Accounts that share an address belong to the same person. Write «persons(accounts)»: how many different persons are there?
--- hints
Accounts are points, a shared address ties two together.
Each account points to a boss (union find).
Remember for every address the first account that had it.
--- sol
def persons(accounts):
    boss = list(range(len(accounts)))
    def top(i):
        while boss[i] != i:
            i = boss[i]
        return i
    first = {}
    for i, mails in enumerate(accounts):
        for m in mails:
            boss[top(i)] = top(first.setdefault(m, i))
    return sum(boss[i] == i for i in range(len(boss)))
--- tests
persons([["a", "b"], ["b", "c"], ["d"]]) == 2 ## the first two are one
persons([["a"], ["b"], ["a", "b"]]) == 1 ## the third ties both
persons([]) == 0 ## nobody

=== j-stairs-min | algo | 2 | py-dp | The cheapest way up the stairs
Each step has a cost. You may begin on step 0 or 1 and climb one or two at a time. Write «climb(cost)»: the lowest cost to get past the last step.
--- hints
For each step: how cheaply do I get here?
From one or two steps below.
Two numbers to remember are enough.
--- sol
def climb(cost):
    a = b = 0
    for c in cost:
        a, b = b, min(a, b) + c
    return min(a, b)
--- tests
climb([10, 15, 20]) == 15 ## begin on 15, jump two
climb([1, 100, 1, 1, 100, 1]) == 4 ## around the expensive ones
climb([]) == 0 ## no stairs

=== j-minplat | algo | 2 | zx-heap | How many platforms?
Trains with (arrival, departure). A train that leaves at 10 and one that arrives at 10 need two platforms. Write «platforms(trains)»: the smallest number.
--- hints
Look at all times in order.
Arrival plus 1, departure minus 1.
At the same time the arrival comes first.
--- sol
def platforms(trains):
    t = [(a, 0) for a, _ in trains] + [(d, 1) for _, d in trains]
    now = best = 0
    for _, leaves in sorted(t):
        now += -1 if leaves else 1
        best = max(best, now)
    return best
--- tests
platforms([(9, 10), (10, 11)]) == 2 ## both at ten
platforms([(9, 10), (11, 12)]) == 1 ## one after the other
platforms([]) == 0 ## no trains

=== j-coins-ways2 | algo | 1 | zx-greedy | Change with few coins
Coins of 25, 10, 5 and 1 cent. Write «change(cents)»: how many coins do you give back, taking the largest first?
--- hints
Begin with the largest coin.
divmod gives how many fit and what is left.
Add up the numbers.
--- sol
def change(cents):
    n = 0
    for c in (25, 10, 5, 1):
        k, cents = divmod(cents, c)
        n += k
    return n
--- tests
change(41) == 4 ## 25, 10, 5, 1
change(0) == 0 ## nothing
change(99) == 9 ## three quarters, two tens, four ones

=== j-islandsize | algo | 2 | zx-dfs | The largest island
A map as a list of texts, "#" is land. Fields that touch on a side belong together. Write «largest(grid)»: the number of fields of the largest island.
--- hints
Put all land fields into a set.
Take one out and with it all that can be reached.
Count them, remember the largest.
--- sol
def largest(grid):
    land = {(r, c) for r, row in enumerate(grid) for c, x in enumerate(row) if x == "#"}
    best = 0
    while land:
        todo, size = [land.pop()], 0
        while todo:
            r, c = todo.pop()
            size += 1
            for p in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if p in land:
                    land.remove(p)
                    todo.append(p)
        best = max(best, size)
    return best
--- tests
largest(["##..", "#..#", "...#"]) == 3 ## three and two
largest(["....", "...."]) == 0 ## only water
largest(["#.#", ".#."]) == 1 ## corners do not count

=== j-knight | algo | 3 | zx-bfs | The knight's shortest way
On an 8 by 8 board (rows and columns 0 to 7). Write «jumps(a, b)»: the smallest number of knight moves from field a to field b.
--- hints
A search in rings: first all fields with one jump, then with two.
The eight jumps are (1, 2), (2, 1) and so on.
Remember where you have been.
--- sol
def jumps(a, b):
    ring, seen, n = {a}, {a}, 0
    J = [(x, y) for x in (-2, -1, 1, 2) for y in (-2, -1, 1, 2) if abs(x) != abs(y)]
    while b not in ring:
        ring = {(r + x, c + y) for r, c in ring for x, y in J if 0 <= r + x < 8 and 0 <= c + y < 8} - seen
        seen |= ring
        n += 1
    return n
--- tests
jumps((0, 0), (1, 2)) == 1 ## one jump
jumps((0, 0), (7, 7)) == 6 ## corner to corner
jumps((3, 3), (3, 3)) == 0 ## already there

=== j-lis-dolls | algo | 3 | py-dp | Dolls inside dolls
A doll (width, height) fits into another if both are smaller. Write «stack(dolls)»: the largest number of dolls that fit into each other.
--- hints
Sort by size.
For each doll: the best number of a smaller one, plus 1.
The largest of all numbers is the answer.
--- sol
def stack(dolls):
    d = sorted(dolls)
    best = []
    for i, (w, h) in enumerate(d):
        best.append(1 + max((best[k] for k in range(i) if d[k][0] < w and d[k][1] < h), default=0))
    return max(best, default=0)
--- tests
stack([(5, 4), (6, 4), (6, 7), (2, 3)]) == 3 ## 2x3, 5x4, 6x7
stack([(1, 1), (1, 1)]) == 1 ## equal ones do not fit
stack([]) == 0 ## no dolls

=== j-brackets-fix | algo | 2 | zx-stackqueue | Throw out wrong brackets
Write «repair(s)»: take out as few round brackets as possible so that the rest fits. Of an open one that is never closed, that one goes; of a closed one without an open one, that one goes.
--- hints
Remember the places of open brackets.
A closing one without a partner goes at once.
What is left open in the end goes too.
--- sol
def repair(s):
    r, still_open = list(s), []
    for i, c in enumerate(s):
        if c == "(":
            still_open.append(i)
        elif c == ")":
            if still_open:
                still_open.pop()
            else:
                r[i] = ""
    for i in still_open:
        r[i] = ""
    return "".join(r)
--- tests
repair("a)b(c)d") == "ab(c)d" ## one too many
repair("))((") == "" ## none fits
repair("(a(b)") == "a(b)" ## the first is never closed

=== j-interval-insert | algo | 2 | py-algos | One more appointment
Sorted appointments (start, end) that do not overlap. Write «insert(plan, new)»: put in a new one and join what overlaps or touches.
--- hints
Three groups: before, touching, after.
Touching ones make the new one longer.
Before means: ends before new begins.
--- sol
def insert(plan, new):
    a, b = new
    before = [p for p in plan if p[1] < a]
    after = [p for p in plan if p[0] > b]
    mid = [p for p in plan if p[1] >= a and p[0] <= b]
    for s, e in mid:
        a, b = min(a, s), max(b, e)
    return before + [(a, b)] + after
--- tests
insert([(1, 3), (6, 9)], (2, 5)) == [(1, 5), (6, 9)] ## joins the first
insert([(1, 2), (8, 9)], (4, 5)) == [(1, 2), (4, 5), (8, 9)] ## free space
insert([], (1, 2)) == [(1, 2)] ## the first one

=== j-subsets-sum | algo | 2 | py-recursion | Exactly this amount of money
Write «exact(coins, goal)»: can you pay exactly this amount with some of the coins, each used at most once?
--- hints
Remember all sums you can reach.
Each coin makes new sums out of the old ones.
A set keeps them apart.
--- sol
def exact(coins, goal):
    can = {0}
    for c in coins:
        can |= {s + c for s in can if s + c <= goal}
    return goal in can
--- tests
exact([3, 5, 9], 14) is True ## 5 and 9
exact([3, 5, 9], 10) is False ## not possible
exact([], 0) is True ## nothing for nothing

=== j-textdiff | algo | 3 | py-dp | The longest piece in common
Write «shared(a, b)»: the longest piece of text without gaps that stands in both. The first one if there are several.
--- hints
Compare each letter of a with each of b.
Equal? Then the piece is one longer than the one before (up and to the left).
Remember length and end of the best.
--- sol
def shared(a, b):
    best, end, row = 0, 0, [0] * (len(b) + 1)
    for i, x in enumerate(a):
        new = [0]
        for j, y in enumerate(b):
            new.append(row[j] + 1 if x == y else 0)
            if new[-1] > best:
                best, end = new[-1], i + 1
        row = new
    return a[end - best:end]
--- tests
shared("gardener", "harden") == "arden" ## five letters
shared("abc", "xyz") == "" ## nothing
shared("aa", "aaa") == "aa" ## the whole short one

=== j-gridpaths-block | algo | 2 | py-dp | Ways around the holes
A field as a list of texts, "#" is a hole. You go only right or down from top left to bottom right. Write «ways(grid)»: how many ways are there?
--- hints
Ways to a field = ways from above + from the left.
A hole has 0 ways.
One row is enough as a memory.
--- sol
def ways(grid):
    row = [1] + [0] * (len(grid[0]) - 1)
    for line in grid:
        for c, x in enumerate(line):
            if x == "#":
                row[c] = 0
            elif c:
                row[c] += row[c - 1]
    return row[-1]
--- tests
ways(["...", ".#.", "..."]) == 2 ## around the hole
ways(["..", ".."]) == 2 ## free field
ways([".#", "#."]) == 0 ## no way through

=== j-robot-loop | algo | 1 | zx-statemachine | Does the robot walk in a circle?
A robot repeats orders for ever: "G" one step, "L" and "R" turn. It starts looking north. Write «circle(orders)»: does it stay near its start?
--- hints
Play the orders once.
Is it back at the start? Then yes.
Does it look in another direction than north? Then after four rounds it is back as well.
--- sol
def circle(orders):
    x = y = 0
    dx, dy = 0, 1
    for o in orders:
        if o == "G":
            x, y = x + dx, y + dy
        elif o == "L":
            dx, dy = -dy, dx
        else:
            dx, dy = dy, -dx
    return (x, y) == (0, 0) or (dx, dy) != (0, 1)
--- tests
circle("GL") is True ## a small square
circle("GG") is False ## always on to the north
circle("GGLLGG") is True ## there and back

=== j-digits-sum2 | algo | 1 | zx-recursion | How many steps to a palindrome?
Add a number to itself written backwards until it reads the same both ways. Write «steps(n)»: how many additions are needed? Give up after 50 and return -1.
--- hints
str(n)[::-1] turns it round.
Check first, then add.
A for loop with 51 rounds.
--- sol
def steps(n):
    for k in range(51):
        r = int(str(n)[::-1])
        if n == r:
            return k
        n += r
    return -1
--- tests
steps(87) == 4 ## 87, 165, 726, 1353, 4884
steps(121) == 0 ## already one
steps(196) == -1 ## nobody knows an end

=== j-sorted-sq | algo | 1 | zx-twopointers | Squares in order
A sorted list, also with negative numbers. Write «squares(nums)»: the squares, sorted, without calling a sort.
--- hints
The largest squares are at the two ends.
Two fingers, one at each end.
Fill the result from the back.
--- sol
def squares(nums):
    a, b, r = 0, len(nums) - 1, []
    while a <= b:
        if abs(nums[a]) > abs(nums[b]):
            r.append(nums[a] ** 2)
            a += 1
        else:
            r.append(nums[b] ** 2)
            b -= 1
    return r[::-1]
--- tests
squares([-4, -1, 0, 3]) == [0, 1, 9, 16] ## both sides
squares([1, 2]) == [1, 4] ## only positive
squares([]) == [] ## empty

=== j-parking-lot | algo | 2 | py-oop | A car park with floors
Write a class «Park(sizes)» (free places per floor). «enter()» returns the lowest floor with a free place and takes it, or -1. «leave(floor)» frees one place.
--- hints
Keep a list with free places.
Look from floor 0 upwards.
next(..., -1) gives the first or -1.
--- sol
class Park:
    def __init__(self, sizes):
        self.free = list(sizes)
    def enter(self):
        f = next((i for i, n in enumerate(self.free) if n), -1)
        if f >= 0:
            self.free[f] -= 1
        return f
    def leave(self, floor):
        self.free[floor] += 1
--- tests
(lambda p: [p.enter(), p.enter(), p.enter()])(Park([1, 1])) == [0, 1, -1] ## full
(lambda p: [p.enter(), p.enter(), p.leave(0), p.enter()][3])(Park([1, 1])) == 0 ## one leaves
Park([]).enter() == -1 ## no floors

=== j-huffman-len | algo | 3 | zx-heap | How short can the message become?
Frequent letters get short codes (Huffman). Write «bits(text)»: the number of bits of the best code. A text with only one kind of letter needs 1 bit per letter.
--- hints
Count the letters.
Join the two rarest again and again.
The sum of all joined weights is the number of bits.
--- sol
import heapq
from collections import Counter
def bits(text):
    h = list(Counter(text).values())
    if len(h) < 2:
        return len(text)
    heapq.heapify(h)
    total = 0
    while len(h) > 1:
        n = heapq.heappop(h) + heapq.heappop(h)
        total += n
        heapq.heappush(h, n)
    return total
--- tests
bits("aabc") == 6 ## 1, 1, 2, 2 bits
bits("aaaa") == 4 ## only one kind
bits("") == 0 ## nothing

=== j-topo-weeks | algo | 2 | zx-topo | How many semesters?
«needs» is a dictionary course to list of courses that must come before. You may take any number at once. Write «semesters(needs)»: the smallest number, or -1 if it goes in a circle.
--- hints
In the first semester: all courses without needs.
Then all whose needs are done.
No course possible, but some left? A circle.
--- sol
def semesters(needs):
    done, n = set(), 0
    left = set(needs)
    while left:
        now = {c for c in left if set(needs[c]) <= done}
        if not now:
            return -1
        done |= now
        left -= now
        n += 1
    return n
--- tests
semesters({"math": [], "stats": ["math"], "ml": ["stats"]}) == 3 ## one after another
semesters({"a": [], "b": []}) == 1 ## all at once
semesters({"a": ["b"], "b": ["a"]}) == -1 ## circle

=== j-wave | algo | 1 | zx-greedy | High, low, high, low
Write «wave(nums)»: sort the numbers and then swap neighbours in pairs, so that you get high, low, high, low. For [1, 2, 3, 4] it is [2, 1, 4, 3].
--- hints
Sort first.
Go through in steps of 2.
r[i], r[i+1] = r[i+1], r[i].
--- sol
def wave(nums):
    r = sorted(nums)
    for i in range(0, len(r) - 1, 2):
        r[i], r[i + 1] = r[i + 1], r[i]
    return r
--- tests
wave([4, 1, 3, 2]) == [2, 1, 4, 3] ## two pairs
wave([3, 1, 2]) == [2, 1, 3] ## one is left over
wave([]) == [] ## empty

=== j-nim-xor | algo | 2 | cs-bits | Three heaps of matches
Two players take from one heap as many matches as they like. Whoever takes the last one wins. Write «first_wins(heaps)»: does the first player win if both play perfectly?
--- hints
Try heaps [1, 1]: the first one loses.
XOR of all heaps: 0 means lost.
^ is XOR in Python.
--- sol
def first_wins(heaps):
    x = 0
    for h in heaps:
        x ^= h
    return x != 0
--- tests
first_wins([1, 1]) is False ## the other one copies you
first_wins([3, 4, 5]) is True ## there is a good move
first_wins([]) is False ## nothing to take

=== j-gray | algo | 2 | cs-bits | Only one switch at a time
Write «gray(n)»: a list of all 2^n numbers beginning with 0, so that neighbours differ in exactly one bit (the usual Gray code).
--- hints
The i-th number is i XOR (i halved).
i >> 1 halves.
1 << n is 2 to the power of n.
--- sol
def gray(n):
    return [i ^ (i >> 1) for i in range(1 << n)]
--- tests
gray(2) == [0, 1, 3, 2] ## 00, 01, 11, 10
gray(0) == [0] ## no switch
all(bin(a ^ b).count("1") == 1 for a, b in zip(gray(5), gray(5)[1:])) ## always one bit

=== j-power2 | algo | 1 | cs-bits | Is it a power of two?
Write «power(n)»: is n one of 1, 2, 4, 8, 16 ...? Without a loop.
--- hints
In binary such a number is a 1 with zeros behind it.
One less makes 0111.
n & (n - 1) is then 0.
--- sol
def power(n):
    return n > 0 and n & (n - 1) == 0
--- tests
power(64) is True ## yes
power(12) is False ## no
power(0) is False ## zero is not one

=== j-missing2 | algo | 2 | zx-prefixsum | The gap in the row
A sorted list of numbers without doubles, for example [4, 7, 9, 10]. Write «gap(nums, k)»: the k-th number that is missing after nums[0].
--- hints
How many are missing up to place i? nums[i] - nums[0] - i.
Search by halving.
Then count on from the last fitting one.
--- sol
def gap(nums, k):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        m = (lo + hi + 1) // 2
        if nums[m] - nums[0] - m < k:
            lo = m
        else:
            hi = m - 1
    return nums[0] + lo + k
--- tests
gap([4, 7, 9, 10], 1) == 5 ## 5, 6, 8 are missing
gap([4, 7, 9, 10], 3) == 8 ## the third
gap([1, 2, 4], 3) == 6 ## behind the end

=== j-median2 | algo | 3 | zx-binsearch | The middle of a stream
Write a class «Middle» with «add(x)» and «get()», which gives the median of all numbers so far. Do not sort anew each time.
--- hints
Two heaps: the smaller half and the larger half.
heapq only knows smallest first, so store the smaller half with a minus.
Keep both nearly equally large.
--- sol
import heapq
class Middle:
    def __init__(self):
        self.low, self.high = [], []
    def add(self, x):
        heapq.heappush(self.low, -heapq.heappushpop(self.high, x))
        if len(self.low) > len(self.high):
            heapq.heappush(self.high, -heapq.heappop(self.low))
    def get(self):
        if len(self.high) > len(self.low):
            return self.high[0]
        return (self.high[0] - self.low[0]) / 2
--- tests
(lambda m: ([m.add(x) for x in (5, 1, 9)], m.get())[1])(Middle()) == 5 ## the middle one
(lambda m: ([m.add(x) for x in (4, 1, 2, 3)], m.get())[1])(Middle()) == 2.5 ## between two
(lambda m: (m.add(7), m.get())[1])(Middle()) == 7 ## only one

=== j-calc2 | algo | 3 | zx-stackqueue | A calculator with brackets
Write «calc(s)» for whole numbers, + - ( ) and spaces. Do not use eval.
--- hints
Keep a result and a sign.
At “(” put both aside and begin anew.
At “)” take them back.
--- sol
def calc(s):
    r, sign, n, pile = 0, 1, 0, []
    for c in s + "+":
        if c.isdigit():
            n = n * 10 + int(c)
        elif c in "+-":
            r, n, sign = r + sign * n, 0, 1 if c == "+" else -1
        elif c == "(":
            pile.append((r, sign))
            r, sign = 0, 1
        elif c == ")":
            r += sign * n
            old, sg = pile.pop()
            r, n, sign = old + sg * r, 0, 1
    return r
--- tests
calc("1 + (2 - 3)") == 0 ## with brackets
calc("10-(3-(2+1))") == 10 ## brackets inside
calc("7") == 7 ## one number

=== j-anagram-min | algo | 1 | py-collections | How many letters must change?
Two words of the same length. Write «changes(a, b)»: how many letters of a must be replaced so that it has the same letters as b?
--- hints
Count the letters of both.
Counter a minus Counter b: what is too many in a.
.total() or sum(values).
--- sol
from collections import Counter
def changes(a, b):
    return sum((Counter(a) - Counter(b)).values())
--- tests
changes("tea", "eat") == 0 ## the same letters
changes("cup", "cut") == 1 ## p becomes t
changes("aab", "bba") == 1 ## one a too many

=== j-boats | algo | 2 | zx-twopointers | Two in a boat
Each boat carries at most two people and «limit» kilograms. Nobody is heavier than the limit. Write «boats(people, limit)»: the smallest number of boats.
--- hints
Sort by weight.
The heaviest takes the lightest with them, if that fits.
Otherwise the heaviest goes alone.
--- sol
def boats(people, limit):
    p = sorted(people)
    i, j, n = 0, len(p) - 1, 0
    while i <= j:
        if p[i] + p[j] <= limit:
            i += 1
        j -= 1
        n += 1
    return n
--- tests
boats([80, 50, 70, 60], 130) == 2 ## 80 with 50, 70 with 60
boats([100, 100], 130) == 2 ## each alone
boats([], 100) == 0 ## nobody

=== j-flood-time | algo | 2 | zx-bfs | How long until all oranges are bad?
Texts with "." (empty), "o" (good), "x" (bad). Every minute a bad one infects its four neighbours. Write «minutes(grid)»: after how many minutes is no good one left? -1 if never.
--- hints
All bad ones start at the same time.
In each round the neighbours of the newest.
No newest ones and still good ones? -1.
--- sol
def minutes(grid):
    cells = {(r, c): x for r, row in enumerate(grid) for c, x in enumerate(row)}
    good = {p for p, x in cells.items() if x == "o"}
    new, t = {p for p, x in cells.items() if x == "x"}, 0
    while good and new:
        new = {(r + a, c + b) for r, c in new for a, b in ((0, 1), (1, 0), (0, -1), (-1, 0))} & good
        good -= new
        t += 1
    return -1 if good else t
--- tests
minutes(["xoo", "oo.", ".oo"]) == 4 ## slowly through the box
minutes(["x.o"]) == -1 ## cannot get there
minutes(["..", "x."]) == 0 ## no good ones

=== j-happy-seq | algo | 1 | py-while | The number 1 at the end
Even: halve it. Odd: times 3 plus 1. Write «path(n)»: how many steps until 1?
--- hints
while n != 1.
n % 2 decides.
Use // so that it stays whole.
--- sol
def path(n):
    k = 0
    while n != 1:
        n = 3 * n + 1 if n % 2 else n // 2
        k += 1
    return k
--- tests
path(6) == 8 ## 3, 10, 5, 16, 8, 4, 2, 1
path(1) == 0 ## already there
path(27) == 111 ## a long way

=== j-subarray-prod | algo | 2 | py-algos | The strongest stretch
Write «strongest(nums)»: the largest product of neighbouring numbers (at least one).
--- hints
A negative number turns the smallest into the largest.
Remember both: largest and smallest up to here.
At each number: begin anew or multiply on.
--- sol
def strongest(nums):
    best = hi = lo = nums[0]
    for n in nums[1:]:
        c = (n, hi * n, lo * n)
        hi, lo = max(c), min(c)
        best = max(best, hi)
    return best
--- tests
strongest([2, 3, -2, 4]) == 6 ## 2 times 3
strongest([-2, 3, -4]) == 24 ## two minus signs
strongest([-2, 0, -1]) == 0 ## the zero wins

=== j-spiral-num | algo | 2 | py-lists | A snail made of numbers
Write «snail(n)»: an n by n table with 1 to n*n, written in a spiral from the top left, clockwise.
--- hints
Walk and turn right when it does not go on.
It does not go on at the edge or on a filled field.
Turning right: (dr, dc) becomes (dc, -dr).
--- sol
def snail(n):
    g = [[0] * n for _ in range(n)]
    r, c, dr, dc = 0, 0, 0, 1
    for k in range(1, n * n + 1):
        g[r][c] = k
        a, b = r + dr, c + dc
        if not (0 <= a < n and 0 <= b < n) or g[a][b]:
            dr, dc = dc, -dr
        r, c = r + dr, c + dc
    return g
--- tests
snail(3) == [[1, 2, 3], [8, 9, 4], [7, 6, 5]] ## three by three
snail(1) == [[1]] ## one field
snail(2) == [[1, 2], [4, 3]] ## two by two

=== j-jumps-min | algo | 2 | zx-greedy | As few jumps as possible
nums[i] says how far you may jump from i at most. Write «jumps(nums)»: the smallest number of jumps to the last place. It can always be reached.
--- hints
With each jump you reach a certain area.
Within this area look for the one that reaches farthest.
At the border of the area you must jump.
--- sol
def jumps(nums):
    n = border = far = 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])
        if i == border:
            n += 1
            border = far
    return n
--- tests
jumps([2, 3, 1, 1, 4]) == 2 ## 0, 1, 4
jumps([5]) == 0 ## already there
jumps([1, 1, 1]) == 2 ## step by step

=== j-ladder | algo | 3 | zx-bfs | From word to word
Change one letter at a time. Every word in between must be in «words». Write «ladder(a, b, words)»: how many changes at least? -1 if it does not work.
--- hints
Words are points, one different letter is a line.
Search in rings.
Take used words out of the list.
--- sol
def ladder(a, b, words):
    left, ring, n = set(words), {a}, 0
    near = lambda x, y: len(x) == len(y) and sum(p != q for p, q in zip(x, y)) == 1
    while ring:
        if b in ring:
            return n
        ring = {w for w in left if any(near(w, r) for r in ring)}
        left -= ring
        n += 1
    return -1
--- tests
ladder("cat", "dog", ["cot", "cog", "dog"]) == 3 ## cot, cog, dog
ladder("cat", "dog", ["cot"]) == -1 ## dog is missing
ladder("a", "a", []) == 0 ## the same word

=== j-count-inv | algo | 3 | cs-sort | How unsorted is it?
Write «mess(nums)»: how many pairs stand in the wrong order (the larger one before the smaller one)? It should be quick for 100,000 numbers.
--- hints
Merge sort: sort both halves, then join.
When a right one is taken before the left ones, it jumps over all that are left.
Count these jumps.
--- sol
def mess(nums):
    def go(a):
        if len(a) < 2:
            return a, 0
        (x, i), (y, j) = go(a[:len(a) // 2]), go(a[len(a) // 2:])
        r, n, k = [], i + j, 0
        for v in x:
            while k < len(y) and y[k] < v:
                r.append(y[k])
                k += 1
            r.append(v)
            n += k
        return r + y[k:], n
    return go(list(nums))[1]
--- tests
mess([2, 4, 1, 3]) == 3 ## 2-1, 4-1, 4-3
mess([1, 2, 3]) == 0 ## in order
mess([3, 2, 1]) == 3 ## everything wrong

=== j-rect-hist | algo | 3 | zx-stackqueue | The largest poster on the skyline
Houses side by side, each 1 wide, with heights. Write «poster(h)»: the area of the largest rectangle that fits in front of them.
--- hints
For each height: how far does it reach to the left and right?
A pile with growing heights.
If a lower one comes, the higher ones are finished.
--- sol
def poster(h):
    pile, best = [], 0
    for i, x in enumerate(h + [0]):
        start = i
        while pile and pile[-1][1] >= x:
            start, y = pile.pop()
            best = max(best, y * (i - start))
        pile.append((start, x))
    return best
--- tests
poster([2, 1, 5, 6, 2, 3]) == 10 ## 5 and 6, two wide
poster([3]) == 3 ## one house
poster([]) == 0 ## no houses

=== j-schedule-profit | algo | 2 | zx-greedy | Which jobs can I finish?
Jobs as (time needed, deadline). One after the other. Write «jobs(L)»: the largest number that can be finished in time.
--- hints
Sort by deadline.
Do each job. If it becomes too late, give up the longest one so far.
A heap finds the longest.
--- sol
import heapq
def jobs(L):
    t, done = 0, []
    for need, end in sorted(L, key=lambda j: j[1]):
        t += need
        heapq.heappush(done, -need)
        if t > end:
            t += heapq.heappop(done)
    return len(done)
--- tests
jobs([(3, 5), (2, 6), (4, 7)]) == 2 ## one must go
jobs([(1, 1), (1, 2)]) == 2 ## both
jobs([(5, 3)]) == 0 ## impossible

=== j-sieve-seg | algo | 2 | py-memory | Primes between a and b
Write «primes(a, b)»: all primes from a to b, also if a is a billion, as long as b - a is small.
--- hints
Only divisors up to the root of b matter.
Cross out their multiples in the small area.
The first multiple from a on: -(-a // p) * p.
--- sol
def primes(a, b):
    ok = [n > 1 for n in range(a, b + 1)]
    for p in range(2, int(b ** 0.5) + 1):
        for m in range(max(p * p, -(-a // p) * p), b + 1, p):
            ok[m - a] = False
    return [a + i for i, y in enumerate(ok) if y]
--- tests
primes(10, 30) == [11, 13, 17, 19, 23, 29] ## six
primes(1_000_000_000, 1_000_000_010) == [1000000007, 1000000009] ## two large ones
primes(0, 3) == [2, 3] ## at the beginning

=== j-matrix-search | algo | 1 | zx-binsearch | Search in a sorted table
Each row is sorted, and each row begins higher than the last one ended. Write «find(t, x)»: is x in it? Look at as few cells as possible.
--- hints
Think of it as one long sorted row.
Place k is row k // width, column k % width.
Then halve.
--- sol
def find(t, x):
    w = len(t[0]) if t else 0
    lo, hi = 0, len(t) * w
    while lo < hi:
        m = (lo + hi) // 2
        v = t[m // w][m % w]
        if v == x:
            return True
        lo, hi = (m + 1, hi) if v < x else (lo, m)
    return False
--- tests
find([[1, 3, 5], [7, 9, 11]], 9) is True ## in the second row
find([[1, 3, 5], [7, 9, 11]], 4) is False ## not there
find([], 1) is False ## empty table

=== j-tree-path | algo | 2 | py-recursion | The longest way through the tree
A tree as nested tuples (value, left, right), None is empty. Write «longest(t)»: the number of lines on the longest way between any two points.
--- hints
For each point: depth on the left + depth on the right.
The helper returns the depth and remembers the best.
An empty tree has depth 0.
--- sol
def longest(t):
    best = 0
    def depth(n):
        nonlocal best
        if not n:
            return 0
        a, b = depth(n[1]), depth(n[2])
        best = max(best, a + b)
        return 1 + max(a, b)
    depth(t)
    return best
--- tests
longest((1, (2, (4, None, None), (5, None, None)), (3, None, None))) == 3 ## 4, 2, 1, 3
longest((1, None, None)) == 0 ## one point
longest(None) == 0 ## no tree

=== j-minwindow-days | algo | 1 | py-sets | The longest holiday without a repeat
Write «variety(dishes)»: the most days in a row on which no dish comes twice.
--- hints
Remember on which day each dish was last there.
If it comes again, the stretch begins after that day.
Never move the start backwards.
--- sol
def variety(dishes):
    last, start, best = {}, 0, 0
    for i, d in enumerate(dishes):
        start = max(start, last.get(d, -1) + 1)
        last[d] = i
        best = max(best, i - start + 1)
    return best
--- tests
variety(["rice", "soup", "rice", "fish"]) == 3 ## soup, rice, fish
variety([]) == 0 ## no food
variety(["a", "a", "a"]) == 1 ## always the same
`);
