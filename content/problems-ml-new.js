/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== u-baseline | ml | 1 | metrics-class | The lazy model
Write «lazy(train, test)» for two lists of labels: a model that always says the most common label of the training. Return its share of right answers on the test, rounded to 2 places. In a draw take the smaller label.
--- hints
Which label comes most often in train?
How often does exactly this one appear in test?
Every real model has to beat this number.
--- sol
def lazy(train, test):
    best = max(sorted(set(train)), key=train.count)
    return round(test.count(best) / len(test), 2)
--- tests
lazy([0, 0, 0, 1], [0, 1, 0, 0]) == .75 ## right without thinking
lazy([1, 0], [1, 1]) == 0.0 ## a draw, the smaller one
lazy([2], [2, 2]) == 1.0 ## only one kind

=== u-confusion | ml | 1 | metrics-class | Four little boxes
Write «boxes(truth, said)» for lists of 0 and 1. Return a dict with "hit" (really 1, said 1), "miss" (1, 0), "false" (0, 1) and "calm" (0, 0).
--- hints
Look at truth and answer together: zip.
Four kinds of pairs.
Count each kind.
--- sol
def boxes(truth, said):
    pairs = list(zip(truth, said))
    return {"hit": pairs.count((1, 1)), "miss": pairs.count((1, 0)), "false": pairs.count((0, 1)), "calm": pairs.count((0, 0))}
--- tests
boxes([1, 1, 0, 0, 1], [1, 0, 1, 0, 1]) == {"hit": 2, "miss": 1, "false": 1, "calm": 1} ## one of each mistake
boxes([], []) == {"hit": 0, "miss": 0, "false": 0, "calm": 0} ## nothing to count

=== u-threshold | ml | 1 | threshold | Move the bar
Write «caught(p, y, bar)»: the model says yes if p >= bar. Return the share of real cases (y = 1) that are caught, rounded to 2 places. Without real cases return 0.
--- hints
Look only at the real cases.
How many of them reach the bar?
Divide by the number of real cases.
--- sol
def caught(p, y, bar):
    real = [a for a, b in zip(p, y) if b == 1]
    return round(sum(a >= bar for a in real) / len(real), 2) if real else 0
--- tests
caught([.9, .4, .6, .2], [1, 1, 0, 0], .5) == .5 ## one of two
caught([.9, .4, .6, .2], [1, 1, 0, 0], .3) == 1.0 ## a lower bar catches both
caught([.9], [0], .5) == 0 ## no real case

=== u-distance | ml | 1 | similarity | Who is most like me?
Write «twin(me, others)»: «others» maps names to lists of numbers. Return the name with the smallest distance to «me». In a draw the first one in the alphabet.
--- hints
Difference, square, add up.
The root is not needed to compare.
min with a key finds the smallest.
--- sol
def twin(me, others):
    def far(o):
        return sum((a - b) ** 2 for a, b in zip(me, o))
    return min(sorted(others), key=lambda n: far(others[n]))
--- tests
twin([5, 1], {"Ana": [4, 1], "Leo": [1, 5]}) == "Ana" ## one step away
twin([0], {"b": [1], "a": [-1]}) == "a" ## a draw

=== u-epoch | ml | 1 | batch-words | How many steps?
Write «steps(rows, batch, epochs)»: how many times does the network change its weights? The last batch of a round may be smaller.
--- hints
How many batches are in one round?
Round up, because a small rest is a batch too.
Times the number of rounds.
--- sol
def steps(rows, batch, epochs):
    per_round = -(-rows // batch)
    return per_round * epochs
--- tests
steps(1000, 32, 10) == 320 ## 32 batches in each round
steps(64, 64, 1) == 1 ## all at once
steps(10, 3, 2) == 8 ## 4 batches, twice

=== u-relu | ml | 1 | neuron | One neuron
Write «neuron(x, w, b)»: multiply each input by its weight, add everything and b, and return the result, but never less than 0.
--- hints
zip brings each input together with its weight.
Add b at the end.
max(0, ...) cuts off what is below zero.
--- sol
def neuron(x, w, b):
    z = sum(a * c for a, c in zip(x, w)) + b
    return max(0, z)
--- tests
neuron([1, 2], [3, 1], -2) == 3 ## 3 + 2 - 2
neuron([1, 2], [-3, 1], 0) == 0 ## below zero, so it is silent
neuron([], [], 5) == 5 ## only b

=== u-lossstop | ml | 2 | m-early | Stop in time
«loss» holds the loss on new data after each round. Write «stop_at(loss, patience)»: stop when it has not become better for «patience» rounds. Return the number of the best round (from 0) that you have seen by then.
--- hints
Remember the best value and its round.
How long ago was that?
Stop as soon as it was patience rounds ago.
--- sol
def stop_at(loss, patience):
    best = 0
    for i, x in enumerate(loss):
        if x < loss[best]:
            best = i
        elif i - best >= patience:
            break
    return best
--- tests
stop_at([5, 3, 2, 4, 6, 1], 2) == 2 ## stops before the 1
stop_at([5, 4, 3], 2) == 2 ## better every time
stop_at([1, 2, 3], 5) == 0 ## only gets worse

=== u-bagvote | ml | 1 | forests | Many heads
«votes» is a list of lists: one for each model with its answers. Write «together(votes)»: the majority for each case. In a draw the smaller label.
--- hints
zip(*votes) gives the answers of all models for one case.
Which one comes most often?
Sort first, so that a draw goes to the smaller one.
--- sol
def together(votes):
    out = []
    for case in zip(*votes):
        out.append(max(sorted(set(case)), key=case.count))
    return out
--- tests
together([[1, 0, 1], [1, 1, 0], [0, 1, 1]]) == [1, 1, 1] ## each model errs once, together none
together([[0], [1]]) == [0] ## a draw

=== u-scale | ml | 1 | scaling | Money drowns age
Write «same_scale(table)» for a NumPy table: bring each column to average 0 and spread 1. Columns that never change become 0.
--- hints
axis=0 goes down the columns.
Average away, divided by the spread.
Where the spread is 0, divide by 1.
--- sol
import numpy as np
def same_scale(table):
    t = np.asarray(table, float)
    s = t.std(axis=0)
    s[s == 0] = 1
    return (t - t.mean(axis=0)) / s
--- tests
np.allclose(same_scale([[20, 1000], [40, 3000]]), [[-1, -1], [1, 1]]) ## age and money are equal now
np.allclose(same_scale([[5], [5]]), 0) ## never changes

=== u-loghouse | ml | 2 | metrics-reg | Ten thousand too much
A mistake of 10,000 is large for a cheap house and small for a castle. Write «mape(y, p)»: the average mistake in percent of the true price, rounded to 1 place.
--- hints
The distance without sign.
Divided by the true value.
Average, times 100.
--- sol
def mape(y, p):
    parts = [abs(a - b) / abs(a) for a, b in zip(y, p)]
    return round(100 * sum(parts) / len(parts), 1)
--- tests
mape([100, 1000], [110, 990]) == 5.5 ## 10 percent and 1 percent
mape([50], [50]) == 0.0 ## exactly right
mape([200], [100]) == 50.0 ## half of it

=== u-onehot2 | ml | 1 | encoding | A colour is not a number
Write «columns(values)»: turn a list of words into a dict with one list of 0 and 1 for each word, sorted by word.
--- hints
Which different words are there?
One list for each word.
1 where it fits, 0 where not.
--- sol
def columns(values):
    return {w: [int(v == w) for v in values] for w in sorted(set(values))}
--- tests
columns(["red", "blue", "red"]) == {"blue": [0, 1, 0], "red": [1, 0, 1]} ## two colours
columns([]) == {} ## nothing

=== u-cosine | ml | 1 | similarity | The same taste
Write «cosine(a, b)», rounded to 3 places. If one of the lists has only zeros, return 0.
--- hints
Multiply in pairs and add up.
The length is the root of the sum of squares.
Divide by both lengths.
--- sol
def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    la = sum(x * x for x in a) ** 0.5
    lb = sum(y * y for y in b) ** 0.5
    return round(dot / (la * lb), 3) if la and lb else 0
--- tests
cosine([1, 2], [2, 4]) == 1.0 ## same direction, only longer
cosine([1, 0], [0, 1]) == 0.0 ## nothing in common
cosine([1, 0], [-1, 0]) == -1.0 ## the opposite

=== u-chunkcost | ml | 2 | rag | What fits into the context?
«pieces» is a list of (score, tokens). Write «pack(pieces, limit)»: go from the highest score to the lowest and take each piece that still fits. Return the places of the pieces in the order of the original list.
--- hints
Sort the places by score, large first.
Take a piece if it still fits into the rest.
Sort the chosen places at the end.
--- sol
def pack(pieces, limit):
    chosen = []
    for i in sorted(range(len(pieces)), key=lambda i: -pieces[i][0]):
        if pieces[i][1] <= limit:
            chosen.append(i)
            limit -= pieces[i][1]
    return sorted(chosen)
--- tests
pack([(.9, 500), (.8, 700), (.7, 300)], 900) == [0, 2] ## the second one is too long
pack([(.1, 50), (.9, 50)], 50) == [1] ## only the best one
pack([], 100) == [] ## nothing found

=== u-temperature | ml | 2 | decoding | Bold or careful
Write «heat(scores, t)»: softmax with temperature t, rounded to 2 places, as a list.
--- hints
Divide the scores by t first.
Take the largest away, so that nothing explodes.
e to the power of, then divide by the sum.
--- sol
import numpy as np
def heat(scores, t):
    z = np.asarray(scores, float) / t
    e = np.exp(z - z.max())
    return (e / e.sum()).round(2).tolist()
--- tests
heat([2, 1], 1) == [.73, .27] ## normal
heat([2, 1], .1) == [1.0, 0.0] ## cold: always the favourite
heat([2, 1], 100) == [.5, .5] ## hot: all the same

=== u-knnreg | ml | 2 | knn-nb-svm | What is my flat worth?
«flats» is a list of (size, price). Write «value(flats, size, k)»: the average price of the k flats with the most similar size, rounded to whole numbers. In a draw the earlier one in the list.
--- hints
Sort by the distance in size.
sorted keeps the old order in a draw.
Average of the first k prices.
--- sol
def value(flats, size, k):
    near = sorted(flats, key=lambda f: abs(f[0] - size))[:k]
    return round(sum(p for _, p in near) / k)
--- tests
value([(50, 200), (60, 240), (100, 500)], 56, 2) == 220 ## the two small ones
value([(50, 200), (60, 240), (100, 500)], 99, 1) == 500 ## the large one

=== u-splittime | ml | 1 | timeseries | Do not look into tomorrow
«rows» is a list of (day, value) in any order. Write «past_future(rows, day)»: two lists sorted by day: everything before that day, and everything from it on.
--- hints
Sort first.
Smaller than the day: the past.
All others: the future.
--- sol
def past_future(rows, day):
    s = sorted(rows)
    return [r for r in s if r[0] < day], [r for r in s if r[0] >= day]
--- tests
past_future([(3, "c"), (1, "a"), (2, "b")], 3) == ([(1, "a"), (2, "b")], [(3, "c")]) ## learn with two days
past_future([(5, "x")], 1) == ([], [(5, "x")]) ## no past

=== u-loo | ml | 2 | cv-tuning | Everybody is the test once
Write «leave_one(x)»: for each number guess it as the average of all others, and return the average distance between guess and truth, rounded to 2 places.
--- hints
The sum of the others is the sum of all minus this one.
Divide by one less.
Average of the distances.
--- sol
def leave_one(x):
    s, n = sum(x), len(x)
    return round(sum(abs(v - (s - v) / (n - 1)) for v in x) / n, 2)
--- tests
leave_one([1, 2, 3]) == 1.0 ## 1.5, 0 and 1.5
leave_one([4, 4, 4]) == 0.0 ## no surprises
leave_one([0, 10]) == 10.0 ## each guesses the other one

=== u-treewalk | ml | 1 | trees | Walk down the tree
A decision tree is either an answer (text) or a tuple (column, border, left, right). Write «walk(tree, row)»: go left if row[column] < border, otherwise right, until you reach an answer.
--- hints
Is it a text? Then you are done.
Otherwise open the tuple.
Go on with the right side of the two.
--- sol
def walk(tree, row):
    while not isinstance(tree, str):
        column, border, left, right = tree
        tree = left if row[column] < border else right
    return tree
--- tests
walk(("age", 18, "child", ("eur", 100, "wait", "buy")), {"age": 30, "eur": 500}) == "buy" ## two questions
walk(("age", 18, "child", "adult"), {"age": 5}) == "child" ## one question
walk("yes", {}) == "yes" ## no question at all

=== u-momentum | ml | 2 | optimisers | The ball rolls on
Write «roll(slopes, lr, keep)»: start at w = 0 and speed 0. For each slope: speed = keep * speed - lr * slope, then w = w + speed. Return w rounded to 3 places.
--- hints
Two numbers: the place and the speed.
First the new speed, then the new place.
keep says how much of the old speed stays.
--- sol
def roll(slopes, lr, keep):
    w = speed = 0.0
    for g in slopes:
        speed = keep * speed - lr * g
        w += speed
    return round(w, 3)
--- tests
roll([1, 1, 1], .1, 0) == -.3 ## without memory: three equal steps
roll([1, 1, 1], .1, .9) == -.561 ## it gets faster
roll([], .1, .9) == 0 ## it does not move

=== u-attnmix | ml | 2 | attention | Who listens to whom?
Write «mix(weights, values)»: each row of weights adds up to 1. Return for each row the weighted sum of the values, rounded to 2 places.
--- hints
One result for each row of weights.
Weight times value, added up.
zip brings both together.
--- sol
def mix(weights, values):
    return [round(sum(w * v for w, v in zip(row, values)), 2) for row in weights]
--- tests
mix([[1, 0], [.5, .5]], [10, 20]) == [10, 15] ## one hears only the first, one hears both
mix([[.25, .75]], [0, 100]) == [75] ## mostly the second

=== u-tokens2 | ml | 1 | token-cost | How long is my text?
A rough rule: 4 letters are one token, and each word is at least one token. Write «guess_tokens(text)»: for each word its length divided by 4, rounded up, added up.
--- hints
Cut the text into words.
Round up: -(-n // 4).
Add up.
--- sol
def guess_tokens(text):
    return sum(-(-len(w) // 4) for w in text.split())
--- tests
guess_tokens("I like chocolate") == 5 ## 1 + 1 + 3
guess_tokens("") == 0 ## nothing
guess_tokens("a b c") == 3 ## short words count too

=== u-rougescore | ml | 2 | text-metrics | How much is in the summary?
Write «covered(summary, facts)»: the share of facts (words or short phrases) that appear in the summary, no matter if in capitals or not, rounded to 2 places. Without facts return 1.
--- hints
Write everything in small letters.
Is the phrase inside the text?
Divide by the number of facts.
--- sol
def covered(summary, facts):
    text = summary.lower()
    found = [f for f in facts if f.lower() in text]
    return round(len(found) / len(facts), 2) if facts else 1
--- tests
covered("The train to Berlin is late.", ["berlin", "late", "platform 5"]) == .67 ## the platform is missing
covered("Anything", []) == 1 ## nothing was needed
covered("", ["a"]) == 0 ## empty

=== u-drift | ml | 2 | drift | Has the world changed?
Write «psi(old, new)» for two lists of shares over the same boxes: the sum of (new - old) * ln(new / old), rounded to 3 places. Replace shares of 0 by 0.0001.
--- hints
Box by box.
Difference times the logarithm of the ratio.
Above 0.2 people usually look more closely.
--- sol
from math import log
def psi(old, new):
    total = 0
    for a, b in zip(old, new):
        a, b = max(a, 0.0001), max(b, 0.0001)
        total += (b - a) * log(b / a)
    return round(total, 3)
--- tests
psi([.5, .5], [.5, .5]) == 0 ## nothing has changed
psi([.5, .5], [.8, .2]) == .416 ## a clear change
psi([1, 0], [.5, .5]) > 1 ## a new kind of customers

=== u-recommend | ml | 2 | recsys | People like you also liked
«likes» maps names to sets of films. Write «tip(likes, me)»: the film I do not know that most people with at least one film in common with me like. In a draw the first in the alphabet. None if there is nothing.
--- hints
Who shares at least one film with me?
Count their films, without mine.
min with (-count, name) decides a draw.
--- sol
from collections import Counter
def tip(likes, me):
    mine = likes[me]
    c = Counter(f for who, films in likes.items() if who != me and films & mine for f in films - mine)
    return min(c, key=lambda f: (-c[f], f)) if c else None
--- tests
tip({"me": {"Up"}, "Ana": {"Up", "Coco"}, "Leo": {"Up", "Coco", "Jaws"}, "Tom": {"Saw"}}, "me") == "Coco" ## two friends like it
tip({"me": {"Up"}, "Tom": {"Saw"}}, "me") is None ## nobody is like me

=== u-slope | ml | 2 | gradients | Feel the slope
Write «slope(f, x, h=1e-5)»: how steep is the function f at x? Take the value a tiny step to the right minus the value a tiny step to the left, divided by the distance. Round to 3 places.
--- hints
Right: f(x + h). Left: f(x - h).
Both are 2 * h apart.
Above 0 means it goes up to the right.
--- sol
def slope(f, x, h=1e-5):
    return round((f(x + h) - f(x - h)) / (2 * h), 3)
--- tests
slope(lambda x: x * x, 3) == 6.0 ## steep up
slope(lambda x: x * x, 0) == 0.0 ## flat at the bottom
slope(lambda x: 5 - 2 * x, 10) == -2.0 ## always down

=== v-grey | ml | 1 | vi-colour | From colour to grey
A pixel is (red, green, blue). Write «grey(pixels)»: a list with 0.299 * red + 0.587 * green + 0.114 * blue for each pixel, as a whole number (use «round»).
--- hints
Go through the pixels one by one.
You can take a pixel apart: for r, g, b in pixels.
round(x) gives a whole number.
--- sol
def grey(pixels):
    return [round(.299 * r + .587 * g + .114 * b) for r, g, b in pixels]
--- tests
grey([(255, 255, 255), (0, 0, 0)]) == [255, 0] ## white and black
grey([(255, 0, 0), (0, 255, 0), (0, 0, 255)]) == [76, 150, 29] ## green looks brightest
grey([]) == [] ## no pixel at all

=== v-otsu | ml | 3 | vi-thresh | Find the best cut
Write «cut(values)»: try every value t in the list except the smallest as a cut. Left are values < t, right values >= t. Return the t where len(left) * var(left) + len(right) * var(right) is smallest. In a draw take the smaller t.
--- hints
Sort the different values and leave out the first.
var is the average squared distance from the mean.
min with a key does the comparing. It takes the first in a draw.
--- sol
def cut(values):
    def spread(a):
        m = sum(a) / len(a)
        return sum((x - m) ** 2 for x in a)
    return min(sorted(set(values))[1:], key=lambda t: spread([x for x in values if x < t]) + spread([x for x in values if x >= t]))
--- tests
cut([10, 12, 11, 80, 85, 82]) == 80 ## ink and paper
cut([1, 2, 9, 10]) == 9 ## a small case
cut([5, 5, 5, 6]) == 6 ## only two values

=== v-iou | ml | 2 | vi-detect | How well do two boxes fit?
A box is (x1, y1, x2, y2). Write «iou(a, b)»: the area of the overlap divided by the area of both together, rounded to 3 places.
--- hints
The overlap begins at the larger x1 and ends at the smaller x2.
If it ends before it begins, there is no overlap: use max(0, ...).
Both together: area a + area b - overlap.
--- sol
def iou(a, b):
    w = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    area = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return round(w * h / (area(a) + area(b) - w * h), 3)
--- tests
iou((0, 0, 10, 10), (5, 0, 15, 10)) == 0.333 ## half shifted
iou((0, 0, 4, 4), (0, 0, 4, 4)) == 1.0 ## the same box
iou((0, 0, 2, 2), (5, 5, 9, 9)) == 0.0 ## nothing in common

=== v-label | ml | 3 | vi-label | How many islands?
A picture is a list of texts, "#" is land. Write «islands(rows)»: how many islands are there? Land belongs together if it touches at a side, not at a corner.
--- hints
Go to each cell. If it is land you have not seen, you found a new island.
From there visit all neighbours, and their neighbours.
Keep a set of the places you have seen.
--- sol
def islands(rows):
    land = {(y, x) for y, r in enumerate(rows) for x, c in enumerate(r) if c == "#"}
    n = 0
    while land:
        n += 1
        todo = [land.pop()]
        while todo:
            y, x = todo.pop()
            for p in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if p in land:
                    land.remove(p)
                    todo.append(p)
    return n
--- tests
islands(["##..#", "#...#", "..#.."]) == 3 ## three pieces
islands(["#.", ".#"]) == 2 ## a corner is not enough
islands(["...", "..."]) == 0 ## only water

=== v-conv | ml | 2 | vi-filter | Slide the pattern
Write «slide(row, k)»: lay the small list k on each place of row where it fits completely, multiply pairs and add. Return the list of sums.
--- hints
How many places are there? len(row) - len(k) + 1.
At place i you need row[i], row[i + 1] and so on.
zip(row[i:], k) stops by itself when k ends.
--- sol
def slide(row, k):
    return [sum(a * b for a, b in zip(row[i:], k)) for i in range(len(row) - len(k) + 1)]
--- tests
slide([0, 0, 5, 5, 5], [-1, 1]) == [0, 5, 0, 0] ## finds the jump
slide([1, 2, 3, 4], [1, 1, 1]) == [6, 9] ## a sliding sum
slide([1, 2], [1, 1, 1]) == [] ## it does not fit

=== v-nms | ml | 3 | vi-detect | One box for each bird
You get a list of (score, box) and a function «iou(a, b)». Write «keep(found, iou, limit=0.5)»: go from the highest score down, keep a box only if its iou with every box already kept is below the limit. Return the kept boxes.
--- hints
Sort by score, large ones first.
Compare with those you have kept, not with all.
all(...) is True for an empty list, so the first one is always kept.
--- sol
def keep(found, iou, limit=0.5):
    kept = []
    for score, box in sorted(found, reverse=True):
        if all(iou(box, k) < limit for k in kept):
            kept.append(box)
    return kept
--- setup
same = lambda a, b: 1.0 if a[0] == b[0] else 0.0
--- tests
keep([(.6, "a2"), (.9, "a1"), (.7, "b1")], same) == ["a1", "b1"] ## two things, three boxes
keep([], same) == [] ## nothing found
keep([(.2, "a"), (.3, "b"), (.1, "c")], same) == ["b", "a", "c"] ## all different

=== v-track | ml | 2 | vi-track | Who is nearest?
«old» maps numbers of people to their last place x. «new» is a list of places now. Write «match(old, new)»: go through the people from the smallest number up. Each takes the nearest place that is still free. Return a dict number to place. Who gets none is left out.
--- hints
Make a copy of new, so that you can take places away.
min(free, key=...) finds the nearest.
Stop taking when nothing is free any more.
--- sol
def match(old, new):
    free, out = list(new), {}
    for n in sorted(old):
        if free:
            best = min(free, key=lambda x: abs(x - old[n]))
            out[n] = best
            free.remove(best)
    return out
--- tests
match({1: 10, 2: 50}, [52, 11]) == {1: 11, 2: 52} ## both have moved a little
match({1: 10, 2: 12, 3: 90}, [11, 88]) == {1: 11, 2: 88} ## one is left over
match({}, [5]) == {} ## nobody was there before

=== a-cosine | ml | 1 | ma-dot | Same direction?
Write «cosine(a, b)»: the dot product divided by both lengths, rounded to 3 places. If one of them has length 0, return 0.0.
--- hints
The dot product: multiply pairs, add up.
The length is the root of the dot product with itself.
Check for 0 before you divide.
--- sol
def cosine(a, b):
    dot = lambda u, v: sum(x * y for x, y in zip(u, v))
    size = (dot(a, a) * dot(b, b)) ** .5
    return round(dot(a, b) / size, 3) if size else 0.0
--- tests
cosine([1, 0], [5, 0]) == 1.0 ## same direction, other length
cosine([1, 0], [0, 3]) == 0.0 ## a right angle
cosine([0, 0], [1, 2]) == 0.0 ## no direction at all
cosine([1, 2], [-1, -2]) == -1.0 ## exactly the opposite

=== a-descent | ml | 2 | ma-gradient | Down the hill
Write «walk(slope, x, rate, steps)»: repeat x = x - rate * slope(x). Return x rounded to 3 places. If abs(x) gets larger than 1e6, stop and return None: the step was too large.
--- hints
A loop with range(steps).
Take the step against the slope, so minus.
Check inside the loop, right after each step.
--- sol
def walk(slope, x, rate, steps):
    for _ in range(steps):
        x -= rate * slope(x)
        if abs(x) > 1e6:
            return None
    return round(x, 3)
--- tests
walk(lambda x: 2 * (x - 3), 0, .1, 100) == 3.0 ## finds the valley at 3
walk(lambda x: 2 * (x - 3), 0, 1.1, 500) is None ## flies away
walk(lambda x: 2 * x, 8, .5, 1) == 0.0 ## a perfect step

=== g-flip | ml | 1 | vi-shapes | The mirror in the picture
«pic» is a table of numbers (NumPy). Write «mirror(pic)»: the picture as seen in a mirror, left and right swapped. The original must stay as it is.
--- hints
Rows stay, columns turn around.
A slice with step -1 goes backwards.
A slice is only a view, so make a copy.
--- sol
def mirror(pic):
    return pic[:, ::-1].copy()
--- setup
import numpy as np
P = np.array([[1, 2, 3], [4, 5, 6]])
--- tests
mirror(P).tolist() == [[3, 2, 1], [6, 5, 4]] ## left and right swapped
P.tolist() == [[1, 2, 3], [4, 5, 6]] ## the original is untouched

=== g-gamma | ml | 1 | vi-bright | Light for the dark corner
Write «lift(p, g)» for an array of pixel values 0 to 255: divide by 255, raise to the power g, multiply by 255, round, and return whole numbers.
--- hints
First bring the values to the range from 0 to 1.
Then ** g.
round, then astype(int).
--- sol
def lift(p, g):
    x = (p / 255) ** g
    return (x * 255).round().astype(int)
--- setup
import numpy as np
--- tests
lift(np.array([0, 64, 255]), 0.5).tolist() == [0, 128, 255] ## the dark is lifted, both ends stay
lift(np.array([10, 200]), 1).tolist() == [10, 200] ## power 1 changes nothing

=== g-median9 | ml | 2 | vi-noise | Nine neighbours, one liar
Write «clean(pic)»: replace every inner pixel by the median of its 3 by 3 neighbourhood. The border stays as it is. Work on a copy.
--- hints
Two loops over the inner rows and columns.
The neighbourhood is pic[y-1:y+2, x-1:x+2].
Read from the original, write into the copy.
--- sol
import numpy as np

def clean(pic):
    out = pic.copy()
    h, w = pic.shape
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            out[y, x] = np.median(pic[y - 1:y + 2, x - 1:x + 2])
    return out
--- setup
import numpy as np
G = np.full((5, 5), 10)
G[2, 2] = 255
--- tests
clean(G).tolist() == [[10] * 5] * 5 ## the white dot is gone
clean(np.arange(9).reshape(3, 3)).tolist() == [[0, 1, 2], [3, 4, 5], [6, 7, 8]] ## the middle is already the median
G[2, 2] == 255 ## the original stays

=== g-blobs | ml | 2 | vi-contour | How round is it?
Write «kind(area, edge)». Roundness is 4·π·area / edge². Return "round" from 0.85 on, "long" below 0.4, else "angular".
--- hints
import math for pi.
Compute one number first.
Then ask from one side to the other.
--- sol
import math

def kind(area, edge):
    r = 4 * math.pi * area / edge ** 2
    if r >= 0.85:
        return "round"
    if r < 0.4:
        return "long"
    return "angular"
--- tests
kind(78.5, 31.4) == "round" ## a coin
kind(80, 84) == "long" ## a stick
kind(81, 36) == "angular" ## a square

=== g-boxflip | ml | 2 | vi-aug | The box comes along
You mirror a photo of width «w» left to right. A box is (x1, y1, x2, y2). Write «flip_box(box, w)» for its new place. x1 must stay the smaller one.
--- hints
A point at x lands at w - x.
Both ends turn around.
So the old right side becomes the new left side.
--- sol
def flip_box(box, w):
    x1, y1, x2, y2 = box
    return (w - x2, y1, w - x1, y2)
--- tests
flip_box((10, 5, 30, 25), 100) == (70, 5, 90, 25) ## from left to right
flip_box((40, 0, 60, 9), 100) == (40, 0, 60, 9) ## in the middle nothing changes
flip_box(flip_box((3, 1, 8, 2), 20), 20) == (3, 1, 8, 2) ## twice is back again

=== g-patches | ml | 2 | vi-vit | Cut the picture into tiles
Write «tiles(pic, k)» for a grey picture whose sides can be divided by k. Return an array of shape (number of tiles, k·k), row by row.
--- hints
Two loops with step k are enough.
Each tile: pic[y:y+k, x:x+k].
ravel makes a row out of a tile.
--- sol
import numpy as np

def tiles(pic, k):
    h, w = pic.shape
    out = []
    for y in range(0, h, k):
        for x in range(0, w, k):
            out.append(pic[y:y + k, x:x + k].ravel())
    return np.array(out)
--- setup
import numpy as np
T = np.arange(16).reshape(4, 4)
--- tests
tiles(T, 2).tolist() == [[0, 1, 4, 5], [2, 3, 6, 7], [8, 9, 12, 13], [10, 11, 14, 15]] ## four tiles
tiles(T, 4).shape == (1, 16) ## one large tile

=== g-clipbest | ml | 2 | vi-clip | Which words fit the photo?
«photo» is a vector, «words» a dict from text to vector. Write «best(photo, words)»: the text with the highest cosine similarity.
--- hints
Cosine: dot product by both lengths.
np.linalg.norm gives a length.
max with key goes through the dict.
--- sol
import numpy as np

def best(photo, words):
    def near(t):
        v = np.array(words[t])
        return v @ photo / np.linalg.norm(v) / np.linalg.norm(photo)
    return max(words, key=near)
--- setup
import numpy as np
W = {"a dog": [0.9, 0.1], "a cat": [0.1, 0.9], "a big cat": [1, 8]}
--- tests
best(np.array([0.8, 0.3]), W) == "a dog" ## near the dog
best(np.array([0.1, 0.8]), W) == "a big cat" ## the direction counts, not the length

=== g-newton | ml | 2 | ma-newton | The root by hand
Write «root(a)» for the square root of a positive number without math.sqrt or ** 0.5. Begin with x = a and repeat x = (x + a / x) / 2 until x changes by less than 1e-9.
--- hints
A loop without a known end: while True.
Keep the new value apart from the old one.
Compare both with abs.
--- sol
def root(a):
    x = a
    while True:
        new = (x + a / x) / 2
        if abs(new - x) < 1e-9:
            return new
        x = new
--- tests
abs(root(2) - 1.41421356237) < 1e-6 ## the root of 2
abs(root(144) - 12) < 1e-6 ## a round one
abs(root(0.25) - 0.5) < 1e-6 ## below 1

=== g-markov | ml | 2 | ma-markov | Where does the frog end?
«P» is a table: P[i][j] is the chance to jump from i to j. Write «settle(P, start, n)»: the shares after n jumps, rounded to 3 digits, as a list.
--- hints
One jump: new[j] is the sum of old[i] times P[i][j].
In NumPy that is start @ P.
Repeat n times.
--- sol
import numpy as np

def settle(P, start, n):
    s = np.array(start, float)
    for _ in range(n):
        s = s @ np.array(P)
    return s.round(3).tolist()
--- tests
settle([[0.8, 0.2], [0.4, 0.6]], [1, 0], 1) == [0.8, 0.2] ## one jump
settle([[0.8, 0.2], [0.4, 0.6]], [0, 1], 50) == [0.667, 0.333] ## the start is forgotten
settle([[1, 0], [0, 1]], [0.3, 0.7], 9) == [0.3, 0.7] ## nobody moves

=== g-klsafe | ml | 2 | ma-kl | How surprised are you?
Write «surprise(p, q)» for two lists of chances: the sum of p·log2(p / q) over all places with p > 0. If q is 0 there, return float("inf"). Round to 4 digits.
--- hints
Go through both lists with zip.
Skip p = 0, it adds nothing.
Check q == 0 before you divide.
--- sol
import math

def surprise(p, q):
    total = 0
    for a, b in zip(p, q):
        if a == 0:
            continue
        if b == 0:
            return float("inf")
        total += a * math.log2(a / b)
    return round(total, 4)
--- tests
surprise([0.5, 0.5], [0.5, 0.5]) == 0 ## the same belief
surprise([1, 0], [0.5, 0.5]) == 1 ## one bit
surprise([0.5, 0.5], [1, 0]) == float("inf") ## you said never, and it happened

=== g-gradcheck | ml | 2 | ma-backprop | Is the slope right?
Write «slope(f, x, h=1e-5)»: the slope of f at x by a tiny step to both sides: (f(x + h) - f(x - h)) / (2h). Then «right(f, d, x)»: True if d(x) differs from it by less than 1e-4.
--- hints
f is a function, call it twice.
Brackets around 2 * h.
right uses slope and abs.
--- sol
def slope(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

def right(f, d, x):
    return abs(slope(f, x) - d(x)) < 1e-4
--- tests
abs(slope(lambda x: x ** 2, 3) - 6) < 1e-4 ## slope of the square at 3
right(lambda x: x ** 3, lambda x: 3 * x ** 2, 2) == True ## a right derivative
right(lambda x: x ** 3, lambda x: 2 * x ** 2, 2) == False ## a wrong one is caught

=== g-pca1 | ml | 3 | ma-pca | How much is really in it?
Write «share(X)» for a table X: the shares of the spread along the principal axes, largest first, rounded to 2 digits, as a list.
--- hints
Take the column means away.
The covariance: Z.T @ Z / (n - 1).
eigvalsh gives the values from small to large.
--- sol
import numpy as np

def share(X):
    Z = np.array(X, float)
    Z = Z - Z.mean(axis=0)
    val = np.linalg.eigvalsh(Z.T @ Z / (len(Z) - 1))[::-1]
    return (val / val.sum()).round(2).tolist()
--- tests
share([[1, 2], [2, 4], [3, 6], [4, 8]]) == [1.0, 0.0] ## all on one line
share([[1, 0], [-1, 0], [0, 1], [0, -1]]) == [0.5, 0.5] ## the same in all directions

=== g-iou2 | ml | 2 | vi-measure | Found or not found?
Write «score(found, truth)» for two lists of boxes (x1, y1, x2, y2). A truth box counts as found if some box has IoU of at least 0.5 with it. Return the share of found truth boxes.
--- hints
First write a helper for the IoU of two boxes.
Shared sides may be negative, use max(0, …).
any() asks: is there at least one?
--- sol
def iou(a, b):
    w = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    size = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return w * h / (size(a) + size(b) - w * h)

def score(found, truth):
    hits = [any(iou(f, t) >= 0.5 for f in found) for t in truth]
    return sum(hits) / len(truth)
--- tests
score([(0, 0, 10, 10)], [(0, 0, 10, 10), (50, 50, 60, 60)]) == 0.5 ## one of two
score([(0, 0, 10, 9)], [(0, 0, 10, 10)]) == 1 ## nearly is enough
score([], [(0, 0, 1, 1)]) == 0 ## nothing found

=== g-margin | ml | 1 | vi-active | Which photo next?
«probs» is a dict from photo name to a list of chances. Write «ask(probs, n)»: the n names where the gap between the two best chances is smallest, smallest gap first.
--- hints
sorted(p)[-1] and [-2] are the two best.
Sort the names by this gap.
Then take the first n.
--- sol
def ask(probs, n):
    def gap(name):
        p = sorted(probs[name])
        return p[-1] - p[-2]
    return sorted(probs, key=gap)[:n]
--- tests
ask({"a": [0.9, 0.1], "b": [0.5, 0.5], "c": [0.6, 0.4]}, 2) == ["b", "c"] ## the undecided ones
ask({"a": [0.4, 0.35, 0.25], "b": [0.34, 0.33, 0.33]}, 1) == ["b"] ## with three classes

=== k-perplex | ml | 2 | nl-ngram | How surprised is it?
«chances» are the chances that a model gave to each true next word. Write «perplexity(chances)», rounded to 2 digits.
--- hints
Take the logarithm of each chance.
The mean, with a minus in front.
exp turns it back.
--- sol
import math
def perplexity(chances):
    mean = sum(math.log(p) for p in chances) / len(chances)
    return round(math.exp(-mean), 2)
--- tests
perplexity([0.5, 0.125]) == 4.0 ## like a die with four sides
perplexity([1, 1, 1]) == 1.0 ## never surprised
perplexity([0.01]) == 100.0 ## very surprised

=== k-f1words | ml | 2 | nl-qa | Half right is not wrong
Write «f1(true, got)» for two answers: F1 over the shared words (small letters, a word counts as often as it is there), rounded to 2 digits. Without shared words it is 0.
--- hints
Counter(a) & Counter(b) keeps the shared words.
Precision: shared by words given. Recall: shared by words of the true answer.
F1 = 2 * p * r / (p + r).
--- sol
from collections import Counter
def f1(true, got):
    a, b = true.lower().split(), got.lower().split()
    shared = sum((Counter(a) & Counter(b)).values())
    if shared == 0:
        return 0
    p, r = shared / len(b), shared / len(a)
    return round(2 * p * r / (p + r), 2)
--- tests
f1("10 euros", "10 euros per year") == 0.67 ## all found, but too much
f1("Marie Curie", "marie curie") == 1.0 ## large letters do not matter
f1("Paris", "London") == 0 ## nothing shared

=== k-kappa | ml | 2 | cl-label | Agreement or luck?
«a» and «b» are lists of labels from two people. Write «kappa(a, b)»: (seen - luck) / (1 - luck), rounded to 2 digits. Seen: share of equal labels. Luck: for each label, share in a times share in b, added up. If luck is 1, return 1.
--- hints
zip lays both lists side by side.
Counter gives you the shares.
Go over all labels that appear in a or b.
--- sol
from collections import Counter
def kappa(a, b):
    n = len(a)
    seen = sum(x == y for x, y in zip(a, b)) / n
    ca, cb = Counter(a), Counter(b)
    luck = sum(ca[k] * cb[k] for k in ca) / n ** 2
    return 1 if luck == 1 else round((seen - luck) / (1 - luck), 2)
--- tests
kappa(["y", "y", "n", "n"], ["y", "y", "n", "n"]) == 1 ## the same everywhere
kappa(["y", "y", "n", "n"], ["y", "n", "y", "n"]) == 0 ## half the same, only luck
kappa(["ok"] * 9 + ["bad"], ["ok"] * 8 + ["bad", "ok"]) == -0.11 ## 80 percent equal, and still nothing

=== k-size | ml | 1 | cl-hf | Does it fit on my card?
A model has «billions» of numbers. Write «fits(billions, card)»: the largest number of bits out of 16, 8 and 4 with which it fits into «card» GB, counted with 20 percent extra. Return None if none fits.
--- hints
Billions times bits divided by 8 are GB.
Times 1.2 for the work space.
Try from 16 downwards.
--- sol
def fits(billions, card):
    for bits in (16, 8, 4):
        if billions * bits / 8 * 1.2 <= card:
            return bits
    return None
--- tests
fits(8, 24) == 16 ## 19.2 GB
fits(8, 8) == 4 ## 4.8 GB
fits(70, 24) == None ## too large even with 4 bits

=== k-batch | ml | 3 | cl-nvidia | How full should the lift be?
A call takes «fixed» + «each» * b milliseconds for a group of b questions. Write «group(fixed, each, limit)»: the largest b whose call takes at most «limit» ms, and the answers per second with it, rounded to whole numbers, as (b, per_second). If not even one question fits, return (0, 0).
--- hints
Rearrange: b = (limit - fixed) / each, rounded down.
Below 1 nothing fits.
Per second: b questions per call, 1000 / time calls.
--- sol
def group(fixed, each, limit):
    b = int((limit - fixed) // each)
    if b < 1:
        return (0, 0)
    return (b, round(b / (fixed + each * b) * 1000))
--- tests
group(10, 1, 50) == (40, 800) ## a full lift
group(10, 1, 11) == (1, 91) ## alone in the lift
group(60, 1, 50) == (0, 0) ## already the start is too slow

=== k-amdahl | ml | 1 | cs-par | The lonely part
A job takes «hours». The share «alone» (0 to 1) cannot be shared. Write «needed(hours, alone, target)»: the smallest number of helpers (up to 1000) with which it takes at most «target» hours, or None.
--- hints
The time with n helpers: the lonely part plus the rest divided by n.
Try n = 1, 2, 3 and so on.
Stop at the first that is fast enough.
--- sol
def needed(hours, alone, target):
    for n in range(1, 1001):
        if hours * alone + hours * (1 - alone) / n <= target:
            return n
    return None
--- tests
needed(10, 0, 5) == 2 ## everything can be shared
needed(10, 0.5, 6) == 5 ## 5 hours alone, 1 hour shared
needed(10, 0.5, 4) == None ## never, 5 hours stay
`);
