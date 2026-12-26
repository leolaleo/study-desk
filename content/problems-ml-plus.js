/* (c) 2026 Abhirami Kathirvel. Study desk. All rights reserved, see LICENSE. */
(window.PROBLEMS_RAW = window.PROBLEMS_RAW || []).push(String.raw`
=== n-mae | ml | 1 | metrics-reg | Three measures for numbers
Write «errors(y, p)» and return the tuple (MAE, RMSE, R²).
--- hints
The mistakes are y - p.
MAE: average of the sizes. RMSE: root of the average of the squares.
R² is 1 minus the squared mistakes divided by the squared distances from the average of y.
--- sol
import numpy as np
def errors(y, p):
    y, p = np.asarray(y, float), np.asarray(p, float)
    e = y - p
    return abs(e).mean(), np.sqrt((e ** 2).mean()), 1 - (e ** 2).sum() / ((y - y.mean()) ** 2).sum()
--- tests
np.allclose(errors([1, 2, 3], [1, 2, 3]), (0, 0, 1)) ## perfect
np.allclose(errors([0, 10], [5, 5]), (5, 5, 0)) ## always the average
np.allclose(errors([1, 2, 3, 4], [1, 2, 3, 8])[:2], (1, 2)) ## one large mistake

=== n-cost | ml | 2 | threshold | The cheapest threshold
«p» are chances, «y» is 0 or 1. A missed case costs «miss», a false alarm costs «alarm». Write «best_cut(p, y, miss, alarm, cuts)»: the cut with the lowest total cost, the first one in a draw. Say yes if p >= cut.
--- hints
For one cut: count the misses and the false alarms.
Cost = miss * misses + alarm * false alarms.
Try all cuts and take the smallest with min and key.
--- sol
import numpy as np
def best_cut(p, y, miss, alarm, cuts):
    p, y = np.asarray(p), np.asarray(y)
    return min(cuts, key=lambda c: miss * ((p < c) & (y == 1)).sum() + alarm * ((p >= c) & (y == 0)).sum())
--- tests
best_cut([.1, .4, .6, .9], [0, 1, 0, 1], 10, 1, [.2, .5, .8]) == .2 ## misses are expensive
best_cut([.1, .4, .6, .9], [0, 1, 0, 1], 1, 10, [.2, .5, .8]) == .8 ## alarms are expensive
best_cut([.9], [1], 1, 1, [.5, .95]) == .5 ## one case

=== n-calib | ml | 2 | calibration | Said and true
Write «said_true(p, y, k)». Sort the chances into k equal ranges between 0 and 1. For each range with cases return (average chance, share of yes), rounded to 2 places.
--- hints
The number of the range is int(p * k). 1.0 belongs to the last one.
Go through the ranges and take only the cases in it.
Skip empty ranges.
--- sol
import numpy as np
def said_true(p, y, k):
    p, y = np.asarray(p, float), np.asarray(y, float)
    b = np.minimum((p * k).astype(int), k - 1)
    return [(round(float(p[b == i].mean()), 2), round(float(y[b == i].mean()), 2)) for i in range(k) if (b == i).any()]
--- tests
said_true([.1, .3, .9, 1.0], [0, 1, 1, 1], 2) == [(.2, .5), (.95, 1.0)] ## two ranges
said_true([.5], [0], 1) == [(.5, .0)] ## one range
said_true([.05, .95], [0, 1], 10) == [(.05, .0), (.95, 1.0)] ## empty ranges are left out

=== n-minmaxleak | ml | 1 | scaling | Scale the honest way
Write «scale(train, test)». Bring both tables to average 0 and spread 1, with averages and spreads of the training data only. Return both.
--- hints
Work out mean(axis=0) and std(axis=0) from train.
Use the same numbers for test.
Never look at the averages of test.
--- sol
import numpy as np
def scale(train, test):
    m, s = np.mean(train, axis=0), np.std(train, axis=0)
    return (np.asarray(train) - m) / s, (np.asarray(test) - m) / s
--- tests
np.allclose(scale([[0.], [2.]], [[4.]])[1], [[3.]]) ## uses the training average
np.allclose(scale([[0.], [2.]], [[4.]])[0].mean(), 0) ## training is centred
np.allclose(scale([[1., 10.], [3., 30.]], [[2., 20.]])[1], [[0., 0.]]) ## two columns

=== n-entropy | ml | 1 | entropy | How mixed is the group?
Write «entropy(counts)» in bits. Empty classes count as 0.
--- hints
Turn the counts into shares.
Minus the sum of p times log2(p).
Leave out the zeros before the log.
--- sol
import numpy as np
def entropy(counts):
    p = np.asarray(counts, float)
    p = p[p > 0] / p.sum()
    return float(-(p * np.log2(p)).sum())
--- tests
entropy([5, 5]) == 1.0 ## a fair coin
abs(entropy([10, 0])) == 0 ## nothing is mixed
entropy([1, 1, 1, 1]) == 2.0 ## four equal classes

=== n-nb | ml | 3 | knn-nb-svm | A spam filter from scratch
Write «spam_filter(texts, labels)». It returns a function that says True (spam) or False for a new text. Use counts of words, add 1 to each count, and work with logs.
--- hints
Count the words of spam and of the others separately.
Chance of a word = (count + 1) / (all words of the class + size of the vocabulary).
Add the logs, begin with the log of the share of the class, and compare.
--- sol
from collections import Counter
from math import log
def spam_filter(texts, labels):
    c = {k: Counter(w for t, l in zip(texts, labels) if bool(l) == k for w in t.split()) for k in (True, False)}
    v = len(set(c[True]) | set(c[False]))
    share = {k: sum(bool(l) == k for l in labels) / len(labels) for k in (True, False)}
    def score(t, k):
        n = sum(c[k].values())
        return log(share[k]) + sum(log((c[k][w] + 1) / (n + v)) for w in t.split())
    return lambda t: score(t, True) > score(t, False)
--- tests
F("win money now") ## typical spam
not F("lunch with mum") ## a normal mail
isinstance(F("something new"), bool) ## unknown words do not break it
--- setup
F = spam_filter(["win money", "free money now", "lunch now", "see mum at lunch"], [1, 1, 0, 0])

=== n-tree | ml | 3 | trees | A tree of your own
Write «grow(X, y, depth)» for numbers in X (list of rows) and classes 0 or 1. Return a function for one row. Choose the split with the lowest weighted Gini, and answer with the majority (1 in a draw).
--- hints
Stop if depth is 0 or only one class is left.
Try each value of each column: left is < value, right is >= value.
Then grow both sides with depth - 1.
--- sol
def grow(X, y, depth):
    major = int(sum(y) * 2 >= len(y))
    gini = lambda v: 1 - (sum(v) / len(v)) ** 2 - (1 - sum(v) / len(v)) ** 2
    best = None
    if depth and len(set(y)) > 1:
        for j in range(len(X[0])):
            for c in sorted({r[j] for r in X})[1:]:
                L = [b for r, b in zip(X, y) if r[j] < c]
                R = [b for r, b in zip(X, y) if r[j] >= c]
                g = (len(L) * gini(L) + len(R) * gini(R)) / len(y)
                if best is None or g < best[0]:
                    best = (g, j, c)
    if best is None:
        return lambda r: major
    _, j, c = best
    side = lambda left: grow(*zip(*[(r, b) for r, b in zip(X, y) if (r[j] < c) == left]), depth - 1)
    l, h = side(True), side(False)
    return lambda r: l(r) if r[j] < c else h(r)
--- tests
[T([v]) for v in (1, 9)] == [0, 1] ## one split
[Q(list(p)) for p in ((0, 0), (0, 1), (1, 0), (1, 1))] == [0, 1, 1, 0] ## two floors solve XOR
grow([[1], [2]], [1, 1], 3)([5]) == 1 ## only one class
--- setup
T = grow([[1], [2], [8], [9]], [0, 0, 1, 1], 1)
Q = grow([[0, 0], [0, 1], [1, 0], [1, 1]] , [0, 1, 1, 0], 2)

=== n-jaccard | ml | 1 | similarity | How much do we share?
Write «jaccard(a, b)» for two lists: shared things divided by all different things. Two empty lists give 1.
--- hints
Make sets.
& for the shared ones, | for all.
Look out for division by zero.
--- sol
def jaccard(a, b):
    a, b = set(a), set(b)
    return len(a & b) / len(a | b) if a | b else 1.0
--- tests
jaccard([1, 2, 3], [2, 3, 4]) == .5 ## two of four
jaccard([], []) == 1 ## two empty ones
jaccard(["a"], ["b"]) == 0 ## nothing shared

=== n-ndcg | ml | 3 | ranking | How good is the order?
«rel» are the marks of the results in the order shown. Write «ndcg(rel, k)» with gain 2^mark - 1 and discount 1 / log2(place + 1). Return 0 if there is nothing good.
--- hints
DCG is the sum of gain times discount of the first k.
Do the same for the perfect order: marks from high to low.
Divide the first by the second.
--- sol
import numpy as np
def ndcg(rel, k):
    f = lambda r: sum((2 ** m - 1) / np.log2(i + 2) for i, m in enumerate(r[:k]))
    best = f(sorted(rel, reverse=True))
    return f(rel) / best if best else 0.0
--- tests
ndcg([3, 2, 1], 3) == 1 ## perfect
abs(ndcg([0, 1], 2) - 1 / np.log2(3)) < 1e-9 ## the good one is second
ndcg([0, 0], 2) == 0 ## nothing good

=== n-ngram | ml | 2 | ngram | The word that comes next
Write «next_word(text, word)»: which word follows most often in the text? In a draw the first in the alphabet. None if it never appears before another word.
--- hints
Pairs of neighbours: zip(w, w[1:]).
Count only the pairs that begin with the word.
min with the key (-count, word).
--- sol
from collections import Counter
def next_word(text, word):
    w = text.split()
    c = Counter(b for a, b in zip(w, w[1:]) if a == word)
    return min(c, key=lambda x: (-c[x], x)) if c else None
--- tests
next_word("the cat saw the cat and the dog", "the") == "cat" ## twice against once
next_word("a b a c", "a") == "b" ## a draw
next_word("hello", "hello") is None ## nothing follows

=== n-bleu | ml | 2 | text-metrics | Shared pieces of text
Write «overlap(a, b, n)»: the share of n-word pieces of a that also appear in b. Each piece in b can be used only as often as it is there. Return 0 if a has no pieces.
--- hints
Make pieces: tuple(w[i:i + n]).
Counter & Counter keeps the smaller count.
Divide by the number of pieces in a.
--- sol
from collections import Counter
def overlap(a, b, n):
    f = lambda t: Counter(tuple(t[i:i + n]) for i in range(len(t) - n + 1))
    x, y = f(a.split()), f(b.split())
    return sum((x & y).values()) / sum(x.values()) if x else 0.0
--- tests
overlap("the cat sat", "the cat ran", 1) == 2 / 3 ## two of three words
overlap("the the the", "the cat", 1) == 1 / 3 ## counted only once
overlap("a", "a b", 2) == 0 ## too short

=== n-tokens | ml | 2 | token-cost | What does the chat cost?
At each turn you send the system text, the whole history and the new question. Write «chat_cost(system, user, reply, turns, price_in, price_out)» in dollars. All lengths are in tokens, prices per million.
--- hints
The history grows by user + reply after each turn.
Input of a turn: system + history + user.
Add up all turns and divide by 1,000,000.
--- sol
def chat_cost(system, user, reply, turns, price_in, price_out):
    total = history = 0
    for _ in range(turns):
        total += (system + history + user) * price_in + reply * price_out
        history += user + reply
    return total / 1e6
--- tests
abs(chat_cost(1000, 100, 200, 1, 3, 15) - .0063) < 1e-9 ## one turn
abs(chat_cost(0, 100, 100, 2, 1, 1) - .0006) < 1e-9 ## the history counts
chat_cost(500, 10, 10, 0, 3, 15) == 0 ## no turns

=== n-ground | ml | 2 | hallucination | Is it in the source?
Write «unsupported(answer, source)». Split the answer at ". " and return the sentences that contain a number which is not in the source.
--- hints
re.findall finds numbers: r"\d+(?:\.\d+)?".
Compare the set of numbers of each sentence with that of the source.
Remove a dot at the end of the last sentence.
--- sol
import re
def unsupported(answer, source):
    f = lambda t: set(re.findall(r"\d+(?:\.\d+)?", t))
    return [s for s in answer.rstrip(".").split(". ") if not f(s) <= f(source)]
--- tests
unsupported("It costs 5 euros. It came in 2019.", "Since 2019. Price: 4 euros.") == ["It costs 5 euros"] ## a wrong price
unsupported("It is good.", "x") == [] ## no numbers
unsupported("Weight 2.5 kg.", "2.5 kg") == [] ## with a point

=== n-toolcheck | ml | 2 | tool-calls | Check before you run
Write «check_call(call, tools)». «tools» maps a name to {argument: type}. Return "ok", "unknown tool", "missing: x" or "wrong type: x" (the first problem, in the order of the tool). «call» is {"tool": ..., "args": {...}}.
--- hints
First: does the tool exist?
Then go through its arguments in order.
isinstance(value, type) checks the type. True is not a number here.
--- sol
def check_call(call, tools):
    t = tools.get(call["tool"])
    if t is None:
        return "unknown tool"
    for k, typ in t.items():
        if k not in call["args"]:
            return f"missing: {k}"
        v = call["args"][k]
        if not isinstance(v, typ) or (isinstance(v, bool) and typ is not bool):
            return f"wrong type: {k}"
    return "ok"
--- tests
check_call({"tool": "pay", "args": {"to": "Ana", "eur": 5}}, T) == "ok" ## all fine
check_call({"tool": "pay", "args": {"to": "Ana"}}, T) == "missing: eur" ## something is missing
check_call({"tool": "pay", "args": {"to": "Ana", "eur": True}}, T) == "wrong type: eur" ## True is no amount
check_call({"tool": "rm", "args": {}}, T) == "unknown tool" ## does not exist
--- setup
T = {"pay": {"to": str, "eur": int}}

=== n-layernorm | ml | 2 | norm-layers | Normalise a row
Write «layer_norm(x)» for a table: each row gets average 0 and spread 1. Add 1e-5 to the variance before the root.
--- hints
Average and variance along the last axis.
keepdims=True keeps the shape.
(x - mean) / sqrt(var + 1e-5).
--- sol
import numpy as np
def layer_norm(x):
    x = np.asarray(x, float)
    return (x - x.mean(-1, keepdims=True)) / np.sqrt(x.var(-1, keepdims=True) + 1e-5)
--- tests
np.allclose(layer_norm([[1, 2, 3], [10, 20, 30]]).mean(1), 0) ## average 0
np.allclose(layer_norm([[1, 2, 3], [10, 20, 30]]).std(1), 1, atol=1e-3) ## spread 1
np.allclose(layer_norm([[5, 5]]), 0) ## all equal

=== n-embed | ml | 2 | embeddings | The nearest text
«E» has one row of numbers for each text, «q» is the question. Write «nearest(E, q, k)»: the places of the k rows with the highest cosine similarity, best first.
--- hints
Bring all rows and q to length 1.
Then the dot product is the cosine.
argsort of the negative values, first k, tolist.
--- sol
import numpy as np
def nearest(E, q, k):
    E, q = np.asarray(E, float), np.asarray(q, float)
    s = E @ q / (np.linalg.norm(E, axis=1) * np.linalg.norm(q))
    return np.argsort(-s, kind="stable")[:k].tolist()
--- tests
nearest([[1, 0], [0, 1], [5, 5]], [1, .1], 2) == [0, 2] ## direction, not length
nearest([[100, 0], [1, 1]], [1, 1], 1) == [1] ## the long one does not win
nearest([[1, 2]], [1, 2], 5) == [0] ## fewer rows than k

=== n-uplift | ml | 2 | uplift | Who changed because of you?
«df» has the columns group, letter (0 or 1) and bought (0 or 1). Write «uplift(df)»: for each group the share of buyers with a letter minus the share without. Return a dict, rounded to 2 places.
--- hints
Average of bought per group and letter.
unstack puts 0 and 1 next to each other.
Subtract the columns.
--- sol
def uplift(df):
    t = df.groupby(["group", "letter"])["bought"].mean().unstack()
    return (t[1] - t[0]).round(2).to_dict()
--- tests
uplift(D) == {"loyal": 0.0, "new": 0.5} ## only the new ones react
set(uplift(D)) == {"loyal", "new"} ## one value for each group
uplift(D[D.group == "new"]) == {"new": 0.5} ## one group
--- setup
import pandas as pd
D = pd.DataFrame({"group": ["loyal"] * 4 + ["new"] * 4, "letter": [0, 0, 1, 1] * 2, "bought": [1, 1, 1, 1, 0, 0, 1, 0]})

=== n-fair | ml | 2 | fairness-metrics | The same chance for the good ones?
Write «gap(truth, pred, group)»: the recall (found among the truly good) for each group, and return the largest difference between two groups.
--- hints
Look only at rows with truth 1.
The average of pred in each group is its recall.
Largest minus smallest.
--- sol
import numpy as np
def gap(truth, pred, group):
    t, p, g = map(np.asarray, (truth, pred, group))
    r = [p[(t == 1) & (g == k)].mean() for k in np.unique(g[t == 1])]
    return float(max(r) - min(r))
--- tests
gap([1, 1, 1, 1, 0], [1, 1, 1, 0, 1], ["a", "a", "b", "b", "b"]) == .5 ## 100% against 50%
gap([1, 1], [1, 1], ["a", "b"]) == 0 ## fair
gap([1, 0], [0, 1], ["a", "a"]) == 0 ## only one group
`);
