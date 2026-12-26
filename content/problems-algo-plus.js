/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== a-single | algo | 1 | py-sets | The one without a partner
In a list, every number appears twice except one. Write «single(nums)» and return that one.
--- hints
Count each number, or think of pairs that cancel.
a ^ a is 0, and 0 ^ b is b.
Fold the whole list with ^.
--- sol
def single(nums):
    x = 0
    for n in nums:
        x ^= n
    return x
--- tests
single([4, 1, 2, 1, 2]) == 4 ## finds the lonely number
single([7]) == 7 ## a list with one number
single([-3, 5, 5]) == -3 ## negative numbers

=== a-missing | algo | 1 | py-numbers | The missing number
A list holds all numbers from 0 to n except one, in any order. Write «missing(nums)».
--- hints
How large would the sum be if nothing were missing?
0 + 1 + ... + n is n(n + 1) / 2.
Subtract the real sum. n is the length of the list.
--- sol
def missing(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)
--- tests
missing([3, 0, 1]) == 2 ## one from the middle
missing([0, 1]) == 2 ## the last one is missing
missing([1]) == 0 ## zero is missing

=== a-movezero | algo | 1 | py-loops | Zeros to the end
Write «zeros_last(nums)». Return the numbers in the same order, with all zeros moved to the end.
--- hints
You need two groups: not zero and zero.
Keep the order inside the first group.
Count the zeros and add them at the end.
--- sol
def zeros_last(nums):
    keep = [n for n in nums if n != 0]
    return keep + [0] * (len(nums) - len(keep))
--- tests
zeros_last([0, 1, 0, 3, 12]) == [1, 3, 12, 0, 0] ## keeps the order
zeros_last([0, 0]) == [0, 0] ## only zeros
zeros_last([]) == [] ## empty list

=== a-dupes | algo | 1 | py-sets | Is anything there twice?
Write «has_double(items)». Return True if any value appears at least twice.
--- hints
What gets smaller when you make a set out of a list with doubles?
Compare two lengths.
Or stop at the first value you have seen before.
--- sol
def has_double(items):
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False
--- tests
has_double([1, 2, 3, 1]) ## finds a double
not has_double([1, 2, 3]) ## no double
not has_double([]) ## empty is fine

=== a-anagram | algo | 1 | py-collections | Same letters?
Write «same_letters(a, b)». Return True if both words are made of exactly the same letters.
--- hints
The order does not matter, the number of each letter does.
Counter counts letters.
Compare two Counters, or two sorted words.
--- sol
from collections import Counter
def same_letters(a, b):
    return Counter(a) == Counter(b)
--- tests
same_letters("listen", "silent") ## an anagram
not same_letters("aab", "abb") ## the counts differ
same_letters("", "") ## two empty words

=== a-prefix | algo | 1 | py-strings | The common beginning
Write «common_start(words)». Return the longest text that all words begin with.
--- hints
The answer can never be longer than the shortest word.
Compare the words letter by letter, all at the same place.
zip(*words) gives you the first letters, then the second ones, and so on.
--- sol
def common_start(words):
    out = ""
    for letters in zip(*words):
        if len(set(letters)) > 1:
            break
        out += letters[0]
    return out
--- tests
common_start(["flower", "flow", "flight"]) == "fl" ## two letters in common
common_start(["dog", "cat"]) == "" ## nothing in common
common_start(["same"]) == "same" ## one word alone

=== a-firstuniq | algo | 1 | py-collections | First letter that comes once
Write «first_once(s)». Return the first letter that appears exactly once, or None.
--- hints
You need the counts before you can decide.
Count first, then walk through the text again.
Counter(s)[c] == 1.
--- sol
from collections import Counter
def first_once(s):
    c = Counter(s)
    return next((x for x in s if c[x] == 1), None)
--- tests
first_once("swiss") == "w" ## the first lonely letter
first_once("aabb") is None ## no such letter
first_once("z") == "z" ## one letter

=== a-roman | algo | 2 | py-dicts | Roman numbers
Write «roman(s)» that turns a Roman number such as "XIV" into 14.
--- hints
Each letter has a value: I 1, V 5, X 10, L 50, C 100, D 500, M 1000.
A smaller letter before a larger one is subtracted.
Compare each value with the next one.
--- sol
def roman(s):
    v = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    n = [v[c] for c in s]
    return sum(-a if a < b else a for a, b in zip(n, n[1:] + [0]))
--- tests
roman("XIV") == 14 ## ten and four
roman("MCMXCIV") == 1994 ## several subtractions
roman("III") == 3 ## simply added

=== a-plusone | algo | 1 | py-loops | Add one to the digits
A number is given as a list of digits. Write «plus_one(digits)» and return the digits of the number plus one.
--- hints
Begin at the end, as on paper.
A 9 becomes 0 and one is carried on.
If all were nines, you need a new 1 at the front.
--- sol
def plus_one(digits):
    d = digits[:]
    for i in range(len(d) - 1, -1, -1):
        if d[i] < 9:
            d[i] += 1
            return d
        d[i] = 0
    return [1] + d
--- tests
plus_one([1, 2, 9]) == [1, 3, 0] ## carries once
plus_one([9, 9]) == [1, 0, 0] ## grows by one digit
plus_one([0]) == [1] ## from zero

=== a-stock | algo | 1 | py-algos | Buy low, sell later
«prices» holds the price of each day. Write «best_profit(prices)»: buy on one day, sell on a later day. Return the largest profit, or 0.
--- hints
For each day ask: what was the lowest price before today?
Walk once and remember the lowest price so far.
Profit today is price minus lowest. Keep the largest.
--- sol
def best_profit(prices):
    low, best = float("inf"), 0
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best
--- tests
best_profit([7, 1, 5, 3, 6, 4]) == 5 ## buy at 1, sell at 6
best_profit([7, 6, 4]) == 0 ## it only falls
best_profit([]) == 0 ## no days

=== a-maxsub | algo | 2 | py-dp | The best stretch
Write «best_stretch(nums)». Return the largest sum of a run of neighbours. The list has at least one number.
--- hints
At each number: go on with the run, or start a new one here?
A run with a negative sum never helps what comes after it.
cur = max(n, cur + n), and remember the largest cur.
--- sol
def best_stretch(nums):
    cur = best = nums[0]
    for n in nums[1:]:
        cur = max(n, cur + n)
        best = max(best, cur)
    return best
--- tests
best_stretch([-2, 1, -3, 4, -1, 2, 1, -5, 4]) == 6 ## 4, -1, 2, 1
best_stretch([-3, -1, -2]) == -1 ## all are negative
best_stretch([5]) == 5 ## one number

=== a-product | algo | 2 | py-loops | Product of all the others
Write «others(nums)». At each place return the product of all other numbers. Do not divide.
--- hints
The others are everything to the left times everything to the right.
Walk from the left and note the product so far.
Walk back from the right and multiply.
--- sol
def others(nums):
    n = len(nums)
    out, left, right = [1] * n, 1, 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out
--- tests
others([1, 2, 3, 4]) == [24, 12, 8, 6] ## the usual case
others([0, 2, 3]) == [6, 0, 0] ## with a zero
others([5, 7]) == [7, 5] ## two numbers

=== a-rotate | algo | 1 | py-slicing | Turn the list
Write «rotate(nums, k)». Move all numbers k places to the right. Those that fall off come back at the front.
--- hints
k can be larger than the list. Use the rest of the division.
The last k numbers go to the front.
Two slices are enough. Watch out for k = 0 and the empty list.
--- sol
def rotate(nums, k):
    if not nums:
        return []
    k %= len(nums)
    return nums[len(nums) - k:] + nums[:len(nums) - k]
--- tests
rotate([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3] ## two places
rotate([1, 2], 5) == [2, 1] ## more than the length
rotate([1, 2, 3], 0) == [1, 2, 3] ## no move

=== a-majority | algo | 2 | py-collections | More than half
One value makes up more than half of the list. Write «majority(nums)» and find it. Can you do it without counting everything?
--- hints
Counting works. For the clever way: let different values cancel each other.
Keep a candidate and a counter. Same value: plus one, other value: minus one.
At zero take the current value as the new candidate.
--- sol
def majority(nums):
    cand, n = None, 0
    for x in nums:
        if n == 0:
            cand = x
        n += 1 if x == cand else -1
    return cand
--- tests
majority([3, 2, 3]) == 3 ## two of three
majority([2, 2, 1, 1, 1, 2, 2]) == 2 ## four of seven
majority(["a"]) == "a" ## one value

=== a-threesum | algo | 3 | py-algos | Three that make zero
Write «zero_triples(nums)». Return a sorted list of all different triples (small to large) whose sum is 0.
--- hints
Sort first. Then fix one number and look for a pair.
For the pair use two fingers, one from the left and one from the right.
A set of tuples removes the doubles.
--- sol
def zero_triples(nums):
    a, out = sorted(nums), set()
    for i in range(len(a) - 2):
        l, r = i + 1, len(a) - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == 0:
                out.add((a[i], a[l], a[r]))
                l += 1
                r -= 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return sorted(out)
--- tests
zero_triples([-1, 0, 1, 2, -1, -4]) == [(-1, -1, 2), (-1, 0, 1)] ## two triples
zero_triples([0, 0, 0, 0]) == [(0, 0, 0)] ## no doubles
zero_triples([1, 2, 3]) == [] ## none

=== a-water | algo | 2 | py-algos | The largest tank
«h» holds the heights of walls that stand one step apart. Write «most_water(h)»: choose two walls so that the water between them is as much as possible (width times the lower wall).
--- hints
Start with the two outer walls.
Moving the higher wall inwards can never help.
So always move the lower one, and remember the best.
--- sol
def most_water(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(h[l], h[r]))
        if h[l] < h[r]:
            l += 1
        else:
            r -= 1
    return best
--- tests
most_water([1, 8, 6, 2, 5, 4, 8, 3, 7]) == 49 ## width 7, height 7
most_water([1, 1]) == 1 ## two walls
most_water([4]) == 0 ## one wall holds nothing

=== a-rain | algo | 3 | py-algos | Rain between the walls
«h» holds heights. Write «rain(h)»: how much water stays between the walls after rain?
--- hints
Above each place the water rises to the lower one of: highest wall to the left, highest wall to the right.
Work out both lists of highest walls.
Water here is min(left, right) minus the height, never below 0.
--- sol
def rain(h):
    if not h:
        return 0
    left, right = h[:], h[:]
    for i in range(1, len(h)):
        left[i] = max(left[i - 1], h[i])
    for i in range(len(h) - 2, -1, -1):
        right[i] = max(right[i + 1], h[i])
    return sum(min(a, b) - x for a, b, x in zip(left, right, h))
--- tests
rain([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) == 6 ## several puddles
rain([3, 0, 3]) == 3 ## one puddle
rain([1, 2, 3]) == 0 ## everything runs off

=== a-minwindow | algo | 3 | py-algos | Shortest stretch with enough
Write «shortest(nums, target)». All numbers are positive. Return the length of the shortest run of neighbours with a sum of at least target, or 0.
--- hints
A window that grows on the right and shrinks on the left.
Add numbers until the sum is large enough.
Then take away from the left as long as it stays large enough, and note the length.
--- sol
def shortest(nums, target):
    l = s = 0
    best = len(nums) + 1
    for r, n in enumerate(nums):
        s += n
        while s >= target:
            best = min(best, r - l + 1)
            s -= nums[l]
            l += 1
    return best if best <= len(nums) else 0
--- tests
shortest([2, 3, 1, 2, 4, 3], 7) == 2 ## 4 and 3
shortest([1, 1, 1], 9) == 0 ## not possible
shortest([5], 5) == 1 ## one number is enough

=== a-kvowels | algo | 1 | py-strings | Most vowels in a window
Write «most_vowels(s, k)». Return the largest number of vowels (a e i o u) in any k letters in a row.
--- hints
Count the first window.
Then move it by one: one letter comes in, one goes out.
You never need to count the whole window again.
--- sol
def most_vowels(s, k):
    v = [c in "aeiou" for c in s]
    cur = best = sum(v[:k])
    for i in range(k, len(s)):
        cur += v[i] - v[i - k]
        best = max(best, cur)
    return best
--- tests
most_vowels("abciiidef", 3) == 3 ## iii
most_vowels("rhythm", 4) == 0 ## none at all
most_vowels("aeio", 2) == 2 ## all vowels

=== a-sumk | algo | 2 | py-dicts | How many stretches add up to k?
Write «count_runs(nums, k)». Count the runs of neighbours whose sum is exactly k. Numbers may be negative.
--- hints
The sum of a run is the difference of two running totals.
For each running total ask: how often was (total - k) there before?
Keep the totals in a dict and start with {0: 1}.
--- sol
def count_runs(nums, k):
    seen, total, out = {0: 1}, 0, 0
    for n in nums:
        total += n
        out += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return out
--- tests
count_runs([1, 1, 1], 2) == 2 ## two runs
count_runs([1, 2, 3], 3) == 2 ## 1+2 and 3
count_runs([1, -1, 0], 0) == 3 ## with negative numbers

=== a-longcons | algo | 2 | py-sets | Longest row of numbers
Write «longest_row(nums)». How long is the longest row such as 1, 2, 3, 4 that you can build from the numbers? They are not sorted. Do not sort them either.
--- hints
Put everything into a set.
A row starts at n if n - 1 is not in the set.
Only from such a start count upwards.
--- sol
def longest_row(nums):
    s, best = set(nums), 0
    for n in s:
        if n - 1 not in s:
            m = n
            while m in s:
                m += 1
            best = max(best, m - n)
    return best
--- tests
longest_row([100, 4, 200, 1, 3, 2]) == 4 ## 1 to 4
longest_row([5, 5, 5]) == 1 ## doubles do not count
longest_row([]) == 0 ## nothing

=== a-merge | algo | 2 | py-sort | Merge the meetings
Write «merge(slots)». Each slot is [start, end]. Join all that overlap or touch, and return them sorted.
--- hints
Sort by start. Then only the last joined slot matters.
If the next one starts before or at the last end, they belong together.
The new end is the larger of both ends.
--- sol
def merge(slots):
    out = []
    for a, b in sorted(slots):
        if out and a <= out[-1][1]:
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out
--- tests
merge([[1, 3], [2, 6], [8, 10]]) == [[1, 6], [8, 10]] ## one overlap
merge([[1, 9], [2, 3]]) == [[1, 9]] ## one inside the other
merge([[4, 5], [1, 4]]) == [[1, 5]] ## touching, not sorted

=== a-rooms | algo | 2 | py-sort | How many rooms?
Write «rooms(meetings)» for a list of (start, end). How many rooms do you need so that no two meetings share one? A meeting that starts when another one ends can take its room.
--- hints
When does the number of people in the building change? At each start and each end.
Make a list of +1 and -1 with their times.
Sort so that at the same time the -1 comes first, and follow the running total.
--- sol
def rooms(meetings):
    ev = sorted([(s, 1) for s, e in meetings] + [(e, -1) for s, e in meetings])
    cur = best = 0
    for _, d in ev:
        cur += d
        best = max(best, cur)
    return best
--- tests
rooms([(0, 30), (5, 10), (15, 20)]) == 2 ## two at once
rooms([(1, 2), (2, 3)]) == 1 ## one after the other
rooms([]) == 0 ## no meetings

=== a-spiral | algo | 2 | np-shapes | Around in a spiral
Write «spiral(m)». Read a table from the top left clockwise to the centre and return a list.
--- hints
Take the first row away. What does the rest look like if you turn it to the left?
list(zip(*rows))[::-1] turns a table to the left.
Repeat until nothing is left.
--- sol
def spiral(m):
    out, m = [], [list(r) for r in m]
    while m:
        out += m.pop(0)
        m = [list(r) for r in zip(*m)][::-1]
    return out
--- tests
spiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [1, 2, 3, 6, 9, 8, 7, 4, 5] ## three by three
spiral([[1, 2], [3, 4], [5, 6]]) == [1, 2, 4, 6, 5, 3] ## not square
spiral([]) == [] ## empty

=== a-quarter | algo | 2 | np-shapes | Turn the picture
Write «turn(m)». Turn a table by a quarter clockwise and return a list of lists.
--- hints
The first column, read from the bottom to the top, becomes the first row.
Turn the order of the rows around first.
Then swap rows and columns with zip.
--- sol
def turn(m):
    return [list(r) for r in zip(*m[::-1])]
--- tests
turn([[1, 2], [3, 4]]) == [[3, 1], [4, 2]] ## two by two
turn([[1, 2, 3]]) == [[1], [2], [3]] ## one row becomes a column
turn(turn(turn(turn([[1, 2], [3, 4]])))) == [[1, 2], [3, 4]] ## four times is once around

=== a-sudoku | algo | 2 | py-sets | Is the sudoku valid?
Write «valid(b)» for 9 rows of 9 characters, "." is empty. No digit may appear twice in a row, a column or a 3 by 3 box. It does not have to be solvable.
--- hints
For each digit write three small facts: this row, this column, this box.
The box is (r // 3, c // 3).
Put the facts into a set. If one is already there, the answer is no.
--- sol
def valid(b):
    seen = set()
    for r in range(9):
        for c in range(9):
            d = b[r][c]
            if d == ".":
                continue
            for k in ((d, "r", r), (d, "c", c), (d, r // 3, c // 3)):
                if k in seen:
                    return False
                seen.add(k)
    return True
--- tests
valid(["." * 9] * 9) ## an empty one is fine
not valid(["55" + "." * 7] + ["." * 9] * 8) ## twice in a row
not valid(["5" + "." * 8, ".5" + "." * 7] + ["." * 9] * 7) ## twice in a box

=== a-bracketfix | algo | 2 | py-graphs | How many brackets are missing?
Write «to_fix(s)» for a text of "(" and ")". How many brackets must you add so that all match?
--- hints
Keep a count of the open ones.
A ")" without an open one needs a new "(".
At the end every open one needs a ")".
--- sol
def to_fix(s):
    open_, need = 0, 0
    for c in s:
        if c == "(":
            open_ += 1
        elif open_:
            open_ -= 1
        else:
            need += 1
    return need + open_
--- tests
to_fix("())") == 1 ## one opening is missing
to_fix("(((") == 3 ## three closings
to_fix("()()") == 0 ## all fine

=== a-rpn | algo | 2 | py-graphs | The calculator without brackets
Write «rpn(tokens)». "3 4 +" means 3 + 4. Work out a list such as ["2", "1", "+", "3", "*"]. Division cuts towards zero.
--- hints
Numbers go onto a pile.
A sign takes the two top ones off and puts the result back.
Mind the order: the second one off is on the left. int(a / b) cuts towards zero.
--- sol
def rpn(tokens):
    st = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b, a = st.pop(), st.pop()
            st.append(a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else int(a / b))
        else:
            st.append(int(t))
    return st[0]
--- tests
rpn(["2", "1", "+", "3", "*"]) == 9 ## (2 + 1) * 3
rpn(["4", "13", "5", "/", "+"]) == 6 ## 4 + 13 / 5
rpn(["7", "-2", "/"]) == -3 ## cuts towards zero

=== a-warmer | algo | 2 | py-graphs | Days until it is warmer
Write «wait_days(t)». For each day return how many days you wait for a warmer one, or 0 if it never comes.
--- hints
Many days wait for the same warm day.
Keep the waiting days on a pile.
If today is warmer than the top one, that day has its answer. Take it off and look again.
--- sol
def wait_days(t):
    out, st = [0] * len(t), []
    for i, x in enumerate(t):
        while st and t[st[-1]] < x:
            j = st.pop()
            out[j] = i - j
        st.append(i)
    return out
--- tests
wait_days([73, 74, 75, 71, 69, 72, 76, 73]) == [1, 1, 4, 2, 1, 1, 0, 0] ## a whole week
wait_days([30, 20, 10]) == [0, 0, 0] ## only colder
wait_days([]) == [] ## no days

=== a-minstack | algo | 2 | py-oop | A pile that knows its smallest
Write a class «MinStack» with push(x), pop(), top() and smallest(). All four must be quick, without searching.
--- hints
The smallest value changes when you push and when you pop.
Store it together with each value.
Each entry is a pair: the value, and the smallest one up to here.
--- sol
class MinStack:
    def __init__(self):
        self.s = []
    def push(self, x):
        self.s.append((x, min(x, self.s[-1][1]) if self.s else x))
    def pop(self):
        return self.s.pop()[0]
    def top(self):
        return self.s[-1][0]
    def smallest(self):
        return self.s[-1][1]
--- tests
(lambda s: ([s.push(x) for x in (5, 2, 7)], s.smallest())[1])(MinStack()) == 2 ## the smallest of three
(lambda s: ([s.push(x) for x in (5, 2)], s.pop(), s.smallest())[2])(MinStack()) == 5 ## after the 2 is gone
(lambda s: ([s.push(x) for x in (1, 9)], s.top())[1])(MinStack()) == 9 ## the top one

=== a-rotsearch | algo | 3 | py-algos | Search in a turned list
A sorted list was cut and its halves were swapped, such as [4, 5, 6, 0, 1, 2]. Write «find(nums, x)» that returns the place of x, or -1. Halve each time.
--- hints
Look at the middle. At least one half is still sorted.
Is x inside the sorted half? You can see that from its two ends.
If yes, go on there, if not, in the other half.
--- sol
def find(nums, x):
    l, r = 0, len(nums) - 1
    while l <= r:
        m = (l + r) // 2
        if nums[m] == x:
            return m
        if nums[l] <= nums[m]:
            if nums[l] <= x < nums[m]:
                r = m - 1
            else:
                l = m + 1
        elif nums[m] < x <= nums[r]:
            l = m + 1
        else:
            r = m - 1
    return -1
--- tests
find([4, 5, 6, 7, 0, 1, 2], 0) == 4 ## in the second part
find([4, 5, 6, 7, 0, 1, 2], 3) == -1 ## not there
find([1], 1) == 0 ## one number

=== a-sqrt | algo | 1 | py-algos | Square root without sqrt
Write «root(n)». Return the largest whole number whose square is not larger than n. Do not use sqrt or ** 0.5.
--- hints
The answer lies between 0 and n.
Try the middle. Is its square too large?
Halve the range until it is found.
--- sol
def root(n):
    l, r = 0, n
    while l < r:
        m = (l + r + 1) // 2
        if m * m <= n:
            l = m
        else:
            r = m - 1
    return l
--- tests
root(8) == 2 ## 2 * 2 is 4, 3 * 3 is 9
root(49) == 7 ## exact
root(0) == 0 ## zero

=== a-banana | algo | 3 | py-algos | How fast must you read?
You have «h» hours for piles of pages. Each hour you choose one pile and read up to s pages of it. Write «speed(piles, h)»: the smallest whole speed s that is enough.
--- hints
For a given speed it is easy to count the hours.
If a speed is enough, every higher one is enough as well. So you can halve.
Hours for one pile: (p + s - 1) // s.
--- sol
def speed(piles, h):
    l, r = 1, max(piles)
    while l < r:
        m = (l + r) // 2
        if sum((p + m - 1) // m for p in piles) <= h:
            r = m
        else:
            l = m + 1
    return l
--- tests
speed([3, 6, 7, 11], 8) == 4 ## enough time
speed([30, 11, 23, 4, 20], 5) == 30 ## one hour for each pile
speed([5], 5) == 1 ## very slow is enough

=== a-peak | algo | 2 | py-algos | Find a summit
Neighbours are never equal. Write «summit(nums)»: return the place of any number that is larger than its neighbours. Outside the list everything is lower. Halve each time.
--- hints
Look at the middle and its right neighbour.
If the right one is larger, there must be a summit to the right.
Otherwise there is one at the middle or to the left.
--- sol
def summit(nums):
    l, r = 0, len(nums) - 1
    while l < r:
        m = (l + r) // 2
        if nums[m] < nums[m + 1]:
            l = m + 1
        else:
            r = m
    return l
--- tests
summit([1, 2, 3, 1]) == 2 ## one summit
(lambda a: summit(a) in (1, 5))([1, 2, 1, 3, 5, 6, 4]) ## one of two
summit([9]) == 0 ## one number

=== a-linkrev | algo | 2 | py-memory | Turn the chain around
A chain is made of nodes «(value, next)» built from nested lists: [1, [2, [3, None]]]. Write «reverse(node)» and return the chain in the other direction.
--- hints
Take one node off the front and put it in front of a new chain.
Begin with an empty new chain, None.
new = [value, new], then go on to the next node.
--- sol
def reverse(node):
    out = None
    while node:
        value, node = node
        out = [value, out]
    return out
--- tests
reverse([1, [2, [3, None]]]) == [3, [2, [1, None]]] ## three nodes
reverse(None) is None ## empty chain
reverse([5, None]) == [5, None] ## one node

=== a-cycle | algo | 2 | py-graphs | Does the path run in a circle?
«nxt[i]» says where you go from place i, and -1 means the end. Write «in_circle(nxt, start)»: do you ever come back to a place where you have been?
--- hints
Remember where you have been.
Stop at -1 or at a known place.
Without memory: send a slow and a fast walker. If they meet, there is a circle.
--- sol
def in_circle(nxt, start):
    slow = fast = start
    while fast != -1 and nxt[fast] != -1:
        slow, fast = nxt[slow], nxt[nxt[fast]]
        if slow == fast:
            return True
    return False
--- tests
in_circle([1, 2, 0], 0) ## round and round
not in_circle([1, 2, -1], 0) ## it ends
in_circle([1, 2, 3, 1], 0) ## the circle begins later

=== a-depth | algo | 1 | py-recursion | How deep is the tree?
A tree is a tuple (value, left, right), and None is empty. Write «depth(t)».
--- hints
How deep is an empty tree? 0.
Otherwise: one more than the deeper of both sides.
Call yourself for left and for right.
--- sol
def depth(t):
    return 0 if t is None else 1 + max(depth(t[1]), depth(t[2]))
--- tests
depth((1, (2, None, None), (3, (4, None, None), None))) == 3 ## three floors
depth(None) == 0 ## no tree
depth((7, None, None)) == 1 ## only the root

=== a-levels | algo | 2 | py-graphs | Floor by floor
A tree is a tuple (value, left, right), and None is empty. Write «floors(t)»: a list with one list of values for each floor, from the top.
--- hints
Work with whole floors: from one floor you get the next.
The next floor is all left and right children that are not None.
Go on until the floor is empty.
--- sol
def floors(t):
    out, now = [], [t] if t else []
    while now:
        out.append([n[0] for n in now])
        now = [c for n in now for c in n[1:] if c]
    return out
--- tests
floors((3, (9, None, None), (20, (15, None, None), (7, None, None)))) == [[3], [9, 20], [15, 7]] ## three floors
floors(None) == [] ## no tree
floors((1, None, (2, None, None))) == [[1], [2]] ## only right children

=== a-bst | algo | 2 | py-recursion | Is it a search tree?
In a search tree everything on the left is smaller and everything on the right is larger, on all floors. A tree is (value, left, right) or None. Write «is_search_tree(t)».
--- hints
It is not enough to compare a node with its children.
Each node has a range in which it must lie.
Going left lowers the upper limit, going right raises the lower one.
--- sol
def is_search_tree(t, lo=float("-inf"), hi=float("inf")):
    if t is None:
        return True
    v, l, r = t
    return lo < v < hi and is_search_tree(l, lo, v) and is_search_tree(r, v, hi)
--- tests
is_search_tree((2, (1, None, None), (3, None, None))) ## a good one
not is_search_tree((5, (1, None, None), (6, (3, None, None), (7, None, None)))) ## the 3 is on the wrong side
is_search_tree(None) ## empty is fine

=== a-mirror | algo | 1 | py-recursion | Mirror the tree
A tree is (value, left, right) or None. Write «mirror(t)» that swaps left and right everywhere.
--- hints
What is the mirror of nothing? Nothing.
Swap both sides and mirror each of them.
One line is enough.
--- sol
def mirror(t):
    return None if t is None else (t[0], mirror(t[2]), mirror(t[1]))
--- tests
mirror((1, (2, None, None), None)) == (1, None, (2, None, None)) ## one child changes sides
mirror(None) is None ## nothing
mirror(mirror((1, (2, None, (3, None, None)), None))) == (1, (2, None, (3, None, None)), None) ## twice is the same

=== a-pathsum | algo | 2 | py-recursion | A path with this sum
A tree is (value, left, right) or None. Write «has_path(t, target)»: is there a way from the top to a leaf whose values add up to target? A leaf has no children.
--- hints
Take the value of this node away from the target.
At a leaf ask: is exactly 0 left?
Otherwise ask the left or the right side with the new target.
--- sol
def has_path(t, target):
    if t is None:
        return False
    v, l, r = t
    if l is None and r is None:
        return v == target
    return has_path(l, target - v) or has_path(r, target - v)
--- tests
has_path((5, (4, None, None), (8, (3, None, None), None)), 16) ## 5 + 8 + 3
not has_path((1, (2, None, None), None), 1) ## the top alone is no leaf
not has_path(None, 0) ## no tree, no path

=== a-friends | algo | 2 | py-graphs | Circles of friends
There are n people, 0 to n - 1, and a list of friendships (a, b). Write «circles(n, pairs)»: how many separate groups are there? A friend of a friend belongs to the group.
--- hints
At the start everybody is a group of their own.
Each friendship joins two groups, if they were different before.
Keep a "boss" for each person, and follow the bosses to the top.
--- sol
def circles(n, pairs):
    boss = list(range(n))
    def top(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x
    for a, b in pairs:
        a, b = top(a), top(b)
        if a != b:
            boss[a] = b
            n -= 1
    return n
--- tests
circles(5, [(0, 1), (1, 2), (3, 4)]) == 2 ## two groups
circles(3, []) == 3 ## nobody knows anybody
circles(3, [(0, 1), (1, 2), (2, 0)]) == 1 ## a circle counts once

=== a-flood | algo | 2 | py-graphs | Fill with colour
Write «fill(img, r, c, new)». Starting at (r, c), colour all connected points (up, down, left, right) of the same colour. Return a new picture.
--- hints
Remember the old colour first.
Put the start on a pile, take one off, colour it, add its neighbours.
If the new colour is the old one, there is nothing to do.
--- sol
def fill(img, r, c, new):
    img = [row[:] for row in img]
    old, todo = img[r][c], [(r, c)]
    if old == new:
        return img
    while todo:
        y, x = todo.pop()
        if 0 <= y < len(img) and 0 <= x < len(img[0]) and img[y][x] == old:
            img[y][x] = new
            todo += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    return img
--- tests
fill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2) == [[2, 2, 2], [2, 2, 0], [2, 0, 1]] ## the corner is not connected
fill([[0, 0]], 0, 0, 0) == [[0, 0]] ## the same colour
fill([[5]], 0, 0, 1) == [[1]] ## one point

=== a-dijkstra | algo | 3 | py-graphs | The cheapest way
«roads» is a dict: place to list of (neighbour, cost). Write «cheapest(roads, start, goal)»: the lowest cost, or None if there is no way.
--- hints
Always go on from the place that is cheapest to reach so far.
heapq gives you the smallest entry quickly.
When you take a place off the heap for the first time, its cost is final.
--- sol
import heapq
def cheapest(roads, start, goal):
    heap, done = [(0, start)], set()
    while heap:
        cost, p = heapq.heappop(heap)
        if p == goal:
            return cost
        if p in done:
            continue
        done.add(p)
        for q, c in roads.get(p, []):
            heapq.heappush(heap, (cost + c, q))
    return None
--- tests
cheapest({"A": [("B", 1), ("C", 5)], "B": [("C", 1)]}, "A", "C") == 2 ## the detour is cheaper
cheapest({"A": []}, "A", "Z") is None ## no way
cheapest({}, "A", "A") == 0 ## already there

=== a-kth | algo | 2 | py-algos | The k-th largest
Write «kth_largest(nums, k)» without sorting the whole list.
--- hints
You only need to remember the k largest ones.
A heap with k entries has the smallest of them on top.
If it gets larger than k, throw the smallest out.
--- sol
import heapq
def kth_largest(nums, k):
    h = []
    for n in nums:
        heapq.heappush(h, n)
        if len(h) > k:
            heapq.heappop(h)
    return h[0]
--- tests
kth_largest([3, 2, 1, 5, 6, 4], 2) == 5 ## second largest
kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) == 4 ## doubles count
kth_largest([7], 1) == 7 ## one number

=== a-topk | algo | 2 | py-collections | The k most common
Write «top(nums, k)». Return the k most common numbers, the most common first. In a draw the smaller number comes first.
--- hints
Count first.
Sort by two things: number of times downwards, value upwards.
The key is (-count, value).
--- sol
from collections import Counter
def top(nums, k):
    c = Counter(nums)
    return sorted(c, key=lambda x: (-c[x], x))[:k]
--- tests
top([1, 1, 1, 2, 2, 3], 2) == [1, 2] ## two of three
top([4, 4, 9, 9, 1], 1) == [4] ## a draw
top([5], 1) == [5] ## one number

=== a-kmerge | algo | 3 | py-algos | Join many sorted lists
Write «join(lists)». Each list is sorted. Return one sorted list, without calling sort.
--- hints
Only the first number of each list can be the next one.
Put the first of each into a heap, with the number of its list and its place.
Take the smallest, then push the next one of the same list.
--- sol
import heapq
def join(lists):
    h = [(l[0], i, 0) for i, l in enumerate(lists) if l]
    heapq.heapify(h)
    out = []
    while h:
        v, i, j = heapq.heappop(h)
        out.append(v)
        if j + 1 < len(lists[i]):
            heapq.heappush(h, (lists[i][j + 1], i, j + 1))
    return out
--- tests
join([[1, 4, 5], [1, 3, 4], [2, 6]]) == [1, 1, 2, 3, 4, 4, 5, 6] ## three lists
join([[], [1]]) == [1] ## one is empty
join([]) == [] ## nothing

=== a-perms | algo | 2 | py-recursion | All orders
Write «orders(items)». Return all orders of the items as a list of lists, without itertools. The items are different.
--- hints
Which one can stand first? Each of them.
For each first one, take all orders of the rest.
The empty list has exactly one order: [].
--- sol
def orders(items):
    if not items:
        return [[]]
    return [[x] + r for i, x in enumerate(items) for r in orders(items[:i] + items[i + 1:])]
--- tests
sorted(orders([1, 2, 3])) == [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]] ## six orders
orders([]) == [[]] ## one way to do nothing
len(orders([1, 2, 3, 4])) == 24 ## four things

=== a-subsets | algo | 2 | py-recursion | All selections
Write «selections(items)». Return all subsets as lists, in any order, each with the items in their old order.
--- hints
For each item there are two possibilities: with it or without it.
Begin with one empty selection.
For each item: all old ones, and all old ones with the new item.
--- sol
def selections(items):
    out = [[]]
    for x in items:
        out += [s + [x] for s in out]
    return out
--- tests
sorted(selections([1, 2])) == [[], [1], [1, 2], [2]] ## four selections
selections([]) == [[]] ## only the empty one
len(selections([1, 2, 3, 4, 5])) == 32 ## two to the power of five

=== a-combosum | algo | 2 | py-recursion | Numbers that add up
Write «combos(nums, target)». Which selections of the numbers have the sum target? Each number may be used as often as you like. Each answer is a sorted list, and all answers are sorted too. The numbers are positive.
--- hints
Decide one number at a time and go on with the rest of the target.
Never go back to a smaller number, so there are no doubles.
Target 0: found. Below 0: stop.
--- sol
def combos(nums, target):
    nums, out = sorted(set(nums)), []
    def go(start, left, have):
        if left == 0:
            out.append(have)
        for i in range(start, len(nums)):
            if nums[i] > left:
                break
            go(i, left - nums[i], have + [nums[i]])
    go(0, target, [])
    return out
--- tests
combos([2, 3, 6, 7], 7) == [[2, 2, 3], [7]] ## two ways
combos([2], 3) == [] ## not possible
combos([1, 2], 2) == [[1, 1], [2]] ## the same number twice

=== a-queens | algo | 3 | py-recursion | Queens that leave each other in peace
Write «queens(n)»: in how many ways can n queens stand on an n by n board so that none attacks another one?
--- hints
There is exactly one queen in each row. So go row by row.
Remember which columns and which diagonals are taken.
Two fields are on one diagonal if r + c or r - c is equal.
--- sol
def queens(n, r=0, cols=frozenset(), a=frozenset(), b=frozenset()):
    if r == n:
        return 1
    return sum(queens(n, r + 1, cols | {c}, a | {r + c}, b | {r - c}) for c in range(n) if c not in cols and r + c not in a and r - c not in b)
--- tests
queens(4) == 2 ## two ways
queens(6) == 4 ## four ways
queens(3) == 0 ## impossible

=== a-wordgrid | algo | 3 | py-recursion | Hidden word in the grid
Write «hidden(grid, word)». Can you read the word by going from letter to letter (up, down, left, right), using each field only once?
--- hints
Try each field as the start.
From a field, look for the next letter at the four neighbours.
Mark a field while you use it and free it afterwards.
--- sol
def hidden(grid, word):
    g, R, C = [list(r) for r in grid], len(grid), len(grid[0])
    def go(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < R and 0 <= c < C) or g[r][c] != word[i]:
            return False
        g[r][c] = None
        ok = any(go(r + y, c + x, i + 1) for y, x in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        g[r][c] = word[i]
        return ok
    return any(go(r, c, 0) for r in range(R) for c in range(C))
--- tests
hidden(["ABCE", "SFCS", "ADEE"], "ABCCED") ## around the corner
not hidden(["ABCE", "SFCS", "ADEE"], "ABCB") ## a field only once
hidden(["A"], "A") ## one letter

=== a-robber | algo | 2 | py-dp | Never two neighbours
«v» holds values. Write «best_pick(v)»: the largest sum if you may never take two neighbours.
--- hints
At each value: take it and skip the one before, or leave it.
You need only two old answers: up to the last one and up to the one before.
new = max(last, before + value).
--- sol
def best_pick(v):
    a = b = 0
    for x in v:
        a, b = b, max(b, a + x)
    return b
--- tests
best_pick([2, 7, 9, 3, 1]) == 12 ## 2 + 9 + 1
best_pick([5, 1, 1, 5]) == 10 ## skip two
best_pick([]) == 0 ## nothing

=== a-knapsack | algo | 3 | py-dp | What fits into the rucksack?
«items» is a list of (weight, value). Write «pack(items, limit)»: the largest value with a total weight of at most limit. Each thing can be taken once.
--- hints
best[w] is the largest value with weight limit w.
For each thing: either leave it, or take best[w - weight] + value.
Go through w from large to small, or a thing is taken twice.
--- sol
def pack(items, limit):
    best = [0] * (limit + 1)
    for w, v in items:
        for k in range(limit, w - 1, -1):
            best[k] = max(best[k], best[k - w] + v)
    return best[limit]
--- tests
pack([(1, 1), (3, 4), (4, 5), (5, 7)], 7) == 9 ## 3 and 4
pack([(5, 10)], 4) == 0 ## too heavy
pack([(2, 3), (2, 3)], 4) == 6 ## both fit

=== a-lis | algo | 3 | py-dp | Longest climb
Write «climb(nums)»: the length of the longest selection, in the given order, that rises all the time.
--- hints
For each number: how long is the best climb that ends here?
Look at all smaller numbers before it.
Quicker: keep the smallest possible end for each length and use bisect.
--- sol
from bisect import bisect_left
def climb(nums):
    ends = []
    for n in nums:
        i = bisect_left(ends, n)
        if i == len(ends):
            ends.append(n)
        else:
            ends[i] = n
    return len(ends)
--- tests
climb([10, 9, 2, 5, 3, 7, 101, 18]) == 4 ## 2, 3, 7, 18
climb([7, 7, 7]) == 1 ## equal is not rising
climb([]) == 0 ## nothing

=== a-lcs | algo | 3 | py-dp | What two texts share
Write «shared(a, b)»: the length of the longest row of letters that appears in both in the same order, not necessarily next to each other.
--- hints
Compare the last letters. Equal: one more than without both.
Different: the better of "without the last of a" and "without the last of b".
Fill a table row by row.
--- sol
def shared(a, b):
    row = [0] * (len(b) + 1)
    for x in a:
        new = [0]
        for j, y in enumerate(b):
            new.append(row[j] + 1 if x == y else max(row[j + 1], new[j]))
        row = new
    return row[-1]
--- tests
shared("abcde", "ace") == 3 ## a, c, e
shared("abc", "xyz") == 0 ## nothing
shared("", "abc") == 0 ## an empty text

=== a-paths | algo | 2 | py-dp | Ways through the grid
A robot goes from the top left to the bottom right, only right or down. «grid» has 0 for free and 1 for a wall. Write «ways(grid)».
--- hints
To each field you come from above or from the left.
So its number is the sum of these two.
A wall has 0 ways. The start has 1.
--- sol
def ways(grid):
    row = [1] + [0] * (len(grid[0]) - 1)
    for r in grid:
        for c in range(len(r)):
            row[c] = 0 if r[c] else row[c] + (row[c - 1] if c else 0)
    return row[-1]
--- tests
ways([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2 ## around the wall
ways([[0, 0, 0], [0, 0, 0]]) == 3 ## no wall
ways([[1]]) == 0 ## the start is a wall

=== a-cut | algo | 3 | py-dp | Can you cut it into words?
Write «cut(s, words)»: can the text be split completely into words from the list? Words may be used several times.
--- hints
ok[i] says: the first i letters can be split.
ok[0] is True.
ok[i] is True if there is a j with ok[j] and s[j:i] in the list.
--- sol
def cut(s, words):
    w, ok = set(words), [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        ok[i] = any(ok[j] and s[j:i] in w for j in range(i))
    return ok[-1]
--- tests
cut("applepenapple", ["apple", "pen"]) ## a word twice
not cut("catsandog", ["cats", "dog", "sand", "and", "cat"]) ## something is left over
cut("", ["a"]) ## nothing to cut

=== a-bits | algo | 1 | py-numbers | Count the ones
Write «ones(n)»: for each number from 0 to n, how many ones does it have in binary? Return a list.
--- hints
The last bit is n % 2. The rest is n // 2.
You already know the answer for n // 2.
ones[n] = ones[n // 2] + n % 2.
--- sol
def ones(n):
    out = [0]
    for i in range(1, n + 1):
        out.append(out[i // 2] + i % 2)
    return out
--- tests
ones(5) == [0, 1, 1, 2, 1, 2] ## up to five
ones(0) == [0] ## only zero
ones(255)[-1] == 8 ## eight ones

=== a-power | algo | 2 | py-recursion | Powers in a few steps
Write «power(x, n)» for a whole n, also negative, without ** and pow. For n = 1,000,000 it must be quick.
--- hints
x^10 is x^5 times x^5.
Halve n each time. If n is odd, one x is left over.
Negative n: 1 divided by the power with positive n.
--- sol
def power(x, n):
    if n < 0:
        return 1 / power(x, -n)
    out = 1
    while n:
        if n % 2:
            out *= x
        x *= x
        n //= 2
    return out
--- tests
power(2, 10) == 1024 ## a usual one
power(2, -2) == 0.25 ## negative
power(1, 1000000) == 1 ## a large one

=== a-count-say | algo | 2 | py-itertools | Say what you see
1 becomes "11" (one 1), then "21" (two 1s), then "1211", and so on. Write «say(n)» for the n-th text, where say(1) is "1".
--- hints
From one text you make the next by describing it.
Go through runs of equal digits.
itertools.groupby gives you these runs.
--- sol
from itertools import groupby
def say(n):
    s = "1"
    for _ in range(n - 1):
        s = "".join(f"{len(list(g))}{d}" for d, g in groupby(s))
    return s
--- tests
say(1) == "1" ## the start
say(4) == "1211" ## the fourth
say(6) == "312211" ## the sixth

=== a-zigzag | algo | 2 | py-strings | Pack the text
Write «pack_text(s)»: "aaabcc" becomes "a3b1c2". If the result is not shorter than the text, return the text itself.
--- hints
Count how long each run is.
When a new letter comes, write down the old one with its count.
Do not forget the last run, and compare the lengths at the end.
--- sol
from itertools import groupby
def pack_text(s):
    t = "".join(f"{c}{len(list(g))}" for c, g in groupby(s))
    return t if len(t) < len(s) else s
--- tests
pack_text("aaabbbbcc") == "a3b4c2" ## shorter
pack_text("abc") == "abc" ## not worth it
pack_text("") == "" ## empty

=== a-ip | algo | 2 | py-robust | Is this a valid address?
Write «is_ip(s)»: four numbers from 0 to 255 with dots between them, no extra zeros at the front, nothing else.
--- hints
Split at the dots. There must be exactly four parts.
Each part must consist of digits only.
"0" is fine, "01" is not. And the number must be at most 255.
--- sol
def is_ip(s):
    p = s.split(".")
    return len(p) == 4 and all(x.isascii() and x.isdigit() and int(x) < 256 and str(int(x)) == x for x in p)
--- tests
is_ip("192.168.0.1") ## a good one
not is_ip("256.1.1.1") ## too large
not is_ip("1.01.1.1") ## a zero at the front
not is_ip("1.1.1") ## too short

=== a-happy | algo | 1 | py-sets | Happy numbers
Replace a number by the sum of the squares of its digits, again and again. If it reaches 1, it is happy. If it runs in circles, it is not. Write «happy(n)».
--- hints
The next number of 19 is 1 + 81 = 82.
Remember all numbers you have seen.
Stop at 1 or at a known one.
--- sol
def happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1
--- tests
happy(19) ## 82, 68, 100, 1
not happy(2) ## runs in circles
happy(1) ## already there

=== a-trie | algo | 3 | py-oop | A dictionary that completes words
Write a class «Words» with add(word) and starts(text). «starts» returns a sorted list of all words that begin with the text.
--- hints
A tree of letters: each letter leads to the next ones.
Use nested dicts and mark the end of a word with a special key.
Walk to the end of the text, then collect everything below.
--- sol
class Words:
    def __init__(self):
        self.root = {}
    def add(self, word):
        d = self.root
        for c in word:
            d = d.setdefault(c, {})
        d["end"] = word
    def starts(self, text):
        d = self.root
        for c in text:
            if c not in d:
                return []
            d = d[c]
        out, todo = [], [d]
        while todo:
            for k, v in todo.pop().items():
                if k == "end":
                    out.append(v)
                else:
                    todo.append(v)
        return sorted(out)
--- tests
(lambda w: ([w.add(x) for x in ("car", "card", "cat", "dog")], w.starts("car"))[1])(Words()) == ["car", "card"] ## two of them
(lambda w: (w.add("sun"), w.starts("x"))[1])(Words()) == [] ## none
(lambda w: ([w.add(x) for x in ("b", "a")], w.starts(""))[1])(Words()) == ["a", "b"] ## everything

=== a-gas | algo | 2 | py-algos | Once around with the car
At station i you get gas[i] litres, and the way to the next one needs need[i]. Write «start_at(gas, need)»: from which station can you drive once around? Return -1 if it is impossible.
--- hints
If the total gas is less than the total need, it is impossible.
Drive and watch the tank. If it is empty before station i + 1, none of the stations so far can be the start.
Then begin again at i + 1.
--- sol
def start_at(gas, need):
    if sum(gas) < sum(need):
        return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - need[i]
        if tank < 0:
            tank, start = 0, i + 1
    return start
--- tests
start_at([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]) == 3 ## begins at the fourth
start_at([2, 3, 4], [3, 4, 3]) == -1 ## not enough
start_at([5], [4]) == 0 ## one station

=== a-jump | algo | 2 | py-algos | Can you reach the end?
«n[i]» says how far you may jump from place i at most. Write «reach(n)»: can you get from the first to the last place?
--- hints
Follow how far you can get at most.
At place i the reach is at least i + n[i].
If a place lies beyond the reach, it is over.
--- sol
def reach(n):
    far = 0
    for i, x in enumerate(n):
        if i > far:
            return False
        far = max(far, i + x)
    return True
--- tests
reach([2, 3, 1, 1, 4]) ## possible
not reach([3, 2, 1, 0, 4]) ## stuck at the zero
reach([0]) ## already there

=== a-tasks | algo | 3 | py-collections | Work with breaks
Each letter in «jobs» is a kind of job that takes 1 minute. Between two jobs of the same kind there must be at least «rest» minutes. Write «minutes(jobs, rest)»: the shortest total time.
--- hints
The most common job sets the frame.
It needs (most - 1) blocks of length rest + 1, and then the last one.
If several kinds are equally common, each adds one at the end. It is never less than the number of jobs.
--- sol
from collections import Counter
def minutes(jobs, rest):
    c = Counter(jobs).values()
    most = max(c)
    return max(len(jobs), (most - 1) * (rest + 1) + list(c).count(most))
--- tests
minutes("AAABBB", 2) == 8 ## with breaks
minutes("AAABBB", 0) == 6 ## without breaks
minutes("ABCD", 3) == 4 ## all different
`);
