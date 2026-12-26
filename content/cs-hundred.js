/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.RAW = window.RAW || []).push(String.raw`
=== cs-bits | Everything is 0 and 1 | 5 | bit, byte, binary, hexadecimal, unsigned, overflow
> A bit is a switch. Eight switches are a byte and can show 256 different things: a number, a letter, the brightness of a point.
& cells: 0 *1* 0 0 0 0 0 *1* | 128 64 32 16 8 4 2 1 | 64 and 1 are switched on: 65, the letter A
~~~
n = 65
print(n, "=", format(n, "08b"), "=", hex(n), "=", chr(n))
print("0b1010 is", 0b1010)
for bits in (8, 16, 32):
    print(f"{bits:2} bits: {2 ** bits:>13,} different values")
import numpy as np
x = np.array([250], dtype=np.uint8)
print("250 + 10 in one byte:", (x + np.uint8(10))[0])
~~~
% A row of light switches in the hallway. Eight switches, 256 patterns.
! Expecting that a counter can grow for ever. In most tables a number has a fixed size, and after the largest it begins again.
? Why hexadecimal? || Four bits are exactly one hex sign. So a byte is always two signs, and colours such as #FF8800 are three bytes.
@ How many patterns do 3 bits have? | 8 | 6 | 3 | 9 || 2 times 2 times 2.
@ Which number is 1010 in binary? | 10 | 1010 | 5 | 12 || 8 plus 2.
@ A picture has values from 0 to 255. How much memory per value? | One byte | One bit | Two bytes | 255 bytes || 256 patterns fit into 8 bits.

=== cs-float | Why 0.1 + 0.2 is not 0.3 | 6 | floating point, IEEE 754, precision, mantissa, exponent, bfloat16
> Computers write numbers as in science: some digits and a size. The digits are limited, so nearly every decimal number is slightly wrong.
& cells: *sign* size size digits digits digits digits | 32 bits in all: 1 for the sign, 8 for the size, 23 for the digits
~~~
import math, numpy as np
print(0.1 + 0.2, 0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
big = np.float32(16_777_216)
print("16777216 + 1 in 32 bits:", big + np.float32(1))
x = [1e16, 1.0, -1e16]
total = 0.0
for v in x: total += v
print("one after the other:", total, "  careful sum:", math.fsum(x))
for t in (np.float16, np.float32, np.float64):
    print(t.__name__, "digits:", np.finfo(t).precision, " largest:", np.finfo(t).max)
~~~
% A ruler whose marks lie close together near zero and further and further apart the higher you go.
! Comparing with ==. Ask whether two numbers are near enough. And never save money as a float, take whole cents.
? Why do AI people love 16 bits and fewer? || Half the size, twice the speed. bfloat16 keeps the size part of 32 bits and saves on digits. Networks do not mind a little noise, but they do mind numbers that suddenly become infinite.
@ Why is 0.1 not exact? | It has no end in binary, like 1/3 in decimal | Python has a bug | It is too small | The computer rounds up money || It is cut off somewhere.
@ How do you compare two floats? | With a small tolerance | With == | By their length | As text || math.isclose or np.isclose.
@ What does bfloat16 give up? | Digits | The sign | Large numbers | Zero || The size part stays as in 32 bits.

=== cs-cpu | What a processor does all day | 6 | CPU, clock, instruction, core, pipeline, GHz
> Fetch an order, do it, next. Billions of times per second. Each order is tiny: add two numbers, compare, jump.
& cycle: fetch > understand > do > write down
~~~
program = [
    ("set", "a", 0),
    ("set", "i", 5),
    ("add", "a", "i"),
    ("dec", "i"),
    ("jump if", "i", 2),
    ("show", "a"),
]
box, line, steps = {}, 0, 0
while line < len(program):
    op, *x = program[line]
    line += 1
    steps += 1
    if op == "set":
        box[x[0]] = x[1]
    if op == "add":
        box[x[0]] += box[x[1]]
    if op == "dec":
        box[x[0]] -= 1
    if op == "jump if" and box[x[0]] > 0:
        line = x[1]
    if op == "show":
        print("result:", box[x[0]])
print(
    "orders carried out:",
    steps,
    " at 3 GHz that is",
    round(steps / 3, 1),
    "billionths of a second",
)
~~~
% A very quick, very stupid cook. He can do ten movements, but three billion of them per second.
! Thinking that more GHz solves it. Mostly the processor waits for data. A better order in memory brings more than a newer chip.
? What do more cores bring? || Several cooks. That helps if the work can be shared. A sauce does not get ready faster with eight cooks.
@ What is one order for a processor like? | Add two numbers | Sort a table | Train a model | Open a web page || Everything large is made of such small steps.
@ What does 3 GHz mean? | Three billion ticks per second | Three cores | Three gigabytes | Three programs || One tick, often one or more orders.
@ When do 8 cores not help? | When each step needs the one before | When there are many files | When there are 8 tasks | With pictures || Then seven are waiting.

=== cs-mem | Near and far: the ladder of memory | 6 | cache, L1, L2, RAM, SSD, latency, locality
> The nearer to the processor, the quicker and smaller. If a trip to the first cache took one second, a trip to the disk would take more than a day.
& stack: Disk (SSD): huge, 100 microseconds | Main memory: large, 100 ns | Cache L3: 10 to 40 ns | Cache L2: 4 ns | Cache L1: tiny, 1 ns
~~~
import numpy as np, time

a = np.ones((3000, 3000))

def best(f):
    t = []
    for _ in range(5):
        s = time.perf_counter()
        f()
        t.append(time.perf_counter() - s)
    return min(t)

rows = best(lambda: [a[i, :].sum() for i in range(3000)])
cols = best(lambda: [a[:, i].sum() for i in range(3000)])
print(
    "same work, along the columns it takes",
    "longer" if cols > rows else "about the same",
)
print("times slower on this computer:", round(cols / rows, 1))
~~~
% Desk, shelf, cellar, archive in another town.
! Measuring only the number of steps. Two programs with the same number of steps can be ten times apart, because one runs to the cellar each time.
? What is a cache line? || Memory comes in packets of 64 bytes. Whoever takes the neighbours next has them already. That is why rows are quick and jumps are slow.
@ Why is walking along the rows faster? | The neighbours are fetched together | There are fewer numbers | Rows are shorter | The sum is smaller || 64 bytes at once.
@ Your table does not fit into memory. What happens? | The computer writes to the disk and becomes very slow | It becomes faster | It deletes rows | Nothing || About a thousand times further away.
@ What does locality mean? | Using what lies near, soon again | Working at home | A local file | One city only || The best friend of the cache.

=== cs-ram | Where do my variables live? Stack and heap | 6 | stack, heap, reference, garbage collection, memory leak
> In Python a name is a label with a string to a thing. The thing lives as long as somebody holds a string to it.
& flow: a = [1, 2] > b = a: a second string > del a > the list stays, b still holds it > del b: gone
~~~
import sys

a = [1, 2]
b = a
b.append(3)
print("a:", a, " one list with two names:", a is b)
keep = []

def handle(request):
    keep.append(request * 1000)
    return len(request)

for i in range(3):
    handle("x" * 10)
print("forgotten in a list:", sum(map(len, keep)), "signs, and it grows with each call")
print(
    "list of a million numbers:",
    sys.getsizeof(list(range(1_000_000))) // 10**6,
    "MB plus the numbers themselves",
)
~~~
% Balloons on strings. As long as one hand holds on, it does not fly away.
! A list outside of the function that only grows. The service runs for three days, then it dies. That is a memory leak in Python.
? What is the stack? || A pile of notes: each function call puts one on top, with its local names, and takes it away at the end. If a function calls itself for ever, the pile falls over.
@ b = a, then b.append(3). What about a? | It has the 3, too | It is unchanged | It is deleted | It becomes a copy || Two strings, one balloon.
@ When does Python free an object? | When nobody holds it any more | After one hour | At del a, always | At the end of the program only || With the last string.
@ What is a typical leak in Python? | A global list that only grows | A long variable name | Too many comments | An empty file || Each call leaves something behind.

=== cs-gpu | Why graphics cards? A thousand slow hands | 7 | GPU, SIMD, CUDA, thread, warp, VRAM, parallel
> A processor has a few very clever cores. A graphics card has thousands of simple ones that all do the same at the same time. That is exactly what matrices need.
& vs: Processor ; 8 to 64 clever cores ; good at "if" and jumps ; one thing after another | Graphics card ; thousands of simple ones ; good at the same for all ; everything at once
~~~
def cpu(n, cores=16, per_s=4e9):
    return n / (cores * per_s)

def gpu(n, lanes=8000, per_s=1.5e9, copy_bytes=0, bus=25e9):
    return copy_bytes / bus + 20e-6 + n / (lanes * per_s)

for size in (32, 256, 2048, 8192):
    ops, data = 2 * size**3, 3 * size**2 * 4
    c, g = cpu(ops), gpu(ops, copy_bytes=data)
    print(
        f"matrix {size:5}: processor {c * 1000:9.3f} ms   card {g * 1000:8.3f} ms   -> {'card' if g < c else 'processor'}"
    )
~~~
% Four professors or a thousand pupils. For a difficult proof you take the professors. For a million small sums the pupils.
! Sending each small job to the card. The way there and back takes longer than the sum.
? What is CUDA? || NVIDIA's language for the card. You write what one thread does, and thousands run it. PyTorch does that for you, so you rarely write it yourself.
@ What are graphics cards good at? | The same calculation on many numbers | Many "if" decisions | Reading files | Long chains of steps || All hands do the same.
@ Why is the small matrix faster on the processor? | The way to the card costs time | The card is off | Small matrices are forbidden | The card rounds || Copying and starting take longer than the sum.
@ What is VRAM? | The memory on the card itself | A video file | A virtual computer | A kind of network || Model and data must fit in there.

=== cs-python | Why is Python slow, and why does nobody mind? | 6 | interpreter, compiled, bytecode, vectorization, Numba, C extension
> Python asks at each step: what is this? A number? Which kind? NumPy asks once and then lets finished C code run over everything.
& flow: your line > small orders (bytecode) > the interpreter carries them out, one after another
~~~
import dis, time, numpy as np

def f(a, b):
    return a * b + 1

print([i.opname for i in dis.get_instructions(f)][-6:])
x = list(range(300_000))
y = np.arange(300_000)
t = time.perf_counter()
s1 = sum(v * v for v in x)
t1 = time.perf_counter() - t
t = time.perf_counter()
s2 = int((y * y).sum())
t2 = time.perf_counter() - t
print("same result:", s1 == s2, "  NumPy was faster:", t2 < t1)
~~~
% A boss who explains each hand movement, or a boss who says: "Pack all boxes like this one".
! Rewriting everything in C. Mostly 95 percent of the time lies in five lines. Find these five first.
? Which ways are there to be fast? || In this order: a better idea, whole arrays with NumPy, finished libraries, Numba for a loop that must stay, and only then C or Rust.
@ Why is a loop in Python slow? | At each step it checks what it has in front of it | Loops are forbidden | The disk is slow | It uses the internet || Per number many small questions.
@ What makes NumPy fast? | One order for the whole array, in C | Smaller numbers | A second computer | Less exact results || The question is asked once.
@ What do you do first when it is slow? | Measure where the time goes | Buy a computer | Learn C | Delete comments || Five lines are often to blame.

=== cs-matmul | What does it cost to multiply matrices? | 6 | FLOPs, matrix multiplication, big O, attention cost, throughput
> For each cell of the result you go once along a row. That makes 2 times n times m times k small steps. With this one formula you can estimate nearly every network.
& flow: A: n x m > B: m x k > result: n x k > cost: 2 n m k
~~~
def cost(n, m, k):
    return 2 * n * m * k

def layer(tokens, d, heads=1):
    attention = 4 * cost(tokens, d, d) + 2 * cost(tokens, tokens, d)
    dense = 2 * cost(tokens, d, 4 * d)
    return attention, dense

for tokens in (500, 4000, 32000):
    a, f = layer(tokens, 4096)
    print(
        f"{tokens:6} tokens: attention {a:.1e}  dense {f:.1e}  attention's share {a / (a + f):.0%}"
    )
print(
    "order matters:",
    cost(1000, 2, 1000) + cost(1000, 1000, 1),
    "against",
    cost(2, 1000, 1) + cost(1000, 2, 1),
)
~~~
% Everybody shakes hands with everybody. With twice as many guests it is four times as many handshakes.
! Forgetting brackets. (A B) x can be hundreds of times dearer than A (B x), with the same result.
? How do I turn that into seconds? || Divide by what the card really manages. That is often only a third to a half of the number in the leaflet.
@ A is 10 x 20, B is 20 x 5. How many steps? | 2,000 | 1,000 | 200 | 400 || 2 times 10 times 20 times 5.
@ Twice as many tokens. How much more work does the comparing in attention cost? | Four times | Twice | The same | Eight times || Each looks at each.
@ Why does the order of brackets matter? | The table in between can be large or small | The result changes | Python counts from the right | Brackets take memory || A (B x) passes through a short vector only.

=== cs-hash | Finding without searching: hash | 6 | hash function, hash table, collision, dictionary, set
> A formula turns the name into the number of a drawer. You go straight there. Searching a million names takes as long as searching ten.
& flow: "Anna" > formula > drawer 2 > there she is
~~~
def drawer(name, n=8):
    h = 0
    for c in name:
        h = (h * 31 + ord(c)) % 1_000_003
    return h % n

box = [[] for _ in range(8)]
for name, phone in [
    ("Anna", 11),
    ("Ben", 22),
    ("Cleo", 33),
    ("Dana", 44),
    ("Emil", 55),
]:
    box[drawer(name)].append((name, phone))
for i, b in enumerate(box):
    print(i, b)

def find(name):
    return next((p for n, p in box[drawer(name)] if n == name), None)

print("Cleo:", find("Cleo"), " Zoe:", find("Zoe"))
~~~
% A cloakroom with numbers. The number on your ticket leads to the hook, nobody looks through all the coats.
! Asking "is x in the list?" a million times. Turn the list into a set once, and hours become a second.
? What if two names get the same drawer? || That happens, it is called a collision. Then both lie in it, and you look at the few that are there. When it gets crowded, the table grows.
@ How long does it take to find a name in a dictionary with a million entries? | About as long as with ten | A million times longer | Twice as long | It is impossible || The formula leads straight there.
@ What is a collision? | Two names in the same drawer | A crash of the computer | A missing name | A wrong number || Normal, and quickly solved.
@ Why can a list not be a key? | It can change, then the drawer would be wrong | It is too long | It has no name | Lists are secret || Keys must stay as they are.

=== cs-os | Who is in charge? The operating system | 7 | operating system, process, thread, scheduler, system call, GIL
> Many programs, few cores. The operating system gives each one a tiny slice of time and changes so quickly that all seem to run at once.
& flow: music 5 ms > browser 5 ms > training 5 ms > music 5 ms > ...
~~~
from collections import deque
jobs = deque([("music", 2), ("browser", 5), ("training", 9)])
clock, end = 0, {}
while jobs:
    name, left = jobs.popleft()
    run = min(2, left)
    clock += run
    if left > run: jobs.append((name, left - run))
    else: end[name] = clock
print("done at:", end)
~~~
A process has its own memory. Threads share the memory of their process.
% A chess master who plays against twenty people and walks from board to board.
! Hoping that threads make a calculation in Python faster. In the normal version a lock lets only one thread run Python code at a time. For calculating, take processes. For waiting, threads are fine.
? Is the lock gone now? || There is a special version of Python without it, and more and more packages support it. The usual version still has the lock.
@ What is the difference between process and thread? | A process has its own memory | A thread is larger | There is none | A process is always slower || Threads live together in one flat.
@ You download 200 files. What helps? | Threads or async | A faster processor | More memory | Nothing || It is waiting, not calculating.
@ You calculate on 8 cores in Python. What helps? | Processes, or a library that does it in C | Threads in the normal version | A longer loop | Sleep || Each process has its own lock.

=== cs-par | How much faster with more hands? | 6 | Amdahl, speedup, data parallel, model parallel, pipeline, communication
> What cannot be shared sets the limit. If 10 percent must run alone, a thousand helpers bring at most a factor of 10.
& plot: helpers; times faster | all can be shared: 1,1 16,16 32,32 | 95 percent: 1,1 8,5.9 16,9.1 32,12.5 | 80 percent: 1,1 8,3.3 16,4 32,4.4
~~~
def faster(share, n):
    return 1 / ((1 - share) + share / n)

for share in (0.80, 0.95, 0.99):
    print(
        f"{share:.0%} can be shared:",
        {n: round(faster(share, n), 1) for n in (2, 8, 64, 1000)},
    )

def train(cards, work=100.0, talk=0.4):
    return work / cards + talk * cards**0.5

best = min(range(1, 513), key=train)
print(
    "with talking in between, the best number of cards is",
    best,
    "and",
    round(100 / train(best), 1),
    "times faster",
)
~~~
% Nine women do not have a baby in one month.
! Buying more cards before looking at the part that runs alone: loading, saving, evaluating.
? Three ways to share a network? || Copies: each card has the whole model and other data. Slices: one matrix across several cards. Stations: layers 1 to 20 here, 21 to 40 there, like a conveyor belt.
@ 10 percent cannot be shared. The highest speedup? | 10 | 90 | 100 | 1,000 || 1 divided by 0.1.
@ The model is too large for one card. Which way does not help? | Copies of the whole model | Slices | Stations | Slices and stations together || Each copy would have to fit on one card.
@ Why does it get slower with too many cards? | They talk more than they calculate | They become tired | The data shrinks | The model forgets || The results must be exchanged.

=== cs-net | What happens when you open a page | 6 | TCP, IP, DNS, TLS, latency, bandwidth, packet
> First the name becomes a number. Then two computers shake hands, agree on a secret, and send small numbered packets.
& flow: name to number (DNS) > shake hands (TCP) > secret (TLS) > question > answer in packets
~~~
import random

random.seed(4)
packets = [
    (i, w) for i, w in enumerate("your answer comes in small numbered pieces".split())
]

def send(ps):
    got = [p for p in ps if random.random() > 0.3]
    random.shuffle(got)
    return got

have, rounds = {}, 0
while len(have) < len(packets):
    rounds += 1
    got = send([p for p in packets if p[0] not in have])
    have.update(got)
    print("round", rounds, "arrived:", [i for i, _ in got])
print(" ".join(have[i] for i in sorted(have)))
distance_km = 8000
print("light in glass, there and back:", round(2 * distance_km / 200_000 * 1000), "ms")
~~~
% Sending a book as postcards. Each has a number. Missing ones are sent again.
! Many small questions one after the other. Each one pays the way there and back. Ask for a hundred things at once.
? What is the difference between latency and bandwidth? || Latency: how long until the first drop comes out of the tap. Bandwidth: how thick the pipe is. A thicker pipe does not make the way shorter.
@ What does DNS do? | It finds the number for a name | It encrypts | It draws the page | It counts visitors || The telephone book of the internet.
@ A lorry full of hard disks: what does it have? | Much bandwidth, much latency | Little of both | Little bandwidth | No latency || It takes long, but then everything is there.
@ 100 questions one after the other, 80 ms each. How long? | 8 seconds | 80 ms | 0.8 seconds | 80 seconds || Packed together it would be about 80 ms.

=== cs-sort | Sorting: the trick behind many tricks | 6 | merge sort, quicksort, big O, external sort, heap
> Cut the pile in half, sort both halves, lay them together. That makes a million cards possible in 20 rounds.
& tree: 5 2 9 1 > 5 2 > 5, 2 ; 5 2 9 1 > 9 1 > 9, 1
~~~
steps = 0

def merge_sort(a):
    global steps
    if len(a) < 2:
        return a
    m = len(a) // 2
    l, r = merge_sort(a[:m]), merge_sort(a[m:])
    out, i, j = [], 0, 0
    while i < len(l) and j < len(r):
        steps += 1
        if l[i] <= r[j]:
            out.append(l[i])
            i += 1
        else:
            out.append(r[j])
            j += 1
    return out + l[i:] + r[j:]

import random

random.seed(0)
for n in (100, 1000, 10000):
    steps = 0
    ok = merge_sort(d := [random.random() for _ in range(n)]) == sorted(d)
    print(
        f"{n:6} numbers: {steps:7} comparisons, each with each would be {n * n // 2:>11,}  right: {ok}"
    )
~~~
% Two sorted piles of cards. You only look at the top card of each.
! Sorting everything when you need only the ten largest. A heap finds them in one walk: heapq.nlargest(10, data).
? Why is sorting so useful? || Afterwards equal things lie side by side. Then doubles, groups, joins and the median are easy.
@ What is the merging step? | Taking the smaller of two top cards | Shuffling | Cutting the pile | Counting all cards || Both piles are already sorted.
@ You need the 10 largest of a billion numbers. What fits? | A heap | Sorting everything | Asking ten times | A picture || One walk, ten places in memory.
@ Data does not fit into memory. How do you sort? | Sort pieces, then merge them | Not at all | Buy a new computer only | Only the first half || Merging needs just the top of each piece.

=== cs-graph | Networks of things: graphs | 6 | graph, BFS, Dijkstra, PageRank, degree, node
> Points and lines: people and friendships, towns and roads, pages and links. Many questions become: how do I get from here to there?
& hub: You > Ana, Ben, Cleo
~~~
from collections import deque
import numpy as np

g = {
    "you": ["Ana", "Ben"],
    "Ana": ["Cleo"],
    "Ben": ["Cleo", "Dan"],
    "Cleo": ["Eve"],
    "Dan": ["Eve"],
    "Eve": ["you"],
}

def way(a, b):
    q, came = deque([a]), {a: None}
    while q:
        x = q.popleft()
        if x == b:
            break
        for y in g[x]:
            if y not in came:
                came[y] = x
                q.append(y)
    p = [b]
    while came[p[-1]]:
        p.append(came[p[-1]])
    return p[::-1]

print("way to Eve:", way("you", "Eve"))
names = list(g)
n = len(names)
M = np.zeros((n, n))
for a in g:
    for b in g[a]:
        M[names.index(b), names.index(a)] = 1 / len(g[a])
r = np.ones(n) / n
for _ in range(60):
    r = 0.15 / n + 0.85 * M @ r
print("important:", sorted(zip(names, r.round(2).tolist()), key=lambda t: -t[1])[:3])
~~~
% A stone in the water. The ring grows outwards, and the first time it touches the shore, that is the shortest way.
! Forgetting to mark who has been visited. Then the program walks in circles for ever.
? What is the idea of PageRank? || Important is who gets links from important ones. It sounds like going in circles, but after some rounds the numbers stand still.
@ What does the ring search find? | The way with the fewest steps | The cheapest way | The longest way | All ways || For prices on the roads, take Dijkstra.
@ Why do we keep "came"? | To mark visited points and find the way back | To sort names | To save memory | For the colours || It does both.
@ Fraud: ten accounts share one phone. How do you see it? | Draw accounts and phones as a graph | Sort by name | Count the letters | Take the average || A point with ten lines shouts.

=== cs-dp | Remember instead of repeating: dynamic programming | 6 | dynamic programming, memoization, subproblem, edit distance
> Many large tasks consist of the same small ones. Solve each small one once, write it down, look it up later.
& flow: large question > smaller questions > solved before? look it up > otherwise solve and write down
~~~
from functools import lru_cache

calls = 0

def slow(n):
    global calls
    calls += 1
    return n if n < 2 else slow(n - 1) + slow(n - 2)

@lru_cache(None)
def quick(n):
    return n if n < 2 else quick(n - 1) + quick(n - 2)

print(slow(24), "with", calls, "calls;", quick(24), "with", quick.cache_info().misses)

def change(total, coins):
    best = [0] + [None] * total
    for t in range(1, total + 1):
        ways = [best[t - c] + 1 for c in coins if t >= c and best[t - c] is not None]
        best[t] = min(ways) if ways else None
    return best[total]

print("30 cents with coins 1, 10, 25: greedy takes 6, best is", change(30, [1, 10, 25]))
~~~
% A pupil who writes each result in the margin and never calculates the same thing twice.
! Always taking the largest coin. It feels right and is wrong here: 25 + 5 times 1 instead of 3 times 10.
? How do I recognise such a task? || Two signs: the best answer is built from best answers of smaller parts, and the same parts come again and again.
@ What makes "quick" quick? | Each small answer is saved | It guesses | It uses the graphics card | It rounds || 25 instead of tens of thousands of calls.
@ Which two signs point to this method? | Built from smaller best answers, which repeat | Many files and few users | Large numbers and small letters | Two loops in the code || Then writing down pays off.
@ Where do you meet it in data science? | Edit distance, aligning sequences, Viterbi | Only in games | In bar charts | In passwords || A table that is filled from small to large.

=== cs-zip | How does packing work? Compression | 6 | compression, entropy, Huffman, zstd, dictionary encoding, run length
> Frequent things get a short sign, repeated things are only mentioned: "as before, 40 letters back". What is random cannot be packed.
& grid: trick ; before ; after | repeat ; AAAAAA ; 6 x A | list ; Austin, Austin, Houston ; 1, 1, 2 | short signs ; e and x with 8 bits each ; e: 3 bits, x: 10 bits
~~~
import zlib, random, heapq
from collections import Counter

random.seed(0)
text = "the rain in spain falls mainly on the plain " * 200
noise = "".join(chr(random.randint(33, 126)) for _ in range(len(text)))
for name, t in (("text", text), ("noise", noise)):
    print(f"{name:6} {len(t)} -> {len(zlib.compress(t.encode()))} bytes")

def huffman(s):
    h = [(n, i, {c: ""}) for i, (c, n) in enumerate(Counter(s).items())]
    heapq.heapify(h)
    while len(h) > 1:
        a, b = heapq.heappop(h), heapq.heappop(h)
        heapq.heappush(
            h,
            (
                a[0] + b[0],
                b[1] + 100 * len(h),
                {
                    **{c: "0" + x for c, x in a[2].items()},
                    **{c: "1" + x for c, x in b[2].items()},
                },
            ),
        )
    return h[0][2]

code = huffman("mississippi")
print(code, "->", sum(len(code[c]) for c in "mississippi"), "bits instead of", 11 * 8)
~~~
% Notes in class: "w/o" for without, and "see above".
! Packing pictures or videos again. They are packed already, and it only costs time.
? Why does Parquet become so small? || It puts equal kinds of things side by side: all cities, then all prices. There is much repetition in it, and repetition can be packed.
@ What cannot be packed? | Random signs | A list of cities | English text | A white picture || There is nothing to abbreviate.
@ Which letter gets the shortest code? | The most frequent | The first | The rarest | Always the A || It is written most often.
@ Why do columns pack better than rows? | Similar values lie side by side | Columns are shorter | Rows are secret | Columns have no names || City, city, city.

=== cs-index | How a database finds a row: the B-tree | 6 | B-tree, index, page, disk read, LSM tree
> A tree with very wide branches. Each node holds hundreds of signposts, so three or four steps are enough for a billion rows.
& tree: 1 to 1000 > 1 to 300, 301 to 700, 701 to 1000 ; 301 to 700 > 301 to 450, 451 to 700
~~~
import math, bisect

def steps(rows, per_node):
    return math.ceil(math.log(rows, per_node))

for rows in (10**4, 10**6, 10**9):
    print(
        f"{rows:>13,} rows: two ways per node {steps(rows, 2):2} steps, 300 ways {steps(rows, 300)} steps"
    )
pages = [list(range(i, i + 100)) for i in range(0, 10_000, 100)]
signposts = [p[0] for p in pages]

def find(x):
    p = pages[bisect.bisect_right(signposts, x) - 1]
    i = bisect.bisect_left(p, x)
    return (i < len(p) and p[i] == x), "2 pages read instead of 100"

print(find(4711))
~~~
% A library: floor, shelf, board, book. Four looks, a million books.
! An index on every column. Each new row must then be put into every tree, and writing becomes slow.
? What is an LSM tree? || Another idea, good for much writing: collect new rows in memory, write them down sorted, and merge the piles later. Cassandra and RocksDB work like that.
@ Why are the nodes so wide? | One read from the disk brings a whole page, so use it | Wide trees look better | Numbers are long | It saves letters || Few trips, much per trip.
@ A billion rows, 300 ways per node. How many steps? | About 4 | About 30 | About 300 | A million || 300 to the power of 4 is 8 billion.
@ What is the price of an index? | Writing becomes slower, and it needs space | Reading becomes slower | The data becomes wrong | None || Each tree must be kept in order.

=== cs-quantum | What can a quantum computer do for AI? | 7 | qubit, superposition, measurement, interference, hype
> A qubit is not "0 and 1 at once, so everything is tried at once". It has two numbers that can add up or cancel out. Good tricks let the wrong answers cancel.
& vs: Bit ; 0 or 1 ; can be copied, stays | Qubit ; two numbers, plus or minus ; when you look, one of the two falls out
~~~
import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
zero = np.array([1.0, 0.0])
once = H @ zero
twice = H @ once
print("after one H: ", once.round(2), " chances", (once**2).round(2))
print("after two H: ", twice.round(2), " chances", (twice**2).round(2))
print(
    "coin tossed twice stays at 0.5. The qubit comes back: the parts for 1 cancel out"
)
print("numbers needed to describe 50 qubits:", f"{2 ** 50:,}")
~~~
Today, December 2026, no quantum computer trains useful networks faster than graphics cards. Chemistry and some search problems are the more serious hopes.
% Two waves in the bathtub. At one place they double, at another the water is still.
! Believing headlines. Ask: compared with which normal computer, on which task, and with how many errors?
? Should I learn it for a job in data? || Not now. Understand the idea in an hour, and use the rest of the time for statistics.
@ What happens when you measure a qubit? | You get 0 or 1, and the rest is lost | You get both | You get all answers | Nothing || Only the chances were set before.
@ Why does the second H bring back the 0? | The two ways to 1 cancel out | The computer resets itself | It is chance | H deletes everything || Plus and minus.
@ What is a good question to a headline? | Faster than which normal computer, on which task? | How cold is it? | How many people work there? | What does it look like? || Comparison and task are often missing.

=== cs-dice | How does a computer throw dice? | 6 | random number generator, seed, pseudorandom, Monte Carlo, secrets
> It does not throw, it calculates. A formula makes the next number out of the last one. Same start, same numbers, on every computer.
& cycle: last number > formula > new number > cut to the size you need
~~~
def dice(seed, n):
    x, out = seed, []
    for _ in range(n):
        x = (1103515245 * x + 12345) % 2 ** 31
        out.append(x // 65536 % 6 + 1)
    return out
print("start 7: ", dice(7, 12))
print("start 7: ", dice(7, 12))
print("start 8: ", dice(8, 12))
many = dice(1, 60_000)
print("how often each side:", [many.count(k) for k in range(1, 7)])
import secrets
print("for passwords instead:", len(secrets.token_hex(16)), "signs, not repeatable")
~~~
% A very thick book full of throws. The seed says on which page you begin to read.
! Making passwords or lottery numbers with the module random. Whoever has seen enough numbers can calculate the next ones. For secrets there is the module secrets.
? Why do we want the same numbers again? || So that an experiment can be repeated. If the result jumps when you change the seed, it was luck, not progress.
@ What does a seed do? | It sets where the row begins | It makes numbers larger | It deletes chance for ever | It makes the program faster || Same page, same throws.
@ Which module makes a safe password? | secrets | random | math | numpy.random || It takes noise from the machine.
@ Your model has 0.81 with seed 1 and 0.74 with seed 2. What do you report? | Average and spread over several seeds | 0.81 | 0.74 | The best of a hundred || One seed is one throw.

=== zx-bigofeel | How does it grow? Big O by feeling | 3 | Big O, growth
> Not "how long?" but "how much longer with ten times as much?". Same, a bit, ten times, a hundred times.
& plot: size; work | n: 0,0 5,5 10,10 | n squared: 0,0 5,25 10,100 | log n: 1,0 5,2.3 10,3.3
~~~
from math import log2

for n in (1_000, 1_000_000):
    print(
        n,
        "log",
        round(log2(n)),
        " n log n",
        f"{n * log2(n):.0e}",
        " n squared",
        f"{n * n:.0e}",
    )
~~~
Ask one question: if I have ten times as much, how much longer does it take? A search by halving: three or four steps more. Reading everything once: ten times. Sorting: a bit more than ten times. Two loops inside each other: a hundred times. With 1,000 rows, n squared is a million steps, less than a second in a quick language. With a million rows it is 10 to the 12, which is days. So the program that was fine in the test dies in real life. You can measure it: run it with 1,000, 2,000 and 4,000 rows. If the time doubles each time, it is n. If it becomes four times as long, it is n squared.
% Looking up a name in a sorted book, reading every page, comparing every page with every other.
! Two nested loops over all customers. Fine with 100, dead with 100,000.
? Are the constants unimportant? || For small n they decide. For large n growth wins.
@ Ten times as many rows, 100 times as long. What is it? | n squared | n | log n | 1 || 10 x 10.
@ 1,000 rows take 1 second, 2,000 take 4, 4,000 take 16. What is it? | n squared | n | log n | n log n || Double the rows, four times the time.
=== zx-binsearch | Halving: 20 questions for a million | 3 | binary search, sorted data
> Look in the middle, throw away the wrong half, again. It only works when things are sorted.
& cells: 2 5 8 *12* 16 23 38 | . . . . 16 *23* 38
~~~
from bisect import bisect_left

a = [2, 5, 8, 12, 16, 23, 38]
print(bisect_left(a, 23), bisect_left(a, 20), "<- there 20 would go")
~~~
Somebody thinks of a number up to 100. You say 50, he says higher, you say 75. Each question throws away half. 1,000 names need at most 10 looks, a million 20, a billion 30. The list must be sorted, otherwise you do not know which half to throw away. «bisect_left» gives the place of the number, or the place where it would have to go: 20 belongs at place 5. The method is also hidden elsewhere. git bisect finds the commit that broke something. You can search for the smallest value that works: how many servers are enough? Try 50, then 25 or 75. The classic mistakes are at the ends, so test with an empty list and with one member.
% Guessing a number: higher, lower.
! Sorting anew before each search. Sort once, search often.
? Where is it hidden? || Finding the commit that broke something: git bisect.
@ 1,000 sorted names. How many looks at most? | 10 | 1,000 | 500 | 100 || 2 to the 10 is 1,024.
@ Three searches in an unsorted list of a million. Do you sort first? | No, three passes are cheaper | Yes, always | It makes no difference | Sorting is forbidden || Sorting costs about 20 passes. It pays off with many searches.
=== zx-stackqueue | Last in, first out - or in a line | 3 | stack, queue, deque
> Stack: the last one goes first, like undo. Queue: the first one goes first, like at the baker's.
& vs: Stack ; undo, calls | Queue ; print jobs, messages
~~~
from collections import deque

s = [1, 2, 3]
q = deque([1, 2, 3])
print(s.pop(), q.popleft())
~~~
A stack of plates: you put one on top and take the top one off. The last in is the first out. A queue at the baker's: the first in is the first out. Undo in a text program is a stack. Print jobs are a queue. In Python a list is a good stack with append and pop. As a queue it is bad: «pop(0)» makes all others move up one place, and with a million things that takes long. «deque» is quick at both ends. The error message of Python is a printed stack: at the top the first call, at the bottom the place where it broke. Checking brackets is a classic task: put each opening one on the stack, take it off at the closing one.
% A pile of plates and a line of people.
! list.pop(0) as a queue: everybody moves up one place each time. Take deque.
? Where do I see a stack? || In every error message: who called whom.
@ Ctrl + Z uses ... | a stack | a queue | a tree | chance || The last step goes back first.
@ You check "([)]" with a stack. What do you find at the first closing bracket? | It does not match the top of the stack | All is well | The stack is empty | Too many letters || On top lies [, but ) comes.
=== zx-heap | Always knowing the most urgent: heap | 3 | heap, priority queue, top k
> Not everything sorted, only the smallest always on top. Adding and taking are quick.
& tree: 1 > 3 ; 1 > 2 ; 3 > 7 ; 3 > 4
~~~
import heapq

h = []
[heapq.heappush(h, x) for x in ((3, "mail"), (1, "fire"), (2, "call"))]
print(heapq.heappop(h))
print(heapq.nlargest(3, [5, 1, 9, 7, 3, 8]))
~~~
In the emergency room the most urgent patient comes first, no matter when she arrived. A heap does that: the smallest number is always on top, and nothing else is promised. Putting in and taking out needs about 20 steps with a million entries. For the ten largest of a million numbers you need not sort all. Keep a heap of ten. If a new number is larger than the smallest of the ten, it replaces it. One pass, and only ten numbers in memory. In Python «heapq» has the smallest on top. For the largest first, put in the negative number. If two have the same number, Python compares the next part of the tuple, so add a counter in between.
% The waiting room of an emergency ward.
! Sorting a million to get the ten largest.
? And the ten largest? || Keep a heap of ten, throw out the smallest of it each time. One pass is enough.
@ What lies on top of a small-first heap? | The smallest | The largest | The newest | The middle one || That is the only promise.
@ You want the 10 largest. Which number lies on top of your heap of ten? | The smallest of the ten | The largest | The newest | The mean || It is the one that must go if something larger comes.
=== zx-linked | Pearls on a string: linked lists | 3 | linked list, pointers, array comparison
> Each one knows only the next. Putting in is easy, finding the 500th means walking 500 steps.
& flow: A > B > C > end
~~~
node = None
for v in "CBA":
    node = (v, node)
while node:
    print(node[0], end=" > ")
    node = node[1]
print("end")
~~~
Each pearl knows only the next one. If you want to put X between A and B, two threads are tied anew, and nobody else has to move. But if you want the 500th, you walk 500 steps, because nobody knows where it lies. In an array it is the other way round. In practice arrays nearly always win: neighbours lie next to each other in memory, and the processor fetches many at once. Linked lists live on inside other things: a cache that throws out the least used entry, or drawers in a hash table. In interviews they are popular: turn the list round, find a circle with a slow and a quick runner, find the middle. Draw arrows on paper before you write code.
% A treasure hunt: each note leads to the next.
! Choosing it "because inserting is quick". In practice arrays win, because neighbours lie next to each other in memory.
? Where does it live on? || Inside other things: caches, hash tables, blockchains.
@ How do you get to element 500? | 500 steps | One step | 9 steps | Not at all || From one to the next.
@ A slow runner takes 1 step, a quick one 2. Both meet again. What does that show? | The list has a circle | The list is sorted | It is empty | It has an end || Without a circle the quick one would reach the end.
=== zx-treesb | A tree that stays flat | 3 | binary search tree, balanced
> Left smaller, right larger. If it stays flat, 20 steps are enough for a million. If you put in sorted things without care, it becomes a stick.
& tree: 8 > 3 ; 8 > 12 ; 3 > 1 ; 3 > 6
~~~
def put(t, v):
    return (
        (v, None, None)
        if t is None
        else (t[0], put(t[1], v), t[2]) if v < t[0] else (t[0], t[1], put(t[2], v))
    )

deep = lambda t: 0 if t is None else 1 + max(deep(t[1]), deep(t[2]))
a = b = None
for v in (8, 3, 12, 1, 6):
    a = put(a, v)
for v in (1, 3, 6, 8, 12):
    b = put(b, v)
print(deep(a), deep(b))
~~~
Put in 8, then 3 (left), 12 (right), 1 and 6. The tree has three levels. Looking for 6: smaller than 8, larger than 3, found. Put in the same numbers sorted, 1, 3, 6, 8, 12, and each goes to the right of the one before: a stick with five levels, no better than a list. With a million sorted numbers this would be a million steps instead of 20. So good trees turn their branches when one side gets too long. The index of a database is such a tree, only wider: each knot has hundreds of branches, so that four steps are enough for billions of rows, because every step costs a look at the disk. Reading in order is easy too: left, knot, right.
% A family tree and a queue.
! Building it yourself in real work. The database has a better one.
? Who keeps it flat? || Clever trees turn branches when one side becomes too long.
@ Sorted numbers one after another into a simple tree. What comes out? | A long stick | A flat tree | A circle | Nothing || Each goes to the right.
@ Why does a database use wide trees with hundreds of branches? | Fewer steps, and each one costs a disk read | They look better | They need no order | Two is too many || Four levels are enough for billions.
=== zx-recursion | Asking yourself with something smaller | 3 | recursion, base case
> Solve a tiny piece and leave the rest to yourself. And an end: when it is small enough, answer directly.
& flow: 4! > 4 x 3! > 4 x 3 x 2! > ... > 1
~~~
def size(folder):
    return sum(size(v) if isinstance(v, dict) else v for v in folder.values())

print(size({"a.txt": 3, "photos": {"cat.jpg": 40, "old": {"dog.jpg": 25}}}))
~~~
How large is a folder? Add up its files, and for each folder in it ask the same question again. The function calls itself with something smaller, and at some point there are only files left. 3 + 40 + 25 is 68. Every such function needs two things: a case in which it stops, and a step that brings it closer to that. If one is missing, Python stops after about 1,000 calls with a RecursionError. Trust the smaller call: do not follow it in your head, assume that it is right. For nested things it is the clearest way. For a simple row a loop is quicker. If the same small question is asked again and again, save the answers with «@cache».
% Russian dolls: open until one can no longer be opened.
! No end: "maximum recursion depth exceeded".
? Loop or this? || For things in things (folders, comments, JSON) this is clearer. Else a loop.
@ What must every such function have? | A case in which it no longer calls itself | A loop | Two inputs | A class || Otherwise it never ends.
@ fib(40) without saving answers takes a minute. Why? | The same small questions are asked millions of times | 40 is too large | Python cannot add | The end is missing || With a cache each one is worked out only once.
=== zx-greedy | Always grabbing the nearest best: greedy | 3 | greedy algorithms, limits
> Take what looks best now. Quick, often good, sometimes wrong.
& vs: Coins 25, 10, 5, 1 ; works | Coins 4, 3, 1 for 6 ; 4 + 1 + 1 instead of 3 + 3
~~~
def grab(n, coins):
    out = []
    for c in coins:
        while n >= c:
            out.append(c)
            n -= c
    return out

print(grab(6, (4, 3, 1)), "but 3 + 3 is shorter")
~~~
The coins are 4, 3 and 1, and you need 6. Greedy takes 4, then 1 and 1: three coins. 3 + 3 would be two. With 25, 10, 5 and 1 the same way is always right. So greedy can be right or wrong, and three good examples prove nothing. For some problems it is proven: booking a room for as many meetings as possible. Always take the one that ends first. Shortest ways with Dijkstra are greedy too. If it is wrong, one tries all sums from below: the best for 1, 2, 3, and so on (dynamic programming). Decision trees are greedy, because trying all trees would take for ever. So a slightly different first question can lead to a better tree. That is a reason for forests.
% Eating the best pieces first, and the last hour of the buffet is dry.
! Believing it because it was right three times.
? Where is it good enough? || Decision trees: choose the best question now. Trying all trees is impossible.
@ What does such a method never do? | Take back a choice | Choose | End | Calculate || It does not look back.
@ As many meetings as possible in one room. Which one do you take first? | The one that ends first | The shortest | The one that starts first | The longest || It leaves most time for the rest.
=== zx-twopointers | Two fingers instead of two loops | 3 | two pointers, sliding window
> Sorted list, a pair with sum 10: one finger on the left, one on the right. Too much: right one inwards. Too little: left one.
& cells: 1 3 *4* *6* 8 | 4 + 6 = 10
~~~
def pair(a, s):
    i, j = 0, len(a) - 1
    while i < j:
        t = a[i] + a[j]
        if t == s: return a[i], a[j]
        i, j = (i + 1, j) if t < s else (i, j - 1)
print(pair([1, 3, 4, 6, 8], 10))
~~~
The list 1, 3, 4, 6, 8 is sorted, and you look for a pair with the sum 10. Left finger on 1, right on 8: 9, too small, so left goes on. 3 + 8 is 11, too large, so right comes in. 3 + 6 is 9, left goes on. 4 + 6 is 10, found. Each step moves one finger, so at most n steps. Trying all pairs would be n squared. It works because after sorting you know: if the sum is too small, only the left one can help. If the list is not sorted, a set is better: for each number ask whether 10 minus it has been seen. The other form lets the right finger run ahead and the left one follow, for the longest stretch without repeats.
% Two people look for each other in a street, one from each end.
! Using it on unsorted lists.
? What else is this for? || The longest stretch without repeats: right finger runs ahead, left follows.
@ How many steps for n values? | About n | n squared | log n | 2 to the n || Each step moves one finger.
@ Unsorted list, a pair with sum 10. What is quick without sorting? | A set of the numbers seen so far | Two fingers | Two loops | Nothing || For each number you ask if the missing part was there.
=== zx-prefixsum | Adding up once, asking a thousand times | 3 | prefix sum
> Note the sum up to each place. Any stretch is then one subtraction.
& cells: 3 1 4 1 5 | 3 4 8 9 14 | below: the sum so far
~~~
from itertools import accumulate

p = [0, *accumulate([3, 1, 4, 1, 5])]
print("places 2 to 4:", p[4] - p[1])
~~~
The values are 3, 1, 4, 1, 5. Note the running sums with a 0 in front: 0, 3, 4, 8, 9, 14. The sum of places 2 to 4 is 9 - 3 = 6. No matter how long the stretch is, it costs one subtraction. It is like stones beside the road: from kilometre 12 to 40 are 28. The 0 at the front saves you from a special case at the start. If you ask a thousand times about a list of a million, you save a billion additions. If values change all the time, the sums must be made anew, and then other structures are better. In a table (two dimensions) it needs four reads per rectangle.
% Kilometre stones on a road.
! Values that change all the time. Then the stones must be set anew.
? In SQL? || SUM(x) OVER (ORDER BY day) makes the same row.
@ Sums so far: 0, 3, 4, 8, 9, 14. Sum of the last two? | 6 | 14 | 9 | 5 || 14 - 8.
@ Running sums 0, 5, 7, 10, 18. What is the sum of the 2nd to 4th value? | 13 | 18 | 11 | 10 || 18 minus 5.
=== zx-bfs | In rings outwards: breadth first | 3 | BFS, shortest path, levels
> First all neighbours, then their neighbours. Whoever is found first has the shortest way.
& flow: you > friends > friends of friends > third ring
~~~
from collections import deque

G = {"A": "BC", "B": "AD", "C": "AD", "D": "BCE", "E": "D"}
dist, q = {"A": 0}, deque("A")
while q:
    v = q.popleft()
    for w in G[v]:
        if w not in dist:
            dist[w] = dist[v] + 1
            q.append(w)
print(dist)
~~~
Start at A and write a 0 on it. Its neighbours B and C get a 1. Then come their neighbours: D gets a 2. E is reached only through D and gets a 3. Because you go ring by ring, the first time you reach a place is also the shortest way. The queue takes care of that: who was found first is looked at first. The list of distances also tells you who was visited, so you never walk in circles. If you want the way itself, note for each place from where you came and walk back. If roads have different lengths, rings are not enough. Then take Dijkstra.
% A stone in the water.
! Forgetting who was already visited. Then you walk in circles for ever.
? And with different distances? || Then Dijkstra: always the nearest one next, with a heap.
@ Which structure does it need? | A queue | A stack | A tree | None || First seen, first served.
@ Why does the first visit give the shortest way here? | All steps count the same, and one goes ring by ring | By luck | The queue is sorted by name | It does not || No nearer way can come later.
=== zx-dfs | Into the depth and back again | 3 | DFS, backtracking, cycles
> Go as far as you can, turn round at the end, try the next way. Good for mazes, trees and finding circles.
& flow: A > B > D > end, back > C > ...
~~~
G = {"a": ["b"], "b": ["c"], "c": ["a"], "d": []}
def circle(v, path=()): return v in path or any(circle(w, path + (v,)) for w in G[v])
print({v: circle(v) for v in G})
~~~
You walk into a maze and always take the next corridor until it ends. Then you go back to the last crossing and take another one. A short function that calls itself does this. The example looks for circles: a needs b, b needs c, c needs a. If you meet a place again that is still on your present way, it is a circle. d needs nobody and is fine. It is good for "is there any way?", for finding connected groups, and for orders. It does not find the shortest way, only the first one. With very deep data use your own stack instead of calls, because Python stops at about 1,000 levels.
% A thread in the labyrinth.
! Very deep ones: Python stops at about 1,000 levels.
? What are circles in practice? || A needs B, B needs C, C needs A: your night jobs never start.
@ Whom does it visit next? | The one just found | The oldest | The nearest | Anybody || First deeper, then wider.
@ You meet a place that you visited before, but it is not on your present way. Is it a circle? | No | Yes | Always | Only with three places || Two ways may lead to the same place without any circle.
=== zx-topo | Socks before shoes: the right order | 3 | topological sort, DAG
> Take what waits for nobody. Cross it out. Again. If something is left, there is a circle.
& flow: load > clean > train ; load > report ; clean > report
~~~
from graphlib import TopologicalSorter

print(
    list(
        TopologicalSorter(
            {"train": {"clean"}, "report": {"clean", "load"}, "clean": {"load"}}
        ).static_order()
    )
)
~~~
"clean" needs "load", "train" needs "clean", "report" needs both "clean" and "load". Who waits for nobody? Only load. It goes first and is crossed out. Now clean waits for nobody, then train and report. These two may even run at the same time, because neither needs the other. If at some point nobody is left without waiting, there is a circle, and it can never start. Python tells you so with a CycleError. A network learns in the same order, only backwards: first the loss, then the last layer. When you plan a project, write each task with "needs ...", and the order comes by itself.
% Getting dressed.
! Thinking there is only one right order. Often there are many.
? Who does it all day? || Airflow, make, package managers, and each network when it learns.
@ What can start first? | What waits for nobody | The longest | The newest | The alphabetically first || It has no arrows coming in.
@ train and report both wait only for finished things. What can you do? | Run them at the same time | Only train | Only report | Start again || Neither of them needs the other.
=== zx-npidea | Easy to check, hard to find | 3 | NP, heuristics, travelling salesman
> For some puzzles nobody knows a quick way, though a solution can be checked in seconds. Then good is enough.
& bars: 5 towns 12 | 10 towns 181440
~~~
from math import factorial
for n in (5, 10, 20): print(n, "towns:", f"{factorial(n - 1) // 2:.2g}", "round trips")
~~~
You want to visit 20 towns and come home, as short as possible. There are 6 times 10 to the 16 round trips. A computer that tries a billion a second needs two years. With 25 towns it would need ten million. Nobody knows a method that is always quick and always best. But if somebody shows you a way, you add it up in a second. So one is content with good. Always go to the next town, then improve: cut two roads and join them the other way round, and keep it if it is shorter. This is often only a few percent off. Solvers such as OR-Tools do it with many tricks. Similar puzzles are timetables, packing trucks and colouring maps.
% A jigsaw: seeing that it is right is quick.
! Looking for the perfect plan for 200 parcels. The good one drives already.
? What does one do instead? || Begin simply, then improve: swap two towns, keep it if shorter.
@ 20 towns. What do you do? | A good way instead of the best | Try all | Give up | Fly || 60 million billion trips.
@ Your boss wants the provably best route for 300 parcels by tomorrow. What do you offer? | A very good one, checked and found in minutes | The best one | None | All of them || The gain of the last percent is not worth years.
=== zx-bloom | Surely not, or perhaps: Bloom filter | 3 | Bloom filter, probabilistic structures
> A row of lamps. Each word switches on three. Later: is one of its lamps off? Then it was surely never there.
& cells: 0 *1* 0 *1* 0 0 *1* 0 | "cat" lights lamps 2, 4 and 7
~~~
import hashlib

L = [0] * 64
spots = lambda w: [
    int(hashlib.md5(f"{i}{w}".encode()).hexdigest(), 16) % 64 for i in range(3)
]
for w in ("cat", "dog", "owl"):
    for s in spots(w):
        L[s] = 1
print(
    {
        w: "perhaps" if all(L[s] for s in spots(w)) else "surely not"
        for w in ("cat", "fox", "bee")
    }
)
~~~
You have a row of 64 lamps, all off. For "cat" three hash functions choose three lamps, and you switch them on. Later somebody asks: was "fox" ever there? You look at its three lamps. If one is off, fox was surely never there. If all are on, perhaps, because others may have switched them on. So the no is certain and the yes is a guess. With 10 bits per word and 7 lamps each, it says a wrong "perhaps" in 1 of 100 cases, no matter how long the words are. Databases ask such a row before they open a file. If it says no, they save the way to the disk. You cannot delete anything, because lamps are shared.
% A doorman with a bad memory who never forgets a stranger wrongly: "I am sure you were not here."
! Deleting: other words may use the same lamp.
? What does it save? || 1 percent error costs only about 10 bits per word, whatever its length.
@ It says "perhaps". What do you do? | Really look it up | Trust it | Delete | Nothing || Only the no is certain.
@ Which mistake can such a filter never make? | Say "no" to something that was put in | Say "perhaps" to something new | Take up memory | Be too small || The lamps of a known word are always on.
=== zx-hll | Counting different people with 12 KB | 3 | HyperLogLog, approximate counting
> Throw coins for each visitor. The longest row of heads tells you roughly how many there were.
& flow: visitor > number by hash > count zeros at the start > keep the longest > estimate
~~~
import hashlib

def zeros(x):
    b = bin(int(hashlib.md5(str(x).encode()).hexdigest()[:8], 16))[2:].zfill(32)
    return len(b) - len(b.lstrip("0"))

for n in (100, 10_000, 100_000):
    print(
        n,
        "longest:",
        max(map(zeros, range(n))),
        " 2 to the that:",
        2 ** max(map(zeros, range(n))),
    )
~~~
Half of all coin rows begin with heads, a quarter with two heads, an eighth with three. If somebody says "my longest row was ten heads", he has probably thrown about a thousand times. The program makes a row of 0 and 1 from each visitor and notes the longest row of zeros at the start. The same visitor always gives the same row, so coming back changes nothing. A single row is wild: with 100,000 visitors it says 262,144 here. So one divides the visitors into 16,000 groups, notes one small number for each, and takes a clever mean. That is about 12 KB and less than 1 percent off. Two days can be joined by taking the larger number in each group.
% Somebody threw ten heads in a row. He must have been at it for a while.
! One single row is rough. Real ones use 16,000 groups and are off by about 1 percent.
? Where do I meet it? || APPROX_COUNT_DISTINCT in big databases.
@ What does it save? | Only the longest rows | All names | Half of the names | Pictures || That is why it is so small.
@ How do you join the sketches of Monday and Tuesday? | Take the larger number in each group | Add them | Take the mean | Not at all || The longest row over both days is the larger of the two.
=== zx-regexengine | Why one pattern hangs for ever | 3 | regex backtracking, ReDoS
> (a+)+b on "aaaa...c": it tries all ways to divide the a's. Each further letter doubles the time.
& plot: letters; steps | steps: 5,32 10,1024 12,4096
~~~
import re, time

for n in (16, 18, 20):
    t = time.perf_counter()
    re.match(r"(a+)+b", "a" * n + "c")
    print(n, "slower and slower" if time.perf_counter() - t > 0.02 else "still quick")
~~~
The pattern (a+)+b looks for groups of a's and then a b. In "aaaaac" there is no b. But the machine does not give up. It tries aaaaa, then aaaa and a, then aaa and aa, and so on, all ways to cut the row. Each further letter doubles this. At 20 letters you notice it, at 30 your server stands still. If a stranger can send such a text, he can stop your page with 30 letters. So never put a plus or star around something that already has one. Say exactly what may come, [^"]* instead of .*. Limit the length of the input. For foreign patterns there are engines without this weakness, such as RE2.
% Trying each combination of a lock although the key is missing.
! Letting strangers type patterns into your server.
? How do I avoid it? || No plus inside a plus. Say exactly what may come: [^"]* instead of .*
@ Which one is dangerous? | (x+)+ | x+ | [0-9]{4} | ^abc$ || Plus around a plus.
@ How do you repair (a+)+b? | a+b | (a+)*b | ((a+)+)+b | .*b.* || It finds the same texts without trying all cuts.
=== zx-threads | Many waiters, one cook | 3 | threads, processes, async, GIL
> Waiting for others (web, disk): threads or async. Really calculating: several processes.
& grid: work ; take | 1,000 web pages ; async or threads | resizing 1,000 pictures ; processes
~~~
import time
from concurrent.futures import ThreadPoolExecutor

def wait(_):
    time.sleep(0.1)
    return 1

t = time.perf_counter()
try:
    with ThreadPoolExecutor(10) as p:
        n = sum(p.map(wait, range(10)))
    print(n, "in", round(time.perf_counter() - t, 1), "s instead of 1.0")
except RuntimeError:
    print("no threads here in the browser")
~~~
Ten downloads of 0.1 seconds each. One after the other they take 1 second, with ten threads 0.1, because all wait at the same time. The processor does nearly nothing. If you resize 1,000 photos, it is different: there the processor works, and in normal Python only one thread may calculate at a time. So take processes. Each has its own Python and its own core. Starting them and copying data costs a little, so give each a large piece of work. Newer Python versions can also be built without this lock, but not all packages are ready for it. With async a single waiter serves a thousand tables, as long as no guest makes him calculate.
% Ten waiters do not cook faster, but they serve many tables.
! Threads for calculating in Python: one may work at a time (that changes with newer versions).
? What is async? || One waiter who never stands still: while table 1 reads the menu he goes to table 2.
@ Download 500 files. What helps? | Threads or async | A faster processor | Processes with maths | Recursion || One mostly waits.
@ You ask a language model 500 questions over the network. What do you take? | async or threads | Processes | One after the other | A faster processor || Your computer mostly waits for answers.
=== zx-race | Two take the last ticket: race | 3 | race condition, lock, atomic
> Both read "1 left". Both sell. Reading and writing must be one step that nobody can interrupt.
& flow: A reads 1 > B reads 1 > A sells > B sells > minus one
~~~
stock = 1
a = stock
b = stock
if a > 0:
    stock -= 1
if b > 0:
    stock -= 1
print("left:", stock)
~~~
One ticket is left. A reads 1, B reads 1, both think "good", both sell. The stock is -1, and two people stand at the door with the same seat. If you test alone, it never happens. On a full day it does. The gap between reading and writing is the problem. So do it in one step: UPDATE tickets SET n = n - 1 WHERE n > 0, and then ask how many rows were changed. 1 means sold to you, 0 means too late. The database makes sure that nobody gets in between. Within one program a lock does the same. Files have this trouble as well: two programs write the same one, and half of the work is gone.
% One bathroom, two people, no lock.
! Testing alone. Alone it never happens.
? How does one solve it? || UPDATE ... SET n = n - 1 WHERE n > 0, then look whether a row changed.
@ What prevents it best? | Checking and taking in one step | Faster machines | A longer pause | Praying || Nobody gets in between.
@ The UPDATE says 0 rows changed. What do you tell the customer? | Sold out | Welcome | Pay twice | Try with -1 || Somebody else was quicker.
=== zx-deadlock | Each waits for the other | 3 | deadlock, lock ordering
> A holds the pen and wants the paper. B holds the paper and wants the pen. Rule: everybody takes the pen first.
& cycle: A holds the pen > A waits for the paper > B holds the paper > B waits for the pen
A holds the pen and waits for the paper. B holds the paper and waits for the pen. Both are polite, and both wait for ever. In a bank: one transfer locks account 3 and wants 7, another locks 7 and wants 3. The simple cure: everybody takes locks in the same order, always the smaller number first. Then the second one waits right at the start and holds nothing. A database notices the circle and throws one of them out with an error. This is no disaster. Your program must catch it and try again after a short pause. Hold locks as briefly as possible, and never wait for a person or a web page while you hold one.
% Two cars in a narrow lane, nose to nose.
! Restarting and hoping. It comes back on a full day.
? What does a database do? || It notices the circle and throws one out. Your program must then try again.
@ Which rule prevents it? | All take the locks in the same order | All at once | The older one first | Nobody writes || Then no circle can arise.
@ A transfer from account 9 to account 2. Which one do you lock first? | 2 | 9 | Both at once by chance | Neither || The smaller number first, whichever way the money goes.
=== zx-vmcontainer | House, flat, room: VM, container, process | 3 | virtual machine, container, isolation
> A virtual machine brings its own operating system. A container shares it and is started in a second.
& nest: computer > machine with its own system | container > your program
A virtual machine is a house of its own: walls, heating, its own operating system. It takes a minute to start and some GB. A container is a flat in a house: own rooms, but shared stairs and heating, the kernel. It starts in a second and is small. So one can run fifty on one computer. The walls are thinner. If somebody breaks through to the shared part, he can reach the neighbours. For code from strangers one therefore takes real machines or tiny ones made for this, such as Firecracker. A process is a room without a lock. With Docker your program takes along everything it needs, and "it works on my computer" becomes "it works everywhere".
% A house of one's own, a flat with a shared staircase.
! A container as a safe prison for dangerous code. The staircase is shared.
? Which one when? || Containers for programs, machines for walls.
@ What starts in a second? | A container | A virtual machine | A new computer | All three || It has no system to start.
@ Strangers may run their own code on your page. What do you put it into? | A real or tiny virtual machine | The same process | A folder | A normal container is always enough || The wall must hold against somebody who wants out.
=== zx-encodings | Why "Müller" becomes "MÃ¼ller" | 3 | UTF-8, encoding, mojibake
> Files hold bytes, not letters. Written with one table, read with another: rubbish. Use UTF-8 everywhere.
& flow: ü > UTF-8: two bytes > read as Latin-1 > Ã¼
~~~
b = "Müller".encode("utf-8")
print(len(b), b.decode("latin-1"), b.decode("utf-8"))
~~~
A file holds only numbers from 0 to 255. A table says which letter belongs to which number. In UTF-8 the ü is two bytes, C3 and BC. If a program reads them with the old table Latin-1, it sees two letters: Ã and ¼. So "MÃ¼ller" tells you exactly what went wrong: written as UTF-8, read as something else. Do not replace letters by hand. Say it when opening: «open("a.csv", encoding="utf-8")». Files from older Windows programs often need "cp1252", and those from Excel "utf-8-sig". If you see � instead of a letter, the information is already lost, and you need the original file. In your own projects always write UTF-8 and say so.
% A secret language with the wrong code book.
! Repairing the visible signs by replacing. Repair the reading.
? Which one do Excel files often have? || cp1252 or UTF-8 with a mark at the front: utf-8-sig.
@ "Ã¼" in the table. What happened? | UTF-8 read as something else | A virus | The font is missing | A typo || Two bytes were read as two letters.
@ A file begins with the odd signs "ï»¿". What helps? | Reading with utf-8-sig | Deleting the first row | Latin-1 | A new computer || It is a mark that Excel puts at the front.
=== zx-hashsafe | Fingerprint, lock, or seal? | 3 | hashing, encryption, signature
> Fingerprint: no way back. Lock: back with the key. Seal: shows who it was from.
& grid: for ; take | is the file unchanged? ; fingerprint | nobody may read it ; lock | is it really from her? ; seal
~~~
import hashlib, hmac

print(
    hashlib.sha256(b"pay 10").hexdigest()[:12],
    hashlib.sha256(b"pay 11").hexdigest()[:12],
)
print(hmac.new(b"key", b"pay 10", "sha256").hexdigest()[:12])
~~~
Three tools that are often mixed up. A fingerprint (hash) makes a short row of signs from a file. One changed digit, 10 to 11, gives a quite different one. Nobody can get the file back from it. So it shows whether something was changed. A lock (encryption) hides the content, and with the key you get it back. A seal (HMAC or signature) shows that it came from somebody with the key and was not changed. For passwords one stores a fingerprint, but a slow one with a bit of chance added, such as argon2. A quick one lets thieves try billions per second. And base64 is no lock at all. It is only another way of writing.
% Mincer, safe, sealing wax.
! Passwords with a quick fingerprint. Take a slow one: bcrypt, argon2.
? What does the seal of this desk do? || tools/seal.py writes a fingerprint of each file. So one can show later which version was there.
@ You must send a file so that only Ana can read it. What do you use? | Encryption | A fingerprint | Base64 | Zip || Only she has the key.
@ You download a program, and the page shows its SHA-256. What is it for? | To see if the file arrived unchanged | To open it | To hide it | To make it smaller || You work out the fingerprint of your file and compare.
=== zx-pubkey | A lock that everybody may close | 3 | public key, HTTPS
> You give out open padlocks. Everybody can close one, only you have the key.
& flow: your open lock > friend closes the box > only you can open it
~~~
p, q, e = 61, 53, 17
n = p * q
d = pow(e, -1, (p - 1) * (q - 1))
c = pow(65, e, n)
print("sent:", c, " opened:", pow(c, d, n))
~~~
You give away open padlocks. Everybody can snap one shut, and only you have the key. So a stranger can send you something secret without ever having met you. In the example the public part is 3233 and 17. The message 65 becomes 2790, and with the secret number it is 65 again. It is safe because nobody can quickly split a very large number into its two factors. 3233 is 61 times 53, which a child finds, but with 600 digits all computers together fail. In real life this way is slow, so it is only used at the start to agree on a common key. Turned round it becomes a signature: only you can close it, everybody can check.
% A letter box: everybody can put in, only one can empty it.
! Building it yourself. The small numbers above are broken in a moment.
? What happens in the browser? || They agree on a common key this way, then use a quick ordinary lock.
@ Which key may be public? | The one for closing | The one for opening | Both | Neither || The open padlock.
@ You want to prove that a message is from you. What do you use? | Your private key to sign | Your friend's public key | A password in the text | Base64 || All others can check it with your public key.
=== zx-dnscache | The phone book of the internet | 3 | DNS, TTL
> You know the name, the computer needs the number. It asks somebody who asks somebody, and remembers for a while.
& flow: name > my provider > keeper of .com > keeper of the site > number
You type a name. Your computer asks its provider, who asks the keeper of .com, who names the keeper of the site, who knows the number. That takes perhaps 50 ms, so everybody remembers the answer for a while. How long is written in it, for example one day. If you move to a new server at noon, many people go to the old one until their day is over. So two days before the move set the time to five minutes, move, let the old one run on for a while, and set it back. "It is always DNS" is an old joke among technicians, because a missing name looks like a broken network. With «nslookup name» you see what your computer gets.
% Asking for the way: from the neighbour to the postman.
! Moving to a new server at noon and wondering why half the people still land on the old one.
? What do I do before moving? || Two days earlier set the remembering time to five minutes.
@ Why do some still see the old server? | They remembered the old number | The site is broken | They are slow | Bad luck || Until the time runs out.
@ You can reach the site by its number, but not by its name. Where is the fault? | In the name lookup | In the server | In the cable | In the page || The server answers, only the phone book does not.
=== zx-httpcodes | 200, 404, 500: what the numbers say | 3 | HTTP status codes
> 2 fine, 3 go there, 4 your mistake, 5 our mistake.
& grid: code ; says | 200 ; here you are | 301 ; moved | 401 ; who are you? | 403 ; you may not | 404 ; not here | 429 ; too quick | 503 ; not now
Each answer begins with a number. 200: here you are. 301: moved, go there. 400: I do not understand you. 401: who are you? 403: I know you, but you may not. 404: not here. 429: too often, slow down. 500: something broke at our end. 503: overloaded at the moment. The first digit says whose turn it is: 4 is yours, 5 is theirs. Trying again helps only with 429 and 5xx, with a pause that gets longer. When you build a service yourself, use them honestly. An answer 200 with "error" in the text fools every program. And do not tell strangers in the text of a 500 which line broke.
% Answers at a counter.
! Sending 200 with "error" in the text. No program notices.
? When is it worth trying again? || 429 and 5xx, with a pause. Never 400, 401, 404.
@ You get 403. What is wrong? | You may not see this | It does not exist | Server broken | Too many questions || They know you, but say no.
@ You call a service without a key. Which code fits? | 401 | 404 | 500 | 200 || It asks who you are.
=== zx-cachelru | Who has to leave the cache? | 3 | LRU, cache eviction
> The one that has not been asked for the longest. Simple, and mostly right.
& cells: A B C | C A B | *D* C A | B leaves, it was oldest
~~~
from functools import lru_cache

@lru_cache(maxsize=2)
def f(x):
    print("calculate", x)
    return x * x

f(1)
f(2)
f(1)
f(3)
f(2)
print(f.cache_info())
~~~
There is room for two. You ask for 1, 2, then 1 again, then 3. Now one must go. 2 was not asked for the longest time, so it leaves. When you ask for 2 again, it must be calculated anew. The counter says: one hit, four misses. In Python one line above a function is enough. Use it only if the same input always gives the same answer. A function that asks for the time or reads a file would show yesterday's result for ever. It can also fill the memory if «maxsize=None». And watch the number of hits. If you go round in a circle through three things with room for two, you never hit anything.
% The desk: what you have not touched for longest goes to the shelf.
! Remembering functions with a clock or chance inside. Then the old answer stays for ever.
? When is it wrong? || If you walk through more things in a circle than fit. Then it always throws out exactly the next one.
@ Room for 2. Asked: 1, 2, 1, 3. Who leaves? | 2 | 1 | 3 | Nobody || 1 was asked more recently.
@ Room for 2, asked in turn: a, b, c, a, b, c. How many hits? | 0 | 3 | 2 | 6 || Each one has just been thrown out when it is needed.
=== zx-endian | Which end first? Bytes in a row | 3 | endianness, binary formats, dtype
> 258 is 1 x 256 + 2. Some write 01 02, some 02 01. If you read a strange file and the numbers are huge, turn it round.
& cells: *01* 02 | 02 *01* | both are 258
~~~
import struct

b = struct.pack("<H", 258)
print(b, struct.unpack("<H", b)[0], struct.unpack(">H", b)[0])
~~~
The number 258 is 1 times 256 plus 2, so it needs two bytes, 01 and 02. Some devices write the large part first (big-endian), as we write numbers. Most computers today write the small part first (little-endian): 02 01. As long as reader and writer agree, nobody notices. If you read it the wrong way round, 258 becomes 513, and 1 becomes 256. The sign of it: numbers are huge or jump wildly, but the file has the right length. Then turn it round: «np.frombuffer(data, dtype=">i2")». The sign > means large part first. The manual of the device should say it. In networks large first is usual, on your laptop small first.
% Day first or month first?
! Reading instruments without their manual.
? Where do I meet it? || Files from measuring devices, network data, old pictures: np.dtype(">i2").
@ You read 513 where 258 was expected. What is it? | Turned bytes | Broken disk | Rounding | A virus || 2 x 256 + 1.
@ A device sends 1, 2, 3, and you read 256, 512, 768. What do you do? | Read with the other byte order | Divide by 100 | Buy a new device | Subtract 255 || The two bytes are swapped.
=== zx-intoverflow | When the counter jumps over | 3 | integer overflow, int8, int32
> 8 bits hold 0 to 255. 255 + 1 is 0. Python itself does not know this, numpy does.
& cells: 254 255 *0* 1 | like the kilometre counter in an old car
~~~
import numpy as np

print(
    np.array([250], dtype=np.uint8) + np.array([10], dtype=np.uint8),
    np.array([2_147_483_647], dtype=np.int32) + np.array([1], dtype=np.int32),
)
~~~
An old car counts to 99,999 km and then shows 00,000. A number with 8 bits counts to 255. 250 + 10 becomes 4. No error, no warning. In Python alone this never happens, because its whole numbers grow as needed. NumPy, databases and cards use fixed sizes, so there it can. The classic is a picture: + 50 on a bright dot makes it dark. So first change to a larger type, then add, then cut at 255: «np.clip(img.astype(int) + 50, 0, 255)». For ids and counters take 64 bits from the start. 32 bits end at 2,147,483,647, and "Gangnam Style" passed that in 2014. If a sum is suddenly negative, think of this first.
% 999,999 km, and then 000,000.
! Brightening pictures with + 50: white becomes black. First to larger numbers, then cut off.
? What happened in 2014? || "Gangnam Style" passed 2,147,483,647 views. The counter had to be rebuilt.
@ uint8: 200 + 100? | 44 | 300 | 255 | 0 || 300 - 256.
@ The sum of a column is suddenly negative, although all values are positive. What do you suspect? | The number has run over | A minus in the file | A wrong colour | The column is empty || Add up in 64 bits.
=== zx-floatcompare | Never ask "equal" with decimals | 3 | floating point comparison, tolerance
> 0.1 + 0.2 is 0.30000000000000004. Ask: is the difference tiny?
& vs: == ; False | isclose ; True
~~~
import math
from decimal import Decimal
print(.1 + .2 == .3, math.isclose(.1 + .2, .3), Decimal("0.1") + Decimal("0.2"))
t = 0
for _ in range(10): t += .1
print(t, math.fsum([.1] * 10))
~~~
0.1 does not fit into a finite number of halves, quarters and eighths, just as 1/3 does not fit into decimals. So the computer stores the nearest value, and 0.1 + 0.2 comes out as 0.30000000000000004. After adding 0.1 ten times you have 0.9999999999999999, and a loop that waits for exactly 1 never ends. Ask instead: «math.isclose(a, b)». Near zero give an absolute limit as well, «abs_tol=1e-9», because "relative to the size" means nothing there. Money is counted in whole cents or with Decimal. When adding many numbers of different size, «math.fsum» is more exact. Numbers such as 0.5 and 0.25 are exact, because they are halves of halves.
% Measuring twice with a ruler: never exactly the same.
! Counting money with decimals. Count cents, or use Decimal.
? How tiny? || Relative to the size: a billionth of the larger one is a good start.
@ How do you store 19.99 dollars safely? | As 1999 cents | As 19.99 float | As text only | Rounded to 20 || Whole numbers are exact.
@ Which number is stored exactly? | 0.75 | 0.1 | 0.3 | 0.7 || It is a half plus a quarter.
=== zx-seedrepro | Chance that repeats | 3 | seeds, reproducibility
> Chance in the computer is a long fixed row. The seed says where it begins.
& flow: seed 42 > 0.77 0.44 0.86 ... > the same each time
~~~
import numpy as np
print([np.random.default_rng(42).random(2).round(2).tolist() for _ in range(2)])
~~~
The computer has no dice. It calculates a very long row of numbers that looks like chance. The seed says where the row begins. With 42 it starts with 0.77 and 0.44 every time, so you and I get the same split of the data. That helps when you look for a mistake or show your work. It is no help to try seeds until the score is nice. 17 may give 0.91 and 18 only 0.86, and the truth lies in between. So run five seeds and report mean and spread. On graphics cards the last digits can still differ, because many additions happen in changing order. In NumPy take «default_rng(42)» and hand it to your functions.
% Page and line in a book full of dice throws.
! Choosing the seed with the best result. That is cheating yourself.
? Is everything the same then? || Not on graphics cards, or with other versions. Near, not equal.
@ What do you report honestly? | Mean and spread over five seeds | The best seed | Seed 42 | No seed || So one sees how much is luck.
@ Seed 17 gives 0.91, four others about 0.86. What do you write? | The mean and spread of all five | 0.91 | 0.86 without a word | Only seed 17 || Everything else would sell luck as skill.
=== zx-gitobj | What does Git really store? | 3 | git internals, snapshots, branches
> Each commit is a photo of all files, with a pointer to the photo before. A branch is only a name tag on one photo.
& flow: photo 1 < photo 2 < photo 3 | main sticks on 3
Each commit is a photo of the whole project, not a list of changes. That sounds huge, but a file that did not change is stored only once. Its name is the fingerprint of its content. The commit also knows who, when, why, and which photo came before. So a chain arises. A branch is only a name tag on one photo. When you commit, the tag moves on. That is why making a branch costs nothing. If you delete a branch by mistake, the photos are still there, and «git reflog» shows where you were. So whatever was committed is safe for weeks. What was never committed is lost, so commit small and often.
% Photo album with sticky notes.
! Being afraid of losing something. What was committed can be found again for weeks: git reflog.
? Why is it not huge? || Unchanged files are stored only once, by their fingerprint.
@ What is a branch? | A movable name on a commit | A copy of all files | A folder | A server || 41 bytes.
@ You deleted a branch by mistake. How do you get it back? | Find the commit with git reflog and make a branch there | Write it anew | Reinstall Git | Not at all || Only the name tag was taken off.
=== zx-mergeconf | Two changed the same line | 3 | merge conflict, resolution
> Git does not know who is right. It shows both, you write what is meant, and take the marks out.
& stack: <<<<<<< yours | price = 11 | ======= | price = 12 | >>>>>>> theirs
Both of you changed line 12. Git cannot know what is right, so it writes both into the file. From <<<<<<< to ======= stands yours, from there to >>>>>>> the other one. You decide: 11, 12 or something new, delete the three lines with the marks, save, add, commit. Do not simply take one side for the whole file, or the work of the other person is gone without anybody noticing. Ask if you do not understand the change. Afterwards run the tests: a file can be joined without any conflict and still be wrong, for example if one renamed a function and the other used the old name. Small changes and fetching every day keep conflicts small. «git merge --abort» takes you back.
% Two cooks salted the same soup.
! Taking "mine" everywhere without looking. The work of the other one is gone.
? How do I have fewer? || Small changes, fetch often, talk with each other.
@ What must be gone at the end? | The marks | Both lines | The branch | The file || Otherwise the code does not run.
@ Git joined everything without a conflict. Is the code surely right? | No, run the tests | Yes | Yes, if it is short | Only on Mondays || Git compares lines, not meaning.
=== zx-compile | From text to machine: who translates? | 3 | compiler, interpreter, JIT, bytecode
> C is translated beforehand. Python as it goes. A JIT watches and translates what runs often.
& vs: Beforehand ; slow to begin, quick to run | As it goes ; begins at once, runs slower
~~~
import dis
dis.dis(compile("a + 1", "", "eval"))
~~~
C is translated completely before it runs. That takes a moment, but then the machine code runs at full speed. Python translates your lines into small steps, which you can see with «dis»: fetch a, fetch 1, add, give back. Another program goes through these steps one by one, and for each it must first ask: what is a, a number, a text? That is why loops are slow. NumPy asks once and then runs a translated loop over a million numbers. A JIT watches while the program runs and translates what comes often. Numba does so for your functions, torch.compile for networks. The first call then takes longer, because it is being translated. So never measure the first one.
% A translated book, or an interpreter beside you.
! Writing "for" loops over a million numbers instead of handing them to numpy, which is translated.
? What do numba and torch.compile do? || They look at your function and translate it for exactly your data.
@ Why is numpy quick? | Its loops are translated machine code | It uses fewer numbers | It is new | It rounds || Python only says "go".
@ The first call takes 20 seconds, the second 0.1. What happened? | It was translated during the first one | The computer woke up | A mistake | The data changed || Measure from the second call on.
=== zx-garbage | Who throws the old objects away? | 4 | garbage collection, reference counting, memory leaks
> Python counts how many names point to a thing. At 0 it is thrown away. A leak is a list that you forgot and that still holds everything.
& flow: x = big > 1 name > y = x > 2 names > del both > 0 > gone
~~~
import sys

a = [0] * 1000
b = a
print(sys.getrefcount(a) - 1)
del b
print(sys.getrefcount(a) - 1)
~~~
a and b point to the same list, so its count is 2. After «del b» it is 1. When nobody points to it any more, it is thrown away at once. So memory leaks in Python are mostly things that you still hold without thinking of it: a list that collects every result, a cache without an end, a notebook cell that remembers the last tables. In training it is the classic: «losses.append(loss)» keeps the whole calculation behind each loss. «loss.item()» keeps only the number. If two things point at each other, the count never reaches 0. A second cleaner looks for such circles now and then. With «tracemalloc» you see which line has eaten the memory.
% Library books: only what nobody has borrowed may go.
! Saving each loss as a tensor in a list. The whole graph hangs on it. Take loss.item().
? The memory grows and grows. What do I do? || Look for lists and caches that only ever get more.
@ When is a thing thrown away? | When nobody points to it any more | After a minute | At del in any case | Never || The count is 0.
@ Memory grows with every training step. What do you look at first? | A list in which you collect losses or outputs | The number of layers | The screen | The learning rate || Store numbers, not tensors with their history.
=== zx-iobound | Where does the program wait? | 3 | bottleneck, CPU, IO, memory
> Processor full: calculate less or share out. Disk or network: fewer trips. Memory full: smaller portions.
& tree: slow? > processor 100 percent: calculating ; slow? > processor 5 percent: waiting ; slow? > memory full: swapping
A program is slow. Before you change anything, look: is the processor busy? If it is at 100 percent, it calculates, and a better method or more cores help. If it is at 4 percent, it waits for the network, a disk or a database. Then a quicker processor changes nothing. Make fewer trips: fetch 1,000 things in one question, or ask for several at the same time. If the memory is full, the computer moves things to the disk, and everything becomes a hundred times slower. Then work in portions. In Python: threads or asyncio for waiting, processes for calculating. Put a watch around each step. Nine times out of ten the time sits in another place than you thought.
% A jam: too many cars, a red light, or a full car park?
! Buying a faster processor for a program that waits for the internet.
? With what do I look? || Task manager, top, and a watch around each step.
@ Processor at 4 percent, still slow. What is it? | It is waiting for something | Too little memory for sure | Too much maths | Old Python || Not calculating.
@ One core is at 100 percent, the other seven sleep. What can help? | Several processes | A faster network | More memory | Threads in standard Python || It calculates, and only on one core.
=== zx-latencynums | Numbers one should feel | 3 | latency numbers
> Memory: 100 nanoseconds. Fast disk: 100 microseconds. Same city: half a millisecond. Other continent: 150.
& bars: memory 1 | fast disk 1000 | same building 5000 | other continent 1500000
~~~
print(
    "1,000 questions one by one across the ocean:",
    1000 * 0.15,
    "s;  as one packet:",
    0.15,
    "s",
)
~~~
If reading from memory took one second, a fast disk would need a quarter of an hour, a question in the same building over an hour, and one to another continent 17 days. So one thinks differently about a loop with a question inside. 1,000 questions of 150 ms are 150 seconds, although the computer does nothing at all. As one packet it is 0.15 seconds. This is the most common reason for slow pages: first a list of 100 orders, then for each order one more question (called N + 1). Ask for all at once with a join. Keep what is needed often close by. And put computers that talk a lot into the same building. No program can beat the speed of light.
% Desk, cellar, next town, moon.
! A question in a loop: 1,000 times across the ocean.
? How do I remember them? || If memory is one second, the disk is a quarter of an hour, the ocean 17 days.
@ What is slowest? | Asking another continent | Reading memory | Fast disk | Adding || Light needs time, too.
@ A page makes 200 small queries of 3 ms one after the other. How long does it wait? | 0.6 seconds | 3 ms | 6 seconds | 0.2 seconds || And one join would do it in a few milliseconds.
=== zx-abstractionleak | The layer beneath peeps through | 3 | abstraction, leaky abstractions
> Each tool hides something so that you can think. When something is slow or odd, look one floor down.
& stack: pandas | numpy | memory | processor
Every tool promises: "You need not know what is below me." This works until something is slow or strange. Why is a loop over the rows of a table so slow? Because the columns lie one after another in memory, and going row by row jumps around. Why is 0.1 + 0.2 not 0.3? Because of the numbers below. Why is a query slow? Look at the plan of the database. You need not know everything down to the atom. One floor below the one you work on is enough: for pandas that is NumPy and memory, for a language model it is tokens and the window. Learn the floor below when something annoys you. Then it sticks, too.
% Driving without knowing the motor. Until it smokes.
! Learning everything down to the atom before you begin.
? How deep must I know it? || One floor below the one on which you work every day.
@ "for row in table" is slow. Which floor explains it? | How the columns lie in memory | The screen | The monitor cable | The colour || Row by row jumps through it.
@ You use a language model every day. Which floor below helps most? | Tokens and context window | The factory of the card | The history of the firm | Assembly language || They explain length limits, costs and odd counting mistakes.
=== zx-cleannames | Names are the best comments | 3 | naming, readable code
> days_until_due instead of d. is_paid for yes or no. Verbs for functions. Then the code can be read aloud.
& vs: if d < 0 and not f | if days_until_due < 0 and not is_paid
~~~
invoices = [("A", -3, False), ("B", 5, False), ("C", -9, True)]
overdue = [
    name
    for name, days_until_due, is_paid in invoices
    if days_until_due < 0 and not is_paid
]
print(overdue)
~~~
"if d < 0 and not f": what is d, what is f? In a month you do not know it either. "if days_until_due < 0 and not is_paid" reads like a sentence. Rules that are enough for most cases: values get nouns with the unit, weight_kg. Yes or no begins with is or has. Functions get verbs, send_reminder. Lists stand in the plural, invoices, and one of them is invoice. Short names are fine in a loop of two lines. If you cannot find a good name, the thing often does two jobs and should be split. Renaming is easy today: your editor changes it everywhere. Avoid data2, tmp_new and final_final, and names that lie, such as a list called "count".
% Labels in the spice rack.
! data2, tmp_new, final_final.
? May short names stay? || i in a loop of two lines: yes. The smaller the area, the shorter the name.
@ Which is the best name for a function? | send_reminder | do_it | func2 | reminder_data_handler_manager || A verb and what.
@ You cannot find a good name for a function. What could that mean? | It does too many things | It is too short | Names do not matter | English is hard || Split it, and both parts find a name.
=== zx-interfaces | Small doors between large rooms | 3 | coupling, cohesion, interfaces
> Each part does one thing and has few clear inputs. Then one can exchange it without touching the rest.
& vs: Tangled ; each knows each | Clean ; three parts, two doors
~~~
class Memory:
    def __init__(self):
        self.d = {}

    def put(self, k, v):
        self.d[k] = v

    def get(self, k):
        return self.d.get(k)

def visit(store, who):
    store.put(who, (store.get(who) or 0) + 1)
    return store.get(who)

s = Memory()
visit(s, "Ana")
print(visit(s, "Ana"))
~~~
The function visit() knows only two doors: get and put. Whether a dictionary, a file or a database stands behind them, it does not care. If you swap the store, visit() stays as it is. That also makes testing easy: give it a small store in memory instead of the real database. The opposite is a tangle, where each part knows the inside of every other, and one change breaks five things. A good door is small and has a clear name. If a function needs eleven inputs, two things have been mixed in it. Do not build doors for futures that never come. When the second kind of store really arrives, it is early enough.
% A socket: lamp, radio, charger, all fit.
! Building doors for ten futures that never come.
? How do I see that it is good? || You can test one part with a small stand-in for the others.
@ visit() shall now store in a database. What changes? | Only the thing with put and get | Everything | visit() | Nothing can || The door stays the same.
@ How do you test a mail function without sending mails? | Hand it a stand-in that only notes what would be sent | Send to yourself 100 times | Not at all | Switch off the internet || The door send() is the same.
=== zx-searchtrick | Asking the machine for help the clever way | 3 | debugging search, documentation
> Error text without your own names, the version, the tool. First the official page, then answers with a date.
& flow: error > take out own names > + tool + version > official page > try it small
"KeyError: 'price_2026' in my_shop.py" finds nothing, because only you have such names. "pandas KeyError column after merge" finds a hundred people. So take out your own names and add the tool and the version. Read the official page first, then answers with a date, because a solution from 2016 may no longer work. Read the comments below too: often the best one stands there. If nobody has your problem, it is probably your own line. Then make the example smaller: 20 lines, 10, 5. Mostly you find it on the way. If not, you now have five lines that you can show to somebody. Never run a command you do not understand, above all none with sudo or rm.
% Asking the way with the name of the street, not "where do I go?".
! Copying code you cannot explain.
? And if nobody has had it? || Then the mistake is probably in your lines. Make the example smaller until it disappears.
@ What do you leave out when searching? | Your own file and variable names | The error text | The tool | The version || Nobody else has them.
@ The best answer is from 2015. What do you check? | Whether it still holds for your version | The author's photo | The number of letters | Nothing || Functions are renamed or removed over the years.
=== zx-trie | How your phone finishes words: trie | 3 | trie, prefix, autocomplete
> A tree of letters. Words with the same beginning share the way. Type "ca" and all below it are suggestions.
& tree: c > ca ; ca > cat ; ca > car ; car > cart
~~~
T = {}
for w in ("cat", "car", "cart", "dog"):
    n = T
    for ch in w:
        n = n.setdefault(ch, {})
    n["."] = w

def below(n):
    return ([n["."]] if "." in n else []) + [
        w for k, v in n.items() if k != "." for w in below(v)
    ]

print(below(T["c"]["a"]))
~~~
"cat", "car" and "cart" share the way c, a. From there one branch leads to t and one to r, and from r another t. If you type "ca", the phone walks two steps and looks only at what hangs below. No matter if there are a hundred or a million words, the walk is as long as what you typed. A sign at a knot says "a word ends here", so that car is found although cart goes on. For good suggestions each word also has a number: how often it is chosen. In practice sorted lists with a search by halving are often good enough: all words with "ca" lie next to each other.
% Streets: first the town, then the street, then the house.
! Storing each letter as its own object needs much memory. Real ones press them together.
? In what order are suggestions shown? || By how often they are chosen. So store a number at each word.
@ After "ca" what does one look through? | Only the part below "ca" | All words | Only "cat" | The dictionary from A || The rest is out of the race.
@ Why is there a sign "a word ends here" at the r of "car"? | cart goes on, but car is a word too | For the colour | To save memory | Because r is last || Without it one would only find cart.
=== zx-dijkstra | The quickest way on a map: Dijkstra | 3 | Dijkstra, weighted graph
> Always go on from the nearest place not yet finished. Whoever is taken out once has his final time.
& flow: A 0 > C 2 > B 3 > D 6
~~~
import heapq
G = {"A": {"B": 5, "C": 2}, "C": {"B": 1, "D": 7}, "B": {"D": 3}, "D": {}}
best, h = {}, [(0, "A")]
while h:
    d, v = heapq.heappop(h)
    if v in best: continue
    best[v] = d
    for w, x in G[v].items(): heapq.heappush(h, (d + x, w))
print(best)
~~~
Start at A with 0. Its roads: B costs 5, C costs 2. The nearest is C, so 2 is final, because every other way would have to be longer already. From C to B costs 1, together 3, better than 5. Now B is nearest, final with 3. From B to D costs 3, together 6, better than 2 + 7 over C. So A to D is 6. The heap always gives you the nearest open place. This only works if no road has a negative length, since then a later way could be shorter after all. Map apps add a guess of the remaining distance, so that they do not search towards the wrong side (A*).
% Water that spreads through pipes of different length.
! Negative lengths. Then it is wrong.
? How does a map app do a whole continent? || It calculates main roads beforehand and aims in the direction of the goal (A*).
@ A to B is 5 directly, over C 2 + 1. What does it store? | 3 | 5 | 8 | 2 || The detour is quicker.
@ Why is C final as soon as it is the nearest? | Every other way there starts out longer | It has few neighbours | C is a letter | By agreement || Roads never have negative length.
=== zx-editdist | How many typing steps apart? | 3 | edit distance, dynamic programming
> Change, add, take away one letter. Fill a small table: each cell from its three neighbours.
& grid: ; c ; a ; r | c ; 0 ; 1 ; 2 | a ; 1 ; 0 ; 1 | t ; 2 ; 1 ; 1
~~~
def d(a, b):
    r = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, r[0] = r[0], i
        for j, y in enumerate(b, 1):
            p, r[j] = r[j], min(r[j] + 1, r[j - 1] + 1, p + (x != y))
    return r[-1]

print(d("cat", "cart"), d("kitten", "sitting"))
~~~
From "cat" to "cart" you add one letter: 1. From "kitten" to "sitting": k becomes s, e becomes i, a g is added: 3. The program fills a small table. Each cell asks its three neighbours: is it cheapest to change, to add or to take away? So it never has to try all ways. For two words of 10 letters these are 100 cells. "form" and "from" need 2, although it is only one slip of the finger. A version that also knows swaps (Damerau) gives 1. For names in large lists narrow down first, then compare. And judge by length: 2 mistakes in "Li" mean another person, in "Christopher" a typing slip.
% Turning one word into the other with the fewest strokes of the pen.
! Comparing a million names with each other. First narrow down, for example by the first letter.
? Where is it used? || Typos, genes, comparing two versions of a file.
@ "form" and "from": how many steps? | 2 | 1 | 0 | 4 || Two letters changed.
@ The distance between "Li" and "Wu" is 2, as between "Christopher" and "Cristofer". Are both slips? | No, compare it with the length | Yes | Both are the same person | It cannot be said at all || 2 of 2 letters is everything.
=== zx-sampling | Ten out of a stream without an end | 3 | reservoir sampling
> You do not know how many will come. Keep ten. The n-th gets a place with chance 10 / n and throws out one by lot.
& flow: first ten: keep > number 11: chance 10 in 11 > number 1000: chance 1 in 100
~~~
import random

random.seed(2)

def ten(stream, k=10):
    r = []
    for i, x in enumerate(stream):
        if i < k:
            r.append(x)
        elif (j := random.randrange(i + 1)) < k:
            r[j] = x
    return r

m = [sum(ten(range(1000))) / 10 for _ in range(300)]
print("mean of draws:", round(sum(m) / 300), "(499.5 would be fair)")
~~~
Visitors go by, and nobody knows how many will come. You want ten of them, each with the same chance. Keep the first ten. Number 11 gets a place with a chance of 10 in 11 and throws out one by lot. Number 1,000 has only 1 in 100. In the end each of a thousand has had exactly the same chance. Why does the early one not have an advantage? She is in at once, but can be thrown out for a long time. You need memory for ten people only and one pass through the data. In the test the mean of the draws was 502, and 499.5 would be perfect. The method is called reservoir sampling.
% Musical chairs, but fair.
! Taking the first ten. They are from the morning.
? Why is it fair? || Each one has the same chance to be there at the end, whether first or last.
@ Element 50, ten places. Its chance to get in? | 20 percent | 10 | 50 | 2 || 10 / 50.
@ Three people pass, you keep one. What must the third one's chance be to take over? | 1/3 | 1/2 | 1 | 0 || Then each of the three ends up with 1/3.
=== zx-consistent | Sharing out without moving everything | 3 | consistent hashing, sharding
> Put servers on a ring by hash. Each key belongs to the next server clockwise. A new one takes over only a small part.
& cycle: server A > server B > server C
~~~
import hashlib
from bisect import bisect

H = lambda s: int(hashlib.md5(s.encode()).hexdigest(), 16)

def home(keys, servers):
    ring = sorted((H(f"{s}{i}"), s) for s in servers for i in range(100))
    hs = [h for h, _ in ring]
    return [ring[bisect(hs, H(k)) % len(ring)][1] for k in keys]

K = [f"k{i}" for i in range(5000)]
a, b = home(K, "ABC"), home(K, "ABCD")
print(
    "ring:",
    f"{sum(x != y for x, y in zip(a, b)) / 5000:.0%} move;  modulo:",
    f"{sum(H(k) % 3 != H(k) % 4 for k in K) / 5000:.0%}",
)
~~~
Three servers share 5,000 things: the number of the thing divided by 3, and the rest says where. If a fourth comes, you divide by 4, and 75 percent of all things must move. That night everything stands still. The better way: put servers on a ring, like hours on a clock. Each thing also gets a place on the ring and belongs to the next server clockwise. A new server takes over only the stretch in front of it, here 24 percent. If one breaks, only its things move to the next. Each server gets about 100 places on the ring, so that the stretches are about equally long and its neighbour does not have to carry everything alone.
% A round table: a new guest takes something only from his neighbour.
! key % number of servers: a fourth server, and three quarters of all things move.
? Why 100 points per server? || So that the shares become about equal.
@ From 3 to 4 servers, with the ring. How much moves? | About a quarter | Three quarters | Everything | Nothing || Only what the new one gets.
@ From 9 to 10 servers on a ring. How much moves? | About 10 percent | 90 percent | Everything | Nothing || Only the share of the new one.
=== zx-statemachine | Only allowed steps: state machine | 3 | finite state machine, transitions
> An order is new, paid, sent, or cancelled. Write down which steps are allowed. Everything else is an error.
& flow: new > paid > sent > arrived ; new > cancelled ; paid > cancelled
~~~
GO = {"new": {"paid", "cancelled"}, "paid": {"sent", "cancelled"}, "sent": {"arrived"}}
def step(now, to):
    if to not in GO.get(now, ()): raise ValueError(f"{now} -> {to} is not allowed")
    return to
print(step("new", "paid"))
try: step("sent", "cancelled")
except ValueError as e: print(e)
~~~
An order can be new, paid, sent, arrived or cancelled. You write down who may become what: new to paid or cancelled, paid to sent or cancelled, sent only to arrived. Everything else is an error, and "sent to cancelled" is refused with a clear message. If you use yes-or-no columns instead, is_paid, is_sent, is_cancelled, there are eight combinations, and most of them are nonsense, such as sent but not paid. With one column "state" they cannot even be written down. Draw it as circles with arrows and show it to the people who work with it. They will say at once: "But sometimes a parcel comes back." Then you add an arrow, before the first customer finds the gap.
% A board game with drawn paths.
! Seven yes-or-no columns: is_paid, is_sent ... Then something is sent and not paid.
? What do I gain? || Impossible states cannot be written down at all.
@ is_sent = yes, is_paid = no. How would one prevent that? | One column "state" with allowed steps | One more column | A comment | Trust || Then there is only one state.
@ Parcels sometimes come back. What do you change? | Add a state "returned" and an arrow to it | A new yes-or-no column | Nothing | Delete the order || The plan shows exactly where it belongs.
=== zx-unixpipe | Small tools in a row | 3 | Unix pipes, text processing
> Each tool does one thing well. The bar passes the result on.
& flow: log > only errors > only the page > sort > count > the top five
~~~sh
grep " 500 " access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head -5
~~~
~~~
from collections import Counter

log = ["/a 500", "/b 200", "/a 500", "/c 500"]
print(Counter(l.split()[0] for l in log if l.endswith(" 500")).most_common(5))
~~~
A log has 20 GB. Which pages break most often? Five small tools in a row: grep keeps the lines with 500, awk takes the seventh word, the page, sort puts equal ones together, uniq -c counts neighbours, sort -rn puts the largest first, head shows five. Nothing is loaded into memory, the lines flow through. It takes a minute, and you have written no program. Build it step by step: after each | look at the first lines with head. uniq only sees neighbours, so it needs a sort before it. Quotes protect signs such as $ from the shell. For joining tables or for means take DuckDB or Python instead, because then the row of tools gets hard to read.
% A kitchen line: wash, peel, cut, fry.
! uniq without sort: it only sees neighbours.
? Why is it still good? || 20 GB in a minute, without loading anything into memory.
@ What does uniq -c need before it? | sort | grep | head | awk || Equal ones must be neighbours.
@ How do you count how many different pages there are? | sort -u, then wc -l | head alone | grep twice | rm || sort -u leaves each one once, wc -l counts lines.
=== zx-loadtest | How much can it take? | 3 | load testing, percentiles, saturation
> Raise the load slowly. At some point the time jumps up: that is the limit. Plan for 60 percent of it.
& plot: questions a second; ms | time: 50,40 100,42 150,48 200,70 230,240 250,900
~~~
lat = [40] * 94 + [400] * 5 + [3000]
lat.sort()
print(
    "mean",
    sum(lat) / 100,
    " p50",
    lat[49],
    " p95",
    lat[94],
    " p99",
    lat[98],
    " worst",
    lat[-1],
)
~~~
How many visitors can your service take? Raise the load step by step: at 50 questions a second it needs 40 ms, at 150 still 48, at 200 already 70, at 230 suddenly 240, at 250 almost a second. The bend is at 200 to 230. Plan for 60 percent of it, about 140, so that there is air for a peak. Look at the slow ones: with 94 quick answers, 5 of 400 ms and one of 3 seconds, the mean is 88 ms, and nobody ever sees that. p95 and p99 tell what people feel. Test with different questions, or you only test the cache. And start slowly in the test: a system that has just woken up is always slow.
% Loading a bridge with one lorry after the other.
! Testing with one question again and again. It is in the cache.
? Why not the mean? || Nobody feels it. The slowest 5 of 100 write the complaints.
@ Limit at 230 a second. With how many do you plan? | About 140 | 230 | 500 | 10 || 60 percent of it.
@ The mean is 88 ms and p99 is 400 ms. Which one do you promise to customers? | p99, or p95 | The mean | The best | None || The mean hides the slow ones.
=== zx-designq | Building a system on a sheet of paper | 3 | system design, back of the envelope
> What must it do, how many, how large, how quick? Then boxes and arrows, then the weakest point.
& flow: who asks? > 10 million a day > door > app x 4 > cache > database
~~~
day = 10_000_000
print(
    "mean per s",
    round(day / 86400),
    " peak x 3",
    round(day / 86400 * 3),
    " a year at 1 KB:",
    round(day * 365 * 1e3 / 1e12, 1),
    "TB",
)
~~~
Somebody says: "Design a service that shortens web addresses." First ask: how many a day, how long are they kept, how quick must it be? Say 10 million visits a day: 116 a second, 350 at the peak. At 1 KB each that is 3.6 TB a year. Now you know that one database is enough and that a cache helps, because some addresses are visited very often. Then draw boxes: door, app, cache, database. Then one goes deeper at the weakest point: how do two people never get the same short address? At the end: "If ten times as many come, the database breaks first, so I would add copies for reading." Names of tools come last.
% Planning a kitchen: how many guests, before you buy a stove.
! Beginning with the names of tools.
? What do I say at the end? || What breaks first when ten times as many come, and what I would then do.
@ First question? | How many, how large, how quick? | Which database? | Which cloud? | Which colour? || The numbers choose the parts.
@ What do you do after drawing the boxes? | Look for the weakest point | Name ten tools | Stop | Begin anew || That is where the interesting talk begins.
`);
