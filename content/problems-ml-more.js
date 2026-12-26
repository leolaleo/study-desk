/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== i-dummy | ml | 1 | baseline | The lazy guesser for numbers
Write «lazy(train, test)»: a model that always says the mean of the training values. Return its mean absolute error on the test, with 2 digits.
--- hints
The guess comes only from train.
For each test value: distance to the guess.
The mean of the distances.
--- sol
import numpy as np
def lazy(train, test):
    return round(float(np.abs(np.asarray(test) - np.mean(train)).mean()), 2)
--- tests
lazy([10, 20], [15, 25]) == 5.0 ## guess is 15
lazy([1, 1, 1], [1]) == 0.0 ## easy
lazy([0, 10], [5, 6, 7]) == 1.0 ## one off on average

=== i-mape | ml | 1 | m-howmuch | Off by how many percent?
Write «mape(true, said)»: the mean of |true - said| / |true| in percent with 1 digit. Leave out places where true is 0.
--- hints
Make arrays.
A mask true != 0.
100 times the mean.
--- sol
import numpy as np
def mape(true, said):
    t, s = np.asarray(true, float), np.asarray(said, float)
    k = t != 0
    return round(float(np.mean(np.abs(t[k] - s[k]) / np.abs(t[k])) * 100), 1)
--- tests
mape([100, 200], [110, 180]) == 10.0 ## ten percent each
mape([0, 50], [5, 50]) == 0.0 ## zero is left out
mape([4], [2]) == 50.0 ## half

=== i-stratify | ml | 2 | splits | The same share in both parts
Write «split(y, share)»: y is a list of 0 and 1. Return the places for the test: from each class the first round(share * number) places, sorted.
--- hints
Collect places per class.
Cut off the beginning of each.
Put them together and sort.
--- sol
def split(y, share):
    test = []
    for k in sorted(set(y)):
        i = [j for j, v in enumerate(y) if v == k]
        test += i[:round(share * len(i))]
    return sorted(test)
--- tests
split([0, 0, 0, 0, 1, 1], 0.5) == [0, 1, 4] ## two zeros, one one
split([1, 1, 1, 1], 0.25) == [0] ## one class
split([], 0.2) == [] ## nothing

=== i-timecv | ml | 2 | m-timecv | Only learn from the past
Write «folds(n, k, size)»: k tests of «size» rows each at the end of n rows. Return a list of (last training row + 1, test begins, test ends), the oldest first.
--- hints
The last test ends at n.
Each one before ends where the next begins.
Training goes from 0 to the beginning of the test.
--- sol
def folds(n, k, size):
    r = []
    for i in range(k, 0, -1):
        a = n - i * size
        r.append((a, a, a + size))
    return r
--- tests
folds(10, 2, 3) == [(4, 4, 7), (7, 7, 10)] ## two tests
folds(5, 1, 1) == [(4, 4, 5)] ## one day
folds(12, 3, 2)[0] == (6, 6, 8) ## the oldest

=== i-fbeta | ml | 2 | m-fbeta | Missing one is worse
Write «fbeta(hit, false, miss, b)»: (1 + b²) * P * R / (b² * P + R) with P = hit/(hit+false), R = hit/(hit+miss), 2 digits. If hit is 0, return 0.0.
--- hints
Work out P and R first.
b = 2 makes recall more important.
Catch hit = 0 at the beginning.
--- sol
def fbeta(hit, false, miss, b):
    if not hit:
        return 0.0
    p, r = hit / (hit + false), hit / (hit + miss)
    return round((1 + b * b) * p * r / (b * b * p + r), 2)
--- tests
fbeta(8, 2, 8, 1) == 0.62 ## the ordinary F1
fbeta(8, 2, 8, 2) == 0.54 ## finding counts more
fbeta(0, 5, 5, 1) == 0.0 ## nothing found

=== i-thresh | ml | 2 | threshold | The bar for 90 percent recall
Write «bar(y, p, goal)»: the highest limit t (one of the values in p) at which "yes if p >= t" finds at least the share «goal» of all real yes cases.
--- hints
Try the limits from high to low.
recall = found yes / all yes.
The first that is enough is the answer.
--- sol
def bar(y, p, goal):
    yes = sum(y)
    for t in sorted(set(p), reverse=True):
        if sum(a for a, q in zip(y, p) if q >= t) / yes >= goal:
            return t
--- tests
bar([1, 0, 1, 1], [0.9, 0.8, 0.6, 0.3], 0.6) == 0.6 ## two of three
bar([1, 0, 1, 1], [0.9, 0.8, 0.6, 0.3], 1.0) == 0.3 ## all of them
bar([1], [0.2], 0.5) == 0.2 ## one case

=== i-lift | ml | 2 | m-lift | Whom should we call first?
Write «lift(y, p, share)»: take the top share of people by p (rounded up). How many times more yes cases are among them than on average? 2 digits.
--- hints
Sort by p downwards.
Take the first ceil(share * n).
Their mean divided by the mean of all.
--- sol
from math import ceil
def lift(y, p, share):
    order = sorted(range(len(y)), key=lambda i: -p[i])
    top = order[:ceil(share * len(y))]
    return round(sum(y[i] for i in top) / len(top) / (sum(y) / len(y)), 2)
--- tests
lift([1, 1, 0, 0, 0, 0, 0, 0, 0, 0], [9, 8, 7, 6, 5, 4, 3, 2, 1, 0], 0.2) == 5.0 ## five times better
lift([1, 0], [0.1, 0.9], 0.5) == 0.0 ## upside down
lift([1, 1], [0.5, 0.5], 1) == 1.0 ## everybody

=== i-brier | ml | 1 | calibration | Rain with 70 percent
Write «brier(p, y)»: the mean of (p - y)², 3 digits. Small is good.
--- hints
zip walks through both lists.
Square the distance.
Divide by the number.
--- sol
def brier(p, y):
    return round(sum((a - b) ** 2 for a, b in zip(p, y)) / len(p), 3)
--- tests
brier([0.7], [1]) == 0.09 ## it did rain
brier([1, 0], [1, 0]) == 0.0 ## perfect
brier([0.5, 0.5], [1, 0]) == 0.25 ## always “maybe”

=== i-calbins | ml | 2 | calibration | Does 80 percent mean 8 of 10?
Write «bins(p, y, k)»: k equally wide boxes from 0 to 1. For each box that is not empty: (mean of p, share of yes), 2 digits.
--- hints
Box = min(int(p * k), k - 1).
Collect the pairs per box.
Mean of both columns.
--- sol
def bins(p, y, k):
    b = [[] for _ in range(k)]
    for a, c in zip(p, y):
        b[min(int(a * k), k - 1)].append((a, c))
    return [(round(sum(a for a, _ in x) / len(x), 2), round(sum(c for _, c in x) / len(x), 2)) for x in b if x]
--- tests
bins([0.1, 0.2, 0.9, 0.8], [0, 0, 1, 0], 2) == [(0.15, 0.0), (0.85, 0.5)] ## too sure on top
bins([1.0], [1], 5) == [(1.0, 1.0)] ## exactly 1 belongs to the last box

=== i-target-smooth | ml | 2 | encoding | A city with one customer
Write «encode(cat, y, m)»: a dictionary category to (sum of y + m * mean of all) / (number + m), 3 digits.
--- hints
Work out the mean of all first.
For each category: sum and number.
m pulls small groups to the mean.
--- sol
def encode(cat, y, m):
    g = sum(y) / len(y)
    r = {}
    for k in set(cat):
        v = [b for a, b in zip(cat, y) if a == k]
        r[k] = round((sum(v) + m * g) / (len(v) + m), 3)
    return r
--- tests
encode(["a", "a", "b", "b"], [1, 1, 0, 0], 2) == {"a": 0.75, "b": 0.25} ## pulled to the middle
encode(["a", "b"], [1, 0], 0) == {"a": 1.0, "b": 0.0} ## without smoothing

=== i-knnreg | ml | 2 | b-knnhand | What do the neighbours pay?
Write «guess(X, y, q, k)»: the mean of y over the k nearest rows of X to q (straight distance).
--- hints
Distance for each row: ((X - q)**2).sum(1).
np.argsort(...)[:k].
The mean of these y.
--- sol
import numpy as np
def guess(X, y, q, k):
    d = ((np.asarray(X, float) - np.asarray(q)) ** 2).sum(1)
    return float(np.asarray(y)[np.argsort(d)[:k]].mean())
--- tests
guess([[0], [1], [10]], [1, 3, 99], [0], 2) == 2.0 ## the far one does not count
guess([[0, 0], [5, 5]], [7, 9], [4, 4], 1) == 9.0 ## one neighbour

=== i-kmeans1 | ml | 2 | b-kmhand | One round of k-means
Write «step(X, C)»: assign each row of X to the nearest centre in C, then return the new centres (mean of their rows). A centre without rows stays.
--- hints
Distances: X[:, None] - C.
argmin(1) gives the nearest.
The mean per centre.
--- sol
import numpy as np
def step(X, C):
    X, C = np.asarray(X, float), np.asarray(C, float)
    a = ((X[:, None] - C) ** 2).sum(2).argmin(1)
    return np.array([X[a == j].mean(0) if (a == j).any() else C[j] for j in range(len(C))])
--- tests
step([[0], [2], [10]], [[1], [9]]).tolist() == [[1], [10]] ## two groups
step([[0], [2]], [[1], [100]]).tolist() == [[1], [100]] ## nobody belongs to the second

=== i-gini-gain | ml | 2 | b-stump | How well does this question split?
Write «gain(y, left)»: Gini before minus weighted Gini after. y are 0/1, left are True/False. 3 digits. Gini = 2 * p * (1 - p).
--- hints
A helper for Gini. An empty list gives 0.
Split y into two lists.
Weight with the share of rows.
--- sol
def gain(y, left):
    g = lambda v: 2 * (sum(v) / len(v)) * (1 - sum(v) / len(v)) if v else 0
    a = [v for v, l in zip(y, left) if l]
    b = [v for v, l in zip(y, left) if not l]
    return round(g(y) - (len(a) * g(a) + len(b) * g(b)) / len(y), 3)
--- tests
gain([1, 1, 0, 0], [True, True, False, False]) == 0.5 ## perfect
gain([1, 0, 1, 0], [True, True, False, False]) == 0.0 ## useless
gain([1, 1, 1], [True, False, False]) == 0.0 ## nothing to win

=== i-gb | ml | 3 | b-gbhand | Boosting with the mean of groups
Write «boost(x, y, cut, rate, rounds)»: start with the mean of y. Each round: residuals, their mean on the left (x < cut) and right side, add rate times this. Return the forecasts with 2 digits.
--- hints
f begins as the mean everywhere.
r = y - f.
f += rate * r[side].mean() for each side.
--- sol
import numpy as np
def boost(x, y, cut, rate, rounds):
    x, y = np.asarray(x, float), np.asarray(y, float)
    f = np.full(len(y), y.mean())
    for _ in range(rounds):
        r = y - f
        for s in (x < cut, x >= cut):
            f[s] += rate * r[s].mean()
    return f.round(2).tolist()
--- tests
boost([1, 2, 3, 4], [0, 0, 10, 10], 2.5, 1.0, 1) == [0, 0, 10, 10] ## full step
boost([1, 2, 3, 4], [0, 0, 10, 10], 2.5, 0.5, 2) == [1.25, 1.25, 8.75, 8.75] ## small steps
boost([1, 3], [4, 4], 2, 0.1, 5) == [4, 4] ## already right

=== i-sgd | ml | 2 | gradients | One example at a time
Write «sgd(data, rate, rounds)»: a line y = w * x + b. Start at 0, 0. For each (x, y) in order: e = w*x + b - y, w -= rate*e*x, b -= rate*e. Return w and b with 1 digit.
--- hints
Two loops: rounds and examples.
Work out e first, then change both.
Round only at the end.
--- sol
def sgd(data, rate, rounds):
    w = b = 0.0
    for _ in range(rounds):
        for x, y in data:
            e = w * x + b - y
            w -= rate * e * x
            b -= rate * e
    return round(w, 1), round(b, 1)
--- tests
sgd([(1, 3), (2, 5), (3, 7)], 0.05, 2000) == (2.0, 1.0) ## y = 2x + 1
sgd([(0, 4)], 0.1, 500) == (0.0, 4.0) ## only the height
sgd([], 0.1, 5) == (0.0, 0.0) ## nothing to learn

=== i-softce | ml | 2 | losses-dl | How bad was this guess?
Write «loss(scores, right)»: softmax over the scores, then minus the logarithm of the probability of the right place. 3 digits. Large scores must not overflow.
--- hints
Take the maximum away from all scores first.
p = exp(s) / sum.
-log(p[right]).
--- sol
from math import exp, log
def loss(scores, right):
    m = max(scores)
    total = sum(exp(s - m) for s in scores)
    return round(log(total) - (scores[right] - m), 3)
--- tests
loss([0, 0], 0) == 0.693 ## half and half
loss([1000, 0], 0) == 0.0 ## very sure and right
loss([1000, 0], 1) == 1000.0 ## very sure and wrong

=== i-dropmask | ml | 2 | dl-regularise | Some take a day off
Write «drop(x, mask, p)»: during training. mask says who stays (1) or goes (0), p is the share that goes. The rest is made larger so that the sum stays the same on average.
--- hints
Multiply by the mask.
Divide by 1 - p.
Works for whole arrays.
--- sol
import numpy as np
def drop(x, mask, p):
    return (np.asarray(x) * np.asarray(mask) / (1 - p)).tolist()
--- tests
drop([1, 2, 3, 4], [1, 0, 1, 0], 0.5) == [2, 0, 6, 0] ## twice as loud
drop([5], [1], 0) == [5] ## nobody goes

=== i-lnorm | ml | 2 | norm-layers | A calm row
Write «norm(x)»: for each row of a 2D array subtract its mean and divide by its spread (add 1e-5 to the variance). 2 digits, as lists.
--- hints
mean(1, keepdims=True).
var(1, keepdims=True).
np.sqrt(v + 1e-5).
--- sol
import numpy as np
def norm(x):
    x = np.asarray(x, float)
    m, v = x.mean(1, keepdims=True), x.var(1, keepdims=True)
    return ((x - m) / np.sqrt(v + 1e-5)).round(2).tolist()
--- tests
norm([[1, 3], [10, 30]]) == [[-1, 1], [-1, 1]] ## both rows look alike
norm([[5, 5]]) == [[0, 0]] ## no spread

=== i-conv1 | ml | 2 | conv1d | A pattern slides over a row
Write «slide(x, k)»: for each place where k fits completely, the sum of products. No padding.
--- hints
How many places? len(x) - len(k) + 1.
A piece x[i:i+len(k)].
zip multiplies side by side.
--- sol
def slide(x, k):
    n = len(k)
    return [sum(a * b for a, b in zip(x[i:i + n], k)) for i in range(len(x) - n + 1)]
--- tests
slide([1, 2, 3, 4], [1, 1]) == [3, 5, 7] ## sums of neighbours
slide([0, 0, 5, 5], [-1, 1]) == [0, 5, 0] ## finds the step
slide([1], [1, 1]) == [] ## does not fit

=== i-outsize | ml | 1 | conv-arch | How large is the picture afterwards?
Write «size(n, k, stride, pad)»: the width after a convolution: (n + 2 * pad - k) // stride + 1.
--- hints
Put it into the formula.
// rounds down.
Try 28, 3, 1, 1.
--- sol
def size(n, k, stride=1, pad=0):
    return (n + 2 * pad - k) // stride + 1
--- tests
size(28, 3, 1, 1) == 28 ## stays the same
size(28, 3) == 26 ## loses the edge
size(224, 7, 2, 3) == 112 ## half

=== i-attnmask | ml | 3 | attention | Do not look into the future
Write «weights(S)»: S is a square table of scores. Each word may only look at itself and those before it. Return softmax weights per row with 2 digits.
--- hints
np.tril(np.ones_like(S)) marks what is allowed.
Forbidden scores become -inf.
Softmax over each row.
--- sol
import numpy as np
def weights(S):
    S = np.asarray(S, float)
    S = np.where(np.tril(np.ones_like(S)) > 0, S, -np.inf)
    e = np.exp(S - S.max(1, keepdims=True))
    return (e / e.sum(1, keepdims=True)).round(2).tolist()
--- tests
weights([[1, 9], [0, 0]]) == [[1.0, 0.0], [0.5, 0.5]] ## the first word sees only itself
weights([[5]]) == [[1.0]] ## one word

=== i-posenc | ml | 2 | positional | A number plate for each place
Write «pe(pos, d)»: sine and cosine for place pos and size d (even): for i = 0, 2, 4...: sin(pos / 10000**(i/d)), cos of the same. A flat list with 3 digits.
--- hints
i goes in steps of two.
Two values for each i.
extend adds both.
--- sol
from math import sin, cos
def pe(pos, d):
    r = []
    for i in range(0, d, 2):
        a = pos / 10000 ** (i / d)
        r += [round(sin(a), 3), round(cos(a), 3)]
    return r
--- tests
pe(0, 4) == [0.0, 1.0, 0.0, 1.0] ## the first place
pe(1, 2) == [0.841, 0.54] ## one step
len(pe(7, 8)) == 8 ## as long as wanted

=== i-bpecount | ml | 2 | tokenizers | Which pair comes most often?
Write «pair(words)»: words is a dictionary of tuples of pieces to frequency, for example {("l","o","w"): 5}. Return the most frequent neighbouring pair. With a tie the smaller one.
--- hints
zip(w, w[1:]) gives neighbours.
Count with the frequency of the word.
min with key (-number, pair).
--- sol
from collections import Counter
def pair(words):
    c = Counter()
    for w, n in words.items():
        for p in zip(w, w[1:]):
            c[p] += n
    return min(c, key=lambda p: (-c[p], p))
--- tests
pair({("l", "o", "w"): 5, ("l", "o", "g"): 2}) == ("l", "o") ## seven times
pair({("a", "b"): 1, ("a", "c"): 1}) == ("a", "b") ## a tie

=== i-topp | ml | 2 | decoding | Only sensible words
Write «topp(probs, p)»: a dictionary word to probability. Keep the most likely words until their sum is at least p. Return them with new probabilities (sum 1, 2 digits).
--- hints
Sort downwards.
Add up and stop when it is enough.
Divide by the sum.
--- sol
def topp(probs, p):
    keep, s = {}, 0
    for w, q in sorted(probs.items(), key=lambda x: -x[1]):
        keep[w] = q
        s += q
        if s >= p:
            break
    return {w: round(q / s, 2) for w, q in keep.items()}
--- tests
topp({"tea": 0.6, "milk": 0.2, "sand": 0.2}, 0.7) == {"tea": 0.75, "milk": 0.25} ## no sand
topp({"a": 0.9, "b": 0.1}, 0.5) == {"a": 1.0} ## one is enough

=== i-ngram-pp | ml | 3 | ngram | How surprised by this sentence?
Write «surprise(counts, words)»: counts is {word before: {word: number}}. Mean of -log2(p) over all neighbours, with p = (n + 1) / (all after it + V), V = 1000. 2 digits.
--- hints
Pairs of neighbours.
get with 0 for unknown ones.
The mean of the logarithms.
--- sol
from math import log2
def surprise(counts, words, V=1000):
    t = 0
    for a, b in zip(words, words[1:]):
        c = counts.get(a, {})
        t -= log2((c.get(b, 0) + 1) / (sum(c.values()) + V))
    return round(t / (len(words) - 1), 2)
--- tests
surprise({"good": {"morning": 999}}, ["good", "morning"]) == 1.0 ## hardly surprised
surprise({}, ["blue", "idea"]) == 9.97 ## never seen

=== i-bleu1 | ml | 2 | text-metrics | How many words are right?
Write «precision(said, ref)»: share of the words in «said» that are also in «ref». Each word counts at most as often as it is in ref. 2 digits.
--- hints
Two counters.
a & b takes the smaller number of each.
Divide by the length of said.
--- sol
from collections import Counter
def precision(said, ref):
    a, b = Counter(said.split()), Counter(ref.split())
    return round(sum((a & b).values()) / sum(a.values()), 2)
--- tests
precision("the cat sat", "the cat sat down") == 1.0 ## all fit
precision("the the the the", "the cat") == 0.25 ## tricks do not help
precision("dog", "cat") == 0.0 ## nothing

=== i-mrr | ml | 2 | ranking | In which place is the first good one?
Write «mrr(lists)»: each list holds 0 and 1 in the order of the results. Mean of 1 / place of the first 1, 0 if there is none. 3 digits.
--- hints
l.index(1) + 1 is the place.
Check with “1 in l”.
The mean over all searches.
--- sol
def mrr(lists):
    return round(sum(1 / (l.index(1) + 1) if 1 in l else 0 for l in lists) / len(lists), 3)
--- tests
mrr([[1, 0], [0, 1], [0, 0]]) == 0.5 ## 1, a half, 0
mrr([[0, 0, 0, 1]]) == 0.25 ## fourth place

=== i-chunkover | ml | 2 | chunking | Cut at the end of a sentence
Write «chunks(sentences, limit)»: put sentences together as long as the number of words stays at most «limit». Each new piece begins with the last sentence of the one before. A single long sentence is a piece of its own.
--- hints
Keep a list for the present piece.
If the next one no longer fits: store, begin with the last sentence.
If even that does not fit, begin empty.
--- sol
def chunks(sentences, limit):
    n = lambda L: sum(len(s.split()) for s in L)
    out, now = [], []
    for s in sentences:
        if now and n(now + [s]) > limit:
            out.append(" ".join(now))
            now = now[-1:] if n(now[-1:] + [s]) <= limit else []
        now.append(s)
    return out + [" ".join(now)] if now else out
--- tests
chunks(["a b.", "c d.", "e f."], 4) == ["a b. c d.", "c d. e f."] ## one sentence twice
chunks(["a b c d e."], 3) == ["a b c d e."] ## too long, but whole
chunks([], 5) == [] ## nothing

=== i-cosrank | ml | 2 | vector-search | The three most similar texts
Write «near(q, V, k)»: the places of the k rows of V that are most similar to q by cosine, the best first.
--- hints
Bring all to length 1.
A product V @ q then gives the similarity.
np.argsort(-s)[:k].
--- sol
import numpy as np
def near(q, V, k):
    V, q = np.asarray(V, float), np.asarray(q, float)
    s = V @ q / (np.linalg.norm(V, axis=1) * np.linalg.norm(q))
    return np.argsort(-s, kind="stable")[:k].tolist()
--- tests
near([1, 0], [[0, 1], [2, 0.1], [1, 1]], 2) == [1, 2] ## the length does not count
near([1, 1], [[5, 5], [1, 0]], 1) == [0] ## same direction

=== i-rouge | ml | 2 | text-metrics | The longest common thread
Write «lcs(a, b)»: the length of the longest row of words that appears in both in this order (gaps allowed).
--- hints
A table: words of a on the left, of b on top.
Equal? Diagonal plus 1.
Otherwise the larger one of above and left.
--- sol
def lcs(a, b):
    b, row = b.split(), [0] * (len(b.split()) + 1)
    for x in a.split():
        new = [0]
        for j, y in enumerate(b):
            new.append(row[j] + 1 if x == y else max(new[-1], row[j + 1]))
        row = new
    return row[-1]
--- tests
lcs("the cat sat on the mat", "the cat lay on a mat") == 4 ## the cat on mat
lcs("a b", "c") == 0 ## nothing
lcs("x y z", "z y x") == 1 ## wrong order

=== i-ucb | ml | 3 | bandits | Curious and clever
Write «choose(wins, plays, t)»: the machine with the largest wins/plays + sqrt(2 * ln(t) / plays). A machine that was never played comes first.
--- hints
First look for a 0 in plays.
Then the formula for each.
max with a key.
--- sol
from math import sqrt, log
def choose(wins, plays, t):
    if 0 in plays:
        return plays.index(0)
    return max(range(len(plays)), key=lambda i: wins[i] / plays[i] + sqrt(2 * log(t) / plays[i]))
--- tests
choose([5, 0], [10, 0], 10) == 1 ## never tried
choose([50, 6], [100, 10], 110) == 1 ## little tried and good
choose([90, 1], [100, 100], 200) == 0 ## clearly better

=== i-qstep | ml | 2 | b-qlearn | One lesson from one move
Write «learn(q, s, a, r, s2, rate, g)»: q is a dictionary (state, action) to value, unknown is 0. New value = old + rate * (r + g * best of s2 - old). Actions are "L" and "R". Change q and return the new value with 3 digits.
--- hints
best = max over both actions in s2.
get(..., 0).
Store and return.
--- sol
def learn(q, s, a, r, s2, rate, g):
    best = max(q.get((s2, b), 0) for b in "LR")
    old = q.get((s, a), 0)
    q[s, a] = old + rate * (r + g * best - old)
    return round(q[s, a], 3)
--- tests
learn({}, 0, "R", 1, 1, 0.5, 0.9) == 0.5 ## half believed
learn({(1, "L"): 10}, 0, "R", 0, 1, 1.0, 0.9) == 9.0 ## a good place is near
(lambda q: (learn(q, 0, "L", 4, 1, 0.5, 0), learn(q, 0, "L", 4, 1, 0.5, 0)))({}) == (2.0, 3.0) ## closer and closer

=== i-psi2 | ml | 2 | drift | Do the customers look different?
Write «psi(a, b)»: two lists of shares for the same boxes. Sum of (b - a) * ln(b / a), 3 digits. Lift shares below 0.001 to 0.001.
--- hints
max(x, 0.001).
zip both.
log is the natural logarithm.
--- sol
from math import log
def psi(a, b):
    f = lambda x: max(x, 0.001)
    return round(sum((f(y) - f(x)) * log(f(y) / f(x)) for x, y in zip(a, b)), 3)
--- tests
psi([0.5, 0.5], [0.5, 0.5]) == 0.0 ## nothing changed
psi([0.5, 0.5], [0.8, 0.2]) == 0.416 ## a strong change

=== i-permimp | ml | 2 | m-permimp | How important is this column?
Write «drop(model, X, y, j, seed)»: accuracy of model(X) minus accuracy after shuffling column j with np.random.default_rng(seed).permutation. 2 digits.
--- hints
X.copy() first.
rng.permutation(X[:, j]).
Two accuracies, one difference.
--- sol
import numpy as np
def drop(model, X, y, j, seed=0):
    Z = X.copy()
    Z[:, j] = np.random.default_rng(seed).permutation(X[:, j])
    return round(float((model(X) == y).mean() - (model(Z) == y).mean()), 2)
--- tests
drop(lambda X: X[:, 0] > 0, __import__("numpy").array([[1, 5], [-1, 6], [2, 7], [-2, 8]]), __import__("numpy").array([1, 0, 1, 0]), 1) == 0.0 ## column 1 is not used
(lambda n: drop(lambda X: X[:, 0] > 0, n.c_[n.tile([1, -1], 50), n.zeros(100)], n.tile([1, 0], 50), 0) > 0.3)(__import__("numpy")) ## column 0 is everything

=== i-early | ml | 1 | m-reprod | Stop while it is good
Write «stop(losses, patience)»: after how many rounds do you stop? Stop as soon as «patience» rounds in a row brought no new smallest value. If that never happens, return the number of rounds.
--- hints
Remember the best and since when.
New best? Wait counter back to 0.
enumerate from 1.
--- sol
def stop(losses, patience):
    best, wait = float("inf"), 0
    for i, v in enumerate(losses, 1):
        best, wait = (v, 0) if v < best else (best, wait + 1)
        if wait == patience:
            return i
    return len(losses)
--- tests
stop([5, 4, 4.5, 4.2, 3], 2) == 4 ## two without progress
stop([3, 2, 1], 2) == 3 ## better all the time
stop([1, 1], 1) == 2 ## equal is not better

=== i-lrsched | ml | 2 | lr-schedule | Warm up, then slow down
Write «rate(step, warm, total, top)»: rises in a straight line from 0 to top over «warm» steps, then falls like half a cosine to 0 at total. 4 digits.
--- hints
Before warm: top * step / warm.
After: how far, as a share from 0 to 1.
top * (1 + cos(pi * share)) / 2.
--- sol
from math import cos, pi
def rate(step, warm, total, top):
    if step < warm:
        return round(top * step / warm, 4)
    return round(top * (1 + cos(pi * (step - warm) / (total - warm))) / 2, 4)
--- tests
rate(5, 10, 110, 1.0) == 0.5 ## half warm
rate(10, 10, 110, 1.0) == 1.0 ## full speed
rate(60, 10, 110, 1.0) == 0.5 ## halfway down
rate(110, 10, 110, 1.0) == 0.0 ## the end

=== i-params | ml | 1 | n-params | How many numbers does the net have?
Write «params(sizes)»: a fully connected net with layers of these sizes. Weights and one bias per neuron.
--- hints
Between two layers: a * b weights.
Plus b biases.
Add up over neighbours.
--- sol
def params(sizes):
    return sum(a * b + b for a, b in zip(sizes, sizes[1:]))
--- tests
params([784, 100, 10]) == 79510 ## a small net for digits
params([2, 1]) == 3 ## two weights, one bias
params([5]) == 0 ## no connections

=== i-gradcheck | ml | 2 | m-reprod | Did you work out the slope correctly?
Write «check(f, g, x)»: compares your slope g(x) with (f(x + h) - f(x - h)) / (2h), h = 1e-5. True if they differ by less than 1e-4.
--- hints
Work out the slope by two points.
Take the distance to g(x).
abs(...) < 1e-4.
--- sol
def check(f, g, x):
    h = 1e-5
    return abs((f(x + h) - f(x - h)) / (2 * h) - g(x)) < 1e-4
--- tests
check(lambda x: x ** 2, lambda x: 2 * x, 3) is True ## right
check(lambda x: x ** 2, lambda x: x, 3) is False ## forgot the 2
check(lambda x: 5, lambda x: 0, 1) is True ## flat

=== i-iou-box | ml | 2 | n-iou | Do they mean the same dog?
Write «nms(boxes, limit)»: boxes are (score, x1, y1, x2, y2). Take the best, remove all others whose IoU with it is above limit, repeat. Return the scores that stay.
--- hints
A helper for IoU.
Sort by score downwards.
A box stays if it overlaps no kept one too much.
--- sol
def nms(boxes, limit):
    def iou(a, b):
        w = max(0, min(a[3], b[3]) - max(a[1], b[1])) * max(0, min(a[4], b[4]) - max(a[2], b[2]))
        s = lambda c: (c[3] - c[1]) * (c[4] - c[2])
        return w / (s(a) + s(b) - w)
    keep = []
    for b in sorted(boxes, reverse=True):
        if all(iou(b, k) <= limit for k in keep):
            keep.append(b)
    return [b[0] for b in keep]
--- tests
nms([(0.9, 0, 0, 10, 10), (0.8, 1, 1, 10, 10), (0.7, 20, 20, 30, 30)], 0.5) == [0.9, 0.7] ## the second is the same dog
nms([], 0.5) == [] ## empty picture
nms([(0.5, 0, 0, 1, 1), (0.6, 5, 5, 6, 6)], 0.5) == [0.6, 0.5] ## far apart

=== i-otsu | ml | 2 | vx-otsu | Light or dark?
Write «cut(values)»: try each limit t among the different values except the largest. Dark: <= t. Choose the t with the largest n1 * n2 * (mean1 - mean2)². The smallest one in a tie.
--- hints
Split into two lists.
Work out the formula.
max keeps the first of equal ones.
--- sol
def cut(values):
    def gap(t):
        a = [v for v in values if v <= t]
        b = [v for v in values if v > t]
        return len(a) * len(b) * (sum(a) / len(a) - sum(b) / len(b)) ** 2
    return max(sorted(set(values))[:-1], key=gap)
--- tests
cut([10, 12, 11, 200, 210]) == 12 ## paper and ink
cut([1, 2]) == 1 ## two values

=== i-tfidf-q | ml | 2 | nx-tfidfidea | Which page fits the question?
Write «best(q, docs)»: for each word of q that is in a page add log(N / number of pages with it). Return the place of the best page. The first one in a tie.
--- hints
Sets of words for each page.
A word on all pages gives log(1) = 0.
max over places.
--- sol
from math import log
def best(q, docs):
    D = [set(d.lower().split()) for d in docs]
    w = lambda t: log(len(D) / sum(t in d for d in D))
    return max(range(len(D)), key=lambda i: sum(w(t) for t in set(q.lower().split()) if t in D[i]))
--- tests
best("the red lamp", ["the cup", "the red pen", "the lamp is red"]) == 2 ## red and lamp
best("the", ["the a", "the b"]) == 0 ## says nothing

=== i-moe | ml | 2 | scaling-moe | Two experts for each question
Write «route(scores, k)»: take the k largest scores, softmax only over them. Return a dictionary place to weight with 2 digits.
--- hints
sorted(range(n), key=...)[:k].
exp of the chosen ones.
Divide by their sum.
--- sol
from math import exp
def route(scores, k):
    top = sorted(range(len(scores)), key=lambda i: -scores[i])[:k]
    s = sum(exp(scores[i]) for i in top)
    return {i: round(exp(scores[i]) / s, 2) for i in top}
--- tests
route([1, 3, 3, 0], 2) == {1: 0.5, 2: 0.5} ## equally good
route([5, 1], 1) == {0: 1.0} ## only one

=== i-quant | ml | 2 | llm-quant | Smaller numbers, nearly the same
Write «quant(x)»: symmetric 8 bit. scale = max|x| / 127, q = round(x / scale). Return (q, the largest mistake after going back, with 4 digits).
--- hints
scale first.
Python's round is fine.
Back: q * scale.
--- sol
def quant(x):
    s = max(abs(v) for v in x) / 127
    q = [round(v / s) for v in x]
    return q, round(max(abs(a * s - v) for a, v in zip(q, x)), 4)
--- tests
quant([1.27, -0.5, 0.0]) == ([127, -50, 0], 0.0) ## fits exactly
quant([1.0, 0.003])[0] == [127, 0] ## a tiny one disappears

=== i-voting | ml | 1 | stacking | Three advisers
Write «vote(preds)»: preds is a list of lists (one per model) with 0 and 1. Return the majority per case. With a tie 0.
--- hints
zip(*preds) turns it into cases.
sum counts the ones.
More than half?
--- sol
def vote(preds):
    return [int(sum(c) * 2 > len(c)) for c in zip(*preds)]
--- tests
vote([[1, 0, 1], [1, 1, 0], [0, 0, 1]]) == [1, 0, 1] ## two of three
vote([[1], [0]]) == [0] ## a tie

=== i-reward | ml | 2 | gx-rlhfhack | Which answer is better?
Write «elo(a, b, won, k)»: new marks after a comparison. Expected for a: 1 / (1 + 10**((b - a) / 400)). a gets k * (won - expected), b loses the same. Rounded.
--- hints
won is 1, 0 or 0.5.
Expected first.
Both change by the same amount.
--- sol
def elo(a, b, won, k=32):
    e = 1 / (1 + 10 ** ((b - a) / 400))
    d = k * (won - e)
    return round(a + d), round(b - d)
--- tests
elo(1000, 1000, 1) == (1016, 984) ## equally strong
elo(1400, 1000, 1) == (1403, 997) ## no surprise, few points
elo(1000, 1400, 1) == (1029, 1371) ## a big surprise

=== i-uplift2 | ml | 3 | uplift | Whom does the voucher change?
Write «uplift(rows)»: rows are (group, got voucher, bought). Return a dictionary group to share bought with minus without, 2 digits.
--- hints
For each group two lists.
The mean of both.
With minus without.
--- sol
def uplift(rows):
    m = lambda g, t: [b for a, v, b in rows if a == g and v == t]
    return {g: round(sum(m(g, 1)) / len(m(g, 1)) - sum(m(g, 0)) / len(m(g, 0)), 2) for g in sorted({r[0] for r in rows})}
--- tests
uplift([("young", 1, 1), ("young", 1, 1), ("young", 0, 0), ("young", 0, 1), ("old", 1, 1), ("old", 0, 1)]) == {"old": 0.0, "young": 0.5} ## the old buy anyway
uplift([("x", 1, 0), ("x", 0, 1)]) == {"x": -1.0} ## it does harm

=== i-conformal2 | ml | 3 | conformal | A range that keeps its promise
Write «radius(errors, alpha)»: absolute mistakes on fresh data. Return the k-th smallest with k = ceil((n + 1) * (1 - alpha)). If k is larger than n: infinity.
--- hints
Sort the mistakes.
Places begin at 0, so k - 1.
float("inf").
--- sol
from math import ceil
def radius(errors, alpha):
    e = sorted(errors)
    k = ceil((len(e) + 1) * (1 - alpha))
    return e[k - 1] if k <= len(e) else float("inf")
--- tests
radius([3, 1, 2, 5, 4, 6, 7, 8, 9], 0.2) == 8 ## the eighth of nine
radius([1, 2], 0.05) == float("inf") ## too few to promise that

=== i-smote | ml | 2 | imbalance | Invent examples in between
Write «between(a, b, r)»: a new point on the line from a to b, r from 0 to 1, 2 digits. a and b are lists.
--- hints
For each coordinate: a + r * (b - a).
zip both.
round.
--- sol
def between(a, b, r):
    return [round(x + r * (y - x), 2) for x, y in zip(a, b)]
--- tests
between([0, 10], [10, 20], 0.5) == [5.0, 15.0] ## in the middle
between([1], [3], 0) == [1] ## at the beginning
`);
